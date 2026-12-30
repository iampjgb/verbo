import { V3 } from '../lib/data'
import type { Ent, Ents } from '../study/data'

// The live app's one map engine (mapMake in app.js), kept line for line where it decides what is drawn: the same
// places, names, sizes and spots. tests/maps.py compares the two, so change nothing here without changing it there.
export type Line = number[][]
export type Stop = { k?: number | null; g: number[]; n?: string; r?: string; end?: boolean }
export type Area = { n?: string; c: string; p: number[][]; l?: number[]; f?: number }
export type Way = { k: string; p: number[][]; n?: string }
export type AtMap = {
  id: string; t: string; r: string; y: string; s: string; e: 'ot' | 'nt'; v: number[]; ch?: number[][]; stops: Stop[]; lines?: Way[]; areas?: Area[]; marks?: { k: string; g: number[]; n: string }[]
  nonum?: number; plan?: number; note?: string; jn?: string[]; steps?: Step[]; jid?: string; a?: string; fit?: { stops: Stop[]; lines: Way[] }
}
export type Step = { a: string; b: string; k: number | null; g: number[]; r: string; v: number[]; km: number; w: 'l' | 's' | 'm'; p: [string, number[][]][] }
type Base = { bb: number[]; land: Line[][]; far: Line[][]; lakes: { n: string; p: Line[] }[]; rivers: { n: string; b?: number; l: Line }[] }
type Anc = { roads: [number, number, Line][]; labels: [string, string, number, number, Line][] }
type Now = { c: [string, Line[]][]; b: Line[]; t: [string, number, number, number][]; m: Record<string, [string, string?]>; a: [string, number, number][] }
export type Tile = [string, number, number, number, number, number]
export type Files = { base: Base; anc?: Anc; now?: Now; terr?: Tile[] }
export type Op = {
  W: number; H: number; vh?: number; lat: number; lon: number; span: number; uid: string; era?: 'ot' | 'nt'; now?: boolean; main?: number | null; to?: number | null; keep?: number[]; at?: AtMap | null; areas?: Area[]
  roads?: boolean; relief?: boolean; rings?: { km: number; label: string }[] | null; line?: [number[], number[], string] | null; block?: number[][]; view?: number[]; max?: number; eraOnly?: boolean; names?: boolean; areaNames?: boolean; noNames?: boolean; scale?: boolean
}
type Proj = (la: number, lo: number) => number[]

// how the lines of a map are drawn: c colour, w width, d dashes, o strength, t what it means
export const LS: Record<string, { c: string; w: number; d: string; o: number; t: string }> = {
  now: { c: '#C93458', w: 4.4, d: '', o: 1, t: 'On land' }, nows: { c: '#C93458', w: 3.6, d: '1 7', o: 1, t: 'By sea' }, done: { c: '#C93458', w: 2.6, d: '', o: .4, t: '' }, dones: { c: '#C93458', w: 2.4, d: '1 6', o: .5, t: '' }, next: { c: '#8A6A5A', w: 2.4, d: '2 6', o: .8, t: '' },
  land: { c: '#C93458', w: 3.2, d: '9 5', o: 1, t: 'On land' }, sea: { c: '#C93458', w: 3.2, d: '1 6', o: 1, t: 'By sea' }, back: { c: '#C93458', w: 2.4, d: '1.5 4.5', o: .85, t: 'Way back' }, alt: { c: '#7A5A2E', w: 3, d: '3 6', o: .9, t: 'Other route' },
}

// ---------- the places, and in which testament each one is named (1 Old, 2 New, 3 both)
export type Pl = { l: Ent[]; by: Ents['by']; era: (i: number) => number; nt: (i: number) => number }
let made: { E: Ents; P: Pl } | null = null
export function placesOf(E: Ents, cap: Record<string, [number, number]> | undefined): Pl {
  if (made?.E === E) return made.P
  const l = E.list.filter(f => f.kind === 'place'), isNt = (v: string) => parseInt(v, 10) >= 39, C: number[] = []
  const P: Pl = {
    l, by: E.by, nt: i => cap?.[i]?.[1] ?? l[i].verses.filter(isNt).length,
    era: i => C[i] ??= cap?.[i]?.[0] ?? l[i].verses.reduce((m, v) => m | (isNt(v) ? 2 : 1), 0),
  }
  if (cap) made = { E, P }
  return P
}

const pal = (now: boolean) => now ? { sea: '#BCD4DE', glow: '#93B4C1', land: '#F3EEE3', coast: '#6F95A4', river: '#6F9BB0', halo: '#F8F4EA', ink: '#2B2B2B', area: '#6B607F' } : { sea: '#B9CFD6', glow: '#8FB0BC', land: '#F0E6CD', coast: '#5E8593', river: '#5E8FA3', halo: '#F6EEDB', ink: '#2E2618', area: '#6E4E22' }
const esc = (t: string) => t.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!)
let cv: CanvasRenderingContext2D | null = null
const wd = (s: string, font: string) => { cv ??= document.createElement('canvas').getContext('2d')!; cv.font = font; return cv.measureText(s).width }
// labels are placed by the width of their letters, so the fonts must be there first
export const fonts = (): Promise<unknown> => { const f = ['500 12px Inter', '600 12px Inter', '700 12px Inter', 'italic 500 12px Literata', '600 12px Literata']; return f.every(x => document.fonts.check(x)) ? Promise.resolve() : Promise.race([Promise.all(f.map(x => document.fonts.load(x))).catch(() => 0), new Promise(r => setTimeout(r, 1500))]) }

