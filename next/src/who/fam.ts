import type { Ents } from '../study/data'
import { DAVID, JESUS, JOSEPH, type Line } from './line'
import { kit, path, type Node, type Piece } from './kit'

// One person's family on their own page: up to their ancestors, down to their descendants, a generation at a time (famTree in app.js)
const W = 110, H = 50, GX = 12, RH = 98, BUS = 33, TOP = 22
type Box = Node & { key: string; me?: 1; sp?: 1; kd?: 1; gp?: string; act?: string; dn?: number; dk?: number; op?: boolean; more?: number; un?: number; uk?: number; uo?: boolean } // sp a husband or wife, kd a child, gp words instead of a person, dn descendants, un generations before
export type Kept = { up: number[]; open: Record<number, 1>; all: Record<number, 1>; sib?: 1 }

// parents and children of anyone: the line of the Gospels first, then the family records
type Kin = { par: (i: number) => number[]; kid: (i: number) => number[]; below: (i: number) => number; above: (i: number) => number }
let made: { G: Line; K: Kin } | null = null
const uniq = (G: Line, l: number[]) => [...new Set(l)].filter(x => G.fx(x))
export function kinOf(E: Ents, G: Line): Kin {
  if (made?.G === G) return made.K
  const aft: Record<number, number[]> = {}, has: Record<number, number> = {}, pr = (i: number) => E.prof.p[i] ?? {}
  for (const l of [[...G.T, ...G.M, JOSEPH, JESUS], [...G.T, ...G.K, JOSEPH, JESUS]]) l.forEach((x, i) => { if (i + 1 < l.length) (aft[x] ??= []).push(l[i + 1]) })
  const before = (i: number) => { const o: number[] = []; let q; if ((q = G.T.indexOf(i)) > 0) o.push(G.T[q - 1]); for (const l of [G.M, G.K]) if ((q = l.indexOf(i)) >= 0) o.push(q ? l[q - 1] : DAVID); if (i === JOSEPH) o.push(G.M[G.M.length - 1], G.K[G.K.length - 1]); return o }
  const par = (i: number) => uniq(G, [...before(i), ...pr(i).f ?? [], ...pr(i).m ?? []]), kid = (i: number) => uniq(G, [...pr(i).c ?? [], ...aft[i] ?? []]).sort((a, b) => G.key(a) - G.key(b))
  const below = (i: number) => { if (has[i] == null) { const z = new Set([i]), q = [i]; while (q.length) for (const x of kid(q.pop()!)) if (!z.has(x)) { z.add(x); q.push(x) } has[i] = z.size - 1 } return has[i] }
  const above = (i: number) => { if (G.has(i)) return G.len(G.ups(i)[0].p).all; let n = 0; const z = new Set<number>(); while (par(i).length && !z.has(i)) { z.add(i); i = par(i)[0]; n++ } return n }
  made = { G, K: { par, kid, below, above } }; return made.K
}

