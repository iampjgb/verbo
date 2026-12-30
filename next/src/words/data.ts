import { BOOKS, type Text } from '../lib/bible'
import { counter, undelta } from '../study/data'
import { entryOf, lemma, letters, num, parts, useCount, type Lex } from '../study/words'
import X from './lists.json'

// The words of the Bible as the live app counts and lists them (ccForms, xVals, twAll, twList, twVerses, wfW and alWords in app.js). tests/words.py compares the two.
export const count = (n: number, one: string, more = one + 's') => `${n.toLocaleString('en-US')} ${n === 1 ? one : more}`
export const cap = (t: string) => t.charAt(0).toUpperCase() + t.slice(1)
const esc = (t: string) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
// long work in short steps, so a tap at that moment doesn't wait for all of it
export async function each<T>(l: T[], f: (x: T, i: number) => void) { let t = performance.now(); for (let i = 0; i < l.length; i++) { if (!(i & 31) && performance.now() - t > 8) { await new Promise(r => setTimeout(r, 0)); t = performance.now() } f(l[i], i) } }

// ---------- the concordance: data/conc/en-index.json [word, verses], data/conc/en/<letter>.json { word: [verses by number, each as the step from the one before; Strong's number of each] }
export type Index = [string, number][]
export type EnFile = Record<string, [number[], number[]]>
export type Forms = { root: Map<string, string>; kids: Map<string, string[]>; n: Map<string, number> }
// words joined with their forms: love, loved, loveth, lovest (a cautious list of endings)
const NO = new Set(X.NO.split(' ')), ENDS: [string, 0 | 1 | 2][] = [['s', 0], ['es', 0], ['ed', 0], ['ing', 1], ['eth', 0], ['est', 0], ['edst', 0], ['d', 2], ['th', 2], ['st', 2], ['dst', 2]]
let made: { of: Index; F: Forms } | null = null
export function forms(I: Index): Forms {
  if (made?.of === I) return made.F
  const F: Forms = { root: new Map(), kids: new Map(), n: new Map(I) }
  for (const [x] of I) {
    if (x.length < 4 || NO.has(x)) continue
    let base = ''
    for (const [end, how] of ENDS) {
      if (!x.endsWith(end)) continue
      const b = x.slice(0, -end.length)
      if (how === 2) { if (b.length >= 4 && b.endsWith('e') && F.n.has(b)) { base = b; break } continue }
      if (b.length < 3) continue
      if (F.n.has(b)) { base = b; break }
      if (how === 1 && F.n.has(b + 'e')) { base = b + 'e'; break }
    }
    if (!base) continue
    const r = F.root.get(base) ?? base; F.root.set(x, r); const k = F.kids.get(r); if (k) k.push(x); else F.kids.set(r, [x])
  }
  made = { of: I, F }; return F
}
export const family = (F: Forms, w: string) => { const r = F.root.get(w) ?? w, k = F.kids.get(r); return k ? [r, ...k] : [] }
const MANY = 2500 // data/conc/en leaves out the verses of the 41 words in more verses than this. (The live app says "too common" of short words from 1,000 on, also when their page has every verse: man, are, out.)
// the rows of a letter, or of what is typed. A form joins the row of its word, unless the search is for that form itself
export function english(I: Index, l: string, q: string): Index {
  const F = forms(I), all = I.filter(w => w[0].startsWith(q || l)), has = new Set(all.map(w => w[0]))
  return all.filter(([w]) => { const r = F.root.get(w); return !r || w === q || !has.has(r) })
}
export function lineOf(F: Forms, w: string, n: number): string {
  const f = F.kids.get(w)
  return n > MANY ? `${count(n, 'verse')} · too common to list each one` : f ? `Forms: ${[w, ...f].slice(0, 5).map(x => `${x} ${(F.n.get(x) ?? 0).toLocaleString('en-US')}`).join(', ')}${f.length > 4 ? ' …' : ''}` : count(n, 'verse')
}

