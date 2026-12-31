import { useCallback, useEffect, useRef, type RefObject } from 'react'

// Turning a page, for every layout: the page follows the finger, its back shows while it curls, and it lies down or falls back on release.
// Keys, the wheel and a swipe up or down turn it by themselves. With Reduce Motion the page simply changes.
export type Dir = 1 | -1
export type Pages = {
  sc: RefObject<HTMLElement | null>
  copy: (sc: HTMLElement) => HTMLElement // the page as it looks now, for the paper that curls
  step: (dir: Dir) => { go: () => void; undo: () => void } | null // the page beside this one, null where the text ends. go and undo must change the page at once
  beyond?: (dir: Dir, ready: () => void) => boolean // there the chapter changes: ready when it's drawn, false when there is none
  still: () => boolean // false while a verse is picked or a drawer is open
  updown?: boolean // a swipe up or down turns too (nothing scrolls)
  moving?: (on: boolean) => void
}
type Leaf = { box: HTMLElement; front: HTMLElement; back: HTMLElement; shade: HTMLElement }
type Paper = { leaf: Leaf; W: number; H: number; cy: number }
type Pt = [number, number]
type Drag = { r: DOMRect; sx: number; sy: number; x0: number; cy: number; t: number; t0: number; lx: number; v: number; dir: Dir | 0; px: number; py: number; upDown?: boolean; undo?: () => void; calm: boolean }

const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches
const soft = () => { if (!calm()) navigator.vibrate?.(8) }
const css = (e: HTMLElement, x: Partial<CSSStyleDeclaration>) => { Object.assign(e.style, x); return e }

function ground(e: HTMLElement | null) {
  for (; e; e = e.parentElement) { const c = getComputedStyle(e).backgroundColor; if (c !== 'transparent' && c !== 'rgba(0, 0, 0, 0)') return c }
  return '#fff'
}
// the part of the page on one side of the fold, which goes through M at right angles to n
function half(W: number, H: number, n: Pt, M: Pt, side: 1 | -1) {
  const corners: Pt[] = [[0, 0], [W, 0], [W, H], [0, H]], far = (p: Pt) => side * ((p[0] - M[0]) * n[0] + (p[1] - M[1]) * n[1]), out: Pt[] = []
  corners.forEach((a, i) => {
    const b = corners[(i + 1) % 4], da = far(a), db = far(b)
    if (da >= 0) out.push(a)
    if (da * db < 0) { const t = da / (da - db); out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]) }
  })
  return out.length > 2 ? `polygon(${out.map(p => `${p[0]}px ${p[1]}px`).join(',')})` : 'polygon(0 0,0 0,0 0)'
}
// draws the paper with the point (W, cy) of its edge pulled to x, y. Paper doesn't stretch: the point stays within reach of both corners at the spine
function fold({ leaf, W, H, cy }: Paper, x: number, y: number): Pt {
  for (const top of [0, H]) { const reach = Math.hypot(W, cy - top), d = Math.hypot(x, y - top); if (d > reach) { x *= reach / d; y = top + (y - top) * reach / d } }
  const vx = W - x, vy = cy - y, len = Math.hypot(vx, vy) || .01, n: Pt = [vx / len, vy / len], M: Pt = [(W + x) / 2, (cy + y) / 2], k = M[0] * n[0] + M[1] * n[1]
  css(leaf.front, { clipPath: half(W, H, n, M, -1) })
  css(leaf.back, { clipPath: half(W, H, n, M, 1), transform: `matrix(${1 - 2 * n[0] ** 2},${-2 * n[0] * n[1]},${-2 * n[0] * n[1]},${1 - 2 * n[1] ** 2},${2 * k * n[0]},${2 * k * n[1]})` }) // seen in the mirror of the fold
  const a = Math.atan2(n[1], n[0]) + Math.PI / 2, wide = Math.abs(W * Math.sin(a)) + Math.abs(H * Math.cos(a)), at = wide / 2 + (M[0] - W / 2) * n[0] + (M[1] - H / 2) * n[1]
  css(leaf.shade, { background: `linear-gradient(${a * 180 / Math.PI}deg, transparent ${at - 2}px, rgba(0,0,0,.22) ${at}px, rgba(255,255,255,.25) ${at + 18}px, rgba(0,0,0,.08) ${at + 70}px, transparent ${at + 120}px)` })
  return [x, y]
}
function paper(front: HTMLElement, W: number, H: number, bg: string): Leaf {
  const px = { position: 'absolute', left: '0', top: '0', width: W + 'px', height: H + 'px' }, el = () => document.createElement('div')
  for (const e of [front, ...front.querySelectorAll('[id]')]) e.removeAttribute('id') // a copy is only a picture: nothing may find it
  for (const e of [front, ...front.querySelectorAll('[data-go],[data-reader],[data-at],[data-ch]')]) for (const k of ['go', 'reader', 'at', 'ch', 'x']) delete (e as HTMLElement).dataset[k]
  css(front, { ...px, right: 'auto', bottom: 'auto', margin: '0', overflow: 'hidden', background: bg })
  const ink = css(front.cloneNode(true) as HTMLElement, { opacity: '.16' }), shade = css(el(), { position: 'absolute', inset: '0' })
  const back = css(el(), { ...px, transformOrigin: '0 0', background: bg, filter: 'drop-shadow(0 0 12px rgba(0,0,0,.25))' }), box = css(el(), { position: 'absolute', inset: '0', overflow: 'hidden', pointerEvents: 'none' })
  back.append(ink, shade); box.append(front, back); box.setAttribute('aria-hidden', 'true'); box.inert = true; box.dataset.leaf = ''
  return { box, front, back, shade }
}
// the click that ends a swipe opens nothing
function eat(ms: number) {
  const f = (e: Event) => { e.stopPropagation(); e.preventDefault() }
  addEventListener('click', f, true); setTimeout(() => removeEventListener('click', f, true), ms)
}
const eatNext = () => { const done = () => { removeEventListener('pointerup', done, true); removeEventListener('pointercancel', done, true); eat(350); none() }; addEventListener('pointerup', done, true); addEventListener('pointercancel', done, true) }
const none = () => { getSelection()?.removeAllRanges(); setTimeout(() => getSelection()?.removeAllRanges()) } // in Safari a mouse that pulls the page picks words on its way
const words = () => !!String(getSelection() ?? '').trim()

