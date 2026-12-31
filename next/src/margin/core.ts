import W0 from './widths.json'

// Margin Bible: a fixed page to write on. Its lines never break again once written on, so a mark stays on its word on any screen.
// The records are the live app's own shape, so a backup or a move from the live app opens here as it was, and the other way round:
// one chapter with marks is 'mb/<version>/<look>/<book number>/<chapter>' => { v, lines (the pages as first written on), ink (marks of each page), bl (blank pages), gone (ids erased), at }.
// A mark is { i: id, t: pen | hl | ul | tx | md, c: color name or #rrggbb, w: width, p: [x, y, ...] }, with q: a pressure after each point, b: flat ends, s: wavy, k: a shape.
// x is measured from the left edge of the text, so the margins can change without moving anything.

export const CW = 180, CH = 880, TW = 310, PH = 660, GAP = 12, LS = 162
export const SIZES: Record<string, number> = { s: 15, m: 17, l: 20 }
export const FONTS: string[] = W0.fn, BASE: number[] = W0.bl // the fonts of a page, by number: the number is in the saved name
export const PAPERS = ['plain', 'lines', 'dots'] as const
export const SHAPES = ['line', 'arrow', 'box', 'circle', 'brack', 'dbl', 'tri'] as const
export type Paper = typeof PAPERS[number]
export type Line = { k: 't' | 'h' | 'v'; s: string; y: number; h: number; v?: number; n?: number; r?: 1 }
export type Mark = { i: string; t: 'pen' | 'hl' | 'ul' | 'tx' | 'md'; c: string; w: number; p: number[]; q?: 1; b?: 1; s?: 1; j?: 1; o?: 1; g?: 1; e?: 1; k?: string; a?: number; d?: string; f?: string; u?: number; h?: number; m?: string; cp?: string; l?: number; z?: number; lv?: string }
export type Blank = { i: string; p: Paper }
export type Side = 'left' | 'right' | 'both' | 'mid'
export type Rec = { v: 1; lines: Line[][]; ink: Mark[][]; bl: (Blank | 0)[]; gone: Record<string, 1>; at: number; sd?: { s: Side; l: number; r: number }; m?: number; wd?: string }
export type Look = { mid: boolean; f: number; fs: number; lh: number }

// letter widths in thousandths of the font size, read from Verbo's own font files, so lines break the same on every device
const WT: Record<string, Record<string, number>> = Object.fromEntries(Object.entries(W0.w as Record<string, Record<string, string>>).map(([k, g]) => {
  const m: Record<string, number> = {}; for (const [v, cs] of Object.entries(g)) for (const c of cs) m[c] = +v; return [k, m]
}))
export const measure = (font: string, px: number, t: string) => { const m = WT[font]; let n = 0; for (const c of t) n += m[c] ?? 550; return n * px / 1000 }

// the look of a page in its saved name: s, m and l are Literata at 15, 17 or 20 (pages from before the live app's v327); c in front is the center margin
export function token(o: { f: number; fs: number; lh: number }, mid: boolean) {
  const z = !o.f && o.lh === LS && Object.keys(SIZES).find(k => SIZES[k] === o.fs)
  return (mid ? 'c' : '') + (z || `f${o.f}-${o.fs}-${o.lh}`)
}
export function look(t: string): Look {
  const mid = t[0] === 'c', k = mid ? t.slice(1) : t, m = /^f(\d)-(\d\d)-(\d{3})$/.exec(k)
  return m && FONTS[+m[1]] ? { mid, f: +m[1], fs: Math.max(12, Math.min(30, +m[2])), lh: Math.max(120, Math.min(260, +m[3])) } : { mid, f: 0, fs: SIZES[k] || 17, lh: LS }
}
export const key = (ver: string, tok: string, b: number, c: number) => `mb/${ver}/${tok}/${b}/${c}`
export const KEY = /^mb\/[A-Z]{3}\/c?(?:[sml]|f\d-\d\d-\d{3})\/\d{1,2}\/\d{1,3}$/
export const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7)

