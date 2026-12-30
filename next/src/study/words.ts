import { BOOKS } from '../lib/bible'
import type { Seg } from './text'
import { refAt, scan, split } from './text'
import G from './gen.json'

// The Greek and Hebrew lexicons of STEP Bible (data/lex): { G0026: [word, in our letters, grammar, short meaning, entry, uses] }
export type Lex = Record<string, [string, string, string, string, string, number]>
const pad = (L: string, n: number) => L + String(n).padStart(4, '0')
// G26, G0026 or H8085G: the letter, the number and the exact sense, when it has one
export const parts = (id: string) => { const m = /^([GH])0*(\d+)([A-Za-z]?)$/.exec(id); return m ? { L: m[1] as 'G' | 'H', n: +m[2], x: m[3] } : null }
export const num = (id: string) => { const p = parts(id); return p ? p.L + p.n : id }
const first = new WeakMap<Lex, Map<string, string>>()
// the entry of a number: the exact sense, the plain number, or its first sense
export function entryOf(X: Lex, id: string): { k: string; e: Lex[string] } | null {
  const p = parts(id); if (!p) return null
  const a = pad(p.L, p.n), k0 = a + p.x
  if (X[k0]) return { k: k0, e: X[k0] }
  if (X[a]) return { k: a, e: X[a] }
  let F = first.get(X)
  if (!F) { F = new Map(); for (const k of Object.keys(X)) { const b = k.replace(/[A-Za-z]$/, ''); if (!F.has(b)) F.set(b, k) } first.set(X, F) }
  const k = F.get(a); return k ? { k, e: X[k] } : null
}
export const letters = (t: string) => String(t || '').replace(/\./g, '')
export const lemma = (t: string) => String(t || '').split(',')[0]
export const statFile = (id: string) => { const p = parts(id); return p ? `conc/s/${p.L}${Math.floor(p.n / 500)}.json` : null }

// "Greek noun, feminine" from a grammar code like G:N-F (dcPos)
const POS: Record<string, string> = { INTJ: 'interjection', PART: 'particle', NEG: 'particle', INTG: 'question word', DEMP: 'pronoun', RELP: 'pronoun', PERP: 'pronoun', V: 'verb', N: 'noun', A: 'adjective', ADV: 'adverb', PREP: 'preposition', CONJ: 'conjunction', COND: 'conjunction', PRT: 'particle', INJ: 'interjection', T: 'article', P: 'pronoun', R: 'pronoun', C: 'pronoun', D: 'pronoun', I: 'pronoun', K: 'pronoun', Q: 'pronoun', S: 'pronoun', X: 'pronoun', F: 'pronoun' }
export function kind(code: string, L: string): string {
  const lang = /^A:/.test(code) ? 'Aramaic' : /^H:/.test(code) || (L === 'H' && !/^G:/.test(code)) ? 'Hebrew' : 'Greek', t = (code.split(':')[1] ?? '').split(/[-\s/]/)[0].toUpperCase(), g = /^[GHA]:N-([MFNC])/.exec(code)
  return `${lang}${POS[t] ? ' ' + POS[t] : ''}${g ? `, ${{ M: 'masculine', F: 'feminine', N: 'neuter', C: 'masculine or feminine' }[g[1]]}` : ''}`
}

