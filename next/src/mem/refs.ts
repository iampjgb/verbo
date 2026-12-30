import { BOOKS, textFile, type Text } from '../lib/bible'
import { isBad, peek, want } from '../lib/data'
import today from '../gen/today.json'
import { readRefs, refBook, refLabel, type Ref } from '../search/refs'
import { box } from './box'
import type { Span } from './core'

// What a person may mean while adding a verse: a reference in any shape, part of a book name, or words of the verse (mmRefs, mmSugg and mmText in the live app)
export const COUNTS = 'conc/vmap.json' // how many verses each chapter has
const counts = () => peek<number[][]>(COUNTS)
const name = (b: number) => BOOKS[b][0]

// looser than Search: john316, ps11911 and "john 4 6 7" are read too
export function looseRefs(q: string): { refs: Ref[]; err: string } {
  const t = q.toLowerCase().replace(/[‐-―−]/g, '-').trim(), L = [t], out: Ref[] = [], had = new Set<string>()
  const glued = /^(.*[a-z.])\s*(\d{2,6})$/.exec(t), three = /^(.*[a-z.]\s*\d{1,3}[\s:.]+\d{1,3})\s+(?:to\s+|and\s+)?(\d{1,3})$/.exec(t.replace(/\s+to\s+/, ' '))
  if (three) L.unshift(`${three[1]}-${three[2]}`)
  if (glued) for (let i = glued[2].length - 1; i > 0; i--) L.push(`${glued[1]} ${glued[2].slice(0, i)}:${glued[2].slice(i)}`)
  let err = ''
  L.forEach((x, k) => { const z = readRefs(x, counts()); if (!k) err = z.err; for (const f of z.refs.slice(0, 3)) { const id = refLabel(f); if (!had.has(id)) { had.add(id); out.push(f) } } })
  const v = out.filter(f => f.v && !f.c2)
  return { refs: v.length ? v : out, err: out.length ? '' : err }
}

// well-known verses: the verses of the day and a few more. They come first among equals
export const KNOWN: [string, number, number][] = ([...today.votd as [string, number, number][], ['Psalms', 119, 11], ['Proverbs', 3, 6], ['1 Corinthians', 13, 4], ['Ephesians', 6, 11], ['Matthew', 28, 19], ['Matthew', 28, 20], ['Romans', 3, 23], ['Romans', 6, 23], ['John', 1, 1], ['Genesis', 1, 1]] as [string, number, number][])
  .filter((x, i, A) => A.findIndex(y => y.join() === x.join()) === i)
const known = new Set(KNOWN.map(x => x.join('|')))

