import { useEffect, useRef, useSyncExternalStore } from 'react'
import { move, type Kind } from '../ui/move'
import type { Place } from './store'

// Pages are addresses after the #, so the phone's own Back works: library/cm/mhc/42/3/16
const subs = new Set<() => void>(), tell = () => subs.forEach(f => f()), sub = (f: () => void) => { subs.add(f); return () => { subs.delete(f) } }

// ---------- the phone's Back closes a drawer first
// Every step knows its number (p). A drawer adds a step of its own at the same address (d: how many drawers deep), so Back takes that one away and the page stays.
// A drawer that is closed in another way leaves its step behind: the next drawer uses it again, and Back walks over it
// from: what the reader's way back is called · pl: the passage to show again on the way back · pk: the small drawers that were open when a page was opened from them · up: a page that rose from the bottom
export type Step = { in?: 1; p?: number; d?: number; from?: string; pl?: Place; pk?: { n: number; l: At[] }; up?: 1; [k: string]: unknown }
const H = history, add0 = H.pushState.bind(H), swap0 = H.replaceState.bind(H), step = () => (H.state ?? {}) as Step
type Here = { p: number; d: number; hash: string; from?: string; up?: 1 }
const read = (): Here => ({ p: step().p ?? 0, d: step().d ?? 0, hash: location.hash, from: step().from, up: step().up })
if (step().p === undefined) swap0({ ...H.state, p: 0 }, '')
let here = read(), goal = -1, late = 0
H.pushState = (s, t, u) => { add0({ ...s, p: (step().p ?? 0) + 1 }, t, u); here = read() }
// a page saves its place in its own step (at). For a moment the address is the next page's already while the old page still stands: what the old one says then isn't about that step
let coming = 0
H.replaceState = (s, t, u) => { if (coming && !u && s?.at !== step().at) return; const { p = 0, d } = step(); swap0({ ...s, p, ...(d ? { d } : {}) }, t, u); here = read() }

let byBack = 0
export const shutByBack = () => Date.now() - byBack < 500 // the phone's Back closed the last drawer
export const useFrom = () => useSyncExternalStore(sub, () => under() === '#read' ? step().from : undefined)
const holds: { shut: () => void }[] = []
export function hold(shut: () => void): () => void {
  const me = { shut }; holds.push(me)
  if ((step().d ?? 0) < holds.length) H.pushState({ ...H.state, d: holds.length }, '')
  return () => { const i = holds.indexOf(me); if (i >= 0) holds.splice(i, 1) }
}
export function useHold(shut: () => void, on = true) { const f = useRef(shut); f.current = shut; useEffect(() => on ? hold(() => f.current()) : undefined, [on]) }

const heard = () => dispatchEvent(new PopStateEvent('popstate')) // tells everyone that the address is another one
const TABS = ['', '#read', '#library', '#search', '#journal'], wide = matchMedia('(min-width: 1000px) and (min-height: 560px)')
export const bare = (hash: string) => /^#(note-|library\/.|memorize|margin(\/|$)|explore|profile\/)/.test(hash) // pages without the row of tabs
const menuAt = (hash: string) => /^#menu(\/|$)/.test(hash) // the menu moves its own pages
export const slide = (a: string, b: string, kind: Kind, run: () => void) => { coming++; move(menuAt(a) || menuAt(b) ? '' : kind, () => { coming--; run() }, !wide.matches && bare(a) !== bare(b)) }
let touch = { x: 99, at: 0 }; addEventListener('touchstart', e => { const x = e.touches[0].clientX; touch = { x: Math.min(x, innerWidth - x), at: Date.now() } }, { passive: true })
const folds = (h: string) => /^#journal(\/folders|$)/.test(h) // the Journal and its folders take each other's place without moving, as in the live app
function land(was: Here, own: boolean) {
  clearTimeout(late); goal = -1; holds.length = 0
  const back = here.p < was.p, i = TABS.indexOf(was.hash), k = TABS.indexOf(here.hash), again = back && here.d ? step().pk : undefined
  slide(was.hash, here.hash, own || folds(was.hash) && folds(here.hash) || was.hash === here.hash && !was.from && !here.from ? '' : i >= 0 && k >= 0 && i !== k && !was.from && !here.from ? k > i ? 'r' : 'l' : back ? was.up ? 'down' : 'out' : here.up ? 'up' : 'in', () => { heard(); if (again) for (const at of recall(again)) peek(at) })
}
addEventListener('popstate', e => {
  if (!e.isTrusted) { drop(); tell(); return }
  e.stopImmediatePropagation(); clearTimeout(late)
  const typed = step().p === undefined; if (typed) swap0({ ...H.state, p: here.p + 1 }, '') // an address typed by hand: shown at once
  const was = here, own = typed || !!(e as PopStateEvent & { hasUAVisualTransition?: boolean }).hasUAVisualTransition || touch.x < 30 && Date.now() - touch.at < 1500; here = read() // own: the phone already moved the page itself
  if (was.d && here.p === was.p - 1) {
    if (holds.length > here.d) { byBack = Date.now(); holds.pop()!.shut(); return }
    late = window.setTimeout(() => land(was, own), 500); H.go(-1); return // that drawer was closed before
  }
  if (goal >= 0 && steps() > goal) { late = window.setTimeout(() => land(was, own), 500); H.go(goal - steps()); return } // drawers that stood on the menu have steps too
  land(was, own)
})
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
  goal = m - n; history.go(-n)
}
export const menuShut = (then?: () => void) => menuBack(steps() || +isMenu(), then)
// quiet: only the address; whoever asks shows the page. up: a page for making something, which rises from the bottom
export function address(path: string, x: Step = {}) { history.pushState({ in: 1, ...x }, '', path ? '#' + path : location.pathname) }
export function push(path: string, quiet = false) { const a = here.hash; address(path); if (quiet) tell(); else slide(a, here.hash, 'in', heard) }
export const say = tell
export function back(to: string) { if (history.state?.in) history.back(); else { history.replaceState(null, '', to ? '#' + to : location.pathname); dispatchEvent(new PopStateEvent('popstate')) } }