// ---------- the meaning of a word: plain first, numbered senses, then the scholar's notes (dcMeaning)
const OS = 'Gen,Exo,Lev,Num,Deu,Jos,Jdg,Rut,1Sa,2Sa,1Ki,2Ki,1Ch,2Ch,Ezr,Neh,Est,Job,Psa,Pro,Ecc,Sng,Isa,Jer,Lam,Ezk,Dan,Hos,Jol,Amo,Oba,Jon,Mic,Nam,Hab,Zep,Hag,Zec,Mal,Mat,Mrk,Luk,Jhn,Act,Rom,1Co,2Co,Gal,Eph,Php,Col,1Th,2Th,1Ti,2Ti,Tit,Phm,Heb,Jas,1Pe,2Pe,1Jn,2Jn,3Jn,Jud,Rev'.split(',')
export function refs(t: string): Seg[] { // verse references as links; short names like Jhn.13:35 read as full ones
  t = t.replace(/\b([1-3]?[A-Z][a-z]{1,2})\.(\d{1,3}):(\d{1,3})/g, (m, b: string, c: string, v: string) => { const i = OS.indexOf(b); return i >= 0 ? `${BOOKS[i][0]} ${c}:${v}` : m })
    .replace(/\b(I{1,3}) (Tim|Cor|Pet|Thes|Th|Jn|Sam|Ki|Ch|Chr)\.? (\d{1,3}):(\d{1,3})/g, (_, r: string, b: string, c: string, v: string) => `${r.length} ${b} ${c}:${v}`)
  for (let k = 0; k < 2; k++) t = t.replace(/(\d{1,3}:\d{1,3}(?:[-\u2013]\d{1,3})?(?:, ?\d{1,3}(?![:\d]))*),? (?=\d{1,3}:\d)/g, '$1; ')
  t = t.replace(/((?::|, )\d{1,3}) (?=(?:[1-3] )?(?!(?:Samuel|Kings|Chronicles|Corinthians|Thessalonians|Timothy|Peter|John) )[A-Z][a-z]+ \d{1,3}:\d)/g, '$1; ')
  const out: Seg[] = []; let at = 0
  for (const r of /\d/.test(t) ? scan(t) : []) { if (r.i < at) continue; if (r.i > at) out.push({ t: t.slice(at, r.i) }); out.push({ t: r.t, k: 'ref', to: refAt(r) }); at = r.i + r.t.length }
  if (at < t.length) out.push({ t: t.slice(at) })
  return out
}
const plain = (t: string) => t.replace(/\s?\([^()]{0,14}\bom\.[^()]{0,6}\)/g, '').replace(/\bin cl\.(?=[\s,;)]|$)/g, 'in classical Greek').replace(/\bal\. mult\./g, 'and many others').replace(/,? al\.(?=[\s,;:)]|$)/g, ' and others').replace(/\bpl\.(?=[\s,;:)]|$)/g, 'plural').replace(/\bplural,? (?=[1-3]? ?[A-Z][a-z]{1,2}\.\d)/g, 'plural: ').replace(/\bgenitive (obj|attrib|qual)\./g, (_, x: 'obj') => `genitive (${{ obj: 'object', attrib: 'describing', qual: 'quality' }[x]})`).replace(/\bprep\./g, 'preposition').replace(/\bart\. inf\./g, 'article and infinitive').replace(/\binf\./g, 'infinitive').replace(/\bmetaph\./g, 'figuratively').replace(/\besp\./g, 'especially').replace(/\bopp\. to/g, 'opposite to').replace(/\badj\./g, 'adjective').replace(/\bsubst\./g, 'noun').replace(/\babsol\./g, 'on its own').replace(/\babsol(?=,)/g, 'on its own')
function uses(t: string): { title: string; uses: string[] } { // "meaning: Mat.8:8, ...; with ..., Act.13:15" as the meaning, then one use to a line (dcUse)
  t = plain(t).trim(); const lv: number[] = []; let d = 0; for (const c of t) { if (c === '(') d++; lv.push(d); if (c === ')' && d) d-- }
  let i = -1; for (let k = 0; k < t.length - 1; k++) if (t[k] === ':' && t[k + 1] === ' ' && !lv[k]) { i = k; break }
  const df = i > 0 ? t.slice(0, i) : '', rs = df ? t.slice(i + 1) : t, off = df ? i + 1 : 0, L: string[] = []; let at = 0
  for (let k = 0; k < rs.length - 1; k++) if (rs[k] === ';' && rs[k + 1] === ' ' && !lv[off + k] && !/^\s?\d{1,3}:/.test(rs.slice(k + 1))) { L.push(rs.slice(at, k)); at = k + 1 }
  L.push(rs.slice(at))
  const U = L.map(x => x.replace(/^[\s,;]+|[\s,;]+$/g, '')).filter(x => /[A-Za-z\u0370-\u03FF]/.test(x))
  return { title: (df || U.shift() || '').replace(/[;:,]\s*$/, ''), uses: U }
}
const STEM: Record<string, string> = { Qal: 'Plain form', Niphal: 'Passive', Piel: 'Strong form', Pual: 'Strong passive', Hiphil: 'Causes it', Hophal: 'Caused', Hithpael: 'Does it to itself', Hithpolel: 'Does it to itself', Polel: 'Strong form', Poel: 'Strong form', Pilpel: 'Strong form', Hishtaphel: 'Bows down', Peal: 'Plain form', Pael: 'Strong form', Haphel: 'Causes it', Aphel: 'Causes it', Ithpeel: 'Passive', Hithpeel: 'Passive', Ithpaal: 'Passive' }
export type Use = { tag?: string; segs: Seg[]; deep?: boolean }
export type Sense = { n: string; title: Seg[]; subs: Use[] }
export type Meaning = { head: string; senses: Sense[]; paras: Seg[][]; notes: Seg[] }
const cap = (t: string) => t.replace(/^[a-z]/, c => c.toUpperCase())
export function meaning(e: Lex[string], L: 'G' | 'H'): Meaning {
  const gl = String(e[3] || '').trim(), out: Meaning = { head: gl ? cap(gl) + '.' : '', senses: [], paras: [], notes: [] }
  const clean = (t: string) => t.replace(/<[^>]+>/g, '').replace(/\(AS\)/g, '').replace(/\u2020/g, '').replace(/\s{2,}/g, ' ').trim(), body = clean(String(e[4] || '')), line = (x: string): Use => ({ segs: refs(cap(x)) })
  if (L === 'H' && /\b1\)\s/.test(body)) { // an outline: 1) 1a) 1a1) 1a1a)
    const b = body.replace(/\[[^\]]*\]/g, ''), rx = /(?:^|\s)(\d+(?:[a-z]\d*)*[a-z]?)\)\s/g, P: { code: string; end: number; t: string }[] = []; let m: RegExpExecArray | null
    while ((m = rx.exec(b))) { const l = P[P.length - 1]; if (l) l.t = b.slice(l.end, m.index).trim(); P.push({ code: m[1], end: m.index + m[0].length, t: '' }) }
    if (P.length) P[P.length - 1].t = b.slice(P[P.length - 1].end).trim()
    let cur: Sense | null = null
    for (const { code, t } of P) {
      const lvl = (code.match(/\d+|[a-z]/g) ?? []).length
      if (lvl === 1) { cur = { n: String(out.senses.length + 1), title: refs(cap(t)), subs: [] }; out.senses.push(cur); continue }
      if (!cur) { cur = { n: '1', title: refs(cap(gl)), subs: [] }; out.senses.push(cur) }
      const s = t.match(/^\(([A-Z][a-z]+)\)\s*(.*)$/)
      if (lvl === 2 && s) { cur.subs.push({ tag: `${STEM[s[1]] ? STEM[s[1]] + ' · ' : ''}${s[1]}`, segs: refs(s[2]) }); continue }
      if (!t || (lvl === 2 && cur.title.map(x => x.t).join('').toLowerCase() === t.toLowerCase())) continue
      cur.subs.push({ segs: refs(t), deep: lvl >= 4 })
    }
    return out
  }
  if (L === 'G' && body) { // Abbott-Smith: the head, then senses 1. 2. with parts (a) (b)
    const one = body.search(/(?:^|[\s;,.])1\.\s/)
    if (one >= 0) {
      const pre = body.slice(0, one + 1).trim()
      for (const s of body.slice(one).replace(/^[\s;,.]+/, '').split(/\s(?=\d{1,2}\.\s+[A-Z(a-z\u0370-\u03FF\u1F00-\u1FFF])/)) {
        const mm = s.match(/^(\d{1,2})\.\s+([\s\S]*)$/); if (!mm) continue
        const bits = mm[2].trim().split(/\s?\(([a-z])\)\s/), q = uses(bits[0]), subs = q.uses.map(line)
        for (let i = 1; i < bits.length; i += 2) subs.push(line(plain(bits[i + 1]).replace(/[;,]\s*$/, '').trim()))
        out.senses.push({ n: mm[1], title: refs(cap(q.title)), subs })
      }
      out.notes = refs(pre.replace(/^[^\s,]+,\s*(?:-[^\s,]+,?\s*)*(?:[\u1F00-\u1FFF\u0370-\u03FF]{1,3},?\s*)?/, '').trim())
      return out
    }
    const nt: string[] = [], keep = (m: string) => { nt.push(m.trim().replace(/[,;]$/, '')); return '' }
    let b = body.replace(/^[^\s,]+,\s*(?:-[^\s,]+,?\s*)*(?:[\u1F00-\u1FFF\u0370-\u03FF]{1,3}(?=[\s,])[,\s]*)?(?:\([^()]*[\u0370-\u03FF\u1F00-\u1FFF][^()]*\)[,.;]?\s*)?/, keep).replace(/^\s*\[[^\]]*\][,.;]?\s*/, m => { nt.push(m.trim()); return '' }).replace(/\s*\((?=[^()]*(?:LXX|Deiss|MM|Luc|Bl\.|WM|cl\.|FlJ|Jos))[^()]*\)\.?\s*$/, m => { nt.push(m.trim()); return '' }).trim()
    if (b.length < 4) { b = body; nt.length = 0 }
    const q = uses(b)
    if (q.title && (q.uses.length || q.title.length < 170)) out.senses.push({ n: '', title: refs(cap(q.title)), subs: q.uses.map(line) }); else out.paras = split(plain(b)).map(x => refs(cap(x)))
    out.notes = refs(nt.filter(Boolean).join(' '))
    return out
  }
  // a short entry without an outline: the first sense on top, the rest as a list (lexAdopt)
  let b = clean(String(e[4] || '').replace(/\[[^\]]*\]/g, '')).replace(/\s*\u00A7\s*$/, '').replace(/\s\u00A7\s/g, ' · ').replace(/^[:\s]+/, '').replace(/\s(\d+(?:[a-z]\d*)*[a-z]?)\)\s/g, ' · ').replace(/^1\)\s*/, '').replace(/^\s*·\s*/, '').trim()
  if (gl && b.toLowerCase().startsWith(gl.toLowerCase())) b = b.slice(gl.length).replace(/^[\s:.,;·]+/, '')
  b = b.split(' · ').map(x => x.trim()).filter((x, i, a) => x && x.toLowerCase() !== gl.toLowerCase() && a.findIndex(y => y.toLowerCase() === x.toLowerCase()) === i).join(' · ')
  const S = (gl ? gl[0].toUpperCase() + gl.slice(1) + (b ? '. ' + b : '') : b).split(' · ').map(x => x.trim()).filter(Boolean)
  out.head = S[0] ?? ''; out.senses = S.slice(1).map((x, i) => ({ n: String(i + 1), title: refs(cap(x)), subs: [] }))
  return out
}
// uses where the dictionary's own number differs from the app's text (LEX_N)
const N: Record<string, number> = {}; { const a = G.LEX_N.split(' '); for (let i = 0; i < a.length; i += 2) N[a[i]] = +a[i + 1] }
export const useCount = (id: string, e: Lex[string]) => N[num(id)] ?? e[5]
