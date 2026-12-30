// Money, weights and measures: the live app's mnCurr, mnFmt, msFmt, mnVals and msVals. Figures come from data/money.json and data/measure.json
import { BOOKS } from '../lib/bible'

export type Unit = [id: string, name: string, plural: string, size: number, line: string, kjv: string, bsb: string, word: string, from: string, note: string]
export type Cur = [code: string, sign: string, name: string, wage: number, perEuro: number, source: string]
type Amount = [n: number | [number, string][], what?: string | number]
type Found = [b: number, cv: string, amounts: Amount[]]
export type Money = { d: string; m: { S: number; G: number }; cur: Cur[]; c: Unit[]; w: Unit[]; v: Record<string, Found[]> }
export type Measure = { l: Unit[]; v: Unit[]; x: Record<'l' | 'v', [string, string, string, number[], string][]>; g: Record<string, Found[]> }
export type Kind = 'c' | 'w' | 'l' | 'v'
export type Own = { cur?: string; w?: Record<string, number> } // the chosen currency, and a person's own daily wage in each
export const KINDS: [Kind, string][] = [['c', 'Money'], ['w', 'Weight'], ['l', 'Length'], ['v', 'Volume']]

const whole = (k: string) => k === 'JPY' || k === 'KRW'
export function currency(M: Money, own: Own | null) {
  const c = M.cur.find(x => x[0] === own?.cur) ?? M.cur[0], w = +(own?.w?.[c[0]] ?? 0) || 0
  return { k: c[0], s: c[1], n: c[2], w: w || c[3], own: !!w, src: c[5], fx: c[4] / M.cur[0][4], int: whole(c[0]) }
}
type C = ReturnType<typeof currency>
export function price(c: Pick<C, 's' | 'int'>, x: number): string {
  if (!(x > 0)) return c.s + '0'
  const big = ([[1e12, ' trillion'], [1e9, ' billion'], [1e6, ' million']] as const).find(b => x >= b[0] * .9995)
  if (big) { const q = x / big[0]; return c.s + (q >= 100 ? Math.round(q).toLocaleString('en-US') : q.toFixed(1).replace(/\.0$/, '')) + big[1] }
  return c.s + (c.int || x >= 100 ? Math.round(x).toLocaleString('en-US') : x.toFixed(2).replace(/\.00$/, ''))
}
const num = (x: number) => x.toLocaleString('en-US', { maximumFractionDigits: 2 }), gram = (g: number) => g >= 1000 ? num(Math.round(g / 100) / 10) + ' kg' : num(Math.round(g * 100) / 100) + ' g', cap = (t: string) => t.charAt(0).toUpperCase() + t.slice(1)
export function size(k: 'l' | 'v', x: number, im: boolean): string { // centimetres or litres
  const n = (v: number, d: number) => v.toLocaleString('en-US', { maximumFractionDigits: d }), a = (v: number) => v >= 100 ? n(+v.toPrecision(3), 0) : n(v, v >= 10 ? 1 : 2)
  if (k === 'l') {
    if (im) { const q = x / 2.54; return q < 36 ? n(q, 1) + ' in' : q / 12 < 2000 ? (q / 12 >= 100 ? a(q / 12) : n(q / 12, 1)) + ' ft' : a(q / 63360) + ' mi' }
    return x < 100 ? n(x, 1) + ' cm' : x < 1e5 ? a(x / 100) + ' m' : a(x / 1e5) + ' km'
  }
  if (im) { const g = x / 3.78541; return g < 1 ? n(g * 4, 2) + ' qt' : a(g) + ' gal' }
  return x < 1 ? n(x * 1000, 0) + ' ml' : a(x) + ' L'
}
export const read = (raw: string) => Math.min(1e9, Math.max(0, parseFloat(raw.replace(/,/g, '')) || 0))
export const typed = (t: string) => t.replace(/[^\d.,]/g, '').slice(0, 12)
export const step = (raw: string, d: number) => String(Math.max(0, Math.round((read(raw) + d) * 100) / 100))

