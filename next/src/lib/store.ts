import { useSyncExternalStore } from 'react'
import { wipe } from '../notes/db'
import type { Open } from '../search/types'
import type { Verse as MemVerse, Opts as MemOpts } from '../mem/core'

// The trial shares its web address with the live app, so nothing here may use a name of the live app
// (verbo-, vb-, vb2-, vblock-). Every read and write goes through this file; tests/isolation.py watches the rest.
const PRE = 'vnext-'

export type Theme = 'eink' | 'paper' | 'white' | 'dark'
export type Prefs = { theme: Theme; fs: number; font: string; nums: boolean; letters: boolean; red: boolean; ver: string; ts: number }
export type Place = { b: number; c: number; v: number }
export type Plan = { id: string; start: string; read: Record<string, string> } | null
// a search that was sent or that opened something: t and o are what it opened
export type Recent = { q: string; pin?: true; t?: string; o?: Open }
type Shape = { prefs: Prefs; place: Place; hl: Record<string, string>; plan: Plan; search: { list: Recent[] } } & LibraryShape & MemShape

const first: Shape = {
  prefs: { theme: 'eink', fs: 18, font: 'Literata', nums: true, letters: true, red: true, ver: 'BSB', ts: 1 },
  place: { b: 42, c: 1, v: 1 },
  hl: {},
  plan: null,
  shelf: { places: {}, list: false, title: false }, // the Library: see LibraryShape
  search: { list: [] },
  mem: { list: [] }, memset: { au: { n: 1, r: 1 }, lr: { q: 1, n: 1, r: 1 }, vo: {} }, // Memorize: see src/mem/core.ts
}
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
  try { localStorage.setItem(PRE + k, JSON.stringify(v)); failed = false } catch { failed = true }
  subs.forEach(f => f())
}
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
  await wipe()
  await (await import('../books/db')).wipe() // your own books: vnext-books
  for (const k of Object.keys(localStorage)) if (k.startsWith(PRE)) localStorage.removeItem(k)
  if ('caches' in window) for (const k of await caches.keys()) if (k.startsWith(PRE)) await caches.delete(k)
  const here = new URL('./', location.href).href
  if (navigator.serviceWorker) for (const r of await navigator.serviceWorker.getRegistrations()) if (r.scope === here) await r.unregister()
}

// The Library: how its page is shown, and the place in each book. s: section, k: paragraph of it, f: how far into the paragraph, at: when, n: the section's name
export type Spot = { s: number; k: number; f: number; at: number; n: string; p?: number }
type LibraryShape = { shelf: { places: Record<string, Spot>; list: boolean; title: boolean } }
// one small choice of an area, kept as plain text under the trial's prefix: small('comm') reads it, small('comm', 'mh') saves it
export function small(k: string, v?: string): string | null { try { if (v !== undefined) localStorage.setItem(PRE + k, v); return localStorage.getItem(PRE + k) } catch { return v ?? null } }
// the same for what is kept as JSON: textOf(k) reads it, keepText(k, null) takes it away; false when it could not be saved
export function textOf(k: string): string | null { try { return localStorage.getItem(PRE + k) } catch { return null } }
export function keepText(k: string, v: string | null): boolean { try { if (v === null) localStorage.removeItem(PRE + k); else localStorage.setItem(PRE + k, v); return true } catch { return false } }
// Memorize: the verses, in the same shape as the live app's own list, and how they are played
type MemShape = { mem: { list: MemVerse[] }; memset: MemOpts }
