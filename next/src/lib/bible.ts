import app from '../gen/app.json'
import { peek } from './data'

export const BOOKS = app.books as [string, number, 'ot' | 'nt'][]
export const VERSIONS: [string, string, string][] = [
  ['BSB', 'Berean Standard Bible', 'Modern English'], ['KJV', 'King James Version', '1769 English'], ['WEB', 'World English Bible', 'Modern English'],
  ['ADB', 'Ang Dating Biblia (1905)', 'Tagalog'], ['ASD', 'Ang Salita ng Diyos', 'Tagalog, Biblica Open'], ['CEB', 'Ang Pulong sa Dios', 'Cebuano, Biblica Open'],
  ['ILO', 'Ti Biblia', 'Ilocano, Door43'], ['HIL', 'Ang Pulong sang Dios', 'Hiligaynon, Biblica Open'],
]
// what the lists of versions say about each: its language, its year and its licence
export const VER_ABOUT: Record<string, string> = {
  BSB: 'Modern English · public domain', KJV: '1611/1769 · public domain', WEB: 'Modern English · public domain · uses God’s name, Yahweh', ADB: 'Tagalog · public domain', ASD: 'Tagalog · Biblica Open 2025, CC BY-SA 4.0',
  CEB: 'Cebuano · Biblica Open 2024, CC BY-SA 4.0', ILO: 'Ilocano · Door43 2019, CC BY-SA 4.0', HIL: 'Hiligaynon · Biblica Open 2022, CC BY-SA 4.0',
}
export const LANG: Record<string, string> = { ADB: 'tl', ASD: 'tl', CEB: 'ceb', ILO: 'ilo', HIL: 'hil' }
export const verName = (v: string) => VERSIONS.find(x => x[0] === v)?.[1] ?? v

const tl = app.tl as Record<string, string[]>, own = app.bkn as Record<string, Record<string, string[]>>
export function bookName(b: number, ver = 'BSB'): string {
  const n = BOOKS[b][0]
  return ver === 'ADB' || ver === 'ASD' ? tl[n]?.[0] ?? n : own[ver]?.[n]?.[0] ?? n
}

// all 1,189 chapters in a row, so reading can go on from one book into the next
export const CHAPTERS: { b: number; c: number }[] = BOOKS.flatMap((x, b) => Array.from({ length: x[1] }, (_, i) => ({ b, c: i + 1 })))
const start: number[] = []; { let n = 0; for (const x of BOOKS) { start.push(n); n += x[1] } }
export const chapterAt = (b: number, c: number) => start[b] + c - 1

export type Text = Record<string, string[]>
export type Heads = Record<string, Record<string, [number, string, string?][]>>
export type Xref = Record<string, number[][]>
export const textFile = (ver: string, b: number) => `${ver.toLowerCase()}/${b}.json`
export const headFile = (ver: string) => ver === 'ILO' ? null : ver === 'ASD' || ver === 'ADB' ? 'heads-asd.json' : ver === 'CEB' ? 'heads-ceb.json' : ver === 'HIL' ? 'heads-hil.json' : 'heads.json'
export const xrefFile = (b: number) => `xref/${b}.json`
export const verses = (ver: string, b: number, c: number) => peek<Text>(textFile(ver, b))?.[c]

// Some Bibles translate a few verses as one piece: the words are at the first verse and the others are empty
const joins = (ver: string, a: string[]) => ver === 'ASD' || ver === 'CEB' || ver === 'HIL' || (ver === 'ILO' && a.length === 81)
export const joined = (ver: string, a: string[], i: number) => i > 0 && i < a.length && !a[i] && joins(ver, a)
export function label(ver: string, a: string[], i: number): string {
  let k = i
  while (a[i] && joined(ver, a, k + 1)) k++
  return k > i ? `${i + 1}–${k + 1}` : String(i + 1)
}
export function gap(ver: string, a: string[], i: number): string {
  if (joins(ver, a)) { let k = i; while (k > 0 && !a[k]) k--; return a[k] ? `Joined with verse ${k + 1} in this Bible.` : 'Joined with the next verse in this Bible.' }
  return `The ${ver === 'WEB' ? 'World English Bible' : ver === 'ILO' ? 'Ilocano Bible' : 'BSB'} leaves this verse out, following the oldest manuscripts. Some later manuscripts include it.`
}

// small letters for cross-references: a to z, then aa, ab
export function letters(x: Xref | undefined, c: number, n: number): Record<number, string> {
  const out: Record<number, string> = {}
  if (!x) return out
  let k = 0
  for (let v = 1; v <= n; v++) {
    if (!x[`${c}:${v}`]?.length) continue
    let i = ++k, s = ''
    while (i > 0) { i--; s = String.fromCharCode(97 + i % 26) + s; i = Math.floor(i / 26) }
    out[v] = s
  }
  return out
}
export const RED = app.red as Record<string, number[]>
export const refKey = (b: number, c: number, v: number) => `${BOOKS[b][0]} ${c}:${v}`

// quotation marks around a verse; speech inside turns to single marks, and a mark whose partner is in another verse is closed
export function quote(t: string): string {
  let d = 0, lead = 0
  for (const ch of t) { if (ch === '“') d++; else if (ch === '”') { if (d) d--; else lead++ } }
  const s = ('“'.repeat(lead) + t + '”'.repeat(d)).replace(/“/g, '‘').replace(/”/g, '’')
  return `“${s}”`
}

const plain = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]/g, '')
export function readRef(q: string): { b: number; c: number; v?: number } | null {
  const m = /^\s*((?:[1-3]|i{1,3})?\s*[^\d:.]+?)\s*(\d+)?(?:\s*[:.]\s*(\d+))?\s*$/i.exec(q)
  if (!m) return null
  const k = plain(m[1].replace(/^\s*(i{1,3})\s+/i, (_, r) => String(r.length)))
  if (!k) return null
  const ab = (app.abbr as Record<string, string>)[k]
  let b = BOOKS.findIndex(x => x[0] === ab)
  if (b < 0) b = BOOKS.findIndex(x => plain(x[0]) === k)
  if (b < 0) b = BOOKS.findIndex((_, i) => plain(bookName(i, 'ASD')) === k)
  if (b < 0 && k.length > 2) b = BOOKS.findIndex(x => plain(x[0]).startsWith(k))
  if (b < 0) return null
  const one = BOOKS[b][1] === 1 && m[2] && !m[3], c = one ? 1 : +(m[2] ?? 1), v = one ? +m[2] : m[3] ? +m[3] : undefined
  const n = peek<number[][]>('conc/vmap.json')?.[b]?.[c - 1] ?? 0 // how many verses the chapter has, once that list is here
  return c >= 1 && c <= BOOKS[b][1] && (v === undefined || (v >= 1 && !(n && v > n))) ? { b, c, v } : null
}