const FIRST: Record<Kind, string> = { c: 'denarius', w: 'shekel', l: 'cubit', v: 'ephah' }
export type Sum = { units: [string, string][]; unit: string; big: string; sub: string; gram: string; head: string; rows: { id: string; n: string; d: string; v: string }[]; seen: { t: string; r: string; d: string; v: string }[] }
export function moneySum(M: Money, own: Own | null, k: 'c' | 'w', uid: string | null, raw: string, metal: 'S' | 'G'): Sum {
  const c = currency(M, own), L = M[k], u = L.find(x => x[0] === uid) ?? L.find(x => x[0] === FIRST[k])!, n = read(raw), val = (x: Unit) => k === 'c' ? x[3] * c.w : x[3] * M.m[metal] * c.fx, tot = n * u[3]
  const same = L.filter(x => x[3] > u[3]).map(x => ({ x, q: tot / x[3] })).filter(z => z.q >= 1 && Math.abs(z.q - Math.round(z.q)) < 1e-6 && z.q < 1000).pop()
  const days = tot >= 600 ? `About ${num(Math.round(tot / 300 * 10) / 10)} years of wages` : tot >= 1 ? num(tot) + (tot === 1 ? ' day’s wage' : ' days’ wages') : 'Part of a day’s wage'
  return {
    units: L.map(x => [x[0], n === 1 ? x[1] : cap(x[2])]), unit: u[0], big: price(c, n * val(u)), gram: gram(tot), seen: [],
    sub: (k === 'c' ? days : `The price of that much ${metal === 'S' ? 'silver' : 'gold'} now`) + (same ? `, the same as ${num(Math.round(same.q))} ${Math.round(same.q) === 1 ? same.x[1].toLowerCase() : same.x[2]}` : ''),
    head: k === 'c' ? 'What one of each is worth' : `One of each, in ${metal === 'S' ? 'silver' : 'gold'}`,
    rows: L.map(x => ({ id: `${k}:${x[0]}`, n: x[1], d: k === 'c' ? x[4] : `${x[4]}, ${gram(x[3])}`, v: price(c, val(x)) })),
  }
}
const FR: Record<string, string> = { 0.5: '½', 0.25: '¼', 0.3333: '⅓', 0.1667: '⅙', 0.1: 'a tenth', 0.2: 'two tenths', 0.3: 'three tenths' }
const part = (q: number) => FR[String(q)] || (q % 1 === .5 ? Math.floor(q) + '½' : q.toLocaleString('en-US', { maximumFractionDigits: 2 }))
export function measureSum(M: Measure, k: 'l' | 'v', uid: string | null, raw: string, im: boolean): Sum {
  const L = M[k], u = L.find(x => x[0] === uid) ?? L.find(x => x[0] === FIRST[k])!, n = read(raw), tot = n * u[3], f = (x: number) => size(k, x, im)
  const same = L.filter(x => x !== u && x[3] !== u[3]).map(x => ({ x, q: tot / x[3] })).filter(z => z.q >= 1 && z.q < 1000 && Math.abs(z.q - Math.round(z.q)) < .012).sort((a, b) => a.q - b.q)[0]
  return {
    units: L.map(x => [x[0], n === 1 ? x[1] : x[2].replace(/^\w/, c => c.toUpperCase())]), unit: u[0], big: n ? f(tot) : '0', gram: '', head: 'One of each, from the smallest',
    sub: u[4] + (same ? `. The same as ${part(Math.round(same.q))} ${Math.round(same.q) === 1 ? same.x[1].toLowerCase() : same.x[2]}` : ''),
    rows: L.map(x => ({ id: `${k}:${x[0]}`, n: x[1], d: x[4], v: f(x[3]) })),
    seen: M.x[k].map(x => ({ t: x[0], r: x[1], d: x[2], v: 'About ' + x[3].map(q => f(q * L.find(y => y[0] === x[4])![3])).join(x[4] === 'metretes' ? ' to ' : ' by ') })),
  }
}
export const moneyFoot = (M: Money, own: Own | null) => { const c = currency(M, own); return `These are comparisons, not exact values. Coins are counted in days of farm wages: ${price(c, c.w)} a day (${c.own ? 'your figure' : c.src}). Weights use the price of pure metal: silver ${price(c, M.m.S * c.fx)} and gold ${price(c, M.m.G * c.fx)} a gram. Figures from ${M.d}. Ancient weights varied.` }
export const measureFoot = (k: 'l' | 'v') => k === 'l' ? 'These are estimates. They take a cubit of 45.7 cm (18 inches) and a long cubit a handbreadth longer, as common Bible tables do. Ancient cubits ran from about 44 to 53 cm.' : 'These are estimates. They take an ephah and a bath of 22 litres, as common Bible tables do. Some scholars put them higher or lower, and the other sizes move with them.'

