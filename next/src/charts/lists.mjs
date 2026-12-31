// Takes the lists of the Hebrew calendar and of Bible trivia out of the live app, so both stay the same. Run after a change in app.js:  node next/src/charts/lists.mjs
import { readFileSync, writeFileSync } from 'node:fs'
const s = readFileSync(new URL('../../../app.js', import.meta.url), 'utf8')
const from = (a, z, give) => { const i = s.indexOf('\n' + a), j = s.indexOf('\n' + z, i); if (i < 0 || j < 0) throw new Error(a + ' not found'); return Function(`${s.slice(i, j)}\nreturn ${give}`)() }
const line = (n, before = 'const ') => { const l = s.split('\n').find(x => x.startsWith(`${before}${n} = `)); if (!l) throw new Error(n + ' not found'); return Function(`${l}\nreturn ${n}`)() }
const cal = from('const HC_EV = ', '// ---- the Hebrew and Greek letters', '{ ev: HC_EV, ord: HC_ORD, alt: HC_ALT, fe: HC_FE, tr: HC_TR }')
const out = { ...cal, subjects: line('TV_S'), facts: [...line('FACT'), ...line('FD_KN')], short: line('BOOK_SHORT') }
writeFileSync(new URL('./lists.json', import.meta.url), JSON.stringify(out) + '\n')
console.log(out.ev.length, 'dated events,', out.fe.length, 'feasts,', out.tr.length, 'other pages,', out.facts.length, 'facts')
