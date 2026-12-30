import { useCallback, useEffect, useLayoutEffect, useRef } from 'react'
import { useAudio } from '../audio/start'
import { CHAPTERS, chapterAt } from '../lib/bible'
import type { useEndless } from './endless'
import { useTurn, type Dir } from './turn'

// The Bible as pages that turn; nothing scrolls by finger, wheel, keys or focus. Under it still works the endless scroller (endless.ts, with paged: true), which
// only this file moves: it brings the chapters before and after, and holds the place when text, fonts or the size of the page change.
// A page starts at a whole line and ends before the first line, row or word that would be cut. A chapter always begins on a page of its own.
// What the layout does: data-paged and "overflow-hidden touch-pinch-zoom" on E.sc, room for a whole page (100vh) under the last chapter, and a position on the box around it.
type E = ReturnType<typeof useEndless>
const GAP = 2 // between the bar and what stands at the top: where the live app puts a verse that was opened
const TITLE = 14 // and the name of a chapter
const WHOLE = 'button,h2,h3,.pic,.card,[data-whole]', JOIN = 'h3,p.italic,[data-join]' // never cut; never the last thing on a page
const NEAR = 6

// ---------- where a page can end. Every y is a place on the screen
type Tight = 0 | 1 // 1: only the ink of a letter counts, not the room above and below it
// the top of the highest thing that y goes through, or y itself
function through(e: Element, y: number, tight: Tight): number {
  let up = y
  const look = (r: DOMRect, text: boolean) => { const a = text && tight ? r.height * .18 : 0; if (r.width && r.height && r.top + a < y - 1 && r.bottom - a > y + 1) up = Math.min(up, r.top + a) }
  const go = (e: Element) => {
    if (e.matches(WHOLE)) { for (const r of e.getClientRects()) look(r, false); return }
    for (const n of e.childNodes) {
      if (n.nodeType === 3) { if (n.nodeValue!.trim()) { const g = document.createRange(); g.selectNodeContents(n); for (const r of g.getClientRects()) look(r, true) } }
      else if (n.nodeType === 1) { const r = (n as Element).getBoundingClientRect(); if ((r.top < y + 4 && r.bottom > y - 4) || !r.height) go(n as Element) }
    }
  }
  go(e); return up
}
// the lowest place at or above y that goes through nothing, but not above least: null when there is none
function free(sec: Element, y: number, least: number, how: Tight[] = [0, 1]): number | null {
  for (const tight of how) {
    let at = y
    for (let n = 0; n < 60 && at > least; n++) {
      let up = through(sec, at, tight)
      if (up > at - .5) { // a heading goes with the words under it
        for (const h of sec.querySelectorAll(JOIN)) { const r = h.getBoundingClientRect(); if (r.height && r.bottom <= at + 1 && r.bottom > at - 26 && !h.closest('[data-alone]')) up = Math.min(up, r.top) }
        if (up > at - .5) return at
      }
      at = up
    }
  }
  return null
}
const last = (sec: Element): number => { for (let e = sec.lastElementChild; e; e = e.previousElementSibling) { const r = e.getBoundingClientRect(), b = r.height ? r.bottom : e.lastElementChild ? last(e) : 0; if (b) return b } return sec.getBoundingClientRect().bottom }
const head = (sec: Element) => sec.querySelector('h2')!.getBoundingClientRect().top - TITLE + GAP
// the first place under y where something stands, so that a page doesn't begin with an empty strip
function start(sec: Element, y: number): number {
  let top = Infinity
  const go = (e: Element) => { for (const x of e.children) { const r = x.getBoundingClientRect(); if (!r.height) go(x); else if (r.bottom > y + 1) { if (r.top < y - 1) top = Math.min(top, y); else top = Math.min(top, r.top); return } } }
  go(sec); return Math.max(y, Math.min(top, y + 80))
}

const room = (sc: HTMLElement) => sc.closest('[data-split]')?.parentElement ?? sc.parentElement // the box that the menu of a picked verse lies in

