// The widgets of Explore on Home, as the live app has them (app.js WDEFS, wLoad, wSave). Saved as vnext-widgets, in the live app's own shape
import { useSyncExternalStore } from 'react'
import today from '../../gen/today.json'
import { BOOKS } from '../../lib/bible'
import { get, put, type Widget } from '../../lib/store'
import { dayNo } from '../../lib/today'
import { toast } from '../../ui/toast'
import type { WIconName } from './icons'

// kind: the colour of the small square with the icon (the live app's k-rose, k-green and so on)
export type Kind = 'rose' | 'green' | 'blue' | 'violet' | 'teal' | 'amber'
export type Def = { id: string; name: string; desc: string; ic: WIconName; kc: Kind; size: 's' | 'w' }
export const WDEFS: Def[] = [
  { id: 'votd', name: 'Verse of the day', desc: 'Today’s verse and its reference', ic: 'bm', kc: 'rose', size: 'w' },
  { id: 'plan', name: 'Reading plan', desc: 'Today’s reading, with Mark read', ic: 'list', kc: 'green', size: 'w' },
  { id: 'memorize', name: 'Memorize', desc: 'Memory verses to review today', ic: 'bulb', kc: 'rose', size: 's' },
  { id: 'person', name: 'Person of the day', desc: 'Someone from the Bible to read about', ic: 'user', kc: 'blue', size: 's' },
  { id: 'word', name: 'Word of the day', desc: 'A Greek or Hebrew word to study', ic: 'word', kc: 'violet', size: 's' },
  { id: 'people', name: 'People in this chapter', desc: 'Who appears where you’re reading', ic: 'users', kc: 'teal', size: 's' },
  { id: 'refs', name: 'Cross-references', desc: 'Verses linked to where you stopped', ic: 'link', kc: 'blue', size: 's' },
  { id: 'note', name: 'Latest note', desc: 'Your most recent note', ic: 'pen', kc: 'amber', size: 's' },
]
export const def = (id: string) => WDEFS.find(d => d.id === id)
export const FIRST: Widget[] = [{ id: 'person', size: 's' }, { id: 'word', size: 's' }]

// known widgets only, each once, with a size of s or w: what the live app keeps of a saved list
export function clean(a: unknown): Widget[] | null {
  if (!Array.isArray(a)) return null
  const seen = new Set<string>()
  return a.filter((x): x is { id: string; size?: unknown } => !!x && typeof x === 'object' && typeof (x as { id?: unknown }).id === 'string' && !!def((x as { id: string }).id) && !seen.has((x as { id: string }).id) && !!seen.add((x as { id: string }).id))
    .map(x => ({ id: x.id, size: x.size === 'w' ? 'w' : 's' }))
}
export const list = (): Widget[] => clean(get('widgets').list) ?? FIRST.map(x => ({ ...x }))
export const save = (l: Widget[]) => put('widgets', { list: l })
export const has = (id: string, l = list()) => l.some(w => w.id === id)

export function add(ids: string[]) {
  const l = list(), n = ids.filter(id => !has(id, l)).map(id => def(id)!)
  if (!n.length) return
  save(l.concat(n.map(d => ({ id: d.id, size: d.size }))))
  toast(n.length === 1 ? 'Added ' + n[0].name : `Added ${n.length} widgets`)
}
export function remove(id: string) { save(list().filter(x => x.id !== id)); toast('Removed ' + def(id)!.name) }
export function move(from: number, to: number): boolean {
  const l = list().slice(); if (to < 0 || to >= l.length || from === to) return false
  const [x] = l.splice(from, 1); l.splice(to, 0, x); save(l); return true
}
// Use as a widget, Keep on Verbo's Home: the verse goes to the top of Explore
export function pinVotd() { if (has('votd')) return false; save([{ id: 'votd', size: 'w' }, ...list()]); toast('Added to Explore'); return true }

// the verse of a day: off 0 is today, 1 yesterday, up to 30 days back (votdAt)
export function votdAt(off = 0) {
  const L = today.votd as [string, number, number][], n = L.length, i = (((dayNo() - off) % n) + n) % n, [name, c, v] = L[i], t = new Date()
  t.setHours(12, 0, 0, 0); t.setDate(t.getDate() - off)
  return { b: BOOKS.findIndex(x => x[0] === name), c, v, ref: `${name} ${c}:${v}`, day: t }
}
export const whenLabel = (off: number, t: Date) => off === 0 ? 'Today' : off === 1 ? 'Yesterday' : t.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })

// which drawer of Explore is open: Edit widgets or Add a widget. The verse's Use as a widget opens Edit widgets too
export type Open = 'edit' | 'add' | null
let shown: Open = null; const subs = new Set<() => void>()
export const openW = (o: Open) => { shown = o; subs.forEach(f => f()) }
export const useOpenW = () => useSyncExternalStore(f => { subs.add(f); return () => { subs.delete(f) } }, () => shown)
