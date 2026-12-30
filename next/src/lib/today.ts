import today from '../gen/today.json'
import { BOOKS } from './bible'
import type { Plan } from './store'

const day = (t: Date) => Date.UTC(t.getFullYear(), t.getMonth(), t.getDate())
// days since December 19, 2026: the live app counts from the same day, so both show the same verse
export const dayNo = (t = new Date()) => Math.round((day(t) - Date.UTC(2026, 11, 19)) / 864e5)
const pick = <T,>(l: T[], n: number): T => l[((n % l.length) + l.length) % l.length]
export const iso = (t = new Date()) => `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`

export function verseOfDay() {
  const [n, c, v] = pick(today.votd as [string, number, number][], dayNo())
  return { b: BOOKS.findIndex(x => x[0] === n), c, v, ref: `${n} ${c}:${v}` }
}
export const wordOfDay = () => { const [id, say, means, word, text] = pick(today.wotd as string[][], dayNo()); return { id, say, means, word, text, lang: id[0] === 'H' ? 'Hebrew' : 'Greek' } }
export const personOfDay = () => { const [name, count, who, face, id] = pick(today.people as [string, number, string, string, string][], dayNo() * 37); return { name, count, who, face, id } }

export const greeting = (h = new Date().getHours()) => h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening'
export const dateLine = (t = new Date()) => `${t.toLocaleDateString('en-US', { weekday: 'long' })}, ${t.getDate()} ${t.toLocaleDateString('en-US', { month: 'long' })}`

type Ch = [number, number]
const range = (b: number): Ch[] => Array.from({ length: BOOKS[b][1] }, (_, i) => [b, i + 1])
const split = (l: Ch[], n: number) => Array.from({ length: n }, (_, i) => l.slice(Math.floor(i * l.length / n), Math.floor((i + 1) * l.length / n)))
export const PLANS = [
  { id: 'john21', name: 'John in 21 days', about: 'One chapter a day through the Gospel of John', days: split(range(42), 21) },
  { id: 'rom16', name: 'Romans in 16 days', about: 'One chapter a day through Romans', days: split(range(44), 16) },
]
export const planKey = (b: number, c: number) => `${BOOKS[b][0]}.${c}`
export function planToday(p: Plan) {
  const def = p && PLANS.find(x => x.id === p.id)
  if (!p || !def) return null
  const [y, m, d] = p.start.split('-').map(Number), i = Math.max(0, Math.min(def.days.length - 1, Math.round((day(new Date()) - Date.UTC(y, m - 1, d)) / 864e5)))
  return { def, i, today: def.days[i], done: def.days[i].every(([b, c]) => p.read[planKey(b, c)]) }
}