export function layout(E: Ents, G: Line, k: number, S: Kept): { t: Piece<Box>; r0: number } {
  const { leaf, down, join, beside, row } = kit<Box>(W, GX), { par, kid, below, above } = kinOf(E, G), pr = (i: number) => E.prof.p[i] ?? {}
  const under = (t: Piece<Box>, B: Piece<Box>[]) => { if (!B.length) return t; const { a, at } = row(B); for (const p of at) t.E.push({ k: p.col ? 'to' : 'c', x: 0, r: 0, x2: p.x }); return join(t, down(a, 1)) }
  const node = (i: number, pk: string) => ({ id: i, kd: 1 as const, key: `${pk}>${i}`, dn: below(i), dk: i, op: !!S.open[i] })
  const branch = (i: number, pk: string, d: number): Piece<Box> => {
    const t = leaf(node(i, pk)); if (!S.open[i] || d > 60) return t
    const K = kid(i), fam = K.filter(x => below(x)), sh = K.length > 4 && !S.all[i] ? (fam.length ? fam : K).slice(0, 3) : K
    if (sh.length < K.length) t.N[0].more = K.length - sh.length
    return under(t, pack(sh, `${pk}>${i}`, d + 1))
  }
  const pack = (K: number[], pk: string, d: number): Piece<Box>[] => {
    const cl = K.filter(i => !S.open[i]); if (K.length <= 3 || cl.length < 3) return K.map(i => branch(i, pk, d))
    const o = K.filter(i => S.open[i]).map(i => branch(i, pk, d)), q = Math.ceil(cl.length / Math.ceil(cl.length / 6))
    for (let i = 0; i < cl.length; i += q) { const c = cl.slice(i, i + q); o.push({ N: c.map((x, r) => ({ ...node(x, pk), x: 0, r })), C: c.map(() => [-W / 2 - 12, W / 2]), E: [{ k: 'rail', x: -W / 2 - 10, r: 0, n: c.length }], x: -W / 2 - 10, col: 1 }) }
    return o
  }
  // each husband or wife with the children they had together, then the other children
  const p = pr(k), all = kid(k), used = new Set<number>(), B: Piece<Box>[] = []
  for (const q of uniq(G, p.s ?? [])) { const mine = all.filter(c => pr(c).m?.includes(q) || pr(c).f?.includes(q)); mine.forEach(c => used.add(c)); B.push(under(leaf({ id: q, sp: 1, key: 's' + q }), pack(mine, 's' + q, 0))) }
  const rest = all.filter(c => !used.has(c)); if (rest.length) { if (B.length) B.push(under(leaf({ id: null, gp: 'Other children', key: 'rest' }), pack(rest, 'r', 0))); else B.push(...pack(rest, 'r', 0)) }
  // brothers and sisters at both sides
  const t = under(leaf({ id: k, me: 1, key: 'me' }), B), sb = uniq(G, p.sib ?? []), few = sb.length > 2 && !S.sib, side: number[] = []
  ;(few ? sb.slice(0, 1) : sb).forEach((x, i) => { const b = leaf({ id: x, key: 'b' + x }); beside(t, b, i % 2 ? 1 : -1); side.push(b.x) })
  if (few) { const b = leaf({ id: null, gp: `+${sb.length - 1} more`, key: 'sib', act: 'sib' }); beside(t, b, 1); side.push(b.x) }
  // upwards: the parents of the one that was opened in the row below
  let ch = k, cx = [0, ...side], r = 0
  for (let lv = 0; lv < 90; lv++) {
    const Q = par(ch); if (!Q.length || (lv && S.up[lv - 1] !== ch)) break
    r--; const up = S.up[lv], X = Q.map((_, i) => -(Q.length - 1) * (W + GX) / 2 + i * (W + GX))
    Q.forEach((q, i) => t.N.push({ id: q, x: X[i], r, key: `u${lv}${q}`, uk: lv, un: above(q), uo: up === q }))
    for (const x of X) for (const c of cx) t.E.push({ k: 'c', x, r, x2: c })
    const z = Q.indexOf(up); if (z < 0) break
    ch = up; cx = [X[z]]
  }
  return { t, r0: r }
}