export function usePaged({ E, inset, still }: {
  E: E
  inset: number // how much of the top is under a bar, the same as top of useEndless
  still: () => boolean // false while something is open over the page. A picked verse and an open drawer are known here
}) {
  const { sc, body, mark, aiming, list } = E, top = useRef(inset), quiet = useRef(false), held = useRef<ReturnType<typeof mark>>(null), end = useRef(0), over = useRef(still), at = useRef(list)
  top.current = inset; over.current = still; at.current = list
  const grids = useRef(new WeakMap<Element, { sig: string; y: number[] }>())

  const T = useCallback(() => sc.current!.getBoundingClientRect().top + top.current + GAP, [sc])
  // the end of the room for text: the small player may lie over the page
  const foot = useCallback(() => { const r = sc.current!.getBoundingClientRect(), b = document.querySelector('section[aria-label="Read aloud"]')?.getBoundingClientRect(); return Math.min(r.bottom, b && b.height && b.top > r.top + r.height / 2 ? b.top : Infinity) - 8 }, [sc])
  const secs = useCallback(() => [...body.current!.children].filter(e => (e as HTMLElement).dataset.ch), [body])
  // the chapter whose page this is: the last one that begins at y or above
  const secAt = useCallback((y: number) => { const l = secs(); return l.filter(e => head(e) <= y + NEAR).pop() ?? l[0] }, [secs])
  // a page that begins at y: where it ends, and where the next one of this chapter begins (null after the last)
  const page = useCallback((sec: Element, y: number): { end: number; next: number | null } => {
    const H = foot() - T(), z = last(sec); if (z <= y + H + 1) return { end: z + 1, next: null }
    // two columns whose lines stand at different heights may have no such place for a while: then a shorter page, and at last a cut
    const e = free(sec, y + H, y + H * .4) ?? free(sec, y + H, y + 24, [1]) ?? y + H; return { end: e, next: start(sec, e) }
  }, [T, foot])
  // all pages of a chapter from its first one, as distances from its beginning
  const grid = useCallback((sec: Element) => {
    const r = sec.getBoundingClientRect(), sig = [r.width, Math.round(r.height), Math.round(foot() - T())].join(), was = grids.current.get(sec); if (was?.sig === sig) return was.y
    const y0 = head(sec), y = [0]; for (let at: number | null = y0; at !== null && y.length < 2000;) { at = page(sec, at).next; if (at !== null) y.push(at - y0) }
    grids.current.set(sec, { sig, y }); return y
  }, [T, foot, page])

  // shows only this page
  const clip = useCallback(() => {
    const b = body.current!, r = b.getBoundingClientRect(), y = T(), sec = secAt(y); if (!sec?.querySelector('h2')) return
    end.current = page(sec, y).end
    b.style.clipPath = `inset(${(y - r.top - 1).toFixed(2)}px -20px ${(r.bottom - end.current).toFixed(2)}px -20px)`
  }, [T, body, page, secAt])
  const to = useCallback((y: number) => { // the page moves so that y stands at its top; useEndless hears of it at once
    const s = sc.current!, d = y - T(); quiet.current = true
    s.dispatchEvent(new Event('wheel')); s.scrollTop += d; s.dispatchEvent(new Event('scroll')); quiet.current = false
    held.current = mark(); clip()
  }, [T, clip, mark, sc])
  // after every redraw, new size, new font, and when anything else moved the page: back to its place, at a whole line
  const settle = useCallback(() => {
    const s = sc.current; if (!s?.clientHeight || !body.current?.firstElementChild || quiet.current) return
    const a = held.current, e = a && document.getElementById(a.id), y = T(); let to_ = y
    if (!aiming() && a && e) { const d = e.getBoundingClientRect().top - (s.getBoundingClientRect().top + top.current) - a.y; if (Math.abs(d) > 1) to_ = y + d }
    const sec = secAt(to_); if (!sec?.querySelector('h2')) return
    if (to_ > head(sec) + NEAR) { const f = free(sec, to_, to_ - s.clientHeight / 2); if (f !== null && f < to_ - 1.5) to_ = f }
    if (Math.abs(to_ - y) > 1) to(to_); else { held.current = mark(); clip() }
  }, [T, aiming, body, clip, mark, sc, secAt, to])

  // the page that begins with this verse; with verse 1, the first page of the chapter
  const show = useCallback((i: number, v: number) => {
    const e = document.getElementById(`v${i}-${v}`), sec = e?.closest('[data-ch]'); if (!e || !sec) return
    const y = v === 1 ? head(sec) : e.getBoundingClientRect().top; if (Math.abs(y - T()) > 1) { to(y); settle() }
  }, [T, settle, to])

  const beside = useCallback((dir: Dir): number | null => {
    const y = T(), sec = secAt(y); if (!sec) return null
    if (dir > 0) { const n = page(sec, y).next; if (n !== null) return n; const x = sec.nextElementSibling; return x?.querySelector('h2') ? head(x) : null }
    const y0 = head(sec); if (y > y0 + NEAR) return y0 + grid(sec).filter(g => y0 + g < y - NEAR).pop()!
    const x = sec.previousElementSibling; return x?.querySelector('h2') ? head(x) + grid(x).at(-1)! : null
  }, [T, grid, page, secAt])
  const step = (dir: Dir) => { const y = beside(dir); if (y === null) return null; const d = y - T(); return { go: () => to(T() + d), undo: () => to(T() - d) } }
  const ready = useCallback(() => over.current() && !document.querySelector('dialog[open]') && !(sc.current && room(sc.current))?.querySelector(':scope > [role="toolbar"]'), [sc])
  const turn = useTurn({
    sc, updown: true, step, still: ready,
    copy: s => copy(s, body.current!, T(), end.current),
    // the chapter before or after isn't on the page yet: it comes in a moment
    beyond: (dir, show) => {
      const i = dir > 0 ? at.current.at(-1)! + 1 : at.current[0] - 1; if (!CHAPTERS[i]) return false
      const t0 = Date.now(), look = () => { const y = beside(dir); if (y !== null) { to(y); show() } else if (Date.now() - t0 < 650) setTimeout(look, 50) }
      look(); return true
    },
  })
  const go = useRef<(d: Dir) => void>(turn); go.current = d => { if (ready()) turn(d) }

  useLayoutEffect(settle)
  useEffect(() => {
    const s = sc.current!, o = new ResizeObserver(settle), f = () => { grids.current = new WeakMap(); settle() }
    o.observe(s); o.observe(body.current!); s.addEventListener('scroll', settle, { passive: true }); document.fonts?.addEventListener('loadingdone', f)
    return () => { o.disconnect(); s.removeEventListener('scroll', settle); document.fonts?.removeEventListener('loadingdone', f) }
  }, [body, sc, settle])

  // the keys, the wheel, and the focus, which may land on a verse of another page
  useEffect(() => {
    const s = sc.current!, key = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || t.closest?.('input,textarea,select,[contenteditable="true"],dialog') || (e.key === ' ' && t.closest?.('button,a,[role="button"]'))) return
      const d = e.key === ' ' ? e.shiftKey ? -1 : 1 : ({ ArrowRight: 1, ArrowDown: 1, PageDown: 1, ArrowLeft: -1, ArrowUp: -1, PageUp: -1 } as Record<string, Dir>)[e.key]
      if (d) { e.preventDefault(); go.current(d) }
    }
    let sum = 0, was = 0, wait = 0
    const wheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.deltaY === undefined) return
      const n = Date.now(); if (n - was > 250) sum = 0; was = n; if (n < wait) return
      sum += Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX
      if (Math.abs(sum) > 40) { wait = n + 650; go.current(sum > 0 ? 1 : -1); sum = 0 }
    }
    const focus = (e: FocusEvent) => {
      const t = e.target as HTMLElement; if (t === s || !t.matches(':focus-visible')) return
      requestAnimationFrame(() => { settle(); const r = t.getClientRects()[0], y = T(); if (!r || (r.top >= y - 4 && r.top < end.current - 2)) return; const sec = t.closest('[data-ch]')!, y0 = head(sec); to(y0 + grid(sec).filter(g => y0 + g <= Math.max(r.top, y0) + 2).pop()!) })
    }
    document.addEventListener('keydown', key); s.addEventListener('wheel', wheel, { passive: true }); s.addEventListener('focusin', focus)
    return () => { document.removeEventListener('keydown', key); s.removeEventListener('wheel', wheel); s.removeEventListener('focusin', focus) }
  }, [T, grid, sc, settle, to])

  // listening: the page turns when the voice reaches a verse that isn't on it, unless the person turned to another page
  const said = useAudio(s => s.playing ? `v${chapterAt(s.b, s.c)}-${s.v}` : ''), picked = useAudio(s => s.turn), heard = useRef({ id: '', picked })
  const player = useAudio(s => s.on)
  useEffect(() => { const t = [80, 400, 1200].map(n => setTimeout(settle, n)); return () => t.forEach(clearTimeout) }, [player, settle])
  useEffect(() => {
    const was = heard.current; heard.current = { id: said, picked }; if (!said) return
    const on = (id: string) => { const r = document.getElementById(id)?.getBoundingClientRect(); return !!r && r.top < end.current - 2 && r.bottom > T() + 2 }
    if (was.id && was.picked === picked && was.id !== said && !on(was.id)) return
    const follow = () => {
      const r = document.getElementById(said)?.getBoundingClientRect(), sec = document.getElementById(said)?.closest('[data-ch]'); if (!r || !sec || on(said) || heard.current.id !== said) return
      const y0 = head(sec), y = y0 + grid(sec).filter(g => y0 + g <= r.top + 2).pop()!, n = beside(1)
      if (n !== null && r.top >= n - 2 && r.top < n + foot() - T() - 20 && ready()) go.current(1); else to(y)
    }
    follow(); const t = [900, 2000].map(n => setTimeout(follow, n)); return () => t.forEach(clearTimeout) // the chapter may still be on its way, or a page was just turning
  }, [said, picked, T, beside, foot, grid, ready, to])
  return { turn, settle, show }
}

