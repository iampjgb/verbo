import { useEffect, useMemo, useSyncExternalStore } from 'react'
import type { Sum } from './sum'

// The Margin Bible's chapters summed up for Read (the pencils), the Journal and Search, as the live app's mbNeed and MBS do.
// Light: nothing is read until something asks, the code that reads (db.ts, sum.ts) comes only then, and the pencils wait until the reader has settled.
// A save in the Margin Bible, here or in another window, is said on the channel vnext-mb (db.ts). This window hears it too, and everything is read again.
type Mods = [typeof import('./db'), typeof import('./sum')]
let M: Mods | null = null, mods: Promise<Mods> | null = null
const load = () => mods ??= Promise.all([import('./db'), import('./sum')]).then(m => (M = m))

const subs = new Set<() => void>(); let tick = 0, gen = 0
const tell = () => { tick++; subs.forEach(f => f()) }
const sub = (f: () => void) => { subs.add(f); return () => { subs.delete(f) } }
let K: string[] | null = null, keysBusy = false
const S = new Map<string, Sum>(), P = new Map<string, number[]>(), busy = new Set<string>()
export function fresh() { gen++; K = null; keysBusy = false; S.clear(); P.clear(); busy.clear(); tell() }
if ('BroadcastChannel' in window) new BroadcastChannel('vnext-mb').addEventListener('message', fresh)

function needKeys() {
  if (K || keysBusy) return
  keysBusy = true; const g = gen
  load().then(([d]) => d.keys()).then(k => { if (g === gen) { K = k; keysBusy = false; tell() } }, () => { if (g === gen) { K = []; keysBusy = false; tell() } })
}
function needSums(ks: string[]) {
  const W = ks.filter(k => !S.has(k) && !busy.has(k)); if (!W.length) return
  W.forEach(k => busy.add(k)); const g = gen
  void load().then(async ([d, s]) => {
    for (const k of W) {
      let o = s.empty(k)
      try { const r = await d.read(k); if (r) o = s.sum(r, k) } catch { /* a chapter that can't be read has nothing to show */ }
      if (g !== gen) return
      S.set(k, o); P.set(k, [...s.pins([o])]); busy.delete(k)
    }
    tell()
  })
}
const later = (f: () => void) => { const w = window as Window & { requestIdleCallback?: (f: () => void, o?: { timeout: number }) => number }; if (w.requestIdleCallback) w.requestIdleCallback(f, { timeout: 1500 }); else setTimeout(f, 300) }

// the chapters whose keys pass pick, once all of them are read: null until then. sig names pick, so a new function each time is no new question
export function useSums(pick: ((k: string) => boolean) | null, sig: string, slow = false): Sum[] | null {
  const t = useSyncExternalStore(sub, () => tick)
  useEffect(() => {
    if (!pick) return
    if (!K) { if (slow) later(needKeys); else needKeys(); return }
    needSums(K.filter(pick))
  }, [t, sig]) // eslint-disable-line react-hooks/exhaustive-deps
  return useMemo(() => {
    if (!pick || !K) return null
    const ks = K.filter(pick); if (ks.some(k => !S.has(k))) return null
    return ks.map(k => S.get(k)!).filter(o => o.n)
  }, [t, sig]) // eslint-disable-line react-hooks/exhaustive-deps
}
const inCh = (b: number, c: number) => (k: string) => { const x = k.split('/'); return +x[3] === b && +x[4] === c }
// the verses of a chapter that get a pencil, from every copy of it (any version or size), as in the live app
export function usePins(b: number, c: number, on: boolean): Set<number> {
  const L = useSums(on ? inCh(b, c) : null, on ? `${b}/${c}` : '', true)
  return useMemo(() => new Set(L ? L.flatMap(o => P.get(o.key) ?? []) : []), [L])
}
// the chapters of one book and chapter: for the drawer of a pencil
export const useChapter = (b: number, c: number) => useSums(inCh(b, c), `${b}/${c}`)
// every chapter written in, for the Journal and Search. sum: the functions that make words of them, loaded by now
export function useAll(on: boolean) {
  const L = useSums(on ? () => true : null, on ? '*' : '')
  return useMemo(() => L && M ? { L, sum: M[1] } : null, [L])
}

// the drawer "Your margin" of a pencil in Read
let pv: { b: number; c: number; v: number } | null = null
const pvSubs = new Set<() => void>()
export const openPin = (b: number, c: number, v: number) => { pv = { b, c, v }; pvSubs.forEach(f => f()) }
export const closePin = () => { pv = null; pvSubs.forEach(f => f()) }
export const usePin = () => useSyncExternalStore(f => { pvSubs.add(f); return () => { pvSubs.delete(f) } }, () => pv)

// where to open a chapter (the live app's mbGo): its key, and the page and height on it. The Margin Bible's address is margin/<key>@<page>,<y>
export const where = (key: string, at?: { i: number; a?: number; y?: number } | null) => 'margin/' + encodeURIComponent(key) + (at ? '@' + at.i + ',' + Math.round((at.a ?? at.y ?? 0) * 100) / 100 : '')

// the margins taken out of chapters, waiting in Recently deleted (db.ts: bin). Read when the Journal asks; 30 days on they go
export type GoneMargin = Awaited<ReturnType<typeof import('./db')['bin']>>[number]
let gone: GoneMargin[] | null = null, goneBusy = false, swept = false
const goneSubs = new Set<() => void>()
function readGone() {
  if (goneBusy) return; goneBusy = true
  void load().then(async ([d]) => { if (!swept) { swept = true; await d.forget('old').catch(() => {}) } return d.bin() }).then(L => { gone = L }, () => { gone = gone ?? [] }).finally(() => { goneBusy = false; goneSubs.forEach(f => f()) })
}
if ('BroadcastChannel' in window) new BroadcastChannel('vnext-mb').addEventListener('message', () => { if (goneSubs.size) readGone() })
export function useGone(on: boolean): GoneMargin[] {
  const L = useSyncExternalStore(f => { goneSubs.add(f); return () => { goneSubs.delete(f) } }, () => gone)
  useEffect(() => { if (on && gone === null) readGone() }, [on])
  return L ?? []
}

