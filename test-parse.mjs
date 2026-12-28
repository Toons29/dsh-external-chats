import { createChatStore } from './chat-sources.js'

const store = createChatStore()
const started = Date.now()
const { chats, counts, truncated } = await store.list({ source: 'all' })
console.log('roots', store.roots)
console.log('scan ms', Date.now() - started, 'counts', counts, 'truncated', truncated)
for (const chat of chats.slice(0, 8)) {
  console.log(
    `[${chat.source}] ${chat.title} | ${chat.project} | ${new Date(chat.updatedAt).toISOString().slice(0, 10)} | ` +
      `msgs=${chat.counts.messages} (${chat.counts.user}/${chat.counts.assistant}) | model=${chat.model} | ${chat.preview.slice(0, 70)}`,
  )
}
console.log('...')
for (const chat of chats.slice(-4)) console.log(`[${chat.source}] ${chat.title} | ${chat.project} | ${chat.counts.messages}`)

const sample = chats.find((chat) => chat.source === 'codex') ?? chats[0]
if (sample) {
  const detail = await store.detail({ source: sample.source, id: sample.id })
  console.log('\nDETAIL', sample.source, sample.title, 'messages', detail.messages.length, 'truncated', detail.truncated)
  for (const message of detail.messages.slice(0, 6)) {
    console.log(`  ${message.role}: ${message.text.replace(/\s+/g, ' ').slice(0, 110)}`)
  }
  const note = await store.summarise({ source: sample.source, id: sample.id })
  console.log('\nNOTE\n' + note.markdown.slice(0, 1600))
}
