import { get, put, type Recent } from '../lib/store'
import type { Open } from './types'

const save = (list: Recent[]) => put('search', { list })
// kept when a search is sent or a result opens. A longer search takes the place of its own beginning (Jesu, then Jesus)
export function keep(q: string, t?: string, o?: Open) {
  q = q.trim(); if (!q) return
  const { list } = get('search'), low = q.toLowerCase(), had = list.find(x => x.q === q), r: Recent = { ...had, q, ...(o ? { t, o } : {}) }
  if (had?.pin) return save(list.map(x => x === had ? r : x))
  const pins = list.filter(x => x.pin)
  save([...pins, r, ...list.filter(x => !x.pin && !low.startsWith(x.q.toLowerCase())).slice(0, 29)])
}
export const drop = (q: string) => save(get('search').list.filter(x => x.q !== q))
export const clear = () => save(get('search').list.filter(x => x.pin))
export function pin(r: Recent) {
  const rest = get('search').list.filter(x => x.q !== r.q), { pin: was, ...x } = r, pins = rest.filter(x => x.pin), others = rest.filter(x => !x.pin)
  save(was ? [...pins, x, ...others] : [{ ...x, pin: true as const }, ...pins.slice(0, 5), ...others].slice(0, 36)) // six pins at most, as in the live app
}
// pinned ones first; searches that opened the same thing show once
export function shown(list: Recent[]): Recent[] {
  const seen = new Set<string>()
  return [...list.filter(x => x.pin), ...list.filter(x => !x.pin)].filter(r => { if (!r.o || r.pin) return true; const k = JSON.stringify(r.o); if (seen.has(k)) return false; seen.add(k); return true })
}