// a chapter as pages of lines. heads: the headings before each verse
export function lay(title: string, verses: string[], heads: Record<number, string[]>, L: { f: number; fs: number; lh: number }, mid: boolean): Line[][] {
  const width = mid ? CW : TW, height = mid ? CH : PH, big = mid ? 1.25 : 1.5, fs = L.fs, F = L.f || '', lh = Math.round(fs * L.lh / 100), gap = Math.round(fs * .3)
  type Row = { k: Line['k']; s: string; h: number; g: number; v?: number; n?: number }
  const rows: Row[] = []
  // words that are too long are cut with a hyphen; a long dash may end a line
  const wrap = (t: string, font: string, px: number, first: number) => {
    const T: [string, boolean][] = []
    for (const w of t.split(/\s+/).filter(Boolean)) w.split(/(?<=\u2014)/).forEach((q, i) => {
      let sp = i === 0
      for (let lim; measure(font, px, q) > (lim = width - 2 - (T.length ? 0 : first));) {
        let n = q.length - 1; while (n > 3 && measure(font, px, q.slice(0, n) + '-') > lim) n--
        T.push([q.slice(0, n) + '-', sp]); q = q.slice(n); sp = false
      }
      T.push([q, sp])
    })
    const out: string[] = []; let cur = '', max = width - first
    for (const [w, sp] of T) { const n = cur ? cur + (sp ? ' ' : '') + w : w; if (cur && measure(font, px, n) > max) { out.push(cur); cur = w; max = width } else cur = n }
    if (cur) out.push(cur)
    return out
  }
  for (const s of wrap(title, 't' + F, fs * big, 0)) rows.push({ k: 't', s, h: Math.round(fs * (mid ? 1.7 : 2)), g: 0 })
  verses.forEach((x, i) => {
    const n = i + 1
    for (const h of heads[n] ?? []) wrap(h, 'h', fs * .84, 0).forEach((s, j) => rows.push({ k: 'h', s, h: Math.round(fs * 1.4), g: j ? 0 : rows.length > 1 ? gap * 2 : 0 }))
    if (!x) return
    const nw = measure('h', fs * .62, String(n)) + fs * .22
    wrap(x, 'r' + F, fs, nw).forEach((s, j) => rows.push(j ? { k: 'v', v: n, s, h: lh, g: 0 } : { k: 'v', v: n, n, s, h: lh, g: gap }))
  })
  // a heading never stands alone at the foot of a page
  const pages: Line[][] = [[]]; let y = 0
  rows.forEach((r, i) => {
    let pg = pages[pages.length - 1], need = r.h, j = i
    while (rows[j] && rows[j].k !== 'v') { j++; if (rows[j]) need += rows[j].h + rows[j].g }
    if (pg.length && y + r.g + need > height) { pages.push(pg = []); y = 0 }
    if (pg.length) y += r.g
    const o: Line = { k: r.k, s: r.s, y, h: r.h }; if (r.v) o.v = r.v; if (r.n) o.n = r.n
    pg.push(o); y += r.h
  })
  if (!mid) return pages
  const two: Line[][] = [] // the center margin: two columns to a page
  for (let i = 0; i < pages.length; i += 2) two.push(pages[i].concat((pages[i + 1] ?? []).map(o => Object.assign(o, { r: 1 as const }))))
  return two
}

