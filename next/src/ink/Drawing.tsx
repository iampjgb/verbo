import { useHold } from '../lib/nav'
import { useEffect, useReducer, useRef } from 'react'
import { Icon } from '../ui/Icon'
import { Bar } from './Bar'
import { dust, near, runs, shape } from './geo'
import { css, inkStyles } from './pal'
import { fresh, setTool, tool, unpick, useTool, type Sel } from './pens'

// The Drawing page: a drawing in a note (the live app's figure.ndraw, without .nink).
// v3: nedDrawOpen, nedDrawMount, nedDrawPaint, nedDrawSvg, nedDrawSave, nedDrawClose, ndMark, ndPick, ndSel, ndStep, dpUse, pnTile.
// The points are kept at the size the page had when they were drawn; a smaller page shows the whole drawing smaller (fit).

export type Stroke = { t: 'pen' | 'pencil' | 'marker' | 'eraser'; c: string; w: number; p: [number, number, number][]; g?: string }
type P3 = [number, number, number]
// a shape being drawn: from the press point a, over what was there before (was), its strokes sharing the group g
type Shp = { sh: string; a: P3; was: Stroke[]; g: string; far?: number }

// the picture of a drawing in the note (nedDrawSvg): only the part that is drawn on, with room around it
export function drawSvg(strokes: Stroke[], W: number, H: number): string {
  const pen = strokes.filter(s => s.t !== 'eraser'); if (!pen.length) return ''
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; pen.forEach(s => s.p.forEach(p => { x0 = Math.min(x0, p[0]); y0 = Math.min(y0, p[1]); x1 = Math.max(x1, p[0]); y1 = Math.max(y1, p[1]) }))
  const gid = 'p' + Date.now().toString(36), cil = pen.filter(s => s.t === 'pencil').map(s => s.c).filter((c, i, a) => a.indexOf(c) === i), wide = Math.max(...pen.map(s => s.t === 'marker' ? s.w * 2 : s.w * .7)), pad = Math.max(16, Math.ceil(wide) + 6); x0 = Math.max(0, x0 - pad); y0 = Math.max(0, y0 - pad); x1 = Math.min(W, x1 + pad); y1 = Math.min(H, y1 + pad)
  const path = (P: number[][]) => P.map((p, i) => (i ? 'L' : 'M') + (p[0] - x0).toFixed(1) + ' ' + (p[1] - y0).toFixed(1)).join('') + (P.length === 1 ? 'l0.1 0' : '')
  const mask = strokes.some(s => s.t === 'eraser') ? '<mask id="m' + Date.now().toString(36) + '"><rect width="100%" height="100%" fill="#fff"/>' + strokes.filter(s => s.t === 'eraser').map(s => '<path d="' + path(s.p) + '" stroke="#000" stroke-width="' + s.w * 5 + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/>').join('') + '</mask>' : ''
  const mid = mask ? mask.match(/id="([^"]+)"/)![1] : ''
  return '<svg viewBox="0 0 ' + Math.round(x1 - x0) + ' ' + Math.round(y1 - y0) + '" role="img" aria-label="Drawing">'
    + (cil.length ? '<defs>' + cil.map(c => '<pattern id="' + gid + c + '" width="16" height="16" patternUnits="userSpaceOnUse"><path class="k-' + c + '" d="M0 8h16" stroke-width="16" stroke-opacity=".6"/><path class="k-' + c + '" d="' + dust(420, 11) + '" stroke-width=".42" stroke-linecap="round" stroke-opacity=".6"/></pattern>').join('') + '</defs>' : '')
    + (mask ? '<defs>' + mask + '</defs><g mask="url(#' + mid + ')">' : '<g>')
    + pen.map(s => s.t === 'pencil' || (s.t === 'pen' && s.p.some(p => p[2] !== .5))
      ? runs(s).map(z => '<path ' + (s.t === 'pencil' ? 'stroke="url(#' + gid + s.c + ')"' : 'class="k-' + s.c + '"') + ' d="' + path(z.p) + '" stroke-width="' + z.w + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/>').join('')
      : '<path class="k-' + s.c + '" d="' + path(s.p) + '" stroke-width="' + (s.t === 'marker' ? s.w * 4 : s.w) + '"' + (s.t === 'marker' ? ' stroke-opacity="0.35"' : '') + ' fill="none" stroke-linecap="round" stroke-linejoin="round"/>').join('')
    + '</g></svg>'
}

// the grain of a pencil on a canvas, one tile of 16 per color, drawn three times as fine (pnTile)
const TILE: Record<string, HTMLCanvasElement> = {}
function tile(g: CanvasRenderingContext2D, c: string): CanvasPattern | string {
  if (!TILE[c]) { const k = 3, v = document.createElement('canvas'); v.width = v.height = 16 * k; const x = v.getContext('2d'); if (!x) return c; x.scale(k, k); x.globalAlpha = .6; x.fillStyle = c; x.fillRect(0, 0, 16, 16); x.strokeStyle = c; x.lineWidth = .42; x.lineCap = 'round'; x.stroke(new Path2D(dust(420, 11))); TILE[c] = v }
  const p = g.createPattern(TILE[c], 'repeat'); if (!p) return c
  try { p.setTransform(new DOMMatrix([1 / 3, 0, 0, 1 / 3, 0, 0])) } catch { /* an older browser: the grain is three times as big */ }
  return p
}
// the live app reads pressure as even only on wide screens (WD.m), where its panel offers the switch beside the page
const wide = () => typeof matchMedia === 'function' && (matchMedia('(min-width:1000px) and (min-height:560px)').matches || matchMedia('(min-width:640px) and (min-height:760px)').matches)

function engine(init: Stroke[], bump: () => void) {
  const D = { strokes: init.slice(), hist: [] as Stroke[][], redo: [] as Stroke[][] }
  let c: HTMLCanvasElement | null = null, h: HTMLElement | null = null, z = 1, W = 0, H = 0
  const BOX = new WeakMap<Sel, () => Stroke[]>()  // the strokes of a choice made here, for the dashed box
  const col = (k: string) => css(k, h ?? document.documentElement)
  // the tool in use now (dpUse)
  const use = (): Pick<Stroke, 't' | 'c' | 'w'> => { const T = tool(), q = T.P.l[T.P.i]; return { t: T.er ? 'eraser' : q.k === 'hl' ? 'marker' : q.k === 'cil' ? 'pencil' : 'pen', c: q.c, w: T.er ? 6 : q.k === 'hl' ? q.w / 4 : q.w } }

  // nedDrawPaint
  const paint = () => {
    if (!c) return; const g = c.getContext('2d'); if (!g) return; const dp = (window.devicePixelRatio || 1) * (z || 1)
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, c.width, c.height); g.setTransform(dp, 0, 0, dp, 0, 0); g.lineCap = 'round'; g.lineJoin = 'round'
    D.strokes.forEach(st => {
      g.globalCompositeOperation = st.t === 'eraser' ? 'destination-out' : 'source-over'; g.globalAlpha = st.t === 'marker' ? 0.35 : 1; g.strokeStyle = st.t === 'pencil' ? tile(g, col(st.c)) : col(st.c)
      const P = st.p; if (P.length === 1) { g.beginPath(); g.arc(P[0][0], P[0][1], st.w / 2, 0, 7); g.fillStyle = g.strokeStyle; g.fill(); return }
      // see-through strokes are drawn in one go, so they are not darker where two pieces meet
      if (st.t === 'marker' || st.t === 'pencil') { (st.t === 'marker' ? [{ w: st.w * 4, p: P }] : runs(st)).forEach(q => { g.lineWidth = q.w; g.beginPath(); q.p.forEach((o, i) => i ? g.lineTo(o[0], o[1]) : g.moveTo(o[0], o[1])); g.stroke() }); return }
      for (let i = 1; i < P.length; i++) { const a = P[i - 1], b = P[i]; g.lineWidth = st.t === 'eraser' ? st.w * 5 : st.w * (0.6 + b[2] * 0.8); g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke() }
    })
    g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1
    const Z = tool().sel, box = Z && BOX.get(Z)
    if (Z && box && Z.live()) { let a = 1e9, b = 1e9, e = -1e9, f = -1e9, m = 0; box().forEach(q => { m = Math.max(m, q.t === 'marker' ? q.w * 2 : q.w / 2); q.p.forEach(p => { a = Math.min(a, p[0]); b = Math.min(b, p[1]); e = Math.max(e, p[0]); f = Math.max(f, p[1]) }) }); m += 7; g.save(); g.setLineDash([5, 4]); g.lineWidth = 1.5; g.strokeStyle = col('primary'); g.strokeRect(a - m, b - m, e - a + 2 * m, f - b + 2 * m); g.restore() }
  }
  // every change keeps the strokes as they were, so Undo also brings back what the eraser took (ndMark)
  const mark = () => { D.hist.push(D.strokes.slice()); if (D.hist.length > 80) D.hist.shift(); D.redo = [] }
  const unsel = () => { if (tool().sel) setTool({ sel: null }) }
  // a stroke or shape chosen with Shapes: the bar changes its color and thickness, the whole group at once, as one step of Undo (ndSel)
  const sel = (q0: Stroke | null) => {
    if (!q0) { unsel(); paint(); return }
    const key = q0.g, k = q0.t === 'marker' ? 'hl' : q0.t === 'pencil' ? 'cil' : 'pen'; let S = D.strokes.filter(q => key ? q.g === key : q === q0), done = false
    const put = (o: Partial<Stroke>) => { if (!done) { mark(); done = true } const N = S.map(q => ({ ...q, ...o })); D.strokes = D.strokes.map(q => { const i = S.indexOf(q); return i < 0 ? q : N[i] }); S = N; setTool({ sel: make() }); paint(); bump() }
    const make = (): Sel => { const o: Sel = { k, c: S[0].c, w: k === 'hl' ? S[0].w * 4 : S[0].w, setC: v => put({ c: v }), setW: v => put({ w: k === 'hl' ? v / 4 : v }), live: () => S.every(q => D.strokes.includes(q)) }; BOX.set(o, () => S); return o }
    setTool({ sel: make() }); paint()
  }
  // a short tap with Shapes on chooses the nearest stroke (ndPick)
  const pick = (x: number, y: number) => { let b: Stroke | null = null, bd = 14; for (const q of D.strokes) { if (q.t === 'eraser') continue; const n = near(q.p, x, y) - (q.t === 'marker' ? q.w * 2 : 0); if (n <= bd) { bd = n; b = q } } sel(b) }
  // Undo and Redo (ndStep): without a step kept, Undo takes the last stroke, or the last shape whole
  const step = (k: number) => {
    unsel()
    if (k < 0) { if (D.hist.length) { D.redo.push(D.strokes); D.strokes = D.hist.pop()! } else if (D.strokes.length) { D.redo.push(D.strokes); const g = D.strokes[D.strokes.length - 1].g; D.strokes = D.strokes.filter((x, i, L) => i < L.length - 1 && !(g && x.g === g)) } else return }
    else { if (!D.redo.length) return; D.hist.push(D.strokes); D.strokes = D.redo.pop()! }
    paint(); bump()
  }
  // the eraser's panel: Clear the drawing, a step of Undo like any other
  const clear = () => { mark(); D.strokes = []; paint(); bump() }

  // nedDrawMount
  const mount = (host: HTMLElement, canvas: HTMLCanvasElement) => {
    h = host; c = canvas
    const fit = () => { const r = host.getBoundingClientRect(), dp = window.devicePixelRatio || 1; canvas.width = Math.round(r.width * dp); canvas.height = Math.round(r.height * dp); W = r.width; H = r.height; let mx = 1, my = 1; D.strokes.forEach(t => { if (t.t !== 'eraser') t.p.forEach(q => { mx = Math.max(mx, q[0] + 14); my = Math.max(my, q[1] + 14) }) }); z = Math.min(1, r.width / mx, r.height / my); paint() }
    fit(); window.addEventListener('resize', fit)
    const o = typeof ResizeObserver === 'function' ? new ResizeObserver(() => { if (!host.isConnected) { o?.disconnect(); return } if (Math.abs(host.clientWidth - W) + Math.abs(host.clientHeight - H) > 2) fit() }) : null; o?.observe(host)
    let cur: Stroke | Shp | null = null, penSeen = false
    const pt = (e: PointerEvent): P3 => { const r = canvas.getBoundingClientRect(), Z = z || 1; return [+((e.clientX - r.left) / Z).toFixed(1), +((e.clientY - r.top) / Z).toFixed(1), !(wide() && tool().P.even) && e.pressure && e.pressure !== 0.5 ? +e.pressure.toFixed(2) : 0.5] }
    // once a pen was seen, a finger no longer draws
    const down = (e: PointerEvent) => {
      if (e.pointerType === 'pen') penSeen = true; else if (penSeen && e.pointerType === 'touch') return
      e.preventDefault(); try { canvas.setPointerCapture(e.pointerId) } catch { /* the pointer is gone */ }
      const T = tool(), q = pt(e); mark(); unsel()
      if (T.sh) { cur = { sh: T.sh, a: q, was: D.strokes, g: 'g' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6) }; return }
      const s: Stroke = { ...use(), p: [q] }; cur = s; D.strokes.push(s); paint()
    }
    const move = (e: PointerEvent) => {
      const k = cur; if (!k) return; e.preventDefault()
      if ('sh' in k) { const q = pt(e), u = use(); k.far = Math.hypot(q[0] - k.a[0], q[1] - k.a[1]); D.strokes = k.was.concat(shape(k.sh, k.a, q, u.w).map(p => ({ ...u, p, g: k.g }))); paint(); return }
      const L = e.getCoalescedEvents ? e.getCoalescedEvents() : []; (L.length ? L : [e]).forEach(x => k.p.push(pt(x))); paint()
    }
    const end = () => {
      const q0 = cur; if (!q0) return
      if ('sh' in q0 && !((q0.far ?? 0) > 6)) { D.strokes = D.hist.pop() ?? D.strokes; paint() }
      cur = null
      if ('sh' in q0) { if ((q0.far ?? 0) > 6) sel(D.strokes[D.strokes.length - 1]); else pick(q0.a[0], q0.a[1]) }
      bump()
    }
    canvas.addEventListener('pointerdown', down); canvas.addEventListener('pointermove', move); canvas.addEventListener('pointerup', end); canvas.addEventListener('pointercancel', end)
    return () => { window.removeEventListener('resize', fit); o?.disconnect(); canvas.removeEventListener('pointerdown', down); canvas.removeEventListener('pointermove', move); canvas.removeEventListener('pointerup', end); canvas.removeEventListener('pointercancel', end); if (c === canvas) { c = null; h = null } }
  }
  return { D, paint, step, clear, mount, unsel, size: () => [W, H] as const }
}

