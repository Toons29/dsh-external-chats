// Imports a Claude Code / Codex transcript into DeepSeek Harness as an
// ordinary Session: a normal session header, user/assistant surface messages
// grouped into turns, so it can be reopened and continued like any other chat.
import { randomUUID } from 'node:crypto'
import { existsSync } from 'node:fs'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'

const running = new Map()

function normPath(value) {
  return String(value ?? '').replace(/[\\/]+$/, '').toLowerCase()
}

function isScratchPath(value) {
  return /[\\/]claude[-_]?\d*\.?claude-?data[\\/]/i.test(value) || /[\\/]scratch-(?:workspaces|\d)/i.test(value)
}

/**
 * Directory a workspace starts in. DSH 0.3 exposed `workspace.path`; DSH 0.4
 * moved it into the workspace's default environment and its main directory.
 */
function workspaceDirectory(registry, workspace) {
  if (!workspace) return undefined
  if (typeof workspace.path === 'string' && workspace.path) return workspace.path
  const environmentId = workspace.defaultEnvironmentId
  const environments = registry && registry.environments
  if (environmentId && environments && typeof environments.mainDirectory === 'function') {
    try {
      const directory = environments.mainDirectory(environmentId)
      if (typeof directory === 'string' && directory) return directory
    } catch {
      /* a workspace whose environment record is unavailable has no usable directory */
    }
  }
  return undefined
}

async function readImportMap(file) {
  try {
    const parsed = JSON.parse(await readFile(file, 'utf8'))
    return parsed && typeof parsed === 'object' ? parsed : {}
  } catch {
    return {}
  }
}

/** Build the SessionEventInput tuple list for one imported transcript. */
export function buildImportInputs(messages, summary) {
  const inputs = []
  const provider = summary.source === 'codex' ? 'codex' : 'claude-code'
  const model = summary.model || provider
  const userData = (message) => ({
    role: 'user',
    content: [{ type: 'text', text: message.text }],
    source: { kind: 'user' },
    id: randomUUID(),
  })
  const assistantData = (message, turn, step) => ({
    turn,
    step,
    message: {
      role: 'assistant',
      content: [{ type: 'text', text: message.text }],
      source: { kind: 'model', provider, model },
      id: randomUUID(),
    },
    stream: [],
  })

  const systemHead = (turn, step) => ({
    turn,
    step,
    message: {
      role: 'system',
      content: [],
      source: { kind: 'system-prompt' },
      id: randomUUID(),
    },
  })
  let headAdded = false
  const pushStepStart = (turn, step) => {
    inputs.push(['step/start', { turn, step }])
    if (!headAdded) {
      // DSH v4 requires the first surface node to be a protected system head
      // before any user message; later system prompt updates replace it.
      inputs.push(['system/message', systemHead(turn, step), { surfaceOp: 'append' }])
      headAdded = true
    }
  }

  let index = 0
  let turn = 0
  while (index < messages.length) {
    const users = []
    const assistants = []
    while (index < messages.length && messages[index].role === 'user') users.push(messages[index++])
    while (index < messages.length && messages[index].role === 'assistant') assistants.push(messages[index++])
    if (users.length === 0 && assistants.length === 0) break
    turn += 1
    inputs.push(['turn/start', { turn }])
    let step = 0
    if (users.length > 0) {
      step = 1
      pushStepStart(turn, step)
      for (const message of users) inputs.push(['user/message', userData(message), { surfaceOp: 'append' }])
      if (assistants.length > 0) {
        const message = assistants.shift()
        inputs.push(['assistant/message', assistantData(message, turn, step), { surfaceOp: 'append' }])
      }
      inputs.push(['step/end', { turn, step }])
    }
    for (const message of assistants) {
      step += 1
      pushStepStart(turn, step)
      inputs.push(['assistant/message', assistantData(message, turn, step), { surfaceOp: 'append' }])
      inputs.push(['step/end', { turn, step }])
    }
    inputs.push(['turn/end', { turn, reason: { kind: 'completed' } }])
  }
  inputs.push(['session/title', { title: summary.title || 'Imported chat', messageSeqs: [], source: { kind: 'user' } }])
  return inputs
}

