import { useSyncExternalStore } from 'react'
import { V3, isBad as badJson, peek as heldJson, retry as againJson, useData, want as wantJson } from '../lib/data'

// Packed files (.gz) of the live app's data folder. JSON goes through lib/data. Both look the same from here.
const got = new Map<string, unknown>(), busy = new Map<string, Promise<void>>(), bad = new Set<string>(), subs = new Set<() => void>()
let tick = 0
const tell = () => { tick++; subs.forEach(f => f()) }, KEEP = 4, big: string[] = []

async function unpack(r: Response): Promise<unknown> {
  const b = new Uint8Array(await r.arrayBuffer())
  if (b[0] !== 31 || b[1] !== 139) return JSON.parse(new TextDecoder().decode(b)) // a server that unpacked it already
  return new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).json()
}
const gz = (p: string) => p.endsWith('.gz')
export function want(path: string): Promise<void> {
  if (!gz(path)) return wantJson(path)
  // of the commentaries, only the last books opened stay unpacked in memory
  if (path.startsWith('cm/')) { const i = big.indexOf(path); if (i >= 0) big.splice(i, 1); big.unshift(path); while (big.length > KEEP) got.delete(big.pop()!) }
  if (got.has(path)) return Promise.resolve()
  let p = busy.get(path)
  if (!p) {
    p = fetch(V3 + 'data/' + path).then(r => r.ok ? unpack(r) : Promise.reject(new Error(String(r.status))))
      .then(j => { got.set(path, j); bad.delete(path) }, () => { bad.add(path) }).finally(() => { busy.delete(path); tell() })
    busy.set(path, p)
  }
  return p
}
export const held = <T,>(p: string) => gz(p) ? got.get(p) as T | undefined : heldJson<T>(p)
export const isBad = (p: string) => gz(p) ? bad.has(p) : badJson(p)
export function retry(p: string) { if (!gz(p)) return againJson(p); bad.delete(p); void want(p); tell() }
// the file, or undefined while it loads
export function useFile<T>(path: string | null): T | undefined {
  const zip = !!path && gz(path), json = useData<T>(zip ? null : path)
  useSyncExternalStore(f => { subs.add(f); return () => subs.delete(f) }, () => tick)
  if (!zip) return json
  if (!got.has(path) && !busy.has(path) && !bad.has(path)) queueMicrotask(() => void want(path))
  return got.get(path) as T | undefined
}