export default function Drawing(p: { strokes: Stroke[]; onDone: (strokes: Stroke[], svg: string) => void; onCancel: () => void }) {
  const [, bump] = useReducer((x: number) => x + 1, 0)
  const host = useRef<HTMLDivElement>(null), cv = useRef<HTMLCanvasElement>(null), E = useRef<ReturnType<typeof engine> | null>(null)
  if (!E.current) E.current = engine(p.strokes, bump)
  const e = E.current, T = useTool(), D = e.D
  // the pens as saved, the eraser and shapes off; nothing stays chosen once the page is gone
  useEffect(() => { inkStyles(); fresh(); return () => unpick() }, [])
  useEffect(() => host.current && cv.current ? e.mount(host.current, cv.current) : undefined, [e])
  // the dashed box comes and goes with the choice
  useEffect(() => { e.paint() }, [T.sel, e])
  // Done (nedDrawSave): the picture is made at the size of the page; an empty drawing gives '' and the caller removes the figure
  const done = () => { e.unsel(); const [w, h] = e.size(); p.onDone(D.strokes, drawSvg(D.strokes, w || 390, h || 500)) }
  const ref = useRef(done); ref.current = done; useHold(done)
  // Back in the live app keeps the drawing, as Done does; Escape does the same here
  useEffect(() => { const k = (x: KeyboardEvent) => { if (x.key === 'Escape' && !x.defaultPrevented) { x.preventDefault(); ref.current() } }; window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k) }, [])
  return (
    <div role="dialog" aria-label="Drawing" className="absolute inset-0 z-[80] flex flex-col overflow-hidden bg-bg">
      <header className="flex min-h-[52px] flex-none items-center gap-[2px] bg-bg px-[6px] pt-[calc(4px+env(safe-area-inset-top))] pb-[4px] leading-[normal]">
        <button type="button" className="icb text-ink active:opacity-70" aria-label="Close without saving" onClick={p.onCancel}><Icon n="close" /></button>
        <h2 className="m-0 min-w-0 flex-1 font-serif text-[1.1875rem] font-semibold text-ink">Drawing</h2>
        <button type="button" className="btn mr-[6px] border border-primary bg-primary text-on-primary shadow-p active:opacity-70" onClick={done}>Done</button>
      </header>
      <div ref={host} className="relative flex-1 touch-none overflow-hidden bg-surface bg-[radial-gradient(var(--line)_1.2px,transparent_1.2px)] bg-size-[22px_22px]">
        <canvas ref={cv} role="img" aria-label="Drawing area" className="absolute inset-0 h-full w-full touch-none" />
        <Bar undo={() => e.step(-1)} redo={() => e.step(1)} can={[D.strokes.length > 0 || D.hist.length > 0, D.redo.length > 0]} clear={D.strokes.length ? e.clear : undefined} />
      </div>
    </div>
  )
}