// ---- geometry
const step = (s: Mark) => s.q ? 3 : 2
export const rot = (x: number, y: number, a: number) => { const t = a * Math.PI / 180, c = Math.cos(t), n = Math.sin(t); return [x * c - y * n, x * n + y * c] }
export const deg = (a: number) => { a = ((Math.round(a * 10) / 10) % 360 + 540) % 360 - 180; return a === -180 ? 180 : a }
function segs0(s: { k?: string; w: number; p: number[] }): number[][] {
  const [a, b, c, d] = s.p
  if (s.k === 'line') return [[a, b, c, d]]
  if (s.k === 'arrow') { const L = Math.hypot(c - a, d - b) || 1, h = Math.min(6 + s.w * 2.2, L * .6), t = Math.atan2(d - b, c - a), q = (z: number) => [c - h * Math.cos(t + z), d - h * Math.sin(t + z)]; return [[a, b, c, d], [...q(.52), c, d, ...q(-.52)]] }
  if (s.k === 'dbl') { const x = segs0({ k: 'arrow', w: s.w, p: [a, b, c, d] }), y = segs0({ k: 'arrow', w: s.w, p: [c, d, a, b] }); return [x[0], x[1], y[1]] }
  if (s.k === 'tri') return [[(a + c) / 2, b, c, d, a, d, (a + c) / 2, b]]
  if (s.k === 'box') return [[a, b, c, b, c, d, a, d, a, b]]
  if (s.k === 'brack') return [[a, b, c, b, c, d, a, d]]
  const o: number[] = [], x = (a + c) / 2, y = (b + d) / 2, rx = Math.abs(c - a) / 2, ry = Math.abs(d - b) / 2
  for (let i = 0; i <= 48; i++) { const t = i / 24 * Math.PI; o.push(+(x + rx * Math.cos(t)).toFixed(2), +(y + ry * Math.sin(t)).toFixed(2)) }
  return [o]
}
export function segs(s: Mark): number[][] {
  if (!s.a) return segs0(s)
  const x = (s.p[0] + s.p[2]) / 2, y = (s.p[1] + s.p[3]) / 2, a = s.a
  return segs0(s).map(q => { const o: number[] = []; for (let i = 0; i < q.length; i += 2) { const z = rot(q[i] - x, q[i + 1] - y, a); o.push(+(x + z[0]).toFixed(2), +(y + z[1]).toFixed(2)) } return o })
}
// the size of a typed note, a picture or a file, and its caption
const capH = (s: Mark) => s.cp ? Math.ceil(s.cp.length * 11.5 * .54 / s.u!) * 15.4 + 4 : 0
export const txH = (s: Mark) => Math.ceil(String(s.m || ' ').split('\n').reduce((n, l) => n + Math.max(1, Math.ceil(l.length * s.w * .54 / s.u!)), 0) * s.w * 1.34)
const wh = (s: Mark) => [s.u!, s.t === 'tx' ? txH(s) : s.h! + capH(s)]
// the points that say how far a mark reaches: the corners of a note, picture or file as it lies, else the points of its line (the live app's mbPts)
export function pts(s: Mark): number[][] {
  if (s.t === 'tx' || s.t === 'md') return corners(s)
  const k = s.k ? 2 : step(s), p = s.k ? segs(s).flat() : s.p, o: number[][] = []
  for (let i = 0; i < p.length; i += k) o.push([p[i], p[i + 1]])
  return o
}
// is a point inside a closed line drawn around marks (x, y pairs)
export function inPoly(Q: number[], x: number, y: number) {
  let c = false
  for (let i = 0, j = Q.length - 2; i < Q.length; j = i, i += 2) if ((Q[i + 1] > y) !== (Q[j + 1] > y) && x < (Q[j] - Q[i]) * (y - Q[i + 1]) / (Q[j + 1] - Q[i + 1]) + Q[i]) c = !c
  return c
}
// the marks a line drawn around them takes, as the live app's circling does: more than half of a mark's own points are inside, a note, picture or file also counting its middle.
// A highlight or underline on words is left out (it belongs to the words, not to the margin)
export function circled(L: Mark[], Q: number[]) {
  return L.filter(s => {
    if (s.b && !s.o && s.t !== 'pen') return false
    let q = pts(s); if (s.t === 'tx' || s.t === 'md') { const b = box(s); q = q.concat([[(b[0] + b[2]) / 2, (b[1] + b[3]) / 2]]) }
    return q.filter(v => inPoly(Q, v[0], v[1])).length > q.length / 2
  })
}
function corners(s: Mark) { const w = wh(s); return [[0, 0], [w[0], 0], [w[0], w[1]], [0, w[1]]].map(q => { const z = rot(q[0], q[1], s.a || 0); return [s.p[0] + z[0], s.p[1] + z[1]] }) }
const boxes = new WeakMap<Mark, number[]>()
export function box(s: Mark): number[] {
  if (s.a && (s.t === 'md' || s.t === 'tx')) { const q = corners(s), X = q.map(z => z[0]), Y = q.map(z => z[1]); return [Math.min(...X), Math.min(...Y), Math.max(...X), Math.max(...Y)] }
  if (s.t === 'md') return [s.p[0], s.p[1], s.p[0] + s.u!, s.p[1] + s.h! + capH(s)]
  if (s.t === 'tx') return [s.p[0], s.p[1], s.p[0] + s.u!, s.p[1] + txH(s)]
  const had = boxes.get(s); if (had) return had
  const k = step(s), p = s.k ? segs(s).flat() : s.p; let a = 1e9, b = 1e9, c = -1e9, d = -1e9
  for (let i = 0; i < p.length; i += k) { if (p[i] < a) a = p[i]; if (p[i] > c) c = p[i]; if (p[i + 1] < b) b = p[i + 1]; if (p[i + 1] > d) d = p[i + 1] }
  const w = s.w / 2 + 1, o = [a - w, b - w, c + w, d + w]; boxes.set(s, o); return o
}

// rub out: what is left of a mark after a circle of radius R at x, y passes over it. null: untouched
export function rub(s: Mark, x: number, y: number, R: number): Mark[] | null {
  if (s.t === 'tx' || s.t === 'md') return null
  const B = box(s); if (x + R < B[0] || x - R > B[2] || y + R < B[1] || y - R > B[3]) return null
  if (s.k) { // a shape comes apart into its lines
    let hit = false; const out: Mark[] = []
    for (const p of segs(s)) { const z: Mark = { i: newId(), t: s.t, c: s.c, w: s.w, p }; if (s.k !== 'circle') z.j = 1; const q = rub(z, x, y, R); if (q) { hit = true; out.push(...q) } else out.push(z) }
    return hit ? out : null
  }
  const k = step(s), p = s.p, n = p.length / k, hw = s.w / 2, reach = R + hw * (s.t === 'hl' ? .45 : .9), at = (i: number) => p.slice(i * k, i * k + k)
  if (n < 2) return Math.hypot(p[0] - x, p[1] - y) <= reach ? [] : null
  const runs: number[][][] = []; let cur: number[][] = [], hit = false
  const flush = () => { if (cur.length) { let l = 0; for (let i = 1; i < cur.length; i++) l += Math.hypot(cur[i][0] - cur[i - 1][0], cur[i][1] - cur[i - 1][1]); if (l > Math.max(.8, hw * .35)) runs.push(cur) } cur = [] }
  for (let i = 0; i < n - 1; i++) {
    const a = at(i), b = at(i + 1), dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy); if (len < 1e-6) continue
    const t = ((x - a[0]) * dx + (y - a[1]) * dy) / len, d = Math.abs((x - a[0]) * dy - (y - a[1]) * dx) / len, mix = (q: number) => a.map((v, j) => +(v + (b[j] - v) * q / len).toFixed(2))
    let s0 = 1, s1 = 0
    if (d < reach) { const h = R * Math.sqrt(1 - (d / reach) * (d / reach)) + (s.b ? 0 : hw); s0 = Math.max(0, t - h); s1 = Math.min(len, t + h) }
    if (s1 <= s0) { if (!cur.length) cur.push(a); cur.push(b); continue }
    hit = true; if (s0 > .05) { if (!cur.length) cur.push(a); cur.push(mix(s0)) } flush(); if (s1 < len - .05) cur = [mix(s1), b]
  }
  if (!hit) return null
  flush()
  return runs.map(r => { const o: Mark = { i: newId(), t: s.t, c: s.c, w: s.w, p: r.flat() }; for (const z of ['q', 'b', 's', 'j', 'o', 'g'] as const) if (s[z]) o[z] = 1; return o })
}

