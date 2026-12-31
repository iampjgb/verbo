import { useMemo } from 'react'
import { useFile } from './data'

// The Dictionary of Bible Themes (data/dbt). ix1.gz: g the nine big themes, u groups [big theme, name, words], p topics [name, words, group, number of the same Nave's topic or -1, file, names of its parts, a number that says how big it is, how many parts]
export type P = [string, string, number, number, number, string[], number, number?]
export type Ix = { g: string[]; u: [number, string, string][]; p: P[] }
// a topic: d its meaning, s its parts [name, words, rows [heading, what it says, verses, notes on them]]
export type Rows = [string, string, number[][], (string | 0)[]?][]
export type Theme = { d: string; s: [string, string, Rows][] }
// the verses of a book: r rows [topic, part, row, what it says, …], v "chapter:verse" to rows
type V = { r: [number, number, number, string, string][]; v: Record<string, number[]> }
export const IX = 'dbt/ix1.gz'
export const useThemes = () => useFile<Ix>(IX)
export const fileOf = (I: Ix | undefined, i: number) => I?.p[i] ? `dbt/p${I.p[i][4]}-1.gz` : null
export const bigOf = (I: Ix, i: number) => I.u[I.p[i][2]][0]
let same: { of: Ix; m: Map<number, number> } | null = null
export function themeOf(I: Ix | undefined, nave: number): number { // the topic with the name of a Nave's topic
  if (!I) return -1
  if (same?.of !== I) { same = { of: I, m: new Map() }; I.p.forEach((p, i) => { if (p[3] >= 0) same!.m.set(p[3], i) }) }
  return same.m.get(nave) ?? -1
}
export type Hit = { i: number; x: V['r'][number]; n: number; o: number }
export type Here = { G: { h: string; i: number; l: Hit[] }[]; n: number; pages: Set<number> }
// the topics of a verse, or of a chapter when v is 0, under the nine big themes and the most telling first (thmSt)
export function themesOf(I: Ix, V: V, c: number, v: number): Here {
  const pg = new Map<string, Hit>(), pages = new Set<number>()
  const add = (r: number, n: number) => { const x = V.r[r], k = v ? `${x[0]}.${x[1]}` : String(x[0]), p = pg.get(k); pages.add(x[0]); if (p) p.n++; else pg.set(k, { i: x[0], x, n: 1, o: n + (I.p[x[0]][6] < 120 || /^(Numbers|Reality)$/.test(I.p[x[0]][0]) ? 9 : 0) }) }
  if (v) (V.v[`${c}:${v}`] ?? []).forEach(add)
  else for (const k of Object.keys(V.v)) if (k.startsWith(c + ':')) { const seen = new Set<number>(); for (const r of V.v[k]) { const q = V.r[r][0]; if (!seen.has(q)) { seen.add(q); add(r, 0) } } }
  // whole numbers as keys come in their order, other keys as they were put in: the live app's own object does the same
  const keys = v ? [...pg.keys()] : [...pg.keys()].sort((a, b) => +a - +b), G = I.g.map((h, i) => ({ h, i, l: [] as Hit[] }))
  for (const k of keys) { const p = pg.get(k)!; G[bigOf(I, p.i)].l.push(p) }
  for (const g of G) g.l.sort(v ? (a, z) => a.o - z.o : (a, z) => z.n - a.n || (I.p[a.i][0] < I.p[z.i][0] ? -1 : 1))
  return { G: G.filter(g => g.l.length), n: pg.size, pages }
}
export function useHere(b: number, c: number, v: number): { I?: Ix; T: Here | null; file: string } {
  const I = useThemes(), file = `dbt/v/${b}-1.gz`, V = useFile<V>(file), T = useMemo(() => I && V ? themesOf(I, V, c, v) : null, [I, V, c, v])
  return { I, T, file }
}
// what a row of Study says: the part of the topic, and why the verse is there
export function says(I: Ix, h: Hit, v: number): { t: string; s: string } {
  const P = I.p[h.i], lab = h.x[3], n = P[7] || P[5].length, sec = P[5].length ? P[5][h.x[1] - (P[5].length < n ? 1 : 0)] ?? '' : '', t = v && sec ? sec : P[0]
  return { t, s: v ? lab !== t && lab !== 'Key verses' ? lab : P[1] : `${h.n} ${h.n === 1 ? 'verse' : 'verses'} in this chapter` }
}
