import { useSyncExternalStore } from 'react'

// a value outside the pages that redraws the pages that use it
export function box<T>(v: T) { const subs = new Set<() => void>(); return { get: () => v, set: (x: T) => { v = x; subs.forEach(f => f()) }, use: () => useSyncExternalStore(f => { subs.add(f); return () => { subs.delete(f) } }, () => v) } }
