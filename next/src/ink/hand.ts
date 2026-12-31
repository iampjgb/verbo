import { small } from '../lib/store'
import { toast } from '../ui/toast'
import { d, dust, near, pts, rub, runs, shape, thin, type Pt } from './geo'
import { inkStyles } from './pal'
import { fresh, pen, setTool, tool, unpick, type Sel } from './pens'

// Writing by hand on the page of a note, as the live app does it (app.js: nkStart, nkSpread, nkWire, nkDone, nkOff and the rest).
// A piece of writing is <figure class="ndraw nink" data-w data-n data-p>: a picture W wide with n lines, p apart, in the note's own HTML.
// Each stroke is a <g> of paths in the last <g> of the picture. While writing, every heading gets an empty piece (.nink-t); those are never saved.
const NS = 'http://www.w3.org/2000/svg'
type F = HTMLElement
type Pen = { k: 'pen' | 'cil' | 'hl'; c: string; w: number }
type Draw = { f: F; id: number; r: DOMRect; was: string; er: boolean; sh: string; z: Pen; n: number; p?: Pt[]; e?: Pt; g?: SVGGElement }
type Step = { f: F; h: string }
// book: the notebook look (app.js: nbkInk, nbkHold). Pieces are 436 wide with lines 33 apart there, so they lie on the ruled lines; left() tells
// how many lines are left on the page of a piece, and fill() makes room to write to the end of the page and on the empty pages in view
export type Book = { left: (f: HTMLElement) => number; fill: () => void }
export type HandOpts = { scroller: () => HTMLElement | null; change: () => void; steps: () => void; book?: Book }

const bare = (x: Element | null): x is HTMLElement => !!x && x.nodeName === 'P' && !(x.textContent || '').trim() && !x.querySelector('img,figure')
export const ink = (f: Element) => f.querySelector<SVGGElement>('svg>g:last-of-type')!
export function size(f: F, n: number) { n = Math.max(1, Math.min(400, n)); f.setAttribute('data-n', String(n)); f.setAttribute('style', '--n:' + n); f.querySelector('svg')!.setAttribute('viewBox', '0 0 ' + f.dataset.w + ' ' + n * +f.dataset.p!) }
export function piece(W: number, n: number, p: number): F {
  const f = document.createElement('figure'); f.className = 'ndraw nink nink-t'; f.contentEditable = 'false'; f.setAttribute('data-w', String(W)); f.setAttribute('data-p', String(p))
  f.innerHTML = '<svg role="img" aria-label="Handwriting" preserveAspectRatio="xMinYMin meet"><g fill="none" stroke-linecap="round" stroke-linejoin="round"></g></svg><button type="button" class="nk-x" aria-label="Clear this writing">\u00D7</button>'
  size(f, n); return f
}
const C = new WeakMap<Element, number[][][]>()
// the points of a stroke, read back from its paths
const strokePts = (g: Element) => { let p = C.get(g); if (!p) { p = [...g.querySelectorAll('path')].map(e => pts(e.getAttribute('d') ?? '')); C.set(g, p) } return p }
export function rows(f: F) { let y = 0; for (const g of ink(f).children) strokePts(g).forEach(o => o.forEach(q => { if (q[1] > y) y = q[1] })); return Math.max(1, Math.ceil((y + 3) / +f.dataset.p!)) }
// the paths of one stroke (nkHtml): pressure in pieces of even thickness, a pencil through a pattern of grain, a highlighter see-through
export function strokeHtml(f: F, z: Pen, segs: Pt[][]): string {
  const c = z.c.replace(/[^a-z0-9]/g, '') || 'ink'; let st = `class="k-${c}"`
  if (z.k === 'cil') {
    const id = 'nk' + (f.dataset.i || (f.dataset.i = Math.random().toString(36).slice(2, 8))) + c, svg = f.querySelector('svg')!
    if (!svg.querySelector('#' + id)) svg.insertAdjacentHTML('afterbegin', `<defs><pattern id="${id}" width="16" height="16" patternUnits="userSpaceOnUse"><path class="k-${c}" d="M0 8h16" stroke-width="16" stroke-opacity=".6"/><path class="k-${c}" d="${dust(260, 11)}" stroke-width=".42" stroke-linecap="round" stroke-opacity=".6"/></pattern></defs>`)
    st = `stroke="url(#${id})"`
  }
  return segs.map(P => (z.k === 'hl' || P.length < 2 || P.every(q => q[2] === .5) ? [{ w: z.w, p: P }] : runs({ w: z.w, p: P })).map((q, _i, L) => `<path ${st} d="${d(q.p)}" stroke-width="${Math.round(q.w * 10) / 10}"${z.k === 'hl' ? ' stroke-opacity=".35"' : ''}${z.k === 'cil' && L.length > 1 ? ' stroke-linecap="butt"' : ''}/>`).join('')).join('')
}
// the eraser takes only what it rubs: a path is cut where the eraser went, and what is left of it keeps its looks
function rubAt(f: F, x: number, y: number): number {
  let n = 0
  for (const g of [...ink(f).children]) {
    const L = strokePts(g); let hit = false
    ;[...g.querySelectorAll('path')].forEach((e, j) => {
      const left = rub(L[j] ?? [], parseFloat(e.getAttribute('stroke-width') ?? '') || 2, x, y); if (!left) return
      hit = true; left.forEach(P => { const c = e.cloneNode() as Element; c.setAttribute('d', d(P)); e.before(c) }); e.remove()
    })
    if (hit) { n++; C.delete(g); if (!g.children.length) g.remove() }
  }
  return n
}
// out of writing, the rows left free below handwriting are not saved as room
export function trimAll(el: HTMLElement) { el.querySelectorAll<F>('figure.nink').forEach(f => { if (ink(f)?.children.length) size(f, rows(f)) }) }
// what is kept: the note's HTML without the pieces that are still empty, the chosen mark or the pictures of this device
export function saved(el: HTMLElement): string {
  const c = el.cloneNode(true) as HTMLElement
  c.querySelectorAll('.nink-t').forEach(m => m.remove())
  c.querySelectorAll('figure.natt [src]').forEach(m => m.removeAttribute('src'))
  c.querySelectorAll('.natt-miss,.natt-ok,.fdel').forEach(m => m.remove())
  const h = c.innerHTML.replace(/<g class="nk-on">/g, '<g>')
  return h === '<br>' ? '' : h
}

