import { ADAM, DAVID, JESUS, JOSEPH, type Line } from './line'
import { kit, path, type Node, type Piece } from './kit'

// The big family tree: the line to Jesus down the middle, every other family closed until it is opened.
// Laid out and moved as in the live app (genTree); React only gives it a place on the page. tests/who.py compares the layouts.
const W = 110, H = 50, GX = 12, RH = 96, BUS = 32
export type Box = Node & { id: number; t?: 1 | 2; cnt?: number; open?: boolean; hid?: number; hop?: boolean; all?: boolean } // t: 1 the line to Jesus, 2 the kings Matthew skips; hid: children not shown, hop: the family is open
export type Open = Record<string, true | undefined> // person, or 't' + person for the brothers and sisters beside the line

export function layout(G: Line, open: Open): Piece<Box> {
  const { leaf, shift, down, join, beside, row } = kit<Box>(W, GX)
  const stack = (ids: number[]): Piece<Box> => ({ N: ids.map((id, i) => ({ id, x: 0, r: i, cnt: 0 })), C: ids.map(() => [-W / 2 - 12, W / 2]), E: [{ k: 'rail', x: -W / 2 - 10, r: 0, n: ids.length }], x: -W / 2 - 10, col: 1 })
  // three or more without children of their own stand under each other
  const pack = (K: number[]): Piece<Box>[] => {
    const lv = K.filter(i => !G.kids(i).length); if (K.length <= 3 || lv.length < 3) return K.map(branch)
    const o = K.filter(i => G.kids(i).length).map(branch), q = Math.ceil(lv.length / Math.ceil(lv.length / 6)); for (let i = 0; i < lv.length; i += q) o.push(stack(lv.slice(i, i + q)))
    return o
  }
  const edge = (t: Piece<Box>, b: { x: number; col?: 1 }) => { t.E.push({ k: b.col ? 'to' : 'c', x: 0, r: 0, x2: b.x }) }, main = (t: Piece<Box>, x2 = 0) => { t.E.push({ k: 'c', t: 1, x: 0, r: 0, x2 }) }
  function branch(id: number): Piece<Box> {
    const K = G.kids(id), t = leaf({ id, cnt: G.cnt(id), open: !!open[id] }); if (!open[id] || !K.length) return t
    const { a, at } = row(pack(K)); at.forEach(b => edge(t, b)); return join(t, down(a, 1))
  }
  const sibs = (id: number, t: Piece<Box>, a: Piece<Box>, side: string) => {
    const K = G.kids(id), fam = K.filter(i => G.kids(i).length), big = K.length > 4, op = !!open['t' + id], sh = !big || op ? K : fam.length <= 3 ? fam : []
    if (big) { t.N[0].hid = K.length - (op ? 0 : sh.length); t.N[0].hop = op; t.N[0].all = !op && !sh.length }
    pack(sh).forEach((b, i) => { beside(a, b, side === 'L' ? -1 : side === 'R' ? 1 : i % 2 ? 1 : -1); edge(t, b) })
  }
  const line = (l: number[], i: number, side: string): Piece<Box> => { const id = l[i], t = leaf({ id, t: G.X[id] ? 2 : 1 }); if (i === l.length - 1) return t; const a = line(l, i + 1, side); sibs(id, t, a, side); main(t); return join(t, down(a, 1)) }
  // David: Solomon's line on the left, Nathan's on the right, both down to Joseph
  const o = (W + 22) / 2, m = shift(line(G.M, 0, 'L'), -o), k = shift(line(G.K, 0, 'R'), o), n = Math.max(G.M.length, G.K.length), a = join(m, k)
  a.E.push({ k: 'c', t: 1, x: -o, r: G.M.length - 1, x2: 0, to: n }, { k: 'c', t: 1, x: o, r: G.K.length - 1, x2: 0, to: n }); join(a, down(line([JOSEPH, JESUS], 0, ''), n))
  const dv = leaf({ id: DAVID, t: 1 }); sibs(DAVID, dv, a, ''); main(dv, -o); main(dv, o)
  let t = join(dv, down(a, 1))
  for (let i = G.T.length - 2; i >= 0; i--) { const h = leaf({ id: G.T[i], t: 1 }); sibs(G.T[i], h, t, ''); main(h); t = join(h, down(t, 1)) }
  return t
}

