// Bible trivia: the live app's tvData, tvDay, tvPick, tvStart and tvAns. Questions: data/trivia.json, each checked against its verse
import { BOOKS } from '../lib/bible'
import lists from './lists.json'
import { save, saved } from './keep'

export type Q = [subject: string, ask: string, right: string, b: string, c: string, d: string, book: number, ch: number, v: number, z: number]
export type Trivia = { src: string; q: Q[] }
// the score, in the same shape as the live app's own: n asked, r right, s {subject: [asked, right]}, miss and seen [ids], d the question of the day
export type Score = { n: number; r: number; s: Record<string, [number, number]>; miss: string[]; seen: string[]; d: { k: string; ok: boolean; a: string; id: string; o: string[] } | null }
export const SUBJECTS = lists.subjects as [string, string, string][], FACTS = lists.facts as [string, string][]
export const idOf = (q: Q) => `${q[6]}.${q[7]}.${q[8]}.${q[1].length}` // its verse and length, so new questions never move old scores
export const refOf = (q: Q) => `${BOOKS[q[6]][0]} ${q[7]}:${q[8]}${q[9] > q[8] ? `–${q[9]}` : ''}`
export function score(): Score {
  const v = (saved<Partial<Score>>('triv') ?? {}) as Partial<Score>
  return { n: +(v.n ?? 0) || 0, r: +(v.r ?? 0) || 0, s: v.s && typeof v.s === 'object' ? v.s : {}, miss: Array.isArray(v.miss) ? v.miss : [], seen: Array.isArray(v.seen) ? v.seen : [], d: v.d ?? null }
}
export const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
const dayNo = (t: Date) => Math.round((Date.UTC(t.getFullYear(), t.getMonth(), t.getDate()) - Date.UTC(2026, 11, 19)) / 864e5)
// the same question for everyone each day, in an order that spreads the subjects
export function ofDay(T: Trivia, t = new Date()): number {
  const n = T.q.length, g = (a: number, b: number): number => b ? g(b, a % b) : a
  let d = dayNo(t) % n, st = 97; if (d < 0) d += n
  while (g(st, n) > 1) st++
  return d * st % n
}
export function mix<T>(a: T[]): T[] { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] } return a }
export type What = { all: true } | { s: string } | { b: number } | { miss: true }
const fits = (q: Q, w: What) => 'all' in w || ('s' in w ? q[0] === w.s : 'b' in w ? q[6] === w.b : score().miss.includes(idOf(q)))
// ten questions, the ones not seen lately first
export function pick(T: Trivia, w: What): number[] {
  const seen = new Set(score().seen), all = mix(T.q.map((_, i) => i).filter(i => fits(T.q[i], w)))
  if ('miss' in w) return all.slice(0, 10)
  return mix([...all.filter(i => !seen.has(idOf(T.q[i]))), ...all.filter(i => seen.has(idOf(T.q[i])))].slice(0, 10))
}
export type Game = { t: string; q: number[]; o: string[][]; i: number; pick: string | null; res: boolean[]; day: string; w: What | null }
const num = (x: string) => /^[\d,]+$/.test(x), val = (x: string) => +x.replace(/,/g, '')
export const answers = (q: Q) => { const a = q.slice(2, 6) as string[]; return a.every(num) ? a.sort((x, y) => val(x) - val(y)) : mix(a) } // numbers go from small to large
export function start(T: Trivia, ids: number[], t: string, w: What | null, day = ''): Game {
  const z: Game = { t, q: ids, i: 0, pick: null, res: [], day, w, o: ids.map(i => answers(T.q[i])) }
  if (day) { // answered already today: the choice, the right answer and the verse, as they stood
    const v = score().d, q = T.q[ids[0]], a = q.slice(2, 6) as string[]
    if (v && v.k === day && v.id === idOf(q) && a.includes(v.a)) { z.pick = v.a; z.res = [v.a === q[2]]; if (Array.isArray(v.o) && v.o.length === a.length && a.every(x => v.o.includes(x))) z.o = [v.o] }
  }
  return z
}
export function answer(T: Trivia, z: Game, a: string): Game {
  if (z.pick != null) return z
  const q = T.q[z.q[z.i]], ok = a === q[2], v = score(), id = idOf(q), k = z.day || dayKey()
  if (!(z.day && v.d?.k === k)) { // the question of the day counts once
    const u = v.s[q[0]] ?? [0, 0]
    save('triv', { n: v.n + 1, r: v.r + +ok, s: { ...v.s, [q[0]]: [u[0] + 1, u[1] + +ok] }, miss: [...v.miss.filter(x => x !== id), ...(ok ? [] : [id])], seen: [...v.seen.filter(x => x !== id), id].slice(-220), d: z.day ? { k, ok, a, id, o: z.o[z.i] } : v.d } satisfies Score)
  }
  return { ...z, pick: a, res: [...z.res, ok] }
}
