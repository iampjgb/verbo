import { BOOKS } from '../lib/bible'
import { get, put, saveFailed, type Plan } from '../lib/store'
import { PLANS, defOf, iso, planKey, planToday, type Ch } from '../lib/today'
import { toast } from '../ui/toast'

// What a reading plan is made of and where it stands, by the live app's own rules
export const DAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], MONTH = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
export const three = (t: string) => t.slice(0, 3)
export const FACTS: Record<string, [pace: string, lead: string, n: string, unit: string]> = {
  john21: ['One chapter a day', 'One chapter a day through the Gospel of John.', '1', 'chapter a day'], gos30: ['Matthew to John · about 3 chapters a day', 'Matthew, Mark, Luke and John, about 3 chapters a day.', '3', 'chapters a day'],
  pp31: ['5 psalms and 1 chapter of Proverbs a day', 'About 5 psalms and one chapter of Proverbs a day.', '6', 'chapters a day'], rom16: ['One chapter a day', 'One chapter a day through Paul’s letter to the church in Rome.', '1', 'chapter a day'],
  nt90: ['About 3 chapters a day', 'The whole New Testament, about 3 chapters a day.', '3', 'chapters a day'], year: ['Genesis to Revelation · 3 to 4 chapters a day', 'The whole Bible, Genesis to Revelation, 3 to 4 chapters a day.', '3–4', 'chapters a day'],
}
export const at = (s: string, d = 0) => { const [y, m, x] = s.split('-').map(Number); return new Date(y, m - 1, x + d) }
const rests = (off?: number[]) => off?.length && off.length < 7 ? off : null
// the date of a day of the plan; days without reading are passed over
export function dateOf(p: { start: string; own?: { off: number[] } }, d: number) {
  const f = rests(p.own?.off), t = at(p.start); if (!f) return at(p.start, d)
  while (f.includes(t.getDay())) t.setDate(t.getDate() + 1)
  for (let i = 0; i < d; i++) do t.setDate(t.getDate() + 1); while (f.includes(t.getDay()))
  return t
}
// the start that makes day k of the plan today
export function startFor(off: number[] | undefined, k: number) {
  const f = rests(off), t = new Date(); t.setHours(12, 0, 0, 0); if (!f) { t.setDate(t.getDate() - k); return iso(t) }
  while (f.includes(t.getDay())) t.setDate(t.getDate() + 1)
  for (let i = 0; i < k; i++) do t.setDate(t.getDate() - 1); while (f.includes(t.getDay()))
  return iso(t)
}
export function stateOf(p: Plan) {
  const s = planToday(p); if (!s) return null
  const has = ([b, c]: Ch) => !!p.read[planKey(b, c)], done = (d: number) => s.def.days[d].every(has), total = s.def.days.flat().length, n = p.own ? s.had : Object.keys(p.read).length, open = s.def.days.findIndex((_, d) => !done(d))
  let behind = 0; for (let d = 0; d < s.i; d++) if (!done(d)) behind++
  const rest = !!rests(p.own?.off)?.includes(new Date().getDay()), whole = open < 0
  const [say, tone] = whole ? ['Plan complete', 'text-ok'] : behind ? [`${behind} ${behind === 1 ? 'day' : 'days'} behind`, 'text-warn'] : rest && s.done ? ['Rest day', 'text-muted'] : s.done ? ['Done for today', 'text-ok'] : ['On track', 'text-ok']
  return { ...s, isDone: done, behind, open, whole, rest, say, tone, pct: Math.round(100 * Math.min(n, total) / total), next: s.today.find(x => !has(x)) ?? s.today[0], first: (l: Ch[]) => l.find(x => !has(x)) ?? l[0], hasToday: !whole && !(rest && s.done) }
}
// John 3–4, Acts 1
export function label(l: Ch[]) { const o: { b: number; a: number; z: number }[] = []; for (const [b, c] of l) { const g = o[o.length - 1]; if (g?.b === b && g.z === c - 1) g.z = c; else o.push({ b, a: c, z: c }) } return o.map(g => `${BOOKS[g.b][0]} ${g.a}${g.z > g.a ? `–${g.z}` : ''}`).join(', ') }

export const plans = () => get('plans').list
export function write(list: Plan[]) { const was = plans(); put('plans', { list }); if (!saveFailed()) return true; put('plans', { list: was }); toast('Could not save the reading plan. Try again.'); return false }
export const change = (id: string, f: (p: Plan) => Plan) => write(plans().map(p => p.id === id ? f(p) : p))
export function markDay(id: string, l: Ch[], on: boolean) { return change(id, p => { const read = { ...p.read }; for (const [b, c] of l) if (on) read[planKey(b, c)] = iso(); else delete read[planKey(b, c)]; return { ...p, read } }) }
export function catchUp(id: string) { if (change(id, p => { const s = stateOf(p); return !s || s.open < 0 ? p : { ...p, start: startFor(p.own?.off, s.open) } })) toast('Plan moved: you continue from where you left off, starting today') }
export function start(id: string, remind: { on: boolean; time: string }) { if (plans().some(p => p.id === id)) return false; if (!write([...plans(), { id, start: iso(), read: {}, remind }])) return false; toast('Plan started. Today’s reading is on Home'); return true }
export function again(id: string) { const was = plans(); if (write(was.map(p => p.id === id ? { ...p, read: {}, start: startFor(p.own?.off, 0) } : p))) toast('Plan starts again today', { label: 'Undo', go: () => write(was) }) }
export function drop(id: string) { const was = plans(); if (write(was.filter(p => p.id !== id))) toast('Plan deleted', { label: 'Undo', go: () => write(was) }) }

