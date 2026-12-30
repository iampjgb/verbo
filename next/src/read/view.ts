import { useSyncExternalStore } from 'react'
import { small } from '../lib/store'

// How the reader is laid out, and what is shown between the lines. Kept as vnext-view, beside prefs.
export type Layout = 'single' | 'compare' | 'split'
export type View = {
  layout: Layout; col2: boolean // two columns, only with single
  ver2: string // the second Bible of Compare, or GRK for word by word
  il: { tr: boolean; me: boolean; gr: boolean; side: boolean } // word by word: transliteration, meaning, grammar, side by side
  res: string; h: number; w: number // Split: what is below, its part of the height, and of the width on wide screens
  names: boolean; pics: boolean; par: boolean // name links, pictures beside headings, parallel passages
  sp?: 'compact' | 'comfortable' | 'airy' // line spacing; without it, comfortable
  link: boolean; tuck: boolean // Split: the two panes scroll together; the lower one is tucked away
  c2fs?: number; c2font?: string // two columns: its own text size and font (ColumnOptions.tsx)
}
const first: View = { layout: 'single', col2: false, ver2: 'KJV', il: { tr: true, me: true, gr: false, side: false }, res: 'comm', h: .5, w: .5, names: true, pics: true, par: true, link: true, tuck: false }
let now: View | null = null
const subs = new Set<() => void>()
export function view(): View {
  if (!now) { now = first; try { const t = JSON.parse(small('view') || 'null'); if (t && typeof t === 'object') now = { ...first, ...t, il: { ...first.il, ...t.il } } } catch { /* unreadable: the usual values */ } }
  return now!
}
export function setView(x: Partial<View>) { now = { ...view(), ...x }; small('view', JSON.stringify(now)); subs.forEach(f => f()) }
export const useView = () => useSyncExternalStore(f => { subs.add(f); return () => { subs.delete(f) } }, view)
addEventListener('storage', e => { if (e.key === 'vnext-view') { now = null; subs.forEach(f => f()) } })
export const SPACE = { compact: 1.55, comfortable: 1.75, airy: 1.95 }
