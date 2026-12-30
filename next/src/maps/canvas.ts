import { make, scale, type Op } from './engine'
import type { Ready, View } from './atlas'

// The full map. It is drawn a little larger than the screen; while a finger, the wheel or a key moves it, only that
// picture slides, and it is drawn again when the movement ends or its edge comes near. React has no part in it.
export type Scene = Omit<Op, 'W' | 'H' | 'uid' | 'lat' | 'lon' | 'span'> & { rings?: { km: number; label: string }[] | null }
export type Board = { draw: () => void; look: () => View; set: (v: View) => void; zoom: (by: number) => void; slide: (x: number, y: number) => void; middle: () => number | null; size: () => { W: number; H: number; vis: number }; end: () => void }
const PAD = 130, clamp = (x: number, a: number, z: number) => Math.max(a, Math.min(z, x)), cos = (lat: number) => Math.cos(lat * Math.PI / 180)

export function board(el: HTMLElement, first: View, scene: (v: View, H: number) => Scene | null, get: () => Ready | null, tap: (k: number) => void, rest: (v: View) => void): Board {
  const wrap = el.parentElement!, layer = document.createElement('div'), ruler = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
  layer.className = 'mp-l'; ruler.setAttribute('class', 'mp-s'); ruler.setAttribute('width', '260'); ruler.setAttribute('height', '24'); ruler.setAttribute('aria-hidden', 'true'); el.append(layer, ruler)
  let v = first, was: (View & { at: number }) | null = null, off = 0, html = '', raf = 0, calm = 0, sum = ''
  const H = () => el.clientHeight || 600, sheet = () => wrap.querySelector<HTMLElement>('[data-sheet]'), under = () => { const s = sheet(); return s && s.offsetWidth >= wrap.clientWidth - 2 ? s.offsetHeight : 0 }

  function draw() {
    clearTimeout(calm); cancelAnimationFrame(raf); raf = 0
    const R = get(), h = H(), W = el.clientWidth || 390, sc = R && scene(v, h)
    if (!R || !sc) return
    const sh = under(), r0 = el.getBoundingClientRect(); off = Math.max(0, sh - 60) / 2
    const block = [...wrap.querySelectorAll('[data-over],[data-sheet]')].map(e => { const r = e.getBoundingClientRect(); return [Math.round(r.left - r0.left) + PAD - 2, Math.round(r.top - r0.top) + PAD - 2, Math.round(r.width) + 4, Math.round(r.height) + 4] })
    block.push([PAD + 6, PAD + h - sh - 30, 165, 26])
    const op: Op = { ...sc, W: W + PAD * 2, H: h + PAD * 2, vh: h, lat: v.lat - off / (h / v.span), lon: v.lon, span: v.span * (h + PAD * 2) / h, uid: 'mf', block, scale: false, view: [PAD, PAD, W, h] }
    const k = JSON.stringify({ ...op, at: op.at?.id, areas: op.areas?.map(a => a.n) }) + !!R.D.anc + !!R.D.terr + !!R.D.now
    if (k !== sum) { const svg = make(op, R.D, R.P); if (svg !== html) layer.innerHTML = html = svg; sum = k }
    layer.style.cssText = `left:${-PAD}px;top:${-PAD}px;width:${W + PAD * 2}px;height:${h + PAD * 2}px;transform-origin:${PAD + W / 2}px ${PAD + h / 2 - off}px`
    was = { ...v, at: Date.now() }; el.style.setProperty('--mid', `${h / 2 - off}px`)
    ruler.style.bottom = `${sh + 6}px`; ruler.innerHTML = `<g transform="translate(2,15)">${scale(h / v.span, !!sc.now)}</g>`
  }
  function move() { // slides and scales the picture that is there
    raf = 0
    if (!was) return
    const h = H(), sx = h / v.span, k = was.span / v.span, dx = (was.lon - v.lon) * cos(was.lat) * sx, dy = (v.lat - was.lat) * sx
    layer.style.transform = `translate3d(${dx.toFixed(1)}px,${dy.toFixed(1)}px,0) scale(${k.toFixed(4)})`
    if ((Math.abs(dx) > PAD * k - 10 || Math.abs(dy) > PAD * k - 10 || k > 2.2 || k < .72) && Date.now() - was.at > 160) draw()
  }
  const soon = () => { if (!raf) raf = requestAnimationFrame(move) }, stop = () => { clearTimeout(calm); calm = window.setTimeout(done, 160) } // the wheel and keys don't say when they end
  const done = () => { draw(); rest(v) }
  // x, y: from the middle of the part of the map that shows
  const mid = (e: { clientX: number; clientY: number }): [number, number] => { const r = el.getBoundingClientRect(); return [e.clientX - r.left - r.width / 2, e.clientY - r.top - H() / 2 + off] }
  const aim = (g: View, span: number, a: number[], b: number[]) => { const s0 = H() / g.span, s1 = H() / span; v = { span, lon: g.lon + (a[0] / s0 - b[0] / s1) / cos(g.lat), lat: clamp(g.lat - a[1] / s0 + b[1] / s1, -60, 70) } }

  const pts = new Map<number, [number, number]>()
  let start: { g: View; p: [number, number][]; moved: boolean; k: number | null } | null = null
  const begin = (k: number | null) => { start = { g: v, p: [...pts.values()], moved: !!start?.moved, k } }
  el.addEventListener('pointerdown', e => {
    if (e.button > 0) return
    clearTimeout(calm); if (!pts.size) start = null
    pts.set(e.pointerId, mid(e)); try { el.setPointerCapture(e.pointerId) } catch { /* the finger is already up */ }
    const t = (e.target as Element).closest?.('[data-k]'); begin(t ? +t.getAttribute('data-k')! : null)
  })
  el.addEventListener('pointermove', e => {
    if (!pts.has(e.pointerId) || !start) return
    pts.set(e.pointerId, mid(e))
    const now = [...pts.values()], two = now.length > 1 && start.p.length > 1, m = (p: [number, number][]) => two ? [(p[0][0] + p[1][0]) / 2, (p[0][1] + p[1][1]) / 2] : p[0], a = m(start.p), b = m(now), d = (p: [number, number][]) => Math.hypot(p[0][0] - p[1][0], p[0][1] - p[1][1])
    let span = start.g.span
    if (two) { const x = d(start.p), y = d(now); if (x > 10 && y > 10) span = clamp(span * x / y, .01, 60); start.moved = true } else if (Math.abs(b[0] - a[0]) + Math.abs(b[1] - a[1]) > 6) start.moved = true
    if (start.moved) { aim(start.g, span, a, b); soon() }
  })
  const up = (e: PointerEvent) => { if (!pts.delete(e.pointerId)) return; if (pts.size) { begin(null); start!.moved = true } else if (start?.moved) done() }
  el.addEventListener('pointerup', up); el.addEventListener('pointercancel', e => { if (start) start.moved = true; up(e) })
  // the click comes after the finger is up, so a drawer that opens can't be touched by the same tap
  el.addEventListener('click', e => { if (!start || start.moved) return; const k = start.k ?? near(mid(e)); start = null; if (k != null) tap(k) })
  el.addEventListener('wheel', e => { e.preventDefault(); const p = mid(e), step = Math.min(120, Math.abs(e.deltaY) * (e.deltaMode ? 30 : 1)); if (!step) return; aim(v, clamp(v.span * Math.exp((e.deltaY > 0 ? 1 : -1) * step * (e.ctrlKey ? .01 : .0018)), .01, 60), p, p); soon(); stop() }, { passive: false })
  // the drawn place nearest to a point
  function near(p: number[], far = 22): number | null {
    const l = get()?.P.l, sx = H() / v.span; let best: number | null = null
    if (l) for (const i of new Set([...layer.querySelectorAll('[data-k]')].map(t => +t.getAttribute('data-k')!))) { const g = l[i]?.at; if (!g) continue; const d = Math.hypot((g[1] - v.lon) * cos(v.lat) * sx - p[0], (v.lat - g[0]) * sx - p[1]); if (d < far) { far = d; best = i } }
    return best
  }
  const seen = new ResizeObserver(() => { if (!start || !pts.size) draw() }), s = sheet(); seen.observe(el); if (s) seen.observe(s)
  return {
    draw, look: () => v, set: x => { v = x; draw(); rest(v) }, middle: () => near([0, 0], 1e4),
    zoom: by => { v = { ...v, span: clamp(v.span * by, .01, 60) }; done() }, slide: (x, y) => { aim(v, v.span, [x, y], [0, 0]); soon(); stop() },
    size: () => { const h = H(); return { W: el.clientWidth || 390, H: h, vis: clamp((h - under()) / h, .3, 1) } },
    end: () => { clearTimeout(calm); cancelAnimationFrame(raf); seen.disconnect(); el.replaceChildren() },
  }
}
