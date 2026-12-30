// The colors and pens of handwriting and drawings, as the live app has them (app.js: MB_PAL, NDR_C, PK_ALL, PN_*, mbDark, mbPaper, mbName, pnClean).
// A stroke keeps a color's name (ink, primary, ref, ent, word, gold, or p0 to p44); the look of the app only changes how it is shown.

const hex = (h: number, S: number, l: number) => { const f = (n: number) => { const k = (n + h / 30) % 12, a = S * Math.min(l, 1 - l); return Math.round(255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)))).toString(16).padStart(2, '0') }; return '#' + f(0) + f(8) + f(4) }
const hsl = (x: string): [number, number, number] => { const v = [1, 3, 5].map(i => parseInt(x.substr(i, 2), 16) / 255), M = Math.max(...v), m = Math.min(...v), d = M - m, l = (M + m) / 2; let h = 0; if (d) h = M === v[0] ? ((v[1] - v[2]) / d + 6) % 6 : M === v[1] ? (v[2] - v[0]) / d + 2 : (v[0] - v[1]) / d + 4; return [h * 60, d ? d / (1 - Math.abs(2 * l - 1)) : 0, l] }
const lum = (x: string) => { const f = (i: number) => { const v = parseInt(x.substr(i, 2), 16) / 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4) }; return .2126 * f(1) + .7152 * f(3) + .0722 * f(5) }
const con = (a: string, b: string) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05) }
const top: Record<number, number> = {}
const max = (h: number) => { h = Math.round(h); if (top[h]) return top[h]; let l = .62; while (con(hex(h, .72, l), '#ffffff') < 2.4) l -= .005; return top[h] = l }
const HUE = [350, 20, 40, 95, 150, 190, 218, 265, 315]
// all the colors of a pen: four rows by hue, from dark to light, and a row of greys and browns
export const ALL: string[] = [0, .34, .67, 1].map(k => HUE.map(h => hex(h, .72, .22 + (max(h) - .22) * k))).concat([['#111111', '#3a3a3c', '#5b5b60', '#7d7d84', '#4a3426', '#6b4a2f', '#8a6a4a', '#2b3a4f', '#4d6078']]).flat()
const tone: Record<string, string> = {}
// the same color for the Dark look, never too dim on the dark page
export function dark(c: string): string { const k = 'p' + c; if (tone[k]) return tone[k]; let [h, S, l] = hsl(c); l = Math.max(l, 1 - l * .62); S = Math.min(S, .8); let o = hex(h, S, l); for (let i = 0; i < 60 && con(o, '#1c1c1e') < 6; i++) o = hex(h, S, l += .01); return tone[k] = o }
// and for the Paper look: quiet ink, close to the paper
export function paper(c: string): string { const k = 'ep' + c; if (tone[k]) return tone[k]; const [h, S, l] = hsl(c); return tone[k] = hex(h, S * .42, Math.min(l, .42)) }
const NAMED: Record<string, string> = { ink: 'Black', blue: 'Blue', red: 'Red', green: 'Green', purple: 'Purple', orange: 'Orange' }
export function colorName(c: string): string {
  if (NAMED[c]) return NAMED[c]; if (!/^#[0-9a-f]{6}$/i.test(c)) return 'Color'
  const [h, S, l] = hsl(c); if (S < .1) return l < .15 ? 'Black' : l < .4 ? 'Dark grey' : 'Grey'
  const w = ([[12, 'red'], [32, S < .45 ? 'brown' : 'orange'], [52, 'gold'], [70, 'yellow'], [125, 'green'], [170, 'mint green'], [203, 'teal'], [240, 'blue'], [290, 'purple'], [338, 'pink'], [361, 'red']] as const).find(x => h < x[0])![1]
  return ((l < .3 ? 'Dark ' : l > .54 ? 'Light ' : '') + w).replace(/^./, z => z.toUpperCase())
}
// the six colors that come first, by name
export const SIX: [string, string][] = [['ink', 'Ink'], ['primary', 'Rose'], ['ref', 'Blue'], ['ent', 'Green'], ['word', 'Plum'], ['gold', 'Gold']]
export const okColor = (c: string) => SIX.some(x => x[0] === c) || (/^p\d{1,2}$/.test(c) && +c.slice(1) < ALL.length)
export const nameOf = (c: string) => (SIX.find(x => x[0] === c) ?? [0, /^p\d/.test(c) ? colorName(ALL[+c.slice(1)]) : 'Ink'])[1]

// pens: k is pen, cil (pencil) or hl (highlighter); w the thickness in points of the 436-wide page
export type Kind = 'pen' | 'cil' | 'hl'
export type Pen = { k: Kind; c: string; w: number }
export const RANGE: Record<Kind, [number, number]> = { pen: [.6, 9], cil: [.6, 9], hl: [5, 34] }
export const DEF: Record<Kind, number> = { pen: 2.1, cil: 2.4, hl: 14 }
export const KIND: Record<Kind, string> = { pen: 'Pen', cil: 'Pencil', hl: 'Highlighter' }
export const mm = (w: number) => (Math.round(w * 2.6) / 10).toFixed(1)
const STEPS = { pen: [.8, 1.6, 2.8, 4.6, 7.5], hl: [7, 12, 18, 25, 33] }
// the five thicknesses to choose from, with the one in use in the place of the nearest
export const widths = (k: Kind, w: number) => { const L = STEPS[k === 'hl' ? 'hl' : 'pen'].slice(); L[L.reduce((m, v, i) => Math.abs(v - w) < Math.abs(L[m] - w) ? i : m, 0)] = w; return L }
export const px = (k: Kind, w: number) => k === 'hl' ? w * .5 : w
export const FIVE: Pen[] = [{ k: 'pen', c: 'ink', w: 1.5 }, { k: 'pen', c: 'ref', w: 3 }, { k: 'pen', c: 'primary', w: 5.4 }, { k: 'cil', c: 'ink', w: 2.6 }, { k: 'hl', c: 'gold', w: 14 }]
// what is saved (the live app's verbo-dpens): five pens, the one in use, where the tools stand, folded, even lines, and the six colors that come first
export type Pens = { l: Pen[]; i: number; dk: 'b' | 't' | 'l' | 'r'; fold: 0 | 1; even: 0 | 1; six: string[] }
export function cleanPens(o: Partial<Pens> | null | undefined): Pens {
  const l0 = Array.isArray(o?.l) ? o!.l : undefined
  // the three pens start fine, medium and bold. A set saved before that, with all three still as thick as they came, is spread the same way
  if (l0 && [0, 1, 2].every(i => l0[i] && l0[i].k === 'pen' && Math.abs(l0[i].w - 2.4) < .001)) l0.slice(0, 3).forEach((z, i) => { z.w = [1.5, 3, 5.4][i] })
  const ok = (z: Pen | undefined): z is Pen => !!z && !!RANGE[z.k] && typeof z.c === 'string' && z.c.length < 12 && typeof z.w === 'number' && isFinite(z.w)
  const l = FIVE.map((z, i) => { const q = l0 && ok(l0[i]) ? l0[i] : z; return { k: q.k, c: okColor(q.c) ? q.c : 'ink', w: Math.max(RANGE[q.k][0], Math.min(RANGE[q.k][1], q.w)) } })
  const S = Array.isArray(o?.six) ? o!.six.filter((c, i, a) => typeof c === 'string' && okColor(c) && a.indexOf(c) === i) : []
  return { l, i: typeof o?.i === 'number' && o.i >= 0 && o.i < 5 ? o.i : 0, dk: o?.dk && /^[btlr]$/.test(o.dk) ? o.dk : 'b', fold: o?.fold ? 1 : 0, even: o?.even ? 1 : 0, six: S.concat(SIX.map(x => x[0]).filter(c => !S.includes(c))).slice(0, 6) }
}

// the colors on the page: .k-<name> gives a path its color in every look, as in the live app
let put = false
export function inkStyles() {
  if (put || typeof document === 'undefined') return; put = true
  const L = (f: (c: string) => string) => ALL.map((c, i) => `--pk-p${i}:${f(c)}`).join(';'), y = document.createElement('style'); y.id = 'vnext-ink'
  y.textContent = `html{--pk-gold:#D9B65C;${L(c => c)}}html[data-vbt=dark]{${L(dark)}}html[data-vbt=eink]{--pk-gold:#8C8F78;--pk-ref:#46586A;--pk-primary:#7C474C;--pk-ent:#456050;--pk-word:#5F4F6B;${L(paper)}}`
    + '.k-ink{stroke:var(--ink)}.k-primary{stroke:var(--pk-primary,var(--primary))}.k-ref{stroke:var(--pk-ref,var(--ref))}.k-ent{stroke:var(--pk-ent,var(--ent))}.k-word{stroke:var(--pk-word,var(--word))}.k-gold{stroke:var(--pk-gold)}'
    + ALL.map((_c, i) => `.k-p${i}{stroke:var(--pk-p${i})}`).join('')
  document.head.append(y)
}
// a color as it shows now, for a canvas or a button
export function css(c: string, at: Element = document.documentElement): string { const s = getComputedStyle(at); return s.getPropertyValue('--pk-' + c).trim() || s.getPropertyValue('--' + c).trim() || '#222' }
