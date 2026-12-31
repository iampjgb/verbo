import { dayNo } from '../lib/today'

// The question of the day of data/trivia.json: the same one as in the live app (tvDay), in an order that spreads the subjects
export type Trivia = { q: [subject: string, ask: string, ...rest: unknown[]][] }
export function ofDay(T: Trivia): string {
  const n = T.q.length, g = (a: number, b: number): number => b ? g(b, a % b) : a
  let d = dayNo() % n, st = 97; if (d < 0) d += n
  while (g(st, n) > 1) st++
  return T.q[d * st % n][1]
}
