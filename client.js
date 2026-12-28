window.__ModuleLoader__.load({
  id: 'dsh-external-chats',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const { useCallback, useEffect, useMemo, useRef, useState } = React

    const PANEL_ID = 'external-chats'
    const API = '/api/external-chats'

    const LOCALE = {
      en: {
        'nav.title': 'External chats',
        'mode.label': 'Chat source',
        'mode.regular': 'Regular',
        'mode.external': 'External',
        'sidebar.title': 'External chats',
        'sidebar.refresh': 'Rescan external chats',
        'sidebar.search': 'Search external chats',
        'sidebar.filter': 'Filter external chats',
        'sidebar.clearSearch': 'Clear search',
        'sidebar.loading': 'Scanning chats\u2026',
        'sidebar.empty': 'No external chats',
        'sidebar.emptySearch': 'No matching external chats',
        'sidebar.error': 'Could not load external chats',
        'sidebar.retry': 'Retry',
        'page.title': 'External chats',
        'page.subtitle': 'Claude Code and Codex (ChatGPT) conversations on this machine',
        'filter.all': 'All',
        'filter.claude': 'Claude',
        'filter.codex': 'Codex',
        'search.placeholder': 'Search titles, projects, and first messages',
        'action.refresh': 'Rescan chat logs',
        'action.copy': 'Copy as context',
        'action.import': 'Import into DeepSeek',
        'action.importing': 'Importing\u2026',
        'toast.imported': 'Chat imported \u2014 opening it in DeepSeek',
        'hint.import': 'Creates a new DeepSeek chat with this transcript as history, then opens it so you can continue the conversation',
        'action.copyAndGo': 'Copy & go to chat',
        'action.copyNote': 'Copy note',
        'action.summarize': 'Summarize',
        'action.saveNote': 'Save note',
        'action.back': 'Transcript',
        'action.more': 'Show more messages',
        'action.expand': 'Show sub-sessions',
        'action.collapse': 'Hide sub-sessions',
        'action.parent': 'Part of',
        'tag.archived': 'Archived',
        'tag.subagent': 'Sub',
        'meta.subagent': 'sub-session',
        'meta.subSessions': 'sub-sessions',
        'state.loading': 'Scanning local chat logs\u2026',
        'state.emptyTitle': 'No chats found',
        'state.emptyBody': 'No Claude Code or Codex sessions were found on this machine yet.',
        'state.emptyFilterTitle': 'Nothing matches this filter',
        'state.emptyFilterBody': 'Try another source, or clear the search.',
        'state.errorTitle': 'Could not load chats',
        'state.retry': 'Try again',
        'state.selectTitle': 'Pick a chat',
        'state.selectBody': 'Choose a conversation on the left to read it, copy it as context, or turn it into a note.',
        'state.noteLoading': 'Building the note\u2026',
        'state.detailLoading': 'Opening conversation\u2026',
        'note.heading': 'Summary and action points',
        'note.asked': 'What was asked',
        'note.outcomes': 'How it ended',
        'note.actions': 'Action points',
        'note.tools': 'Tools used',
        'meta.updated': 'Updated',
        'meta.messages': 'messages',
        'meta.user': 'user',
        'meta.assistant': 'assistant',
        'meta.model': 'Model',
        'toast.copied': 'Context copied \u2014 paste it into a chat message',
        'toast.noteCopied': 'Note copied to the clipboard',
        'toast.noteSaved': 'Note saved to',
        'toast.copyFailed': 'Could not write to the clipboard',
        'source.claude': 'Claude',
        'source.codex': 'Codex',
      },
      nl: {
        'nav.title': 'Externe chats',
        'mode.label': 'Chatbron',
        'mode.regular': 'Regulier',
        'mode.external': 'Extern',
        'sidebar.title': 'Externe chats',
        'sidebar.refresh': 'Externe chats opnieuw scannen',
        'sidebar.search': 'Externe chats zoeken',
        'sidebar.filter': 'Externe chats filteren',
        'sidebar.clearSearch': 'Zoekopdracht wissen',
        'sidebar.loading': 'Chats scannen\u2026',
        'sidebar.empty': 'Geen externe chats',
        'sidebar.emptySearch': 'Geen overeenkomende externe chats',
        'sidebar.error': 'Externe chats konden niet worden geladen',
        'sidebar.retry': 'Opnieuw',
        'page.title': 'Externe chats',
        'page.subtitle': "Claude Code- en Codex (ChatGPT)-gesprekken op deze computer",
        'filter.all': 'Alles',
        'filter.claude': 'Claude',
        'filter.codex': 'Codex',
        'search.placeholder': 'Zoek op titel, project en eerste bericht',
        'action.refresh': 'Chatlogs opnieuw scannen',
        'action.copy': 'Kopieer als context',
        'action.import': 'Importeer in DeepSeek',
        'action.importing': 'Bezig met importeren\u2026',
        'toast.imported': 'Chat ge\u00efmporteerd \u2014 wordt geopend in DeepSeek',
        'hint.import': 'Maakt een nieuwe DeepSeek-chat met dit transcript als geschiedenis en opent die zodat je verder kunt praten',
        'action.copyAndGo': 'Kopieer en ga naar chat',
        'action.copyNote': 'Kopieer notitie',
        'action.summarize': 'Samenvatten',
        'action.saveNote': 'Notitie opslaan',
        'action.back': 'Gesprek',
        'action.more': 'Meer berichten',
        'action.expand': "Toon subsessies",
        'action.collapse': "Verberg subsessies",
        'action.parent': 'Onderdeel van',
        'tag.archived': 'Gearchiveerd',
        'tag.subagent': 'Sub',
        'meta.subagent': 'subsessie',
        'meta.subSessions': 'subsessies',
        'state.loading': 'Lokale chatlogs scannen\u2026',
        'state.emptyTitle': 'Geen chats gevonden',
        'state.emptyBody': 'Er zijn nog geen Claude Code- of Codex-sessies op deze computer gevonden.',
        'state.emptyFilterTitle': 'Niets gevonden voor dit filter',
        'state.emptyFilterBody': 'Kies een andere bron of wis de zoekopdracht.',
        'state.errorTitle': 'Chats konden niet worden geladen',
        'state.retry': 'Opnieuw proberen',
        'state.selectTitle': 'Kies een chat',
        'state.selectBody': 'Kies links een gesprek om het te lezen, als context te kopi\u00ebren of er een notitie van te maken.',
        'state.noteLoading': 'Notitie wordt gemaakt\u2026',
        'state.detailLoading': 'Gesprek wordt geopend\u2026',
        'note.heading': 'Samenvatting en actiepunten',
        'note.asked': 'Wat er gevraagd is',
        'note.outcomes': 'Hoe het afliep',
        'note.actions': 'Actiepunten',
        'note.tools': 'Gebruikte hulpmiddelen',
        'meta.updated': 'Bijgewerkt',
        'meta.messages': 'berichten',
        'meta.user': 'gebruiker',
        'meta.assistant': 'assistent',
        'meta.model': 'Model',
        'toast.copied': 'Context gekopieerd \u2014 plak het in een chatbericht',
        'toast.noteCopied': 'Notitie naar het klembord gekopieerd',
        'toast.noteSaved': 'Notitie opgeslagen in',
        'toast.copyFailed': 'Klembord schrijven mislukte',
        'source.claude': 'Claude',
        'source.codex': 'Codex',
      },
    }

    const CSS = `
.dshx-root { display: flex; flex-direction: column; height: 100%; min-height: 420px; min-width: 0;
  background: var(--dsw-alias-bg-base); color: var(--dsw-alias-label-primary);
  font-family: var(--dsw-font-ui, system-ui, -apple-system, "Segoe UI", sans-serif); font-size: 13px; }
.dshx-head { display: flex; flex-direction: column; gap: 12px; padding: 14px 20px 12px;
  border-bottom: 1px solid var(--dsw-alias-border-l1); flex: none; }
.dshx-head-top { display: flex; align-items: center; gap: 12px; }
.dshx-title { font-size: 15px; font-weight: 600; margin: 0; letter-spacing: -0.01em; }
.dshx-subtitle { color: var(--dsw-alias-label-secondary); font-size: 12px; margin: 2px 0 0; }
.dshx-head-actions { margin-left: auto; display: flex; align-items: center; gap: 8px; }
.dshx-controls { display: flex; align-items: center; gap: 10px; }
.dshx-seg { display: inline-flex; padding: 2px; gap: 2px; border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 8px; background: var(--dsw-alias-bg-layer-1); }
.dshx-seg-btn { border: 0; background: transparent; color: var(--dsw-alias-label-secondary); font: inherit;
  font-size: 12px; padding: 5px 12px; border-radius: 6px; cursor: pointer; display: inline-flex; align-items: center;
  gap: 6px; white-space: nowrap; }
.dshx-seg-btn:hover { color: var(--dsw-alias-label-primary); background: var(--dsw-alias-bg-layer-2); }
.dshx-seg-btn[aria-pressed="true"] { background: var(--dsw-alias-bg-overlay); color: var(--dsw-alias-label-primary);
  box-shadow: 0 1px 2px rgb(0 0 0 / 0.12); font-weight: 500; }
.dshx-count { font-variant-numeric: tabular-nums; color: var(--dsw-alias-label-secondary); font-size: 11px; opacity: 0.85; }
.dshx-search { position: relative; flex: 1; min-width: 120px; max-width: 380px; }
.dshx-search input { width: 100%; box-sizing: border-box; height: 30px; border-radius: 8px; font: inherit; font-size: 12px;
  padding: 0 10px 0 30px; color: var(--dsw-alias-label-primary); background: var(--dsw-alias-bg-layer-1);
  border: 1px solid var(--dsw-alias-border-l1); outline: none; }
.dshx-search input:focus { border-color: var(--dsw-alias-brand-primary); }
.dshx-search input::placeholder { color: var(--dsw-alias-label-secondary); }
.dshx-search svg { position: absolute; left: 9px; top: 50%; transform: translateY(-50%); color: var(--dsw-alias-label-secondary); }
.dshx-iconbtn { width: 30px; height: 30px; display: inline-flex; align-items: center; justify-content: center;
  border-radius: 8px; border: 1px solid var(--dsw-alias-border-l1); background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-secondary); cursor: pointer; padding: 0; flex: none; }
.dshx-iconbtn:hover { color: var(--dsw-alias-label-primary); background: var(--dsw-alias-bg-layer-2); }
.dshx-iconbtn:disabled { opacity: 0.5; cursor: default; }
.dshx-iconbtn.spinning svg { animation: dshx-spin 900ms linear infinite; }
.dshx-body { display: flex; flex: 1; min-height: 0; }
.dshx-list { width: 348px; flex: none; border-right: 1px solid var(--dsw-alias-border-l1); overflow-y: auto;
  padding: 6px 8px 24px; box-sizing: border-box; }
.dshx-group { display: flex; align-items: center; gap: 6px; width: 100%; box-sizing: border-box; border: 0;
  background: transparent; color: var(--dsw-alias-label-secondary); font: inherit; font-size: 11.5px; font-weight: 600;
  padding: 8px 6px 5px; border-radius: 6px; cursor: pointer; text-align: left; }
.dshx-group:hover { color: var(--dsw-alias-label-primary); background: var(--dsw-alias-bg-layer-1); }
.dshx-group:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 1px; }
.dshx-group-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dshx-group-count { font-weight: 400; color: var(--dsw-alias-label-secondary); font-variant-numeric: tabular-nums; opacity: 0.8; }
.dshx-group .dshx-chev { margin-left: auto; opacity: 0.7; transition: transform 120ms ease; }
.dshx-group[aria-expanded="true"] .dshx-chev { transform: rotate(90deg); }
.dshx-rowwrap { display: flex; align-items: stretch; }
.dshx-twisty { width: 18px; flex: none; align-self: stretch; display: inline-flex; align-items: center; justify-content: center;
  border: 0; background: transparent; color: var(--dsw-alias-label-secondary); cursor: pointer; padding: 0; border-radius: 5px; }
.dshx-twisty:hover { color: var(--dsw-alias-label-primary); background: var(--dsw-alias-bg-layer-1); }
.dshx-twisty:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: -1px; }
.dshx-twisty .dshx-chev { transition: transform 120ms ease; }
.dshx-twisty[aria-expanded="true"] .dshx-chev { transform: rotate(90deg); }
.dshx-spacer { width: 18px; flex: none; }
.dshx-row { flex: 1; min-width: 0; text-align: left; border: 1px solid transparent; background: transparent; font: inherit;
  color: inherit; border-radius: 8px; padding: 7px 8px; cursor: pointer; display: block; }
.dshx-row:hover { background: var(--dsw-alias-bg-layer-1); }
.dshx-row[aria-current="true"] { background: var(--dsw-alias-bg-layer-1); border-color: var(--dsw-alias-border-l2); }
.dshx-row:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 1px; }
.dshx-row-top { display: flex; align-items: center; gap: 6px; margin-bottom: 3px; }
.dshx-row-title { flex: 1 1 auto; min-width: 0; font-size: 13px; font-weight: 500; line-height: 1.35; overflow: hidden;
  text-overflow: ellipsis; white-space: nowrap; }
.dshx-row-meta { color: var(--dsw-alias-label-secondary); font-size: 11.5px; display: flex; gap: 6px;
  align-items: center; margin-top: 2px; min-width: 0; }
.dshx-row-time { margin-left: auto; color: var(--dsw-alias-label-secondary); font-size: 11px; opacity: 0.8; flex: none; }
.dshx-badge { display: inline-flex; align-items: center; gap: 4px; flex: none; border-radius: 5px; padding: 1px 6px;
  font-size: 10px; font-weight: 600; letter-spacing: 0.02em; text-transform: uppercase;
  border: 1px solid var(--dsw-alias-border-l2); color: var(--dsw-alias-label-primary); }
.dshx-badge[data-source="claude"] { color: var(--dsw-alias-brand-primary); border-color: var(--dsw-alias-brand-primary); }
.dshx-badge[data-source="codex"] { color: var(--dsw-alias-label-primary); background: var(--dsw-alias-bg-layer-2); }
.dshx-badge[data-archived="true"] { color: var(--dsw-alias-label-secondary); border-style: dashed; }
.dshx-dot { width: 5px; height: 5px; border-radius: 50%; background: currentColor; flex: none; }
.dshx-childline { width: 22px; flex: none; align-self: stretch; position: relative; }
.dshx-childline::before { content: ""; position: absolute; left: 9px; top: -4px; bottom: 50%; width: 1px;
  background: var(--dsw-alias-border-l2); }
.dshx-childline::after { content: ""; position: absolute; left: 9px; top: 50%; width: 8px; height: 1px;
  background: var(--dsw-alias-border-l2); }
.dshx-childline-dot { position: absolute; left: 15px; top: calc(50% - 2.5px); width: 5px; height: 5px;
  border-radius: 50%; background: var(--dsw-alias-brand-primary); }
.dshx-row[data-child="true"] { padding-top: 5px; padding-bottom: 5px; }
.dshx-row[data-child="true"] .dshx-row-title { font-weight: 400; font-size: 12.5px; color: var(--dsw-alias-label-secondary); }
.dshx-row[data-child="true"][aria-current="true"] .dshx-row-title { color: var(--dsw-alias-label-primary); }
.dshx-detail { flex: 1; min-width: 0; display: flex; flex-direction: column; }
.dshx-detail-head { padding: 16px 28px 12px; border-bottom: 1px solid var(--dsw-alias-border-l1); flex: none; }
.dshx-detail-title { font-size: 17px; font-weight: 600; margin: 0 0 6px; line-height: 1.3; letter-spacing: -0.01em; }
.dshx-detail-meta { color: var(--dsw-alias-label-secondary); font-size: 12px; display: flex; flex-wrap: wrap; gap: 4px 10px;
  align-items: center; }
.dshx-detail-meta code { font-family: var(--dsw-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace); font-size: 11px; }
.dshx-parentlink { display: inline-flex; align-items: center; gap: 4px; border: 0; background: transparent; font: inherit;
  font-size: 12px; color: var(--dsw-alias-brand-primary); cursor: pointer; padding: 0; max-width: 420px; }
.dshx-parentlink:hover { text-decoration: underline; }
.dshx-parentlink span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dshx-detail-actions { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; }
.dshx-btn { display: inline-flex; align-items: center; gap: 6px; height: 30px; padding: 0 11px; border-radius: 8px;
  font: inherit; font-size: 12px; font-weight: 500; cursor: pointer; border: 1px solid var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary); }
.dshx-btn:hover { background: var(--dsw-alias-bg-layer-2); }
.dshx-btn:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 1px; }
.dshx-btn[data-primary="true"] { border-color: var(--dsw-alias-brand-primary); color: var(--dsw-alias-brand-primary);
  background: var(--dsw-alias-bg-layer-1); }
.dshx-btn:disabled { opacity: 0.55; cursor: default; }
.dshx-scroll { flex: 1; overflow-y: auto; padding: 18px 28px 40px; scroll-behavior: smooth; }
.dshx-msg { margin: 0 0 16px; max-width: 860px; }
.dshx-msg-head { display: flex; align-items: center; gap: 8px; margin-bottom: 5px; }
.dshx-msg-role { font-size: 11px; font-weight: 600; letter-spacing: 0.04em; text-transform: uppercase; color: var(--dsw-alias-label-secondary); }
.dshx-msg-time { font-size: 11px; color: var(--dsw-alias-label-secondary); opacity: 0.75; }
.dshx-msg-body { white-space: pre-wrap; overflow-wrap: anywhere; line-height: 1.55; font-size: 13px; }
.dshx-msg[data-role="user"] .dshx-msg-body { background: var(--dsw-alias-bg-layer-1);
  border: 1px solid var(--dsw-alias-border-l1); border-radius: 10px; padding: 10px 12px; }
.dshx-more { margin: 8px 0 24px; }
.dshx-state { display: flex; flex-direction: column; align-items: center; justify-content: center;
  gap: 8px; padding: 40px; text-align: center; }
.dshx-list .dshx-state { padding: 28px 12px; }
.dshx-state h3 { margin: 0; font-size: 14px; font-weight: 600; }
.dshx-state p { margin: 0; color: var(--dsw-alias-label-secondary); font-size: 12.5px; max-width: 380px; line-height: 1.5; }
.dshx-state svg { color: var(--dsw-alias-label-secondary); opacity: 0.7; }
.dshx-spinner { width: 16px; height: 16px; border-radius: 50%; border: 2px solid var(--dsw-alias-border-l2);
  border-top-color: var(--dsw-alias-brand-primary); animation: dshx-spin 800ms linear infinite; }
.dshx-error { color: var(--dsw-alias-state-error-primary); }
.dshx-note { max-width: 820px; }
.dshx-note h2 { font-size: 13px; font-weight: 600; margin: 20px 0 8px; letter-spacing: 0.01em; }
.dshx-note h2:first-child { margin-top: 0; }
.dshx-note ul { margin: 0; padding-left: 18px; }
.dshx-note li { margin: 0 0 6px; line-height: 1.5; font-size: 13px; }
.dshx-note li.dshx-check { list-style: none; position: relative; padding-left: 20px; }
.dshx-note li.dshx-check::before { content: ""; position: absolute; left: 1px; top: 3px; width: 10px; height: 10px;
  border: 1px solid var(--dsw-alias-border-l2); border-radius: 3px; }
.dshx-chips { display: flex; flex-wrap: wrap; gap: 6px; }
.dshx-chip { font-size: 11.5px; border: 1px solid var(--dsw-alias-border-l1); background: var(--dsw-alias-bg-layer-1);
  border-radius: 999px; padding: 2px 9px; color: var(--dsw-alias-label-secondary); }
.dshx-toast { position: fixed; left: 50%; bottom: 24px; transform: translateX(-50%); z-index: 60;
  background: var(--dsw-alias-bg-overlay); border: 1px solid var(--dsw-alias-border-l2); color: var(--dsw-alias-label-primary);
  border-radius: 9px; padding: 9px 14px; font-size: 12px; box-shadow: 0 8px 24px rgb(0 0 0 / 0.22); max-width: 70vw; }
.dshx-muted { color: var(--dsw-alias-label-secondary); }
@keyframes dshx-spin { to { transform: rotate(360deg); } }
@media (max-width: 900px) { .dshx-list { width: 280px; } .dshx-scroll, .dshx-detail-head { padding-left: 18px; padding-right: 18px; } }

/* ---- Regular | External split toggle, styled like a sidebar nav row ---- */
.dsx-session-layer { flex: 1 1 auto; min-width: 0; width: 100%; display: flex; flex-direction: column;
  align-items: stretch; gap: 4px; }
.dsx-mode-wrap { position: relative; display: flex; align-items: center; gap: var(--dsh-sidebar-label-gap, 6px);
  width: 100%; min-height: 32px; box-sizing: border-box;
  padding: 5px calc(var(--dsh-sidebar-row-padding, 12px) - var(--dsh-sidebar-paint-inset, 3px));
  border-inline: var(--dsh-sidebar-paint-inset, 3px) solid transparent;
  border-radius: var(--dsw-radius-md, 10px); color: var(--dsw-alias-label-primary); }
.dsx-mode-glyph { flex: none; display: inline-flex; align-items: center; justify-content: center; width: 16px; height: 16px; }
.dsx-mode { position: relative; flex: 1; min-width: 0; display: grid; grid-template-columns: 1fr 1fr;
  align-items: center; height: 22px; --dsx-mode-x: 0%; }
.dsx-mode[data-mode="external"] { --dsx-mode-x: 100%; }
.dsx-mode-thumb { position: absolute; top: 0; bottom: 0; left: 0; width: 50%;
  border-radius: var(--dsw-radius-sm, 6px);
  background: var(--dsw-alias-interactive-bg-hover, var(--dsw-alias-bg-layer-2));
  transform: translateX(var(--dsx-mode-x)); transition: transform 230ms cubic-bezier(0.32, 0.72, 0, 1);
  pointer-events: none; }
.dsx-mode-btn { position: relative; z-index: 1; height: 22px; border: 0; background: transparent; padding: 0; margin: 0;
  font: inherit; font-size: 14px; line-height: 20px; font-weight: 400; color: var(--dsw-alias-label-secondary);
  border-radius: var(--dsw-radius-sm, 6px); cursor: pointer; white-space: nowrap; transition: color 160ms ease; }
.dsx-mode-btn:hover, .dsx-mode-btn[aria-checked="true"] { color: var(--dsw-alias-label-primary); }
.dsx-mode-btn:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: -1px; }
@media (prefers-reduced-motion: reduce) { .dsx-mode-thumb { transition: none; } }

/* ---- External chats browser in the sidebar (mirrors the workspaces browser) ---- */
.dsx-sb { position: relative; flex: 1; min-height: 0; display: flex; flex-direction: column; box-sizing: border-box;
  color: var(--dsw-alias-label-primary); }
.dsx-sb-header { position: relative; flex: none; display: flex; align-items: center; justify-content: flex-end; gap: 4px;
  height: 36px; padding-left: var(--dsh-sidebar-row-padding, 12px); margin-bottom: 0; box-sizing: border-box;
  border-radius: var(--dsw-radius-md, 10px); overflow: hidden; color: var(--dsw-alias-label-tertiary); }
.dsx-sb-label { position: relative; left: -1px; flex: none; max-width: 45%; min-width: 0; overflow: hidden;
  white-space: nowrap; line-height: 20px; opacity: 1; visibility: visible;
  transition: max-width 180ms var(--ds-ease-in-out, ease), margin-right 180ms ease, opacity 120ms ease,
    transform 180ms ease, visibility 0s linear; }
.dsx-sb-label.hidden { max-width: 0; margin-right: -4px; opacity: 0; transform: translateX(-4px); visibility: hidden;
  transition-delay: 0s, 0s, 0s, 0s, 180ms; }
.dsx-sb-searchslot { flex: 1; max-width: 28px; min-width: 0; display: flex; align-items: center; margin-left: auto;
  padding-left: 0; box-sizing: border-box; transition: max-width 180ms ease, padding-left 180ms ease; }
.dsx-sb-searchslot.expanded { max-width: 100%; }
.dsx-sb-search { display: flex; align-items: center; height: 28px; max-width: 28px; min-width: 0; box-sizing: border-box;
  cursor: pointer; border: 0.5px solid transparent; border-radius: var(--dsw-radius-md, 10px); }
.dsx-sb-search.expanded { width: 100%; max-width: none; height: 32px; padding: 0 4px 0 0;
  border-color: var(--dsw-alias-border-l4, var(--dsw-alias-border-l1)); background: transparent;
  color: var(--dsw-alias-label-tertiary); }
.dsx-sb-searchbtn { flex: none; display: inline-flex; align-items: center; justify-content: center; width: 28px; height: 28px;
  border: none; border-radius: var(--dsw-radius-sm, 6px); padding: 0; background: transparent; cursor: pointer;
  color: var(--dsw-alias-label-secondary); }
.dsx-sb-search.expanded .dsx-sb-searchbtn { height: 32px; background: transparent; }
.dsx-sb-searchbtn:hover { background: var(--dsw-alias-interactive-bg-hover, var(--dsw-alias-bg-layer-1)); }
.dsx-sb-search.expanded .dsx-sb-searchbtn:hover { background: transparent; }
.dsx-sb-searchinput { flex: 1; width: 0; min-width: 0; border: none; outline: none; background: transparent; padding: 0; margin: 0;
  opacity: 0; pointer-events: none; font-size: 13px; line-height: 18px; color: var(--dsw-alias-label-primary);
  transition: opacity 120ms ease; }
.dsx-sb-search.expanded .dsx-sb-searchinput { margin-left: -2px; opacity: 1; pointer-events: auto; }
.dsx-sb-searchinput::placeholder { color: var(--dsw-alias-label-tertiary); }
.dsx-sb-clear { flex: none; display: inline-flex; align-items: center; justify-content: center; width: 24px; height: 24px;
  border: none; border-radius: var(--dsw-radius-sm, 6px); padding: 0; background: transparent; cursor: pointer;
  color: var(--dsw-alias-label-secondary); }
.dsx-sb-clear:hover { background: var(--dsw-alias-interactive-bg-hover, var(--dsw-alias-bg-layer-1)); }
.dsx-sb-headactions { position: relative; flex: none; display: flex; align-items: center; gap: 4px; max-width: 60px;
  opacity: 1; overflow: visible; visibility: visible;
  transition: max-width 180ms ease, opacity 120ms ease, transform 180ms ease, visibility 0s linear; }
.dsx-sb-headactions.hidden { max-width: 0; opacity: 0; transform: translateX(4px); visibility: hidden; pointer-events: none;
  transition-delay: 0s, 0s, 0s, 180ms; }
.dsx-sb-iconbtn { flex: none; display: inline-flex; align-items: center; justify-content: center; width: 28px; height: 28px;
  border: none; border-radius: var(--dsw-radius-sm, 6px); padding: 0; background: transparent; cursor: pointer;
  color: var(--dsw-alias-label-secondary); }
.dsx-sb-iconbtn:hover { background: var(--dsw-alias-interactive-bg-hover, var(--dsw-alias-bg-layer-1)); }
.dsx-sb-iconbtn:disabled { opacity: .5; cursor: default; }
.dsx-sb-iconbtn.spinning svg { animation: dshx-spin 900ms linear infinite; }
.dsx-sb-menu { position: absolute; top: 32px; right: 0; z-index: 20; display: flex; flex-direction: column; gap: 2px;
  min-width: 140px; padding: 4px; background: var(--dsw-alias-bg-overlay); border: 1px solid var(--dsw-alias-border-l2);
  border-radius: var(--dsw-radius-md, 10px); box-shadow: 0 8px 24px rgb(0 0 0 / 0.22); }
.dsx-sb-menuitem { border: 0; background: transparent; color: var(--dsw-alias-label-primary); font: inherit; font-size: 13px;
  text-align: left; padding: 6px 8px; border-radius: 6px; cursor: pointer; }
.dsx-sb-menuitem:hover { background: var(--dsw-alias-interactive-bg-hover, var(--dsw-alias-bg-layer-1)); }
.dsx-sb-menuitem[aria-checked="true"] { background: var(--dsw-alias-interactive-bg-hover, var(--dsw-alias-bg-layer-2)); font-weight: 600; }
.dsx-sb-list { flex: 1; min-height: 0; overflow-y: auto; overflow-x: hidden; box-sizing: border-box;
  margin-left: -4px; margin-right: calc(2px - var(--dsh-sidebar-inline-padding, 8px)); padding-left: 4px;
  padding-right: calc(var(--dsh-sidebar-inline-padding, 8px) - var(--dsh-scrollbar-width, 8px) - 2px);
  padding-bottom: 16px; scrollbar-gutter: stable; }
.dsx-sb-section { position: relative; }
.dsx-sb-section + .dsx-sb-section { margin-top: 4px; }
.dsx-sb-section > * + * { margin-top: 2px; }
.dsx-sb-group { display: flex; align-items: center; gap: var(--dsh-sidebar-label-gap, 6px); width: 100%; height: 32px;
  box-sizing: border-box; padding: 0 8px;
  padding-inline-start: calc(var(--dsh-sidebar-row-padding, 12px) - var(--dsh-sidebar-paint-inset, 3px));
  border: none; border-inline: var(--dsh-sidebar-paint-inset, 3px) solid transparent;
  border-radius: var(--dsw-radius-md, 10px); background: transparent; background-clip: padding-box; font: inherit;
  font-size: 14px; line-height: 20px; color: var(--dsw-alias-label-primary); text-align: left; cursor: pointer; }
.dsx-sb-group:hover { background-color: var(--dsw-alias-interactive-bg-hover, var(--dsw-alias-bg-layer-1)); }
.dsx-sb-slot { flex: none; width: 16px; height: 20px; display: inline-flex; align-items: center; justify-content: center;
  color: var(--dsw-alias-label-tertiary); }
.dsx-sb-folder[data-active="true"] { color: var(--dsw-alias-state-business-primary); }
.dsx-sb-arrow { transition: transform 140ms ease; flex: none; }
.dsx-sb-ptext { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
.dsx-sb-title { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 14px; line-height: 20px; }
.dsx-sb-rowwrap { position: relative; display: flex; align-items: center; }
.dsx-sb-row { display: flex; align-items: center; width: 100%; height: 32px; box-sizing: border-box; gap: 0; padding: 0 8px;
  padding-inline-start: calc(var(--dsh-sidebar-row-padding, 12px) - var(--dsh-sidebar-paint-inset, 3px) + 12px);
  border: none; border-inline: var(--dsh-sidebar-paint-inset, 3px) solid transparent;
  border-radius: var(--dsw-radius-md, 10px); background: transparent; background-clip: padding-box;
  color: var(--dsw-alias-label-primary); font: inherit; text-align: left; cursor: pointer; }
.dsx-sb-row:hover, .dsx-sb-row[aria-current="true"] {
  background-color: var(--dsw-alias-interactive-bg-hover, var(--dsw-alias-bg-layer-1)); }
.dsx-sb-rowtitle { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 14px;
  line-height: 20px; margin: 0 12px 0 var(--dsh-sidebar-label-gap, 6px); }
.dsx-sb-row[data-child="true"] .dsx-sb-rowtitle { color: var(--dsw-alias-label-secondary); }
.dsx-sb-time { flex: none; font-size: 10px; line-height: 16px; color: var(--dsw-alias-label-tertiary); margin-inline-end: -1px; }
.dsx-sb-twisty { position: absolute; left: 2px; top: 50%; transform: translateY(-50%); width: 18px; height: 24px;
  display: inline-flex; align-items: center; justify-content: center; border: 0; background: transparent;
  color: var(--dsw-alias-label-tertiary); padding: 0; cursor: pointer; border-radius: 5px; z-index: 1; }
.dsx-sb-twisty:hover { background: var(--dsw-alias-interactive-bg-hover, var(--dsw-alias-bg-layer-1)); }
.dsx-sb-twisty svg { transition: transform 120ms ease; }
.dsx-sb-twisty[aria-expanded="true"] svg { transform: rotate(90deg); }
.dsx-sb-row:focus-visible, .dsx-sb-group:focus-visible, .dsx-sb-twisty:focus-visible, .dsx-sb-iconbtn:focus-visible,
.dsx-sb-searchbtn:focus-visible, .dsx-sb-menuitem:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: -1px; }
.dsx-sb-empty { padding: 10px 12px; font-size: 12px; line-height: 18px; color: var(--dsw-alias-label-tertiary); text-align: left; }
.dsx-sb-empty .dshx-btn { margin-top: 8px; }
.dsx-logo { flex: none; display: inline-block; width: 15px; height: 15px; }
.dsx-logo[data-source="codex"] { background-color: currentColor;
  -webkit-mask-image: url('/api/external-chats/asset/chatgpt-mask.png'); mask-image: url('/api/external-chats/asset/chatgpt-mask.png');
  -webkit-mask-size: contain; mask-size: contain; -webkit-mask-repeat: no-repeat; mask-repeat: no-repeat;
  -webkit-mask-position: center; mask-position: center; }
.dsx-logo[data-source="claude"] { background-color: #d97757;
  -webkit-mask-image: url('/api/external-chats/asset/claude-64.png'); mask-image: url('/api/external-chats/asset/claude-64.png');
  -webkit-mask-size: contain; mask-size: contain; -webkit-mask-repeat: no-repeat; mask-repeat: no-repeat;
  -webkit-mask-position: center; mask-position: center; }
@media (prefers-reduced-motion: reduce) {
  .dsx-sb-arrow, .dsx-sb-twisty svg, .dsx-sb-label, .dsx-sb-searchslot, .dsx-sb-headactions, .dsx-sb-searchinput {
    transition: none; animation: none; }
}

`

    const ICON = {
      search: h('path', { d: 'M10.5 4a6.5 6.5 0 1 0 3.98 11.64l3.94 3.94 1.42-1.42-3.94-3.94A6.5 6.5 0 0 0 10.5 4Zm0 2a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9Z' }),
      refresh: h('path', { d: 'M12 5V2L7 6l5 4V7a5 5 0 1 1-5 5H5a7 7 0 1 0 7-7Z' }),
      copy: h('path', { d: 'M8 3h8a2 2 0 0 1 2 2v10h-2V5H8V3Zm-3 4h9a2 2 0 0 1 2 2v11a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7Zm2 2v10h7V9H7Z' }),
      sparkle: h('path', { d: 'M12 2l1.9 5.6L19.5 9l-4.4 3.2L16.8 18 12 14.7 7.2 18l1.7-5.8L4.5 9l5.6-1.4L12 2Z' }),
      note: h('path', { d: 'M5 3h9l5 5v13H5V3Zm8 2H7v14h10V9h-4V5Z' }),
      back: h('path', { d: 'M11.4 5.4 4.8 12l6.6 6.6 1.4-1.4-4.2-4.2H20v-2H8.6l4.2-4.2-1.4-1.4Z' }),
      chats: h('path', { d: 'M4 4h11a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H9l-4 3v-3H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm12 4h3a2 2 0 0 1 2 2v5a2 2 0 0 1-1 1.7V20l-3-2h-4a2 2 0 0 1-2-2v-1h3a4 4 0 0 0 4-4V8Z' }),
      folder: h('path', { d: 'M3 6a2 2 0 0 1 2-2h4.2l1.8 2H19a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6Zm2 2v9h14V8H9.4L7.6 6H5v2Z' }),
      chevron: h('path', { d: 'M9.3 5.3 8 6.6l5.4 5.4L8 17.4l1.3 1.3L15.9 12 9.3 5.3Z' }),
      import: h('path', { d: 'M11 3h2v7.2l2.6-2.6 1.4 1.4L12 14l-5-5 1.4-1.4L11 10.2V3ZM5 16h14v2H5z' }),
    }

    function Icon({ name, size = 14, className }) {
      return h(
        'svg',
        { className, width: size, height: size, viewBox: '0 0 24 24', fill: 'currentColor', 'aria-hidden': true, focusable: 'false' },
        ICON[name] ?? ICON.chats,
      )
    }

    function PanelIcon({ size = 20, active = false }) {
      return h(
        'svg',
        {
          width: size,
          height: size,
          viewBox: '0 0 24 24',
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: 1.7,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
          opacity: active ? 1 : 0.82,
          'aria-hidden': true,
          focusable: 'false',
        },
        h('path', { d: 'M4.5 5.5h11a1.5 1.5 0 0 1 1.5 1.5v6.5a1.5 1.5 0 0 1-1.5 1.5H9l-3.5 2.6V15H4.5A1.5 1.5 0 0 1 3 13.5V7a1.5 1.5 0 0 1 1.5-1.5Z' }),
        h('path', { d: 'M18 9.5h1.5A1.5 1.5 0 0 1 21 11v5.2a1.5 1.5 0 0 1-1.5 1.5H18v1.8l-3-1.8', opacity: 0.55 }),
        h('path', { d: 'M6.8 9.4h6.4M6.8 12h4.2', opacity: 0.75 }),
      )
    }

    async function api(path, init) {
      const response = await fetch(`${API}${path}`, {
        ...init,
        headers: { 'content-type': 'application/json', ...(init && init.headers ? init.headers : {}) },
      })
      let payload = null
      try {
        payload = await response.json()
      } catch {
        /* non-JSON failure */
      }
      if (!response.ok || !payload || payload.ok !== true) {
        const message = payload && payload.error ? payload.error : `Request failed (${response.status})`
        throw new Error(message)
      }
      return payload.data
    }

    function sourceLabel(t, source) {
      return source === 'claude' ? t('source.claude') : t('source.codex')
    }

    function relativeTime(ms) {
      if (!ms) return ''
      const diff = Date.now() - ms
      if (diff < 45_000) return 'just now'
      const minutes = Math.round(diff / 60_000)
      if (minutes < 60) return `${minutes}m ago`
      const hours = Math.round(minutes / 60)
      if (hours < 24) return `${hours}h ago`
      const days = Math.round(hours / 24)
      if (days < 7) return `${days}d ago`
      return new Date(ms).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: diff > 300 * 86_400_000 ? 'numeric' : undefined })
    }

    function clockTime(ms) {
      if (!ms) return ''
      return new Date(ms).toLocaleString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })
    }

    function transcriptMarkdown(chat, messages) {
      const lines = [`# ${chat.title}`, '']
      lines.push(`**Source:** ${chat.source === 'codex' ? 'Codex / ChatGPT' : 'Claude Code'} \u00b7 **Project:** ${chat.project}`)
      if (chat.cwd) lines.push(`**Folder:** \`${chat.cwd}\``)
      if (chat.model) lines.push(`**Model:** ${chat.model}`)
      if (chat.counts) lines.push(`**Messages:** ${chat.counts.messages} (${chat.counts.user} user, ${chat.counts.assistant} assistant)`, '')
      lines.push('---', '')
      for (const message of messages) {
        lines.push(`**${message.role === 'user' ? 'User' : 'Assistant'}**${message.time ? ` \u00b7 ${clockTime(message.time)}` : ''}`, '', message.text, '')
      }
      return lines.join('\n')
    }

    function Badge({ t, chat }) {
      return h(
        'span',
        { className: 'dshx-badge', 'data-source': chat.source, 'data-archived': chat.archived ? 'true' : undefined },
        h('span', { className: 'dshx-dot' }),
        sourceLabel(t, chat.source),
      )
    }

    function ChatRow({ t, chat, selected, onSelect, hasChildren, expanded, onToggle, child, depth = 0, childCount = 0 }) {
      const meta = child
        ? [t('meta.subagent'), relativeTime(chat.updatedAt)]
        : [
            chat.counts ? `${chat.counts.messages} ${t('meta.messages')}` : '',
            childCount > 0 ? `${childCount} ${t('meta.subSessions')}` : '',
            relativeTime(chat.updatedAt),
          ].filter(Boolean)
      const twisty = hasChildren
        ? h(
            'button',
            {
              type: 'button',
              className: 'dshx-twisty',
              'aria-expanded': expanded ? 'true' : 'false',
              'aria-label': expanded ? t('action.collapse') : t('action.expand'),
              title: expanded ? t('action.collapse') : t('action.expand'),
              onClick: (event) => {
                event.stopPropagation()
                onToggle(chat)
              },
            },
            h(Icon, { name: 'chevron', size: 12, className: 'dshx-chev' }),
          )
        : null
      return h(
        'div',
        { className: 'dshx-rowwrap' },
        child
          ? h(
              React.Fragment,
              null,
              h(
                'span',
                { className: 'dshx-childline', style: { marginLeft: `${Math.min(depth - 1, 2) * 14}px` }, 'aria-hidden': true },
                h('span', { className: 'dshx-childline-dot' }),
              ),
              hasChildren ? twisty : h('span', { className: 'dshx-spacer', style: { width: '6px' } }),
            )
          : hasChildren
            ? twisty
            : h('span', { className: 'dshx-spacer' }),
        h(
          'button',
          {
            type: 'button',
            className: 'dshx-row',
            'data-child': child ? 'true' : undefined,
            'aria-current': selected ? 'true' : undefined,
            onClick: () => onSelect(chat),
            title: chat.counts
              ? `${chat.title} \u00b7 ${chat.project} \u00b7 ${chat.counts.messages} ${t('meta.messages')}`
              : `${chat.title} \u00b7 ${chat.project}`,
          },
          h(
            'div',
            { className: 'dshx-row-top' },
            !child ? h(Badge, { t, chat }) : null,
            chat.archived ? h('span', { className: 'dshx-badge', 'data-archived': 'true' }, t('tag.archived')) : null,
            h('span', { className: 'dshx-row-title' }, chat.title),
            h('span', { className: 'dshx-row-time' }, relativeTime(chat.updatedAt)),
          ),
          child
            ? null
            : h('div', { className: 'dshx-row-meta' }, meta.map((value, index) => h('span', { key: index }, value))),
        ),
      )
    }

    function StateBlock({ icon, title, body, extra }) {
      return h(
        'div',
        { className: 'dshx-state' },
        h(Icon, { name: icon, size: 26 }),
        h('h3', null, title),
        body ? h('p', null, body) : null,
        extra ?? null,
      )
    }

    function MessageList({ t, messages, truncated }) {
      const [visible, setVisible] = useState(60)
      const shown = messages.slice(0, visible)
      return h(
        React.Fragment,
        null,
        shown.map((message) =>
          h(
            'div',
            { key: message.index ?? `${message.role}-${message.time}`, className: 'dshx-msg', 'data-role': message.role },
            h(
              'div',
              { className: 'dshx-msg-head' },
              h('span', { className: 'dshx-msg-role' }, message.role === 'user' ? 'User' : 'Assistant'),
              message.time ? h('span', { className: 'dshx-msg-time' }, clockTime(message.time)) : null,
              message.phase === 'commentary' ? h('span', { className: 'dshx-msg-time' }, '\u00b7 progress note') : null,
            ),
            h('div', { className: 'dshx-msg-body' }, message.text),
          ),
        ),
        messages.length > visible
          ? h(
              'div',
              { className: 'dshx-more' },
              h(
                'button',
                { type: 'button', className: 'dshx-btn', onClick: () => setVisible((value) => value + 80) },
                `${t('action.more')} (${messages.length - visible})`,
              ),
            )
          : null,
        truncated ? h('p', { className: 'dshx-muted' }, 'Some messages were shortened because they are very large.') : null,
      )
    }

    function NoteView({ t, note, onCopy }) {
      const section = (title, items, check) =>
        items && items.length > 0
          ? h(
              React.Fragment,
              null,
              h('h2', null, title),
              h(
                'ul',
                null,
                items.map((item, index) => h('li', { key: `${title}-${index}`, className: check ? 'dshx-check' : undefined }, item)),
              ),
            )
          : null
      return h(
        'div',
        { className: 'dshx-note' },
        h('h2', null, t('note.heading')),
        section(t('note.asked'), note.asked, false),
        section(t('note.outcomes'), note.outcomes, false),
        section(t('note.actions'), note.actions, true),
        note.tools && note.tools.length > 0
          ? h(
              React.Fragment,
              null,
              h('h2', null, t('note.tools')),
              h('div', { className: 'dshx-chips' }, note.tools.map((tool) => h('span', { key: tool.name, className: 'dshx-chip' }, `${tool.name} \u00b7 ${tool.count}`))),
            )
          : null,
        h(
          'div',
          { style: { marginTop: '22px' } },
          h('button', { type: 'button', className: 'dshx-btn', onClick: onCopy }, h(Icon, { name: 'copy' }), t('action.copyNote')),
        ),
      )
    }

    // ---- Sidebar mode (Regular | External) shared by the toggle and the shadow list ----
    const SIDEBAR_MODE_KEY = 'dsh.externalChats.sidebarMode'
    const sidebarModeStore = (() => {
      let mode = 'regular'
      try {
        if (window.localStorage.getItem(SIDEBAR_MODE_KEY) === 'external') mode = 'external'
      } catch {
        /* storage unavailable */
      }
      const listeners = new Set()
      return {
        get: () => mode,
        subscribe(listener) {
          listeners.add(listener)
          return () => listeners.delete(listener)
        },
        set(next) {
          if (next !== 'regular' && next !== 'external') return
          if (next === mode) return
          mode = next
          try {
            window.localStorage.setItem(SIDEBAR_MODE_KEY, mode)
          } catch {
            /* ignore */
          }
          for (const listener of [...listeners]) {
            try {
              listener()
            } catch (error) {
              console.warn('[external-chats] mode listener failed', error)
            }
          }
        },
      }
    })()

    // The sidebar list asks the main panel to focus one chat.
    const focusBridge = {
      listener: null,
      pending: null,
      request(id) {
        if (this.listener) this.listener(id)
        else this.pending = id
      },
    }

    // Bumped after the main panel reloads the list so the sidebar view refreshes too.
    const chatsChanged = {
      subscribers: new Set(),
      bump() {
        for (const fn of [...this.subscribers]) {
          try {
            fn()
          } catch (error) {
            console.warn('[external-chats] list subscriber failed', error)
          }
        }
      },
      subscribe(fn) {
        this.subscribers.add(fn)
        return () => this.subscribers.delete(fn)
      },
    }

    /** Group external chats by project and nest their sub-sessions. */
    function buildChatTree(filtered) {
      const byId = new Map(filtered.map((chat) => [chat.id, chat]))
      const children = new Map()
      for (const chat of filtered) {
        if (!chat.parentId || !byId.has(chat.parentId)) continue
        if (!children.has(chat.parentId)) children.set(chat.parentId, [])
        children.get(chat.parentId).push(chat)
      }
      for (const list of children.values()) list.sort((a, b) => (a.createdAt ?? 0) - (b.createdAt ?? 0))

      const knownCwds = new Set(filtered.map((chat) => chat.cwd && chat.cwd.toLowerCase()).filter(Boolean))
      const genericRoots = new Set(['projects', 'documents', 'desktop', 'downloads', 'users', 'home', 'source', 'repos'])
      const isScratch = (cwd) => /[\\/]scratch-\d/i.test(cwd)
      const rootCwdOf = (cwd) => {
        if (!cwd) return null
        if (isScratch(cwd)) return null
        let cursor = cwd
        let best = cwd
        for (let depth = 0; depth < 8; depth += 1) {
          const cut = Math.max(cursor.lastIndexOf('\\'), cursor.lastIndexOf('/'))
          if (cut <= 2) break
          cursor = cursor.slice(0, cut)
          const base = (cursor.split(/[\\/]/).pop() || '').toLowerCase()
          if (genericRoots.has(base)) break
          if (knownCwds.has(cursor.toLowerCase())) best = cursor
        }
        return best
      }
      const groupNameFor = (cwd) => {
        if (!cwd) return 'No folder'
        if (isScratch(cwd)) return 'Scratch workspaces'
        const worktree = cwd.match(/^(.*)[\\/]\.claude[\\/]worktrees[\\/][^\\/]+$/i)
        if (worktree) {
          const base = worktree[1].split(/[\\/]/).pop() || 'Project'
          return `${base} (worktree)`
        }
        return cwd.split(/[\\/]/).pop() || cwd
      }
      const groupKeyFor = (chat) => {
        if (!chat.cwd) return chat.projectKey || 'no-folder'
        if (isScratch(chat.cwd)) return 'scratch'
        const root = rootCwdOf(chat.cwd)
        return root ? `dir:${root.toLowerCase()}` : chat.projectKey || 'no-folder'
      }

      const groups = new Map()
      const groupKeyById = new Map()
      for (const chat of filtered) {
        if (chat.parentId && byId.has(chat.parentId)) continue
        const key = groupKeyFor(chat)
        const rootCwd = isScratch(chat.cwd) ? null : rootCwdOf(chat.cwd)
        if (!groups.has(key)) {
          groups.set(key, { key, name: groupNameFor(rootCwd ?? chat.cwd), cwd: rootCwd, roots: [], count: 0, latest: 0 })
        }
        const group = groups.get(key)
        group.count += 1
        group.latest = Math.max(group.latest, chat.updatedAt ?? 0)
        group.roots.push(chat)
        groupKeyById.set(chat.id, key)
      }
      for (const chat of filtered) {
        if (!(chat.parentId && byId.has(chat.parentId))) continue
        const parentKey = groupKeyById.get(chat.parentId) ?? groupKeyFor(chat)
        const group = groups.get(parentKey)
        if (!group) continue
        group.count += 1
        group.latest = Math.max(group.latest, chat.updatedAt ?? 0)
      }
      for (const group of groups.values()) group.roots.sort((a, b) => (b.updatedAt ?? 0) - (a.updatedAt ?? 0))

      const names = new Map()
      for (const group of groups.values()) names.set(group.name, (names.get(group.name) ?? 0) + 1)
      for (const group of groups.values()) {
        if (names.get(group.name) > 1 && group.cwd) {
          const parts = group.cwd.split(/[\\/]/)
          const parent = parts[parts.length - 2]
          if (parent && parent !== group.name) group.name = `${group.name} \u00b7 ${parent}`
        }
      }

      return { groups: [...groups.values()].sort((a, b) => b.latest - a.latest), children }
    }

    function ModeToggle({ t }) {
      const [mode, setMode] = useState(sidebarModeStore.get())
      useEffect(() => sidebarModeStore.subscribe(() => setMode(sidebarModeStore.get())), [])
      return h(
        React.Fragment,
        null,
        h('style', null, CSS),
        h(
          'div',
          { className: 'dsx-mode-wrap' },
          h('span', { className: 'dsx-mode-glyph', 'aria-hidden': true }, h(PanelIcon, { size: 16, active: false })),
          h(
            'div',
            { className: 'dsx-mode', 'data-mode': mode, role: 'radiogroup', 'aria-label': t('mode.label') },
            h('span', { className: 'dsx-mode-thumb', 'aria-hidden': true }),
            h(
              'button',
              {
                type: 'button',
                className: 'dsx-mode-btn',
                role: 'radio',
                'aria-checked': mode === 'regular' ? 'true' : 'false',
                onClick: () => sidebarModeStore.set('regular'),
              },
              t('mode.regular'),
            ),
            h(
              'button',
              {
                type: 'button',
                className: 'dsx-mode-btn',
                role: 'radio',
                'aria-checked': mode === 'external' ? 'true' : 'false',
                onClick: () => sidebarModeStore.set('external'),
              },
              t('mode.external'),
            ),
          ),
        ),
      )
    }

    /** HOC layer around the New-session row: keeps that button, adds the mode toggle below it. */
    function SidebarSessionLayer({ wide, children, t }) {
      if (!wide) return children
      // One flex child in the host's row: a column holding the untouched
      // New-session button (children) followed by the toggle row.
      return h('div', { className: 'dsx-session-layer' }, children, h(ModeToggle, { t }))
    }

    // Icons from the shipped UI-primitives artwork (16px grid) so the external
    // browser looks native beside the regular workspaces list.
    function SbSvg({ name, size = 16, className, style }) {
      const base = { width: size, height: size, viewBox: '0 0 16 16', fill: 'none', strokeWidth: 1, className, style, 'aria-hidden': true, focusable: 'false' }
      if (name === 'folder-close') {
        return h(
          'svg',
          base,
          h('path', { vectorEffect: 'non-scaling-stroke', d: 'M1.50439 3.11059C1.50439 2.55831 1.95211 2.1106 2.50439 2.1106H5.43389C5.67773 2.1106 5.91318 2.19969 6.09593 2.36113L7.71649 3.79265C7.89924 3.95409 8.1347 4.04319 8.3785 4.04319H13.4958C14.0481 4.04319 14.4958 4.4909 14.4958 5.04319V12.8894C14.4958 13.4417 14.0481 13.8894 13.4958 13.8894H2.50439C1.95211 13.8894 1.50439 13.4417 1.50439 12.8894V4.04319V3.11059Z', stroke: 'currentColor' }),
          h('path', { vectorEffect: 'non-scaling-stroke', d: 'M3.63501 7.66614H12.3647', stroke: 'currentColor' }),
        )
      }
      if (name === 'folder-open') {
        return h(
          'svg',
          base,
          h('path', { d: 'M2.55912 7.93683C2.67584 7.49906 3.0723 7.19446 3.52536 7.19446H13.6491C14.3061 7.19446 14.7846 7.81725 14.6153 8.45209L13.4411 12.856C13.3244 13.2938 12.9279 13.5984 12.4748 13.5984H2.35113C1.69411 13.5984 1.21562 12.9756 1.38489 12.3407L2.55912 7.93683Z', fill: 'currentColor', opacity: 0.16 }),
          h('path', { d: 'M13.6491 6.69446C14.6346 6.69453 15.3522 7.62895 15.0983 8.58118L13.9245 12.9845C13.7494 13.6412 13.1539 14.0988 12.4743 14.0988H2.35126C1.36574 14.0988 0.648153 13.1643 0.902044 12.212L2.07587 7.80774C2.25102 7.15128 2.84567 6.69455 3.52509 6.69446H13.6491ZM3.52509 7.69446C3.29865 7.69455 3.10004 7.84674 3.04169 8.06555L1.86786 12.4698C1.78345 12.7872 2.02285 13.0988 2.35126 13.0988H12.4743C12.7007 13.0988 12.8992 12.9463 12.9577 12.7277L14.1325 8.32336C14.2171 8.00598 13.9776 7.69453 13.6491 7.69446H3.52509Z', fill: 'currentColor' }),
          h('path', { d: 'M4.7666 1.90137C5.13227 1.90144 5.48571 2.03525 5.75977 2.27734L7.27246 3.61328C7.36379 3.69382 7.48174 3.73828 7.60352 3.73828H12.3994C13.2276 3.73841 13.8993 4.41005 13.8994 5.23828V6.7168C13.8183 6.70327 13.735 6.69436 13.6494 6.69434H12.8994V5.23828C12.8993 4.96233 12.6754 4.73841 12.3994 4.73828H7.60352C7.23781 4.73828 6.88446 4.60438 6.61035 4.3623L5.09766 3.02637C5.00636 2.94576 4.88838 2.90144 4.7666 2.90137H2.0498C1.77366 2.90137 1.5498 3.12523 1.5498 3.40137V9.78223L0.902344 12.2119C0.648452 13.1642 1.36604 14.0986 2.35156 14.0986H2.0498C1.2214 14.0986 0.549838 13.427 0.549805 12.5986V3.40137C0.549805 2.57294 1.22138 1.90137 2.0498 1.90137H4.7666Z', fill: 'currentColor' }),
        )
      }
      if (name === 'triangle') {
        return h(
          'svg',
          base,
          h('path', { d: 'M5.5 4.5C5.5 4.40714 5.52586 4.31612 5.57467 4.23713C5.62349 4.15815 5.69334 4.09431 5.77639 4.05279C5.85945 4.01126 5.95242 3.99368 6.0449 4.00202C6.13738 4.01036 6.22572 4.04429 6.3 4.1L10.967 7.6C11.0291 7.64657 11.0795 7.70697 11.1142 7.77639C11.1489 7.84582 11.167 7.92238 11.167 8C11.167 8.07762 11.1489 8.15418 11.1142 8.22361C11.0795 8.29303 11.0291 8.35343 10.967 8.4L6.3 11.9C6.22572 11.9557 6.13738 11.9896 6.0449 11.998C5.95242 12.0063 5.85945 11.9887 5.77639 11.9472C5.69334 11.9057 5.62349 11.8419 5.57467 11.7629C5.52586 11.6839 5.5 11.5929 5.5 11.5V4.5Z', fill: 'currentColor' }),
        )
      }
      if (name === 'search') {
        return h(
          'svg',
          base,
          h('path', { vectorEffect: 'non-scaling-stroke', d: 'M6.58727 11.8586C9.55061 11.8586 11.9529 9.45637 11.9529 6.49304C11.9529 3.5297 9.55061 1.12744 6.58727 1.12744C3.62394 1.12744 1.22168 3.5297 1.22168 6.49304C1.22168 9.45637 3.62394 11.8586 6.58727 11.8586Z', stroke: 'currentColor' }),
          h('path', { vectorEffect: 'non-scaling-stroke', d: 'M10.2991 10.3933L14.7783 14.8725', stroke: 'currentColor' }),
        )
      }
      if (name === 'sliders') {
        return h(
          'svg',
          base,
          h('path', { vectorEffect: 'non-scaling-stroke', d: 'M1.5 5H8.5M11.5 5H14.5M1.5 11H4.5M7.5 11H14.5', stroke: 'currentColor' }),
          h('circle', { vectorEffect: 'non-scaling-stroke', cx: 10, cy: 5, r: 1.5, stroke: 'currentColor' }),
          h('circle', { vectorEffect: 'non-scaling-stroke', cx: 6, cy: 11, r: 1.5, stroke: 'currentColor' }),
        )
      }
      if (name === 'close') {
        return h(
          'svg',
          { ...base, viewBox: '1 1 14 14' },
          h('path', { vectorEffect: 'non-scaling-stroke', d: 'M3.5 3.5L12.5 12.5', stroke: 'currentColor' }),
          h('path', { vectorEffect: 'non-scaling-stroke', d: 'M12.5 3.5L3.5 12.5', stroke: 'currentColor' }),
        )
      }
      return null
    }

    function ExternalSidebar({ wide, t, onOpen }) {
      const [chats, setChats] = useState(null)
      const [loading, setLoading] = useState(true)
      const [error, setError] = useState(null)
      const [query, setQuery] = useState('')
      const [searchExpanded, setSearchExpanded] = useState(false)
      const [sourceFilter, setSourceFilter] = useState('all')
      const [filterOpen, setFilterOpen] = useState(false)
      const [collapsedGroups, setCollapsedGroups] = useState(() => new Set())
      const [expandedParents, setExpandedParents] = useState(() => new Set())
      const [highlightId, setHighlightId] = useState(null)
      const inputRef = useRef(null)
      const actionsRef = useRef(null)

      const load = useCallback(async (force) => {
        setLoading(true)
        setError(null)
        try {
          const data = await api(`/chats?source=all${force ? '&force=1' : ''}`)
          setChats(data.chats)
        } catch (err) {
          setError(err.message || String(err))
        } finally {
          setLoading(false)
        }
      }, [])

      useEffect(() => {
        load(false)
      }, [load])
      useEffect(() => chatsChanged.subscribe(() => load(false)), [load])

      useEffect(() => {
        if (!searchExpanded) return undefined
        const frame = window.requestAnimationFrame(() => {
          if (inputRef.current) inputRef.current.focus({ preventScroll: true })
        })
        return () => window.cancelAnimationFrame(frame)
      }, [searchExpanded])

      useEffect(() => {
        if (!filterOpen) return undefined
        const onPointerDown = (event) => {
          if (actionsRef.current && !actionsRef.current.contains(event.target)) setFilterOpen(false)
        }
        document.addEventListener('pointerdown', onPointerDown)
        return () => document.removeEventListener('pointerdown', onPointerDown)
      }, [filterOpen])

      const filtered = useMemo(() => {
        let list = chats ?? []
        if (sourceFilter !== 'all') list = list.filter((chat) => chat.source === sourceFilter)
        const needle = query.trim().toLowerCase()
        if (!needle) return list
        return list.filter((chat) =>
          [chat.title, chat.project, chat.preview, chat.model, chat.source].some((value) =>
            typeof value === 'string' ? value.toLowerCase().includes(needle) : false,
          ),
        )
      }, [chats, query, sourceFilter])

      const tree = useMemo(() => buildChatTree(filtered), [filtered])

      if (!wide) return null
      const searching = query.trim().length > 0
      const toggleGroup = (key) =>
        setCollapsedGroups((current) => {
          const next = new Set(current)
          if (next.has(key)) next.delete(key)
          else next.add(key)
          return next
        })
      const toggleParent = (id) =>
        setExpandedParents((current) => {
          const next = new Set(current)
          if (next.has(id)) next.delete(id)
          else next.add(id)
          return next
        })
      const openChat = (chat) => {
        setHighlightId(chat.id)
        if (typeof onOpen === 'function') onOpen(chat)
      }

      const rows = []
      for (const group of tree.groups) {
        const open = searching || !collapsedGroups.has(group.key)
        const sectionRows = []
        sectionRows.push(
          h(
            'button',
            {
              key: `g:${group.key}`,
              type: 'button',
              className: 'dsx-sb-group',
              'aria-expanded': open ? 'true' : 'false',
              title: group.name,
              onClick: () => toggleGroup(group.key),
            },
            h(
              'span',
              { className: 'dsx-sb-slot dsx-sb-folder', 'data-active': open ? 'true' : undefined },
              h(SbSvg, { name: open ? 'folder-open' : 'folder-close' }),
            ),
            h('span', { className: 'dsx-sb-slot' }, h(SbSvg, { name: 'triangle', size: 14, className: 'dsx-sb-arrow', style: { transform: open ? 'rotate(90deg)' : undefined } })),
            h('span', { className: 'dsx-sb-ptext' }, h('span', { className: 'dsx-sb-title' }, group.name)),
          ),
        )
        if (open) {
          const renderNode = (chat, depth) => {
            const kids = tree.children.get(chat.id) ?? []
            const expanded = kids.length > 0 && (searching || expandedParents.has(chat.id))
            const row = h(
              'div',
              { key: chat.id, className: 'dsx-sb-rowwrap' },
              depth === 0 && kids.length > 0
                ? h(
                    'button',
                    {
                      type: 'button',
                      className: 'dsx-sb-twisty',
                      'aria-expanded': expanded ? 'true' : 'false',
                      'aria-label': expanded ? t('action.collapse') : t('action.expand'),
                      title: expanded ? t('action.collapse') : t('action.expand'),
                      onClick: (event) => {
                        event.stopPropagation()
                        toggleParent(chat.id)
                      },
                    },
                    h(SbSvg, { name: 'triangle', size: 12 }),
                  )
                : null,
              h(
                'button',
                {
                  type: 'button',
                  className: 'dsx-sb-row',
                  'data-child': depth > 0 ? 'true' : undefined,
                  'aria-current': highlightId === chat.id ? 'true' : undefined,
                  title: `${chat.title} \u00b7 ${chat.project}`,
                  style:
                    depth > 0
                      ? { paddingInlineStart: `calc(var(--dsh-sidebar-row-padding, 12px) - var(--dsh-sidebar-paint-inset, 3px) + ${12 + depth * 12}px)` }
                      : undefined,
                  onClick: () => openChat(chat),
                },
                h('span', { className: 'dsx-sb-slot' }, h('span', { className: 'dsx-logo', 'data-source': chat.source, 'aria-hidden': true })),
                h('span', { className: 'dsx-sb-rowtitle' }, chat.title),
                h('span', { className: 'dsx-sb-time' }, relativeTime(chat.updatedAt)),
              ),
            )
            sectionRows.push(row)
            if (expanded) for (const kid of kids) renderNode(kid, depth + 1)
          }
          for (const chat of group.roots) renderNode(chat, 0)
        }
        rows.push(h('div', { key: `section:${group.key}`, className: 'dsx-sb-section', role: 'group' }, sectionRows))
      }

      let body
      if (error) {
        body = h(
          'div',
          { className: 'dsx-sb-empty' },
          `${t('sidebar.error')}: ${error}`,
          h('div', null, h('button', { type: 'button', className: 'dshx-btn', onClick: () => load(true) }, t('sidebar.retry'))),
        )
      } else if (loading && chats === null) {
        body = h('div', { className: 'dsx-sb-empty' }, t('sidebar.loading'))
      } else if (filtered.length === 0) {
        body = h('div', { className: 'dsx-sb-empty' }, chats && chats.length === 0 ? t('sidebar.empty') : t('sidebar.emptySearch'))
      } else {
        body = rows
      }

      const filterOptions = [
        { id: 'all', label: t('filter.all') },
        { id: 'claude', label: t('filter.claude') },
        { id: 'codex', label: t('filter.codex') },
      ]

      return h(
        'div',
        { className: 'dsx-sb' },
        h('style', null, CSS),
        h(
          'div',
          { className: 'dsx-sb-header' },
          h('span', { className: `dsx-sb-label${searchExpanded ? ' hidden' : ''}` }, t('sidebar.title')),
          h(
            'div',
            { className: `dsx-sb-searchslot${searchExpanded ? ' expanded' : ''}` },
            h(
              'div',
              {
                className: `dsx-sb-search${searchExpanded ? ' expanded' : ''}`,
                onClick: () => {
                  setFilterOpen(false)
                  setSearchExpanded(true)
                },
              },
              h(
                'button',
                {
                  type: 'button',
                  className: 'dsx-sb-searchbtn',
                  'aria-label': t('sidebar.search'),
                  'aria-expanded': searchExpanded ? 'true' : 'false',
                  onClick: (event) => {
                    event.stopPropagation()
                    setSearchExpanded(true)
                  },
                },
                h(SbSvg, { name: 'search', size: searchExpanded ? 11 : 14 }),
              ),
              h('input', {
                ref: inputRef,
                className: 'dsx-sb-searchinput',
                type: 'text',
                placeholder: t('sidebar.search'),
                value: query,
                tabIndex: searchExpanded ? 0 : -1,
                onChange: (event) => setQuery(event.target.value),
                onKeyDown: (event) => {
                  if (event.key !== 'Escape') return
                  setQuery('')
                  setSearchExpanded(false)
                },
              }),
              searchExpanded
                ? h(
                    'button',
                    {
                      type: 'button',
                      className: 'dsx-sb-clear',
                      'aria-label': t('sidebar.clearSearch'),
                      onClick: (event) => {
                        event.stopPropagation()
                        setQuery('')
                        setSearchExpanded(false)
                      },
                    },
                    h(SbSvg, { name: 'close', size: 14 }),
                  )
                : null,
            ),
          ),
          h(
            'div',
            { className: `dsx-sb-headactions${searchExpanded ? ' hidden' : ''}`, ref: actionsRef },
            h(
              'button',
              {
                type: 'button',
                className: 'dsx-sb-iconbtn',
                title: t('sidebar.filter'),
                'aria-label': t('sidebar.filter'),
                'aria-haspopup': 'menu',
                'aria-expanded': filterOpen ? 'true' : 'false',
                onClick: () => setFilterOpen((value) => !value),
              },
              h(SbSvg, { name: 'sliders', size: 16 }),
            ),
            h(
              'button',
              {
                type: 'button',
                className: `dsx-sb-iconbtn${loading ? ' spinning' : ''}`,
                title: t('sidebar.refresh'),
                'aria-label': t('sidebar.refresh'),
                disabled: loading,
                onClick: () => load(true),
              },
              h(Icon, { name: 'refresh', size: 15 }),
            ),
            filterOpen
              ? h(
                  'div',
                  { className: 'dsx-sb-menu', role: 'menu' },
                  filterOptions.map((option) =>
                    h(
                      'button',
                      {
                        key: option.id,
                        type: 'button',
                        role: 'menuitemradio',
                        'aria-checked': sourceFilter === option.id ? 'true' : 'false',
                        className: 'dsx-sb-menuitem',
                        onClick: () => {
                          setSourceFilter(option.id)
                          setFilterOpen(false)
                        },
                      },
                      option.label,
                    ),
                  ),
                )
              : null,
          ),
        ),
        h('div', { className: 'dsx-sb-list' }, body),
      )
    }

    function Panel({ t, onOpenChat, onOpenSession }) {
      const [source, setSource] = useState('all')
      const [query, setQuery] = useState('')
      const [chats, setChats] = useState(null)
      const [counts, setCounts] = useState({ all: 0, claude: 0, codex: 0 })
      const [listLoading, setListLoading] = useState(true)
      const [listError, setListError] = useState(null)
      const [selectedId, setSelectedId] = useState(null)
      const [detail, setDetail] = useState(null)
      const [detailLoading, setDetailLoading] = useState(false)
      const [detailError, setDetailError] = useState(null)
      const [mode, setMode] = useState('transcript')
      const [note, setNote] = useState(null)
      const [noteLoading, setNoteLoading] = useState(false)
      const [noteError, setNoteError] = useState(null)
      const [importing, setImporting] = useState(false)
      const [reloadToken, setReloadToken] = useState(0)
      const [collapsedGroups, setCollapsedGroups] = useState(() => new Set())
      const [expandedParents, setExpandedParents] = useState(() => new Set())
      const [toast, setToast] = useState(null)
      const [pendingFocus, setPendingFocus] = useState(null)
      const scrollRef = useRef(null)
      const toastTimer = useRef(null)

      const notify = useCallback((message) => {
        setToast(message)
        if (toastTimer.current) clearTimeout(toastTimer.current)
        toastTimer.current = setTimeout(() => setToast(null), 2600)
      }, [])

      const loadList = useCallback(async (nextSource, { keepSelection = true, force = false } = {}) => {
        setListLoading(true)
        setListError(null)
        try {
          const data = await api(`/chats?source=${encodeURIComponent(nextSource)}${force ? '&force=1' : ''}`)
          setChats(data.chats)
          setCounts(data.counts)
          chatsChanged.bump()
          setSelectedId((current) => {
            if (!keepSelection) return data.chats[0]?.id ?? null
            if (current && data.chats.some((chat) => chat.id === current)) return current
            return data.chats[0]?.id ?? null
          })
        } catch (error) {
          setListError(error.message || String(error))
        } finally {
          setListLoading(false)
        }
      }, [])

      useEffect(() => {
        loadList(source)
      }, [source, loadList])

      // The sidebar list can ask this panel to focus a specific chat.
      useEffect(() => {
        const focusChat = (id) => {
          setPendingFocus(id)
          setQuery('')
          setSource('all')
          setCollapsedGroups(new Set())
        }
        focusBridge.listener = focusChat
        if (focusBridge.pending) {
          const id = focusBridge.pending
          focusBridge.pending = null
          focusChat(id)
        }
        return () => {
          if (focusBridge.listener === focusChat) focusBridge.listener = null
        }
      }, [])

      useEffect(() => {
        if (!pendingFocus || !chats) return
        const match = chats.find((chat) => chat.id === pendingFocus)
        if (!match) return
        setSelectedId(pendingFocus)
        if (match.parentId) {
          setExpandedParents((current) => {
            if (current.has(match.parentId)) return current
            const next = new Set(current)
            next.add(match.parentId)
            return next
          })
        }
        setPendingFocus(null)
      }, [pendingFocus, chats])

      // Coming back to the window after writing in Claude Code? Pull fresh
      // chats, but never rescan more than once every 30 seconds.
      const lastFocusRefresh = useRef(0)
      useEffect(() => {
        const onFocus = () => {
          if (Date.now() - lastFocusRefresh.current < 30_000) return
          lastFocusRefresh.current = Date.now()
          loadList(source, { keepSelection: true, force: true })
        }
        window.addEventListener('focus', onFocus)
        return () => window.removeEventListener('focus', onFocus)
      }, [source, loadList])

      useEffect(() => {
        return () => {
          if (toastTimer.current) clearTimeout(toastTimer.current)
        }
      }, [])

      const selected = useMemo(() => (chats ?? []).find((chat) => chat.id === selectedId) ?? null, [chats, selectedId])

      useEffect(() => {
        if (!selected) {
          setDetail(null)
          return
        }
        let cancelled = false
        setDetail(null)
        setDetailError(null)
        setDetailLoading(true)
        setNote(null)
        setNoteError(null)
        setMode('transcript')
        api(`/chat?source=${encodeURIComponent(selected.source)}&id=${encodeURIComponent(selected.id)}`)
          .then((data) => {
            if (cancelled) return
            setDetail(data)
          })
          .catch((error) => {
            if (!cancelled) setDetailError(error.message || String(error))
          })
          .finally(() => {
            if (!cancelled) setDetailLoading(false)
          })
        return () => {
          cancelled = true
        }
      }, [selected, reloadToken])

      const filtered = useMemo(() => {
        const needle = query.trim().toLowerCase()
        if (!needle) return chats ?? []
        return (chats ?? []).filter((chat) =>
          [chat.title, chat.project, chat.preview, chat.model, chat.source].some((value) =>
            typeof value === 'string' ? value.toLowerCase().includes(needle) : false,
          ),
        )
      }, [chats, query])

      const tree = useMemo(() => {
        const byId = new Map(filtered.map((chat) => [chat.id, chat]))
        const children = new Map()
        for (const chat of filtered) {
          if (!chat.parentId || !byId.has(chat.parentId)) continue
          if (!children.has(chat.parentId)) children.set(chat.parentId, [])
          children.get(chat.parentId).push(chat)
        }
        for (const list of children.values()) list.sort((a, b) => (a.createdAt ?? 0) - (b.createdAt ?? 0))

        // Nested repos and worktrees belong to their outermost registered root.
        const knownCwds = new Set(filtered.map((chat) => chat.cwd && chat.cwd.toLowerCase()).filter(Boolean))
        const genericRoots = new Set(['projects', 'documents', 'desktop', 'downloads', 'users', 'home', 'source', 'repos'])
        const isScratch = (cwd) => /[\\/]scratch-\d/i.test(cwd)
        const rootCwdOf = (cwd) => {
          if (!cwd) return null
          if (isScratch(cwd)) return null
          let cursor = cwd
          let best = cwd
          for (let depth = 0; depth < 8; depth += 1) {
            const cut = Math.max(cursor.lastIndexOf('\\'), cursor.lastIndexOf('/'))
            if (cut <= 2) break
            cursor = cursor.slice(0, cut)
            const base = (cursor.split(/[\\/]/).pop() || '').toLowerCase()
            if (genericRoots.has(base)) break
            if (knownCwds.has(cursor.toLowerCase())) best = cursor
          }
          return best
        }
        const groupNameFor = (cwd) => {
          if (!cwd) return 'No folder'
          if (isScratch(cwd)) return 'Scratch workspaces'
          const worktree = cwd.match(/^(.*)[\\/]\.claude[\\/]worktrees[\\/][^\\/]+$/i)
          if (worktree) {
            const base = worktree[1].split(/[\\/]/).pop() || 'Project'
            return `${base} (worktree)`
          }
          return cwd.split(/[\\/]/).pop() || cwd
        }
        const groupKeyFor = (chat) => {
          if (!chat.cwd) return chat.projectKey || 'no-folder'
          if (isScratch(chat.cwd)) return 'scratch'
          const root = rootCwdOf(chat.cwd)
          return root ? `dir:${root.toLowerCase()}` : chat.projectKey || 'no-folder'
        }

        // Roots create the groups; nested sessions join their parent's group.
        const groups = new Map()
        const groupKeyById = new Map()
        for (const chat of filtered) {
          if (chat.parentId && byId.has(chat.parentId)) continue
          const key = groupKeyFor(chat)
          const rootCwd = isScratch(chat.cwd) ? null : rootCwdOf(chat.cwd)
          if (!groups.has(key)) {
            groups.set(key, { key, name: groupNameFor(rootCwd ?? chat.cwd), cwd: rootCwd, roots: [], count: 0, latest: 0 })
          }
          const group = groups.get(key)
          group.count += 1
          group.latest = Math.max(group.latest, chat.updatedAt ?? 0)
          group.roots.push(chat)
          groupKeyById.set(chat.id, key)
        }
        for (const chat of filtered) {
          if (!(chat.parentId && byId.has(chat.parentId))) continue
          const parentKey = groupKeyById.get(chat.parentId) ?? groupKeyFor(chat)
          const group = groups.get(parentKey)
          if (!group) continue
          group.count += 1
          group.latest = Math.max(group.latest, chat.updatedAt ?? 0)
        }
        for (const group of groups.values()) group.roots.sort((a, b) => (b.updatedAt ?? 0) - (a.updatedAt ?? 0))

        // Two folders can share a basename; disambiguate those rows.
        const names = new Map()
        for (const group of groups.values()) names.set(group.name, (names.get(group.name) ?? 0) + 1)
        for (const group of groups.values()) {
          if (names.get(group.name) > 1 && group.cwd) {
            const parts = group.cwd.split(/[\\/]/)
            const parent = parts[parts.length - 2]
            if (parent && parent !== group.name) group.name = `${group.name} \u00b7 ${parent}`
          }
        }

        return { groups: [...groups.values()].sort((a, b) => b.latest - a.latest), children }
      }, [filtered])

      const searching = query.trim().length > 0
      const groupOpen = useCallback(
        (key) => searching || !collapsedGroups.has(key),
        [collapsedGroups, searching],
      )
      const parentOpen = useCallback(
        (id) => searching || expandedParents.has(id) || (selected ? selected.parentId === id : false),
        [expandedParents, searching, selected],
      )

      const toggleGroup = useCallback((key) => {
        setCollapsedGroups((current) => {
          const next = new Set(current)
          if (next.has(key)) next.delete(key)
          else next.add(key)
          return next
        })
      }, [])

      const toggleParent = useCallback((chat) => {
        setExpandedParents((current) => {
          const next = new Set(current)
          if (next.has(chat.id)) next.delete(chat.id)
          else next.add(chat.id)
          return next
        })
      }, [])

      const onSelect = useCallback((chat) => {
        setSelectedId(chat.id)
        if (chat.parentId) {
          setExpandedParents((current) => {
            if (current.has(chat.parentId)) return current
            const next = new Set(current)
            next.add(chat.parentId)
            return next
          })
          setCollapsedGroups((current) => {
            if (!current.has(chat.projectKey)) return current
            const next = new Set(current)
            next.delete(chat.projectKey)
            return next
          })
        }
        if (scrollRef.current) scrollRef.current.scrollTop = 0
      }, [])

      const copy = useCallback(
        async (text, message) => {
          try {
            await navigator.clipboard.writeText(text)
            notify(message)
            return true
          } catch {
            notify(t('toast.copyFailed'))
            return false
          }
        },
        [notify, t],
      )

      const onCopyContext = useCallback(async () => {
        if (!detail) return
        await copy(transcriptMarkdown(detail.summary, detail.messages), t('toast.copied'))
      }, [copy, detail, t])

      const onCopyAndGo = useCallback(async () => {
        if (!detail) return
        const copied = await copy(transcriptMarkdown(detail.summary, detail.messages), t('toast.copied'))
        if (copied && typeof onOpenChat === 'function') onOpenChat()
      }, [copy, detail, onOpenChat, t])

      const onSummarize = useCallback(async () => {
        if (!selected) return
        if (note) {
          setMode('note')
          return
        }
        setNoteLoading(true)
        setNoteError(null)
        try {
          const data = await api(`/summary?source=${encodeURIComponent(selected.source)}&id=${encodeURIComponent(selected.id)}`)
          setNote(data)
          setMode('note')
        } catch (error) {
          setNoteError(error.message || String(error))
        } finally {
          setNoteLoading(false)
        }
      }, [note, selected])

      const onSaveNote = useCallback(async () => {
        if (!selected) return
        try {
          const data = await api('/note', {
            method: 'POST',
            body: JSON.stringify({ source: selected.source, id: selected.id }),
          })
          notify(`${t('toast.noteSaved')} ${data.file}`)
        } catch (error) {
          notify(error.message || String(error))
        }
      }, [notify, selected, t])

      const onImport = useCallback(async () => {
        if (!selected || importing) return
        setImporting(true)
        try {
          const data = await api('/import', {
            method: 'POST',
            body: JSON.stringify({ source: selected.source, id: selected.id }),
          })
          notify(t('toast.imported'))
          if (typeof onOpenSession === 'function') onOpenSession(data.sessionId)
        } catch (error) {
          notify(error.message || String(error))
        } finally {
          setImporting(false)
        }
      }, [importing, notify, onOpenSession, selected, t])

      const parentChat = useMemo(
        () => (selected && selected.parentId ? (chats ?? []).find((chat) => chat.id === selected.parentId) ?? null : null),
        [chats, selected],
      )

      const detailBody = noteError
        ? h('p', { className: 'dshx-error' }, noteError)
        : noteLoading
          ? h('div', { className: 'dshx-state' }, h('div', { className: 'dshx-spinner' }), h('p', null, t('state.noteLoading')))
          : mode === 'note' && note
            ? h(NoteView, { t, note, onCopy: () => copy(note.markdown, t('toast.noteCopied')) })
            : detail
              ? h(MessageList, { t, messages: detail.messages, truncated: detail.truncated })
              : null

      const detailView = !selected
        ? h(StateBlock, { icon: 'chats', title: t('state.selectTitle'), body: t('state.selectBody') })
        : h(
            React.Fragment,
            null,
            h(
              'div',
              { className: 'dshx-detail-head' },
              h('h2', { className: 'dshx-detail-title' }, detail ? detail.summary.title : selected.title),
              h(
                'div',
                { className: 'dshx-detail-meta' },
                h(Badge, { t, chat: selected }),
                selected.kind === 'subagent' ? h('span', null, t('meta.subagent')) : null,
                h('span', null, `${t('meta.updated')} ${relativeTime(selected.updatedAt)}`),
                selected.counts
                  ? h(
                      'span',
                      null,
                      `${selected.counts.messages} ${t('meta.messages')} (${selected.counts.user} ${t('meta.user')}, ${selected.counts.assistant} ${t('meta.assistant')})`,
                    )
                  : null,
                selected.model ? h('span', null, `${t('meta.model')} ${selected.model}`) : null,
                parentChat
                  ? h(
                      'button',
                      { type: 'button', className: 'dshx-parentlink', onClick: () => onSelect(parentChat), title: parentChat.title },
                      `${t('action.parent')} `,
                      h('span', null, parentChat.title),
                    )
                  : null,
                selected.cwd ? h('code', { title: selected.cwd }, selected.cwd) : null,
              ),
              h(
                'div',
                { className: 'dshx-detail-actions' },
                h(
                  'button',
                  { type: 'button', className: 'dshx-btn', 'data-primary': 'true', onClick: onImport, disabled: !detail || importing, title: t('hint.import') },
                  importing ? h('span', { className: 'dshx-spinner' }) : h(Icon, { name: 'import' }),
                  importing ? t('action.importing') : t('action.import'),
                ),
                h(
                  'button',
                  { type: 'button', className: 'dshx-btn', onClick: onCopyContext, disabled: !detail },
                  h(Icon, { name: 'copy' }),
                  t('action.copy'),
                ),
                h(
                  'button',
                  { type: 'button', className: 'dshx-btn', onClick: onCopyAndGo, disabled: !detail },
                  h(Icon, { name: 'chats' }),
                  t('action.copyAndGo'),
                ),
                h(
                  'button',
                  { type: 'button', className: 'dshx-btn', onClick: onSummarize, disabled: noteLoading },
                  noteLoading ? h('span', { className: 'dshx-spinner' }) : h(Icon, { name: 'sparkle' }),
                  t('action.summarize'),
                ),
                h(
                  'button',
                  { type: 'button', className: 'dshx-btn', onClick: onSaveNote },
                  h(Icon, { name: 'note' }),
                  t('action.saveNote'),
                ),
                mode === 'note'
                  ? h(
                      'button',
                      { type: 'button', className: 'dshx-btn', onClick: () => setMode('transcript') },
                      h(Icon, { name: 'back' }),
                      t('action.back'),
                    )
                  : null,
              ),
            ),
            h(
              'div',
              { className: 'dshx-scroll', ref: scrollRef },
              detailError
                ? h(StateBlock, {
                    icon: 'chats',
                    title: t('state.errorTitle'),
                    body: detailError,
                    extra: h('button', { type: 'button', className: 'dshx-btn', onClick: () => setReloadToken((value) => value + 1) }, t('state.retry')),
                  })
                : detailLoading && !detail
                  ? h('div', { className: 'dshx-state' }, h('div', { className: 'dshx-spinner' }), h('p', null, t('state.detailLoading')))
                  : detailBody,
            ),
          )

      const renderRows = () => {
        const rows = []
        const visited = new Set()
        const renderNode = (chat, depth) => {
          if (visited.has(chat.id) || depth > 6) return
          visited.add(chat.id)
          const kids = tree.children.get(chat.id) ?? []
          const open = kids.length > 0 && parentOpen(chat.id)
          rows.push(
            h(ChatRow, {
              key: chat.id,
              t,
              chat,
              depth,
              child: depth > 0,
              selected: chat.id === selectedId,
              onSelect,
              hasChildren: kids.length > 0,
              childCount: kids.length,
              expanded: open,
              onToggle: toggleParent,
            }),
          )
          if (!open) return
          for (const kid of kids) renderNode(kid, depth + 1)
        }
        for (const group of tree.groups) {
          rows.push(
            h(
              'button',
              {
                key: `group:${group.key}`,
                type: 'button',
                className: 'dshx-group',
                'aria-expanded': groupOpen(group.key) ? 'true' : 'false',
                onClick: () => toggleGroup(group.key),
                title: group.name,
              },
              h(Icon, { name: 'folder', size: 13 }),
              h('span', { className: 'dshx-group-name' }, group.name),
              h('span', { className: 'dshx-group-count' }, String(group.count)),
              h(Icon, { name: 'chevron', size: 12, className: 'dshx-chev' }),
            ),
          )
          if (!groupOpen(group.key)) continue
          for (const chat of group.roots) renderNode(chat, 0)
        }
        return rows
      }

      const segments = [
        { id: 'all', label: t('filter.all'), count: counts.all },
        { id: 'claude', label: t('filter.claude'), count: counts.claude },
        { id: 'codex', label: t('filter.codex'), count: counts.codex },
      ]

      return h(
        'div',
        { className: 'dshx-root' },
        h('style', null, CSS),
        h(
          'header',
          { className: 'dshx-head' },
          h(
            'div',
            { className: 'dshx-head-top' },
            h('div', null, h('h1', { className: 'dshx-title' }, t('page.title')), h('p', { className: 'dshx-subtitle' }, t('page.subtitle'))),
            h(
              'div',
              { className: 'dshx-head-actions' },
              h(
                'button',
                {
                  type: 'button',
                  className: `dshx-iconbtn${listLoading ? ' spinning' : ''}`,
                  title: t('action.refresh'),
                  'aria-label': t('action.refresh'),
                  disabled: listLoading,
                  onClick: () => loadList(source, { keepSelection: true, force: true }),
                },
                h(Icon, { name: 'refresh', size: 15 }),
              ),
            ),
          ),
          h(
            'div',
            { className: 'dshx-controls' },
            h(
              'div',
              { className: 'dshx-seg', role: 'group', 'aria-label': t('page.title') },
              segments.map((segment) =>
                h(
                  'button',
                  {
                    key: segment.id,
                    type: 'button',
                    className: 'dshx-seg-btn',
                    'aria-pressed': source === segment.id ? 'true' : 'false',
                    onClick: () => {
                      if (segment.id === source) return
                      setChats(null)
                      setSelectedId(null)
                      setDetail(null)
                      setNote(null)
                      setSource(segment.id)
                    },
                  },
                  segment.label,
                  h('span', { className: 'dshx-count' }, String(segment.count ?? 0)),
                ),
              ),
            ),
            h(
              'div',
              { className: 'dshx-search' },
              h(Icon, { name: 'search', size: 13 }),
              h('input', {
                type: 'search',
                value: query,
                placeholder: t('search.placeholder'),
                'aria-label': t('search.placeholder'),
                onChange: (event) => setQuery(event.target.value),
              }),
            ),
          ),
        ),
        h(
          'div',
          { className: 'dshx-body' },
          h(
            'div',
            { className: 'dshx-list' },
            listError
              ? h(StateBlock, {
                  icon: 'chats',
                  title: t('state.errorTitle'),
                  body: listError,
                  extra: h('button', { type: 'button', className: 'dshx-btn', onClick: () => loadList(source) }, t('state.retry')),
                })
              : listLoading && chats === null
                ? h('div', { className: 'dshx-state' }, h('div', { className: 'dshx-spinner' }), h('p', null, t('state.loading')))
                : filtered.length === 0
                  ? h(StateBlock, {
                      icon: 'chats',
                      title: chats && chats.length === 0 ? t('state.emptyTitle') : t('state.emptyFilterTitle'),
                      body: chats && chats.length === 0 ? t('state.emptyBody') : t('state.emptyFilterBody'),
                    })
                  : renderRows(),
          ),
          h('section', { className: 'dshx-detail' }, detailView),
        ),
        toast ? h('div', { className: 'dshx-toast', role: 'status' }, toast) : null,
      )
    }

    return {
      inject: ['slots', 'locale'],
      apply(ctx) {
        let t = (key) => LOCALE.en[key] ?? key
        try {
          for (const [locale, dictionary] of Object.entries(LOCALE)) {
            try {
              ctx.locale.register('externalChats', locale, dictionary)
            } catch (error) {
              console.warn(`[external-chats] locale ${locale} registration failed`, error)
            }
          }
          t = ctx.locale.bind('externalChats')
        } catch (error) {
          console.warn('[external-chats] locale binding failed, using English text', error)
        }
        // The Regular | External split toggle sits inside the New-session row
        // (a host-provided HOC layer) just above the workspaces region.
        ctx.slots.inject('sidebar.session.action', () =>
          ctx.slots.register({ name: 'sidebar.session.action', id: 'external-chats-mode', order: 0 }, (props) =>
            h(SidebarSessionLayer, { ...props, t }),
          ),
        )

        const openChat = () => {
          try {
            ctx.get('layout')?.selectPanel(null)
          } catch (error) {
            console.warn('[external-chats] could not open the conversation panel', error)
          }
        }
        const openSession = (sessionId) => {
          try {
            const workspace = ctx.get('uiWorkspace')
            if (workspace && typeof workspace.openSession === 'function') workspace.openSession(sessionId)
            else ctx.get('layout')?.selectPanel(null)
          } catch (error) {
            console.warn('[external-chats] could not open the imported session', error)
          }
        }
        const openExternalChat = (chat) => {
          try {
            focusBridge.request(chat.id)
            ctx.get('layout')?.selectPanel(PANEL_ID)
          } catch (error) {
            console.warn('[external-chats] could not open the external chat', error)
          }
        }

        // In External mode the shipped workspaces browser is shadowed by our
        // external chat list at a lower priority number. Disposing that entry
        // brings the untouched shipped browser back for Regular mode.
        let disposeShadow = null
        const syncSidebarShadow = () => {
          const wantShadow = sidebarModeStore.get() === 'external'
          if (wantShadow && !disposeShadow) {
            try {
              disposeShadow = ctx.slots.register({ name: 'sidebar.workspaces', priority: -1 }, (props) =>
                h(ExternalSidebar, { ...props, t, onOpen: openExternalChat }),
              )
            } catch (error) {
              disposeShadow = null
              console.warn('[external-chats] could not show the external chats sidebar', error)
            }
          } else if (!wantShadow && disposeShadow) {
            const dispose = disposeShadow
            disposeShadow = null
            try {
              dispose()
            } catch (error) {
              console.warn('[external-chats] could not restore the regular sidebar', error)
            }
          }
        }
        ctx.slots.inject('sidebar.workspaces', () => {
          const unsubscribe = sidebarModeStore.subscribe(syncSidebarShadow)
          syncSidebarShadow()
          return () => {
            unsubscribe()
            if (disposeShadow) {
              const dispose = disposeShadow
              disposeShadow = null
              try {
                dispose()
              } catch {
                /* the slot may already be collapsing */
              }
            }
          }
        })

        ctx.slots.inject('main', () =>
          ctx.slots.register({ name: 'main', key: PANEL_ID }, (props) => h(Panel, { ...props, t, onOpenChat: openChat, onOpenSession: openSession })),
        )
      },
    }
  },
})
