import { gone } from './gone'
import { SWITCHED } from '../switch/where'
import { useSyncExternalStore } from 'react'
import { wipe } from '../notes/db'
import type { Open } from '../search/types'
import type { Verse as MemVerse, Opts as MemOpts } from '../mem/core'

// The trial shares its web address with the live app, so nothing here may use a name of the live app
// (verbo-, vb-, vb2-, vblock-). Every read and write goes through this file; tests/isolation.py watches the rest.
const PRE = 'vnext-'

export type Theme = 'eink' | 'paper' | 'white' | 'dark'
// sp: line spacing. pics, pen, names, par, orig: choices of the live app's Settings that are kept with the rest
export type Prefs = { theme: Theme; fs: number; font: string; nums: boolean; letters: boolean; red: boolean; ver: string; ts: number; sp: 'compact' | 'comfortable' | 'airy'; pics: boolean; pen: boolean; names: boolean; par: boolean; orig: 'original' | 'translit' | 'both' }
export type Place = { b: number; c: number; v: number }
// reading plans, in the same shape as the live app's own list. own: a plan the person made. Days are [book, chapter][]
export type Plan = { id: string; start: string; read: Record<string, string>; remind?: { on: boolean; time: string }; own?: { n: string; off: number[]; days: [number, number][][]; [k: string]: unknown } }
// a search that was sent or that opened something: t and o are what it opened
export type Recent = { q: string; pin?: true; t?: string; o?: Open }
// Settings: theme by itself, brightness, the phone's own text size, in the live app's shape. An empty day means the theme that is on
export type Disp = { auto: boolean; by?: 'phone' | 'clock'; day: Theme | ''; night: Theme; from: string; to: string; b: number; dim: boolean; tsPh?: boolean }
// Basic or Pro: what Study and the reading page show; a part that is missing is as it comes (lib/stx.ts)
export type List = { o: string[]; off: Record<string, 1> }
export type Tier = { v?: List; c?: List; cm?: List; rd?: { nmLk: boolean; xrMarks: boolean; pics: boolean; parLk: boolean } }
export type Stx = { t: 'basic' | 'pro'; basic: Tier; pro: Tier }
// Your details and the daily reminder (the menu), in the live app's own shape
export type Me = { name?: string; verse?: string; ver?: string; [k: string]: unknown }
export type Remind = { time?: string; read?: boolean; dev?: boolean; mem?: boolean; [k: string]: unknown }
// what a person put on verses besides a highlight (hl), by the same keys ("John 3:16"). bm: bookmarks. tags: "t:journeys" is a tag, "c:gold" a color that has a name.
// list: the tags without a color, as they were typed. names: the names of colors. fav: the colors in the verse menu, null while they are the usual five
export type Marks = { bm: Record<string, true>; tags: Record<string, string[]>; list: string[]; names: Record<string, string>; fav: string[] | null }
// Share verse: the background (s:sea is a scene, c:rose a color), the shape, the color of the words, the small mark in the corner
export type ShareSet = ShareCfg
type Shape = { marks: Marks; stx: Stx; disp: Disp; days: { list: string[] }; me: Me; remind: Remind; prefs: Prefs; place: Place; hl: Record<string, string>; plans: { list: Plan[] }; search: { list: Recent[] } } & LibraryShape & MemShape & HomeShape & BooksShape

const first: Shape = {
  stx: { t: 'pro', basic: {}, pro: {} }, disp: { auto: false, day: '', night: 'dark', from: '18:00', to: '06:00', b: 100, dim: false }, days: { list: [] }, me: {}, remind: {},
  prefs: { theme: 'eink', fs: 18, font: 'Literata', nums: true, letters: true, red: true, ver: 'BSB', ts: 1, sp: 'comfortable', pics: true, pen: true, names: true, par: true, orig: 'both' },
  place: { b: 42, c: 1, v: 1 },
  hl: {},
  marks: { bm: {}, tags: {}, list: [], names: {}, fav: null },
  plans: { list: [] },
  shelf: { places: {}, list: false, title: false }, // the Library: see LibraryShape
  search: { list: [] },
  mem: { list: [] }, memset: { au: { n: 1, r: 1 }, lr: { q: 1, n: 1, r: 1 }, vo: {} }, // Memorize: see src/mem/core.ts
  widgets: { list: [{ id: 'person', size: 's' }, { id: 'word', size: 's' }] }, votd: { bg: 's:sea', pics: [] }, // Home: see HomeShape
  home: { order: ['cont', 'today', 'widgets', 'recent', 'chap'], off: {}, today: ['votd', 'dev', 'mem', 'triv'] }, // Edit Home: see src/home/layout.ts
  share: { bg: 's:sea', shape: '1:1', txt: 'auto', mark: true }, // the share designer: see src/share/draw.ts
  bookhl: { list: [] }, bookbm: { list: [] }, videos: { list: [] }, // marks in library books and videos: see BooksShape
}
// until December 30 there was one plan at a time, under a name of its own
try { const was = localStorage.getItem(PRE + 'plan'); if (was) { const p = JSON.parse(was); if (p?.id && !localStorage.getItem(PRE + 'plans')) localStorage.setItem(PRE + 'plans', JSON.stringify({ list: [{ ...p, remind: { on: false, time: '07:00' } }] })); localStorage.removeItem(PRE + 'plan') } } catch { /* it stays where it is */ }
const cache: Partial<Shape> = {}
const subs = new Set<() => void>()
let failed = false

