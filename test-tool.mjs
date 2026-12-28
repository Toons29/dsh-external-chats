// Exercises the Host plugin without the Harness: stub ctx, real chat store.
import { apply } from './index.js'

let route = null
let tool = null
const ctx = {
  get: (key) => (key === 'tools' ? { register: (definition) => { tool = definition; return () => {} } } : undefined),
  effect: (factory) => factory(),
  webServer: {
    register: (definition) => {
      route = definition
      return () => {}
    },
  },
}

apply(ctx, {})
console.log('route', route && `${route.kind} ${route.path}`)
console.log('tool', tool && tool.name, 'params', Object.keys(tool.parameters.properties))

const list = await tool.execute({ action: 'list', source: 'codex', limit: 2 }, {})
console.log('\nLIST\n' + list.text.slice(0, 700))

const codex = list.text.match(/id: (codex:\S+)/)?.[1]
console.log('\nid', codex)
const read = await tool.execute({ action: 'read', source: 'codex', id: codex }, {})
console.log('\nREAD\n' + read.text.slice(0, 300))
const summary = await tool.execute({ action: 'summarize', source: 'codex', id: codex }, {})
console.log('\nSUMMARY\n' + summary.text.slice(0, 300))

try {
  await tool.execute({ action: 'read', source: 'all', id: codex }, {})
} catch (error) {
  console.log('\nguard ok:', error.message)
}
console.log('\nrender', JSON.stringify(tool.output.render({}, { text: 'hello' })))
