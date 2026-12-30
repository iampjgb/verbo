import { CW, FONTS, GAP, box, look, marks, type Mark, type Rec } from './core'

// What a chapter of the Margin Bible holds, worked out from its record, as the live app does it (mbNear, mbSum, mbKinds, mbVs, mbItems, mbGroups, mbName, mbTitle in app.js).
// Pure functions only: no page, no database. tests/margin_sum.mjs runs them beside the live app's own.

// where marks sit: by verse, the page (i), their top and bottom (a, b), and whether they lie on the words (on: a highlight or underline set on the words)
export type Spot = { i: number; a: number; b: number; on?: false | 1 } // on is as the live app leaves it: 1, false or missing
// a chapter: its name, when it was written in, how many marks, the verses with marks near them, the kinds of marks, the typed words, and the first place to open it at
export type Sum = { key: string; at: number; n: number; vs: Record<number, Spot[]>; k: Record<string, number>; tx: string; top: { i: number; y: number; on?: false | 1 } | null }

const hand = (s: Mark) => s.t === 'pen' && !s.k
// marks written by hand that lie within gx, gy of each other are one piece of writing
export function near(L: Mark[], gx: number, gy: number): Mark[][] {
  const B = L.map(box), g = L.map((_, i) => i), top = (i: number) => { while (g[i] !== i) i = g[i] = g[g[i]]; return i }
  for (let i = 0; i < L.length; i++) if (hand(L[i])) for (let j = 0; j < i; j++) if (hand(L[j]) && B[i][0] - gx < B[j][2] && B[j][0] - gx < B[i][2] && B[i][1] - gy < B[j][3] && B[j][1] - gy < B[i][3]) g[top(i)] = top(j)
  const O: Record<number, Mark[]> = {}
  L.forEach((s, i) => { const t = top(i); (O[t] = O[t] || []).push(s) })
  return Object.values(O)
}

export const empty = (key: string): Sum => ({ key, at: 0, n: 0, vs: {}, k: {}, tx: '', top: null })
export function sum(rec: Rec, key: string): Sum {
  const o: Sum = { key, at: rec.at, n: marks(rec), vs: {}, k: {}, tx: '', top: null }, add = (k: string) => { o.k[k] = (o.k[k] || 0) + 1 }
  let last = 1
  rec.lines.forEach((L, i) => {
    const V = L.filter(l => l.v), X = rec.m ? CW + GAP + rec.m / 2 : 1e9
    if (rec.bl[i]) add('bl')
    near(rec.ink[i], 14, 13).forEach(G => {
      const s = G[0], b = G.map(box).reduce((a, z) => [Math.min(a[0], z[0]), Math.min(a[1], z[1]), Math.max(a[2], z[2]), Math.max(a[3], z[3])]), on = (s.t === 'hl' || s.t === 'ul') && s.b
      add(s.t === 'pen' ? s.k ? 'sh' : 'hand' : s.t === 'md' ? s.d! : s.e ? 'emo' : s.t)
      if (s.t === 'tx') o.tx += s.m + ' '
      if (!o.top || (o.top.on && !on)) o.top = { i, y: b[1], on }
      // the verse nearest the middle of the piece; in a center margin only the column on its own side
      const y = on ? (b[1] + b[3]) / 2 : Math.min(b[1] + 8, (b[1] + b[3]) / 2), C = V.filter(l => !rec.m || !!l.r === (b[0] + b[2]) / 2 > X)
      let v = last, d = 1e9
      if (V.length) (C.length ? C : V).forEach(l => { const q = Math.max(l.y - y, y - l.y - l.h, 0); if (q < d) { d = q; v = l.v! } })
      const z = o.vs[v] = o.vs[v] || []; z.push({ i, a: b[1], b: b[3], on })
    })
    if (V.length) last = V[V.length - 1].v!
  })
  if (rec.wd && (o.k.hand || o.k.sh)) o.tx += rec.wd
  return o
}

