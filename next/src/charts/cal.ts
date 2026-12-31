// The Hebrew calendar as it is worked out today (the fixed rules of Hillel II), in whole days since 1 January 1970: the live app's own HC, hcF, hcWhen, hcNext, hcVals and hcIcs.
// The events of the Bible are shown with the Bible's own month and day only, never with a modern date.
import lists from './lists.json'

export type Month = { y: number; n: number; t: string; len: number; s: number } // n: the Bible's own number, counted from Nisan; the added Adar I has none. s: its first day
export type Feast = { id: string; t: string; n: number; d: number; len: number; r: string; a: string; b: string[]; c: string[]; eve?: number; o?: number; x?: string }
export type Round = { id: string; t: string; w: string; r: string; a: string; b: string[]; c: string[]; x?: string; y?: string; f?: [number, number, string, string][] }
type Ev = { n: number; d: number; t: string; r: string }
export const EV = lists.ev as Ev[], FEASTS = lists.fe as Feast[], ROUNDS = lists.tr as unknown as Round[]
const ORD = lists.ord, ALT = lists.alt as Record<string, string>

const leap = (y: number) => (7 * y + 1) % 19 < 7
const el = (y: number) => { const m = Math.floor((235 * y - 234) / 19), p = 12084 + 13753 * m, d = m * 29 + Math.floor(p / 25920); return (3 * (d + 1)) % 7 < 3 ? d + 1 : d }
export const newYear = (y: number) => { const a = el(y - 1), b = el(y), c = el(y + 1); return b + (c - b === 356 ? 2 : b - a === 382 ? 1 : 0) - 1373428 + 1 - 719163 }
const years = new Map<number, Month[]>()
export function yearOf(y: number): Month[] { // the months from Tishri
  const had = years.get(y); if (had) return had
  const L = newYear(y + 1) - newYear(y), M: [number, string, number][] = [[7, 'Tishri', 30], [8, 'Cheshvan', L % 10 === 5 ? 30 : 29], [9, 'Kislev', L % 10 === 3 ? 29 : 30], [10, 'Tevet', 29], [11, 'Shevat', 30], ...(leap(y) ? [[0, 'Adar I', 30], [12, 'Adar II', 29]] : [[12, 'Adar', 29]]) as [number, string, number][], [1, 'Nisan', 30], [2, 'Iyar', 29], [3, 'Sivan', 30], [4, 'Tammuz', 29], [5, 'Av', 30], [6, 'Elul', 29]]
  let s = newYear(y)
  const out = M.map(m => { const o = { y, n: m[0], t: m[1], len: m[2], s }; s += m[2]; return o })
  years.set(y, out); return out
}
export const at = (k: number): Month => { let y = new Date(k * 864e5).getUTCFullYear() + 3760; if (k >= newYear(y + 1)) y++; return yearOf(y).find(m => k >= m.s && k < m.s + m.len)! }
export const today = () => { const d = new Date(); return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5 }

