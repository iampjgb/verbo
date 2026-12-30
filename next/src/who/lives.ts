import { span, year, type Ents } from '../study/data'
import type { Line } from './line'

// The Timeline of lives (lifeTL in app.js). x is a year (0 is 1 BC, as in the family records), S pixels for one year, X the year at the left edge.
// Rows are packed, so lives that overlap stand under each other.
export type World = { p: [string, string, number, number, string][]; e: [string, number, string, number?][] }
type Bar = { a: number; b: number | null; e: HTMLElement; q: HTMLElement; lw: number; out: boolean; off?: boolean; sh?: number }
type Life = Bar & { i: number; n: string; t: boolean; age: string; r: number }
type Age = Bar & { n: string; t: string; f: [string, number][]; tx?: string }
type Mark = { id: string; n: string; y: number; w: number; r: number; e?: HTMLElement }
export type Act = { person: (id: number) => void; event: (id: string) => void; say: (title: string, lines: string[]) => void }
export type Lives = { to: (y: number) => void; world: (on: boolean) => void; end: () => void }
const Y0 = -4075, Y1 = 130, yr = (n: number) => n < 0 ? n + 1 : n, tw = (t: string, z: number) => t.length * z + 16
const S = { X: -4070, S: 0, Y: 0, L: .5 } // where it stands, kept until the app is closed. L: the place of the year line, from 0 at the left to 1
export const state = S

export const livesOf = (E: Ents, G: Line) => E.prof.p.flatMap((p, i) => p?.b != null && G.fx(i) ? [{ i, n: G.name(i), a: p.b, b: p.d ?? null, t: !!G.on[i], age: p.d == null ? '' : String(p.d - p.b) }] : []).sort((x, y) => x.a - y.a || +y.t - +x.t)
export const marksOf = (E: Ents) => E.prof.ev.flatMap((e, i) => { const f = e?.y != null ? E.get('fe' + i) : undefined; return f && !/^(Lifetime|Birth|Death|Reign) of/.test(f.name) ? [{ id: 'fe' + i, n: f.name, y: e.y!, w: f.count }] : [] }).sort((a, b) => b.w - a.w)
export const agesOf = (W: World) => { const L: { n: string; l: { n: string; a: number; b: number; t: string }[] }[] = []; for (const x of W.p) { let q = L.find(z => z.n === x[0]); if (!q) L.push(q = { n: x[0], l: [] }); q.l.push({ n: x[1], a: yr(x[2]), b: yr(x[3]), t: x[4] }) } return L }