export function useTurn(pages: Pages): (dir: Dir) => void {
  const P = useRef(pages), busy = useRef(false), box = useRef<HTMLElement | null>(null); P.current = pages
  const on = useCallback((x: boolean) => { busy.current = x; P.current.moving?.(x) }, [])
  const off = useCallback(() => { box.current?.remove(); box.current = null; on(false) }, [on])
  // the paper lies exactly over the page
  const lay = useCallback((sc: HTMLElement) => {
    const W = sc.offsetWidth, H = sc.offsetHeight, bg = ground(sc), make = () => paper(P.current.copy(sc), W, H, bg), leaf = make()
    css(leaf.box, { inset: 'auto', left: sc.offsetLeft + 'px', top: sc.offsetTop + 'px', width: W + 'px', height: H + 'px', zIndex: '5' })
    box.current = leaf.box; sc.parentElement!.append(leaf.box); on(true)
    // back a page: the old one lies still and the new one is folded over it from the left
    return { leaf, W, H, make, over: () => { const n = make(); leaf.back.style.display = 'none'; leaf.box.append(n.box); return n } }
  }, [on])

  const turn = useCallback((dir: Dir) => {
    const sc = P.current.sc.current
    if (!sc || busy.current) return
    const s = P.current.step(dir)
    if (calm() || document.hidden) { if (s) s.go(); else P.current.beyond?.(dir, () => {}); return }
    const { leaf, W, H, over } = lay(sc), m: Paper = { leaf, W, H, cy: H * .8 }
    if (dir > 0) fold(m, W - 1, m.cy); else leaf.back.style.display = 'none'
    let ran = false
    const play = () => {
      if (ran || box.current !== leaf.box) return
      ran = true
      if (dir < 0) { m.leaf = over(); fold(m, 1 - W, m.cy) }
      const t0 = performance.now(), from = dir * (W - 1)
      const frame = (t: number) => {
        const k = Math.max(0, Math.min(1, (t - t0) / 360)), q = k < .5 ? 2 * k * k : 1 - (2 - 2 * k) ** 2 / 2
        fold(m, from - 2 * from * q, m.cy - Math.sin(q * Math.PI) * H * .12)
        if (box.current !== leaf.box) return
        if (k < 1) requestAnimationFrame(frame); else off()
      }
      requestAnimationFrame(frame); setTimeout(() => { if (box.current === leaf.box) off() }, 1500)
    }
    if (s) { s.go(); play() } else if (P.current.beyond?.(dir, play)) setTimeout(play, 700); else off()
  }, [lay, off])

  useEffect(() => {
    const sc = P.current.sc.current
    if (!sc) return
    let g: Drag | null = null, m: Paper | null = null, at: Pt = [0, 0], up = false
    const point = (e: PointerEvent) => { if (!g) return; const W = sc.offsetWidth, x = e.clientX - g.r.left; g.px = g.dir < 0 ? 2 * x - W : x - (g.x0 - W) * (x / g.x0); g.py = e.clientY - g.r.top }
    const start = (e: PointerEvent) => {
      if (!e.isPrimary && g && !g.dir) { g = null; return } // a second finger: the page is being made larger, not turned
      if (g || busy.current || !e.isPrimary || e.button > 0 || !P.current.still() || (e.target as HTMLElement).closest('input,textarea,select,[contenteditable="true"]')) return
      for (let t = e.target as HTMLElement | null; t && t !== sc; t = t.parentElement) if (t.scrollWidth > t.clientWidth + 4 && /auto|scroll/.test(getComputedStyle(t).overflowX)) return // it moves sideways by itself
      const c = calm(); if (c && (e.pointerType === 'mouse' || e.clientX < 24 || e.clientX > innerWidth - 24)) return
      const r = sc.getBoundingClientRect(), x = e.clientX - r.left
      g = { r, sx: e.clientX, sy: e.clientY, x0: Math.max(40, x), cy: e.clientY - r.top, t: e.timeStamp, t0: e.timeStamp, lx: e.clientX, v: 0, dir: 0, px: 0, py: 0, calm: c }; up = false; m = null
    }
    const move = (e: PointerEvent) => {
      if (!g || up || !e.isPrimary || g.calm) return
      const dx = e.clientX - g.sx, dy = e.clientY - g.sy, P_ = P.current
      g.v = (e.clientX - g.lx) / Math.max(1, e.timeStamp - g.t); g.lx = e.clientX; g.t = e.timeStamp
      if (g.dir) { point(e); if (m) at = fold(m, g.px, g.py); return }
      if (g.upDown || (Math.abs(dy) > 12 && Math.abs(dy) > Math.abs(dx))) {
        if (!P_.updown) { g = null; return }
        g.upDown = true
        if (Math.abs(dy) > 36) { g = null; if (words()) return; soft(); eatNext(); turn(dy < 0 ? 1 : -1) }
        return
      }
      if (Math.abs(dx) < 10 || Math.abs(dx) < Math.abs(dy) * 1.2) return
      const dir = dx < 0 ? 1 : -1, s = P_.step(dir)
      if (!s) { if (Math.abs(dx) < 44) return; g = null; getSelection()?.removeAllRanges(); eatNext(); turn(dir); return } // into the next chapter
      g.dir = dir; g.undo = s.undo; getSelection()?.removeAllRanges(); point(e)
      const L = lay(sc); s.go(); m = { leaf: dir < 0 ? L.over() : L.leaf, W: L.W, H: L.H, cy: g.cy }; at = fold(m, g.px, g.py)
    }
    const end = (e: PointerEvent) => {
      if (!g || up || !e.isPrimary) return
      if (g.calm) { // no curl to follow: a clear swipe changes the page
        const dx = e.clientX - g.sx, dy = e.clientY - g.sy, quick = e.timeStamp - g.t0 <= 700 && e.type === 'pointerup'; g = null
        if (!quick || words()) return
        if (P.current.updown && Math.abs(dy) > 50 && Math.abs(dy) > 1.5 * Math.abs(dx)) { eat(400); turn(dy < 0 ? 1 : -1) } else if (Math.abs(dx) >= 70 && Math.abs(dx) >= 2 * Math.abs(dy)) { eat(400); turn(dx < 0 ? 1 : -1) }
        return
      }
      if (!g.dir || !m) { g = null; return }
      up = true; soft(); eat(400); none()
      const d = g, p = m, mine = box.current, turned = d.dir > 0 ? d.px < p.W * .55 || d.v < -.4 : d.px > -p.W * .2 || d.v > .4, to = (d.dir > 0) === turned ? -p.W : p.W, [x, y] = at, t0 = performance.now()
      const frame = (t: number) => {
        const k = Math.max(0, Math.min(1, (t - t0) / 320)), q = 1 - (1 - k) ** 3
        if (box.current !== mine) { g = null; return }
        fold(p, x + (to - x) * q, y + (p.cy - y) * q)
        if (k < 1) return void requestAnimationFrame(frame)
        if (!turned) d.undo?.()
        setTimeout(() => { if (box.current === mine) off(); g = null }, turned ? 0 : 90)
      }
      requestAnimationFrame(frame)
    }
    const pick = (e: Event) => { if (g?.dir) e.preventDefault() }
    sc.addEventListener('pointerdown', start); document.addEventListener('pointermove', move); document.addEventListener('pointerup', end); document.addEventListener('pointercancel', end); document.addEventListener('selectstart', pick)
    return () => { sc.removeEventListener('pointerdown', start); document.removeEventListener('pointermove', move); document.removeEventListener('pointerup', end); document.removeEventListener('pointercancel', end); document.removeEventListener('selectstart', pick); if (box.current) off() }
  }, [lay, off, turn])
  return turn
}
