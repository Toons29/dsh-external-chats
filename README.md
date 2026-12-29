# External chats — a DeepSeek Harness plugin

Brings your local **Claude Code** and **Codex (ChatGPT)** conversations into DeepSeek Harness, inside the native sidebar.

Under the **New session** button a **Regular | External** split toggle switches the sidebar list:

- **Regular** — the normal DeepSeek Harness sidebar (workspaces and sessions), exactly as shipped.
- **External** — the same sidebar list, filled with your local Claude Code and Codex chats, grouped by project folder. Each row carries a Claude or ChatGPT logo, a relative time, and nested sub-sessions where the source app records them.

Clicking an External chat opens its transcript in a detail view where you can read it, **Copy as context**, **Summarize** it into a note with action points, or **Import into DeepSeek** to turn it into a regular DeepSeek chat you can continue in.

## Requirements

- DeepSeek Harness **0.4.0-rc.1 or later in the 0.4 line** (`engines.dsh: ^0.4.0-rc.1`).
- Chat logs on the same machine: Claude Code under `~/.claude/projects`, Codex under `~/.codex`, and optionally the Claude desktop app's session registry.

Nothing has to be installed with npm before using it; the plugin is plain JavaScript with no dependencies.

## Install on another PC

**Straight from GitHub source (recommended):**

```sh
dsh plugin --profile <profile> add github:Toons29/dsh-external-chats
```

or from an agent session:

```text
plugin_manager  action: install_bundle  target: github:Toons29/dsh-external-chats
```

The source repository is <https://github.com/Toons29/dsh-external-chats>. To pin a known commit, append `#<commit-sha>` to the `github:` spec. The package is plain JavaScript with no build step and no dependencies, so a git install needs no build-script approval.

**From a tarball:** copy `dist/dsh-external-chats-1.0.1.tgz` to the other machine.

**From a terminal, with the DSH CLI available:**

```sh
dsh plugin --profile <profile> add ./dsh-external-chats-1.0.1.tgz
```

Then start DSH with that profile (or just restart the desktop app if `<profile>` is its normal profile). The `dsh plugin` command accepts a path to the tarball directly and links the bundle into the profile.

**From the desktop app / an agent session**, install the same file with the plugin manager:

```text
plugin_manager  action: install_bundle  target: C:\path\to\dsh-external-chats-1.0.1.tgz
```

**From Plugins → Add plugin**: install the local tarball path if your DSH build offers the local path choice.

After installing, **Plugins** should list **External chats** with its icon. Open any conversation: the Regular | External toggle appears under **New session**. If the plugin was installed while DSH was already open, reload the page (client code) and, if the host half was not activated, restart DSH once.

### Updating to a newer release

A Git install is locked to the commit it resolved when it was added. To move to a newer release, remove the bundle and add it again — in Plugins, or from an agent session:

```text
plugin_manager  action: remove_bundle  target: dsh-external-chats
plugin_manager  action: install_bundle  target: github:Toons29/dsh-external-chats
```

With the CLI (with DSH closed for that profile):

```sh
dsh plugin --profile <profile> remove dsh-external-chats
dsh plugin --profile <profile> add github:Toons29/dsh-external-chats
```

To pin a known release, install `github:Toons29/dsh-external-chats#<commit-sha>`. The imported-chat map in `~/.dsh/external-chats/imports.json` and your imported DeepSeek sessions are kept.

### Upgrading from the earlier development copy

Earlier builds of this plugin were installed from this checkout as `@local/external-chats`. That name is retired. Remove the old bundle first (`plugin_manager remove_bundle @local/external-chats`, or `dsh plugin remove @local/external-chats`) and then install the tarball.

## What it does

