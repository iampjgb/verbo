// The shapes of handwriting and drawings, as the live app makes them (app.js: nkD, nkPts, nkThin, pnRuns, pnDust, mbSegs, shNear, nkRub).
// Nothing here touches the page, so the same numbers come out in every browser and in the tests.

// a point: x, y and the pressure of the pen (.5 when there was none)
export type Pt = [number, number, number]
export type Run = { w: number; p: Pt[] }

const r1 = (v: number) => Math.round(v * 10) / 10
const s1 = (v: number) => String(r1(v))
// the d of a path: the first point, then each one as a step from the one before, to a tenth
export function d(P: Pt[] | number[][]): string {
  let x = 0, y = 0
  return P.map((q, i) => { const X = r1(q[0]), Y = r1(q[1]), o = i ? 'l' + s1(X - x) + ' ' + s1(Y - y) : 'M' + s1(X) + ' ' + s1(Y); x = X; y = Y; return o }).join('') + (P.length === 1 ? 'l0.1 0' : '')
}
// the points of a path, read back from its d
export function pts(dd: string): number[][] {
  let x = 0, y = 0; const o: number[][] = []
  String(dd).replace(/([Ml])(-?[\d.]+) (-?[\d.]+)/g, (_m, c: string, a: string, b: string) => { x = c === 'M' ? +a : x + +a; y = c === 'M' ? +b : y + +b; o.push([x, y]); return '' })
  return o
}
// fewer points, as long as the line moves less than m and the pressure stays about the same
export function thin(P: Pt[], m: number): Pt[] {
  if (P.length < 3) return P
  const keep = new Uint8Array(P.length), S: [number, number][] = [[0, P.length - 1]]; keep[0] = keep[P.length - 1] = 1
  while (S.length) {
    const [a, b] = S.pop()!, A = P[a], B = P[b], dx = B[0] - A[0], dy = B[1] - A[1], L = Math.hypot(dx, dy); let w = 0, at = -1
    for (let i = a + 1; i < b; i++) { const q = P[i], dd = L ? Math.abs((q[0] - A[0]) * dy - (q[1] - A[1]) * dx) / L : Math.hypot(q[0] - A[0], q[1] - A[1]), v = Math.max(dd, Math.abs(q[2] - (A[2] + B[2]) / 2) > .12 ? m * 1.01 : 0, L && ((q[0] - A[0]) * dx + (q[1] - A[1]) * dy) / L > L + m ? m * 1.02 : 0); if (v > w) { w = v; at = i } }
    if (w > m) { keep[at] = 1; S.push([a, at], [at, b]) }
  }
  return P.filter((_q, i) => keep[i])
}
// a stroke in pieces of even thickness, so what was pressed harder stays thicker
export function runs(s: { w: number; p: Pt[] }): Run[] {
  const q = (p: Pt) => Math.max(.4, Math.round(s.w * (.6 + p[2] * .8) * 4) / 4), P = s.p
  if (P.length < 2) return [{ w: q(P[0]), p: P }]
  const o: Run[] = []; let c: Run | null = null
  for (let i = 1; i < P.length; i++) { const w = q(P[i]); if (!c || c.w !== w) { c = { w, p: [P[i - 1]] }; o.push(c) } c.p.push(P[i]) }
  return o
}
// the grain of a pencil: n short dashes in a square of 16, always the same for the same q
export function dust(n: number, q: number): string {
  const rnd = () => (q = q * 16807 % 2147483647) / 2147483647; rnd(); let o = ''
  for (let i = 0; i < n; i++) o += 'M' + (rnd() * 16).toFixed(1) + ' ' + (rnd() * 16).toFixed(1) + 'l' + (rnd() * .7 - .35).toFixed(2) + ' ' + (rnd() * .9 - .45).toFixed(2)
  return o
}
// a shape from one corner to the other, as lines of x, y pairs (mbSegs0)
export type Kind = 'line' | 'arrow' | 'dbl' | 'tri' | 'box' | 'brack' | 'circle'
export function segs(k: string, w: number, p: number[]): number[][] {
  const [a, b, c, e] = p
  if (k === 'line') return [[a, b, c, e]]
  if (k === 'arrow') { const L = Math.hypot(c - a, e - b) || 1, h = Math.min(6 + w * 2.2, L * .6), t = Math.atan2(e - b, c - a), q = (z: number) => [c - h * Math.cos(t + z), e - h * Math.sin(t + z)]; return [[a, b, c, e], [...q(.52), c, e, ...q(-.52)]] }
  if (k === 'dbl') { const x = segs('arrow', w, [a, b, c, e]), y = segs('arrow', w, [c, e, a, b]); return [x[0], x[1], y[1]] }
  if (k === 'tri') return [[(a + c) / 2, b, c, e, a, e, (a + c) / 2, b]]
  if (k === 'box') return [[a, b, c, b, c, e, a, e, a, b]]
  if (k === 'brack') return [[a, b, c, b, c, e, a, e]]
  const o: number[] = [], x = (a + c) / 2, y = (b + e) / 2, rx = Math.abs(c - a) / 2, ry = Math.abs(e - b) / 2
  for (let i = 0; i <= 48; i++) { const t = i / 24 * Math.PI; o.push(+(x + rx * Math.cos(t)).toFixed(2), +(y + ry * Math.sin(t)).toFixed(2)) }
  return [o]
}
// a shape as strokes of points without pressure (nkShape)
export const shape = (k: string, a: number[], b: number[], w: number): Pt[][] => segs(k, w, [a[0], a[1], b[0], b[1]]).map(q => { const o: Pt[] = []; for (let i = 0; i < q.length; i += 2) o.push([q[i], q[i + 1], .5]); return o })
// how far a point is from a line of points (shNear)
export function near(P: number[][], x: number, y: number): number {
  let m = 1e9
  P.forEach((b, i) => { const a = P[i - 1] || b, dx = b[0] - a[0], dy = b[1] - a[1], L = dx * dx + dy * dy, t = L ? Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / L)) : 0; m = Math.min(m, Math.hypot(x - a[0] - t * dx, y - a[1] - t * dy)) })
  return m
}
// the eraser takes only what it rubs: what is left of a line, in pieces, or null when it wasn't touched (nkRub, for one path)
export function rub(P: number[][], width: number, x: number, y: number): Pt[][] | null {
  const r = 8 + width * .45; if (!P.length) return null
  const out = (q: number[]) => Math.hypot(q[0] - x, q[1] - y) > r, D = [P[0]]; let cut = !out(P[0])
  for (let i = 1; i < P.length; i++) {
    const a = P[i - 1], b = P[i], dx = b[0] - a[0], dy = b[1] - a[1], dd = Math.hypot(dx, dy), t = dd ? Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / dd / dd)) : 0
    if (Math.hypot(x - a[0] - t * dx, y - a[1] - t * dy) <= r) { cut = true; const m = Math.ceil(dd); for (let h = 1; h < m; h++) D.push([a[0] + dx * h / m, a[1] + dy * h / m]) }
    D.push(b)
  }
  if (!cut) return null
  const L: Pt[][] = []; let run: number[][] = []
  const put = () => { if (run.length > 1) L.push(thin(run.map(q => [q[0], q[1], .5] as Pt), .22)); run = [] }
  D.forEach(q => { if (out(q)) run.push(q); else put() }); put()
  return L
}
