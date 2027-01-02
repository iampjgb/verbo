import { useEffect, useLayoutEffect, useRef, useState, type PointerEvent as PE, type RefObject } from 'react'
import { createPortal } from 'react-dom'
import { toast } from '../ui/toast'
import { CW, GAP, TW, color, newId, path, rub, box, type Line, type Mark, type Rec } from './core'
import { pw, type MbPrefs } from './db'

// Write big, as in the live app (bigOpen, bigPanel, bigDraw and the rest): a strip at the bottom of the screen to write in with the whole hand,
// and a box on the page where the writing lands small. The box can be dragged, sized by its corner and turned by its round handle;
// the strip can be dragged by its top and sized by its corner. When a stroke reaches the shaded end of the strip, the box moves on along the line,
// and at the end of the room a new line starts under the first
type Dm = { L: number; R: number; M: number; X1: number; X2: number; x0: number; y0: number; W: number; H: number }
type B0 = { i: number; x: number; y: number; w: number; h: number; r: number; ac: number; cx: number; cy: number; f: number; S: [number, number]; bw: number; t: number; on: boolean; dn: boolean; ho: boolean }
export type BigAt = { i: number; x: number; y: number }
const Ic = ({ d, z = 20 }: { d: string; z?: number }) => <svg width={z} height={z} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{d.split('|').map((x, i) => <path key={i} d={x} />)}</svg>
const step = (s: Mark) => s.q ? 3 : 2