// ---------- a plan of one's own. b: [book, first chapter, last chapter][], p: chapters a day, or 0 to finish by end
export type Draft = { id: string | null; n: string; b: [number, number, number][]; p: number; end: string | null; off: number[]; same?: string; off0?: string }
export const EMPTY: Draft = { id: null, n: '', b: [], p: 1, end: null, off: [] }
const chunk = (l: Ch[], n: number) => { const o: Ch[][] = []; for (let i = 0; i < l.length; i += n) o.push(l.slice(i, i + n)); return o }
const spread = (l: Ch[], k: number) => { const n = Math.max(1, Math.min(k, l.length)); return Array.from({ length: n }, (_, i) => l.slice(Math.floor(i * l.length / n), Math.floor((i + 1) * l.length / n))) }
const mark = (d: Draft) => JSON.stringify([d.b, d.p, d.end])
export function draftOf(p: Plan): Draft {
  const def = defOf(p)!, o = p.own as (Plan['own'] & Omit<Draft, 'id' | 'n'>) | undefined; let b: Draft['b'] = [], n = 1, end: string | null = null, off: number[] = []
  if (o) { b = o.b.map(x => [...x] as [number, number, number]); n = o.p; end = o.end; off = [...o.off] }
  else {
    for (const [i, c] of def.days.flat()) { const g = b.find(x => x[0] === i); if (g) { g[1] = Math.min(g[1], c); g[2] = Math.max(g[2], c) } else b.push([i, c, c]) }
    const L = def.days.map(d => d.length); n = L.every((x, i) => x === L[0] || (i === L.length - 1 && x < L[0])) && L[0] <= 5 && L[0] !== 4 ? L[0] : 0
  }
  if (!n) { const e = dateOf(p, def.days.length - 1), t = new Date(); end = iso(e > t ? e : t) }
  const d: Draft = { id: p.id, n: def.name, b, p: n, end, off }; return { ...d, same: mark(d), off0: off.join() }
}
// the days a draft makes. What was read already comes first, so nothing is asked twice
export function make(d: Draft): { days: Ch[][]; from: number; start: string } {
  const cur = d.id ? plans().find(p => p.id === d.id) : undefined, read = cur?.read ?? {}, has = ([b, c]: Ch) => !!read[planKey(b, c)]
  if (cur && d.same === mark(d)) { const days = defOf(cur)!.days, i = days.findIndex(x => !x.every(has)); return { days, from: i < 0 ? days.length : i, start: d.off0 === d.off.join() ? cur.start : startFor(d.off, i < 0 ? days.length - 1 : i) } }
  const all = d.b.flatMap(([b, a, z]) => Array.from({ length: z - a + 1 }, (_, i): Ch => [b, a + i])), old = all.filter(has), left = all.filter(x => !has(x)); let next: Ch[][]
  if (d.p || !d.end) next = chunk(left, d.p || 1)
  else { let n = 0; const t = new Date(), e = at(d.end); t.setHours(12, 0, 0, 0); e.setHours(13, 0, 0, 0); for (let i = 0; i < 4000 && t <= e; i++) { if (!d.off.includes(t.getDay())) n++; t.setDate(t.getDate() + 1) } next = left.length ? spread(left, n) : [] }
  const past = chunk(old, Math.max(1, d.p || (next[0]?.length ?? 1)))
  return { days: [...past, ...next], from: past.length, start: startFor(d.off, next.length ? past.length : Math.max(0, past.length - 1)) }
}
export const nameOf = (d: Draft) => { if (d.n.trim()) return d.n.trim().slice(0, 60); const l = d.b.map(g => BOOKS[g[0]][0]); return !l.length ? 'My plan' : l.length === 1 ? l[0] : l.length === 2 ? `${l[0]} and ${l[1]}` : `${l[0]} to ${l[l.length - 1]}` }
// returns the plan's id
export function keep(d: Draft): string | null {
  const m = make(d); if (!m.days.length) return null
  const was = plans(), own = { n: nameOf(d), b: d.b, p: d.p, end: d.p ? null : d.end, off: d.off, days: m.days }, fresh = 'u' + Date.now().toString(36), cur = d.id ? was.find(p => p.id === d.id) : undefined
  if (d.id && !cur) return null
  if (cur) {
    const all = new Set(m.days.flat().map(([b, c]) => planKey(b, c))), id = cur.own ? cur.id : fresh
    if (!write(was.map(p => p === cur ? { ...cur, id, own, start: m.start, read: Object.fromEntries(Object.entries(cur.read).filter(([k]) => all.has(k))) } : p))) return null
    toast('Plan changed', { label: 'Undo', go: () => write(was) }); return id
  }
  if (!write([...was, { id: fresh, own, start: m.start, read: {}, remind: { on: true, time: '07:00' } }])) return null
  toast('Plan started. Today’s reading is on Home'); return fresh
}
export { PLANS }