// the line a mark is drawn with
export function path(s: Mark): string {
  const g = (v: number) => Math.round(v * 100) / 100
  if (s.k && (s.k !== 'circle' || s.a) || s.j) return (s.k ? segs(s) : [s.p]).map(p => { let d = `M${g(p[0])} ${g(p[1])}`; for (let i = 2; i < p.length; i += 2) d += `L${g(p[i])} ${g(p[i + 1])}`; return d }).join('')
  if (s.k) { const q = s.p, x = (q[0] + q[2]) / 2, y = (q[1] + q[3]) / 2, a = Math.max(.1, Math.abs(q[2] - q[0]) / 2), b = Math.max(.1, Math.abs(q[3] - q[1]) / 2), A = `A${g(a)} ${g(b)} 0 1 0 `; return `M${g(x - a)} ${g(y)}${A}${g(x + a)} ${g(y)}${A}${g(x - a)} ${g(y)}Z` }
  const k = step(s), p = s.p, n = p.length / k
  if (n < 2) return `M${g(p[0])} ${g(p[1])}l.01 0`
  if (s.s) { // wavy
    let d = ''
    for (let i = 0; i < n - 1; i++) { const ax = p[i * k], ay = p[i * k + 1], bx = p[i * k + k], by = p[i * k + k + 1], L = Math.hypot(bx - ax, by - ay) || 1, ux = (bx - ax) / L, uy = (by - ay) / L, am = s.w * .9 + .5; for (let t = 0; t <= L; t += 1) { const o = Math.sin((ax + ux * t) * .95) * am; d += (d ? 'L' : 'M') + g(ax + ux * t - uy * o) + ' ' + g(ay + uy * t + ux * o) } }
    return d
  }
  if (s.q) { // pressure: an outline that is filled
    const Lf: number[][] = [], Rt: number[][] = []
    for (let i = 0; i < n; i++) { const a = Math.max(0, i - 1) * k, b = Math.min(n - 1, i + 1) * k, dx = p[b] - p[a], dy = p[b + 1] - p[a + 1], l = Math.hypot(dx, dy) || 1, r = s.w / 2 * (.4 + 1.2 * p[i * k + 2]), x = p[i * k], y = p[i * k + 1]; Lf.push([x - dy / l * r, y + dx / l * r]); Rt.push([x + dy / l * r, y - dx / l * r]) }
    const P = Lf.concat(Rt.reverse()); let d = `M${g(P[0][0])} ${g(P[0][1])}`
    for (let i = 1; i < P.length; i++) { const m = P[(i + 1) % P.length]; d += `Q${g(P[i][0])} ${g(P[i][1])} ${g((P[i][0] + m[0]) / 2)} ${g((P[i][1] + m[1]) / 2)}` }
    return d + 'Z'
  }
  let d = `M${g(p[0])} ${g(p[1])}`
  if (n === 2) return d + `L${g(p[k])} ${g(p[k + 1])}`
  for (let i = 1; i < n - 1; i++) { const x = p[i * k], y = p[i * k + 1], x2 = p[i * k + k], y2 = p[i * k + k + 1]; d += `Q${g(x)} ${g(y)} ${g((x + x2) / 2)} ${g((y + y2) / 2)}` }
  return d + `L${g(p[(n - 1) * k])} ${g(p[(n - 1) * k + 1])}`
}

