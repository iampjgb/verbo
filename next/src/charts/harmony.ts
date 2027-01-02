// Parallel stories: the list of the four Gospels, the list of the Old Testament, and one event with its accounts (the live app's harmony block, hvModel and hvRef)
import { BOOKS } from '../lib/bible'
import { readRefs } from '../search/refs'
import lists from './lists.json'

export type Range = [c: number, v: number, c2: number, v2: number]
export type Event = { n: string; y: number | null; g: Record<string, string>; s: Record<string, Range>; r?: Record<string, Range[]>; t: string; p?: string[]; ph: string }
export type Moments = Record<string, [checked: 0 | 1, [string, Record<string, Range[] | string>][]]>
export type Old = { n: string; g: string; a: [string, Range[]][]; m: [string, (Range[] | 0)[]][] }
export const GOS = ['Matthew', 'Mark', 'Luke', 'John'] as const
export const bookAt = (n: string) => BOOKS.findIndex(b => b[0] === n)
const SHORT = lists.short as Record<string, string>
export const short = (b: string) => SHORT[b] || b

export const within = (rs: unknown, c: number, v: number) => Array.isArray(rs) && (rs as Range[]).some(q => (c > q[0] || (c === q[0] && v >= q[1])) && (c < q[2] || (c === q[2] && v <= q[3])))
export const refOf = (rs: Range[]) => rs.map(q => `${q[0]}:${q[1]}${q[2] !== q[0] ? `–${q[2]}:${q[3]}` : q[3] !== q[1] ? `–${q[3]}` : ''}`).join(', ')
const plural = (n: number, one: string, more: string) => `${n} ${n === 1 ? one : more}`

export type Filter = 'tl' | 'two' | 'four' | 'miracle' | 'parable' | 'teaching' | 'encounter' | 'journey'
const FILTERS: [Filter, string][] = [['tl', 'All'], ['two', 'Shared'], ['four', 'In all four'], ['miracle', 'Miracles'], ['parable', 'Parables'], ['teaching', 'Teachings'], ['encounter', 'Encounters'], ['journey', 'Journeys']]
const PH = [['birth', 'Birth and childhood'], ['early', 'Early ministry'], ['galilee', 'Ministry in Galilee'], ['judea', 'Journey to Jerusalem'], ['week', 'The last week'], ['after', 'After the resurrection']]
const AB: Record<string, string> = { Matthew: 'Matt', Mark: 'Mark', Luke: 'Luke', John: 'John' }, TN: Record<string, string> = { miracle: 'Miracle', parable: 'Parable', teaching: 'Teaching', encounter: 'Encounter', journey: 'Journey' }
const first = (q: string, counts?: number[][]) => { const r = q ? readRefs(q, counts).refs[0] : undefined; return r && { book: BOOKS[r.b][0], ch: r.c, v: r.v } }
const inF = (e: Event, g: Filter) => g === 'tl' || (g === 'four' ? Object.keys(e.g).length === 4 : g === 'two' ? Object.keys(e.g).length > 1 : e.t === g)

