import { comms } from '../library/gen.json'
import { get, put, useStore, type List, type Prefs, type Stx, type Tier } from './store'
import { toast } from '../ui/toast'

// Basic or Pro (Settings): which parts Study shows, in which order, and what the reading page shows. The same lists and the same saved shape as in the live app
export type Which = 'v' | 'c' | 'cm'
const shared: [string, string, string][] = [['notes', 'Notes', 'What you wrote'], ['people', 'People', 'Who is named here'], ['places', 'Map', 'Where it happened'], ['things', 'Things', 'Animals, plants and objects'], ['events', 'Events', 'What happened, and when'], ['topics', 'Topics', 'What it teaches, by theme']]
const trivia: [string, string, string] = ['trivia', 'Trivia', 'Short facts you may not know'], media: [string, string, string] = ['media', 'Media', 'Pictures, video and sound']
const SHORT: Record<string, string> = { otn: 'Plain notes', mhc: 'Matthew Henry', mh: 'MH Concise', jfb: 'JFB', cla: 'Clarke', cal: 'Calvin', kd: 'Keil and Delitzsch', tdv: 'Spurgeon', bar: 'Barnes', cat: 'Church fathers', sco: 'Scofield' }
export const ALL: Record<Which, [id: string, name: string, about: string, short?: string][]> = {
  v: [['words', 'Words', 'Greek and Hebrew, word by word'], ['refs', 'Cross-refs', 'Verses that say the same'], trivia, ['comm', 'Commentary', ''], ['compare', 'Compare', 'Other Bible versions of this verse'], ...shared, media, ['lib', 'Library', 'Your books that cite it']],
  c: [['outline', 'Outline', 'The parts of the chapter'], trivia, ['parallels', 'Parallels', 'The same story elsewhere'], ...shared, ['background', 'Background', 'Customs and history'], media],
  cm: (comms as { id: string; name: string; sub: string }[]).map(c => [c.id, c.name, c.sub, SHORT[c.id] ?? c.name]),
}
const BASIC: Record<Which, string[]> = { v: ['comm', 'refs', 'words', 'compare', 'notes', 'trivia'], c: ['outline', 'parallels', 'notes', 'trivia'], cm: ['otn', 'mh'] }
function first(t: Stx['t'], k: Which): List {
  const all = ALL[k].map(x => x[0]); if (t === 'pro') return { o: all, off: {} }
  const on = BASIC[k], off: Record<string, 1> = {}; for (const x of all) if (!on.includes(x)) off[x] = 1
  return { o: [...on, ...all.filter(x => !on.includes(x))], off }
}
export function listOf(k: Which, s = get('stx')): List {
  const p = first(s.t, k), u = s[s.t][k]; if (!u || !Array.isArray(u.o)) return p
  const o = u.o.filter((x, i, a) => p.o.includes(x) && a.indexOf(x) === i), off: Record<string, 1> = {}
  p.o.forEach((x, i) => { if (!o.includes(x)) { const a = i ? o.indexOf(p.o[i - 1]) : -1; o.splice(a < 0 ? (i ? o.length : 0) : a + 1, 0, x) } }) // a part that is new since then goes behind the one it follows
  for (const x of o) if (u.off?.[x] || (!u.o.includes(x) && p.off[x])) off[x] = 1
  return o.some(x => !off[x]) ? { o, off } : p
}
export const shown = (k: Which, s = get('stx')) => { const g = listOf(k, s); return g.o.filter(x => !g.off[x]) }
export const useStudyList = () => { const s = useStore('stx'); return { v: shown('v', s), c: shown('c', s), cm: shown('cm', s) } }

const save = (x: Partial<Tier>, drop: Which[] = []) => { const s = get('stx'), mine = { ...s[s.t], ...x }; for (const k of drop) delete mine[k]; put('stx', { ...s, [s.t]: mine }) }
export function putList(k: Which, g: List) { const p = first(get('stx').t, k), on = (l: List) => l.o.filter(x => !l.off[x]).join(); if (on(p) === on(g)) save({}, [k]); else save({ [k]: g }) }
export function toggle(k: Which, id: string) {
  const g = listOf(k), off = { ...g.off }
  if (off[id]) delete off[id]
  else { if (g.o.filter(x => !off[x]).length < 2) return toast(k === 'cm' ? 'Keep at least one commentary, or switch off the Commentary tab' : 'Keep at least one tab'); off[id] = 1 }
  putList(k, { o: g.o, off })
}
export function moveTo(k: Which, i: number, to: number) { const g = listOf(k), o = [...g.o], [x] = o.splice(i, 1); o.splice(to, 0, x); putList(k, { o, off: g.off }) }

const RD = { nmLk: 'names', xrMarks: 'letters', pics: 'pics', parLk: 'par' } as const
const reading = (p: Prefs) => ({ nmLk: p.names, xrMarks: p.letters, pics: p.pics, parLk: p.par })
const setReading = (r: ReturnType<typeof reading>) => { const p: Prefs = { ...get('prefs') }; for (const k of Object.keys(RD) as (keyof typeof RD)[]) p[RD[k]] = r[k]; put('prefs', p) }
const every = (all: boolean) => ({ nmLk: all, xrMarks: all, pics: all, parLk: all })
export function setTier(t: Stx['t']) {
  const s = get('stx'); if (s.t === t) return
  put('stx', { ...s, t, [s.t]: { ...s[s.t], rd: reading(get('prefs')) } }); setReading({ ...every(t === 'pro'), ...s[t].rd })
}
export const isMine = (s: Stx, p: Prefs) => { const u = s[s.t], r = reading(p), all = s.t === 'pro'; return !!(u.v || u.c || u.cm) || Object.values(r).some(x => x !== all) }
export function resetTier() { const s = get('stx'), all = s.t === 'pro'; put('stx', { ...s, [s.t]: {} }); setReading(every(all)); toast((all ? 'Pro' : 'Basic') + ' is reset') }
