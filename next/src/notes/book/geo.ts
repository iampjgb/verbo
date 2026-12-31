// The notebook's measures, as the live app works them out (app.js: nbkCan, nbkGeo, nbkSt).
// Two pages when the space is wider than high, else one. A line is 33 units on a page 590 wide, and handwriting made in the notebook is
// 436 wide with lines 33 apart, so it lies on the ruled lines at any size. On a phone (narrower than 500) the page fills the width.
export type Geo = {
  k: string; w: number; h: number; ph: boolean; two: boolean; bw: number; W: number; lh: number; z: number; T: number; y: number; n: number
  bx: number; cw: number; a: number; e: number; pt: number; c: 1 | 2; sb: number
}
const W0 = () => window.innerWidth, H0 = () => window.innerHeight
// the notebook needs room: not on a phone held sideways, nor on a very small screen
export const can = (w = W0(), h = H0()) => !(w >= 560 && h < 560) && w >= 350 && h >= 560 && (w >= 500 || h > w)

let safe: { t: number; b: number; q: boolean } | null = null, last: Geo | null = null
const tall: Record<number, number> = {} // with the keyboard up the page keeps the height it had without it
function insets() {
  const q = W0() > H0()
  if (!safe || safe.q !== q) {
    const d = document.createElement('div'); d.style.cssText = 'position:fixed;visibility:hidden;padding-top:env(safe-area-inset-top);padding-bottom:env(safe-area-inset-bottom)'
    document.body.append(d); const c = getComputedStyle(d); safe = { t: parseFloat(c.paddingTop) || 0, b: parseFloat(c.paddingBottom) || 0, q }; d.remove()
  }
  return safe
}
export function geo(kb = false): Geo {
  const w = W0(), h = tall[w] = kb ? Math.max(tall[w] || 0, H0()) : H0(), S = insets(), k = `${w} ${h} ${S.t} ${S.b}`
  if (last && last.k === k) return last
  const fit = (w: number, h: number) => {
    const two = w / h > 1.06, bw = Math.min(w, Math.round(h * (two ? 1.62 : .86))), W = two ? bw / 2 : bw, lh = Math.round(33 * W / 590), z = lh / 33, T = Math.max(14, S.t + 4), y = T + Math.round(62 * z)
    if (w < 500) { const l = Math.max(23, Math.round((w - 46) * 33 / 436)), Y = Math.max(8, S.t) + 52; return { ph: true, two: false, bw: w, W: w, lh: l, z: l / 33, T: Math.max(6, S.t - 2), y: Y, n: Math.floor((h - Y - 62 - S.b) / l) } }
    return { ph: false, two, bw, W, lh, z, T, y, n: Math.floor((h - y - (two ? 46 : 86)) / lh) }
  }
  const g = fit(w, h), o = fit(h, w)
  // as many lines as fit both ways of holding the tablet, so a page doesn't change when it is turned
  if (o.n >= 12 && Math.max(w, h) / Math.min(w, h) < 1.7) g.n = Math.min(g.n, o.n)
  const cw = 436 * g.z
  return last = { ...g, k, w, h, bx: Math.round((w - g.bw) / 2), cw, a: g.ph ? Math.max(24, Math.round(w - 16 - cw)) : Math.round(80 * g.z), e: g.ph ? 9 : 17, pt: g.ph ? 5 : 14, c: g.two ? 2 : 1, sb: S.b }
}
// the measures as CSS values on the notebook's page (book.css reads them); p is the spread that is open
export function vars(g: Geo, p: number): Record<string, string> {
  const ts = Math.min(g.ph ? 1.1 : 1.3, parseFloat(getComputedStyle(document.documentElement).fontSize) / 16 || 1), f = (v: number) => Math.round(v * 100) / 100 + 'px'
  return {
    '--nbh': g.h + 'px', '--lh': g.lh + 'px', '--nf': f((g.ph ? g.lh * .615 : 18 * g.z) * ts), '--bx': g.bx + 'px', '--bw': g.bw + 'px', '--px': g.bx + g.a + 'px', '--py': g.y + 'px',
    '--cw': f(g.cw), '--cg': f(g.W - g.cw), '--fw': f(g.cw + (g.c - 1) * g.W), '--fh': g.n * g.lh + 'px', '--ht': (g.ph ? g.y - 50 : g.T + 2) + 'px', '--sb': g.sb + 'px', '--tx': f(p * g.c * g.W),
  }
}
// where a box stands in the notebook: its page (counted from the first), its line on the page, and its column
export function at(g: Geo, body: DOMRect, q: DOMRect) {
  return { p: Math.round((q.left - body.left - Math.min(40, q.width ? 0 : 40)) / g.W - (q.width ? 0 : .02)), r: Math.round((q.top - body.top) / g.lh), x: Math.floor((q.left - body.left + g.a * .9) / g.W) }
}
// the lines left on the page below a box that starts there: a box that starts part way into a line leaves only the whole lines after it
export const left = (g: Geo, body: DOMRect, q: DOMRect) => Math.max(1, g.n - Math.max(0, Math.ceil(((q.top - body.top) % (g.n * g.lh + .01)) / g.lh - .02)))
