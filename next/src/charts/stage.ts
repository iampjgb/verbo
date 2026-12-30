import { LANG } from '../lib/bible'
import { within, type Model, type Range } from './harmony'

// The accounts of an event, drawn by hand like the live app's hvDraw, hvPlace and hvScroll: the verses of the moment stand out, each card gets the height its moment needs,
// and an account scrolled by hand takes the others along
type Verse = [c: number, v: number, t: string]
export type Say = { moment: (m: number) => void; big: (g: number | null) => void; read: (b: string, c: number, v: number) => void }
export type Stage = { show: (m: number, big: number | null, linked: boolean) => void; end: () => void }
type Card = { el: HTMLElement; sc: HTMLElement; vv: HTMLElement[]; on: HTMLElement[]; at: [number, number] | null; placed: number; h0: number | null; hb: number }
const make = (tag: string, cls: string, text = '') => { const e = document.createElement(tag); e.className = cls; if (text) e.textContent = text; return e }
const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches

export function stage(el: HTMLElement, X: Model, ver: string, text: (b: string, c: number) => string[] | undefined, look: { fs: number; font: string }, say: Say): Stage {
  const N = X.ms.length, one = X.acc.length < 2; let now = 0, big: number | null = null, linked = true, act: number | null = null, timer = 0, first = true, done = false
  // what each card holds: the event's verses, and any verse a moment points to outside them
  const list = (gi: number): Verse[] => {
    const seen = new Set<string>(), out: Verse[] = [], b = X.acc[gi].b
    const all = (rs: Range[]) => rs.forEach(q => { for (let c = q[0]; c <= q[2]; c++) { const A = text(b, c) ?? [], z = Math.min(c === q[2] ? q[3] : 999, A.length); for (let v = c === q[0] ? q[1] : 1; v <= z; v++) if (A[v - 1] && !seen.has(`${c}:${v}`)) { seen.add(`${c}:${v}`); out.push([c, v, A[v - 1]]) } } })
    all(X.acc[gi].r); X.ms.forEach(x => { const q = x[1][gi]; if (Array.isArray(q)) all(q) })
    return out.sort((a, z) => a[0] - z[0] || a[1] - z[1])
  }
  const skipped = (a: Verse, z: Verse, b: string) => { const n = text(b, a[0]); for (let c = a[0], v = a[1] + 1; ; v++) { if (v > (text(b, c) ?? n ?? []).length) { c++; v = 0; if (c > z[0]) return false; continue } if (c === z[0] && v >= z[1]) return false; if (text(b, c)?.[v - 1]) return true } }
  el.textContent = ''; el.style.setProperty('font-size', `${Math.max(16, Math.min(28, look.fs - 2))}px`)
  const cards: Card[] = X.acc.map((ac, gi) => {
    const p = make('section', 'hvp'), h = make('div', 'hvh'), g = make('button', 'hvg', ac.l) as HTMLButtonElement, r = make('button', 'hvr') as HTMLButtonElement, sc = make('div', 'hvs'), L = list(gi)
    g.type = r.type = 'button'; sc.tabIndex = 0; sc.lang = LANG[ver] ?? 'en'; sc.setAttribute('role', 'region'); sc.setAttribute('aria-label', ac.l); sc.style.fontFamily = look.font
    L.forEach((v, i) => {
      const w = L[i - 1]; if (w && (w[0] !== v[0] ? v[1] !== 1 || v[0] - w[0] > 1 : v[1] - w[1] > 1) && skipped(w, v, ac.b)) sc.append(make('span', 'hvx', '…'), ' ')
      const s = make('span', 'hvv'); s.dataset.c = String(v[0]); s.dataset.v = String(v[1]); s.append(make('sup', '', v[1] === 1 ? `${v[0]}:1` : String(v[1])), v[2] + ' '); sc.append(s)
    })
    if (!L.length) sc.append(make('span', 'hvx', 'This Bible has no text here.'))
    const more = make('i', 'hvf', 'More'); more.setAttribute('aria-hidden', 'true')
    h.append(g, make('span', 'hvn'), r); p.append(h, sc, more); el.append(p)
    const c: Card = { el: p, sc, vv: [...sc.querySelectorAll<HTMLElement>('.hvv')], on: [], at: null, placed: 0, h0: null, hb: 0 }, wide = () => { act = null; say.big(big === gi ? null : gi) }
    for (const t of ['pointerdown', 'touchstart', 'wheel']) sc.addEventListener(t, () => { act = gi }, { passive: true })
    sc.addEventListener('scroll', () => scrolled(c, gi), { passive: true })
    g.addEventListener('click', wide); sc.addEventListener('click', () => { if (!String(getSelection()).length && !one) wide() }); r.addEventListener('click', () => { const x = c.at ?? ac.r[0]; say.read(ac.b, x[0], x[1]) })
    return c
  })

  function place(m: number, at: boolean, keep?: Card) {
    const mo = X.ms[m]
    cards.forEach((c, gi) => {
      const p = c.el, ac = X.acc[gi], q = mo ? mo[1][gi] : null, has = Array.isArray(q)
      let on = has ? c.vv.filter(v => within(q, +v.dataset.c!, +v.dataset.v!)) : []
      if (has && !on.length) { const a = q[0], b = c.vv.filter(v => +v.dataset.c! < a[0] || (+v.dataset.c! === a[0] && +v.dataset.v! <= a[1])).pop(); if (b) on = [b] }
      c.vv.forEach(v => v.classList.toggle('on', on.includes(v))); c.on = on; if (c !== keep) c.sc.querySelectorAll('br').forEach(b => b.remove())
      const none = typeof q === 'string' ? q : X.checked ? `Not in ${ac.l}’s account` : 'No match found', out = !!mo && !has && X.checked && !one && big !== gi
      p.classList.toggle('no', out); p.classList.toggle('ln', big !== null && big !== gi && !out); p.classList.toggle('big', big === gi); p.classList.toggle('all', !mo || one)
      p.querySelector('.hvn')!.textContent = mo && !has && !one ? none : ''
      const x = on[0], z = on[on.length - 1]; c.at = x ? [+x.dataset.c!, +x.dataset.v!] : null
      const t = x ? `${x.dataset.c}:${x.dataset.v}${z !== x ? `–${z.dataset.c !== x.dataset.c ? z.dataset.c + ':' : ''}${z.dataset.v}` : ''}` : ac.g, r = p.querySelector('.hvr')!, h = p.querySelector('.hvg')!
      r.textContent = t; r.setAttribute('aria-label', `Read ${ac.b} ${t}`); h.setAttribute('aria-expanded', String(big === gi)); h.setAttribute('aria-label', `${ac.l}${big === gi ? ', make smaller' : ', make bigger'}`)
    })
    // each card takes what its moment needs, then grows only as far as its own text; an opened card goes first, and nothing is taller than what it holds
    if (!keep) {
      const L = cards.filter(c => !c.el.classList.contains('no')), used = cards.filter(c => c.el.classList.contains('no')).reduce((n, c) => { c.el.style.flex = ''; return n + c.el.offsetHeight }, 0), room = el.clientHeight - used - 7 * (cards.length - 1)
      const I = L.map(c => {
        const k = c.sc.children, hd = c.el.querySelector<HTMLElement>('.hvh')!.offsetHeight + 14, on = c.on, top = (e: Element) => e.getBoundingClientRect().top, low = (e: Element) => e.getBoundingClientRect().bottom, end = k.length ? low(k[k.length - 1]) : 0
        const full = Math.ceil((k.length ? end - top(k[0]) : 20) + hd), nd = on.length ? Math.ceil(low(on[on.length - 1]) - top(on[0]) + hd) : 100, b = c.el.classList.contains('big'), rest = on.length && !b && !one ? Math.ceil(end - top(on[0]) + hd) + 2 : full
        return { c, b, f: Math.min(full, rest), h: b || one ? full : Math.min(full, nd), m: Math.min(full, rest, big !== null ? 64 : 92) }
      })
      const sum = () => I.reduce((n, x) => n + x.h, 0)
      const cut = (A: typeof I) => { for (let t = 0; t < 6; t++) { const o = sum() - room, B = A.filter(x => x.h > x.m + .5), w = B.reduce((n, x) => n + x.h - x.m, 0); if (o <= 0 || !w) return; const q = Math.min(1, o / w); B.forEach(x => { x.h -= (x.h - x.m) * q }) } }
      if (sum() > room) { cut(I.filter(x => !x.b)); cut(I.filter(x => x.b)) }
      for (let t = 0; t < 8; t++) { const o = room - sum(), B = I.filter(x => x.h < x.f - .5); if (o < 1 || !B.length) break; B.forEach(x => { x.h = Math.min(x.f, x.h + o / B.length) }) }
      I.forEach(x => { x.c.el.style.flex = `0 0 ${Math.floor(x.h)}px` })
    }
    for (const c of cards) {
      const p = c.el, sc = c.sc, on = c.on; if (c === keep || p.classList.contains('no')) continue
      const last = sc.lastElementChild as HTMLElement | null, fits = !last || last.offsetTop + last.offsetHeight <= sc.clientHeight + 2, l = on[on.length - 1], line = parseFloat(getComputedStyle(sc).lineHeight)
      c.placed = Date.now(); c.h0 = null; p.classList.toggle('clip', !fits && p.classList.contains('ln')); sc.style.setProperty('--ml', `${Math.max(1, Math.floor((sc.clientHeight + 2) / line)) * line}px`)
      if (fits) { sc.scrollTop = 0; p.classList.remove('cut'); continue }
      if (!on.length) { p.classList.remove('cut'); continue }
      if (on[0].previousElementSibling && !one) on[0].before(document.createElement('br')) // the moment begins on a line of its own
      const y = Math.min(on[0].offsetTop, sc.scrollHeight - sc.clientHeight); p.classList.toggle('cut', l.offsetTop + l.offsetHeight - y > sc.clientHeight + 4)
      if (at || Math.abs(sc.scrollTop - y) > 1500 || still()) sc.scrollTop = y; else sc.scrollTo({ top: y, behavior: 'smooth' })
    }
  }
  // an account scrolled by hand takes the others along, and the heights settle when the finger stops
  function scrolled(c: Card, gi: number) {
    if (act !== gi || Date.now() - c.placed < 350) return
    c.el.classList.remove('cut'); if (!linked || N < 2) return
    if (c.h0 === null) { c.h0 = c.sc.scrollTop; c.hb = c.on.length ? c.on[0].offsetTop : c.sc.scrollTop }
    const top = c.hb + c.sc.scrollTop - c.h0, v = c.vv.filter(x => x.offsetTop <= top + 6).pop() ?? c.vv[0]; if (!v) return
    const n = +v.dataset.c!, k = +v.dataset.v!, m = within(X.ms[now][1][gi], n, k) ? now : X.ms.findIndex(x => within(x[1][gi], n, k))
    if (m >= 0 && m !== now) { now = m; say.moment(m); place(m, false, c) }
    clearTimeout(timer); timer = window.setTimeout(() => { if (done || act !== gi) return; const y = c.sc.scrollTop; act = null; place(now, false); c.sc.scrollTop = y; act = gi }, 420)
  }
  let x0: number | null = null, y0 = 0
  const down = (e: TouchEvent) => { const t = e.touches[0]; x0 = e.touches.length === 1 && t.clientX > 28 ? t.clientX : null; y0 = t.clientY }
  const up = (e: TouchEvent) => { if (x0 === null) return; const t = e.changedTouches[0], dx = t.clientX - x0, dy = t.clientY - y0; x0 = null; if (Math.abs(dx) < 56 || Math.abs(dx) < 1.8 * Math.abs(dy)) return; const n = now + (dx < 0 ? 1 : -1); if (n >= 0 && n < (N || 1)) { act = null; say.moment(n) } }
  el.addEventListener('touchstart', down, { passive: true }); el.addEventListener('touchend', up, { passive: true })
  let was = ''; const ro = new ResizeObserver(() => { const k = `${el.clientWidth}x${el.clientHeight}`; if (was && k !== was) requestAnimationFrame(() => { if (!done) place(now, true) }); was = k }); ro.observe(el)
  return {
    show(m, b, l) {
      const same = m === now && b === big && !first; linked = l; if (same) return // the moment came from a finger that scrolls: it is placed already
      now = m; big = b; act = null; place(m, first)
      if (first) { first = false; requestAnimationFrame(() => { if (!done) place(now, true) }); void document.fonts?.ready.then(() => { if (!done) place(now, true) }) }
    },
    end() { done = true; clearTimeout(timer); ro.disconnect(); el.removeEventListener('touchstart', down); el.removeEventListener('touchend', up); el.textContent = '' },
  }
}
