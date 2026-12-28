/**
 * External chats: serves the local Claude Code and Codex chat logs to the
 * Harness UI over a loopback HTTP route.
 *
 * The route is mounted on the web server the GUI already uses, so the panel
 * needs no Remote codegen and no extra transport.
 */
import { createChatStore } from './chat-sources.js'
import { importExternalChat } from './import-chat.js'
import { readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const MEDIA_DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), 'media')
const ASSETS = {
  'chatgpt-mask.png': 'image/png',
  'claude-64.png': 'image/png',
}

export const inject = ['webServer']

const ROUTE = '/api/external-chats'
const MAX_BODY_BYTES = 64 * 1024

function loopbackHost(hostHeader) {
  if (!hostHeader) return false
  const host = hostHeader.startsWith('[') ? hostHeader.slice(0, hostHeader.indexOf(']') + 1) : hostHeader.split(':')[0]
  return host === '127.0.0.1' || host === 'localhost' || host === '::1' || host === '[::1]' || host === '::ffff:127.0.0.1'
}

function sendJson(res, status, payload) {
  const body = JSON.stringify(payload)
  res.writeHead(status, {
    'content-type': 'application/json; charset=utf-8',
    'content-length': Buffer.byteLength(body),
    'cache-control': 'no-store',
  })
  res.end(body)
}

async function readJsonBody(req) {
  const chunks = []
  let bytes = 0
  for await (const chunk of req) {
    bytes += chunk.length
    if (bytes > MAX_BODY_BYTES) throw new Error('Request body is too large')
    chunks.push(chunk)
  }
  if (bytes === 0) return {}
  try {
    const parsed = JSON.parse(Buffer.concat(chunks).toString('utf8'))
    return parsed && typeof parsed === 'object' ? parsed : {}
  } catch {
    throw new Error('Request body is not valid JSON')
  }
}

function normalizeSource(value) {
  return value === 'codex' || value === 'claude' ? value : 'all'
}

export function apply(ctx, config = {}) {
  const store = createChatStore({
    codexHome: config?.codexHome,
    claudeHome: config?.claudeHome,
    claudeDataHome: config?.claudeDataHome,
  })

  const handler = async (req, res) => {
    // Chat logs are local data: never answer a request addressed to a
    // non-loopback authority, even when the server binds a wider interface.
    if (!loopbackHost(req.headers.host)) {
      sendJson(res, 403, { ok: false, error: 'External chats are only available on the loopback interface' })
      return
    }
    const url = new URL(req.url ?? '/', 'http://127.0.0.1')
    const route = url.pathname.slice(ROUTE.length) || '/'
    try {
      if (req.method === 'GET' && route.startsWith('/asset/')) {
        const name = route.slice('/asset/'.length)
        const type = ASSETS[name]
        if (!type) {
          sendJson(res, 404, { ok: false, error: 'Unknown asset' })
          return
        }
        const bytes = await readFile(path.join(MEDIA_DIR, name))
        res.writeHead(200, { 'content-type': type, 'content-length': bytes.length, 'cache-control': 'public, max-age=3600' })
        res.end(bytes)
        return
      }
      if (req.method === 'GET' && (route === '/chats' || route === '/')) {
        const source = normalizeSource(url.searchParams.get('source'))
        const limitParam = Number(url.searchParams.get('limit') ?? '600')
        const limit = Number.isFinite(limitParam) ? Math.min(Math.max(Math.trunc(limitParam), 1), 3000) : 600
        const force = url.searchParams.get('force') === '1' || url.searchParams.get('force') === 'true'
        const data = await store.list({ source, limit, force })
        sendJson(res, 200, { ok: true, data: { ...data, roots: store.roots } })
        return
      }
      if (req.method === 'GET' && route === '/chat') {
        const source = normalizeSource(url.searchParams.get('source'))
        const id = url.searchParams.get('id') ?? ''
        if (source === 'all') throw new Error('A chat needs its source')
        const data = await store.detail({ source, id })
        sendJson(res, 200, { ok: true, data })
        return
      }
      if (req.method === 'GET' && route === '/summary') {
        const source = normalizeSource(url.searchParams.get('source'))
        const id = url.searchParams.get('id') ?? ''
        if (source === 'all') throw new Error('A chat needs its source')
        const data = await store.summarise({ source, id })
        sendJson(res, 200, { ok: true, data })
        return
      }
      if (req.method === 'POST' && route === '/import') {
        const body = await readJsonBody(req)
        const source = normalizeSource(body.source)
        if (source === 'all' || typeof body.id !== 'string') throw new Error('A chat needs its source and id')
        const data = await importExternalChat(ctx, store, { source, id: body.id })
        sendJson(res, 200, { ok: true, data })
        return
      }
      if (req.method === 'POST' && route === '/note') {
        const body = await readJsonBody(req)
        const source = normalizeSource(body.source)
        if (source === 'all' || typeof body.id !== 'string') throw new Error('A chat needs its source and id')
        const data = await store.saveNote({
          source,
          id: body.id,
          directory: typeof body.directory === 'string' ? body.directory : config?.notesDirectory,
        })
        sendJson(res, 200, { ok: true, data })
        return
      }
      sendJson(res, 404, { ok: false, error: `Unknown external-chats route "${route}"` })
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error)
      sendJson(res, 400, { ok: false, error: message })
    }
  }

  ctx.effect(
    () =>
      ctx.webServer.register({
        kind: 'prefix',
        path: ROUTE,
        // DSH 0.3 authenticates raw routes by default; this one is local-only
        // and enforces a loopback Host header itself.
        auth: 'anonymous',
        handler,
      }),
    'external-chats: chat log route',
  )

  // The agent tool is optional: a profile without a tool registry keeps the
  // browse panel, and a rejected definition never takes the route down.
  const tools = ctx.get('tools')
  if (tools && typeof tools.register === 'function') {
    try {
      ctx.effect(() => tools.register(externalChatsTool(store)), 'external-chats: agent tool')
    } catch (error) {
      console.warn('[external-chats] agent tool registration failed', error)
    }
  }
}

