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