// every verse of a word, with the Greek or Hebrew word behind it: H157, G26, or '' when none matched
export type Use = { b: number; c: number; v: number; k: string }
export function usesOf(F: EnFile, vm: number[][], w: string): Use[] | null {
  const e = Object.hasOwn(F, w) ? F[w] : null, at = counter(vm)!
  return e && undelta(e[0]).map((g, i) => { const [b, c, v] = at(g), s = e[1][i]; return { b, c, v, k: s ? (b < 39 ? 'H' : 'G') + s : '' } })
}
export type Filter = { k: string; t: 'all' | 'ot' | 'nt'; b: number | null } // k: 'all', a word, or '' for the verses without one
export function senses(U: Use[]): [string, number][] { const n = new Map<string, number>(); for (const u of U) if (u.k) n.set(u.k, (n.get(u.k) ?? 0) + 1); return [...n].sort((a, b) => b[1] - a[1] || +a[0].slice(1) - +b[0].slice(1)) }
export function filtered(U: Use[], f: Filter) {
  const base = f.k === 'all' ? U : U.filter(u => u.k === f.k), ot = base.filter(u => u.b < 39).length, books = new Map<number, number>()
  const part = f.t === 'all' ? base : base.filter(u => (u.b < 39) === (f.t === 'ot'))
  for (const u of part) books.set(u.b, (books.get(u.b) ?? 0) + 1)
  return { all: base.length, ot, nt: base.length - ot, books: [...books].sort((a, b) => a[0] - b[0]), most: [...books].sort((a, b) => b[1] - a[1] || a[0] - b[0]).slice(0, 3), show: f.b === null ? part : part.filter(u => u.b === f.b) }
}
export const hitOf = (w: string) => new RegExp(`\\b(${esc(w)})\\b`, 'i')