export async function importExternalChat(ctx, store, { source, id }) {
  // Chat ids already carry their source prefix ("claude:projects/...").
  const key = typeof id === 'string' && id.startsWith(`${source}:`) ? id : `${source}:${id}`
  if (running.has(key)) return running.get(key)
  const task = doImport(ctx, store, source, id).finally(() => running.delete(key))
  running.set(key, task)
  return task
}

async function doImport(ctx, store, source, id) {
  const key = typeof id === 'string' && id.startsWith(`${source}:`) ? id : `${source}:${id}`
  const persistence = ctx.get('sessionPersistence')
  const controllers = ctx.get('sessionController')
  if (!persistence || !controllers) {
    throw new Error('DeepSeek Harness session services are not available in this profile')
  }
  const detail = await store.detail({ source, id })
  const summary = detail.summary
  const messages = detail.messages.filter((message) => typeof message.text === 'string' && message.text.trim().length > 0)
  if (messages.length === 0) throw new Error('This chat has no text messages to import')

  const home = os.homedir()
  const mapDir = path.join(home, '.dsh', 'external-chats')
  const mapFile = path.join(mapDir, 'imports.json')
  const map = await readImportMap(mapFile)
  const previous = map[key]
  if (previous) {
    const snapshot = await persistence.stat(previous).catch(() => undefined)
    if (snapshot) {
      try {
        const resolved = controllers.resolveAgent ? await controllers.resolveAgent(previous) : undefined
        if (!resolved || !resolved.error) {
          return { sessionId: previous, title: summary.title, reused: true, messages: messages.length }
        }
      } catch {
        /* the old session is gone or unreadable: import a fresh copy */
      }
    }
    delete map[key]
  }

  const cwd = summary.cwd || null
  const registry = ctx.get('workspaceRegistry')
  let workspace
  if (registry) {
    const workspaces = registry.list()
    const directoryOf = (candidate) => workspaceDirectory(registry, candidate)
    workspace = cwd ? workspaces.find((candidate) => normPath(directoryOf(candidate)) === normPath(cwd)) : undefined
    if (!workspace && cwd && existsSync(cwd) && !isScratchPath(cwd)) {
      try {
        workspace = await registry.create(cwd)
      } catch {
        workspace = undefined
      }
    }
    if (!workspace) workspace = workspaces.find((candidate) => normPath(directoryOf(candidate)) === normPath(home))
  }
  // DSH 0.4 requires every header value to be losslessly JSON-serializable, so
  // never let cwd be undefined: fall back to the existing source directory or home.
  const sessionCwd = workspaceDirectory(registry, workspace) || (cwd && existsSync(cwd) ? cwd : home)

  let presetId
  try {
    const presets = ctx.get('agentPresets')
    if (presets && typeof presets.resolve === 'function') {
      const resolved = await presets.resolve(undefined)
      if (resolved && typeof resolved.id === 'string' && resolved.id) presetId = resolved.id
    }
  } catch {
    presetId = undefined
  }

  const sessionId = `session-${randomUUID()}`
  const header = {
    version: 4,
    id: sessionId,
    createdAt: Date.now(),
    cwd: sessionCwd,
    isSeeded: false,
    delegationDepth: 0,
    ...(presetId ? { agentPreset: presetId } : {}),
  }
  const base = Date.now()
  const events = buildImportInputs(messages, summary).map(([type, data, intent], index) => ({
    type,
    seq: index,
    time: base + index,
    data,
    ...(intent || {}),
  }))

  // Write the whole log BEFORE a live Agent exists. Creating a live Agent
  // first would leave its in-memory turn counter at 0 while the imported log
  // already ends at a higher turn, and its next turn would reuse number 1.
  const handle = await persistence.create(header)
  try {
    await handle.append(events)
    await handle.flush()
  } finally {
    await handle.close().catch(() => undefined)
  }
  if (workspace) {
    try {
      await workspace.attachSession(sessionId)
    } catch (error) {
      console.warn('[external-chats] could not attach imported session to workspace', error)
    }
  }
  const resolved = controllers.resolveAgent ? await controllers.resolveAgent(sessionId) : undefined
  if (resolved && resolved.error) throw new Error(resolved.error.message || 'DeepSeek could not open the imported session')

  map[key] = sessionId
  await mkdir(mapDir, { recursive: true })
  await writeFile(mapFile, JSON.stringify(map, null, 2), 'utf8')
  return { sessionId, title: summary.title, reused: false, messages: messages.length }
}