- Lists every local **Codex** rollout (`~/.codex/sessions`, `~/.codex/archived_sessions`) and every **Claude Code** session (`~/.claude/projects/**/<session>.jsonl`).
- Groups conversations by **project folder**: collapsible folder rows, newest activity first. Nested repos and `.claude/worktrees/*` sessions fold into their parent project.
- Shows **sub-sessions nested under their parent**: Claude's spawned side sessions (`spawnedFrom` in the desktop app's `claude-code-sessions` registry, with the app's own titles and archived flag) and its per-task agent transcripts (`<session>/subagents/agent-*.jsonl`, labelled from the matching `.meta.json`). Codex child threads from `thread_spawn_edges` are nested the same way when their rollout is still on disk.
- Filter by source: **All**, **Claude**, **Codex** (header sliders menu in the sidebar view, segmented control in the detail view), with search, a refresh button, and counts in the detail view. A rescan re-reads the log folders; returning to the window also refreshes (at most once per 30 s).
- Tags each chat with its source logo, project, last activity, message count, model, and archived state.
- Opens the full transcript (user and assistant text turns; progress notes marked) with paging for long chats.
- **Copy as context** writes the conversation as Markdown to the clipboard; **Copy & go to chat** copies it and jumps back to the current DeepSeek conversation so it can be pasted as context.
- **Import into DeepSeek** turns the conversation into a real DeepSeek Harness session, in the matching workspace (or the home workspace / a new workspace for the chat's project folder). The new chat opens immediately and can be continued like any other chat. A second import of the same source chat reopens the same DeepSeek session.
- **Summarize** builds a deterministic note: *What was asked*, *How it ended*, *Action points* (unchecked checkboxes found in the transcript), and *Tools used*. **Save note** writes it to `~/Documents/DSH notes/YYYY-MM-DD-<source>-<slug>.md` (configurable).
- The `external_chats` agent tool lets the model list/search external chats and read or summarize one, e.g. "summarize my last Codex chat about the USB stick".

Everything is local. The plugin reads log files and makes no network calls and no model calls itself. The summary is a deterministic digest. The only model requests are the normal Harness requests when you continue an imported chat, plus whatever the agent does when you ask it to use the `external_chats` tool.

### Import details

The import writes a normal Harness session log (turn/step/message events with a leading protected system message and the source title) through `sessionPersistence` while the session is still cold, then attaches it to a workspace and resumes it. Doing it cold avoids the live agent's in-memory turn counter being stale: appending imported turns to an already-created live agent made its next turn reuse number 1 and corrupted the log. The source-chat → DeepSeek-session id map is stored in `~/.dsh/external-chats/imports.json`.

## Configuration

The bundle row accepts these optional fields (all optional, no schema):

```yaml
- id: external-chats
  name: 'dsh-external-chats'
  config:
    codexHome: D:\agent-data\.codex          # default: %CODEX_HOME% or ~/.codex
    claudeHome: D:\agent-data\.claude        # default: %CLAUDE_CONFIG_DIR% or ~/.claude
    claudeDataHome: D:\Claude-Data           # optional: Claude desktop app data folder
    notesDirectory: D:\notes                 # default: ~/Documents/DSH notes
```

On Windows the Claude desktop registry is discovered under `%LOCALAPPDATA%\Claude-Data\*\claude-code-sessions`. On macOS the plugin looks under `~/Library/Application Support/Claude-Data` and `Claude`; on Linux under `~/.config/Claude-Data` and `~/.config/Claude`. Set `claudeDataHome` (or `CLAUDE_DATA_HOME`) if the app puts `claude-code-sessions` somewhere else. The registry is optional: without it chats still list, using JSONL titles and no desktop-side-session nesting.

## Privacy and limits

- Only local files are read; chats in the Claude or Codex **web** apps are not visible.
- The host route is `auth: 'anonymous'` because DSH 0.3+ requires an auth ticket for raw routes; access control is a strict loopback `Host` check inside the handler. It binds to the same loopback web server as the Harness UI.
- Claude sessions that contain no user or assistant text (tool-only or scheduled-task runs with a single synthetic prompt) are skipped.
- Tool calls and reasoning are counted but not shown line by line.
- Imported chats carry the conversation text only (no tool calls/reasoning); new replies use the DeepSeek profile's default model.
- The summary note is a heuristic digest, not a model-written summary.
- No deep link back into the Claude or Codex app.

## How it works (maintainers)

- `index.js` — Host half. Registers the loopback prefix route `/api/external-chats/...` (`chats`, `chat`, `summary`, `note`, `import`, `asset/*`), and the optional `external_chats` tool when the profile has a tool registry.
- `chat-sources.js` — reads/normalizes JSONL logs (pure Node), caches per file by mtime + size. Codex items come from `event_msg/item_completed` (falling back to `response_item` messages); Claude from `user`/`assistant` records, skipping sidechains, tool-result-only turns and CLI-injected markup. Titles: Claude `custom-title.json` / desktop registry, Codex `session_index.jsonl`. Parent links: Claude `spawnedFrom`, Codex `thread_spawn_edges` (through `node:sqlite` when present).
- `client.js` — browser half: the split toggle is a HOC layer in `sidebar.session.action` (in the New-session row, under the button, styled like the Plugins / Automation tasks nav rows). While External is selected it registers a `sidebar.workspaces` occupant at priority `-1` (shadows the shipped workspace browser; disposing restores the untouched Regular browser). It also holds the `external-chats` main panel for transcript/summary/import and the `external_chats` sidebar browsing view.
- `import-chat.js` — cold session import path (see above). In DSH 0.4 a Workspace no longer exposes `.path`; the importer reads its directory from the registry's `environments.mainDirectory(workspace.defaultEnvironmentId)` (with the old `workspace.path` fallback), so imported sessions get a real `cwd` in their lossless-JSON header.
- `media/` — processed source logos served by `/api/external-chats/asset/*` and used as CSS masks. The original attachments are not shipped.
- `locale/*.json` — plugin manager metadata (title, description). `locale/en.json`/`nl.json`; UI strings live in `client.js`.

### Development checks

```sh
node --check index.js && node --check client.js && node --check chat-sources.js && node --check import-chat.js
node test-parse.mjs     # data-layer smoke test against this machine's logs
node test-tool.mjs      # stubbed Host ctx: route + tool registration + list/read/summarize
pnpm pack               # produces dsh-external-chats-<version>.tgz
```

`files` in `package.json` is the packing allow-list: runtime JS, patch, locales, media, icon, README and LICENSE are included; tests and the source logo originals are not.