// "Handwriting, highlights, 2 typed notes"
export function kinds(k: Record<string, number>): string {
  const n = (q: string, a: string, b: string) => k[q] ? k[q] + ' ' + (k[q] === 1 ? a : b) : ''
  return [k.hand ? 'Handwriting' : '', k.hl || k.ul ? (k.hand ? 'highlights' : 'Highlights') : '', n('tx', 'typed note', 'typed notes'), n('emo', 'emoji', 'emojis'), n('sh', 'shape', 'shapes'), n('img', 'picture', 'pictures'), n('aud', 'voice note', 'voice notes'), n('doc', 'file', 'files'), n('bl', 'blank page', 'blank pages')].filter(Boolean).join(', ')
}

// "Verses 3, 5 to 8 and 16"
export function verses(o: Pick<Sum, 'vs'>): string {
  const V = Object.keys(o.vs).map(Number).sort((a, b) => a - b), T: string[] = []
  if (!V.length) return ''
  for (let i = 0; i < V.length;) { let j = i; while (V[j + 1] === V[j] + 1) j++; if (j - i > 1) T.push(V[i] + ' to ' + V[j]); else for (let k = i; k <= j; k++) T.push(String(V[k])); i = j + 1 }
  const C = T.length > 5 ? T.slice(0, 5).concat('more') : T
  return (V.length > 1 ? 'Verses ' : 'Verse ') + (C.length > 1 ? C.slice(0, -1).join(', ') + ' and ' + C[C.length - 1] : C[0])
}

// the verses of a chapter that get a pencil in Read: a mark near them that isn't only a highlight or underline on the words
export function pins(L: Sum[]): Set<number> {
  const on = new Set<number>()
  for (const o of L) for (const v of Object.keys(o.vs)) if (o.vs[+v].some(z => !z.on)) on.add(+v)
  return on
}

// "BSB, center margin, small text", "KJV, Lora size 18": which copy of the chapter this is
export function name(k: string): string {
  const x = k.split('/'), F = look(x[2]), z = ({ s: 'small text', l: 'large text', m: '' } as Record<string, string>)[x[2].slice(-1)], y = x[2].indexOf('f') < 0 ? z : [F.f ? FONTS[F.f] : '', 'size ' + F.fs].filter(Boolean).join(' ')
  return [x[1], x[2][0] === 'c' ? 'center margin' : '', y || ''].filter(Boolean).join(', ')
}
// "John 3 (BSB)". book: the name of a book by its number, in the reader's own Bible
export const title = (ver: string, bi: number | string, c: number | string, book: (b: number) => string) => book(+bi) + ' ' + c + ' (' + ver + ')'

// a chapter for lists: the Journal, Search
export type Item = { mb: Sum; id: string; date: number; title: string; body: string }
export type Group = Item & { gk: string; vr: string; bi: number; cn: number; more: Item[] }
export function item(o: Sum, book: (b: number) => string): Item {
  const x = o.key.split('/')
  return { mb: o, id: o.key, date: o.at, title: book(+x[3]) + ' ' + x[4], body: [verses(o), kinds(o.k), o.tx].filter(Boolean).join('. ') }
}
export const items = (L: Sum[], book: (b: number) => string) => L.filter(o => o && o.n).map(o => item(o, book))
// one card for a chapter in a version: the copy written in last, and the older ones (another font or size) under it
export function groups(L: Item[]): Group[] {
  const M = new Map<string, Group>()
  L.slice().sort((a, b) => (b.date || 0) - (a.date || 0)).forEach(x => {
    const p = x.id.split('/'), k = p[1] + '/' + p[3] + '/' + p[4], g = M.get(k)
    if (g) { g.more.push(x); g.body += ' ' + x.body } else M.set(k, { ...x, gk: k, vr: p[1], bi: +p[3], cn: +p[4], more: [] })
  })
  return Array.from(M.values())
}

// the part of a page shown for a verse in Read's drawer "Your margin": from a little above the marks near it to a little below, 150 to 420 high. z: where Open in Margin Bible goes
export function around(o: Sum, v: number) {
  const A = o.vs[v], Z = A.filter(z => !z.on), z = (Z.length ? Z : A)[0], S = (Z.length ? Z : A).filter(q => q.i === z.i)
  const a = Math.min(...S.map(q => q.a)) - 34, b = Math.max(...S.map(q => q.b)) + 34, h = Math.max(150, Math.min(420, b - a)), at = { i: z.i, a: a - Math.max(0, (150 - (b - a)) / 2), b: 0 }
  at.b = at.a + h
  return { at, h: Math.round(h * .75), z }
}