export function Big({ at, rec, D, K, P, mid, theme, view, put, pref, close, full }: {
  at: BigAt; rec: Rec; D: Dm; K: number; P: MbPrefs; mid: boolean; theme: string; view: RefObject<HTMLDivElement | null>
  put: (i: number, z: Mark[]) => void; pref: (o: Partial<MbPrefs>) => void; close: () => void; full: (i: number, y: number, lf: boolean) => void
}) {
  const [, redraw] = useState(0), draw = () => redraw(n => n + 1)
  const B = useRef<B0>({ i: at.i, x: at.x - 3, y: at.y, w: 72, h: 32, r: 0, ac: at.x + 7, cx: NaN, cy: NaN, f: 1, S: [0, 0], bw: 0, t: 0, on: false, dn: false, ho: false }).current
  const pan = useRef<HTMLDivElement>(null), strip = useRef<HTMLDivElement>(null), svg = useRef<SVGSVGElement>(null), bx = useRef<HTMLDivElement>(null)
  const [live, setLive] = useState<Mark | null>(null), [rubbed, setRubbed] = useState<Mark[] | null>(null), [host, setHost] = useState<HTMLElement | null>(null)
  const recRef = useRef(rec); recRef.current = rec
  const ink = () => recRef.current.ink[B.i] ?? []
  const blank = () => !!recRef.current.bl[B.i]
  const kRef = useRef(K); kRef.current = K

  // ---- where the box may be, and its size from the strip's shape
  const U = (): [number, number] => { const a = B.r * Math.PI / 180, z = (v: number) => Math.abs(v) < 1e-9 ? 0 : v; return [z(Math.cos(a)), z(Math.sin(a))] }
  const area = (): [number, number] => { const l = 5 - D.x0, r = D.W - D.x0 - 5, c = B.ac
    return blank() ? [l, r] : mid ? (c < D.X1 ? [-4, CW + 4] : c > D.X2 - GAP ? [D.X2 - 4, D.X2 + CW + 4] : [D.X1 + 2, D.X2 - GAP - 2]) : c > TW + GAP ? [TW + GAP + 3, r] : c < -GAP ? [l, -GAP - 3] : [-4, TW + 6] }
  const size = () => { const S = svg.current, W = S?.clientWidth || 340, H = S?.clientHeight || 150, A = area(), u = U().map(Math.abs), a = H / W
    B.w = Math.max(16, Math.min(B.bw || P.bw || (H < 130 ? 90 : 72), (A[1] - A[0]) / (u[0] + a * u[1]), (D.H - 6) / (u[1] + a * u[0]))); B.h = B.w * a; B.f = W / B.w }
  const reg = (page?: boolean) => { const u = U().map(Math.abs), A = page ? [5 - D.x0, D.W - D.x0 - 5] : area(), ex = (B.w * u[0] + B.h * u[1]) / 2, ey = (B.w * u[1] + B.h * u[0]) / 2; return [A[0] + ex, 3 - D.y0 + ey, A[1] - ex, D.H - D.y0 - 3 - ey] }
  const to = (x: number, y: number, page?: boolean) => { const R = reg(page); B.cx = Math.max(R[0], Math.min(R[2], x)); B.cy = Math.max(R[1], Math.min(R[3], y)); B.x = B.cx - B.w / 2; B.y = B.cy - B.h / 2; handleSide(); draw() }
  // the round handle stands outside the page: it goes to the other side of the box
  const handleSide = () => { if (B.ho) return; const u = U(), d = B.h / 2 + 34 * Math.min(2, 1 / kRef.current), x = B.cx + u[1] * d, y = B.cy - u[0] * d; B.dn = x < 8 - D.x0 || x > D.W - D.x0 - 8 || y < 8 - D.y0 || y > D.H - D.y0 - 8 }
  const moveTo = (x?: number, y?: number) => { if (x != null) B.ac = x + 10; if (isNaN(B.cx)) { B.cx = B.x + B.w / 2; B.cy = B.y + B.h / 2 } size(); to(x == null ? B.cx : x + B.w / 2, y == null ? B.cy : y + B.h / 2); see() }
  const home = () => { B.S = [B.cx, B.cy] }
  // the part of the screen the box can be seen in: between the top bar and the writing bar, and clear of the strip
  const free = (): [number, number] => {
    const v = view.current!.getBoundingClientRect(), wb = document.querySelector('[role=toolbar][aria-label="Writing tools"]')?.getBoundingClientRect(), r = bx.current?.getBoundingClientRect(), p = pan.current?.getBoundingClientRect()
    let lo = v.top + 12, hi = (wb && wb.top > v.top + v.height / 2 ? Math.min(v.bottom, wb.top) : v.bottom) - 14
    if (r && p && r.right > p.left && r.left < p.right) { if (p.top - 14 - lo >= hi - p.bottom - 12) hi = p.top - 14; else lo = p.bottom + 12 }
    return [lo, hi]
  }
  const see = () => requestAnimationFrame(() => { const e = bx.current, v = view.current; if (!e || !v) return; const r = e.getBoundingClientRect(), q = v.getBoundingClientRect(), [lo, hi] = free()
    if (r.bottom > hi) v.scrollTop += r.bottom - hi + 30; else if (r.top < lo) v.scrollTop -= lo - r.top + 30
    if (r.right > q.right - 4) v.scrollLeft += r.right - q.right + 14; else if (r.left < q.left + 4) v.scrollLeft -= q.left - r.left + 14 })
  const line = () => { const u = U(), n: [number, number] = [B.S[0] - u[1] * B.h * .82, B.S[1] + u[0] * B.h * .82], R = reg(), out = (q: number[]) => Math.max(R[0] - q[0], q[0] - R[2], R[1] - q[1], q[1] - R[3], 0), z = out(n)
    clearTimeout(B.t); if (z > B.h * .1 && z > out(B.S) + .01) { toast(B.r ? 'There is no room for another line this way' : 'This is the bottom of the page'); return }
    B.S = n; to(n[0], n[1]); see() }
  const run = (d: number) => { const u = U(), R = reg(); let t = 1e9; [0, 1].forEach(i => { const v = u[i] * d, c = i ? B.cy : B.cx; if (Math.abs(v) > .001) t = Math.min(t, ((v > 0 ? R[i + 2] : R[i]) - c) / v) }); return Math.max(0, t) }
  const goBy = (d: number) => { const u = U(); to(B.cx + u[0] * d, B.cy + u[1] * d); see() }
  const stepOn = (d: number) => { clearTimeout(B.t); goBy(d * Math.min(B.w * .5, run(d))) }
  // a stroke that ends in the shaded part: after a short rest the box moves on, and at the end of the room the next line starts
  const goOn = (s: Mark) => { const u = U(), k = step(s); clearTimeout(B.t); let m = -1e9; for (let i = 0; i < s.p.length; i += k) m = Math.max(m, (s.p[i] - B.cx) * u[0] + (s.p[i + 1] - B.cy) * u[1]); m += B.w / 2 + s.w / 2; if (m < B.w * .74) return
    B.t = window.setTimeout(() => { if (B.on) return; const t = run(1); if (t <= 1) line(); else goBy(Math.min(t, m - B.w * .12)) }, run(1) <= 1 ? 950 : 650) }
  const turn = (r0: number) => { clearTimeout(B.t); let r = ((Math.round(r0) % 360) + 540) % 360 - 180; if (r === -180) r = 180; B.r = r; size(); to(B.cx, B.cy); home(); see() }

  // ---- the strip: where it stands, kept between visits (bp4: width, height, and its place as parts of the free room)
  const lim = () => { const R = pan.current!.parentElement!.getBoundingClientRect(), t = view.current!.getBoundingClientRect().top - R.top + 6, wb = document.querySelector('[role=toolbar][aria-label="Writing tools"]')?.getBoundingClientRect()
    return { t: Math.max(6, t), b: wb && wb.top > R.top + R.height / 2 ? wb.top - R.top - 8 : R.height - 8, w: R.width, R } }
  const place = () => { const p = pan.current, s = strip.current; if (!p || !s) return; const F = P.bp4 ?? {}, L = lim(), st = p.style; st.cssText = ''
    s.style.height = F.h ? Math.max(80, Math.min(F.h, (L.b - L.t) * .5)) + 'px' : ''
    if (F.w) { const w = Math.max(280, Math.min(F.w, L.w - 16)), q = p.getBoundingClientRect(), l = q.left - L.R.left + q.width / 2 - w / 2; Object.assign(st, { maxWidth: 'none', width: w + 'px', right: 'auto', margin: '0', left: Math.max(8, Math.min(L.w - w - 8, l)) + 'px' }) }
    if (F.x != null && F.y != null) { const w = p.offsetWidth, h = p.offsetHeight; Object.assign(st, { maxWidth: 'none', width: w + 'px', margin: '0', right: 'auto', bottom: 'auto', left: 8 + (L.w - 16 - w) * F.x + 'px', top: L.t + Math.max(0, L.b - L.t - h) * F.y + 'px' }) } }
  // when the box goes behind the strip, the strip goes to the other end of the room
  const clear = () => { const r = bx.current?.getBoundingClientRect(), p = pan.current?.getBoundingClientRect(); if (!r || !p || r.bottom <= p.top || r.top >= p.bottom || r.right <= p.left || r.left >= p.right) return
    const L = lim(), st = pan.current!.style; st.top = (r.top + r.height / 2 - L.R.top - L.t < (L.b - L.t) / 2 ? Math.max(L.t, L.b - p.height) : L.t) + 'px'; st.bottom = 'auto' }
  const grab = (sz: boolean) => {
    let G: { id: number; x: number; y: number; l: number; t: number; w: number; h: number; s: number; m?: boolean; n?: boolean } | null = null
    const putAt = (dx: number, dy: number) => { const L = lim(), st = pan.current!.style; Object.assign(st, { maxWidth: 'none', margin: '0', right: 'auto', bottom: 'auto' })
      if (sz) { const w = Math.max(280, Math.min(L.w - 8 - G!.l, G!.w + dx)); Object.assign(st, { left: G!.l + 'px', top: G!.t + 'px', width: w + 'px' }); strip.current!.style.height = Math.max(80, Math.min((L.b - L.t) * .5, L.b - G!.t - (G!.h - G!.s), G!.s + dy)) + 'px'; size(); to(B.cx, B.cy) }
      else Object.assign(st, { width: G!.w + 'px', left: Math.max(8, Math.min(L.w - G!.w - 8, G!.l + dx)) + 'px', top: Math.max(L.t, Math.min(Math.max(L.t, L.b - G!.h), G!.t + dy)) + 'px' }) }
    return {
      onPointerDown: (e: PE) => { if (e.button > 0 || G) return; if (e.pointerType !== 'touch') e.preventDefault(); clearTimeout(B.t); const r = pan.current!.getBoundingClientRect(), L = lim()
        G = { id: e.pointerId, x: e.clientX, y: e.clientY, l: r.left - L.R.left, t: r.top - L.R.top, w: r.width, h: r.height, s: strip.current!.clientHeight, n: !sz && !!(e.target as Element).closest('button:not([data-gp])') }
        if (!G.n) try { (e.currentTarget as Element).setPointerCapture(e.pointerId) } catch { /* captured anyway */ } },
      onPointerMove: (e: PE) => { if (!G || e.pointerId !== G.id) return; const dx = e.clientX - G.x, dy = e.clientY - G.y; if (!G.m && Math.hypot(dx, dy) < (G.n ? 9 : 5)) return; if (!G.m && G.n) try { (e.currentTarget as Element).setPointerCapture(e.pointerId) } catch { /* fine */ } G.m = true; putAt(dx, dy) },
      onPointerUp: (e: PE) => { if (!G || e.pointerId !== G.id) return; const g = G; G = null; if (!g.m) return; e.preventDefault(); const eat = (x: Event) => { x.stopPropagation(); x.preventDefault() }; addEventListener('click', eat, true); setTimeout(() => removeEventListener('click', eat, true), 60)
        const L = lim(), r = pan.current!.getBoundingClientRect(), F = { ...(P.bp4 ?? {}) }, fx = L.w - 16 - r.width, fy = L.b - L.t - r.height
        if (sz) { F.w = Math.round(r.width); F.h = strip.current!.clientHeight }
        F.x = fx > 4 ? +Math.max(0, Math.min(1, (r.left - L.R.left - 8) / fx)).toFixed(3) : .5; F.y = fy > 4 ? +Math.max(0, Math.min(1, (r.top - L.R.top - L.t) / fy)).toFixed(3) : 1
        if (!sz && L.b - r.bottom + L.R.top < 22 && Math.abs(r.left - L.R.left + r.width / 2 - L.w / 2) < 40) { delete F.x; delete F.y } // left near its usual place, it goes back there
        pref({ bp4: F }); requestAnimationFrame(() => { place(); moveTo(); if (sz) home() }) },
      onPointerCancel: () => { G = null },
      onKeyDown: (e: React.KeyboardEvent) => { const d = ({ ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] } as Record<string, number[]>)[e.key]; if (!d) return; e.preventDefault(); const r = pan.current!.getBoundingClientRect(), L = lim()
        G = { id: -1, x: 0, y: 0, l: r.left - L.R.left, t: r.top - L.R.top, w: r.width, h: r.height, s: strip.current!.clientHeight }; putAt(d[0] * 16, d[1] * 16); G = null
        const F = { ...(P.bp4 ?? {}) }, q = pan.current!.getBoundingClientRect(), fx = L.w - 16 - q.width, fy = L.b - L.t - q.height; if (sz) { F.w = Math.round(q.width); F.h = strip.current!.clientHeight } F.x = fx > 4 ? +Math.max(0, Math.min(1, (q.left - L.R.left - 8) / fx)).toFixed(3) : .5; F.y = fy > 4 ? +Math.max(0, Math.min(1, (q.top - L.R.top - L.t) / fy)).toFixed(3) : 1; pref({ bp4: F }) },
    }
  }
  const gTop = useRef(grab(false)).current, gSize = useRef(grab(true)).current

  // ---- opening: the strip in its place, the box on the page beside where the screen is
  useLayoutEffect(() => {
    setHost(view.current?.querySelector<HTMLElement>(`section[data-page="${B.i}"]`) ?? null)
    place(); moveTo(B.x, B.y); home()
    return () => clearTimeout(B.t)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { const f = () => { place(); size(); to(B.cx, B.cy) }; addEventListener('resize', f); return () => removeEventListener('resize', f) }, []) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (host && !host.isConnected) setHost(view.current?.querySelector<HTMLElement>(`section[data-page="${B.i}"]`) ?? null) })

  // ---- writing in the strip: the point on the page under the finger
  const A = useRef<{ id: number; er?: boolean; was?: Mark[]; now?: Mark[]; x: number; y: number; s?: Mark; ch?: boolean } | null>(null)
  const pt = (cx: number, cy: number): [number, number] => { const r = svg.current!.getBoundingClientRect(), k = B.w / r.width, u = U(), a = Math.max(0, Math.min(r.width, cx - r.left)) * k - B.w / 2, b = Math.max(0, Math.min(r.height, cy - r.top)) * k - B.h / 2
    return [+(B.cx + a * u[0] - b * u[1]).toFixed(2), +(B.cy + a * u[1] + b * u[0]).toFixed(2)] }
  const rubAt = (x: number, y: number) => { const a = A.current!, R = 13 / B.f, out: Mark[] = []; let ch = false; for (const s of a.now!) { const z = s.e ? null : rub(s, x, y, R); if (z) { ch = true; out.push(...z) } else out.push(s) } if (ch) { a.now = out; a.ch = true; setRubbed(out) } }
  const down = (e: PE<HTMLDivElement>) => {
    if (A.current || e.button > 0 || !e.isPrimary) return; if (e.pointerType !== 'touch') e.preventDefault(); clearTimeout(B.t); B.on = true; bx.current?.setAttribute('data-wr', '')
    const T = e.pointerType === 'pen' && (e.buttons & 32) ? 'er' : P.tool === 'hand' || P.tool === 'sel' ? 'pen' : P.tool, [x, y] = pt(e.clientX, e.clientY)
    if (T === 'er') { A.current = { id: e.pointerId, er: true, was: ink(), now: ink(), x, y }; rubAt(x, y) }
    else { const tt = T as 'pen' | 'hl' | 'ul', s: Mark = { i: newId(), t: tt, c: P.col[tt], w: +(pw(P, tt) * (tt === 'pen' ? .62 : .8)).toFixed(2), p: [x, y] }
      if (tt === 'ul') { if (P.wavy) s.s = 1; s.p = [x, y, x, y] } else if (tt === 'pen' && P.shape) { s.k = P.shape; s.p = [x, y, x, y] }
      else if (tt === 'pen') { if (P.pens[P.pn]?.k === 'cil') s.g = 1; if (!P.even && e.pointerType === 'pen' && e.pressure > 0 && e.pressure !== .5) { s.q = 1; s.p.push(+e.pressure.toFixed(2)) } }
      A.current = { id: e.pointerId, x, y, s }; setLive({ ...s }) }
    try { strip.current!.setPointerCapture(e.pointerId) } catch { /* captured anyway */ }
  }
  const move = (e: PE<HTMLDivElement>) => {
    const a = A.current; if (!a || e.pointerId !== a.id) return
    const evs = (e.nativeEvent.getCoalescedEvents?.() ?? []) as PointerEvent[]
    for (const q of evs.length ? evs : [e.nativeEvent]) {
      const [x, y] = pt(q.clientX, q.clientY)
      if (a.er) { const m = Math.max(1, Math.ceil(Math.hypot(x - a.x, y - a.y) * B.f / 6)), x0 = a.x, y0 = a.y; for (let i = 1; i <= m; i++) rubAt(x0 + (x - x0) * i / m, y0 + (y - y0) * i / m); a.x = x; a.y = y; continue }
      const s = a.s!; if (s.k || s.t === 'ul') { let ey = y; if (s.t === 'ul' && Math.abs(y - s.p[1]) < Math.abs(x - s.p[0]) * .16) ey = s.p[1]; s.p[2] = x; s.p[3] = ey; continue }
      const k = step(s), n = s.p.length; if (Math.hypot(x - s.p[n - k], y - s.p[n - k + 1]) < 1.1 / B.f) continue
      s.p.push(x, y); if (s.q) s.p.push(+(q.pressure || .5).toFixed(2))
    }
    if (a.s) setLive({ ...a.s, p: a.s.p.slice() })
  }
  const up = (e: PE<HTMLDivElement>) => {
    const a = A.current; if (!a || e.pointerId !== a.id) return; A.current = null; B.on = false; bx.current?.removeAttribute('data-wr')
    if (a.er) { setRubbed(null); if (a.ch) put(B.i, a.now!); return }
    setLive(null); const s = a.s!
    if ((s.k || s.t === 'ul') && Math.hypot(s.p[2] - s.p[0], s.p[3] - s.p[1]) < 8 / B.f) return
    put(B.i, [...ink(), s]); if (s.k) pref({ shape: '' })
    if (s.t === 'pen' && !s.k) goOn(s)
  }

  // ---- the box on the page: drag it, size it by its corner, turn it by its round handle
  const D0 = useRef<{ id: number; t: 'm' | 'o' | 'z'; q: number[]; x: number; y: number; a: number; b: number; w: number; k: number; p: number[]; m?: boolean } | null>(null)
  const pg = (e: PE) => { const r = host!.getBoundingClientRect(); return [(e.clientX - r.left) / kRef.current - D.x0, (e.clientY - r.top) / kRef.current - D.y0] }
  const bDown = (e: PE<HTMLDivElement>) => { if (e.button > 0 || D0.current) return; e.stopPropagation(); if (e.pointerType !== 'touch') e.preventDefault(); clearTimeout(B.t)
    const q = pg(e), u = U(), el = e.target as Element, t = el.closest('[data-turn]') ? 'o' : el.closest('[data-size]') ? 'z' : 'm'
    D0.current = { id: e.pointerId, t, q, x: e.clientX, y: e.clientY, a: B.cx, b: B.cy, w: B.w, k: B.h / B.w, p: [B.cx - (B.w * u[0] - B.h * u[1]) / 2, B.cy - (B.w * u[1] + B.h * u[0]) / 2] }; B.ho = true
    try { e.currentTarget.setPointerCapture(e.pointerId) } catch { /* captured anyway */ } }
  const bMove = (e: PE<HTMLDivElement>) => { const d = D0.current; if (!d || e.pointerId !== d.id) return; if (!d.m && Math.hypot(e.clientX - d.x, e.clientY - d.y) < 4) return; d.m = true; const q = pg(e), u = U()
    if (d.t === 'm') return to(d.a + q[0] - d.q[0], d.b + q[1] - d.q[1], true)
    if (d.t === 'o') { let a = Math.atan2(q[1] - d.b, q[0] - d.a) * 180 / Math.PI + (B.dn ? -90 : 90); for (const z of [0, 90, 180, 270, 360, -90, -180]) if (Math.abs(a - z) < 6) a = z; for (const z of [45, 135, 225, 315, -45, -135]) if (Math.abs(a - z) < 3) a = z
      let r = ((Math.round(a) % 360) + 540) % 360 - 180; if (r === -180) r = 180; B.r = r; size(); return to(d.a, d.b, true) }
    const dx = q[0] - d.q[0], dy = q[1] - d.q[1], lx = dx * u[0] + dy * u[1], ly = dy * u[0] - dx * u[1]; B.bw = Math.max(30, Math.min(240, d.w + (lx + ly * d.k) / (1 + d.k * d.k))); size(); to(d.p[0] + (B.w * u[0] - B.h * u[1]) / 2, d.p[1] + (B.w * u[1] + B.h * u[0]) / 2, true) }
  const bUp = (e: PE<HTMLDivElement>) => { const d = D0.current; if (!d || e.pointerId !== d.id) return; D0.current = null; B.ho = false; if (!d.m) return
    if (d.t === 'm') B.ac = B.cx; if (d.t === 'z') { pref({ bw: Math.round(B.w) }); B.bw = 0 } size(); to(B.cx, B.cy); home(); see(); requestAnimationFrame(clear) }
  const bKey = (e: React.KeyboardEvent) => { const d = ({ ArrowLeft: [-4, 0], ArrowRight: [4, 0], ArrowUp: [0, -4], ArrowDown: [0, 4] } as Record<string, number[]>)[e.key]; if (!d) return; e.preventDefault(); to(B.cx + d[0], B.cy + d[1], true); B.ac = B.cx; home(); see() }

  // ---- what the strip shows: the page under the box, faint, and the marks on it
  const u = U(), ex = (B.w * Math.abs(u[0]) + B.h * Math.abs(u[1])) / 2, ey = (B.w * Math.abs(u[1]) + B.h * Math.abs(u[0])) / 2, X0 = B.cx - ex, X1 = B.cx + ex, Y0 = B.cy - ey, Y1 = B.cy + ey
  const lines: Line[] = rec.lines[B.i] ?? [], seenInk = (rubbed ?? ink()).filter(s => { if (s.t === 'tx' || s.t === 'md') return false; const b = box(s); return b[2] > X0 - 5 && b[0] < X1 + 5 && b[3] > Y0 - 5 && b[1] < Y1 + 5 })
  const L2 = [...seenInk.filter(s => s.t === 'hl'), ...seenInk.filter(s => s.t !== 'hl'), ...(live ? [live] : [])]
  const paint = (s: Mark) => { const c = color(s, theme), fill = !!s.q && !s.k; return <path key={s.i} d={path(s)} fill={fill ? c : 'none'} stroke={fill ? 'none' : c} strokeWidth={s.w} strokeLinecap={s.b ? 'butt' : 'round'} strokeLinejoin="round" opacity={s.o ? .5 : undefined} /> }
  const fs = 17
  const hs = Math.min(2, 1 / K)
  const btn = 'grid h-[44px] w-[46px] flex-none place-items-center rounded-[13px] bg-chip active:opacity-70'
  const boxEl = host && !isNaN(B.cx) && createPortal(
    <div ref={bx} role="slider" tabIndex={0} aria-label="The box the writing lands in. Drag it, or use the arrow keys" aria-valuetext={`${Math.round(B.w)} wide`} onPointerDown={bDown} onPointerMove={bMove} onPointerUp={bUp} onPointerCancel={bUp} onKeyDown={bKey}
      className="group/bx absolute z-[3] cursor-move touch-none rounded-[4px] bg-[color-mix(in_srgb,var(--primary)_7%,transparent)] outline-none before:absolute before:inset-[calc(-8px*var(--hs))] before:content-[''] focus-visible:outline-3 focus-visible:outline-accent"
      style={{ left: (D.x0 + B.x) * K, top: (D.y0 + B.y) * K, width: B.w * K, height: B.h * K, transform: B.r ? `rotate(${B.r}deg)` : undefined, boxShadow: `0 0 0 ${1.5 * hs}px var(--primary)`, ['--hs' as string]: hs }}>
      <i data-turn aria-hidden="true" className={`absolute left-[calc(50%-13px*var(--hs))] grid h-[calc(26px*var(--hs))] w-[calc(26px*var(--hs))] cursor-grab place-items-center rounded-full border-[calc(2px*var(--hs))] border-primary bg-surface text-primary not-italic group-data-[wr]/bx:opacity-22 before:absolute before:inset-[calc(-10px*var(--hs))] before:content-[''] after:absolute after:left-1/2 after:h-[calc(9px*var(--hs))] after:w-[calc(1.5px*var(--hs))] after:bg-primary after:content-[''] ${B.dn ? 'bottom-[calc(-34px*var(--hs))] after:bottom-full' : 'top-[calc(-34px*var(--hs))] after:top-full'}`}><Ic d="M4 11a8 8 0 1 1 2.5 6|M4 5v6h6" z={15 * hs} /></i>
      <i data-size aria-hidden="true" className="absolute right-[calc(-8px*var(--hs))] bottom-[calc(-8px*var(--hs))] h-[calc(16px*var(--hs))] w-[calc(16px*var(--hs))] cursor-nwse-resize rounded-full border-[calc(2px*var(--hs))] border-primary bg-surface group-data-[wr]/bx:opacity-22 before:absolute before:inset-[calc(-10px*var(--hs))] before:content-['']" />
    </div>, host)
  return <>
    {boxEl}
    <div ref={pan} className="absolute inset-x-[10px] bottom-[calc(84px+env(safe-area-inset-bottom))] z-[42] mx-auto box-border max-w-[480px] rounded-[22px] border border-[color-mix(in_srgb,var(--ink)_22%,var(--surface))] bg-surface px-[12px] pt-[4px] pb-[14px] leading-[normal] text-ink shadow-[0_8px_30px_rgba(0,0,0,.24)] min-[760px]:bottom-[20px] min-[760px]:w-[560px] min-[760px]:max-w-[calc(100%-220px)]">
      <div className="relative mb-[8px] flex cursor-grab touch-none items-center justify-end gap-[7px] pt-[13px]" {...gTop}>
        <button type="button" data-gp aria-label="Move this strip. Drag, or use the arrow keys" className="absolute top-[-4px] left-1/2 -ml-[60px] grid h-[20px] w-[120px] cursor-grab place-items-center"><i className="block h-[5px] w-[40px] rounded-[3px] bg-[color-mix(in_srgb,var(--ink)_28%,transparent)]" /></button>
        <h2 className="sr-only">Write big</h2>
        <button type="button" className={btn} aria-label="Back a little" onClick={() => stepOn(-1)}><Ic d="m15 6-6 6 6 6" /></button>
        <button type="button" className={btn} aria-label="On a little" onClick={() => stepOn(1)}><Ic d="m9 6 6 6-6 6" /></button>
        <button type="button" className={btn} aria-label="Next line" onClick={line}><Ic d="M19 5v7a3 3 0 0 1-3 3H6|M10 11l-4 4 4 4" /></button>
        <button type="button" className={btn} aria-label="Turn the box a quarter" onClick={() => turn(Math.ceil(B.r / 90 - 1) * 90)}><Ic d="M4 11a8 8 0 1 1 2.5 6|M4 5v6h6" /></button>
        <button type="button" className={btn} aria-label="Full height" onClick={() => { clearTimeout(B.t); full(B.i, B.y, B.ac < 0) }}><Ic d="M14 4h6v6|M10 20H4v-6|M20 4l-7 7|M4 20l7-7" /></button>
        <button type="button" className="ml-auto min-h-[44px] px-[6px] text-[.9375rem] font-semibold text-primary" onClick={() => { clearTimeout(B.t); close() }}>Done</button>
      </div>
      <div ref={strip} role="img" aria-label="Write here. It lands small in the box on the page." onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
        className="relative h-[104px] cursor-crosshair touch-none overflow-hidden rounded-[14px] bg-surface shadow-[inset_0_0_0_1.5px_var(--line)]">
        <i aria-hidden="true" className="absolute inset-y-0 right-0 w-[26%] bg-[color-mix(in_srgb,var(--primary)_8%,transparent)]" />
        <i aria-hidden="true" className="absolute inset-x-0 top-[70%] h-[1.5px] bg-[repeating-linear-gradient(90deg,color-mix(in_srgb,var(--ink)_20%,transparent)_0_4.5px,transparent_4.5px_8px)]" />
        <svg ref={svg} aria-hidden="true" preserveAspectRatio="none" viewBox={isNaN(B.cx) ? '0 0 1 1' : [B.x, B.y, B.w, B.h].map(v => v.toFixed(2)).join(' ')} className="pointer-events-none absolute inset-0 h-full w-full">
          <g transform={B.r ? `rotate(${-B.r} ${B.cx} ${B.cy})` : undefined}>
            {lines.map((l, j) => { if (l.y > Y1 || l.y + l.h < Y0) return null; const z = l.k === 't' ? fs * (mid ? 1.25 : 1.5) : l.k === 'h' ? fs * .84 : fs
              return <text key={j} x={l.r ? D.X2 : 0} y={l.y + l.h / 2 + z * (l.k === 'h' ? .35 : .33)} fontSize={z} className={`fill-ink opacity-38 ${l.k === 'h' ? 'font-sans font-semibold' : 'font-serif'}`}>{l.s}</text> })}
            {L2.map(paint)}
          </g>
        </svg>
      </div>
      <button type="button" aria-label="Size of this strip. Drag, or use the arrow keys" {...gSize} className="absolute right-0 bottom-0 grid h-[34px] w-[34px] cursor-nwse-resize touch-none place-items-end p-[5px] text-[color-mix(in_srgb,var(--ink)_36%,transparent)]"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true"><path d="M14.5 1.5v4a9 9 0 0 1-9 9h-4" /></svg></button>
    </div>
  </>
}