function load<K extends keyof Shape>(k: K): Shape[K] {
  if (!(k in cache)) {
    let v: Shape[K] = first[k]
    try {
      const t = JSON.parse(localStorage.getItem(PRE + k) || 'null')
      if (t && typeof t === 'object') v = { ...(first[k] as object), ...t } as Shape[K]
    } catch { /* unreadable: start with the usual values, and leave what is saved until something new is saved */ }
    cache[k] = v
  }
  return cache[k] as Shape[K]
}
export const get = load
export function put<K extends keyof Shape>(k: K, v: Shape[K]) {
  cache[k] = v
  if (gone()) return // erased in another window (lib/gone.ts)
  try { localStorage.setItem(PRE + k, JSON.stringify(v)); failed = false } catch { failed = true }
  subs.forEach(f => f())
}
// what is really saved under a name, without the first values filled in: null when nothing is
export function saved(k: keyof Shape): unknown { try { return JSON.parse(localStorage.getItem(PRE + k) || 'null') } catch { return null } }
// a name taken away again, so its first values count (Reset Home)
export function unsave(k: keyof Shape) { delete cache[k]; try { localStorage.removeItem(PRE + k) } catch { /* nothing kept */ } subs.forEach(f => f()) }
export const subscribe = (f: () => void) => { subs.add(f); return () => { subs.delete(f) } }
export const saveFailed = () => failed
export function useStore<K extends keyof Shape>(k: K): Shape[K] {
  return useSyncExternalStore(f => { subs.add(f); return () => subs.delete(f) }, () => load(k))
}
// another window of the trial saved something
addEventListener('storage', e => {
  if (!e.key?.startsWith(PRE)) return
  delete cache[e.key.slice(PRE.length) as keyof Shape]
  subs.forEach(f => f())
})

