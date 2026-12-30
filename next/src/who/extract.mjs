// Takes the fixed lists of this area (the stories on some profiles, names without a sure meaning) out of the live app.
// Run after a change in app.js, from anywhere:  node next/src/who/extract.mjs
import { readFileSync, writeFileSync } from 'node:fs'
const L = readFileSync(new URL('../../../app.js', import.meta.url), 'utf8').split('\n')
const part = name => { // a statement that starts a line, as many lines as it needs
  const i = L.findIndex(x => x.startsWith(`const ${name} =`)); if (i < 0) throw new Error(name + ' is not in app.js')
  for (let k = i + 1; k < i + 60; k++) { const s = L.slice(i, k).join('\n'); try { new Function(s); return s } catch { /* not whole yet */ } }
  throw new Error(name)
}
const G = new Function(['STORIES', 'NM_UNK'].map(part).join('\n') + '\nreturn { STORIES, NM_UNK }')()
writeFileSync(new URL('./gen.json', import.meta.url), JSON.stringify(G) + '\n')
console.log(Object.entries(G).map(([k, v]) => `${k} ${Object.keys(v).length}`).join(', '))