const kept: Record<number, Kept> = {} // what is open stays open until the app is closed
type El = HTMLElement
export function famTree(el: El, E: Ents, G: Line, k: number, sub: ((id: number) => string) | null, tap: (id: number) => void): () => void {
  const S = kept[k] ??= { up: [], open: {}, all: {} }, c = document.createElement('div'); c.className = 'gtc'; el.replaceChildren(c)
  let box: Record<string, El> = {}, of = new Map<El, string>()
  const btn = (cls: string) => { const b = document.createElement('button'); b.type = 'button'; b.className = cls; return b }
  const draw = (anew: boolean) => {
    const { t, r0 } = layout(E, G, k, S); let a = 1e9, b = -1e9, m = 0
    for (const n of t.N) { n.r -= r0; a = Math.min(a, n.x); b = Math.max(b, n.x); m = Math.max(m, n.r) }
    for (const e of t.E) { e.r -= r0; if (e.k === 'rail') a = Math.min(a, e.x + W / 2 - 4) }
    const vw = el.clientWidth || 390, w = b - a + W, fit = w <= vw - 24, dx = fit ? Math.max(12 + W / 2 - a, Math.min(vw / 2, vw - 12 - W / 2 - b)) : 20 + W / 2 - a
    c.style.width = `${fit ? vw : w + 40}px`; c.style.height = `${TOP + m * RH + H + 24}px`
    c.innerHTML = `<svg aria-hidden="true" style="left:${dx}px;top:${TOP}px">${t.E.map(e => `<path d="${path(e, H, RH, BUS)}"/>`).join('')}</svg>`
    const old = box; box = {}; of = new Map()
    for (const n of t.N.sort((x, y) => x.r - y.r || x.x - y.x)) {
      const q = document.createElement('div'), z = btn(''), nm = document.createElement('b'), s = sub && n.id != null ? sub(n.id) : '', N = G.name(n.id ?? k); box[n.key] = q; of.set(q, n.key)
      q.className = `gtp${anew && !old[n.key] ? ' nw' : ''}`; q.style.transform = `translate(${dx + n.x - W / 2}px,${TOP + n.r * RH}px)`; nm.textContent = n.gp ?? N; z.append(nm)
      if (s) { const e = document.createElement('small'); e.textContent = s; z.append(e) }
      if (n.id != null) z.dataset.id = String(n.id); if (n.act) z.dataset.act = n.act; if (n.gp && !n.act) z.disabled = true
      const badge = (t2: string, cls: string, act: string, lab: string, ex?: boolean) => { const g = btn('gtb' + cls); g.textContent = t2; g.dataset.act = act; g.setAttribute('aria-label', `${t2.replace(/[↑↓] /, '')}. ${lab}`); if (ex != null) g.setAttribute('aria-expanded', String(ex)); return g }
      const u = !n.un ? null : n.uo ? badge('Close', ' up', `u${n.uk}:`, `Close the ancestors of ${N}`, true) : badge(`↑ ${n.un}`, ' up', `u${n.uk}:${n.id}`, `Show the parents of ${N}. ${n.un} generations before`, false)
      const d = !n.dn ? null : !n.op ? badge(`↓ ${n.dn}`, '', `d:${n.dk}`, `Show the children of ${N}. ${n.dn} descendants`, false) : n.more ? badge(`+${n.more} more`, '', `a:${n.dk}`, `Show ${n.more} more children of ${N}`) : badge('Close', '', `d:${n.dk}`, `Close the family of ${N}`, true)
      z.className = `gtn${n.me ? ' t' : n.sp ? ' sp' : n.kd ? ' kd' : n.gp ? ' gp' : ''}${s.length > 15 ? ' l2' : ''}${u ? ' bu' : ''}${d ? ' bd' : ''}`
      if (u) q.append(u); q.append(z); if (d) q.append(d); c.append(q)
    }
  }
  const act = (a: string, key: string) => {
    const p0 = box[key]?.getBoundingClientRect(), was = box, up = a[0] === 'u', id = +a.slice(2)
    if (a === 'sib') S.sib = 1; else if (up) { const [lv, q] = a.slice(1).split(':'); S.up = S.up.slice(0, +lv); if (q) S.up[+lv] = +q } else if (a[0] === 'a') S.all[id] = 1; else if (S.open[id]) { delete S.open[id]; delete S.all[id] } else S.open[id] = 1
    draw(true)
    let v = el.parentElement; while (v && !(v.scrollHeight > v.clientHeight + 2 && /auto|scroll/.test(getComputedStyle(v).overflowY))) v = v.parentElement
    const t = box[key]; if (t && p0) { const p1 = t.getBoundingClientRect(); el.scrollLeft += p1.left - p0.left; if (v) v.scrollTop += p1.top - p0.top }
    t?.querySelector<El>(`.gtb${up ? '.up' : ':not(.up)'}`)?.focus({ preventScroll: true })
    // what just opened comes into view
    const nw = Object.keys(box).filter(x => !was[x]).map(x => box[x].getBoundingClientRect()); if (!nw.length || !v) return
    const V = v.getBoundingClientRect(), hi = Math.min(...nw.map(x => x.top)) - 30, lo = Math.max(...nw.map(x => x.bottom)) + 40, me = t?.getBoundingClientRect(), behavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' as const : 'smooth' as const
    const dy = hi < V.top ? hi - V.top : lo > V.bottom - 20 ? Math.min(lo - V.bottom + 20, me ? me.top - V.top - 40 : 1e9) : 0; if (Math.abs(dy) > 4) v.scrollBy({ top: dy, behavior })
    const l = Math.min(...nw.map(x => x.left)), rr = Math.max(...nw.map(x => x.right)), Z = el.getBoundingClientRect(); if (l >= Z.left && rr <= Z.right) return
    const dx = rr - l > Z.width ? up ? 0 : (l + rr) / 2 - (Z.left + Z.right) / 2 : l < Z.left ? l - Z.left - 14 : rr - Z.right + 14
    if (Math.abs(dx) > 4) el.scrollBy({ left: me ? Math.max(me.right - Z.right + 8, Math.min(me.left - Z.left - 8, dx)) : dx, behavior })
  }
  const click = (e: MouseEvent) => { const b = (e.target as Element).closest<El>('button'); if (!b) return; if (b.dataset.act) act(b.dataset.act, of.get(b.closest<El>('.gtp')!)!); else if (b.dataset.id) tap(+b.dataset.id) }
  el.addEventListener('click', click); draw(false)
  const mid = () => { const q = +(/translate\(([-\d.]+)px/.exec(box.me.style.transform)?.[1] ?? 0); el.scrollLeft = q + W / 2 - el.clientWidth / 2 }; mid()
  let w = el.clientWidth; const size = new ResizeObserver(() => { if (el.clientWidth && el.clientWidth !== w) { w = el.clientWidth; draw(false); mid() } }); size.observe(el)
  return () => { size.disconnect(); el.removeEventListener('click', click) }
}
