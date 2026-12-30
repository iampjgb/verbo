import app from '../gen/app.json'
import { BOOKS } from '../lib/bible'
import { held } from './files'
import gen from './gen.json'

// Finds Bible references in running text, by the live app's own rules (scanRefs, scanVerseWords and carryRef in app.js). tests/library.py compares the two.
export type Ref = { b: number; c: number; v?: number; z?: number }
export type Hit = Ref & { i: number; t: string }
// where a text stands: a commentary's own chapter (sure), or the last passage a book named
export type Where = { b: number; c: number; at: number; sure: boolean }

const ABBR = gen.abbr as Record<string, string>, ABBR2 = gen.abbr2 as Record<string, string>, OLD = gen.old as Record<string, string>
const low = BOOKS.map(x => x[0].toLowerCase().replace(/\s+/g, '')), at = new Map(BOOKS.map((x, i) => [x[0], i]))
const squash = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, '')
// names of the books in the Philippine Bibles
const PH: Record<string, number> = {}
for (const [b, t] of Object.entries(app.tl as Record<string, string[]>)) for (const x of [t[0], t[1], t[0].replace(/\bmga\b/gi, ''), t[0].replace(/\bmga\s+taga-/gi, ''), t[0].replace(/\b(ang|mga)\b/gi, '')]) { const k = squash(x ?? ''); if (k.length >= 3) PH[k] ??= at.get(b)! }
for (const m of Object.values(app.bkn as Record<string, Record<string, string[]>>)) for (const [b, t] of Object.entries(m)) for (const x of [t[0], t[0].replace(/\b(mga|dagiti)\b/gi, ''), t[0].replace(/\b(mga|dagiti)?\s*taga-/gi, '')]) { const k = squash(x); if (k.length >= 4) PH[k] ??= at.get(b)! }

function book(k: string): number {
  const n = OLD[k] ?? ABBR[k] ?? ABBR2[k]
  if (n) return at.get(n)!
  const i = low.indexOf(k)
  if (i >= 0) return i
  if (PH[k] !== undefined) return PH[k]
  return /^[1-4]?[a-z]{2,}$/.test(k) ? low.findIndex(x => x.startsWith(k)) : -1
}
export const verseCount = (b: number, c: number) => held<number[][]>('conc/vmap.json')?.[b]?.[c - 1] ?? 0
function sound(b: number, c: number, v?: number): Ref | null {
  if (b < 0) return null
  const n = BOOKS[b][1]
  if (n === 1 && v === undefined && c > 1) { v = c; c = 1 } // Jude 3
  if (c < 1 || c > n) return null
  const m = verseCount(b, c)
  return v !== undefined && (v < 1 || (m && v > m)) ? null : { b, c, v }
}
const roman = (t: string) => { const M: Record<string, number> = { i: 1, v: 5, x: 10, l: 50, c: 100 }; t = t.toLowerCase(); let n = 0; for (let k = 0; k < t.length; k++) { const a = M[t[k]], b = M[t[k + 1]] || 0; n += a < b ? -a : a } return n }