// ---- records
export const FID = /^mbf[\w-]{1,80}$/ // a picture, voice note or file on a page: its bytes are in the file store under this name
export const marks = (r: Rec) => r.ink.reduce((a, P) => a + (P ?? []).length, 0) + (Array.isArray(r.bl) ? r.bl.filter(Boolean).length : 0)
// a record from a backup, the live app or a damaged store: only what has the right shape is kept. null: it can't be used
type Any = Record<string, unknown>
export function check(x: unknown): Rec | null {
  const r = x as Any & { lines: unknown[]; ink: unknown[] }
  if (!r || !Array.isArray(r.lines) || !Array.isArray(r.ink)) return null
  const num = (v: unknown): v is number => typeof v === 'number' && isFinite(v) && Math.abs(v) < 5000, str = (v: unknown): v is string => typeof v === 'string'
  if (!r.lines.every(P => Array.isArray(P) && P.every((l: Any) => l && str(l.s) && num(l.y) && num(l.h) && /^[thv]$/.test(l.k as string)))) return null
  const L = r.lines as Any[][], I = r.ink as unknown[]
  const bl = L.map((P, i) => { if (P.length) return 0 as const; const z = Array.isArray(r.bl) && r.bl[i] as Any, ok = z && typeof z === 'object' && str(z.i) && z.i; return { i: ok ? (z.i as string).slice(0, 40) : 'b' + i, p: ok && (PAPERS as readonly unknown[]).includes(z.p) ? z.p as Paper : 'plain' as Paper } })
  const sd = r.sd as Any | undefined, gone = r.gone as Any | undefined
  const out: Rec = {
    v: 1,
    ...(str(r.wd) && r.wd.trim() && I.some(P => Array.isArray(P) && P.some((s: Any) => s && s.t === 'pen')) ? { wd: r.wd.slice(0, 2000) } : {}),
    ...(sd && /^(left|right|both|mid)$/.test(sd.s as string) && num(sd.l) && num(sd.r) ? { sd: { s: sd.s as Side, l: Math.max(60, Math.min(330, sd.l)), r: Math.max(60, Math.min(330, sd.r)) } } : {}),
    ...(num(r.m) && r.m >= 30 && r.m <= 260 ? { m: r.m } : L.some(P => P.some(l => l.r)) ? { m: 96 } : {}),
    bl,
    lines: L.map(P => P.map(l => { const o: Line = { k: l.k as Line['k'], s: l.s as string, y: l.y as number, h: l.h as number }; if (num(l.v)) o.v = l.v; if (num(l.n)) o.n = l.n; if (l.r) o.r = 1; return o })),
    ink: L.map((_, i) => (Array.isArray(I[i]) ? I[i] as Any[] : []).filter(s => s && str(s.i) && /^(pen|hl|ul|tx|md)$/.test(s.t as string) && str(s.c) && num(s.w) && s.w > 0 && Array.isArray(s.p) && s.p.length >= 2 && s.p.length % (s.q ? 3 : 2) === 0 && (s.p as unknown[]).every(num)
      && (s.k == null || (s.t === 'pen' && (SHAPES as readonly unknown[]).includes(s.k) && s.p.length === 4 && !s.q))
      && (s.t !== 'md' || (/^(img|aud|doc)$/.test(s.d as string) && str(s.f) && FID.test(s.f) && num(s.u) && s.u >= 20 && num(s.h) && s.h >= 1 && s.p.length === 2))
      && (s.t !== 'tx' || (str(s.m) && s.m.trim() && num(s.u) && s.u >= 20 && (s.w as number) <= 40 && s.p.length === 2))).map(s => {
      const o: Mark = { i: (s.i as string).slice(0, 40), t: s.t as Mark['t'], c: (s.c as string).slice(0, 12), w: s.w as number, p: s.p as number[] }
      for (const k of ['q', 'b', 's', 'j', 'o', 'g', 'e'] as const) if (s[k]) o[k] = 1
      if (s.k) o.k = s.k as string
      if (typeof s.a === 'number' && isFinite(s.a) && s.a && (s.k || s.t === 'tx' || s.t === 'md')) o.a = deg(s.a)
      if (s.t === 'md') { o.d = s.d as string; o.f = s.f as string; o.u = s.u as number; o.h = s.h as number; o.m = str(s.m) ? s.m.slice(0, 200) : ''; if (str(s.cp) && s.cp) o.cp = s.cp.slice(0, 500); if (num(s.l)) o.l = s.l; if (typeof s.z === 'number' && isFinite(s.z)) o.z = s.z; if (str(s.lv) && /^\d{1,12}$/.test(s.lv)) o.lv = s.lv }
      if (s.t === 'tx') { o.m = (s.m as string).slice(0, 4000); o.u = s.u as number }
      return o
    })),
    gone: gone && typeof gone === 'object' ? Object.keys(gone).slice(-4000).reduce((o, k) => { o[k] = 1; return o }, {} as Record<string, 1>) : {},
    at: num(r.at) ? r.at : +(r.at as number) || Date.now(),
  }
  return out
}
// a new width of the center margin: what belongs to the right column moves with it
export function shift(rec: Rec, m: number): Rec {
  const old = rec.m!, d = m - old, edge = CW + GAP * 1.5 + old
  return { ...rec, m, ink: rec.ink.map((P, i) => rec.bl?.[i] ? P : P.map(s => { const b = box(s); if ((b[0] + b[2]) / 2 < edge) return s; const n: Mark = { ...s, p: s.p.slice() }, k = s.q ? 3 : 2; for (let j = 0; j < n.p.length; j += k) n.p[j] = +(n.p[j] + d).toFixed(2); return n })) }
}
// marks from elsewhere join the ones here; marks erased here stay erased. Bible pages are matched by their order, blank pages by their own name
export function join(a: Rec | null | undefined, b: Rec): Rec {
  if (!a) return b
  if (a.m && b.m && a.m !== b.m) { const m = Math.max(a.m, b.m); a = shift(a, m); b = shift(b, m) }
  const has: Record<string, 1> = {}, mine: Record<string, 1> = {}, A = a.bl || [], B = b.bl || [], bib: number[] = [], byId: Record<string, number> = {}, extra: Record<number, number[]> = {}
  a.ink.forEach(P => P.forEach(s => { has[s.i] = 1 })); A.forEach(z => { if (z) mine[z.i] = 1 })
  b.lines.forEach((_, i) => { const z = B[i]; if (z) { byId[z.i] = i; (extra[bib.length] ??= []).push(i) } else bib.push(i) })
  const out: Pick<Rec, 'lines' | 'ink' | 'bl'> = { lines: [], ink: [], bl: [] }, ag = a.gone
  const pick = (i: number | undefined) => (i == null ? [] : b.ink[i] || []).filter(s => !has[s.i] && !ag[s.i])
  const more = (n: number) => (extra[n] || []).forEach(i => { const z = B[i] as Blank; if (mine[z.i] || ag[z.i]) return; out.lines.push([]); out.ink.push(pick(i)); out.bl.push(z) })
  let n = 0
  a.lines.forEach((L, i) => { const z = A[i]; if (!z) { more(n); out.lines.push(L); out.ink.push(a.ink[i].concat(pick(bib[n]))); out.bl.push(0); n++ } else { out.lines.push(L); out.ink.push(a.ink[i].concat(pick(byId[z.i]))); out.bl.push(z) } })
  more(n)
  // words read from handwriting come along with writing that is new here, or from a newer copy
  const nw = b.ink.some(P => P.some(s => s.t === 'pen' && !has[s.i] && !ag[s.i])) || (b.at || 0) > (a.at || 0), pen = out.ink.some(P => P.some(s => s.t === 'pen'))
  const w = pen ? [a.wd, nw ? b.wd : ''].filter(Boolean) as string[] : [], Wd = w.length > 1 && w[0].indexOf(w[1]) < 0 ? w[1].indexOf(w[0]) < 0 ? w.join(' ') : w[1] : w[0]
  const J: Rec = { ...a, ...out, at: Math.max(a.at || 0, b.at || 0) }
  if (Wd) J.wd = Wd; else delete J.wd
  return J
}
// the files a record points to
export const files = (r: Rec) => r.ink.flatMap(P => P.filter(s => s.t === 'md' && s.f && FID.test(s.f)).map(s => s.f!))

