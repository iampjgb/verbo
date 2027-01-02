import { useSyncExternalStore } from 'react'

// Bible text and study data are read from the live app's folder: a third copy would take the site close to its size limit.
export const V3 = new URL('../v3/', location.href).href
const got = new Map<string, unknown>(), busy = new Map<string, Promise<void>>(), bad = new Set<string>(), subs = new Set<() => void>()
let tick = 0
const tell = () => { tick++; subs.forEach(f => f()) }

export function want(path: string): Promise<void> {
  if (got.has(path)) return Promise.resolve()
  let p = busy.get(path)
  if (!p) {
    p = fetch(V3 + 'data/' + path).then(r => r.ok ? r.json() : Promise.reject(new Error(String(r.status))))
      .then(j => { got.set(path, j); bad.delete(path) }, () => { bad.add(path) })
      .finally(() => { busy.delete(path); tell() })
    busy.set(path, p)
  }
  return p
}
export const peek = <T,>(path: string) => got.get(path) as T | undefined
export const isBad = (path: string) => bad.has(path)
export function retry(path: string) { bad.delete(path); void want(path); tell() }

// what failed without internet is asked for again as soon as it is back
addEventListener('online', () => { if (bad.size) { bad.clear(); tell() } })

// the file, or undefined while it loads
export function useData<T>(path: string | null): T | undefined {
  useSyncExternalStore(f => { subs.add(f); return () => subs.delete(f) }, () => tick)
  if (!path) return undefined
  if (!got.has(path) && !busy.has(path) && !bad.has(path)) queueMicrotask(() => void want(path))
  return peek<T>(path)
}
