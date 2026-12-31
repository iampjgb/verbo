import { flushSync } from 'react-dom'

// How one screen gives way to the next, as in the live app (mvPage, slideNav), 320 ms. The browser takes a picture of the old screen and moves it against the new one, so nothing is ever drawn twice
//   r, l: the next or an earlier tab · in, out: a page opened, or gone back from · up, down: a page for making something
//   rise: to Search, whose box rises out of its icon in the row
export type Kind = 'rise' | 'r' | 'l' | 'in' | 'out' | 'up' | 'down' | ''
type VT = { skipTransition(): void; ready: Promise<void>; finished: Promise<void> }
type Doc = { startViewTransition?: (f: () => unknown) => VT }
const h = document.documentElement, EASE = 'cubic-bezier(.32,.72,0,1)'
let on: VT | null = null
const can = 'startViewTransition' in document
export const calm = () => document.hidden || matchMedia('(prefers-reduced-motion: reduce)').matches
function start(f: () => unknown, kind: string): VT {
  on?.skipTransition(); h.dataset.mv = kind
  const v = on = (document as unknown as Doc).startViewTransition!.call(document, f), end = () => { if (on === v) { on = null; delete h.dataset.mv; delete h.dataset.mvall } }
  v.ready.catch(() => {}); v.finished.then(end, end); return v
}
// a part that is opened for the first time is still on its way: wait for it a moment, so the page that slides in isn't empty
const here = () => new Promise<void>(ok => { let n = 0; const f = () => { if (!document.querySelector('[data-opening]') || n++ > 25) ok(); else setTimeout(f, 16) }; f() })
// all: the row of tabs moves with the page, because the other page has none
export function move(kind: Kind, run: () => void, all = false) {
  if (!kind || calm()) return run()
  if (!can) { // older iPhones: only the new page slides in
    run(); const m = document.querySelector('main'), y = kind === 'up'
    if (kind !== 'down' && kind !== 'rise') requestAnimationFrame(() => m?.animate([{ transform: y ? 'translateY(100%)' : `translateX(${kind === 'r' || kind === 'in' ? 100 : kind === 'l' ? -100 : -28}%)` }, { transform: 'none' }], { duration: 320, easing: EASE })); return
  }
  h.toggleAttribute('data-mvall', all)
  start(() => { flushSync(run); return here() }, kind)
}

