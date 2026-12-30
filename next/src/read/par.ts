import { BOOKS } from '../lib/bible'
import { toast } from '../ui/toast'
import { openBelow } from './below'

// Parallel accounts for the lower pane of the split view
export type Span = [number, number, number, number] // chapter and verse of the start and of the end
export type Account = { b: number; s: Span[] }
type Event = { n: string; s: Record<string, Span>; r?: Record<string, Span[]> }
type Old = { n: string; a: [string, Span[]][] }

export const parFile = (res: string) => /^par:o\d/.test(res) ? 'ot-parallels.json' : /^par:\d/.test(res) ? 'harmony.json' : null
export const spanName = (b: number, [c, v, c2, v2]: Span) => `${BOOKS[b][0]} ${c}:${v}${c2 !== c ? `–${c2}:${v2}` : v2 > v ? `–${v2}` : ''}`
// what 'par:…' points to, or null while the list of events loads
export function accounts(res: string, file: unknown): { name: string; list: Account[] } | null {
  const id = res.slice(4), at = (n: string) => BOOKS.findIndex(x => x[0] === n), one = id.split('|')
  if (one.length === 5) { const b = at(one[0]); return { name: '', list: b < 0 ? [] : [{ b, s: [one.slice(1).map(Number) as Span] }] } }
  if (!file) return null
  const m = /^(o?)(\d+)(?:@(\d+)\.(\d+))?$/.exec(id)
  if (!m) return { name: '', list: [] }
  let name = '', all: Account[] = []
  if (m[1]) { const e = (file as Old[])[+m[2]]; if (e) { name = e.n; all = e.a.map(a => ({ b: at(a[0]), s: a[1] })) } }
  else { const e = (file as Event[])[+m[2]]; if (e) { name = e.n; all = Object.keys(e.s).map(g => ({ b: at(g), s: e.r?.[g] ?? [e.s[g]] })) } }
  const b = +(m[3] ?? -1), c = +(m[4] ?? 0), here = (a: Account) => a.b === b && a.s.some(s => s[0] <= c && s[2] >= c)
  const rest = all.some(here) ? all.filter(a => !here(a)) : all.filter(a => a.b !== b)
  return { name, list: rest.length ? rest : all }
}
// one passage in the lower pane, and a word at the bottom that says so
export function parOpen(b: number, s: Span) { openBelow(`par:${[BOOKS[b][0], ...s].join('|')}`); toast(`Showing ${BOOKS[b][0]} ${s[0]}:${s[1]} below`) }