// ---- colors: a mark keeps the name or the #rrggbb it was made with; only what is shown changes with the theme
export const PENS = ['ink', 'blue', 'red', 'green', 'purple', 'orange'] as const, LIGHTS = ['yellow', 'green', 'blue', 'pink', 'orange'] as const
export const NAMES: Record<string, string> = { ink: 'Black', blue: 'Blue', red: 'Red', green: 'Green', purple: 'Purple', orange: 'Orange', yellow: 'Yellow', pink: 'Pink' }
export const WIDTHS = { pen: [1.3, 2.1, 3.6], hl: [9, 14, 21], ul: [1.1, 1.8, 2.8] }
// a named color is a token of styles.css that follows the theme; a #rrggbb from the live app's picker is shown as it was chosen
export const tone = (s: Pick<Mark, 't' | 'c'>) => /^#[0-9a-f]{6}$/i.test(s.c) ? s.c : `var(--mb-${s.t === 'hl' ? 'hl' : 'pen'}-${(s.t === 'hl' ? LIGHTS as readonly string[] : PENS as readonly string[]).includes(s.c) ? s.c : s.t === 'hl' ? 'yellow' : 'ink'})`
// a #rrggbb kept from the live app: lighter on a dark page, and quieter on the Paper look, as the live app shows it
const hex = (h: number, S: number, l: number) => { const f = (n: number) => { const k = (n + h / 30) % 12, a = S * Math.min(l, 1 - l); return Math.round(255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)))).toString(16).padStart(2, '0') }; return '#' + f(0) + f(8) + f(4) }
const hsl = (x: string) => { const v = [1, 3, 5].map(i => parseInt(x.substr(i, 2), 16) / 255), M = Math.max(...v), m = Math.min(...v), d = M - m, l = (M + m) / 2; let h = 0; if (d) h = M === v[0] ? ((v[1] - v[2]) / d + 6) % 6 : M === v[1] ? (v[2] - v[0]) / d + 2 : (v[0] - v[1]) / d + 4; return [h * 60, d ? d / (1 - Math.abs(2 * l - 1)) : 0, l] }
const lum = (x: string) => { const f = (i: number) => { const v = parseInt(x.substr(i, 2), 16) / 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4) }; return .2126 * f(1) + .7152 * f(3) + .0722 * f(5) }
const con = (a: string, b: string) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05) }
const seen = new Map<string, string>()
export function shown(c: string, hl: boolean, theme: string): string {
  if (theme !== 'dark' && theme !== 'eink') return c
  const k = theme + (hl ? 'h' : 'p') + c, had = seen.get(k); if (had) return had
  let [h, S, l] = hsl(c), o: string
  if (theme === 'eink') o = hl ? hex(h, Math.min(S, .55) * .32, Math.min(.77, l * .9)) : hex(h, S * .42, Math.min(l, .42))
  else if (hl) { S *= .62; l = .3; o = hex(h, S, l); for (let i = 0; i < 40 && con(o, '#f1f1f3') < 6; i++) o = hex(h, S, l -= .01) }
  else { l = Math.max(l, 1 - l * .62); S = Math.min(S, .8); o = hex(h, S, l); for (let i = 0; i < 60 && con(o, '#1c1c1e') < 6; i++) o = hex(h, S, l += .01) }
  seen.set(k, o); return o
}
export const color = (s: Pick<Mark, 't' | 'c'>, theme: string) => /^#[0-9a-f]{6}$/i.test(s.c) ? shown(s.c, s.t === 'hl', theme) : tone(s)