const D = '\\u2010-\\u2015\\u2212-', Z = '[\\u200B\\uFEFF\\u2060]*'
const RX = `\\b([1-3]\\s?)?([A-Z][a-z]{1,13}(?:\\sof\\s[A-Z][a-z]{3,9})?)\\.?\\s(\\d{1,3})(?::(\\d{1,3})(?:${Z}[${D}]${Z}(\\d{1,3}))?)?(?!(?!(?:ff?|[a-d])\\b)\\w)`
const TAIL = new RegExp(`^(?:,\\s?(\\d{1,3})(?![\\d:\\w]|\\s?[A-Z][a-z])(?:${Z}[${D}]${Z}(\\d{1,3}))?|[;,]\\s?(\\d{1,3}):(\\d{1,3})(?!\\d|\\s?[AaPp]\\.?\\s?[Mm]\\b)(?:${Z}[${D}]${Z}(\\d{1,3}))?)`)
export function scan(text: string): Hit[] {
  const out: Hit[] = [], rx = new RegExp(RX, 'g')
  let m: RegExpExecArray | null
  while ((m = rx.exec(text))) {
    const k = (m[1] || '').replace(/\s/g, '') + m[2].toLowerCase().replace(/\s/g, ''), rest0 = text.slice(m.index + m[0].length)
    const no = (k.length < 3 && !m[4] && (k !== 'ps' || /^\s?\(/.test(rest0))) || (!ABBR[k] && !((m[1] || m[4]) && (ABBR2[k] || OLD[k])) && !low.some(x => x.startsWith(k)))
    const p = no ? null : sound(book(k), +m[3], m[4] ? +m[4] : undefined)
    if (!p) { rx.lastIndex = m.index + 1; continue }
    const nc = BOOKS[p.b][1]
    let T = m[0], z: number | undefined = m[5] ? +m[5] : undefined, ch = p.c
    const x = m[5] ? /^:\d{1,3}(?![\d:\w])/.exec(rest0) : m[4] ? null : /^[\u2010-\u2015-](\d{1,3})(?::\d{1,3})?(?![\d:\w])/.exec(rest0)
    if (x && m[5]) { if (z! > p.c && z! <= nc) { T += x[0]; ch = z!; z = undefined } }
    else if (x && p.v !== undefined) { if (/^.\d+$/.test(x[0]) && +x[1] > p.v) { T += x[0]; z = +x[1] } }
    else if (x && +x[1] > p.c && +x[1] <= nc) T += x[0]
    out.push({ i: m.index, t: T, ...p, z }); rx.lastIndex = m.index + T.length
    // "Romans 1:23, 24; 2:4": the numbers that follow belong to the same book
    if (m[4]) for (let pos = m.index + T.length; ;) {
      const tm = TAIL.exec(text.slice(pos))
      if (!tm) break
      const lead = /^[,;]\s?/.exec(tm[0])![0].length, kx = tm[2] || tm[5] ? /^:\d{1,3}(?![\d:\w])/.exec(text.slice(pos + tm[0].length)) : null
      let v1: number, v2: number | undefined, c2 = ch, tx = tm[0].slice(lead)
      if (tm[1]) { v1 = +tm[1]; if (tm[2]) v2 = +tm[2] } else { c2 = +tm[3]; v1 = +tm[4]; if (tm[5]) v2 = +tm[5]; ch = c2 }
      if (c2 < 1 || c2 > nc || !sound(p.b, c2, v1)) break
      if (kx && v2! > c2 && v2! <= nc) { tx += kx[0]; ch = v2!; v2 = undefined }
      out.push({ i: pos + lead, t: tx, b: p.b, c: c2, v: v1, z: v2 })
      pos += lead + tx.length; rx.lastIndex = pos
    }
  }
  const old = /\b([1-3]\s?)?([A-Z][a-z]{1,13})\.?\s([ivxlc]{1,8})\.\s?(\d{1,3})(?:[\u2010-\u2015-](\d{1,3}))?(?![\w])/g // John iii. 16
  while ((m = old.exec(text))) {
    const i = m.index, n = m[0].length
    if (out.some(o => i < o.i + o.t.length && o.i < i + n)) continue
    const p = sound(book((m[1] || '').replace(/\s/g, '') + m[2].toLowerCase()), roman(m[3]), +m[4])
    if (p) out.push({ i, t: m[0], ...p, z: m[5] ? +m[5] : undefined })
  }
  return out.sort((a, b) => a.i - b.i)
}

const VERSE = /(^|[^A-Za-z.])((?:[Vv]erses?|[Vv]ers?\.|[Vv]v?\.)\s?(\d{1,3})(?:\s?[\u2010-\u2015-]\s?(\d{1,3}))?)(?!\d|:\d)/g
const CHAP = /(^|[^A-Za-z])((?:[Cc]hap(?:ter|\.)|[Cc]h\.)\s?(\d{1,3}|[ivxlc]{1,7}|[IVXLC]{1,7})(?:(?:\.\s?|:|,?\s(?:verses?|vers?\.|vv?\.)\s?)(\d{1,3})(?:\s?[\u2010-\u2015-]\s?(\d{1,3}))?)?)(?![\w:])/g
// "ver. 5" and "chap. 4": the chapter is the commentary's own, or the one named shortly before
export function scanWords(text: string, hits: Hit[], w: Where, pos: number) {
  type Ev = { i: number; t: string; h?: Hit; c?: number; vs?: number; v?: string; z?: string }
  const ev: Ev[] = hits.map(h => ({ i: h.i, t: h.t, h })), free = (i: number, n: number) => !hits.some(x => i < x.i + x.t.length && i + n > x.i)
  let m: RegExpExecArray | null
  if (w.sure) { CHAP.lastIndex = 0; while ((m = CHAP.exec(text))) { const i = m.index + m[1].length, c = /^\d/.test(m[3]) ? +m[3] : roman(m[3]); if (c >= 1 && c <= BOOKS[w.b][1] && free(i, m[2].length)) ev.push({ i, c, t: m[2], v: m[4], z: m[5] }) } }
  VERSE.lastIndex = 0
  while ((m = VERSE.exec(text))) { const i = m.index + m[1].length; if (free(i, m[2].length) && text[i + m[2].length] !== ':' && !ev.some(e => e.c && i >= e.i && i < e.i + e.t.length)) ev.push({ i, vs: +m[3], z: m[4], t: m[2] }) }
  for (const e of ev.sort((a, b) => a.i - b.i)) {
    if (e.h) { if (!w.sure) { w.b = e.h.b; w.c = e.h.c; w.at = pos + e.i } continue }
    const c = e.c || w.c, v = e.vs || (e.v ? +e.v : 0)
    if (w.b < 0 || !c || (!w.sure && pos + e.i - w.at > 2500)) continue
    const p = sound(w.b, c, v || undefined)
    if (p) hits.push({ i: e.i, t: e.t, ...p, z: v && e.z && +e.z > v ? +e.z : undefined })
  }
}
// A link in the data that holds only numbers ("Ro 1:23, 24") goes on from the link before it. Where its address says something else, the words win.
export type Prev = { b: number; c: number; v?: number } | null
export function carry(p: Prev, sep: string, t: string, q: string): { r: Ref | null; p: Prev } {
  const j = /^Jude (\d+):(\d+)/.exec(q); if (j && (+j[1] > 1 || +j[2] > 25)) q = 'Judges' + q.slice(4) // "Jud 4:4" was read as Jude when the data was made
  const m = /^(\d{1,3})(?::(\d{1,3}))?(?:[\u2010-\u2015-](\d{1,3}))?(?=[,;\s]|$)/.exec(t), h = scan(q)[0]
  if (!h) return { r: null, p: null }
  if (p && m && /^[,;]\s?$/.test(sep) && (m[2] || (p.v && sep[0] === ','))) {
    const k = sound(p.b, m[2] ? +m[1] : p.c, +(m[2] || m[1]))
    if (k?.v) return { r: h.b === k.b && h.c === k.c && h.v === k.v ? h : { ...k, z: m[3] ? +m[3] : undefined }, p: k }
  }
  return { r: h, p: { b: h.b, c: h.c, v: /\d:\d/.test(t) ? h.v : undefined } }
}
export const refName = (r: Ref) => `${BOOKS[r.b][0]} ${r.c}${r.v ? `:${r.v}${r.z && r.z > r.v ? `–${r.z}` : ''}` : ''}`
