// Takes the templates and the lists for links out of the live app, so both stay the same. Run after a change in app.js:  node next/src/notes/lists.mjs
import { readFileSync, writeFileSync } from 'node:fs'
const s = readFileSync(new URL('../../../app.js', import.meta.url), 'utf8')
const line = n => { const m = new RegExp(`^const ${n} = (\\{.*\\});?\\s*$`, 'm').exec(s); if (!m) throw new Error(n + ' not found'); return Function(`return ${m[1]}`)() }
const a = s.indexOf('\n  nedTpls(){'), z = s.indexOf('\n  }', a); if (a < 0) throw new Error('nedTpls not found')
const tpls = Function(`return ({${s.slice(a, z)}\n  }})`)().nedTpls()
const topics = Object.fromEntries(Object.entries(line('NC_TOPICS')).map(([k, v]) => [k, v[0]]))
writeFileSync(new URL('./lists.json', import.meta.url), JSON.stringify({ tpls, topics, abbr2: line('ABBR2'), old: line('REF_OLD') }) + '\n')
console.log(tpls.length, 'templates,', Object.keys(topics).length, 'topics')
