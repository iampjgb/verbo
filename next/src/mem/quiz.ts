import { LANG } from '../lib/bible'
import { fetchBook, name, spanName, words, type Span, type Verse } from './core'

// Verse quiz: five questions made on this phone from the person's own memory verses (qz… in the live app)
export type Kind = 'ref' | 'word' | 'end' | 'order'
export type Q = { id: string; k: Kind; r: string; a: string; t?: string; o?: string[]; p1?: string; p2?: string; ch?: string[]; ord?: number[]; cut?: boolean }
type Other = Span & { ver: string; tx: string }
const mix = <T,>(l: readonly T[]): T[] => { const a = [...l]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] } return a }
const ph = (v: string) => v in LANG

const WELL: [string, number, number][] = [['Genesis', 1, 1], ['Joshua', 1, 9], ['Psalms', 23, 1], ['Psalms', 46, 10], ['Proverbs', 3, 5], ['Isaiah', 40, 31], ['Isaiah', 41, 10], ['Jeremiah', 29, 11], ['Matthew', 6, 33], ['Matthew', 11, 28], ['John', 3, 16], ['John', 14, 6], ['Romans', 5, 8], ['Romans', 8, 28], ['Romans', 12, 2], ['2 Corinthians', 5, 17], ['Galatians', 2, 20], ['Ephesians', 2, 8], ['Philippians', 4, 6], ['Philippians', 4, 13], ['Hebrews', 11, 1], ['1 Peter', 5, 7]]
// the well-known verses give wrong choices, so their books are read first; without internet the person's own verses must do
export async function ready(l: Verse[]) {
  const all = [...new Set(l.map(x => x.ver))].flatMap(v => [...new Set(WELL.map(x => x[0]))].map(b => fetchBook(v, b)))
  await Promise.race([Promise.allSettled(all), new Promise(r => setTimeout(r, 4000))])
}
// other verses to draw wrong choices from: the person's own first, then well-known ones in the same Bible
function pool(x: Verse, L: Verse[]): Other[] {
  const own = L.filter(y => y.id !== x.id), at = (y: Span, g: [string, number, number]) => y.b === g[0] && y.c === g[1] && y.v <= g[2] && (y.v2 || y.v) >= g[2]
  const well = WELL.filter(g => !at(x, g) && !own.some(y => at(y, g))).map(([b, c, v]) => { const s = { b, c, v, v2: v }; return { ...s, ver: x.ver, tx: words(x.ver, s) } })
  return [...mix(own.filter(y => !(y.b === x.b && y.c === x.c && y.v === x.v))), ...mix(well)]
}
const uniq = (l: string[], not: string) => { const seen = new Set([not.toLowerCase()]); return l.filter(t => { const q = t.toLowerCase(); if (!t || seen.has(q)) return false; seen.add(q); return true }) }
const bare = (w: string) => /^[^\p{L}]*([\p{L}\p{M}'’-]+)/u.exec(w)?.[1] ?? '', low = (w: string) => w[0] === w[0].toLowerCase()
const MORE = { ph: ['pananampalataya', 'kagalakan', 'kapayapaan', 'karunungan', 'katotohanan', 'kaligtasan', 'biyaya', 'pag-asa', 'puso', 'liwanag'], en: ['faithfulness', 'gladness', 'patience', 'wisdom', 'mercy', 'truth', 'glory', 'kindness', 'courage', 'heart', 'light', 'hope'] }

export function question(x: Verse, k: Kind, L: Verse[]): Q | null {
  const W = x.tx.split(' '), P = pool(x, L), same = P.filter(y => y.tx && ph(y.ver) === ph(x.ver)), base = { id: x.id, k, r: name(x) }
  if (k === 'ref') {
    const o = uniq(P.map(y => spanName(y, x.ver)), base.r).slice(0, 3); if (o.length < 3) return null
    return { ...base, t: x.tx.length > 330 ? x.tx.slice(0, 320).replace(/\s+\S*$/, '') + '…' : x.tx, a: base.r, o: mix([...o, base.r]) }
  }
  if (k === 'word') { // a word used once in the verse; wrong ones are about as long
    const lw = W.map(w => bare(w).toLowerCase()), ok = W.map((_, i) => i).filter(i => i > 0 && lw[i].length > 3 && lw.filter(z => z === lw[i]).length === 1 && low(bare(W[i]))); if (!ok.length) return null
    const i = ok[Math.floor(Math.random() * ok.length)], a = bare(W[i]), p = W[i].indexOf(a), stem = (w: string) => w.split(/['’]/)[0]
    const c = same.flatMap(y => y.tx.split(' ').map(bare).filter((w, n) => n > 0 && w.length > 3 && low(w)))
    const o = uniq([...mix(c), ...mix(ph(x.ver) ? MORE.ph : MORE.en)].filter(w => { const v = w.toLowerCase(); return lw.every(z => z !== v && stem(z) !== stem(v)) }), a)
    const near = o.slice(0, 40).sort((p, q) => Math.abs(p.length - a.length) - Math.abs(q.length - a.length)).slice(0, 8), pick = mix(near).slice(0, 3); if (pick.length < 3) return null
    return { ...base, p1: W.slice(0, i).join(' ') + ' ' + W[i].slice(0, p), p2: W[i].slice(p + a.length) + (i < W.length - 1 ? ' ' + W.slice(i + 1).join(' ') : ''), a, o: mix([...pick, a]) }
  }
  if (k === 'end') {
    if (W.length < 10) return null
    const n = Math.min(7, Math.max(4, Math.round(W.length * .3))), a = W.slice(-n).join(' '), o = uniq(same.map(y => { const w = y.tx.split(' '); return w.length > 6 ? w.slice(-Math.min(n, w.length - 2)).join(' ') : '' }), a).slice(0, 3); if (o.length < 3) return null
    const f = W.slice(0, -n); return { ...base, t: (f.length > 45 ? '…' + f.slice(-40).join(' ') : f.join(' ')) + ' …', a, o: mix([...o, a]) }
  }
  if (W.length < 8) return null
  const use = W.slice(0, 26), n = Math.min(6, Math.max(4, Math.round(use.length / 4))), ch: string[] = []
  for (let i = 0, p = 0; i < n; i++) { const z = Math.round(use.length * (i + 1) / n); ch.push(use.slice(p, z).join(' ')); p = z }
  let ord = ch.map((_, i) => i); for (let t = 0; t < 12; t++) { ord = mix(ord); if (ord.map(i => ch[i]).join('|') !== ch.join('|')) break }
  return { ...base, ch, ord, a: ch.join(' '), cut: W.length > use.length }
}
export function make(L: Verse[]): Q[] {
  if (!L.length) return []
  const l: Verse[] = []; while (l.length < 5) { const last = l[l.length - 1], m = mix(L); if (m.length > 1 && last && m[0].id === last.id) m.push(m.shift()!); l.push(...m) }
  const K = mix<Kind>(['ref', 'word', 'end', 'order']), used: Record<string, Kind[]> = {}, out: Q[] = []
  l.slice(0, 5).forEach((x, i) => {
    const u = used[x.id] ??= [], ks = [0, 1, 2, 3].map(j => K[(i + j) % 4])
    for (const k of [...ks.filter(k => !u.includes(k)), ...ks.filter(k => u.includes(k))]) { const a = question(x, k, L); if (a) { u.push(k); out.push(a); return } }
  })
  return out
}