const wd = (k: number) => new Date(k * 864e5).getUTCDay(), yr = (k: number) => new Date(k * 864e5).getUTCFullYear()
export function fmt(k: number, year?: boolean, week?: 1 | 2) {
  return new Date(k * 864e5).toLocaleDateString('en-GB', { day: 'numeric', month: week === 2 ? 'long' : 'short', timeZone: 'UTC', ...(year ? { year: 'numeric' as const } : {}), ...(week ? { weekday: week === 2 ? 'long' as const : 'short' as const } : {}) }).replace(/\bSept\b/, 'Sep')
}
export type When = { a: number; b: number; m: Month }
// when a feast falls, from the day k0 on
export function when(f: Feast, k0: number, n = 1): When[] {
  const R: When[] = [], y0 = at(k0).y
  for (let y = y0 - 1; R.length < n && y < y0 + 12; y++) for (const m of yearOf(y)) { const a = m.s + f.d - 1; if (m.n === f.n && a + f.len > k0 && R.length < n) R.push({ a, b: a + f.len - 1, m }) }
  return R
}
// the coming dates of a New Moon, a Sabbath year or a fast. A fast that falls on a Sabbath moves to the next day
export function next(f: Round, td: number): { k: number; t: string; s: string }[] {
  const y0 = at(td).y, d = (k: number) => fmt(k, true, 2), R: { k: number; t: string; s: string }[] = []
  if (f.y === 'm') for (let y = y0; R.length < 4; y++) for (const m of yearOf(y)) if (m.s > td && R.length < 4) R.push({ k: m.s, t: '1 ' + m.t, s: d(m.s) })
  if (f.y === 's') for (let y = y0 % 7 ? y0 + 7 - y0 % 7 : y0; R.length < 3; y += 7) R.push({ k: newYear(y), t: 'Hebrew year ' + y, s: `${fmt(newYear(y), true)} to ${fmt(newYear(y + 1) - 1, true)}` })
  for (const x of f.f ?? []) for (let y = y0; ; y++) { let k = yearOf(y).find(q => q.n === x[0])!.s + x[1] - 1; if (wd(k) === 6) k++; if (k >= td) { R.push({ k, t: x[2], s: `${d(k)} · ${x[3]}` }); break } }
  return R.sort((a, b) => a.k - b.k)
}
const span = (f: Feast, m: Month) => `${f.d}${f.len > 1 && f.d + f.len - 1 <= m.len ? ` to ${f.d + f.len - 1}` : ''} ${m.t}`
export type CardOf = { id: string; t: string; s: string; w: string; i: string; first: boolean }
function card(f: Feast, w: When, td: number, first = false): CardOf {
  const i = td >= w.a && td <= w.b ? f.len > 1 ? `day ${td - w.a + 1} of ${f.len}` : 'today' : first ? w.a - td === 1 ? 'tomorrow' : `in ${w.a - td} days` : f.eve ? 'evening' : f.len > 1 ? `${f.len} days` : ''
  return { id: f.id, t: f.t, s: `${span(f, w.m)} · ${f.r}`, w: fmt(w.a, yr(w.a) !== yr(td)), i, first }
}
export type Day = { n: number; g: string; feast: boolean; event: boolean; now: boolean; col: number; label: string }