// A picked verse near the bottom would sit behind its own menu: the page moves up just enough, and back down after
export function useLift(E: E, inset: number, sel: number[] | null) {
  useLayoutEffect(() => {
    const s = E.sc.current; if (!s) return
    const bar = sel ? room(s)?.querySelector<HTMLElement>(':scope > [role="toolbar"]') : null; let up = 0
    if (sel && bar) {
      const now = s.getBoundingClientRect().top - s.parentElement!.getBoundingClientRect().top - s.offsetTop, box = s.parentElement!.getBoundingClientRect(), T = box.top + s.offsetTop + inset
      const r = sel.slice(1).flatMap(v => { const e = document.getElementById(`v${sel[0]}-${v}`); return e ? [e.getBoundingClientRect()] : [] }).filter(q => q.bottom - now > T && q.top - now < box.bottom)
      if (r.length) up = Math.max(0, Math.min(Math.max(...r.map(q => q.bottom)) - now - (box.bottom - bar.offsetHeight - 20), Math.min(...r.map(q => q.top)) - now - T - GAP))
    }
    s.style.transition = matchMedia('(prefers-reduced-motion: reduce)').matches ? '' : 'translate .24s ease'; s.style.translate = up ? `0 ${-Math.round(up)}px` : ''
  }, [E.sc, inset, sel])
}

