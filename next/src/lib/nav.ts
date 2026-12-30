import { useSyncExternalStore } from 'react'

// Pages are addresses after the #, so the phone's own Back works: library/cm/mhc/42/3/16
const subs = new Set<() => void>(), tell = () => subs.forEach(f => f()), sub = (f: () => void) => { subs.add(f); return () => { subs.delete(f) } }
let took = false // whether the last Back closed a drawer
addEventListener('popstate', () => { took = peeks.length > 0; peeks = []; tell() })
export const popped = () => took
export const usePath = () => useSyncExternalStore(sub, () => decodeURIComponent(location.hash.slice(1)))
export function push(path: string, quiet = false) { history.pushState({ in: 1 }, '', path ? '#' + path : location.pathname); if (quiet) tell(); else dispatchEvent(new PopStateEvent('popstate')) }
export function back(to: string) { if (history.state?.in) history.back(); else { history.replaceState(null, '', to ? '#' + to : location.pathname); dispatchEvent(new PopStateEvent('popstate')) } }

// Home's Devotion row asks the Journal to go straight to today's devotion
export const wish = { devotion: false }

// The one small drawer of the app. Lists open it first, never a page. What it shows can open another one on top; back() of the drawer returns
export type At =
  | { kind: 'study'; b: number; c: number; v?: number }          // Study of a verse, or of a chapter
  | { kind: 'verse'; b: number; c: number; v: number; z?: number } // a verse with the ones around it
  | { kind: 'person' | 'place' | 'event'; id: string }            // fp12, fl40, fe7 as in the live app
  | { kind: 'word'; id: string }                                  // a Strong's number: G0026, H7225
  | { kind: 'topic'; id: string }                                 // the number of a Nave's topic
  | { kind: 'map'; id: string }                                   // a map or journey of the Atlas
let peeks: At[] = [], n = 0, cur: { at: At; n: number; deep: boolean } | null = null
const set = () => { cur = peeks.length ? { at: peeks[peeks.length - 1], n: ++n, deep: peeks.length > 1 } : null; tell() }
export function peek(at: At) { peeks = [...peeks, at]; set() }
export function peekBack() { peeks = peeks.slice(0, -1); set() }
export function peekClose() { peeks = []; set() }
export const usePeek = () => useSyncExternalStore(sub, () => peeks.length ? cur : null)
