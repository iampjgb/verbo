// Takes the fixed lists Study needs (corrections to the family records, book abbreviations, commentaries) out of the live app.
// Run after a change in app.js, from anywhere:  node next/src/study/extract.mjs
import { readFileSync, writeFileSync } from 'node:fs'
const L = readFileSync(new URL('../../../app.js', import.meta.url), 'utf8').split('\n')
const part = name => { // a statement that starts a line, as many lines as it needs
  const i = L.findIndex(x => x.startsWith(`const ${name} =`)); if (i < 0) throw new Error(name + ' is not in app.js')
  for (let k = i + 1; k < i + 60; k++) { const s = L.slice(i, k).join('\n'); try { new Function(s); return s } catch { /* not whole yet */ } }
  throw new Error(name)
}
const NAMES = ['CM_R', 'PP_NEW', 'PP_WHO', 'PP_CUT', 'FAM_TWO', 'FAM_NOTE', 'PPL_PICS', 'PL_NOT', 'COMMS', 'ABBR2', 'REF_OLD', 'LEX_N', 'WS_PRO']
const G = new Function(NAMES.map(part).join('\n') + '\nreturn { PP_NEW, PP_WHO, PP_CUT, PP_ADD, PP_UNWED, PP_WED, PP_NOSIB, PP_SIB, FAM_TWO, FAM_NOTE, PPL_PICS, PL_NOT, COMMS, ABBR2, REF_OLD, LEX_N, WS_PRO }')()
writeFileSync(new URL('./gen.json', import.meta.url), JSON.stringify(G) + '\n')
console.log(Object.entries(G).map(([k, v]) => `${k} ${v.length ?? Object.keys(v).length}`).join(', '))

// The plain words for a grammar code (wsRows and the tables it reads), exactly as in the live app: study/grammar.js
{
  const a = L.findIndex(x => x.startsWith('const ilCap =')), z = L.findIndex((x, i) => i > a && x.startsWith('function hbParse(')), skip = L.findIndex((x, i) => i > a && x.startsWith('function wsId(')), num = L.findIndex((x, i) => i > a && x.startsWith('function wsNum('))
  const lines = L.slice(a, z).filter((_, i) => i + a !== skip && i + a !== num)
  const src = lines.join('\n')
  new Function(src)
  writeFileSync(new URL('./grammar.js', import.meta.url), `// Made from app.js by extract.mjs. Don't change it here\n${src}\nexport { wsRows }\n`)
}
// John 3, the first chapter of the live app, has its own cross-references and its words open Strong's own entry: study/john3.json and study/strong.json
{
  const D = new Function(L.find(x => x.startsWith('const D = {')) + '\nreturn D')(), names = D.books.map(x => x[0]), links = {}
  for (const [k, l] of Object.entries(D.links)) links[k] = l.map(x => { const m = /^(.+?) (\d+):(\d+)(?:[-\u2013](?:(\d+):)?(\d+))?$/.exec(x.ref); if (!m) throw new Error(x.ref); const r = [names.indexOf(m[1]), +m[2], +m[3]]; return m[5] ? [...r, +(m[4] ?? m[2]), +m[5]] : r })
  writeFileSync(new URL('./john3.json', import.meta.url), JSON.stringify(links) + '\n')
  const S = {}; for (const [k, e] of Object.entries(D.strongs)) S[k] = [e.lemma, e.tr, e.pr ?? '', e.def ?? '', e.kjv ?? '', e.der ?? '']
  writeFileSync(new URL('./strong.json', import.meta.url), JSON.stringify(S) + '\n')
}
