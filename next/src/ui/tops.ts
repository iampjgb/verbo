import { calm } from './move'
import { under } from '../lib/nav'

// Pages keep the place they were scrolled to: another tab and back, or Back from a page opened from them. Books and the reader keep their own place
const tops = new Map<string, number>(), OWN = /^(read|player|note-|margin(\/|$)|library\/(cm|bk|own|maps?|classic)(\/|$))/
let busy = 0
const owner = new WeakMap<Element, string>()
const big = (e: Element) => { const m = document.querySelector('main'); return !!m && m.contains(e) && !e.closest('[role=dialog],dialog') && e.clientHeight > m.clientHeight * .4 }
const main = () => [...document.querySelectorAll('main .overflow-y-auto')].find(big)
export function startTops() {
  // a page is kept under the address it was shown for: while the next page slides in over it, the address is already the next one's
  const f = (e: Event) => {
    const t = e.target as Element; if (busy || !(t instanceof HTMLElement) || !/auto|scroll/.test(getComputedStyle(t).overflowY) || !big(t)) return
    const k = decodeURIComponent(under().slice(1)), o = owner.get(t); if (o === undefined) { if (document.documentElement.dataset.mv) return; owner.set(t, k) } else if (o !== k) return
    if (!OWN.test(k)) tops.set(k, t.scrollTop)
  }
  document.addEventListener('scroll', f, { capture: true, passive: true }); return () => document.removeEventListener('scroll', f, true)
}
export function topOf(k: string) {
  const e0 = main(); if (e0) owner.set(e0, k)
  const y = OWN.test(k) ? 0 : tops.get(k) ?? 0, me = ++busy; if (y < 5) { busy = 0; return }
  const stop = () => { if (busy === me) busy = 0 }, put = () => { if (busy !== me) return; const e = main(); if (e) owner.set(e, k); if (e && Math.abs(e.scrollTop - y) > 4) e.scrollTop = y }
  // the page fills in steps. A touch, the wheel or a key says that the person goes on from here
  for (const t of ['pointerdown', 'wheel', 'keydown']) addEventListener(t, stop, { once: true, capture: true, passive: true })
  queueMicrotask(put); requestAnimationFrame(put); for (const d of [0, 80, 250, 600]) setTimeout(put, d); setTimeout(stop, 700)
}
export function toTop() { const e = main(); if (e && e.scrollTop > 4) e.scrollTo({ top: 0, behavior: calm() ? 'auto' : 'smooth' }) }