export async function eraseTrial() {
  await wipe() // notes, drafts, vnext-lib and the copies kept before a carry (vnext-keep)
  await (await import('../books/db')).wipe() // your own books: vnext-books
  for (const k of Object.keys(localStorage)) if (k.startsWith(PRE) && k !== PRE + 'gone') localStorage.removeItem(k)
  if ('caches' in window) for (const k of await caches.keys()) if (k.startsWith(PRE)) await caches.delete(k)
  // at /v3/ (the switch) this app took the live app's place, so Erase takes away the live app's things on this device too, as its own Erase did (its erase.js):
  // its database verbo-lib, its names verbo-, vb-, vb2- and vblock- (not the older v2's, which end in -pilot-v and a number), its saved files and Bible audio,
  // and this app's offline copy, which at /v3/ is named like the live app's (verbo-v3-shell-…)
  if (SWITCHED) {
    if (indexedDB.databases) for (const d of await indexedDB.databases().catch(() => [])) if (d.name?.startsWith(PRE)) await new Promise<void>(ok => { const r = indexedDB.deleteDatabase(d.name!); r.onsuccess = r.onerror = r.onblocked = () => ok() })
    await new Promise<void>(ok => { const r = indexedDB.open('verbo-lib'); r.onupgradeneeded = () => r.transaction?.abort(); r.onerror = () => ok(); r.onblocked = () => ok()
      r.onsuccess = () => { const d = r.result, n = [...d.objectStoreNames]; if (!n.length) { d.close(); return ok() } const t = d.transaction(n, 'readwrite'); for (const x of n) t.objectStore(x).clear(); t.oncomplete = t.onerror = t.onabort = () => { d.close(); const q = indexedDB.deleteDatabase('verbo-lib'); q.onsuccess = q.onerror = q.onblocked = () => ok() } } })
    for (const st of [localStorage, sessionStorage]) for (const k of Object.keys(st)) if (liveKey(k) && k !== 'vb-gone') st.removeItem(k)
    if ('caches' in window) for (const k of await caches.keys()) if (k.startsWith('verbo-v3-') || k === 'verbo-audio-opq') await caches.delete(k)
  }
  const here = new URL('./', location.href).href
  if (navigator.serviceWorker) for (const r of await navigator.serviceWorker.getRegistrations()) if (r.scope === here) await r.unregister()
}
// the live app's names on this device, as its erase.js knows them
export const liveKey = (k: string) => /^(verbo-|vb-|vb2-|vblock-)/.test(k) && !/-pilot-v\d+$/.test(k)
// what is still saved after an erase: nothing, when all went
export async function leftAfterErase(): Promise<number> {
  let n = Object.keys(localStorage).filter(k => k.startsWith(PRE) && k !== PRE + 'gone').length
  if ('caches' in window) n += (await caches.keys()).filter(k => k.startsWith(PRE) || (SWITCHED && (k.startsWith('verbo-v3-') || k === 'verbo-audio-opq'))).length
  if (SWITCHED) { n += Object.keys(localStorage).filter(k => liveKey(k) && k !== 'vb-gone').length; if (indexedDB.databases) n += (await indexedDB.databases().catch(() => [])).filter(d => d.name === 'verbo-lib' || d.name?.startsWith(PRE)).length }
  return n
}

// The Library: how its page is shown, and the place in each book. kind: its filter. s: section, k: paragraph of it, f: how far into the paragraph, at: when, n: the section's name
export type Spot = { s: number; k: number; f: number; at: number; n: string; p?: number }
type LibraryShape = { shelf: { places: Record<string, Spot>; list: boolean; title: boolean; kind?: string } }
// one small choice of an area, kept as plain text under the trial's prefix: small('comm') reads it, small('comm', 'mh') saves it
export function small(k: string, v?: string): string | null { try { if (v !== undefined && !gone()) localStorage.setItem(PRE + k, v); return localStorage.getItem(PRE + k) } catch { return v ?? null } }
// Memorize: the verses, in the same shape as the live app's own list, and how they are played
type MemShape = { mem: { list: MemVerse[] }; memset: MemOpts }
// Home: the widgets in Explore, in the live app's own shape (its verbo-widgets), and the verse of the day's background (verbo-votdbg:
// s:scene, c:colour or p:picture id) with the person's own pictures (verbo-votdpics; each picture itself is in the files store of vnext-lib)
export type Widget = { id: string; size: 's' | 'w' }
export type VotdPic = { id: string; w: number; h: number; x: number; y: number; sh: number; th: string }
// Edit Home, in the live app's own shape (its verbo-home): the order of Home's parts, the parts switched off, and the cards of Today
export type HomeCfg = { order: string[]; off: Record<string, 1>; today: string[]; v?: number }
// the share designer's last choices (the live app's verbo-share): background, shape, colour of the words, the Verbo mark
export type ShareCfg = { bg: string; shape: '1:1' | '4:5' | '9:16'; txt: 'auto' | 'light' | 'dark'; mark: boolean }
type HomeShape = { widgets: { list: Widget[] }; votd: { bg: string; pics: VotdPic[] }; home: HomeCfg; share: ShareCfg }
// Highlights and bookmarks in library books (the live app's hls and bms), and videos (the live app's verbo-videos; a file is in vnext-lib's files store under the same id),
// in the live app's own shapes: src/marks/data.ts reads and checks them
export type BookHl = { id: string; work: string; sec: number; s?: number; e?: number; q: string; c: string; nid?: string | null }
export type BookBm = { id: string; work: string; sec: number; q: string; label?: string; when?: string }
export type Video = { id: string; k: 'yt' | 'url' | 'file'; t?: string; ref?: string; yt?: string; url?: string; st?: number; sz?: number; dur?: number; th?: string; at?: number; [k: string]: unknown }
type BooksShape = { bookhl: { list: BookHl[] }; bookbm: { list: BookBm[] }; videos: { list: Video[] } }