// a picture of the page for the paper that curls: only what is on it
function copy(sc: HTMLElement, body: HTMLElement, top: number, end: number): HTMLElement {
  const box = sc.getBoundingClientRect(), out = sc.cloneNode(false) as HTMLElement, all = body.cloneNode(false) as HTMLElement
  Object.assign(all.style, { position: 'absolute', inset: '0', margin: '0', padding: '0', maxWidth: 'none', clipPath: `inset(${top - box.top - 1}px 0 ${box.bottom - end}px 0)` }); out.style.translate = ''; out.append(all)
  const add = (e: Element, r: DOMRect) => {
    let one = e.cloneNode(true) as HTMLElement; Object.assign(one.style, { margin: '0', width: '100%', boxSizing: 'border-box' })
    for (let p = e.parentElement!; p !== body; p = p.parentElement!) { const q = p.cloneNode(false) as HTMLElement; Object.assign(q.style, { margin: '0', padding: '0' }); q.append(one); one = q } // the boxes around it give it its letters
    Object.assign(one.style, { position: 'absolute', left: r.left - box.left + 'px', top: r.top - box.top + 'px', width: r.width + 'px' }); all.append(one)
  }
  const go = (e: Element) => { for (const x of e.children) { const r = x.getBoundingClientRect(); if (!r.height || (r.height > box.height && x.children.length > 3)) { if (x.children.length) go(x) } else if (r.bottom > top - 4 && r.top < end + 4) add(x, r) } }
  for (const s of body.children) go(s)
  return out
}