function externalChatsTool(store) {
  return {
        name: 'external_chats',
        description:
          'Search and read the Claude Code and Codex chat logs stored on this machine. Use action "list" to find conversations, then "read" for the full transcript or "summarize" for a digest with action points. Chat ids come from "list".',
        parameters: {
          type: 'object',
          properties: {
            action: { type: 'string', enum: ['list', 'read', 'summarize'], description: 'Operation to run.' },
            source: { type: 'string', enum: ['all', 'claude', 'codex'], description: 'Which tool to search. Defaults to all.' },
            id: { type: 'string', description: 'Chat id from "list", required for read and summarize.' },
            query: { type: 'string', description: 'Case-insensitive filter on title, project, and first message for "list".' },
            limit: { type: 'integer', description: 'Maximum chats for "list" (default 20, max 50).' },
          },
          required: ['action'],
          additionalProperties: false,
        },
        output: {
          schema: { type: 'object', properties: { text: { type: 'string' } }, required: ['text'], additionalProperties: false },
          render: (args, value) => [{ type: 'text', text: String(value?.text ?? '') }],
        },
        async execute(args) {
          const action = args?.action
          const source = normalizeSource(args?.source)
          if (action === 'list') {
            const limit = Math.min(Math.max(Number(args?.limit) || 20, 1), 50)
            const { chats, counts } = await store.list({ source, limit: 2000 })
            const titles = new Map(chats.map((chat) => [chat.id, chat.title]))
            const needle = typeof args?.query === 'string' ? args.query.trim().toLowerCase() : ''
            const matched = needle
              ? chats.filter((chat) =>
                  [chat.title, chat.project, chat.preview, chat.model].some((value) =>
                    typeof value === 'string' ? value.toLowerCase().includes(needle) : false,
                  ),
                )
              : chats
            const rows = matched.slice(0, limit).map((chat) =>
              [
                `- ${chat.title}`,
                `  source: ${chat.source} | project: ${chat.project} | updated: ${new Date(chat.updatedAt).toISOString().slice(0, 16)}`,
                `  messages: ${chat.counts?.messages ?? 'unknown'} (${chat.counts?.user ?? '?'} user, ${chat.counts?.assistant ?? '?'} assistant)${chat.model ? ` | model: ${chat.model}` : ''}`,
                chat.kind === 'subagent' ? `  sub-session of: ${titles.get(chat.parentId) ?? 'its parent session'}` : '',
                `  id: ${chat.id}`,
              ]
                .filter((line) => line !== '')
                .join('\n'),
            )
            const text = [
              `Found ${matched.length} of ${counts.all} chats (${counts.claude} Claude, ${counts.codex} Codex).`,
              matched.length > rows.length ? `Showing the ${rows.length} most recent.` : '',
              '',
              ...rows,
            ]
              .filter((line) => line !== '')
              .join('\n')
            return { text }
          }
          if (action === 'read' || action === 'summarize') {
            if (source === 'all' || typeof args?.id !== 'string') throw new Error('read and summarize need a source and an id from "list"')
            const chat = await store.detail({ source, id: args.id })
            if (action === 'summarize') {
              const note = await store.summarise({ source, id: args.id })
              return { text: note.markdown }
            }
            const header = `# ${chat.summary.title}\n${chat.summary.source} chat \u00b7 ${chat.summary.project} \u00b7 ${chat.messages.length} messages\n\n`
            let body = ''
            for (const message of chat.messages) {
              const chunk = `**${message.role === 'user' ? 'User' : 'Assistant'}**${message.time ? ` \u00b7 ${new Date(message.time).toISOString().slice(0, 16).replace('T', ' ')}` : ''}\n${message.text}\n\n`
              if (body.length + chunk.length > 40_000) {
                body += `\u2026 transcript truncated after ${Math.round(body.length / 1000)}k characters.\n`
                break
              }
              body += chunk
            }
            return { text: header + body }
          }
          throw new Error(`Unknown action "${String(action)}"`)
        },
      }
}