export class Hand {
  el: HTMLElement; o: HandOpts; U: Step[] = []; R: Step[] = []; A: Draw | null = null; S: { y: number; id: number } | null = null; penSeen = false; T = new Set<number>(); raf = 0; bx: HTMLStyleElement | null = null; off: (() => void)[] = []
  constructor(el: HTMLElement, o: HandOpts) {
    this.el = el; this.o = o; inkStyles(); fresh(); el.classList.add('inking'); this.spread(); o.book?.fill(); this.wire()
    if (matchMedia('(pointer:coarse)').matches && !small('nkt')) { small('nkt', '1'); toast('One finger writes. Two fingers scroll.') }
  }
  // a place to write under every heading that has none, and one more line under what is written
  spread() {
    const el = this.el, W = this.o.book ? 436 : Math.round(el.clientWidth), p = this.o.book ? 33 : Math.round(parseFloat(getComputedStyle(el).lineHeight) * 2) || 50, hd = (x: Element) => /^H[123]$/.test(x.nodeName)
    el.querySelectorAll<F>('figure.nink').forEach(f => { if (f.classList.contains('nink-s')) return; size(f, rows(f) + 1); const x = f.nextElementSibling; if (bare(x) && x.hasAttribute('data-hint') && !x.classList.contains('nk-t')) f.before(x) })
    const H = [...el.querySelectorAll('h1,h2,h3')].filter(h => (h.parentNode === el || (h.parentNode as Element).matches('section.ntpl')) && !h.closest('.ntpl-h'))
    H.forEach(h => {
      let x = h.nextElementSibling, last: Element = h, has = false; if (x && hd(x)) return
      for (; x && !hd(x) && x.nodeName !== 'SECTION'; x = x.nextElementSibling) { if (bare(x) && !(last === h && x.hasAttribute('data-hint'))) continue; has = x.matches('figure.nink'); last = x }
      if (!has) last.after(piece(W, 3, p))
    })
    if (!H.length && !el.querySelector('figure.nink')) { const l = el.lastElementChild, y = (l || el).getBoundingClientRect().bottom; el.append(piece(W, Math.max(6, Math.floor((innerHeight - y - 70) / p)), p)) }
  }
  // the notebook: room to write again, after a page was turned
  fill() { this.o.book?.fill() }
  done(f: F) {
    const has = ink(f).children.length > 0, B = this.o.book, n0 = has ? rows(f) + 1 : 3, n = B && f.dataset.w === '436' && f.dataset.p === '33' ? Math.min(n0, Math.max(+f.dataset.n!, B.left(f))) : n0 // in the notebook a piece never grows past its page
    f.classList.toggle('nink-t', !has); if (has) f.classList.remove('nink-s')
    if (n > +f.dataset.n!) size(f, n)
    this.o.change(); this.o.steps()
  }
  undo(k: number) {
    this.shOff(); const A = k < 0 ? this.U : this.R, B = k < 0 ? this.R : this.U, x = A.pop(); if (!x) return
    const g = ink(x.f); B.push({ f: x.f, h: g.innerHTML }); g.innerHTML = x.h; this.done(x.f); x.f.scrollIntoView({ block: 'nearest' })
  }
  saved() { return saved(this.el) }
  can(): [boolean, boolean] { return [this.U.length > 0, this.R.length > 0] }
  push(f: F, h: string) { this.U.push({ f, h }); if (this.U.length > 80) this.U.shift(); this.R = [] }
  // Shapes: a tap on a mark chooses it; the colors and thicknesses of the bar then change it
  shOff() { if (!tool().sel) return; setTool({ sel: null }); this.el.querySelectorAll('g.nk-on').forEach(g => { g.classList.remove('nk-on'); if (!g.getAttribute('class')) g.removeAttribute('class') }) }
  box(f: F, g: SVGGElement) {
    g.classList.add('nk-on'); const S = this.bx ??= document.head.appendChild(document.createElement('style'))
    const R = f.getBoundingClientRect(), q = g.getBoundingClientRect(), m = 5 + Math.max(...[...g.querySelectorAll('path')].map(e => parseFloat(e.getAttribute('stroke-width') ?? '') || 1)) / 2 * R.width / (+f.dataset.w! || 436), P = (n: number, dd: number) => (n / dd * 100).toFixed(3) + '%'
    S.textContent = `figure.nink:has(g.nk-on)::after{left:calc(${P(q.left - R.left, R.width)} - ${m}px);top:calc(${P(q.top - R.top, R.height)} - ${m}px);width:calc(${P(q.width, R.width)} + ${2 * m}px);height:calc(${P(q.height, R.height)} + ${2 * m}px)}`
  }
  sel(f: F, g: SVGGElement | null) {
    this.shOff(); if (!g) return
    const E = () => [...g.querySelectorAll('path')], W = () => Math.max(...E().map(e => parseFloat(e.getAttribute('stroke-width') ?? '') || 1)), url = /url\(#nk[a-z0-9]{6}([a-z0-9]+)\)/.exec(E()[0].getAttribute('stroke') ?? ''), k: Pen['k'] = E()[0].getAttribute('stroke-opacity') ? 'hl' : url ? 'cil' : 'pen'
    let c = url ? url[1] : (/k-([a-z0-9]+)/.exec(E()[0].getAttribute('class') ?? '') ?? [0, 'ink'])[1] as string, marked = false
    const mark = () => { g.classList.remove('nk-on'); if (!g.getAttribute('class')) g.removeAttribute('class'); if (!marked) { marked = true; this.push(f, ink(f).innerHTML) } }
    const z: Sel = {
      k, get c() { return c }, get w() { return W() }, live: () => g.isConnected,
      setC: v => { mark(); c = v; if (k === 'cil') { const t = document.createElement('div'); t.innerHTML = '<svg>' + strokeHtml(f, { k: 'cil', c: v, w: 1 }, [[[0, 0, .5], [1, 1, .5]]]) + '</svg>'; const u = t.querySelector('path')!.getAttribute('stroke')!; E().forEach(e => e.setAttribute('stroke', u)) } else E().forEach(e => e.setAttribute('class', 'k-' + v)); this.done(f); this.box(f, g); setTool({ sel: { ...z, c: v } }) },
      setW: v => { mark(); const q = v / W(); E().forEach(e => e.setAttribute('stroke-width', String(Math.round(parseFloat(e.getAttribute('stroke-width') ?? '1') * q * 10) / 10))); this.done(f); this.box(f, g); setTool({ sel: { ...z, w: v } }) },
    }
    this.box(f, g); setTool({ sel: z })
  }
  pick(f: F, x: number, y: number) {
    let b: SVGGElement | null = null, bd = 14
    for (const g of ink(f).children as HTMLCollectionOf<SVGGElement>) strokePts(g).forEach((P, i) => { const e = g.querySelectorAll('path')[i], n = near(P, x, y) - (e ? (parseFloat(e.getAttribute('stroke-width') ?? '') || 0) / 2 : 0); if (n <= bd) { bd = n; b = g } })
    this.sel(f, b)
  }
  // a pen writes; once a pen was seen a finger only scrolls. Without a pen one finger writes and two scroll
  wire() {
    const el = this.el, on = <K extends keyof HTMLElementEventMap>(t: K, f: (e: HTMLElementEventMap[K]) => void, o?: AddEventListenerOptions | boolean) => { el.addEventListener(t, f as EventListener, o); this.off.push(() => el.removeEventListener(t, f as EventListener, o)) }
    const pt = (A: Draw, e: PointerEvent): Pt => { const r = A.r, k = +A.f.dataset.w! / r.width; return [(e.clientX - r.left) * k, Math.max(0, (e.clientY - r.top) * k), !tool().P.even && e.pointerType === 'pen' && e.pressure ? Math.round(e.pressure * 100) / 100 : .5] }
    const show = () => { this.raf = 0; const A = this.A; if (!A || A.er || !A.g) return; A.g.innerHTML = strokeHtml(A.f, A.z, A.sh ? shape(A.sh, A.p![0], A.p![A.p!.length - 1], A.z.w) : [A.p!]) }
    const drop = () => { const A = this.A; if (A && A.er) ink(A.f).innerHTML = A.was; else if (A?.g) A.g.remove(); this.A = null }
    on('pointerdown', e => {
      if (e.button > 0 || tool().hand) return; const t = e.target as Element, f = t.closest?.<F>('figure.nink'); if (!f || t.closest('.nk-x')) return; e.preventDefault()
      if (e.pointerType === 'pen' && !this.penSeen) { this.penSeen = true; el.classList.add('pen') }
      if (e.pointerType === 'touch') { this.T.add(e.pointerId); if (this.penSeen || this.T.size > 1) { drop(); this.S = { y: e.clientY, id: e.pointerId }; try { f.setPointerCapture(e.pointerId) } catch { /* the touch ended */ } return } }
      this.shOff(); unpick(); const s = tool(), z = pen(), A: Draw = this.A = { f, id: e.pointerId, r: f.querySelector('svg')!.getBoundingClientRect(), was: ink(f).innerHTML, er: s.er, sh: s.sh, z: { k: z.k, c: z.c, w: z.w }, n: 0 }
      try { f.setPointerCapture(e.pointerId) } catch { /* the pointer ended */ }
      const q = pt(A, e); if (A.er) { A.e = q; A.n += rubAt(f, q[0], q[1]); return }
      A.p = [q]; A.g = document.createElementNS(NS, 'g'); ink(f).append(A.g); show()
    })
    on('pointermove', e => {
      const S = this.S; if (S && S.id === e.pointerId) { const b = this.o.scroller(); if (b) b.scrollTop -= e.clientY - S.y; S.y = e.clientY; return }
      const A = this.A; if (!A || A.id !== e.pointerId) return; e.preventDefault()
      const L = e.getCoalescedEvents?.() ?? []
      ;(L.length ? L : [e]).forEach(x => { const q = pt(A, x); if (A.er) { const a = A.e!, m = Math.max(1, Math.ceil(Math.hypot(q[0] - a[0], q[1] - a[1]) / 6)); for (let i = 1; i <= m; i++) A.n += rubAt(A.f, a[0] + (q[0] - a[0]) * i / m, a[1] + (q[1] - a[1]) * i / m); A.e = q } else { const l = A.p![A.p!.length - 1]; if (Math.abs(l[0] - q[0]) + Math.abs(l[1] - q[1]) > .4) A.p!.push(q) } })
      if (!A.er && !this.raf) this.raf = requestAnimationFrame(show)
    })
    const up = (e: PointerEvent) => {
      this.T.delete(e.pointerId); if (this.S && this.S.id === e.pointerId) { this.S = null; return }
      const A = this.A; if (!A || A.id !== e.pointerId) return; this.A = null; if (this.raf) { cancelAnimationFrame(this.raf); this.raf = 0 }
      if (A.er) { if (!A.n) return } else {
        const a = A.p![0], b = A.p![A.p!.length - 1]
        if ((e.type === 'pointercancel' && A.p!.length < 4) || (A.sh && Math.hypot(a[0] - b[0], a[1] - b[1]) < 6)) { A.g!.remove(); if (A.sh && e.type === 'pointerup') this.pick(A.f, a[0], a[1]); return }
        A.g!.innerHTML = strokeHtml(A.f, A.z, A.sh ? shape(A.sh, a, b, A.z.w) : [thin(A.p!, .22)])
      }
      this.push(A.f, A.was); this.done(A.f); if (A.sh && !A.er) this.sel(A.f, A.g!)
    }
    on('pointerup', up); on('pointercancel', up)
    on('touchstart', e => { const t = e.target as Element; if (e.cancelable && !tool().hand && t.closest?.('figure.nink') && !t.closest('.nk-x')) e.preventDefault() }, { passive: false })
    on('click', e => {
      const t = e.target as Element, x = t.closest?.<F>('figure.nink'); e.preventDefault(); e.stopImmediatePropagation()
      if (x && t.closest('.nk-x')) { const g = ink(x); this.push(x, g.innerHTML); g.innerHTML = ''; this.done(x) }
    }, true)
  }
  // out of writing: the empty pieces go, the rest keeps only the lines it uses, and a line to type on stands under each
  end(): string {
    this.shOff(); this.off.forEach(f => f()); this.off = []; if (this.A?.g) this.A.g.remove(); this.A = this.S = null; this.bx?.remove(); fresh()
    const el = this.el; el.classList.remove('inking', 'pen')
    const F = [...el.querySelectorAll<F>('figure.nink')], last = F.map(x => ink(x).children.length > 0).lastIndexOf(true)
    if (this.o.book) F.forEach((f, i) => { if (i < last && !ink(f).children.length && f.dataset.w === '436') f.classList.add('nink-s') }) // what is written keeps its place on the paper: the empty pieces above it stay, as room
    F.forEach((f, i) => { if (ink(f).children.length) { f.classList.remove('nink-t'); size(f, rows(f)) } else if (!f.classList.contains('nink-s') || i > last) f.remove(); else f.classList.remove('nink-t') })
    el.querySelectorAll('figure.nink:not(.nink-s)').forEach(f => {
      const o = f.previousElementSibling; if (bare(o) && o.hasAttribute('data-hint') && !o.classList.contains('nk-t')) f.after(o)
      const x = f.nextElementSibling; if (x && /^(P|UL|OL|DIV|BLOCKQUOTE|FIGURE)$/.test(x.nodeName) && !x.matches('.ntpl-h')) return
      const p = document.createElement('p'); p.className = 'nk-t'; p.setAttribute('data-hint', 'Type here'); p.innerHTML = '<br>'; f.after(p)
    })
    return saved(el)
  }
}
