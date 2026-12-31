// Edit Home: the order of Home's parts, the parts switched off, and the cards in Today, as the live app keeps them (app.js hmCfg, hmSave, hmMove).
// Saved as vnext-home in the live app's own shape, so it goes into a backup as verbo-home and comes back from one.
import { put, saveFailed, useStore, type HomeCfg } from '../lib/store'
import { toast } from '../ui/toast'
import type { Kind } from './widgets/defs'
import type { WIconName } from './widgets/icons'

export const ORDER = ['cont', 'today', 'widgets', 'recent', 'chap'] as const
export const TODAY = ['votd', 'dev', 'mem', 'plan', 'triv', 'spg'] as const
const FIRST_TODAY = ['votd', 'dev', 'mem', 'triv']
export type Sec = typeof ORDER[number]

// each part of Home: its name, the line under it, its icon and the colour of the icon's square (the live app's SEC)
export const SEC: Record<Sec, [name: string, line: string, ic: WIconName, kc: Kind]> = {
  cont: ['Continue reading', 'Your last chapter and plan', 'book', 'blue'],
  today: ['Today', 'Cards in the Today row', 'cal', 'amber'],
  recent: ['Recent', 'Notes, highlights, searches', 'bm', 'green'],
  chap: ['In this chapter', 'People, places and topics', 'users', 'rose'],
  widgets: ['Explore', 'Word and person of the day', 'grid', 'violet'],
}
// the cards Today can show, with the short name on their button in Edit Home (the live app's PK)
export const PICKS: [k: typeof TODAY[number], name: string, short: string][] = [
  ['votd', 'Verse of the day', 'Verse'], ['dev', 'Devotion', 'Devotion'], ['mem', 'Memorize', 'Memorize'],
  ['plan', 'Reading plan', 'Plan'], ['triv', 'Question of the day', 'Trivia'], ['spg', 'Morning and Evening', 'Spurgeon'],
]

const obj = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object' && !Array.isArray(v)

// what the live app keeps of a saved value: known parts once each, the missing ones at the end; known cards only.
// A list from before the third version that has no trivia gets it, as the live app does; the order of December 21 becomes today's
export function cleanHome(c: unknown): HomeCfg {
  const ok: Record<string, unknown> = obj(c) && Array.isArray(c.order) ? c : {}
  let o = Array.isArray(ok.order) ? ok.order : []
  if (!ok.v && String(o) === 'cont,today,recent,chap,widgets') o = [...ORDER]
  const order = o.filter((k): k is string => typeof k === 'string' && (ORDER as readonly string[]).includes(k)).filter((k, i, a) => a.indexOf(k) === i)
  for (const k of ORDER) if (!order.includes(k)) order.push(k)
  const off: Record<string, 1> = {}
  if (obj(ok.off)) for (const [k, v] of Object.entries(ok.off)) if (v && (ORDER as readonly string[]).includes(k)) off[k] = 1
  const t = Array.isArray(ok.today) ? ok.today : null
  const today = t ? t.filter((k): k is string => typeof k === 'string' && (TODAY as readonly string[]).includes(k)).filter((k, i, a) => a.indexOf(k) === i) : [...FIRST_TODAY]
  if (t && !((ok.v as number) >= 3) && !today.includes('triv')) today.push('triv')
  return { order, off, today }
}

// the raw saved value: the store fills in its first values, so read what is really there
function raw(): unknown { try { return JSON.parse(localStorage.getItem('vnext-home') || 'null') } catch { return null } }
export const home = (): HomeCfg => { const r = raw(); return r ? cleanHome({ ...r, v: 3 }) : cleanHome(null) }
export function useHome(): HomeCfg { useStore('home'); return home() }

// saved with v: 3, as the live app does; nothing given means the usual layout again
export function saveHome(c: HomeCfg | null): boolean {
  if (c) put('home', { ...c, v: 3 })
  else { put('home', cleanHome(null)); try { localStorage.removeItem('vnext-home') } catch { /* nothing kept */ } } // the store says something changed; nothing stays saved
  if (saveFailed()) { toast('Could not save Home settings. Try again.'); return false }
  return true
}
export function moveSec(from: number, to: number): boolean {
  const c = home(), o = c.order.slice(); if (to < 0 || to >= o.length || from === to) return false
  const [x] = o.splice(from, 1); o.splice(to, 0, x); return saveHome({ ...c, order: o })
}
export function toggleSec(k: string) { const c = home(), off = { ...c.off }; if (off[k]) delete off[k]; else off[k] = 1; saveHome({ ...c, off }) }
// a card in or out of Today; the cards keep the order of the list above
export function togglePick(k: string) {
  const c = home(), on = c.today.includes(k)
  saveHome({ ...c, today: on ? c.today.filter(x => x !== k) : PICKS.map(p => p[0] as string).filter(x => x === k || c.today.includes(x)) })
}
export function resetHome() { if (saveHome(null)) toast('Home is back to the usual layout') }
// the place of a part on Home, for the style 'order'; a part switched off isn't drawn
export const at = (c: HomeCfg, k: Sec) => c.order.indexOf(k) + 1
export const on = (c: HomeCfg, k: Sec) => !c.off[k]