export type Trail = { ids: Record<number, 1>; open: number[] } // a path to show: everyone else goes pale
export type Act = { tap: (id: number) => void; count: (id: number) => void; names: () => void }
export type Tree = { go: (id: number, ms?: number, t?: Trail | null) => boolean; names: (on: boolean, sub: (id: number) => string) => void; end: () => void }
// what is open and where it stands is kept until the app is closed
const S: { open: Open; x: number | null; y: number; z: number; w?: number; on?: number; ph?: Record<number, 1> | null } = { open: {}, x: null, y: 24, z: 1 }
export const state = S

type El = HTMLElement
export function genTree(el: El, G: Line, act: Act, on: boolean, sub: (id: number) => string, first?: { id: number; trail?: Trail | null } | null): Tree {
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches, make = (t: string, cls: string, into: El) => { const e = document.createElement(t); e.className = cls; if (e instanceof HTMLButtonElement) e.type = 'button'; into.append(e); return e }
  const c = make('div', 'gtc', el), sv = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); sv.setAttribute('aria-hidden', 'true'); c.append(sv)
  const box: Record<number, { d: El; b: El; small: El; more?: El; ref: string }> = {}
  let N: Box[] = [], at: Record<number, Box> = {}, B = [0, 0, 0], began = true
  const draw = () => {
    const t = layout(G, S.open); N = t.N.sort((a, b) => a.r - b.r || a.x - b.x); at = {}; B = [1e9, -1e9, 0]
    sv.innerHTML = t.E.sort((a, b) => (a.t ?? 0) - (b.t ?? 0)).map(e => `<path${e.t ? ' class="t"' : ''} d="${path(e, H, RH, BUS)}"/>`).join('')
    let last: Element = sv
    for (const n of N) {
      at[n.id] = n; B = [Math.min(B[0], n.x), Math.max(B[1], n.x), Math.max(B[2], n.r)]
      let q = box[n.id]
      if (!q) { const d = make('div', began ? 'gtp' : 'gtp nw', c), b = make('button', '', d); b.dataset.id = String(n.id); make('b', '', b).textContent = G.name(n.id); q = box[n.id] = { d, b, small: make('small', '', b), ref: G.ref(n.id)?.t ?? '' } }
      const v = (on && sub(n.id)) || q.ref; if (q.small.textContent !== v) q.small.textContent = v
      const pr = G.pa[n.id], has = n.t ? n.hid! > 0 : n.cnt! > 0 && !(n.open && G.kids(pr).length === 1 && S.open[pr] && !G.on[pr])
      q.b.className = `gtn${v !== q.ref && v.length > 15 ? ' l2' : ''}${n.t === 1 ? ' t' : n.t === 2 ? ' k' : ''}${S.on === n.id ? ' on' : ''}${S.ph?.[n.id] ? ' pt' : ''}${has ? ' bd' : ''}`
      q.d.style.transform = `translate(${n.x - W / 2}px,${n.r * RH}px)`
      if (has) {
        const g = q.more ??= make('button', 'gtb', q.d), op = !!(n.t ? n.hop : n.open); g.dataset.op = (n.t ? 't' : '') + n.id
        g.textContent = op ? 'Close' : '+' + (n.t ? n.hid + (n.all ? ' children' : ' more') : n.cnt); g.setAttribute('aria-expanded', String(op))
        g.setAttribute('aria-label', op ? `Close the family of ${G.name(n.id)}` : `${g.textContent}. Open the family of ${G.name(n.id)}, ${n.t ? `${n.hid} more children` : `${n.cnt} people`}`)
      } else { q.more?.remove(); delete q.more }
      if (last.nextSibling !== q.d) last.after(q.d); last = q.d
    }
    for (const i of Object.keys(box)) if (!at[+i]) { box[+i].d.remove(); delete box[+i] }
    began = false
  }
  // the buttons over the tree
  const bar = make('div', 'gtf', el), fb = make('button', 'go', bar), cb = make('button', 'cn', bar), kb = make('button', 'gtk', bar), mb = make('button', 'gtm', el)
  cb.textContent = 'Count'; cb.setAttribute('aria-label', 'Count generations')
  kb.innerHTML = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V5a1 1 0 0 1 1-1h4M15 4h4a1 1 0 0 1 1 1v4M20 15v4a1 1 0 0 1-1 1h-4M9 20H5a1 1 0 0 1-1-1v-4"/></svg>'
  mb.innerHTML = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>Meanings'
  mb.setAttribute('aria-label', 'Meanings: show what the names mean'); mb.onclick = act.names; cb.onclick = () => act.count(S.on != null && S.on !== ADAM && G.has(S.on) ? S.on : DAVID)

  // where it stands: x and y of the top middle on the screen, z how large
  let raf = 0, run = false, over = false
  const vw = () => el.clientWidth, vh = () => el.clientHeight, zmin = () => Math.min(.5, (vh() - 124) / ((B[2] + 1) * RH)), row = () => (vh() / 2 - S.y) / S.z / RH
  const clamp = () => {
    S.z = Math.max(zmin(), Math.min(1.8, S.z)); const w = vw(), h = vh(), z = S.z, hh = ((B[2] + 1) * RH - (RH - H)) * z
    S.x = Math.max(w / 2 - (B[1] + W / 2) * z, Math.min(w / 2 - (B[0] - W / 2) * z, S.x!)); S.y = hh + 120 < h ? Math.min(Math.max(24, S.y), h - hh - 20) : Math.max(h - hh - 96, Math.min(24, S.y))
  }
  const paint = () => {
    clamp(); c.style.transform = `translate(${S.x}px,${S.y}px) scale(${S.z})`
    const t = run ? 'Stop' : S.z > .45 && row() > B[2] - 4 ? 'Back to Adam' : 'Follow the line to Jesus'; if (fb.textContent !== t) fb.textContent = t
    const l = S.z < .45 ? 'Zoom back in' : 'See the whole tree'; if (kb.getAttribute('aria-label') !== l) kb.setAttribute('aria-label', l)
  }
  const stop = () => { cancelAnimationFrame(raf); raf = 0; if (run) { run = false; paint() } }
  // it comes to rest up to half a row higher or lower, where the buttons cover the least of anyone's box
  const calm = (x: number, y: number, z: number) => {
    if (z < .6 || !vw()) return y
    const E = el.getBoundingClientRect(), K = [mb, fb, cb, kb].map(b => { const r = b.getBoundingClientRect(); return [r.left - E.left - 3, r.top - E.top - 3, r.right - E.left + 3, r.bottom - E.top + 3] }), lo = Math.min(24, vh() - ((B[2] + 1) * RH - (RH - H)) * z - 96)
    const R = N.map(n => { const l = x + (n.x - W / 2) * z, t = y + n.r * RH * z; return [l, t, l + W * z, t + (H + (box[n.id].more ? 14 : 0)) * z] }).filter(r => r[2] > 0 && r[0] < vw() && r[3] > -60 && r[1] < vh() + 60)
    let best = y, c0 = 1e9
    for (let i = 0; i <= 48; i += 2) for (const s of i ? [-1, 1] : [1]) {
      const d = s * i, ny = y + d; if (i && (ny > 24 || ny < lo)) continue
      let cost = i * 12; for (const k of K) for (const r of R) { const w = Math.min(k[2], r[2]) - Math.max(k[0], r[0]), h = Math.min(k[3], r[3] + d) - Math.max(k[1], r[1] + d); if (w > 0 && h > 0) cost += w * h }
      if (cost < c0) { c0 = cost; best = ny }
    }
    return best
  }
  const settle = () => { if (S.z < .6 || still() || P.size) return; const y = calm(S.x!, S.y, S.z); if (Math.abs(y - S.y) > 1) to(S.x!, y, S.z, 220) }
  const to = (x: number, y: number, z: number, ms: number) => {
    stop(); y = calm(x, y, z); if (still() || !ms) { S.x = x; S.y = y; S.z = z; paint(); return }
    const a = [S.x!, S.y, S.z], t0 = performance.now(), f = (t: number) => { const k = Math.max(0, Math.min(1, (t - t0) / ms)), e = 1 - (1 - k) ** 3; S.x = a[0] + (x - a[0]) * e; S.y = a[1] + (y - a[1]) * e; S.z = a[2] + (z - a[2]) * e; paint(); raf = k < 1 ? requestAnimationFrame(f) : 0 }
    raf = requestAnimationFrame(f)
  }
  const mid = (n: Box, z: number, ms: number) => to(vw() / 2 - n.x * z, vh() * .38 - (n.r * RH + H / 2) * z, z, ms)
  const toggle = (k0: string) => {
    let k = k0; const id = +k.replace('t', ''), q = at[id], was = at; if (S.open[k]) delete S.open[k]; else S.open[k] = true
    // an only child is opened with its parent, as long as it goes on
    if (S.open[k]) { let j = id, n = 0; while (k === String(j) && G.kids(j).length === 1 && G.kids(G.kids(j)[0]).length && ++n < 40) { j = G.kids(j)[0]; S.open[j] = true; k = String(j) } k = q.t ? 't' + id : String(id) }
    draw(); const n = at[id]; S.x! += (q.x - n.x) * S.z; paint(); if (!S.open[k]) return
    let a = [n.x, n.x, n.r]; for (const m of N) if (!was[m.id]) a = [Math.min(a[0], m.x), Math.max(a[1], m.x), Math.max(a[2], m.r)]
    const w = a[1] - a[0] + W + 24, h = (a[2] - n.r + 1) * RH, z = Math.max(.78, Math.min(S.z, vw() / w, (vh() - 110) / h)), l0 = S.x! + (a[0] - 63) * S.z, l1 = S.x! + (a[1] + 63) * S.z
    const x = z === S.z && l0 >= 0 && l1 <= vw() ? S.x! : w * z <= vw() + 1 ? vw() / 2 - (a[0] + a[1]) / 2 * z : vw() / 2 - n.x * z; let y = S.y + n.r * RH * (S.z - z)
    const y0 = y + n.r * RH * z, y1 = y0 + h * z; if (y1 > vh() - 84) y -= Math.min(y1 - vh() + 84, y0 - 16)
    to(x, y, z, 380)
  }
  const mark = () => { c.classList.toggle('ph', !!S.ph); for (const m of N) box[m.id].b.classList.toggle('pt', !!S.ph?.[m.id]) }
  const reach = (id: number) => { let i = id, n = 0; while (!G.on[i] && ++n < 90) { const p = G.pa[i]; S.open[(G.on[p] ? 't' : '') + p] = true; if (G.on[p] && G.kids(p).length <= 4) delete S.open['t' + p]; i = p } }
  const go: Tree['go'] = (id, ms = 500, t = null) => { if (!G.has(id)) return false; reach(id); t?.open.forEach(reach); S.on = id; S.ph = t?.ids ?? null; draw(); mark(); mid(at[id], Math.max(.8, Math.min(1, S.z)), ms); return true }
  fb.onclick = () => {
    if (run) return stop()
    if (row() > B[2] - 4 && S.z > .45) return mid(at[ADAM], 1, 900)
    const end = Math.max(vh() * .45 - (B[2] * RH + H / 2), vh() - ((B[2] + 1) * RH - (RH - H)) - 96); if (still()) return to(vw() / 2, end, 1, 0)
    to(vw() / 2, S.z < .45 ? 24 : Math.min(24, vh() / 2 - row() * RH), 1, 450); run = true
    const t1 = performance.now() + 470; let l = 0
    const step = (t: number) => { if (!run || over) return; if (t >= t1) { if (l) S.y -= Math.min(60, t - l) * .34; l = t; if (S.y <= end) { S.y = end; run = false; paint(); settle(); return } paint() } requestAnimationFrame(step) }
    requestAnimationFrame(step); paint()
  }
  kb.onclick = () => { if (S.z < .45) { const k = Math.max(0, Math.min(B[2], row())); return to(vw() / 2, vh() / 2 - k * RH, 1, 450) } const z = zmin(); to(vw() / 2 - (B[0] + B[1]) / 2 * z, 24, z, 450) }

  // fingers, mouse and wheel
  const P = new Map<number, number[]>(); let g: { d: number; x: number; y: number } | null = null, drag = false, v = [0, 0, 0], sup = 0
  const loc = (e: MouseEvent) => { const b = el.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top] }, two = () => { const [a, b] = [...P.values()]; return { d: Math.hypot(a[0] - b[0], a[1] - b[1]) || 1, x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2 } }
  const zoomAt = (z: number, x: number, y: number) => { z = Math.max(zmin(), Math.min(1.8, z)); S.x = x - (x - S.x!) * z / S.z; S.y = y - (y - S.y) * z / S.z; S.z = z }, ours = (e: Event) => !(e.target as Element).closest('.gtf,.gtm')
  el.addEventListener('pointerdown', e => { if (!ours(e) || (e.pointerType === 'mouse' && e.button)) return; if (raf || run) { stop(); sup = Date.now() } if (!P.size) drag = false; P.set(e.pointerId, loc(e)); g = P.size === 2 ? two() : null; v = [0, 0, e.timeStamp] })
  el.addEventListener('pointermove', e => {
    const o = P.get(e.pointerId); if (!o) return
    const q = loc(e); if (!drag && P.size < 2 && Math.hypot(q[0] - o[0], q[1] - o[1]) < 7) return
    if (!drag) { drag = true; el.classList.add('mv'); for (const i of P.keys()) try { el.setPointerCapture(i) } catch { /* the finger is gone already */ } }
    P.set(e.pointerId, q)
    if (P.size >= 2) { const n = two(); if (g) { S.x! += n.x - g.x; S.y += n.y - g.y; zoomAt(S.z * n.d / g.d, n.x, n.y) } g = n; v = [0, 0, e.timeStamp] }
    else { const dx = q[0] - o[0], dy = q[1] - o[1], dt = Math.max(1, e.timeStamp - v[2]); S.x! += dx; S.y += dy; v = [v[0] * .6 + dx / dt * .4, v[1] * .6 + dy / dt * .4, e.timeStamp] }
    paint()
  })
  const up = (e: PointerEvent) => {
    if (!P.delete(e.pointerId)) return
    g = null; if (P.size) { v = [0, 0, e.timeStamp]; return }
    el.classList.remove('mv'); if (!drag) return
    sup = Date.now(); let [a, b] = v, l = performance.now(); if (e.type === 'pointercancel' || e.timeStamp - v[2] > 60 || still() || Math.hypot(a, b) < .15) return settle()
    const f = (t: number) => { const dt = Math.min(40, t - l), k = .996 ** dt; l = t; S.x! += a * dt; S.y += b * dt; a *= k; b *= k; paint(); raf = Math.hypot(a, b) > .03 ? requestAnimationFrame(f) : 0; if (!raf) settle() }
    raf = requestAnimationFrame(f)
  }
  el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up)
  el.addEventListener('click', e => {
    if (!ours(e)) return
    if (e.detail && Date.now() - sup < 350) { e.preventDefault(); e.stopPropagation(); return } // the end of a drag, or a tap that only stopped a glide
    const b = (e.target as Element).closest<El>('.gtb'), n = (e.target as Element).closest<El>('.gtn')
    if (S.ph) { S.ph = null; mark(); if (!b && !n) return }
    if (b) toggle(b.dataset.op!); else if (n) { S.on = +n.dataset.id!; for (const m of N) box[m.id].b.classList.toggle('on', m.id === S.on); act.tap(S.on) }
  }, true)
  el.addEventListener('wheel', e => { e.preventDefault(); stop(); const q = loc(e); if (e.ctrlKey || e.metaKey) zoomAt(S.z * Math.exp(-e.deltaY * .01), q[0], q[1]); else { S.x! -= e.deltaX; S.y -= e.deltaY } paint() }, { passive: false })
  el.addEventListener('scroll', () => { el.scrollTop = el.scrollLeft = 0 })
  el.addEventListener('focusin', e => { const n = (e.target as Element).closest<El>('.gtp'); if (!n || !(e.target as Element).matches(':focus-visible')) return; const m = at[+(n.firstChild as El).dataset.id!], x = S.x! + m.x * S.z, y = S.y + m.r * RH * S.z; if (x < 50 || x > vw() - 50 || y < 0 || y > vh() - 130) mid(m, S.z, 250) })

  mb.setAttribute('aria-pressed', String(on)); draw(); mark(); if (S.x == null) { S.x = vw() / 2; S.w = vw() }
  if (!first || !go(first.id, 0, first.trail)) paint()
  const size = new ResizeObserver(() => { if (!vw() || !el.isConnected) return; if (S.w && S.w !== vw()) S.x! += (vw() - S.w) / 2; S.w = vw(); if (!P.size && !raf && !run) paint() }); size.observe(el)
  return { go, names: (o, s) => { on = o; sub = s; mb.setAttribute('aria-pressed', String(on)); draw(); mark() }, end: () => { over = true; stop(); size.disconnect(); el.textContent = '' } }
}