// Home's Devotion row asks the Journal to go straight to today's devotion; the New button to begin a new one, or to choose its template first
export const wish: { devotion: boolean | 'new' | 'pick' } = { devotion: false }

// The one small drawer of the app. Lists open it first, never a page. What it shows can open another one on top; back() of the drawer returns
export type At =
  | { kind: 'study'; b: number; c: number; v?: number; tab?: string }          // Study of a verse, or of a chapter
  | { kind: 'verse'; b: number; c: number; v: number; z?: number; walk?: Walk; chap?: boolean } // a verse with the ones around it; walk: the list it came from; chap: a whole chapter, shown by its first verses
  | { kind: 'person' | 'place' | 'event'; id: string }            // fp12, fl40, fe7 as in the live app
  | { kind: 'word'; id: string; at?: [b: number, c: number, v: number, i: number]; tab?: string } // a Strong's number: G0026, H7225. at: the word of a verse that was tapped
  | { kind: 'topic' | 'thing'; id: string }                                 // the number of a Nave's topic, or the key of a thing
  | { kind: 'theme'; id: string; s?: number; r?: number }         // a topic of the Dictionary of Bible Themes, a part of it and a heading in that part
  | { kind: 'more'; id: string }                                  // what only Study opens: plain notes, a passage of a book (study/More.tsx)
  | { kind: 'look'; id: string }                                  // a word held in a book: everything by that name, and verses that use it
  | { kind: 'fn'; id: string; h: string; b?: number; c?: number } // a footnote of a book: its number, its text, the chapter it is about
  | { kind: 'map'; id: string }                                   // a map or journey of the Atlas
// a list that is walked through with the arrows: cross-references, events, search results. name: what a stop is called; c2: the chapter of the last verse, when it is another one; n: how many there are in all; terms: the words that were searched
export type Stop = { b: number; c: number; v: number; z?: number; c2?: number; name?: string }
export type Walk = { l: Stop[]; i: number; kind: 'cross-ref' | 'event' | 'result'; n?: number; ver?: string; terms?: string[]; whole?: boolean }
let peeks: At[] = [], n = 0, cur: { at: At; n: number; deep: boolean; under?: At } | null = null, frees: (() => void)[] = [], shutter: (() => void) | null = null, lately = 0
const past = new Map<number, At[]>() // the same objects again after Back: each drawer remembers its tab and its place by them
const recall = (k: { n: number; l: At[] }) => past.get(k.n) ?? k.l
const set = () => { cur = peeks.length ? { at: peeks[peeks.length - 1], n: ++n, deep: peeks.length > 1, under: peeks[peeks.length - 2] } : null; tell() }
const note = () => { if (!step().d) return; const { pk: _, ...s } = step(); if (peeks.length) { past.set(++n, peeks); history.replaceState({ ...s, pk: { n, l: peeks } }, '') } else if (_) history.replaceState(s, '') }
function drop() { frees.forEach(f => f()); frees = []; peeks = []; cur = null }
// how the drawer that is shown closes itself, with its movement
export const shuts = (f: () => void) => { shutter = f; return () => { if (shutter === f) shutter = null } }
export function peek(at: At) { peeks = [...peeks, at]; frees.push(hold(() => peeks.length > 1 ? peekBack() : shutter ? shutter() : peekClose())); note(); set() }
// the same drawer, showing something else: on a wide screen a tap on a verse moves the Study that stands beside the text
export function peekHere(at: At) { if (!peeks.length) return peek(at); frees.splice(1).forEach(f => f()); peeks = [at]; note(); set() }
export function peekBack() { peeks = peeks.slice(0, -1); frees.pop()?.(); note(); set() }
// go: something is opened from the drawer, so Back shows the drawer again
export function peekClose(go = false) { const was = peeks.length > 0; drop(); if (go && was) lately = Date.now(); else if (was) note(); tell() }
export const fromPeek = () => Date.now() - lately < 100
export const opened = () => peeks // all of them, the first one lowest
export const usePeek = () => useSyncExternalStore(sub, () => peeks.length ? cur : null)