// relief shading: coarse for the whole Bible world, finer for the Holy Land as you zoom in
function terrain(T: Tile[] | undefined, P: Proj, sx: number, lon0: number, lon1: number, lat0: number, lat1: number, land: string, u: string, now: boolean): string {
  if (!T || !land) return ''
  const lv = sx > 500 ? 2 : sx > 110 ? 1 : 0, r1 = T.find(t => t[5] === 1), in1 = lv >= 1 && !!r1 && lon0 >= r1[1] && lon1 <= r1[3] && lat1 <= r1[2] && lat0 >= r1[4]
  let img = ''
  for (const t of T) {
    if (t[5] > lv || (in1 && t[5] === 0) || t[1] > lon1 || t[3] < lon0 || t[2] < lat0 || t[4] > lat1) continue
    const a = P(t[2], t[1]), b = P(t[4], t[3]), more = t[5] === 2 ? .5 : 0
    img += `<image href="${V3}data/map/terrain/${t[0]}" x="${a[0].toFixed(1)}" y="${a[1].toFixed(1)}" width="${(b[0] - a[0] + more).toFixed(1)}" height="${(b[1] - a[1] + more).toFixed(1)}" preserveAspectRatio="none"/>`
  }
  return img ? `<clipPath id="tc${u}"><path d="${land}"/></clipPath><g clip-path="url(#tc${u})" style="mix-blend-mode:multiply" opacity="${now ? .5 : lv && !in1 && sx > 170 ? .42 : .62}">${img}</g>` : ''
}
// the scale: one line, with kilometres and miles. sx is how many pixels a degree of latitude takes
export function scale(sx: number, now: boolean): string {
  const C = pal(now), km = sx / 111, L = [.05, .1, .2, .5, 1, 2, 5, 10, 20, 50, 100, 200, 500, 1000].find(n => n * km > 44) || 1000, mi = L * .621371, x = (L * km).toFixed(1)
  return `<path d="M0 -4V0H${x}V-4" fill="none" stroke="${C.halo}" stroke-width="4" stroke-linejoin="round"/><path d="M0 -4V0H${x}V-4" fill="none" stroke="${C.ink}" stroke-width="1.4"/><text x="${(L * km + 7).toFixed(1)}" y="2" style="font:500 max(11px,.6875rem) Inter,sans-serif;fill:${C.ink};paint-order:stroke;stroke:${C.halo};stroke-width:3px;stroke-linejoin:round">${L < 1 ? L * 1000 + ' m' : L + ' km'} · ${mi < .3 ? Math.round(mi * 5280 / 10) * 10 + ' ft' : mi < 10 ? Math.round(mi * 10) / 10 + ' mi' : Math.round(mi) + ' mi'}</text>`
}