// one coin, weight or measure: what it is, and every verse that names it with the amount
export type Term = { n: string; v: string; d: string; lang: string; word: string; bsb: string; kjv: string; from: string; note: string; head: string; verses: { b: number; c: number; v: number; ref: string; a: string[] }[] }
const said = (V: Found[], how: (a: Amount) => string) => V.map(v => { const [c, n] = v[1].split(':').map(Number); return { b: v[0], c, v: n, ref: `${BOOKS[v[0]][0]} ${v[1]}`, a: v[2].map(how) } })
const base = (u: Unit, V: Found[]) => ({ n: u[1], word: u[7], bsb: u[6], kjv: u[5], from: u[8], note: u[9], head: `In the Bible, ${V.length}${V.length === 1 ? ' verse' : ' verses'}` })
export function moneyTerm(M: Money, own: Own | null, id: string): Term | null {
  const k = id[0] as 'c' | 'w', u = M[k]?.find(x => x[0] === id.slice(2)); if (!u) return null
  const c = currency(M, own), V = M.v[id] ?? [], un = Object.fromEntries(M.w.map(x => [x[0][0], x])), MN: Record<string, string> = { S: 'silver', G: 'gold', B: 'bronze' }, HF: Record<number, string> = { .5: 'Half a', .25: 'A quarter of a', .33333: 'A third of a' }
  const metal = (g: number, m: 'S' | 'G') => price(c, g * M.m[m] * c.fx), cnt = (q: number, x: Unit) => HF[q] ? `${HF[q]} ${x[1].toLowerCase()}` : `${num(q)} ${q === 1 ? x[1].toLowerCase() : x[2]}`
  const how = (a: Amount) => {
    if (k === 'c') { const n = a[0] as number; return `${num(n)} ${n === 1 ? u[1].toLowerCase() : u[2]}${id === 'c:stater' && n === 30 ? ', if they were this coin' : ''}, about ${price(c, n * u[3] * c.w)}` }
    const p = a[0] as [number, string][], g = p.reduce((n, q) => n + (q[0] === .33333 ? 1 / 3 : q[0]) * un[q[1]][3], 0), w = p.map(q => cnt(q[0], un[q[1]])).join(' and '), m = String(a[1])
    return m === 'W' ? `${w}, about ${gram(g)}` : m === 'B' ? `${w} of bronze, about ${gram(g)}` : `${w} of ${MN[m]}, about ${metal(g, m as 'S' | 'G')}`
  }
  const b = base(u, V)
  return { ...b, note: b.note + (id === 'w:shekel' ? ' The gifts in Numbers 7 are the same twelve times, so one set is shown.' : ''), v: k === 'c' ? price(c, u[3] * c.w) : metal(u[3], 'S'), d: k === 'c' ? u[4] : `${u[4]}, about ${gram(u[3])}. The price is for silver.`, lang: k === 'c' ? 'Greek' : 'Hebrew', verses: said(V, how) }
}
export function measureTerm(M: Measure, id: string, im: boolean): Term | null {
  const k = id[0] as 'l' | 'v', u = M[k]?.find(x => x[0] === id.slice(2)); if (!u) return null
  const V = M.g[id] ?? [], low = u[1].toLowerCase(), nm = (q: number) => part(q) + (q < 1 ? ` of ${/^[aeiou]/i.test(u[1]) ? 'an' : 'a'} ${low}` : ` ${q === 1 ? u[0] === 'sabbath' ? u[1] : low : u[2]}`)
  return { ...base(u, V), v: size(k, u[3], im), d: u[4], lang: /[\u0370-\u03FF\u1F00-\u1FFF]/.test(u[7]) ? /[\u05D0-\u05EA]/.test(u[7]) ? 'Hebrew and Greek' : 'Greek' : 'Hebrew',
    verses: said(V, a => `${nm(a[0] as number).replace(/ (cubits?)$/, a[1] ? ' long $1' : ' $1')}, about ${size(k, (a[0] as number) * u[3] * (a[1] ? 7 / 6 : 1), im)}`) }
}
export const seeAlso = (X: Record<string, number[][]> | undefined, cv: string) => (X?.[cv] ?? []).map(q => ({ b: q[0], c: q[1], v: q[2], z: q.length > 3 && q[3] === q[1] ? q[4] : undefined, t: `${BOOKS[q[0]][0]} ${q[1]}:${q[2]}${q.length > 3 ? `–${q[3] !== q[1] ? `${q[3]}:` : ''}${q[4]}` : ''}` }))
