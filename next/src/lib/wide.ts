import { useSyncExternalStore } from 'react'
import { under, usePeek } from './nav'

// A wide screen, where the live app puts things side by side (WD in app.js): the same query as the variant wl in styles.css
export const WIDE = matchMedia('(min-width: 1000px) and (min-height: 560px)')
const sub = (f: () => void) => { WIDE.addEventListener('change', f); return () => WIDE.removeEventListener('change', f) }
export const useWide = () => useSyncExternalStore(sub, () => WIDE.matches)
// Study and the small drawers stand beside the text of the reader: nothing is dimmed or locked, and the page goes on working (wdDock)
export const useDock = () => { const wide = useWide(), open = usePeek(); return wide && !!open && under() === '#read' }
// a drawer that lies over the page; one that stands beside it is none
export const COVER = 'dialog[open]:not([data-dock])'
export const covered = () => !!document.querySelector(COVER)
// the verse whose Study is open, as the steps in Study move it, and the tab chosen there last: the text beside it marks the one, the next verse opens at the other
type Lit = { i: number; v: number; one: boolean } | null
let lit: Lit = null
const ears = new Set<() => void>()
export const last = { tab: '' }
export const setLit = (x: Lit) => { lit = x; ears.forEach(f => f()) }
export const useLit = () => useSyncExternalStore(f => { ears.add(f); return () => { ears.delete(f) } }, () => lit)
