import { useMemo } from 'react'
import { BOOKS } from '../lib/bible'
import { V3 } from '../lib/data'
import { ART_FILES, artOf, file, useEnts, useFile, type Ents } from '../study/data'
import G from '../study/gen.json'

// ---------- things: data/things.json, made from the handbooks of the United Bible Societies
export type Pic = [file: string, words: string, by: string]
export type Thing = {
  key: string; t: string; k: 'o' | 'a' | 'p'; c: string; l: string; n: number; r: string; q: string[]; g?: number; e?: 1
  d?: string[]; u?: string[]; m?: string[]; s?: string[]
  w: [word: string, sound: string, lang: 'H' | 'A' | 'G', verses: number, strong: string][]; p: Pic[]
}
export const FILE = 'things.json'
type Raw = { l: Thing[] }
// the handbooks write "Psalm 92:12"; Verbo says Psalms in every reference
export const plain = (t: string) => t.replace(/\bPsalm(?= \d)/g, 'Psalms')
export const useThings = () => useFile<Raw>(FILE)?.l
export const D = V3 + 'data/'
export const picture = (p: Pic) => `${D}things/${p[0]}.webp`
const some = (n: number, a = 'verse') => `${n.toLocaleString('en-US')} ${a}${n === 1 ? '' : 's'}`
export const line = (x: Thing) => `${x.c} · ${some(x.n)}`

