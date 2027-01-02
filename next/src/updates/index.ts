import { useSyncExternalStore } from 'react'
import { toast } from '../ui/toast'

// A new version of the trial: found by the offline worker, shown as a notice, put on with one tap. Afterwards the same page is open again.
declare const __BUILD__: string
export const BUILD = __BUILD__ // the number of this version, from whatsnew.json
export type Version = { v: string; date?: string; title: string; items: string[] }
type St = { run: string; list: Version[]; ready: boolean; hide: boolean; busy: boolean; working: boolean }
let s: St = { run: BUILD, list: [], ready: false, hide: false, busy: false, working: false }
const subs = new Set<() => void>(), put = (x: Partial<St>) => { s = { ...s, ...x }; subs.forEach(f => f()) }
export const useUpdate = () => useSyncExternalStore(f => { subs.add(f); return () => { subs.delete(f) } }, () => s)
export const later = () => put({ hide: true })
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
export const day = (d = '') => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(d); return m ? `${MONTHS[+m[2] - 1]} ${+m[3]}, ${m[1]}` : '' }
export const named = (v: string) => { const m = /\d+/.exec(v); return m ? `Version ${m[0]}` : v }

const news = () => fetch('whatsnew.json', { cache: 'no-store' }).then(r => r.ok ? r.json() : null).then(j => { if (Array.isArray(j?.versions)) put({ list: (j.versions as Version[]).filter(x => x?.v && x.title && Array.isArray(x.items)).slice(0, 30) }) }).catch(() => {})
let reg: ServiceWorkerRegistration | undefined
const ready = () => { if (!s.ready) { put({ ready: true }); void news() } }
// which version is running is asked from the worker itself: it can be older than the page
const ask = () => { const c = navigator.serviceWorker?.controller; if (!c) return; const m = new MessageChannel(); m.port1.onmessage = e => { const v = (e.data as { version?: string })?.version; if (v && v !== s.run) put({ run: v }) }; c.postMessage({ type: 'version' }, [m.port2]) }
const follow = (w: ServiceWorker | null, then?: () => void) => w?.addEventListener('statechange', () => { if (w.state === 'installed' && navigator.serviceWorker.controller) { ready(); then?.() } })
export async function look(byHand = false) {
  const say = (m: string) => { if (byHand) toast(m) }
  if (byHand && s.busy) return; if (!navigator.onLine) return say('You are offline. Try again when you are connected.')
  if (byHand) { put({ busy: true, hide: false }); void news() }
  try {
    reg ??= await navigator.serviceWorker?.getRegistration(); if (!reg) return say('You are up to date')
    if (reg.waiting && navigator.serviceWorker.controller) { ready(); return say('A new version is ready.') }
    await reg.update().catch(() => {}); const w = reg.installing
    if (w && !reg.waiting) await new Promise<void>(ok => { const t = setTimeout(ok, 8000), end = () => { if (w.state !== 'installing') { clearTimeout(t); ok() } }; w.addEventListener('statechange', end); end() })
    if (reg.waiting && navigator.serviceWorker.controller) { ready(); say('A new version is ready.') } else say('You are up to date')
  } catch { say('You are up to date') } finally { if (byHand) put({ busy: false }) }
}
const BACK = 'vnext-updated'
export function apply() {
  if (s.working) return; put({ working: true })
  try { sessionStorage.setItem(BACK, JSON.stringify({ t: Date.now(), top: document.querySelector('[data-page] [data-body]')?.scrollTop ?? 0 })) } catch { /* it opens at the top then */ }
  let gone = false; const go = () => { if (!gone) { gone = true; location.reload() } }
  // a worker that doesn't change over is taken off, but only when the site can be reached: without it nothing opens offline
  const fresh = () => { if (gone) return; gone = true; void fetch(location.pathname, { method: 'HEAD', cache: 'no-store' }).then(r => r.ok, () => false).then(ok => reg && ok ? reg.unregister() : null).catch(() => {}).then(() => location.reload()); setTimeout(() => location.reload(), 6000) }
  navigator.serviceWorker.addEventListener('controllerchange', go)
  const skip = (w: ServiceWorker) => { w.postMessage('skipWaiting'); setTimeout(fresh, 3500) }
  if (reg?.waiting) skip(reg.waiting); else if (reg?.installing) { const w = reg.installing; w.addEventListener('statechange', () => { if (w.state === 'installed') skip(w); else if (w.state === 'redundant') go() }); setTimeout(fresh, 12000) } else go()
}
export function startUpdates(about: () => void) {
  void news()
  try { const d = JSON.parse(sessionStorage.getItem(BACK) || 'null') as { t: number; top: number } | null; sessionStorage.removeItem(BACK); if (d && Date.now() - d.t < 120000) setTimeout(() => { const b = document.querySelector('[data-page] [data-body]'); if (b && d.top) b.scrollTop = d.top; toast('Updated. You are back where you were.', { label: 'What’s new', go: about }) }, 700) } catch { /* unreadable */ }
  if (!('serviceWorker' in navigator)) return
  void navigator.serviceWorker.ready.then(r => { reg = r; if (r.waiting && navigator.serviceWorker.controller) ready(); r.addEventListener('updatefound', () => follow(r.installing)); ask(); void look() }).catch(() => {})
  navigator.serviceWorker.addEventListener('controllerchange', ask); document.addEventListener('visibilitychange', () => { if (!document.hidden) void look() }); setInterval(() => void look(), 3600000)
}
