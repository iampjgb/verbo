import { BOOKS } from '../lib/bible'
import { EV, FEASTS, ROUNDS, at, fmt, next, today, when, yearOf } from '../charts/cal'
import { currency, price, size, type Money, type Measure } from '../charts/money'
import W from '../words/lists.json'
import FOOD from '../things/food.json'
import RF from './rf.json'
import { X } from './files'
import { edit } from './text'
import type { Best, Open, Row } from './types'

// Feasts, months, letters, numbers, money, measures, food and the dictionaries, for Search (the live app's rfAll and rfFind)
// Each entry: n name, s the line under it, al its names as typed, ar as shown, x the words to look in, f facts, o and o2 the buttons of the best match
type E = { k: string; n: string; s: string; al: string[]; ar: string[]; x: string; f: [string, string][]; go: Open; o?: string; o2?: string; go2?: Open; c?: string; he?: boolean; ev?: boolean }
type Hit = E & { sc: number }

export const norm = (t: unknown) => { const x = String(t ?? ''); return x.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[\u2019\u2018'`]/g, '').replace(/[^a-z0-9\u0370-\u03ff\u05d0-\u05ea]+/g, ' ').trim().replace(/^the /, '').replace(/^(feast|festival) (of )?(the )?/, '').replace(/ (feast|festival)$/, '') || x.toLowerCase().trim() }
const FE = RF.FE as Record<string, string>, TR = RF.TR as Record<string, string>, MO = RF.MO as [number, string, string, string][], AL = RF.AL as Record<string, string>, NU = RF.NU as Record<string, string>, ORD = RF.ORD as string[]
const HE = W.AL_H as string[][], GR = W.AL_G as string[][], KNOWN = W.AL_K as [number, string, string][]
type Meal = { id: string; t: string; r: string; a: string; c: string }
const MEALS = FOOD.meals as Meal[], RECIPES = FOOD.recipes as Record<string, { t: string; n: string; m: string }>

// numbers in Hebrew and Greek letters (the live app's alHeb and alGrk)
const heb = (n: number): string => { let r = ''; const t = Math.floor(n / 1000); if (t) { r = heb(t) + '\u05F3'; n %= 1000 } while (n >= 400) { r += '\u05EA'; n -= 400 } if (n >= 100) { r += '\u05E7\u05E8\u05E9'[Math.floor(n / 100) - 1]; n %= 100 } if (n === 15 || n === 16) { r += '\u05D8' + (n === 15 ? '\u05D5' : '\u05D6'); n = 0 } if (n >= 10) { r += '\u05D9\u05DB\u05DC\u05DE\u05E0\u05E1\u05E2\u05E4\u05E6'[Math.floor(n / 10) - 1]; n %= 10 } if (n) r += '\u05D0\u05D1\u05D2\u05D3\u05D4\u05D5\u05D6\u05D7\u05D8'[n - 1]; return r }
const grk = (n: number) => { const L = ['αβγδεϛζηθ', 'ικλμνξοπϟ', 'ρστυφχψωϡ']; let r = ''; const t = Math.floor(n / 1000); if (t) r = '͵' + L[0][t - 1]; for (const [p, i] of [[100, 2], [10, 1], [1, 0]]) { const d = Math.floor(n / p) % 10; if (d) r += L[i][d - 1] } return r + 'ʹ' }

const lib = (p: string): Open => ({ path: 'library/' + p })
const numRow = (n: number, w = ''): E => { const K = KNOWN.find(z => z[0] === n); return { k: 'n', n: 'The number ' + n.toLocaleString('en-US'), s: heb(n) + ' in Hebrew letters · ' + grk(n) + ' in Greek' + (K ? ' · ' + K[2] : ''), al: [String(n), w].map(norm), ar: [String(n)], x: norm('number ' + n + ' ' + w), f: [], go: { path: 'library/letters', kp: [['al:v', 'n'], ['al:q', String(n)]] } } }

let cache: { k: string; R: E[] } | null = null
function all(): E[] {
  type Ix = [string, string, number?, number?][]
  const M = X<Money>('money.json'), S = X<Measure>('measure.json'), TY = X<Ix>('tyn/ix1.gz'), TM = TY ? X<Record<string, number[]>>('tyn/map1.json') : null, SM = X<[string, string[]][]>('smith.gz'), SX = SM ? X<Record<string, number[]>>('smith-map1.json') : null, td = today()
  const k = [!!M, !!S, !!(TY && TM), !!(SM && SX), td].join(); if (cache?.k === k) return cache.R
  const R: E[] = [], add = (k: string, n: string, s: string, al: string[], x: string[] | string, f: [string, string][], go: Open, more: Partial<E> = {}) => { const names = [n, ...al].filter(Boolean); R.push({ k, n, s, al: names.map(norm), ar: names, x: norm([n, ...al, ...(Array.isArray(x) ? x : [x])].join(' ')), f, go, ...more }) }
  const month = (n: number, d?: number): Open => { let y = at(td).y, m = null; for (let i = 0; i < 3 && !m; i++) m = yearOf(y + i).find(q => q.n === n && q.s + q.len > td) ?? null; return { path: 'library/hcal', kp: [['hcal', { v: 'm', k: m ? m.s : td, d: d ?? null, y: null }]] } }
  for (const f of FEASTS) { const w = when(f, td)[0]; if (!w) continue; const day = f.d + ' ' + w.m.t, on = td >= w.a, nx = on ? 'now, until ' + fmt(w.b) : fmt(w.a, true)
    add('f', f.t, 'Feast · ' + day + ' · ' + (on ? nx : 'next ' + nx), [...(FE[f.id] ?? '').split('|'), ...f.t.split(/[ (]+\(|\)/)], [f.a, 'feast festival holiday'], [['Hebrew date', day], [on ? 'Being kept' : 'Next', on ? 'until ' + fmt(w.b) : nx]], lib('hcal/' + f.id), { o: 'Open feast', o2: 'Calendar', go2: month(f.n) }) }
  for (const f of ROUNDS) { const n = next(f, td)[0]
    add('f', f.t, 'Hebrew calendar · ' + f.w, (TR[f.id] ?? '').split('|'), [f.a, 'feast festival tradition'], n ? [['Next', n.s.split(' · ')[0].replace(/ to .*/, '')], [f.id === 'fast' ? 'Bible' : 'Commanded in', f.r]] : [[f.id === 'sabb' ? 'When' : 'How often', f.id === 'sabb' ? 'Friday to Saturday' : 'Every 50th year'], ['Commanded in', f.r]], lib('hcal/' + f.id), { o: 'Open', o2: 'Feasts', go2: { path: 'library/hcal', kp: [['hcal', { v: 'f', k: null, d: null, y: null }]] } }) }
  for (const m of MO) add('m', m[1], 'Hebrew month ' + m[0] + ' · ' + m[3], m[2].split('|'), 'hebrew month', [['Place in the year', ORD[m[0]] + ' month'], ['Falls in', m[3]]], month(m[0]), { o: 'Open month' })
  for (const e of EV as { n: number; d?: number; t: string; r: string }[]) { const m = MO[e.n - 1]; add('m', e.t, 'Hebrew calendar · ' + (e.d ? e.d + ' ' : '') + m[1] + ' · ' + e.r, [], '', [], month(e.n, e.d), { ev: true }) }
  for (const [h, L, lang] of [[true, HE, 'Hebrew'], [false, GR, 'Greek']] as const) L.forEach((x, i) => add('a', x[1], `${lang} letter · ${h ? x[0] : x[6] + ' ' + x[0]} · number ${x[3]}`, [...(h ? AL[x[1]] ?? '' : '').split('|'), x[0]], lang + ' letter alphabet', [['Sound', x[2]], ['Number', x[3]]], lib('letters/' + (h ? 'h' : 'g') + i), { c: x[0], he: h, o: 'Open letter', o2: 'Alphabet', go2: { path: 'library/letters', kp: [['al:v', h ? 'h' : 'g'], ['al:q', '']] } }))
  for (const n of Object.keys(NU)) R.push(numRow(+n, NU[n]))
  add('n', 'Numbers in letters', 'Hebrew and Greek numbers', ['Gematria', 'Isopsephy', 'Hebrew numbers', 'Greek numbers'], '', [], { path: 'library/letters', kp: [['al:v', 'n'], ['al:q', '7']] })
  if (M) { const C = currency(M, null); for (const [k, name] of [['c', 'Money'], ['w', 'Weight']] as const) for (const u of M[k]) {
    const g = u[3] < 1000 ? (+u[3].toPrecision(3)) + ' g' : (u[3] / 1000).toFixed(1).replace(/\.0$/, '') + ' kg', v = k === 'c' ? 'about ' + price(C, u[3] * C.w) : g
    add('c', u[1], `${name} · ${u[4]} · ${v}`, [u[2], ...u[5].split(/, ?/), ...u[6].split(/, ?/), ...(k === 'c' && u[0] === 'denarius' ? ['pennies'] : [])], [u[8], u[9]], [[k === 'c' ? 'Today' : 'Weighs', v], ['In the KJV', u[5]]], lib(`charts/money/${k}:${u[0]}`), { o: 'Open ' + name.toLowerCase(), o2: 'Converter', go2: lib('charts/money/' + k) }) } }
  if (S) for (const [k, name] of [['l', 'Length'], ['v', 'Volume']] as const) for (const u of S[k]) { const v = size(k, u[3], false)
    add('l', u[1], `${name} · ${u[4]} · about ${v}`, [u[2], ...u[5].split(/, ?/)], [u[8], u[9], u[0] === 'cubit' ? 'long cubit' : ''], [['About', v], ['In the KJV', u[5]]], lib(`charts/money/${k}:${u[0]}`), { o: 'Open measure', o2: 'Converter', go2: lib('charts/money/' + k) }) }
  for (const m of MEALS) { const c = RECIPES[m.c], go = lib('food/' + m.id); add('r', m.t, 'Food in the Bible · ' + m.r.replace('-', '\u2013'), [], [m.a, 'meal food'], [], go); if (c) add('r', c.t, `Recipe · ${c.n} · ${c.m}`, [], 'recipe food', [], go) }
  // the dictionaries: what isn't a person or a place of the app already
  const key = (n: string) => n.toLowerCase().replace(/\(.*?\)/g, '').replace(/[^a-z]/g, ''), dal = (n: string) => [norm(n), norm(n.replace(/\s*\(.*?\)/g, '')), norm(n.split(',')[0])], tn = new Set<string>()
  const dic = (n: string, s: string, go: Open) => R.push({ k: 'd', n, s, al: dal(n), ar: [n], x: '', f: [], go })
  if (TY && TM) { const us = new Set(Object.values(TM).map(z => z[0])); TY.forEach((e, i) => { tn.add(key(e[0])); tn.add(key(e[0].split(',')[0])); if (!us.has(i) && e.length < 3) dic(e[0], 'Bible dictionary · ' + e[1], lib('dict/ty/' + i)) }) }
  if (SM && SX) { const us = new Set(Object.values(SX).map(z => z[0])); SM.forEach((e, i) => { if (!us.has(i) && !tn.has(key(e[0])) && !/^\W*See /.test(e[1][0])) dic(e[0], 'Bible dictionary · Smith\u2019s, 1884', lib('dict/sm/' + i)) }) }
  BOOKS.forEach((b, i) => { const n = b[0]; R.push({ k: 'i', n: 'About ' + n, s: 'Introduction · author, date and message', al: ['about ' + n, 'introduction to ' + n, n + ' introduction', 'who wrote ' + n, 'author of ' + n, 'when was ' + n + ' written'].map(norm), ar: ['About ' + n], x: norm('introduction overview background ' + n), f: [], go: lib('intro/' + i) }) })
  cache = { k, R }; return R
}

// the live app's rfFind: the whole name, its start, a word's start, then all the words in what is said of it
export function refs(q: string): Hit[] {
  const z = norm(q), T = z.split(' ').filter(Boolean), one = z.length < 3, N = /^\d{1,4}$/.test(z) ? +z : 0; if (z.length < 2) return []
  const A = all(); if (N) return N >= 1 ? [{ sc: 0, ...(A.find(e => e.k === 'n' && e.al[0] === z) ?? numRow(N)) }] : []
  const st = (e: E, w: string) => e.al.some(a => (' ' + a).includes(' ' + w))
  const nm = (e: E, w: string) => { const i = w ? e.al.findIndex(a => a.startsWith(w)) : -1; return i > 0 && 'fmcl'.includes(e.k) && !e.ev && e.al[i].slice(0, 4) !== e.al[0].slice(0, 4) && !norm(e.n).replace(/ /g, '').includes(e.al[i].replace(/ /g, '')) ? { n: e.n.replace(/ \([^)]*\)$/, '') + ' (' + e.ar[i] + ')' } : {} }
  let H: Hit[] = []
  for (const e of A) { const sc = e.al.includes(z) ? 0 : one ? 9 : e.al.some(a => a.startsWith(z)) ? 1 : st(e, z) ? 2 : T.every(w => w.length > 2 && (' ' + e.x).includes(' ' + w)) ? 3 : 9; if (sc < 9) H.push({ ...e, sc, ...nm(e, sc < 2 ? z : '') }) }
  if (!H.length && z.length >= 6) H = A.filter(e => !e.ev && e.al.some(a => a.length >= 5 && edit(z, a) <= 1)).map(e => ({ ...e, sc: 0 }))
  const low = (e: E) => +(e.k === 'd' || e.k === 'i')
  return H.sort((a, b) => a.sc - b.sc || low(a) - low(b) || +!!a.ev - +!!b.ev)
}

export const refRow = (e: Hit, i: number): Row => ({ id: 'rf' + i + ':' + e.n, name: e.n, tag: '', sub: e.s, ic: 'rf:' + e.k, gl: e.c, he: e.he || undefined, top: e.sc === 0 || undefined, ...e.go })
// a feast, month, letter, coin or measure with exactly this name (the live app's best match for Reference)
export const refBest = (e: Hit): Best => ({ id: 'r' + e.n, kind: 'ref', name: e.n, sub: e.s.split(' · ').slice(0, 2).join(' · '), ic: 'rf:' + e.k, facts: e.f, ...e.go, openL: e.o ?? 'Open', o2: e.o2, go2: e.go2 })
