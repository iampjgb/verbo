import { useSyncExternalStore } from 'react'
import { toast } from '../ui/toast'

// The few things these pages remember, each in a small item of its own under the trial's prefix, in the live app's own shape:
// vnext-triv (score), vnext-money ({cur, w}: currency and own daily wage), vnext-units ('im'), vnext-harmlink (0)
const PRE = 'vnext-', subs = new Set<() => void>(), had = new Map<string, { s: string | null; v: unknown }>()
export function saved<T>(k: string): T | null {
  let s: string | null = null
  try { s = localStorage.getItem(PRE + k) } catch { /* no storage: as if nothing was saved */ }
  const h = had.get(k); if (h && h.s === s) return h.v as T | null
  let v: unknown = null; try { v = JSON.parse(s ?? 'null') } catch { /* unreadable */ }
  had.set(k, { s, v }); return v as T | null
}
export function save(k: string, v: unknown): boolean {
  let ok = true
  try { if (v === null) localStorage.removeItem(PRE + k); else localStorage.setItem(PRE + k, JSON.stringify(v)) } catch { ok = false; toast('Could not save. Try again.') }
  subs.forEach(f => f()); return ok
}
addEventListener('storage', e => { if (!e.key || e.key.startsWith(PRE)) subs.forEach(f => f()) })
export const useSaved = <T,>(k: string): T | null => useSyncExternalStore(f => { subs.add(f); return () => { subs.delete(f) } }, () => saved<T>(k))
