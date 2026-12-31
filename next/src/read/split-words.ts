import { useEffect, useState } from 'react'
import { held, want } from '../lib/files'
import type { Lex } from '../study/words'
import type { Name } from './split-names'
import FIRST from './split-lemmas.json'

// Greek and Hebrew words in a commentary open their entry in the lexicon, by the live app's rules (lexLoad, hfind and scanWords in app.js).
// The lexicons are 6 MB, so they are fetched only for a text that has such letters.
export const ORIGINAL = /[\u0370-\u03ff\u1f00-\u1fff\u05d0-\u05ea]{3}/
const FILES = ['lex/G.json', 'lex/H.json', 'lex/GF.json'], SMALL = /^[GH]:(CONJ|PREP|ART|PRT|COND|ADV|INJ|PRON|SFX|DEM|REL|INT|PERS)/
const ends: Record<string, string> = { '\u05da': '\u05db', '\u05dd': '\u05de', '\u05df': '\u05e0', '\u05e3': '\u05e4', '\u05e5': '\u05e6' }, mid = (s: string) => s.replace(/[\u05da\u05dd\u05df\u05e3\u05e5]/g, c => ends[c]) // the forms of letters at the end of a word
const bare = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f\u0591-\u05bd\u05bf\u05c1\u05c2\u05c4\u05c5\u05c7]/g, '').toLowerCase().replace(/\u03c2/g, '\u03c3'), hebrew = (s: string) => mid(bare(s))
const voiced = (s: string) => mid(s.normalize('NFD').replace(/[\u0591-\u05af\u05bd\u05bf\u05c0\u05c3-\u05c7]/g, '')) // with its vowel points, without the marks for singing
// the live app's own short list of Greek words comes before the lexicon: the word itself, then the word with another ending (wfind in app.js)
const first = FIRST.map(x => x.split(' '))
const own = (w: string) => { const l = first.filter(f => f[0].slice(0, 3) === w.slice(0, 3)); return (l.find(f => f[0] === w) ?? l.find(f => f[0].length >= 5 && w.startsWith(f[0].slice(0, -2)) && w.length <= f[0].length + 3))?.[1] }
type Index = { greek: Map<string, string>; vowels: Map<string, string>; plain: Map<string, string> }
let made: Index | null = null, busy: Promise<void> | null = null

async function build() {
  await Promise.all(FILES.map(want))
  const G = held<Lex>(FILES[0]), H = held<Lex>(FILES[1]); if (!G || !H) { busy = null; return }
  const x: Index = { greek: new Map(), vowels: new Map(), plain: new Map() }, put = (m: Map<string, string>, L: Lex, w: string, k: string) => { const o = m.get(w); if (!o || (L[k][5] || 0) > (L[o][5] || 0)) m.set(w, k) }
  let t = performance.now(), n = 0
  for (const L of [G, H]) for (const k of Object.keys(L)) { // 14,000 words, in short steps
    const e = L[k]; if (!(++n & 63) && performance.now() - t > 10) { await new Promise(r => setTimeout(r)); t = performance.now() }
    if (SMALL.test(e[2])) continue
    if (L === G) { const w = bare(e[0]); if (w.length > 3) put(x.greek, G, w, k) } else { const w = hebrew(e[0]); if (w.length > 2) { put(x.plain, H, w, k); put(x.vowels, H, voiced(e[0]), k) } }
  }
  made = x
}
export function useWords(html: string): Index | null {
  const [, set] = useState(0), on = ORIGINAL.test(html)
  useEffect(() => { if (on && !made) { let here = true; void (busy ??= build()).then(() => { if (here) set(1) }); return () => { here = false } } }, [on])
  return on ? made : null
}
export function wordsIn(X: Index, t: string): Name[] {
  const out: Name[] = [], forms = held<Record<string, string>>(FILES[2])
  for (const m of t.matchAll(/[\u0370-\u03ff\u1f00-\u1fff]+|[\u0591-\u05bd\u05bf-\u05c7\u05d0-\u05ea]+/g)) {
    let id: string | undefined
    if (/[\u0590-\u05ff]/.test(m[0])) { const w = hebrew(m[0]); if (w.length < 3) continue; id = X.vowels.get(voiced(m[0])) ?? X.plain.get(w) ?? (w.length > 3 && '\u05d5\u05d4\u05d1\u05dc\u05de\u05db\u05e9'.includes(w[0]) ? X.plain.get(w.slice(1)) : undefined) ?? (w.length > 4 && w.startsWith('\u05d5\u05d4') ? X.plain.get(w.slice(2)) : undefined) }
    else { const w = bare(m[0]); if (w.length < 3) continue; id = own(w) ?? forms?.[w] ?? X.greek.get(w) }
    if (id) out.push({ i: m.index, t: m[0], to: { kind: 'word', id } })
  }
  return out
}