// op: W, H, lat, lon, span (degrees of latitude); era; now (today's map); main (a place), keep (places to mark), at (an Atlas map), areas, roads, relief, rings, line, block (boxes labels stay out of)
export function make(op: Op, D: Files, P0: Pl): string {
    const B = D.base, N = op.now ? D.now : undefined, now = !!N, C = pal(now), AN = D.anc
    const W = op.W, H = op.H, S = op.span * (op.vh || H) / H, K = Math.cos(op.lat * Math.PI / 180), sx = H / op.span, lat1 = op.lat + op.span / 2, lat0 = op.lat - op.span / 2, lon0 = op.lon - W / sx / K / 2, lon1 = lon0 + W / sx / K, u = op.uid, f = (v: number) => v.toFixed(1), era = op.era === 'ot' ? 1 : 2, sm = W < 300, AT = op.at || null, plan = !!(AT && AT.plan), m0 = .02 * op.span;
    const P: Proj = (la, lo) => [(lo - lon0) * K * sx, (lat1 - la) * sx];
    const hit = (p: Line) => { let a = 1e9, b = -1e9, c = 1e9, d = -1e9; for (const q of p) { if (q[0] < a) a = q[0]; if (q[0] > b) b = q[0]; if (q[1] < c) c = q[1]; if (q[1] > d) d = q[1]; } return !(b < lon0 - m0 || a > lon1 + m0 || d < lat0 - m0 || c > lat1 + m0); };
    // points closer than half a pixel add nothing, so they are left out
    const path = (p: Line, z?: boolean) => { let d = '', x = 1e9, y = 1e9; for (let i = 0; i < p.length; i++) { const q = P(p[i][1], p[i][0]); if (i && i < p.length - 1 && Math.abs(q[0] - x) + Math.abs(q[1] - y) < .7) continue; x = q[0]; y = q[1]; d += (d ? 'L' : 'M') + f(x) + ' ' + f(y); } return d + (z ? 'Z' : ''); };
    const soft = (p: Line) => { const r = p.map(q => P(q[1], q[0])); let d = 'M' + f(r[0][0]) + ' ' + f(r[0][1]); for (let i = 1; i < r.length - 1; i++) d += 'Q' + f(r[i][0]) + ' ' + f(r[i][1]) + ' ' + f((r[i][0] + r[i + 1][0]) / 2) + ' ' + f((r[i][1] + r[i + 1][1]) / 2); const e = r[r.length - 1]; return d + 'L' + f(e[0]) + ' ' + f(e[1]); };
    const o = ['<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" role="img" aria-label="' + (now ? 'Map, today' : 'Map') + '" style="display:block;width:100%;height:100%"><rect width="' + W + '" height="' + H + '" fill="' + C.sea + '"/>'];
    // coast: the detailed one inside its bounds, a simpler one for wide views
    const far = S > 9 || lon0 < B.bb[0] || lon1 > B.bb[2] || lat0 < B.bb[1] || lat1 > B.bb[3]; let land = ''; (far ? B.far : B.land).forEach(g => { if (hit(g[0])) land += g.map(r => path(r, true)).join(''); });
    if (!sm) [[15, .2], [7, .32]].forEach(x => o.push('<path d="' + land + '" fill="none" stroke="' + C.glow + '" stroke-width="' + x[0] + '" stroke-opacity="' + x[1] + '" stroke-linejoin="round"/>'));
    o.push('<path d="' + land + '" fill="' + C.land + '" fill-rule="evenodd" stroke="' + C.coast + '" stroke-width="1" stroke-linejoin="round"/>');
    if (now) { const COL: Record<string, string> = { ISR: '#F6F0E2', JOR: '#F1E6D2', LBN: '#EBF0DE', SYR: '#F1EADB', EGY: '#F5EAD5', PSX: '#ECEEDC', SAU: '#F4ECD8', IRQ: '#EFE8D8', TUR: '#ECEEE0', CYP: '#F2EEDF' }; N!.c.forEach(c => { let d = ''; c[1].forEach(r => { if (hit(r)) d += path(r, true); }); if (d && COL[c[0]]) o.push('<path d="' + d + '" fill="' + COL[c[0]] + '" fill-rule="evenodd"/>'); }); }
    if (op.relief !== false) o.push(terrain(D.terr, P, sx, lon0, lon1, lat0, lat1, land, u, now));
    // areas, clipped to the land
    const areas = op.areas || (AT && AT.areas) || []; if (areas.length) { let a = ''; areas.forEach(g => { a += '<path d="' + path(g.p.map(q => [q[1], q[0]]), true) + '" fill="' + g.c + '" fill-opacity="' + (plan ? .55 : g.f ? .24 : .36) + '" stroke="#7A5A2E" stroke-opacity="' + (plan ? .8 : .45) + '" stroke-width="' + (plan ? 1.4 : 1) + '" stroke-dasharray="' + (plan ? 'none' : '1 3') + '" stroke-linecap="round" stroke-linejoin="round"/>'; }); o.push('<defs><clipPath id="ac' + u + '"><path d="' + land + '" clip-rule="evenodd"/></clipPath></defs><g clip-path="url(#ac' + u + ')">' + a + '</g>'); }
    if (AN && era === 2 && !now && op.roads !== false && !plan) { let mj = '', mn = ''; AN.roads.forEach(r => { if (hit(r[2])) { if (r[0]) mj += path(r[2]); else mn += path(r[2]); } }); const w = sm ? .6 : 1;
      if (mn && S < 4) o.push('<path d="' + mn + '" fill="none" stroke="#A9744A" stroke-width=".9" stroke-dasharray="3 3" stroke-opacity=".55"/>');
      if (mj) o.push((S < 9 && !sm ? '<path d="' + mj + '" fill="none" stroke="' + C.halo + '" stroke-width="3" stroke-opacity=".65" stroke-linejoin="round"/>' : '') + '<path d="' + mj + '" fill="none" stroke="#A9744A" stroke-width="' + (S < 9 ? 1.3 * w : .8 * w) + '" stroke-opacity="' + (S < 9 ? .8 : .5) + '" stroke-linejoin="round"/>'); }
    const rw = (S > 3 ? .7 : 1) * (sm ? .6 : 1); let r1 = '', r2 = '', r3 = ''; B.rivers.forEach(r => { if ((r.b && r.n !== 'Jordan' && S > 4) || !hit(r.l)) return; const d = r.b || S > 4 ? path(r.l) : soft(r.l); if (r.n === 'Jordan') r1 += d; else if (r.b) r3 += d; else r2 += d; });
    ([[r3, 1.1], [r2, 1.5], [r1, 2.3]] as [string, number][]).forEach(x => { if (x[0]) o.push('<path d="' + x[0] + '" fill="none" stroke="' + C.river + '" stroke-width="' + f(x[1] * rw) + '" stroke-linecap="round" stroke-linejoin="round"/>'); });
    let lk = ''; B.lakes.forEach(l => { if (hit(l.p[0])) lk += l.p.map(r => path(r, true)).join(''); }); if (lk) o.push('<path d="' + lk + '" fill="' + C.sea + '" fill-rule="evenodd" stroke="' + C.coast + '" stroke-width="1" stroke-linejoin="round"/>');
    if (now) { let bd = ''; N!.b.forEach(l => { if (hit(l)) bd += path(l); }); if (bd) o.push('<path d="' + bd + '" fill="none" stroke="#7A6F8E" stroke-width="1.1" stroke-dasharray="5 3" stroke-opacity=".8"/>'); }
    // ---- words and marks: each one takes a free spot, the most important first
    const G = P0.l, box: number[][] = (op.block || []).slice(), dots: string[] = [], txt: string[] = [], said = new Set<string>(), pts: number[][] = [];
    if (op.scale !== false && !sm) box.push([6, H - 30, 170, 26]);
    const V = op.view || null; const free = (x: number, y: number, w: number, h: number, add?: boolean) => { if (V && x < V[0] + V[2] + 2 && x + w > V[0] - 2 && y < V[1] + V[3] && y + h > V[1] && (x < V[0] + 4 || x + w > V[0] + V[2] - 4 || y < V[1] + 3)) return false; if (x < 4 || x + w > W - 4 || y < 4 || y + h > H - 4) return false; for (const b of box) if (x < b[0] + b[2] + 2 && x + w > b[0] - 2 && y < b[1] + b[3] + 1 && y + h > b[1] - 1) return false; if (add !== false) box.push([x, y, w, h]); return true; };
    const norm = (s: string) => s.toLowerCase().replace(/ae/g, 'e').replace(/[^a-z]/g, ''), clean = (s: string) => s.replace(/\s*\(.*\)$/, ''), nameOf = (k: number) => G[k] ? clean(G[k].name) : '', F = { b: '700 13px Inter,sans-serif', m: '600 11.5px Inter,sans-serif', s: '500 10.5px Inter,sans-serif', main: '700 15px Inter,sans-serif', stop: '600 12.5px Inter,sans-serif', w: 'italic 500 11px Literata,Georgia,serif', r: 'italic 500 11px Literata,Georgia,serif' };
    const T = (s: string, x: number, y: number, a: string, font: string, c: string, k?: number | null, ex?: string) => '<text' + (k != null ? ' data-k="' + k + '"' : '') + ' x="' + f(x) + '" y="' + f(y) + '" text-anchor="' + a + '" style="font:' + font + ';fill:' + c + ';paint-order:stroke;stroke:' + C.halo + ';stroke-width:3px;stroke-linejoin:round;' + (ex || '') + '">' + esc(s) + '</text>';
    // beside the dot, then the other side, above, below; sub is a second, smaller line
    const place = (q: number[], s: string, font: string, c: string, g: number, k?: number | null, sub?: string) => { const w = Math.max(wd(s, font), sub ? wd(sub, F.s) : 0), fs = +/([\d.]+)px/.exec(font)![1], h = fs * 1.05 + (sub ? 12 : 0); for (const p of [['start', q[0] + g, q[1] + fs * .35], ['end', q[0] - g, q[1] + fs * .35], ['middle', q[0], q[1] - g - 1 - (sub ? 12 : 0)], ['middle', q[0], q[1] + g + fs * .75], ['start', q[0] + g * .7, q[1] - g * .8], ['start', q[0] + g * .7, q[1] + g * .8 + fs * .7], ['end', q[0] - g * .7, q[1] - g * .8 - (sub ? 12 : 0)], ['end', q[0] - g * .7, q[1] + g * .8 + fs * .7]] as [string, number, number][]) { const x = p[0] === 'start' ? p[1] : p[0] === 'end' ? p[1] - w : p[1] - w / 2; if (free(x, p[2] - fs * .82, w, h)) { txt.push(T(s, p[1], p[2], p[0], font, c, k) + (sub ? T(sub, p[1], p[2] + 12, p[0], '500 10px Inter,sans-serif', '#555', null) : '')); return true; } } return false; };
    const site = (k: number) => { const m = N && N.m[String(k)]; return m ? m[0] + (m[1] ? ', near ' + m[1] : '') : ''; };
    // distance rings and a measured line
    const mg = op.main != null ? G[op.main]?.at : null;
    if (op.rings && mg) { const q = P(mg[0], mg[1]); op.rings.forEach(r => { const rr = r.km * sx / 111, fo = '600 10px Inter,sans-serif', w = wd(r.label, fo) + 16; if (rr < 26) return; o.push('<circle cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="' + f(rr) + '" fill="#C93458" fill-opacity=".05" stroke="#A82A48" stroke-width="1.3" stroke-dasharray="4 4"/>'); txt.push('<g transform="translate(' + f(q[0] - w / 2) + ' ' + f(q[1] - rr - 9) + ')"><rect width="' + f(w) + '" height="18" rx="9" fill="#A82A48"/><text x="' + f(w / 2) + '" y="12.6" text-anchor="middle" style="font:' + fo + ';fill:#fff">' + esc(r.label) + '</text></g>'); box.push([q[0] - w / 2, q[1] - rr - 9, w, 18]); }); }
    if (op.line) { const a = P(op.line[0][0], op.line[0][1]), b = P(op.line[1][0], op.line[1][1]), fo = '600 11.5px Inter,sans-serif', w = wd(op.line[2], fo) + 20, up = Math.abs(b[1] - a[1]) > Math.abs(b[0] - a[0]), x = (a[0] + b[0]) / 2 - (up ? w / 2 + 14 : 0), y = (a[1] + b[1]) / 2 + (up ? 22 : 0), d = 'M' + f(a[0]) + ' ' + f(a[1]) + 'L' + f(b[0]) + ' ' + f(b[1]); o.push('<path d="' + d + '" stroke="#fff" stroke-width="6.5" stroke-linecap="round"/><path d="' + d + '" stroke="#C93458" stroke-width="3.2" stroke-linecap="round"/>'); txt.push('<circle cx="' + f(b[0]) + '" cy="' + f(b[1]) + '" r="6" fill="#fff" stroke="#C93458" stroke-width="3"/><g transform="translate(' + f(x - w / 2) + ' ' + f(y - 34) + ')"><rect width="' + f(w) + '" height="24" rx="12" fill="#222"/><text x="' + f(w / 2) + '" y="16" text-anchor="middle" style="font:' + fo + ';fill:#fff">' + esc(op.line[2]) + '</text></g>'); box.push([x - w / 2, y - 34, w, 24], [b[0] - 8, b[1] - 8, 16, 16]); }
    // routes of an Atlas map: dashes on land, dots by sea
    if (AT && AT.lines) { const k = sm ? .6 : 1; AT.lines.forEach(l => { const p = l.p.map(g => P(g[0], g[1])); let d = 'M' + f(p[0][0]) + ' ' + f(p[0][1]); for (let i = 1; i < p.length; i++) { const a = p[i - 1], q = p[i]; d += l.k === 'sea' ? 'Q' + f((a[0] + q[0]) / 2 - (q[1] - a[1]) * .12) + ' ' + f((a[1] + q[1]) / 2 + (q[0] - a[0]) * .12) + ' ' + f(q[0]) + ' ' + f(q[1]) : 'L' + f(q[0]) + ' ' + f(q[1]); }
      const st = LS[l.k] || LS.land; o.push('<path d="' + d + '" fill="none" stroke="#FFFDF6" stroke-width="' + f((st.w + 2.6) * k) + '" stroke-opacity=".8" stroke-linecap="round" stroke-linejoin="round"/><path d="' + d + '" fill="none" stroke="' + st.c + '" stroke-width="' + f(st.w * k) + '" stroke-dasharray="' + st.d.split(' ').map(n => f(+n * k)).join(' ') + '" stroke-opacity="' + st.o + '" stroke-linecap="round" stroke-linejoin="round"/>'); }); }
    // arrows along a journey show which way it goes
    if (AT && AT.steps) { const put: number[][] = []; AT.lines!.forEach(l => { if (l.k !== 'now' && l.k !== 'nows') return; const p = l.p.map(g => P(g[0], g[1])), step = sm ? 40 : 74, z = sm ? 3.4 : 6.2; let acc = sm ? 14 : 36; for (let i = 1; i < p.length; i++) { const a = p[i - 1], q = p[i], L = Math.hypot(q[0] - a[0], q[1] - a[1]); let at = 0; while (at + acc <= L) { at += acc; acc = step; const t = at / L, x = a[0] + (q[0] - a[0]) * t, y = a[1] + (q[1] - a[1]) * t; if (x < -20 || y < -20 || x > W + 20 || y > H + 20 || put.some(b => Math.hypot(b[0] - x, b[1] - y) < step * .45)) continue; put.push([x, y]); const c0 = p[Math.max(0, i - 2)], c1 = p[Math.min(p.length - 1, i + 1)], an = Math.atan2(c1[1] - c0[1], c1[0] - c0[0]) * 180 / Math.PI; o.push('<path transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(an) + ')" d="M' + -z + ' ' + -z + 'L' + z + ' 0L' + -z + ' ' + z + 'Z" fill="#8E1F3D" stroke="#fff" stroke-width="' + (sm ? .8 : 1.5) + '" stroke-linejoin="round"/>'); } acc -= L - at; } }); }
    // the place picked
    if (mg) { const q = P(mg[0], mg[1]), un = G[op.main!].near; box.push([q[0] - 9, q[1] - 9, 18, 18]); pts.push(q); dots.push('<circle cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="15" fill="#C93458" fill-opacity=".18"/><circle cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="7" fill="' + (un ? '#fff' : '#C93458') + '" stroke="' + (un ? '#C93458' : '#fff') + '" stroke-width="' + (un ? 3 : 2.4) + '"/>'); const nm = nameOf(op.main!); if (nm) { place(q, nm, F.main, '#7A1F33', 12, op.main, now ? site(op.main!) : ''); said.add(norm(nm)); } }
    const tg = op.to != null ? G[op.to]?.at : null; if (tg && op.to != null) { const q = P(tg[0], tg[1]), nm = nameOf(op.to); pts.push(q); if (nm) { place(q, nm, F.stop, '#7A1F33', 11, op.to); said.add(norm(nm)); } }
    // stops of an Atlas map, or the places a chapter names; numbers that would cover each other move aside on a short line
    type Stop = { g: number[]; k?: number | null; n: string; i: number; end?: boolean; q?: number[]; off?: boolean }
    const stops: Stop[] = AT && AT.stops ? AT.stops.map((s, i) => ({ g: s.g, k: s.k, n: clean(s.n || (s.k != null ? nameOf(s.k) : '')), i: s.end ? 0 : i + 1, end: !!s.end })) : (op.keep || []).filter(k => k !== op.main && G[k]?.at).map(k => ({ g: G[k].at!, k: k, n: nameOf(k), i: 0 })), num = !!(AT && AT.stops && !AT.nonum), R = sm ? (num ? 6.2 : 3.4) : num ? 9.5 : 5.4, put: number[][] = [], lead: string[] = [];
    const clear = (p: number[]) => put.every(b => Math.hypot(b[0] - p[0], b[1] - p[1]) > R * 2 + 3) && p[0] > R + 3 && p[0] < W - R - 3 && p[1] > R + 3 && !(V && p[0] > V[0] - R && p[0] < V[0] + V[2] + R && (p[0] < V[0] + R + 3 || p[0] > V[0] + V[2] - R - 3)) && !(op.block || []).some(b => p[0] > b[0] - R && p[0] < b[0] + b[2] + R && p[1] > b[1] - R && p[1] < b[1] + b[3] + R);
    stops.forEach(s => { let q = P(s.g[0], s.g[1]); s.q = q; if (q[0] < 2 || q[0] > W - 2 || q[1] < 2 || q[1] > H - 2) { s.off = true; return; } pts.push(q);
      if (num && !clear(q)) { let to: number[] | null = null; for (const d of (sm ? [13, 18, 24] : [21, 29, 38, 50, 62])) { for (let k = 0; k < 16 && !to; k++) { const a = k * Math.PI / 8, p = [q[0] + Math.cos(a) * d, q[1] + Math.sin(a) * d]; if (clear(p)) to = p; } if (to) break; } if (to) { const d = 'M' + f(q[0]) + ' ' + f(q[1]) + 'L' + f(to[0]) + ' ' + f(to[1]); lead.push('<path d="' + d + '" stroke="#fff" stroke-width="3"/><path d="' + d + '" stroke="#7A1F33" stroke-width="' + (sm ? .8 : 1.3) + '"/><circle cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="' + (sm ? 1.6 : 2.6) + '" fill="#7A1F33"/>'); s.q = q = to as number[]; } }
      put.push(q); box.push([q[0] - R - 1, q[1] - R - 1, R * 2 + 2, R * 2 + 2]); const dk = s.k != null ? ' data-k="' + s.k + '"' : '';
      dots.push('<circle' + dk + ' cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="' + (s.end ? R * .72 : R) + '" fill="' + (s.end ? '#fff' : '#C93458') + '" stroke="' + (s.end ? '#C93458' : '#fff') + '" stroke-width="' + (sm ? 1.3 : s.end ? 3 : 2) + '"/>' + (num && !s.end ? '<text' + dk + ' x="' + f(q[0]) + '" y="' + f(q[1] + R * .4) + '" text-anchor="middle" style="font:700 ' + f(R * 1.12) + 'px Inter,sans-serif;fill:#fff">' + s.i + '</text>' : '')); });
    dots.unshift(lead.join(''));
    if (AT && AT.marks && !sm) AT.marks.forEach(m => { const q = P(m.g[0], m.g[1]); if (q[0] < 8 || q[0] > W - 8 || q[1] < 8 || q[1] > H - 8) return; box.push([q[0] - 9, q[1] - 9, 18, 18]); dots.push(m.k === 'mount' ? '<path d="M' + f(q[0] - 9) + ' ' + f(q[1] + 6) + 'L' + f(q[0]) + ' ' + f(q[1] - 9) + 'L' + f(q[0] + 9) + ' ' + f(q[1] + 6) + 'Z" fill="#fff" stroke="#6B4A22" stroke-width="1.6" stroke-linejoin="round"/>' : '<rect x="' + f(q[0] - 4) + '" y="' + f(q[1] - 4) + '" width="8" height="8" fill="#fff" stroke="#6B4A22" stroke-width="1.6"/>'); place(q, m.n, F.m, C.area, 12); said.add(norm(m.n)); });
    const cnt = (k?: number | null) => k != null && G[k] ? G[k].count : 0; if (!sm) stops.slice().sort((a, b) => cnt(b.k) - cnt(a.k)).forEach(s => { if (s.off || !s.n || said.has(norm(s.n))) return; if (place(s.q!, s.n, F.stop, '#7A1F33', R + 4, s.k, now && s.k != null ? site(s.k) : '')) said.add(norm(s.n)); });
    // how much shows at this zoom, and what kind of place each one is
    const cls = (i: number) => { const t = G[i].type, n = nameOf(i); return t === 'Water' ? 'w' : t === 'Mountain' ? 'm' : t === 'Region' || t === 'Valley' || t === 'Island' || /^(arabah|negeb|shephelah|bashan|gilead|goshen)$|\b(wilderness|valley|plain|land|country|territory)\b/i.test(n) ? 'r' : t === 'Landmark' || t === 'Path' || /\b(gate|tower|pool|house|hall|holy|altar|street|field|wall|square|city of (david|the lord|palms)|zion|there)\b/i.test(n) ? 'x' : 'c'; }, min = S > 8 ? 36 : S > 4 ? 22 : S > 2.4 ? 9 : S > 1.4 ? 4 : S > .5 ? 2 : 0;
    type It = { i: number | null; n: string; q: number[]; t: string; c: number; u?: boolean }
    const draw = (x: It): boolean => { const q = x.q; if (!x.n || said.has(norm(x.n)) || pts.some(p => Math.hypot(p[0] - q[0], p[1] - q[1]) < 7)) return false;
      if (x.t === 'r') { const w = wd(x.n, F.r) * 1.14; if (!free(q[0] - w / 2, q[1] - 9, w, 13)) return false; said.add(norm(x.n)); txt.push(T(x.n, q[0], q[1], 'middle', F.r, '#86663A', x.i, 'letter-spacing:.08em')); return true; }
      if (!free(q[0] - 4, q[1] - 4, 8, 8, false)) return false; const n0 = box.length, b = x.c >= 40 && x.t === 'c', m = x.c >= 12 && x.t === 'c'; box.push([q[0] - 4, q[1] - 4, 8, 8]);
      if (!place(q, x.n, x.t === 'w' ? F.w : b ? F.b : m ? F.m : F.s, x.t === 'w' ? '#2F6377' : x.t === 'm' ? '#6B4A22' : now ? '#7A1F33' : C.ink, b ? 8 : 6, x.i, now ? site(x.i!) : '')) { box.length = n0; return false; } said.add(norm(x.n)); pts.push(q); const c = 'cx="' + f(q[0]) + '" cy="' + f(q[1]) + '"', ink = now ? '#7A1F33' : C.ink;
      dots.push(x.t === 'm' ? '<path d="M' + f(q[0] - 5) + ' ' + f(q[1] + 4) + 'L' + f(q[0]) + ' ' + f(q[1] - 5) + 'L' + f(q[0] + 5) + ' ' + f(q[1] + 4) + 'Z" fill="#8A6A3C" stroke="' + C.halo + '" stroke-width="1"/>' : x.t === 'w' ? '<circle ' + c + ' r="2.4" fill="#3F7E95"/>' : x.u ? '<circle ' + c + ' r="3" fill="' + C.halo + '" stroke="' + ink + '" stroke-width="1.3"/>' : b ? '<circle ' + c + ' r="4.6" fill="' + ink + '" stroke="' + C.halo + '" stroke-width="1.6"/><circle ' + c + ' r="1.6" fill="' + C.halo + '"/>' : '<circle ' + c + ' r="' + (m ? 3.2 : 2.5) + '" fill="' + ink + '" stroke="' + C.halo + '" stroke-width="1"/>'); return true; };
    if (now && op.names !== false) { const rk = S > 6 ? 2 : S > 3 ? 3 : S > 1.2 ? 4 : S > .5 ? 6 : 8; let n = 0; N!.a.forEach(a => { const nm = a[0].toLowerCase().replace(/(^|[\s-])\S/g, c => c.toUpperCase()), q = P(a[1], a[2]), fo = '600 12px Inter,sans-serif', w = wd(nm, fo) * 1.1; if (free(q[0] - w / 2, q[1] - 11, w, 14)) txt.push(T(nm, q[0], q[1], 'middle', fo, C.area, null, 'letter-spacing:.06em')); });
      N!.t.forEach(t => { if (t[3] > rk || n >= 26 || said.has(norm(t[0]))) return; const q = P(t[1], t[2]); if (!free(q[0] - 4, q[1] - 4, 8, 8, false) || pts.some(p => Math.hypot(p[0] - q[0], p[1] - q[1]) < 6)) return; if (!place(q, t[0], t[3] <= 4 ? F.m : F.s, C.ink, 7)) return; n++; pts.push(q); box.push([q[0] - 4, q[1] - 4, 8, 8]); said.add(norm(t[0])); dots.push('<rect x="' + f(q[0] - 2.8) + '" y="' + f(q[1] - 2.8) + '" width="5.6" height="5.6" rx="1" fill="' + C.ink + '" stroke="' + C.halo + '" stroke-width="1"/>'); }); }
    if (op.names !== false && !sm) { const it: It[] = [];
      if (!plan) G.forEach((e, i) => { const g = e.at; if (!g || g[0] < lat0 || g[0] > lat1 || g[1] < lon0 || g[1] > lon1 || i === op.main || (now && !N!.m[String(i)])) return; if (op.eraOnly !== false && !now && !(P0.era(i) & era)) return;
        const t = cls(i); if (t === 'x' && S > .06) return; const nt = P0.nt(i), c = op.eraOnly !== false && !now && era === 2 ? nt * 4 : e.count, un = e.near;
        if (t === 'r' ? !(S > .6 && c >= 12) || now : c < min || (un && S >= 2.4 && !(era === 1 && c >= 40))) return; it.push({ i: i, n: clean(e.name), q: P(g[0], g[1]), t: t, c: c, u: un }); });
      it.sort((a, b) => b.c - a.c); const wide = op.max || Math.min(90, Math.round(W * H / 3000)); let n = 0; const go = (x: It) => { if (n < wide && draw(x)) n++; }, AR = new Set(areas.map(a => norm(a.n || ''))), dead = (x: It) => x.t !== 'c' && AR.has(norm(x.n));
      const by = (nm: string) => P0.by[nm]?.find(x => x.kind === 'place')?.n ?? null;
      ['saltsea', 'greatsea', 'chinnereth', 'seaofchinnereth', 'seaofgalilee', 'seaoftiberias', 'deadsea', 'lakeofgennesaret', 'redsea', 'jordan', 'jabbok', 'arnon', 'kishon', 'euphrates', 'tigris', 'nile'].forEach(x => said.add(x));
      // the best known towns, then the waters, then the areas, then everything else that fits
      it.filter(x => x.t === 'c' && x.c >= 40).forEach(go);
      if (!plan) { const wt = (nm: string, rows: string[], spots: number[][], fs: number, key?: string) => { const fo = 'italic 500 ' + fs + 'px Literata,Georgia,serif', w = Math.max(...rows.map(r => wd(r, fo))) * 1.04; for (const g of spots) { const q = P(g[0], g[1]); if (free(q[0] - w / 2, q[1] - fs, w, fs * 1.15 * rows.length + 2)) { const k = by(key || nm); rows.forEach((r, i) => txt.push('<text' + (k != null ? ' data-k="' + k + '"' : '') + ' x="' + f(q[0]) + '" y="' + f(q[1] + i * fs * 1.15) + '" text-anchor="middle" style="font:' + fo + ';fill:#2F6377;letter-spacing:.03em;paint-order:stroke;stroke:' + C.sea + ';stroke-width:3px;stroke-linejoin:round">' + r + '</text>')); return; } } };
        const rv = (nm: string, spots: number[][]) => { const k = by(nm); for (const g of spots) { const q = P(g[0], g[1]); if (q[0] > 0 && q[0] < W && q[1] > 0 && q[1] < H && place(q, nm, F.w, '#2F6377', 6, k)) return; } };
        if (S < 3.2) wt('Dead Sea', ['Dead', 'Sea'], [[31.52, 35.49], [31.62, 35.51], [31.35, 35.49]], S < 1 ? 14 : 12, 'Salt Sea'); if (S < 1.5) wt('Sea of Galilee', ['Sea of', 'Galilee'], [[32.83, 35.59], [32.8, 35.585], [32.85, 35.6]], S < .7 ? 13 : 10); else if (S < 3) rv('Sea of Galilee', [[32.82, 35.64]]);
        if (S > .8) wt(now ? 'Mediterranean Sea' : 'The Great Sea', S < 3 ? (now ? ['Mediterranean', 'Sea'] : ['The Great', 'Sea']) : [now ? 'Mediterranean Sea' : 'The Great Sea'], S < 4 ? [[32.2, 34.45], [32.6, 34.6], [31.9, 34.3], [33.2, 34.6], [32.8, 33.9]] : [[33.8, 31], [34.1, 27], [33.6, 33], [35, 19]], S < 4 ? 12.5 : 13, 'Great Sea'); if (S > 3) wt('Red Sea', ['Red Sea'], [[27.2, 34.6], [26, 35.6], [24, 36.6]], 12);
        if (S > 9) { wt(now ? 'Black Sea' : 'Black Sea', ['Black Sea'], [[43, 34], [42.4, 36]], 12, '-'); }
        if (S < 4) rv('Jordan', [[32.05, 35.55], [32.4, 35.56], [31.9, 35.54], [32.95, 35.63]]); if (S < 2.4) { rv('Jabbok', [[32.17, 35.75], [32.2, 35.65]]); rv('Arnon', [[31.46, 35.68]]); rv('Kishon', [[32.68, 35.12], [32.62, 35.2]]); } if (S > 5) { rv('Euphrates', [[35.2, 40.4], [34.4, 41.2], [36.4, 38.2]]); rv('Tigris', [[35, 43.5], [36.6, 42.6]]); rv('Nile', [[28.2, 30.7], [29.5, 31.2], [27, 31.4]]); } }
      areas.forEach(a => { if (!a.l || !a.n || op.areaNames === false) return; const ys = a.p.map(g => g[0]), xs = a.p.map(g => g[1]); if ((Math.max(...ys) - Math.min(...ys)) * sx < 26 || (Math.max(...xs) - Math.min(...xs)) * sx < 34) return; const q = P(a.l[0], a.l[1]), fo = '600 ' + (S > 6 ? 12.5 : plan ? 13 : 15) + 'px Literata,Georgia,serif', w = wd(a.n, fo) * 1.1; for (const d of [[0, 0], [0, -22], [0, 22], [-26, 0], [26, 0], [0, -44], [0, 44], [-26, 30], [26, 30]]) if (free(q[0] + d[0] - w / 2, q[1] + d[1] - 13, w, 17)) { txt.push(T(a.n, q[0] + d[0], q[1] + d[1], 'middle', fo, C.area, null, 'letter-spacing:.05em')); said.add(norm(a.n)); break; } });
      it.filter(x => !dead(x)).forEach(go);
      // region names of the Roman period, where there is still room
      if (AN && !now && era === 2 && S > 5) { let k = 0; AN.labels.forEach(l => { if (k >= 7 || l[1] !== 'r' || !((l[2] === 0 && l[3] === 0) || (l[2] <= 100 && l[3] >= -30)) || !hit(l[4])) return; const a = l[4][0], b = l[4][l[4].length - 1]; if (Math.hypot(b[0] - a[0], b[1] - a[1]) < S * .06) return; const g = l[4][Math.floor(l[4].length / 2)], q = P(g[1], g[0]); if (draw({ i: null, n: clean(l[0]), q: q, t: 'r', c: 0 })) k++; }); }
    } else if (areas.length && op.areaNames !== false && !op.noNames) areas.forEach(a => { if (!a.l || !a.n) return; const q = P(a.l[0], a.l[1]), fo = '700 10px Literata,Georgia,serif', w = wd(a.n, fo); if (free(q[0] - w / 2, q[1] - 9, w, 11)) txt.push(T(a.n, q[0], q[1], 'middle', fo, C.area)); });
    if (op.scale !== false && !sm) o.push('<g transform="translate(14,' + (H - 12) + ')">' + scale(sx, now) + '</g>');
    o.push(dots.join(''), txt.join(''), '</svg>'); return o.join('');
}