export type Cell = { t: string; label: string; b: string; c: number; v: number } | null
export function gospels(H: Event[], f: Filter, typed: string, counts?: number[][]) {
  const q = typed.trim().toLowerCase(), ref = first(q, counts), all = H.map((e, i) => ({ e, i }))
  const hit = (e: Event) => {
    if (!q) return true
    if (ref) return !!e.r?.[ref.book]?.some(r => ref.ch >= r[0] && ref.ch <= r[2] && (!ref.v || ((ref.ch > r[0] || ref.v >= r[1]) && (ref.ch < r[2] || ref.v <= r[3]))))
    const hay = `${e.n} ${(e.p ?? []).join(' ')} ${TN[e.t] || ''} ${Object.keys(e.g).map(b => `${b} ${AB[b]} ${e.g[b]}`).join(' ')}`.toLowerCase()
    return q.split(/\s+/).every(w => hay.includes(w))
  }
  const list = all.filter(x => inF(x.e, f) && hit(x.e))
  return {
    chips: FILTERS.map(([k, t]) => [k, `${t} · ${all.filter(x => inF(x.e, k)).length}`] as [Filter, string]),
    count: q ? `${plural(list.length, 'event matches', 'events match')} “${typed.trim()}”` : '', none: !list.length,
    secs: PH.map(([k, h]) => {
      const rows = list.filter(x => x.e.ph === k), ys = rows.map(x => x.e.y).filter(y => y != null), a = Math.min(...ys), b = Math.max(...ys)
      const years = !ys.length ? '' : `${a === b ? a <= 0 ? `${1 - a} BC` : `AD ${a}` : `${a <= 0 ? `${1 - a} BC` : `AD ${a}`}–${b <= 0 ? `${1 - b} BC` : (a <= 0 ? 'AD ' : '') + b}`} · `
      return { h, sub: years + plural(rows.length, 'event', 'events'), rows: rows.map(({ e, i }) => ({ id: String(i), name: e.n, cells: GOS.map((g): Cell => { const r = e.g[g] ? e.r?.[g]?.[0] ?? e.s[g] : null; return r && { t: `${r[0]}:${r[1]}`, label: `Read ${g} ${e.g[g]}`, b: g, c: r[0], v: r[1] } }) })) }
    }).filter(s => s.rows.length),
  }
}
export function oldStories(T: Old[], typed: string, counts?: number[][]) {
  const q = typed.trim().toLowerCase(), rf = first(q, counts)
  const hit = (e: Old) => !q || (rf ? e.a.some(a => a[0] === rf.book && (rf.v ? within(a[1], rf.ch, rf.v) : a[1].some(z => z[0] <= rf.ch && z[2] >= rf.ch))) : q.split(/\s+/).every(w => `${e.n} ${e.g} ${e.a.map(a => a[0]).join(' ')}`.toLowerCase().includes(w)))
  const L = T.map((e, i) => ({ e, i })).filter(x => hit(x.e)), G = [...new Set(L.map(x => x.e.g))]
  return {
    count: q ? plural(L.length, 'story matches', 'stories match') : '', none: !L.length,
    secs: G.map(g => { const rows = L.filter(x => x.e.g === g); return { h: g, sub: plural(rows.length, 'story', 'stories'), rows: rows.map(({ e, i }) => ({ id: 'o' + i, name: e.n, cells: e.a.map(a => ({ s: short(a[0]), t: `${a[1][0][0]}:${a[1][0][1]}`, label: `Read ${a[0]} ${refOf(a[1])}`, b: a[0], c: a[1][0][0], v: a[1][0][1] })) })) } }),
  }
}

// an event with its accounts and its moments, one entry for each account: verses, a note, or 0 for nothing. Numbers are Gospel events, o and a number one of the Old Testament
export type Model = { id: string; n: string; checked: boolean; full: boolean; ms: [string, (Range[] | string | 0)[]][]; acc: { b: string; l: string; r: Range[]; g: string }[] }
export function model(id: string, H?: Event[], M?: Moments, T?: Old[]): Model | null {
  if (id[0] === 'o') {
    const e = T?.[+id.slice(1)]; if (!e) return null
    return { id, n: e.n, checked: false, full: true, ms: e.m, acc: e.a.map(a => ({ b: a[0], l: a[0] + (e.a.filter(x => x[0] === a[0]).length > 1 || a[0] === 'Psalms' ? ' ' + a[1][0][0] : ''), r: a[1], g: refOf(a[1]) })) }
  }
  const e = H?.[+id]; if (!e) return null
  const gs = GOS.filter(g => e.s[g]), K = { Matthew: 'Ma', Mark: 'Mk', Luke: 'Lu', John: 'Jo' }, X = M?.[id]
  return { id, n: e.n, checked: !!X?.[0], full: !!M, ms: X ? X[1].map(x => [x[0], gs.map(g => x[1][K[g]] || 0)]) : [], acc: gs.map(g => ({ b: g, l: g, r: e.r?.[g] ?? [e.s[g]], g: e.g[g] })) }
}
// the moment that holds a verse, or the last one that begins before it
export function momentAt(X: Model, b: string, c: number, v: number): number {
  const ks = X.acc.map((_, i) => i).filter(i => X.acc[i].b === b), k = ks.find(i => within(X.acc[i].r, c, v)); if (k === undefined) return 0
  let m = X.ms.findIndex(x => within(x[1][k], c, v))
  if (m < 0) { m = 0; X.ms.forEach((x, i) => { const q = x[1][k]; if (Array.isArray(q) && (q[0][0] < c || (q[0][0] === c && q[0][1] <= v))) m = i }) }
  return m
}