// move, turn and size a mark: m maps a point, a is the added angle, k the scale (the live app's mbXf)
export function xf(s: Mark, T: { m: (x: number, y: number) => number[]; a?: number; k?: number }): Mark {
  const f = (v: number) => Math.round(v * 100) / 100, n: Mark = { ...s, p: s.p.slice() }, k = T.k || 1, a = T.a || 0
  const ang = () => { const z = deg((s.a || 0) + a); if (z) n.a = z; else delete n.a }
  if (s.t === 'tx' || s.t === 'md') {
    n.p = T.m(s.p[0], s.p[1]).map(f); ang()
    if (k !== 1) { n.u = Math.max(20, f(s.u! * k)); if (s.t === 'tx') n.w = Math.max(6, Math.min(40, f(s.w * k))); else n.h = Math.max(1, f(s.h! * k)) }
    return n
  }
  if (s.k === 'box' || s.k === 'circle' || s.k === 'brack') { const x = (s.p[0] + s.p[2]) / 2, y = (s.p[1] + s.p[3]) / 2, c = T.m(x, y), w = (s.p[2] - s.p[0]) / 2 * k, h = (s.p[3] - s.p[1]) / 2 * k; n.p = [c[0] - w, c[1] - h, c[0] + w, c[1] + h].map(f); ang() }
  else { const st = s.k ? 2 : step(s); for (let i = 0; i < n.p.length; i += st) { const q = T.m(s.p[i], s.p[i + 1]); n.p[i] = f(q[0]); n.p[i + 1] = f(q[1]) } if (a) delete n.b }
  if (k !== 1) n.w = Math.max(.4, f(s.w * k))
  return n
}
// is a point on a note, picture or file, as it lies
export const inside = (s: Mark, x: number, y: number, pad = 0) => { const q = rot(x - s.p[0], y - s.p[1], -(s.a || 0)), w = wh(s); return q[0] > -pad && q[0] < w[0] + pad && q[1] > -pad && q[1] < w[1] + pad }
// a file of the Margin Bible: its name in the file store
export const fileId = () => 'mbf' + newId()
export const EMOJI = '\u{1F64F} \u2764\uFE0F \u271D\uFE0F \u{1F4D6} \u{1F4A1} \u2753 \u2B50 \u{1F525} \u{1F54A}\uFE0F \u{1F451} \u{1F331} \u{1F4A7} \u{1F35E} \u{1F411} \u2693 \u{1F3B5} \u{1F64C} \u2705'.split(' ')

