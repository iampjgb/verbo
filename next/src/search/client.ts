import { useSyncExternalStore } from 'react'
import { V3 } from '../lib/data'
import type { Marks } from '../lib/store'
import type { Answer, Ask, MyBook, MyMedia, MyNote, Said } from './types'

// The page's side of the search worker. The last answer and what was asked stay here, so coming back to Search shows it as it was left
export type Mem = { q: string; scope: Ask['scope']; range: string; sort: Ask['sort']; sv: string | null; top: number }
export const mem: Mem = { q: '', scope: 'all', range: 'all', sort: 'best', sv: null, top: 0 }
let w: Worker | null = null, n = 0, last: Answer | null = null, from: { k: string; l: string[] } = { k: '', l: [] }, dead = false, t = 0
const subs = new Set<() => void>(), tell = () => { t++; subs.forEach(f => f()) }
let queue: Said[] = []
function post(m: Said) {
  if (!w) {
    w = new Worker(new URL('./worker.ts', import.meta.url), { type: 'module' })
    w.onmessage = e => { const m = e.data as { t: 'got'; A: Answer } | { t: 'from'; k: string; l: string[] }; if (m.t === 'from') from = m; else if (m.A.n === n) last = m.A; else return; dead = false; tell() }
    w.onerror = () => { w?.terminate(); w = null; dead = true; tell() }
    w.postMessage({ t: 'init', v3: V3 } satisfies Said)
    for (const q of queue) w.postMessage(q)
  }
  if (m.t === 'mine') queue = [m]
  w.postMessage(m)
}
let asked: Omit<Ask, 'n'> | null = null
export function ask(a: Omit<Ask, 'n'>) { asked = a; post({ t: 'ask', ask: { ...a, n: ++n } }) }
export function forget() { n++; asked = null; last = null; tell() }
// another page asks for a while (Add a link in a note): what Search had asked is asked again after it
export function borrow() { const was = asked; return () => { if (was) ask(was); else forget() } }
export const mine = (notes: MyNote[], hl: Record<string, string>, m: Marks, media: MyMedia[] = [], books: MyBook[] = []) => post({ t: 'mine', notes, hl, bm: Object.keys(m.bm), tags: m.tags, names: m.names, list: m.list, media, books })
export const ideas = (b: number, c: number, ver: string) => post({ t: 'from', b, c, ver })
export function retry() { if (dead && asked) ask(asked); else post({ t: 'retry' }) }
export function useSearch() { useSyncExternalStore(f => { subs.add(f); return () => { subs.delete(f) } }, () => t); return { A: last, from, dead } }
