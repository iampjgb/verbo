import type { At } from '../lib/nav'
import type { Place } from '../lib/store'
import type { Seg } from './text'

export type Scope = 'all' | 'tl' | 'bible' | 'people' | 'places' | 'events' | 'maps' | 'things' | 'topics' | 'ow' | 'triv' | 'heads' | 'words' | 'comm' | 'books' | 'tools' | 'ref' | 'notes' | 'hls' | 'marks' | 'media'
export type Open = { at?: At; go?: Place; note?: string; mb?: string; path?: string; act?: string; thing?: string; lib?: string; res?: string; hit?: [words: string, n: number]; kp?: [string, unknown][] } // mb: a place in the Margin Bible, margin/<key>@<page>,<y>. path: a page to open; act: a menu or tool (tools.ts); thing: a thing's page; lib: a title of the catalog; res: what the split view shows under the passage
export type Row = Open & { id: string; name: string; tag: string; sub: string; ic: string; say?: string; hw?: string; seg?: Seg[]; g?: number; cat?: true; gl?: string; he?: true; top?: true } // seg: the words around what was found, with it marked. g: the picture of a thing. cat: a title of the catalog, shown under Your books // say: the words found, under the row. hw: the words of a piece of handwriting found in a note
export type Verse = { b: number; c: number; v: number; ref: string; seg: Seg[]; en?: string; enRef?: string }
export type Group = { k: Scope; name: string; n: number; plus?: boolean; rows: Row[]; note?: string; lead?: true } // lead: Reference, at the top
export type Best = Open & { id: string; kind: 'ent' | 'word' | 'ref'; name: string; sub: string; ic: string; facts: [string, string][]; openL?: string; o2?: string; go2?: Open } // ref: a feast, month, letter, coin or measure (ref.ts)
export type Aka = { from: string; to: string; text: string; at?: At }
export type Sug = { t: 'head'; k: Scope; name: string; n: string } | { t: 'chips'; label: string; list: [string, number][] } | (Open & { t: 'row'; seg: Seg[]; sub: string; ic: string; scope?: Scope; verse?: true })
export type Answer = {
  n: number; q: string; ql: string; exact: boolean; fixed: string; total: number; plus: boolean
  vBy: Record<string, number>; sv: string; books: [number, number][]; shown: number; range: string; verses: Verse[]; phrase: boolean; vNote: string; bridge: [string, number][]; orig: boolean; terms: string[]; walk: [b: number, c: number, v: number][] // walk: the first 200 verses, for the arrows of the drawer
  groups: Group[]; top: Row[]; begins: boolean; best: Best | null; aka: Aka | null; sug: Sug[]; miss: string[]
  load: boolean; bibleLoad: boolean; pct: number; names: string; off: boolean
}
// what the page asks. sv: the Bible picked for the results; range: all, a part of the Bible (law), or one book (b42)
export type Ask = { n: number; q: string; ver: string; sv: string | null; range: string; sort: 'best' | 'order'; scope: Scope; sug: boolean }
export type MyMedia = { id: string; name: string; sub: string; note: string; low: string }
export type MyBook = { id: string; title: string; at: number }
export type MyNote = { id: string; title: string; ref: string; text: string; html: string; dev: boolean; mb?: string } // mb: a chapter of the Margin Bible, its typed words in text
export type Said = { t: 'init'; v3: string } | { t: 'mine'; notes: MyNote[]; hl: Record<string, string>; bm: string[]; tags: Record<string, string[]>; names: Record<string, string>; list: string[]; media: MyMedia[]; books: MyBook[] } | { t: 'ask'; ask: Ask } | { t: 'from'; b: number; c: number; ver: string } | { t: 'retry' }