// ---------- Hebrew and Greek, one row for each Strong's number
type Key = { k: string; n: number; tr: string; l: string; gl: string }
const norm = (t: string) => t.normalize('NFD').replace(/[\u0300-\u036f\u02bc\u02be\u02bf']/g, '').toLowerCase(), keys = new Map<Lex, Key[]>()
export async function prepare(L: Lex) {
  if (keys.has(L)) return
  const out: Key[] = []
  await each(Object.keys(L), k => { if (!/^[GH]\d{4}[A-Z]?$/.test(k)) return; const e = L[k], tr = norm(e[1] || ''); out.push({ k, n: +k.slice(1, 5), tr, l: /[a-z]/.exec(tr)?.[0] ?? '', gl: String(e[3] || '').toLowerCase() }) })
  keys.set(L, out)
}
export type Orig = { id: string; k: string; lem: string; he: boolean; gl: string; tr: string; sub: string; also: string; tag: string }
export const uses = (n: number) => n ? count(n, 'use') : ''
const fixed = (k: string, e: Lex[string]) => /^[GH]\d+[GHI]?$/.test(k) ? useCount(k, e) : e[5]
// by: a letter, or the first number of a group of 500
export function original(L: Lex, by: string, q: string): (() => Orig)[] {
  const d = q.replace(/^[gh]/, ''), byNum = /^\d+$/.test(q ? d : by), up = (a: string, b: string) => a < b ? -1 : a > b ? 1 : 0; let l = keys.get(L) ?? []
  if (q) { if (byNum) l = l.filter(x => String(x.n).startsWith(d)); else { const f = norm(q), rx = new RegExp(`(^|[^a-z])${esc(q)}([^a-z]|$)`); l = l.filter(x => x.tr.startsWith(f) || rx.test(x.gl)) } }
  else l = byNum ? l.filter(x => x.n >= +by && x.n < +by + 500) : l.filter(x => x.l === by && !x.gl.startsWith('[')).sort((a, b) => up(a.tr, b.tr) || up(a.k, b.k))
  if (byNum) l = [...l].sort((a, b) => a.n - b.n || up(a.k, b.k))
  const by1 = new Map<number, Key[]>(); for (const x of l) { const g = by1.get(x.n); if (g) g.push(x); else by1.set(x.n, [x]) }
  return [...by1.values()].map(g => () => {
    const m = g.find(x => x.k.length === 5) ?? g[0], e = L[m.k], subs = g.filter(x => x.k.length === 6).length, name = /^N:/.test(e[2] || ''), person = /^N:N-[MF]-P/.test(e[2] || ''), id = num(m.k)
    const other = g.map(x => L[x.k][3]).filter((t, i, a) => t && t.toLowerCase() !== m.gl && a.indexOf(t) === i).slice(0, 2)
    const n = fixed(m.k, e) || g.reduce((a, x) => a + (fixed(x.k, L[x.k]) || 0), 0)
    return { id, k: m.k, lem: lemma(e[0]), he: id[0] === 'H', gl: cap(String(e[3] || '').split(':')[0].trim()) || letters(e[1]), tr: letters(e[1]), sub: [id, uses(n)].filter(Boolean).join(' · '),
      also: subs < 2 ? '' : new Set(g.map(x => x.gl)).size > 1 ? `also ${other.join(', ')}` : person ? `${subs} people with this name` : `${subs} entries`, tag: subs > 1 ? '' : person ? 'Person' : name ? 'Name' : '' }
  })
}

// ---------- a Greek or Hebrew word in short: its letters, sound, meaning and kind
export type Lexes = { G: Lex; H: Lex }
export type W = { k: string; lem: string; tr: string; gl: string; name: boolean; cont: boolean; pos: string }
const SM2 = new Set(X.TW_SM2), KIND: Record<string, string> = { N: 'Noun', V: 'Verb', A: 'Adjective' }, had = new WeakMap<Lex, Map<string, W | null>>()
export function word(L: Lexes, id: string): W | null {
  const p = parts(id), D = p && L[p.L]; if (!D) return null
  let m = had.get(D); if (!m) had.set(D, m = new Map())
  let w = m.get(id); if (w !== undefined) return w
  const hit = entryOf(D, id.slice(0, 1) + p.n); w = null
  if (hit) {
    const [a, b, g0, gl0] = hit.e, g = String(g0 || ''), t = g.split(':').pop()!, gl = gl0 || '', kd = KIND[t[0]]
    const name = /^N:/.test(g) || (kd === 'Noun' && /^[A-Z]/.test(gl) && !/^(God|LORD|Lord|Lady|Sheol|Hades|Messiah|Sabbath|Passover|Jubilee)/.test(gl))
    w = { k: hit.k, lem: lemma(a), tr: letters(b), gl, name, pos: name ? 'Name' : kd && !/^ADV/i.test(t) ? kd : 'Word', cont: /^(N|V|A(?!dv|DV))/.test(t) && !SM2.has(id) }
  }
  m.set(id, w); return w
}

// ---------- most used words: data/words/en.json (the Berean Standard Bible) and orig.json (by Strong's number): 'word|book.count,book.count'
export type Counted = { w: string; b: [number, number][]; t: number }
export type WordFile = { w: string[]; lord?: [number, number] }
const parsed = new Map<WordFile, Counted[]>()
export async function readCounts(D: WordFile) {
  if (parsed.has(D)) return
  const out: Counted[] = []
  await each(D.w, x => { const i = x.indexOf('|'), b = x.slice(i + 1).split(',').map(y => y.split('.').map(Number) as [number, number]); out.push({ w: x.slice(0, i), b, t: b.reduce((a, y) => a + y[1], 0) }) })
  parsed.set(D, out)
}
export const counts = (D: WordFile | undefined) => D && parsed.get(D)
const SMALL = new Set(X.TW_SMALL.split(' '))
export type Scope = 'all' | 'old' | 'new' | 'book'
export type Ranked = { x: Counted; n: number; r: number }
export function ranked(A: Counted[], L: Lexes | null, s: Scope, book: number, small: boolean): Ranked[] {
  const inn = s === 'old' ? (b: number) => b < 39 : s === 'new' ? (b: number) => b >= 39 : s === 'book' ? (b: number) => b === book : null, o: Ranked[] = []
  for (const x of A) {
    if (!small && (L ? !word(L, x.w)?.cont : SMALL.has(x.w.toLowerCase()))) continue
    const n = inn ? x.b.reduce((a, y) => inn(y[0]) ? a + y[1] : a, 0) : x.t; if (n) o.push({ x, n, r: 0 })
  }
  if (inn) o.sort((a, b) => b.n - a.n)
  o.forEach((y, i) => { y.r = i + 1 }); return o
}
const az = new Intl.Collator().compare
export type Order = 'most' | 'least' | 'az'
export function arranged(l: Ranked[], L: Lexes | null, q: string, order: Order): Ranked[] {
  q = q.trim().toLowerCase(); const W = (y: Ranked) => L ? word(L, y.x.w) : null, name = (y: Ranked) => W(y)?.tr ?? y.x.w
  if (q) l = l.filter(y => { const w = W(y); return w ? w.tr.toLowerCase().startsWith(q) || w.gl.toLowerCase().split(/[^a-z]+/).some(z => z.startsWith(q)) || y.x.w.toLowerCase() === q : y.x.w.toLowerCase().startsWith(q) })
  return order === 'most' ? l : order === 'least' ? [...l].reverse() : l.map(y => ({ y, n: name(y) })).sort((a, b) => az(a.n, b.n)).map(z => z.y)
}
// the verses of one book that have the word: an English word by its letters, a Greek or Hebrew one by the number in the word-by-word text
export type Words = Record<string, [string, string, string, string][]>
export type Found = { c: number; v: number; p: { t: string; m: boolean }[] }
export function versesOf(w: string, b: number, T: Text, I: Words | null): Found[] {
  const out: Found[] = []
  if (I) {
    const rx = new RegExp(`^${w[0]}0*${w.slice(1)}(?![0-9])`)
    for (const k in I) if (I[k].some(x => rx.test(String(x[3] || '')))) { const [c, v] = k.split(':').map(Number); out.push({ c, v, p: [{ t: T[c]?.[v - 1] ?? '', m: false }] }) }
    return out.sort((x, y) => x.c - y.c || x.v - y.v)
  }
  const rx = new RegExp(`(^|[^A-Za-z\u00C0-\u024F\u2019'-])(${esc(w)})(?![A-Za-z\u00C0-\u024F-]|[\u2019'](?!s(?![a-z]))[a-z])`, 'gi')
  for (let c = 1; c <= BOOKS[b][1]; c++) (T[c] ?? []).forEach((t, i) => {
    const p: Found['p'] = []; let at = 0
    for (const m of t.matchAll(rx)) { const s = m.index + m[1].length; if (s > at) p.push({ t: t.slice(at, s), m: false }); p.push({ t: m[2], m: true }); at = s + m[2].length }
    if (p.length) { if (at < t.length) p.push({ t: t.slice(at), m: false }); out.push({ c, v: i + 1, p }) }
  })
  return out
}

// ---------- the letters: letter, name, sound, number, what to know, a letter that looks or sounds like it; Hebrew adds its shape at the end of a word, Greek its capital and that shape
export const HE = X.AL_H, GR = X.AL_G, SAY = X.SAY, VOWELS = X.AL_V, MARKS = X.AL_M, NUMS = X.AL_N as [number, string, string][], KNOWN = X.AL_K as [number, string, string][]
export type Roots = { n: Record<string, number> }
const best = new Map<Roots, string[]>()
// the commonest words that begin with a letter
export function begins(R: Roots, L: Lexes, he: boolean, c: string) {
  let S = best.get(R); if (!S) best.set(R, S = Object.keys(R.n).sort((a, b) => R.n[b] - R.n[a]))
  const bare = (w: string) => he ? w.replace(/[^\u05D0-\u05EA]/g, '') : w.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(), out: (W & { n: number })[] = []
  for (const id of S) {
    if (id[0] !== (he ? 'H' : 'G')) continue
    const w = word(L, id); if (!w || w.name || !w.cont || !w.gl || bare(w.lem)[0] !== c) continue
    out.push({ ...w, gl: id === 'H2896' ? 'good' : w.gl.replace(/[:/|].*/, ''), n: R.n[id] }); if (out.length === 6) break
  }
  return out
}
// a number written with letters, and the numbers it is made of (alHeb, alGrk)
export function hebrew(n: number): { r: string; p: number[] } {
  let r = ''; const p: number[] = [], t = Math.floor(n / 1000)
  if (t) { r = hebrew(t).r + '\u05F3'; p.push(t * 1000); n %= 1000 }
  while (n >= 400) { r += 'ת'; p.push(400); n -= 400 }
  if (n >= 100) { const h = Math.floor(n / 100); r += 'קרש'[h - 1]; p.push(h * 100); n %= 100 }
  if (n === 15 || n === 16) { r += 'ט' + (n === 15 ? 'ו' : 'ז'); p.push(9, n - 9); n = 0 }
  if (n >= 10) { const z = Math.floor(n / 10); r += 'יכלמנסעפצ'[z - 1]; p.push(z * 10); n %= 10 }
  if (n) { r += 'אבגדהוזחט'[n - 1]; p.push(n) }
  return { r, p }
}
export function greek(n: number): { r: string; p: number[] } {
  const L = ['αβγδεϛζηθ', 'ικλμνξοπϟ', 'ρστυφχψωϡ'], p: number[] = [], t = Math.floor(n / 1000); let r = ''
  if (t) { r = '\u0375' + L[0][t - 1]; p.push(t * 1000) }
  for (const [x, i] of [[100, 2], [10, 1], [1, 0]]) { const d = Math.floor(n / x) % 10; if (d) { r += L[i][d - 1]; p.push(d * x) } }
  return { r: r + '\u02B9', p }
}
