import { useSyncExternalStore } from 'react'

// Pages are addresses after the #, so the phone's own Back works: library/cm/mhc/42/3/16
const subs = new Set<() => void>(), tell = () => subs.forEach(f => f()), sub = (f: () => void) => { subs.add(f); return () => { subs.delete(f) } }
let took = false // whether the last Back closed a drawer
addEventListener('popstate', () => { took = peeks.length > 0; peeks = []; tell() })
export const popped = () => took
// The side menu, its drawers and its pages are addresses too: #menu, #menu/settings, #menu/plans. under() is the page they lie on, which stays as it was
const isMenu = () => /^#menu(\/|$)/.test(location.hash)
export const under = (): string => isMenu() ? history.state?.base ?? '' : location.hash
export const usePath = () => useSyncExternalStore(sub, () => decodeURIComponent(under().slice(1)))
export const useMenu = () => useSyncExternalStore(sub, () => isMenu() ? decodeURIComponent(location.hash.slice(1)) : '')
// how many steps of the menu are open, one on top of the other: the phone's Back takes them one by one
export const steps = (): number => isMenu() ? history.state?.m ?? 0 : 0
// sub: it came from the menu, so it shows a way back there
const push2 = (path: string, sub: boolean, swap: boolean) => { const s = { in: 1, base: under(), m: steps() + +!swap, sub }, u = '#menu' + (path && '/' + path); if (swap) history.replaceState(s, '', u); else history.pushState(s, '', u); dispatchEvent(new PopStateEvent('popstate')) }
export const menu = Object.assign((path = '', sub = false) => push2(path, sub, false), {
  swap: (path: string, sub: boolean = !!history.state?.sub) => push2(path, sub, true), // in the place of what is open
  only: (path: string) => menuBack(steps() - 1, () => push2(path, false, isMenu())), // the one thing of the menu that stays open
})
// closes n steps, or everything of the menu; then() runs when they are gone from the phone's Back too
export function menuBack(n = 1, then?: () => void) {
  const m = steps()
  if (isMenu() && m < n) { if (m) history.go(-m); history.replaceState(null, '', under() || location.pathname); dispatchEvent(new PopStateEvent('popstate')); then?.(); return } // opened at this address, with nothing before it
  if (!m || !n) { then?.(); return }
  if (then) addEventListener('popstate', () => setTimeout(then), { once: true }) // after everyone has heard of the step back
  history.go(-n)
}
export const menuShut = (then?: () => void) => menuBack(steps() || +isMenu(), then)
export function push(path: string, quiet = false) { history.pushState({ in: 1 }, '', path ? '#' + path : location.pathname); if (quiet) tell(); else dispatchEvent(new PopStateEvent('popstate')) }
export function back(to: string) { if (history.state?.in) history.back(); else { history.replaceState(null, '', to ? '#' + to : location.pathname); dispatchEvent(new PopStateEvent('popstate')) } }

// Home's Devotion row asks the Journal to go straight to today's devotion; the New button to begin a new one, or to choose its template first
export const wish: { devotion: boolean | 'new' | 'pick' } = { devotion: false }

// The one small drawer of the app. Lists open it first, never a page. What it shows can open another one on top; back() of the drawer returns
export type At =
  | { kind: 'study'; b: number; c: number; v?: number; tab?: string }          // Study of a verse, or of a chapter
  | { kind: 'verse'; b: number; c: number; v: number; z?: number; walk?: Walk } // a verse with the ones around it; walk: the list it came from
  | { kind: 'person' | 'place' | 'event'; id: string }            // fp12, fl40, fe7 as in the live app
  | { kind: 'word'; id: string; at?: [b: number, c: number, v: number, i: number]; tab?: string } // a Strong's number: G0026, H7225. at: the word of a verse that was tapped
  | { kind: 'topic' | 'thing'; id: string }                                 // the number of a Nave's topic, or the key of a thing
  | { kind: 'theme'; id: string; s?: number; r?: number }         // a topic of the Dictionary of Bible Themes, a part of it and a heading in that part
  | { kind: 'more'; id: string }                                  // what only Study opens: plain notes, a passage of a book (study/More.tsx)
  | { kind: 'map'; id: string }                                   // a map or journey of the Atlas
// a list that is walked through with the arrows: cross-references, events, search results. name: what a stop is called; c2: the chapter of the last verse, when it is another one; n: how many there are in all; terms: the words that were searched
export type Stop = { b: number; c: number; v: number; z?: number; c2?: number; name?: string }
export type Walk = { l: Stop[]; i: number; kind: 'cross-ref' | 'event' | 'result'; n?: number; ver?: string; terms?: string[]; whole?: boolean }
let peeks: At[] = [], n = 0, cur: { at: At; n: number; deep: boolean; under?: At } | null = null
const set = () => { cur = peeks.length ? { at: peeks[peeks.length - 1], n: ++n, deep: peeks.length > 1, under: peeks[peeks.length - 2] } : null; tell() }
export function peek(at: At) { peeks = [...peeks, at]; set() }
export function peekBack() { peeks = peeks.slice(0, -1); set() }
export function peekClose() { peeks = []; set() }
export const usePeek = () => useSyncExternalStore(sub, () => peeks.length ? cur : null)