export type Sugg = { list: Span[]; books: string[]; err: string; words: string } // words: what was typed, when it is looked for in the text
export function suggest(q: string, find: (w: string) => Span[]): Sugg {
  q = q.trim()
  const list: Span[] = [], none: Sugg = { list, books: [], err: '', words: '' }, had = new Set<string>()
  if (!q) return none
  const add = (b: string, c: number, v: number, v2 = 0) => { const k = [b, c, v, v2 || v].join('|'); if (!had.has(k) && list.length < 8) { had.add(k); list.push({ b, c, v, v2: v2 || v }) } }
  const R = looseRefs(q), nv = (b: number, c: number) => { const m = counts(); return m ? m[b]?.[c - 1] ?? 0 : 176 }
  if (R.refs.length) {
    for (const f of R.refs) if (!f.c2 && f.v) add(name(f.b), f.c, f.v, f.v2 && f.v2 - f.v <= 9 ? f.v2 : 0)
    const f = R.refs[0]
    if (f.v && !f.v2 && R.refs.length === 1) for (const k of [1, 2]) if (f.v + k <= nv(f.b, f.c)) add(name(f.b), f.c, f.v, f.v + k)
    if (!f.v) { for (const x of KNOWN) if (x[0] === name(f.b) && x[1] === f.c) add(...x); for (let v = 1; v <= Math.min(nv(f.b, f.c), 8); v++) add(name(f.b), f.c, v) }
    return none
  }
  const t = q.toLowerCase().replace(/\s+/g, ' ').replace(/^(first|1st|i)\s+(?=[a-z])/, '1 ').replace(/^(second|2nd|ii)\s+(?=[a-z])/, '2 ').replace(/^(third|3rd|iii)\s+(?=[a-z])/, '3 ').replace(/^([1-3])(?=[a-z])/, '$1 ')
  const books: string[] = []
  if (/^[1-3]?\s?[a-z .]*$/.test(t)) {
    for (const [b] of BOOKS) { const n = b.toLowerCase(); if (n.startsWith(t) || (t.length > 1 && n.replace(/^[1-3] /, '').startsWith(t))) books.push(b) }
    if (!books.length && t.length > 3) { const b = refBook(t.replace(/[\s.]/g, ''), true); if (b >= 0) books.push(name(b)) }
  }
  // "I can do all things" is not a first book of something. The live app reads this I as 1 and finds nothing
  const say = books.length ? t : q.toLowerCase().replace(/\s+/g, ' '), w = /\d/.test(say) ? '' : say.replace(/[^a-zÀ-ɏ' ]/g, '').trim()
  if (w.length >= 3 && !(books.length && !w.includes(' '))) {
    const S = find(w)
    if (books.length) for (const x of KNOWN.filter(x => x[0] === books[0]).slice(0, 3)) add(...x)
    for (const x of S) add(x.b, x.c, x.v)
  } else if (books.length) for (const x of KNOWN.filter(x => books.includes(x[0])).slice(0, 5)) add(...x)
  return { list, books: books.slice(0, 5), err: R.err, words: w }
}

// the words of a whole Bible, made ready one book at a time so typing stays smooth
const plain = (x: string) => x.toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z0-9À-ɏ' ]+/g, ' ').replace(/\s+/g, ' ').trim()
type Line = [b: string, c: number, v: number, t: string]
type Index = { books: Line[][]; done: boolean; bad: boolean; run: Promise<void> | null }
const all: Record<string, Index> = {}
export const index = (ver: string): Index => all[ver] ??= { books: [], done: false, bad: false, run: null }
export const progress = box(0) // goes up as books are ready
const tell = () => progress.set(progress.get() + 1)
export function prepare(ver: string): Promise<void> {
  const I = index(ver)
  return I.done ? Promise.resolve() : I.run ??= (async () => {
    I.bad = false
    for (let i = 0; i < 66; i += 6) { // six at a time over the network
      const part = Array.from({ length: Math.min(6, 66 - i) }, (_, k) => i + k); await Promise.all(part.map(b => want(textFile(ver, b))))
      for (const b of part) {
        if (I.books[b]) continue
        const T = peek<Text>(textFile(ver, b)); if (!T || isBad(textFile(ver, b))) { I.bad = true; continue }
        const L: Line[] = []; for (let c = 1; c <= BOOKS[b][1]; c++) T[c]?.forEach((t, k) => { if (t) L.push([name(b), c, k + 1, ` ${plain(t)} `]) })
        I.books[b] = L; await new Promise(r => setTimeout(r))
      }
      tell()
    }
    I.done = !I.bad; I.run = null; tell()
  })()
}
// the exact phrase first, then every word in any order; well-known verses rise
export function inText(ver: string, q: string): Span[] {
  const p = plain(q), W = p.split(' ').filter(Boolean), O: [number, Line][] = []
  if (!p) return []
  for (const B of index(ver).books) for (const v of B ?? []) {
    const i = v[3].indexOf(' ' + p), n = i === 0 ? 6 : i > 0 ? 4 : W.length > 1 && W.every(w => v[3].includes(' ' + w)) ? 2 : 0
    if (n) O.push([n + (known.has(`${v[0]}|${v[1]}|${v[2]}`) ? 3 : 0) - v[3].length / 2000, v])
  }
  return O.sort((a, b) => b[0] - a[0]).slice(0, 8).map(([, [b, c, v]]) => ({ b, c, v, v2: v }))
}