// one month, around the day k; sel: the day that was tapped, or null for the whole month
export function month(k: number, sel: number | null, td: number) {
  const M = at(k), E = M.n ? EV.filter(e => e.n === M.n) : [], end = M.s + M.len - 1, FE = FEASTS.map(f => ({ f, w: when(f, M.s)[0] })).filter(x => x.w.a <= end).sort((a, b) => a.w.a - b.w.a), days: Day[] = []
  for (let d = 1; d <= M.len; d++) {
    const q = M.s + d - 1, g = new Date(q * 864e5), F = FE.filter(x => q >= x.w.a && q <= x.w.b), n = E.filter(e => e.d === d).length
    days.push({ n: d, g: d === 1 || g.getUTCDate() === 1 ? fmt(q) : String(g.getUTCDate()), feast: F.length > 0, event: n > 0, now: q === td, col: d === 1 ? g.getUTCDay() + 1 : 0, label: `${d} ${M.t}, ${fmt(q, true, 2)}${q === td ? ', today' : ''}${F.map(x => ', ' + x.f.t).join('')}${n ? `, ${n}${n === 1 ? ' event' : ' events'} in the Bible` : ''}` })
  }
  const L = sel ? E.filter(e => e.d === sel) : [...E].sort((a, b) => (a.d || 99) - (b.d || 99)), kk = M.s + (sel || 1) - 1, FF = sel ? FE.filter(x => kk >= x.w.a && kk <= x.w.b) : FE
  let was = -1
  return {
    t: `${M.t} ${M.y}`, s: M.n ? ORD[M.n] + ' month' : 'Extra month in a leap year', s2: `${fmt(M.s, yr(M.s) !== yr(end))} to ${fmt(end, true)}`, away: td < M.s || td > end, prev: M.s - 1, next: end + 1, days,
    head: sel ? `${sel} ${M.t} · ${fmt(kk, false, 1)}` : 'In the Bible, this month', feasts: FF.map(x => card(x.f, x.w, td)),
    events: L.map(e => { const z = e.d === was ? '' : e.d ? String(e.d) : '–'; was = e.d; return { d: z, t: e.t, r: e.r, s: e.r + (e.d ? '' : ' · day not given') } }),
    none: L.length || FF.length ? '' : sel ? 'The Bible gives no event for this day.' : 'The Bible dates nothing to this month. It is added so that Passover stays in spring.',
    note: `${ALT[M.n] ? `${M.t} is ${ALT[M.n]}. ` : ''}Each day begins at sunset the evening before. Today’s calendar is worked out by fixed rules. In Bible times a month began when the new moon was seen, so the events show only the Bible’s own month and day.${M.n === 10 || M.n === 7 || M.n === 2 ? ' Some count the months of the flood from autumn instead of spring.' : ''}`,
  }
}
export function feasts(td: number) {
  const A = FEASTS.map(f => ({ f, w: when(f, td)[0] })), S = [...A].sort((a, b) => a.w.a - b.w.a)
  return { next: card(S[0].f, S[0].w, td, true), law: A.filter(x => !x.f.o).map(x => card(x.f, x.w, td)), other: A.filter(x => x.f.o).map(x => card(x.f, x.w, td)), rounds: ROUNDS.map(f => ({ id: f.id, t: f.t, s: f.w })), note: 'The date is the daytime. Each feast begins at sunset the evening before, except Passover, which begins at twilight on the day itself. Dates follow the Jewish calendar used today, and are worked out on this phone.' }
}
// a year of the Bible, from Nisan to Adar
export const yearNow = (td: number) => { const h = at(td); return h.n >= 1 && h.n <= 6 ? h.y : h.y - 1 }
export function year(Y: number, td: number) {
  const ms = yearOf(Y).filter(m => m.n >= 1 && m.n <= 6).concat(yearOf(Y + 1).filter(m => !m.n || m.n >= 7)), z = ms[ms.length - 1]
  return {
    t: `Nisan ${Y} to Adar ${Y + 1}`, s: `${fmt(ms[0].s, true)} to ${fmt(z.s + z.len - 1, true)}${ms.length > 12 ? ' · 13 months' : ''}`,
    months: ms.map(m => { const n = m.n ? EV.filter(x => x.n === m.n).length : 0; return { k: m.s, now: td >= m.s && td < m.s + m.len, n: m.n ? String(m.n) : '+', t: m.t, s: `${fmt(m.s)} to ${fmt(m.s + m.len - 1)}${n ? ` · ${n}${n === 1 ? ' event' : ' events'}` : ''}`, f: FEASTS.filter(f => f.n === m.n).map(f => f.t.replace(/ \(.*/, '')).join(', ') } }),
    note: 'The Bible counts the months from Nisan (Exodus 12:2). The Jewish year number changes later, at Tishri, the seventh month. A leap year has an extra month of Adar.',
  }
}
// the page of a feast, or of what comes round every week, month or few years
export function page(id: string, td: number) {
  const r = ROUNDS.find(x => x.id === id), f = FEASTS.find(x => x.id === id), x = r ?? f
  if (!x) return null
  const same = { t: x.t.replace(/ \(.*/, ''), a: x.a, r: x.r, x: x.x ?? '', groups: [{ h: 'In the Old Testament', l: x.b }, { h: 'In the New Testament', l: x.c }].filter(g => g.l.length) }
  if (r) return { ...same, w: r.w + '.', years: '', dates: next(r, td), feast: null, whens: [] as When[] }
  const F = f!, W = when(F, td, 5), w = W[0]
  return {
    ...same, feast: F, whens: W, dates: [] as { k: number; t: string; s: string }[], years: W.slice(1).map(q => fmt(q.a, true)).join(', ') + '.',
    w: `${span(F, w.m)}, the ${ORD[F.n].toLowerCase()} month. ${td >= w.a && td <= w.b ? `It is being kept now${F.len > 1 ? `, until ${fmt(w.b, true, 2)}` : ''}.` : F.eve ? `Next: at sunset on ${fmt(w.a, true, 2)}.` : `Next: ${fmt(w.a, true, 2)}, from sunset the evening before.`}`,
  }
}
// a calendar file with the feast's next years, since its date moves; the phone's calendar alerts the day before
export function ics(f: Feast, W: When[], now = new Date()): string {
  const c = (k: number) => new Date(k * 864e5).toISOString().slice(0, 10).replace(/-/g, ''), st = now.toISOString().replace(/[-:]|\.\d+/g, ''), t = f.t.replace(/([,;\\])/g, '\\$1')
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Verbo//Hebrew calendar//EN', ...W.flatMap(x => ['BEGIN:VEVENT', `UID:verbo-${f.id}-${c(x.a)}@verbo`, `DTSTAMP:${st}`, `DTSTART;VALUE=DATE:${c(x.a)}`, `DTEND;VALUE=DATE:${c(x.b + 1)}`, `SUMMARY:${t}`, `DESCRIPTION:${f.r}. ${f.eve ? 'Begins at sunset on this day.' : 'Begins at sunset the evening before.'}`, 'BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${t} is tomorrow`, 'TRIGGER:-PT15H', 'END:VALARM', 'END:VEVENT']), 'END:VCALENDAR', ''].join('\r\n')
}