export function lives(el: HTMLElement, E: Ents, G: Line, W: World, world: boolean, act: Act): Lives {
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches, vw = () => el.clientWidth || 390
  const mk = (t: string, cls = '', into?: Element) => { const e = document.createElement(t); if (cls) e.className = cls; if (e instanceof HTMLButtonElement) e.type = 'button'; into?.append(e); return e }
  const grid = mk('div', 'tlg'), ax = mk('div', 'tls tla'), evB = mk('div', 'tls tlv0'), lv = mk('div', 'tls lv'), wb = mk('div', 'tls tlw'), info = mk('div', 'tli'), ln = mk('div', 'tll'), kn = mk('button', 'tln'), zb = mk('div', 'tlz', lv); el.replaceChildren(grid, ax, evB, lv, wb, info, ln, kn)
  mk('p', '', wb).textContent = 'Meanwhile in the world'; info.setAttribute('role', 'status'); info.tabIndex = 0; kn.setAttribute('role', 'slider'); kn.setAttribute('aria-label', 'Year'); kn.setAttribute('aria-valuemin', String(Y0)); kn.setAttribute('aria-valuemax', String(Y1)); zb.innerHTML = '<button type="button" aria-label="Zoom in">+</button><button type="button" aria-label="Zoom out">−</button>'
  const bar = (cls: string, into: Element) => { const e = mk('button', 'tlb' + cls, into), q = mk('span', '', e); return { e, q, lw: 0, out: false } }
  const P: Life[] = livesOf(E, G).map(x => { const o: Life = { ...x, ...bar((x.t ? ' t' : '') + (x.b == null ? ' q' : ''), lv), r: 0 }; o.q.append(x.n); if (x.age) mk('em', '', o.q).textContent = ' ' + x.age; o.lw = tw(`${x.n} ${x.age}`, 7.2); o.e.setAttribute('aria-label', `${x.n}${x.age ? ` ${x.age} years` : ''}, ${span(x.a, x.b)}`); o.e.dataset.i = String(x.i); return o })
  const PL = agesOf(W).map((p, k) => ({ n: p.n, l: p.l.map((x, j): Age => { const o: Age = { ...x, ...bar(' w', wb), f: [`${p.n} · ${x.n}`, x.n, p.n, p.n.split(' ').pop()!].map(t => [t, tw(t, 6.7)]) }; o.e.style.top = `${25 + k * 26}px`; o.e.dataset.w = `${k}:${j}`; o.e.setAttribute('aria-label', `${p.n} · ${x.n}, ${span(x.a, x.b)}`); return o }) }))
  const EV: Mark[] = marksOf(E).map(x => ({ ...x, r: -1 }))
  if (!S.S) S.S = vw() / 2350
  let raf = 0, rows = 0, laid = 0, last = '', late = 0
  const smin = () => vw() / (Y1 - Y0), X = (y: number) => (y - S.X) * S.S, wide = (x: Bar) => x.b == null ? 30 : Math.max(4, (x.b - x.a) * S.S), cur = () => Math.round(S.X + S.L * vw() / S.S)
  const clamp = () => { S.S = Math.max(smin(), Math.min(14, S.S)); const w = vw() / S.S; S.X = Math.max(Y0 - w * .4, Math.min(Y1 - w * .6, S.X)); S.Y = Math.max(0, Math.min(Math.max(0, rows * 29 + 60 - lv.clientHeight), S.Y)) }
  // every life gets a row: the first one that is free from its start, with room for its name
  const lay = () => {
    laid = S.S; const end: number[] = [], L: number[][][] = [[], [], []]
    for (const x of P) {
      const a = x.a * S.S, len = wide(x), out = len < x.lw || x.b == null ? x.lw + 2 : 0; let r = end.findIndex(e => e + 8 <= a); if (r < 0) r = end.push(0) - 1
      end[r] = a + len + out; x.r = r; x.out = !!out; x.e.style.top = `${8 + r * 29}px`; x.q.className = out ? 'o' : ''
    }
    rows = end.length
    for (const v of EV) { const a = v.y * S.S - 4, b = a + tw(v.n, 6.3) + 8; v.r = L.findIndex(l => l.every(q => b < q[0] || a > q[1])); if (v.r >= 0) L[v.r].push([a, b]) }
  }
  const tick = () => {
    const st = [1000, 500, 200, 100, 50, 20, 10, 5].reduce((m, x) => x * S.S >= 62 ? x : m, 1000), b = S.X + vw() / S.S; let h = '', g = ''
    for (let y = Math.floor(S.X / st) * st; y <= b + st; y += st) { const z = y <= 0 ? y + 1 : y, x = X(z).toFixed(1); if (z < -4100 || z > 200) continue; h += `<span style="transform:translateX(${x}px) translateX(-50%)">${y === 0 ? 'BC | AD' : Math.abs(y)}</span>`; g += `<i style="transform:translateX(${x}px)"></i>` }
    ax.innerHTML = h; grid.innerHTML = g
  }
  const put = (x: Bar, a: number, len: number, extra: number) => {
    const off = a + len + extra < -4 || a > vw() + 4; if (x.off !== off) { x.off = off; x.e.style.display = off ? 'none' : '' } if (off) return
    x.e.style.transform = `translateX(${a.toFixed(1)}px)`; x.e.style.width = `${len.toFixed(1)}px`
    const sh = x.out ? len + (x.b == null ? -7 : 1) : Math.max(0, Math.min(-a, len - x.lw)); if (x.sh !== sh) { x.sh = sh; x.q.style.transform = `translateX(${sh.toFixed(1)}px)` }
  }
  // who was alive in the year under the line, and what happened in the world
  const say = () => {
    const y = cur(), k = `${y}|${world}`; if (last === k) return
    last = k; info.textContent = ''; mk('h2', '', info).textContent = year(y); const p = mk('p', '', info), al = P.filter(x => x.b != null && x.a <= y && x.b >= y)
    if (al.length) { mk('b', '', p).textContent = 'Alive: '; al.forEach((x, i) => { const z = mk('button', '', p); z.textContent = x.n; z.dataset.i = String(x.i); p.append(` ${y === x.a ? 'born' : y - x.a}${i < al.length - 1 ? ', ' : ''}`) }) } else p.textContent = 'No one with a known birth and death year.'
    if (world) {
      const e = W.e.filter(x => yr(x[1]) <= y + (x[3] ? 0 : 5) && yr(x[3] || x[1]) >= y - (x[3] ? 0 : 5)).map(x => x[0]), w = PL.flatMap(z => { const q = z.l.filter(x => x.a <= y && x.b! >= y); return q.length ? [`${z.n}: ${q.map(x => x.n).join(', ')}`] : [] }), q = mk('p', '', info)
      mk('b', '', q).textContent = 'World: '; q.append([...e, ...w].join('. ') || 'nothing listed.')
    }
    kn.setAttribute('aria-valuenow', String(y)); kn.setAttribute('aria-valuetext', year(y))
  }
  const paint = () => {
    clamp(); for (const x of P) { put(x, X(x.a), wide(x), x.out ? x.lw : 0); x.e.style.marginTop = `${-S.Y}px` }
    for (const v of EV) {
      const a = X(v.y); if (v.r < 0 || a <= -200 || a >= vw() + 6) { v.e?.remove(); v.e = undefined; continue }
      if (!v.e) { v.e = mk('button', 'tle', evB); v.e.textContent = v.n; v.e.dataset.e = v.id }
      v.e.style.top = `${2 + v.r * 21}px`; v.e.style.transform = `translateX(${a.toFixed(1)}px)`
    }
    if (world) for (const p of PL) p.l.forEach((x, j) => {
      const a = X(x.a), len = wide(x), nx = p.l[j + 1], room = nx ? X(nx.a) - a : 1e9, vis = Math.min(a + len, vw()) - Math.max(0, a); let f = x.f.find(z => z[1] <= vis)
      x.out = !f && len < 60; if (x.out) f = x.f.find(z => len + z[1] <= room)
      const t = f?.[0] ?? ''; if (x.tx !== t) { x.tx = t; x.q.textContent = t } x.lw = f?.[1] ?? 0; x.q.className = x.out ? 'o' : ''; put(x, a, len, x.out ? x.lw : 0)
    })
    tick(); say(); const lx = S.L * vw(); ln.style.transform = `translateX(${lx}px)`; ln.style.bottom = `${info.offsetHeight}px`; kn.textContent = year(cur()); const kw = kn.offsetWidth / 2; kn.style.transform = `translateX(${Math.max(4, Math.min(vw() - kw * 2 - 4, lx - kw))}px)`
  }
  const stop = () => { cancelAnimationFrame(raf); raf = 0 }, settle = () => { if (Math.abs(laid - S.S) > S.S * .001) { lay(); paint() } }
  const anim = (x1: number, s1: number, y1: number, ms: number) => {
    stop(); if (still()) { S.X = x1; S.S = s1; S.Y = y1; lay(); paint(); return }
    const a = [S.S, S.Y], t0 = performance.now(), c0 = S.X + vw() / 2 / S.S, c1 = x1 + vw() / 2 / s1
    const f = (t: number) => { const k = Math.max(0, Math.min(1, (t - t0) / ms)), e = 1 - (1 - k) ** 3; S.S = a[0] * (s1 / a[0]) ** e; S.X = c0 + (c1 - c0) * e - vw() / 2 / S.S; S.Y = a[1] + (y1 - a[1]) * e; paint(); if (k < 1) raf = requestAnimationFrame(f); else { raf = 0; settle() } }
    raf = requestAnimationFrame(f)
  }
  const zoom = (s: number, x: number) => { s = Math.max(smin(), Math.min(14, s)); const y = S.X + x / S.S; S.S = s; S.X = y - x / s }

  // fingers, mouse, wheel and keys
  const Q = new Map<number, number[]>(); let g: { d: number; x: number } | null = null, knob = false, drag = false, v = [0, 0, 0], sup = 0
  const loc = (e: MouseEvent) => { const b = el.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top] }, two = () => { const [a, b] = [...Q.values()]; return { d: Math.max(20, Math.abs(a[0] - b[0]), Math.hypot(a[0] - b[0], a[1] - b[1]) * .6), x: (a[0] + b[0]) / 2 } }, at = (e: MouseEvent) => { S.L = Math.max(.02, Math.min(.98, loc(e)[0] / vw())); paint() }
  el.addEventListener('pointerdown', e => {
    const t = e.target as Element; if (e.pointerType === 'mouse' && e.button) return
    if (t === kn) { knob = true; kn.setPointerCapture(e.pointerId); return }
    if (!t.closest('.tls') || t.closest('.tlz')) return
    if (raf) { stop(); sup = Date.now() } if (!Q.size) drag = false; Q.set(e.pointerId, loc(e)); g = Q.size === 2 ? two() : null; v = [0, 0, e.timeStamp]
  })
  el.addEventListener('pointermove', e => {
    if (knob) return at(e)
    const o = Q.get(e.pointerId); if (!o) return
    const q = loc(e); if (!drag && Q.size < 2 && Math.hypot(q[0] - o[0], q[1] - o[1]) < 7) return
    if (!drag) { drag = true; for (const i of Q.keys()) try { el.setPointerCapture(i) } catch { /* the finger is gone already */ } }
    Q.set(e.pointerId, q)
    if (Q.size >= 2) { const n = two(); if (g) { S.X -= (n.x - g.x) / S.S; zoom(S.S * n.d / g.d, n.x) } g = n; v = [0, 0, e.timeStamp] }
    else { const dx = q[0] - o[0], dy = q[1] - o[1], dt = Math.max(1, e.timeStamp - v[2]); S.X -= dx / S.S; S.Y -= dy; v = [v[0] * .6 + dx / dt * .4, v[1] * .6 + dy / dt * .4, e.timeStamp] }
    paint()
  })
  const up = (e: PointerEvent) => {
    if (knob) { knob = false; return }
    if (!Q.delete(e.pointerId)) return
    g = null; if (Q.size || !drag) return
    sup = Date.now(); settle(); let [a, b] = v, l = performance.now(); if (e.type === 'pointercancel' || e.timeStamp - v[2] > 60 || still() || Math.hypot(a, b) < .15) return
    const f = (t: number) => { const dt = Math.min(40, t - l), k = .996 ** dt; l = t; S.X -= a * dt / S.S; S.Y -= b * dt; a *= k; b *= k; paint(); raf = Math.hypot(a, b) > .03 ? requestAnimationFrame(f) : 0 }
    raf = requestAnimationFrame(f)
  }
  el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up)
  el.addEventListener('click', e => {
    const t = e.target as Element; if (e.detail && Date.now() - sup < 350 && !t.closest('.tli')) { e.preventDefault(); e.stopPropagation(); return } // the end of a drag
    const z = t.closest('.tlz button'), d = t.closest<HTMLElement>('[data-i],[data-e],[data-w]')?.dataset
    if (z) { const s1 = Math.max(smin(), Math.min(14, S.S * (z.nextElementSibling ? 1.8 : 1 / 1.8))); anim(cur() - S.L * vw() / s1, s1, S.Y, 300) }
    else if (d?.i) act.person(+d.i); else if (d?.e) act.event(d.e); else if (d?.w) { const [p, j] = d.w.split(':').map(Number), x = PL[p].l[j]; act.say(`${PL[p].n}: ${x.n}`, [span(x.a, x.b), x.t]) }
    else if (t.closest('.tls')) at(e)
  })
  el.addEventListener('wheel', e => {
    if ((e.target as Element).closest('.tli')) return
    e.preventDefault(); stop(); if (e.ctrlKey || e.metaKey) { zoom(S.S * Math.exp(-e.deltaY * .01), loc(e)[0]); clearTimeout(late); late = window.setTimeout(settle, 160) } else { S.X += (e.deltaX || (e.shiftKey ? e.deltaY : 0)) / S.S; if (!e.shiftKey) S.Y += e.deltaY } paint()
  }, { passive: false })
  kn.addEventListener('keydown', e => { const d = ({ ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1, PageDown: -50, PageUp: 50 } as Record<string, number>)[e.key]; if (d) { e.preventDefault(); S.X += d * (e.shiftKey ? 10 : 1); paint() } })
  el.addEventListener('scroll', () => { el.scrollTop = el.scrollLeft = 0 })
  const setWorld = (on: boolean) => { world = on; wb.style.display = on ? '' : 'none'; wb.style.height = `${31 + PL.length * 26}px`; last = ''; paint() }
  lay(); setWorld(world); const size = new ResizeObserver(() => { if (el.isConnected && vw() && !raf && !Q.size) paint() }); size.observe(el)
  return { world: setWorld, end: () => { stop(); clearTimeout(late); size.disconnect(); el.textContent = '' }, to: y => { const s = y < -2400 ? vw() / 2350 : y < -1400 ? vw() / 620 : vw() / 330; anim(y - vw() * .5 / s, s, 0, 600); S.L = .5 } }
}
