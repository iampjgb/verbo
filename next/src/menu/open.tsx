import { useSyncExternalStore } from 'react'
import type { Place } from '../lib/store'

// The side menu and what it opens are in Host.tsx, which loads a moment after the start. This small part is all the other pages need of it.
export type Page = 'plans' | 'offline' | 'calendar' | 'about' | 'updates'
type Host = { menu: () => void; page: (p: Page) => void; settings: () => void; leave: (then: () => void) => void }
type Go = (p: Place, flash?: boolean) => void
let to: Go | null = null
export const setGo = (f: Go) => { to = f }
export const go: Go = (p, f) => to?.(p, f)
let host: Host | null = null, wait: ((h: Host) => void)[] = []
const subs = new Set<() => void>()
let shown = false
export const setHost = (h: Host | null) => { host = h; if (h) { wait.forEach(f => f(h)); wait = [] } }
const ask = (f: (h: Host) => void) => { if (host) f(host); else { wait = [f]; void import('./Host') } }
export const openMenu = () => ask(h => h.menu())
export const openPage = (p: Page) => ask(h => h.page(p))
// Before another page of the trial opens, what the menu has open closes, and the steps it took in the phone's Back are taken away first
export const leave = (then: () => void) => { if (host) host.leave(then); else then() }
// the pages below can't be reached while something of the menu is open
export const setShown = (v: boolean) => { if (v !== shown) { shown = v; subs.forEach(f => f()) } }
export const useShown = () => useSyncExternalStore(f => { subs.add(f); return () => { subs.delete(f) } }, () => shown)

// the live app's menu button: 44 px, three lines
export const MenuButton = () => <button type="button" aria-label="Open menu" onClick={openMenu} className="icb"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16" /></svg></button>

// the dot on Journal while today's devotion waits
let dot = false; const dots = new Set<() => void>()
export const setDot = (on: boolean) => { if (on !== dot) { dot = on; dots.forEach(f => f()) } }
export const useDot = () => useSyncExternalStore(f => { dots.add(f); return () => { dots.delete(f) } }, () => dot)