// ---- the colors to choose from (the live app's MB_PAL, mbInk, mbMax, mbName, six). A new color is kept as #rrggbb, as the live app keeps it
const top: Record<number, number> = {}
export const lightest = (h: number) => { h = Math.round(h); if (top[h]) return top[h]; let l = .62; while (con(hex(h, .72, l), '#ffffff') < 2.4) l -= .005; return top[h] = l }
// a pen color is never too faint for a white page
export const ink = (h: number, S: number, l: number) => { let c = hex(h, S, l); for (let i = 0; i < 60 && con(c, '#ffffff') < 2.4; i++) c = hex(h, S, l -= .01); return c }
export const toHsl = (c: string) => hsl(c)
const HUE = [350, 20, 40, 95, 150, 190, 218, 265, 315]
export const PAL: { pen: string[][]; hl: string[][] } = {
  pen: [0, .34, .67, 1].map(k => HUE.map(h => hex(h, .72, .22 + (lightest(h) - .22) * k))).concat([['#111111', '#3a3a3c', '#5b5b60', '#7d7d84', '#4a3426', '#6b4a2f', '#8a6a4a', '#2b3a4f', '#4d6078']]),
  hl: [.9, .84, .77].map(l => HUE.map(h => { let v = l; while (con(hex(h, .9, v), '#1f1f22') < 7) v += .005; return hex(h, .9, v) })),
}
// a color's name, for a screen reader and the buttons
export function colorName(c: string, hl: boolean): string {
  if (NAMES[c] && (hl ? (LIGHTS as readonly string[]) : (PENS as readonly string[])).includes(c)) return NAMES[c]
  if (!/^#[0-9a-f]{6}$/i.test(c)) return 'Color'
  const [h, S, l] = hsl(c); if (S < .1) return l < .15 ? 'Black' : l < .4 ? 'Dark grey' : 'Grey'
  const w = ([[12, 'red'], [32, S < .45 ? 'brown' : 'orange'], [52, 'gold'], [70, 'yellow'], [125, 'green'], [170, 'mint green'], [203, 'teal'], [240, 'blue'], [290, 'purple'], [338, 'pink'], [361, 'red']] as [number, string][]).find(x => h < x[0])![1]
  const t = hl ? l > .87 ? 'Pale ' : l > .8 ? 'Light ' : 'Bright ' : l < .3 ? 'Dark ' : l > .54 ? 'Light ' : ''
  return (t + w).replace(/^./, z => z.toUpperCase())
}
export const okColor = (c: unknown, hl: boolean): c is string => typeof c === 'string' && (/^#[0-9a-f]{6}$/i.test(c) || (hl ? (LIGHTS as readonly string[]) : (PENS as readonly string[])).includes(c))
// the six colors of a tool, as the live app keeps them in P.six: the ones chosen before, then the first ones, and the color in use always among them
export const SIX0 = { pen: ['ink', 'blue', 'red', 'green', 'purple', 'orange'], hl: ['yellow', 'green', 'blue', 'pink', 'orange', PAL.hl[1][7]] }
export function sixOf(saved: unknown, T: 'pen' | 'hl' | 'ul', on: string): string[] {
  const hl = T === 'hl', d = hl ? SIX0.hl : SIX0.pen
  let L = Array.isArray(saved) ? saved.filter((c, i, a): c is string => okColor(c, hl) && a.indexOf(c) === i) : []
  if (L.length !== 6) L = L.concat(d.filter(c => !L.includes(c))).slice(0, 6)
  if (okColor(on, hl) && !L.includes(on)) L[5] = on
  return L
}

// ---- the five pens of the writing bar (the live app's pens, PN_*): k is pen, cil (pencil) or hl (highlighter), c a color as above, w the thickness on the page
export type PenKind = 'pen' | 'cil' | 'hl'
export type Pen5 = { k: PenKind; c: string; w: number }
export const PN_R: Record<PenKind, [number, number]> = { pen: [.6, 9], cil: [.6, 9], hl: [5, 34] }, PN_D: Record<PenKind, number> = { pen: 2.1, cil: 2.4, hl: 14 }, PN_N: Record<PenKind, string> = { pen: 'Pen', cil: 'Pencil', hl: 'Highlighter' }
export const pnMm = (w: number) => (Math.round(w * 2.6) / 10).toFixed(1)
const PN_W = { pen: [.8, 1.6, 2.8, 4.6, 7.5], hl: [7, 12, 18, 25, 33] }
// five thicknesses to choose from, the one in use in the place of the nearest
export const pnWs = (k: PenKind, w: number) => { const L = PN_W[k === 'hl' ? 'hl' : 'pen'].slice(); L[L.reduce((m, v, i) => Math.abs(v - w) < Math.abs(L[m] - w) ? i : m, 0)] = w; return L }
export const pnPx = (k: PenKind, w: number, z = 1) => k === 'hl' ? w * .5 : w * z
// the five pens as the live app makes them the first time, from the pen and highlighter chosen before; a set saved before the three pens were spread is spread the same way
export function pensOf(saved: unknown, col: { pen: string; hl: string }, wi: { pen: number; hl: number }): Pen5[] {
  const l = Array.isArray(saved) ? saved.map(z => z && typeof z === 'object' ? { ...z } : z) : saved
  if (Array.isArray(l) && [0, 1, 2].every(i => l[i] && l[i].k === 'pen' && Math.abs(l[i].w - 2.1) < .001)) l.slice(0, 3).forEach((z, i) => { z.w = [1.2, 2.4, 4.6][i] })
  const d: Pen5[] = [{ k: 'pen', c: col.pen, w: wi.pen === 0 || wi.pen === 2 ? WIDTHS.pen[wi.pen] : 1.2 }, { k: 'pen', c: col.pen === 'ink' ? 'blue' : 'ink', w: 2.4 }, { k: 'pen', c: col.pen === 'red' ? 'green' : 'red', w: 4.6 }, { k: 'cil', c: 'ink', w: 2.4 }, { k: 'hl', c: col.hl, w: WIDTHS.hl[wi.hl] || 14 }]
  const ok = (z: Pen5) => z && PN_R[z.k] && typeof z.c === 'string' && z.c.length < 12 && typeof z.w === 'number' && isFinite(z.w)
  return d.map((z, i) => { const q = Array.isArray(l) && ok(l[i]) ? l[i] as Pen5 : z; return { k: q.k, c: q.c, w: Math.max(PN_R[q.k][0], Math.min(PN_R[q.k][1], q.w)) } })
}