// ---------- tabs and chips inside a page or a drawer (tabWire): what stands below them slides to the side of the choice, and the mark glides
// A row of choices takes part with data-slide; data-slide="mark" only glides the mark
const N = 6
let pass = false
const below = (r: Element) => { const y = r.getBoundingClientRect().bottom - 8, a: HTMLElement[] = []; for (let n = r.nextElementSibling as HTMLElement | null; n; n = n.nextElementSibling as HTMLElement | null) if (n.offsetHeight && n.getBoundingClientRect().top >= y && !/absolute|fixed/.test(getComputedStyle(n).position)) a.push(n); return a.slice(0, N) }
export function tabWire(felt: (b: Element) => void) {
  const css = document.createElement('style'); document.head.append(css)
  document.addEventListener('click', e => {
    if (pass || calm() || !can) return
    const b = (e.target as Element).closest?.('button'), list = b?.closest<HTMLElement>('[data-slide]'); if (!b || b.disabled || !list) return
    const all = () => [...list.querySelectorAll<HTMLElement>('button[aria-pressed],button[aria-selected]')], sel = (x: Element) => x.getAttribute('aria-pressed') === 'true' || x.getAttribute('aria-selected') === 'true'
    const was = all(), i1 = was.indexOf(b), i0 = was.findIndex(sel); if (i0 < 0 || i1 < 0 || i0 === i1) return
    e.stopImmediatePropagation(); e.preventDefault(); felt(b)
    const dir = i1 > i0 ? 1 : -1, r0 = was[i0].getBoundingClientRect(), l0 = list.getBoundingClientRect(), x0 = r0.left - l0.left + list.scrollLeft
    let root: Element = list, old: HTMLElement[] = []
    if (list.dataset.slide !== 'mark') for (let k = 0; k < 6; k++) { old = below(root); if (old.length || !root.parentElement || root.parentElement.matches('main, dialog, [data-reader]')) break; root = root.parentElement }
    // only the part of the panel that can be seen: what is scrolled away must not come out over the rest of the page
    const clip = (l: HTMLElement[]) => { let s = root.parentElement; while (s && !/auto|scroll|hidden|clip/.test(getComputedStyle(s).overflowY)) s = s.parentElement; const q = (s ?? h).getBoundingClientRect(), top = Math.max(q.top, root.getBoundingClientRect().bottom - 8); return l.map((x, i) => { const r = x.getBoundingClientRect(); return `::view-transition-group(vp${i}){clip-path:inset(${Math.max(0, top - r.top)}px 0 ${Math.max(0, r.bottom - Math.min(q.bottom, innerHeight))}px 0)}` }) }
    const name = (l: HTMLElement[], n: boolean) => l.forEach((x, i) => { x.style.viewTransitionName = n ? 'vp' + i : '' }); let now: HTMLElement[] = []
    const cut = clip(old); name(old, true)
    const v = start(() => {
      name(old, false); pass = true; try { flushSync(() => b.click()) } finally { pass = false }
      if (!list.isConnected) return
      now = old.length ? below(root) : []; name(now, true); const c = clip(now); css.textContent = Array.from({ length: Math.max(cut.length, c.length) }, (_, i) => `::view-transition-group(vp${i}){animation:none}` + (c[i] ?? cut[i])).join('')
      const nb = all().find(sel), cs = nb && getComputedStyle(nb); if (!nb || !cs || list.matches('[data-slide=chips]') || /, 0\)$|transparent/.test(cs.backgroundColor)) return
      const r1 = nb.getBoundingClientRect(), l1 = list.getBoundingClientRect(); if (Math.abs((r1.top - l1.top) - (r0.top - l0.top)) > 3) return
      const x1 = r1.left - l1.left + list.scrollLeft, g = document.createElement('i'), keep = list.style.cssText, T = { duration: 320, easing: EASE, fill: 'both' as const }; g.setAttribute('aria-hidden', 'true')
      if (getComputedStyle(list).position === 'static') list.style.position = 'relative'; list.style.isolation = 'isolate'
      g.style.cssText = `position:absolute;left:0;top:${r1.top - l1.top}px;height:${r1.height}px;width:${r1.width}px;z-index:-1;pointer-events:none;background:${cs.backgroundColor};border-radius:${cs.borderRadius};box-shadow:${cs.boxShadow}`; list.append(g)
      g.animate([{ transform: `translateX(${x0}px)`, width: r0.width + 'px' }, { transform: `translateX(${x1}px)`, width: r1.width + 'px' }], T); nb.animate([{ backgroundColor: 'transparent', boxShadow: 'none' }, { backgroundColor: 'transparent', boxShadow: 'none' }], { duration: 320 })
      setTimeout(() => { g.remove(); list.style.cssText = keep }, 330)
    }, 'tab')
    v.ready.then(() => {
      const T = (n: number, k: 'old' | 'new') => ({ duration: 320, easing: EASE, fill: 'both' as const, pseudoElement: `::view-transition-${k}(vp${n})` })
      old.forEach((_, i) => h.animate([{ transform: 'none' }, { transform: `translateX(${-100 * dir}%)` }], T(i, 'old'))); now.forEach((_, i) => h.animate([{ transform: `translateX(${100 * dir}%)` }, { transform: 'none' }], T(i, 'new')))
    }).catch(() => {})
    const end = () => { name(old, false); name(now, false); if (!on) css.textContent = '' }; v.finished.then(end, end)
  }, true)
}
