import today from '../gen/today.json'
import { BOOKS } from './bible'
import type { Plan } from './store'

const day = (t: Date) => Date.UTC(t.getFullYear(), t.getMonth(), t.getDate())
// days since December 19, 2026: the live app counts from the same day, so both show the same verse
export const dayNo = (t = new Date()) => Math.round((day(t) - Date.UTC(2026, 11, 19)) / 864e5)
const pick = <T,>(l: T[], n: number): T => l[((n % l.length) + l.length) % l.length]
export const iso = (t = new Date()) => `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`

// the verse of the day, or of n days ago
export function votdAt(n: number) {
  const [k, c, v] = pick(today.votd as [string, number, number][], dayNo() - n)
  return { b: BOOKS.findIndex(x => x[0] === k), c, v, ref: `${k} ${c}:${v}` }
}
export const verseOfDay = () => votdAt(0)
export const wordOfDay = () => { const [id, say, means, word, text] = pick(today.wotd as string[][], dayNo()); return { id, say, means, word, text, lang: id[0] === 'H' ? 'Hebrew' : 'Greek' } }
export const personOfDay = () => { const [name, count, who, face, id] = pick(today.people as [string, number, string, string, string][], dayNo() * 37); return { name, count, who, face, id } }

export const greeting = (h = new Date().getHours()) => h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening'
export const dateLine = (t = new Date()) => `${t.toLocaleDateString('en-US', { weekday: 'long' })}, ${t.getDate()} ${t.toLocaleDateString('en-US', { month: 'long' })}`

// Reading plans: the six of the live app, and plans a person made (src/menu makes and changes them)
export type Ch = [number, number]
const range = (a: number, z = a): Ch[] => BOOKS.slice(a, z + 1).flatMap((x, i) => Array.from({ length: x[1] }, (_, c): Ch => [a + i, c + 1]))
const split = (l: Ch[], n: number) => Array.from({ length: n }, (_, i) => l.slice(Math.floor(i * l.length / n), Math.floor((i + 1) * l.length / n)))
const psalms = split(range(18), 31).map((d, i): Ch[] => [...d, [19, i + 1]])
export const PLANS: { id: string; name: string; days: Ch[][] }[] = [
  { id: 'john21', name: 'John in 21 days', days: split(range(42), 21) }, { id: 'gos30', name: 'The Gospels in 30 days', days: split(range(39, 42), 30) }, { id: 'pp31', name: 'Psalms and Proverbs in a month', days: psalms },
  { id: 'rom16', name: 'Romans in 16 days', days: split(range(44), 16) }, { id: 'nt90', name: 'New Testament in 90 days', days: split(range(39, 65), 90) }, { id: 'year', name: 'The Bible in a year', days: split(range(0, 65), 365) },
]
export const planKey = (b: number, c: number) => `${BOOKS[b][0]}.${c}`
export const defOf = (p: Plan | undefined) => p && (p.own ? { id: p.id, name: p.own.n, days: p.own.days as Ch[][] } : PLANS.find(x => x.id === p.id))
export function planToday(p: Plan | undefined) {
  const def = defOf(p)
  if (!p || !def) return null
  const [y, m, d] = p.start.split('-').map(Number), n = Math.round((day(new Date()) - Date.UTC(y, m - 1, d)) / 864e5), off = p.own?.off ?? []; let k = n
  if (off.length && off.length < 7) { k = -1; for (let i = 0; i <= n; i++) if (!off.includes(new Date(y, m - 1, d + i).getDay())) k++ } // days without reading don't count
  const i = Math.max(0, Math.min(def.days.length - 1, k)), read = (l: Ch[]) => l.every(([b, c]) => p.read[planKey(b, c)])
  return { plan: p, def, i, today: def.days[i], done: read(def.days[i]), whole: def.days.every(read), had: def.days.flat().filter(([b, c]) => p.read[planKey(b, c)]).length }
}
// the plan Home shows: the first one that still has something to read
export const planNow = (l: Plan[]) => { const a = l.map(p => planToday(p)).filter(x => x !== null); return a.find(x => !x.whole && !x.done) ?? a.find(x => !x.whole) ?? a[0] ?? null }
