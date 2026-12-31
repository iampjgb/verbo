import type { Geo } from './geo'

// The leaf that turns (the live app's nbkFlip, in a simpler form): a still picture of the open pages lies over the notebook while the
// page under it changes. The half that turns swings round the fold and follows the finger; its back is empty paper. With less motion, none.
export type Leaf = { set: (p: number) => void; end: (yes: boolean, done?: () => void) => void; stop: () => void }
export function flip(page: HTMLElement, g: Geo, d: 1 | -1, paper: string): Leaf | null {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || page.getElementsByTagName('*').length > 5000) return null
  const art = page.querySelector<HTMLElement>(':scope > .nbk'), body = page.querySelector<HTMLElement>('.nbk-body'); if (!art || !body) return null
  const snap = (bare: boolean) => {
    const z = document.createElement('div'); z.className = 'nbk-sn'; z.style.width = g.w + 'px'; z.append(art.cloneNode(true))
    if (bare) return z
    const c = body.cloneNode(true) as HTMLElement, cs = getComputedStyle(body), r = body.getBoundingClientRect(), R = page.getBoundingClientRect()
    c.querySelectorAll('[contenteditable]').forEach(x => x.removeAttribute('contenteditable')); c.querySelectorAll('[id]').forEach(x => x.removeAttribute('id'))
    c.querySelectorAll('input').forEach((x, i) => { x.value = body.querySelectorAll('input')[i]?.value ?? '' })
    c.style.position = 'absolute'; c.style.left = cs.left; c.style.top = r.top - R.top + 'px'; c.style.transform = cs.transform; c.style.clipPath = cs.clipPath
    z.append(c); return z
  }
  const W = document.createElement('div'); W.className = 'nbk-w'; W.setAttribute('aria-hidden', 'true')
  const half = (n: HTMLElement, x: number, w: number, o: string) => { const h = document.createElement('div'); h.className = 'nbk-h'; n.style.left = -x + 'px'; n.style.clipPath = `inset(0 ${g.w - x - w}px 0 ${x}px)`; h.style.left = x + 'px'; h.style.width = w + 'px'; h.style.transformOrigin = o; h.append(n, document.createElement('i')); return h }
  const back = (h: HTMLElement) => { const b = document.createElement('div'); b.className = 'nbk-bk'; b.style.background = paper; h.append(b) }
  const fold = g.two ? g.bx + g.W : g.bx
  let leaf: HTMLElement, from = 0, to = -180
  if (g.two) {
    // forward: the right page swings over to the left; back: the left page swings over to the right
    const x = d > 0 ? fold : g.bx, sx = d > 0 ? g.bx : fold
    W.append(half(snap(false), sx, g.W, 'center'))
    leaf = half(snap(false), x, g.W, d > 0 ? 'left center' : 'right center'); back(leaf); if (d < 0) to = 180
  } else if (d > 0) {
    leaf = half(snap(false), g.bx, g.bw, 'left center'); back(leaf) // the page lifts away to the left
  } else {
    W.append(half(snap(false), g.bx, g.bw, 'center')) // the page there stays until the one before it comes back over it
    leaf = half(snap(true), g.bx, g.bw, 'left center'); from = -180; to = 0
  }
  leaf.style.zIndex = '1'; W.append(leaf); page.append(W)
  let p = 0, raf = 0, over = false
  const shade = leaf.querySelector<HTMLElement>(':scope > i')!; shade.style.background = 'linear-gradient(90deg, rgba(0,0,0,.18), transparent 60%)'
  const show = () => { const a = from + (to - from) * p; leaf.style.transform = `rotateY(${a}deg)`; shade.style.opacity = String(Math.sin(Math.min(1, p) * Math.PI) * .9) }
  const stop = () => { if (over) return; over = true; cancelAnimationFrame(raf); W.remove() }
  show()
  return {
    set: (v: number) => { p = Math.max(0, Math.min(1, v)); show() },
    stop,
    end: (yes: boolean, done?: () => void) => {
      const goal = yes ? 1 : 0, start = p, T = (g.two ? 560 : 430) * Math.max(.25, Math.abs(goal - start)), t0 = performance.now()
      const step = (t: number) => { if (over) return; const k = Math.min(1, (t - t0) / T), e = 1 - Math.pow(1 - k, 3); p = start + (goal - start) * e; show(); if (k < 1) raf = requestAnimationFrame(step); else { stop(); done?.() } }
      raf = requestAnimationFrame(step)
    },
  }
}