// every verse of a thing: "12:29.7;14:2.69,8.27" is book 12, chapter 29, verse 7 …
const seen = new WeakMap<Thing, number[][]>()
export function refsOf(x: Thing): number[][] {
  let l = seen.get(x)
  if (!l) seen.set(x, l = x.r.split(';').flatMap(b => { const [k, v] = b.split(':'); return v.split(',').map(y => { const [c, n] = y.split('.'); return [+k, +c, +n] }) }))
  return l
}
// the things a verse or a chapter names, those with the most verses first: for the Things tab of Study
export function thingsHere(T: Thing[], b: number, c: number, v = 0): [Thing, number][] {
  return T.map((x): [Thing, number] => [x, refsOf(x).filter(r => r[0] === b && r[1] === c && (!v || r[2] === v)).length]).filter(x => x[1]).sort((x, y) => y[1] - x[1])
}
export type Kind = 'all' | Thing['k']
export const KINDS = ['Worship', 'Household', 'Clothing', 'Food and drink', 'Music', 'Work and tools', 'War', 'Buildings', 'Travel', 'Personal', 'Weights and money']
export function find(T: Thing[], q: string, k: Kind, c: string): Thing[] {
  const w = q ? new RegExp('(^|[^a-z])' + q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i') : null, l = T.filter(x => (k === 'all' || x.k === k) && (!c || x.c === c) && (!w || w.test(x.t) || w.test(x.l)))
  return w ? l.sort((a, b) => +!w.test(a.t) - +!w.test(b.t)) : l // found in the name first
}
const BOOK = { o: 'Human-made Things in the Bible, Ray Pritz', a: 'Animals in the Bible, Edward R. Hope', p: 'Plants and Trees in the Bible, Robert Koops' }
export const credit = (x: Thing) => x.e ? `Description: Easton’s Bible Dictionary (1897, public domain). Verses and words: ${BOOK[x.k]}, © United Bible Societies, CC BY-SA 4.0.` : `${BOOK[x.k]}, © United Bible Societies, CC BY-SA 4.0, shortened. Summary and key verses: ACAI, © Mission Mutual, CC BY-SA 4.0.`

// ---------- Media: every picture Verbo has, with its credit (mdAll in app.js)
export type Cat = 'p' | 'e' | 'l' | 't'
export type Item = { i: number; c: Cat; t: string; d: string; src: string; th: string; by: string; lic: string; pg: string; ai: boolean; id: string; r: [b: number, c: number, v: number] | null; thing: string }
type PicRow = [by: string, lic: string, page: string, w: number, h: number, kind?: string, words?: string, y?: number]
type Scenes = { e: Record<string, string>; s: Record<string, PicRow>; v: Record<string, Record<string, [Record<string, string>, [number, number, string][]]>> }
type Places = { p: Record<string, [string, number?]>; i: Record<string, PicRow> }
export const FILES = [...ART_FILES, FILE]
const PEOPLE = ART_FILES.filter(f => f.startsWith('people/')), SCENES = 'scene/scenes5.json', PLACES = 'place/pics1.json'
const cut = (d: string) => { d = d.replace(/…$/, ''); return d.length <= 70 ? d : d.slice(0, 70).replace(/[\s,;]+\S*$/, '') + '…' }

export function join(E: Ents, J: Scenes, PL: Places, T: Thing[]): Item[] {
  const none = { d: '', ai: false, id: '', r: null, thing: '' }, bi = new Map(BOOKS.map((x, i) => [x[0], i]))
  const ids = new Set([...G.PPL_PICS.map(String), ...PEOPLE.flatMap(f => Object.keys(file<object>(f) ?? {}).filter(k => /^\d+$/.test(k)))]) // in the live app's order, for people named equally often
  const people = [...ids].flatMap(n => { const f = E.get('fp' + n), a = f && artOf(f); return a ? [{ ...none, c: 'p' as const, t: f.name, src: a.big.src, th: a.face || a.big.src, by: a.big.by, lic: a.big.lic, pg: a.big.page, ai: a.big.ai, id: f.id, w: f.count }] : [] }).sort((a, b) => b.w - a.w).map(({ w: _, ...x }) => x)
  // a scene is named after its event, else after its own words, else after its verse; in Bible order
  const at = new Map<string, [number, number, number]>(), ev = new Map<string, string>(), first = (k: string, r: [number, number, number]) => { if (!at.has(k)) at.set(k, r) }
  for (const [b, cs] of Object.entries(J.v)) for (const [c, x] of Object.entries(cs)) { for (const q of x[1] ?? []) first(q[2], [bi.get(b)!, +c, q[0]]); for (const [v, k] of Object.entries(x[0] ?? {})) first(k, [bi.get(b)!, +c, +v]) }
  for (const [n, k] of Object.entries(J.e)) if (!ev.has(k)) ev.set(k, n)
  const ord = (r: number[] | null) => r ? r[0] * 1e6 + r[1] * 1e3 + r[2] : 9e9
  const scenes = Object.entries(J.s).map(([k, x]) => { const f = ev.has(k) ? E.get('fe' + ev.get(k)) : undefined, r = at.get(k) ?? null, d = x[6] ?? ''; return { ...none, c: 'e' as const, t: f ? f.name : d ? cut(d) : r ? `Picture for ${BOOKS[r[0]][0]} ${r[1]}:${r[2]}` : 'Bible scene', d, src: `${D}scene/${k}.webp`, th: `${D}scene/t/${k}.webp`, by: x[0], lic: x[1], pg: x[2], ai: x[5] === 'ai', id: f?.id ?? '', r } }).sort((a, b) => ord(a.r) - ord(b.r))
  // one photo can show several places: it's shown once, for the best known one
  const shown = new Set<string>(), named = (n: string) => E.get('fl' + n)
  const places = Object.keys(PL.p).sort((a, b) => (named(b)?.count ?? 0) - (named(a)?.count ?? 0)).flatMap(n => { const [k, near] = PL.p[n], f = named(n), x = PL.i[k]; if (!f || !x || shown.has(k)) return []; shown.add(k); return [{ ...none, c: 'l' as const, t: f.name, d: `${x[5]}${near ? ', a likely site' : ''}`, src: `${D}place/${k}.webp`, th: `${D}place/t/${k}.webp`, by: x[0], lic: x[1], pg: x[2], id: f.id }] })
  const things = T.flatMap(x => x.p.map(p => ({ ...none, c: 't' as const, t: x.t, d: p[1] && p[1] !== x.t ? p[1] : x.l || '', src: picture(p), th: picture(p), by: p[2], lic: '', pg: '', thing: x.key })))
  const groups: Omit<Item, 'i'>[][] = [scenes, people, places, things], out: Item[] = []
  for (let i = 0; i < Math.max(...groups.map(g => g.length)); i++) for (const g of groups) if (g[i]) out.push({ ...g[i], i: out.length })
  return out
}
let made: { E: Ents; l: Item[] } | null = null
export function useAll(): { all: Item[] | null; bad: boolean } {
  const { E, bad } = useEnts(), got = FILES.map(f => useFile<unknown>(f)), J = got[FILES.indexOf(SCENES)] as Scenes | undefined, PL = got[FILES.indexOf(PLACES)] as Places | undefined, T = got[FILES.length - 1] as Raw | undefined, ok = got.every(Boolean)
  const all = useMemo(() => { if (!E || !J || !PL || !T || !ok) return null; if (made?.E !== E) made = { E, l: join(E, J, PL, T.l) }; return made.l }, [E, J, PL, T, ok])
  return { all, bad }
}
export const show = (all: Item[], c: Cat | 'all', q: string) => all.filter(x => (c === 'all' || x.c === c) && (!q || `${x.t} ${x.d} ${x.r ? `${BOOKS[x.r[0]][0]} ${x.r[1]}` : ''}`.toLowerCase().includes(q)))
export const said = (x: Item) => x.d && x.d.replace(/…$/, '') !== x.t.replace(/…$/, '') ? x.d : ''
export const by = (x: Item) => `Picture: ${x.by}${x.lic ? ` · ${x.lic}` : ''} · resized.${x.ai ? ' Made with AI and checked by people. An idea of the scene, not a likeness.' : ''}`
export const where = (x: Item) => x.r ? `${BOOKS[x.r[0]][0]} ${x.r[1]}:${x.r[2]}` : ''
