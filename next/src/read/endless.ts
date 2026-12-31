import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { CHAPTERS, chapterAt } from '../lib/bible'
import { isBad, peek, want } from '../lib/data'
import { get, put, type Place } from '../lib/store'

export type Jump = { p: Place; flash: boolean; n: number } | null
export type Anchor = { id: string; y: number } | null
const AHEAD = 1600, KEEP = 12
let done = 0

// Reading goes on without an end, in both directions, in every layout. Chapters below may be added at any time, because that moves nothing.
// Chapters above are added only while the page is still: changing the scroll place in the middle of a swipe stops the swipe on an iPhone.
// The page puts sc on what scrolls and body on the box whose children are the chapters (data-ch={i}). Headings have the id c{i}, verses v{i}-{verse}, both with data-at.
// files: what a chapter of this book needs before it has its real height. top: how much of the top is under a bar. bars: the person scrolls up (true) or down
// land: how far down the page an opened verse lands, as a part of its height (.25 in the single reader). Without it the verse lands at the top, gap under the bar
// keep: how many chapters stay on the page. paged: pages are turned (paged.tsx), and a chapter begins at the top of one
export function useEndless({ jump, files, top, bars, opened, cur: tell, land = 0, gap = 14, keep = KEEP, paged = false }: { jump: Jump; files: (b: number) => string[]; top: number; bars: (on: boolean) => void; opened: () => void; cur?: (i: number) => void; land?: number; gap?: number; keep?: number; paged?: boolean }) {
  const [at0] = useState(() => { const p = jump && jump.n !== done ? jump.p : get('place'); return chapterAt(p.b, p.c) })
  const [win, setWin] = useState<[number, number]>([at0, Math.min(at0 + 1, CHAPTERS.length - 1)]), [cur, setCur] = useState(at0), [flash, setFlash] = useState(''), [glow, setGlow] = useState('')
  const sc = useRef<HTMLDivElement>(null), body = useRef<HTMLDivElement>(null), anchor = useRef<Anchor>(null), aim = useRef<string | null>(null)
  const touch = useRef(false), last = useRef(0), idle = useRef(0), sync = useRef(0), aimed = useRef(0), deep = useRef(false), since = useRef(0), mine = useRef(-1)
  const top0 = useRef(top), need = useRef(files), said = useRef({ bars, opened }), low = useRef(land), how = useRef({ gap, keep, paged }), key = files(CHAPTERS[win[0]].b).join() + files(CHAPTERS[win[1]].b).join()
  top0.current = top; need.current = files; said.current = { bars, opened }; low.current = land; how.current = { gap, keep, paged }
  useLayoutEffect(() => { tell?.(cur) }, [cur, tell])

  // the heading or verse at the top of the page, and how far from the top it is
  const mark = useCallback((): Anchor => {
    const s = sc.current, b = body.current
    if (!s || !b) return null
    const top = s.getBoundingClientRect().top + top0.current, edge = top + (how.current.paged ? 12 : 0) // on a page the last pixels of the verse before may stand above the first line
    for (const ch of b.children) {
      if (ch.getBoundingClientRect().bottom <= edge) continue
      const L = ch.querySelectorAll<HTMLElement>('[data-at]'); let lo = 0, hi = L.length - 1
      while (lo < hi) { const m = (lo + hi) >> 1; if (L[m].getBoundingClientRect().bottom > edge) hi = m; else lo = m + 1 }
      const r = L[lo]?.getBoundingClientRect(); if (r && r.bottom > edge) return { id: L[lo].id, y: r.top - top } // else only the space under a chapter is left: the next one is at the top
    }
    return null
  }, [])
  const hold = useCallback(() => {
    const s = sc.current
    if (!s) return
    const top = s.getBoundingClientRect().top + top0.current
    if (aim.current) { const e = document.getElementById(aim.current) ?? document.getElementById(aim.current.replace(/^v(\d+)-.*/, 'c$1')); if (e) {
      const y = e.getBoundingClientRect().top - top, h = document.getElementById(aim.current.replace(/^v(\d+)-.*/, 'c$1')), title = h ? h.getBoundingClientRect().top - top - 14 : y - 14
      // an opened verse lands a part of the way down, but never so low that the end of the chapter before shows
      const d = e === h ? title : deep.current ? Math.max(title, y + top0.current - low.current * s.clientHeight) : y - (low.current ? 12 : how.current.gap)
      if (Math.abs(d) > .5) { s.scrollTop += d; mine.current = s.scrollTop }
      anchor.current = mark(); return
    } }
    const a = anchor.current, e = a && document.getElementById(a.id)
    if (a && e) { const d = e.getBoundingClientRect().top - top - a.y; if (Math.abs(d) > .5) { s.scrollTop += d; mine.current = s.scrollTop } }
  }, [mark])

  // which chapter is being read: the last one that starts above a line a quarter down the page
  const where = useCallback(() => {
    const s = sc.current, b = body.current
    if (!s || !b) return
    const r = s.getBoundingClientRect(), line = r.top + top0.current + (how.current.paged ? 20 : Math.min(r.height * .25, 160)); let k = -1
    for (const ch of b.children) if (k < 0 || ch.getBoundingClientRect().top <= line) k = +(ch as HTMLElement).dataset.ch!
    if (k >= 0) setCur(k)
    return k
  }, [])
  const fill = useCallback((still: boolean) => {
    const s = sc.current
    if (!s) return
    const ready = (i: number, or = false) => !!CHAPTERS[i] && need.current(CHAPTERS[i].b).every(f => !!peek(f) || (or && isBad(f))) // after a chapter that couldn't be loaded, none is added
    const down = s.scrollHeight - s.scrollTop - s.clientHeight, up = s.scrollTop
    setWin(w => {
      const [a, z] = w, KEEP = how.current.keep; let A = a, Z = z
      if (down < AHEAD && ready(z) && z < CHAPTERS.length - 1) Z = z + 1
      if (still && up < AHEAD && ready(a) && ready(a - 1, true)) A = a - 1 // only with its text: a chapter without one has no real height yet
      if (still && Z - A >= KEEP) { if (down > up) Z = Math.max(z - (Z - A - KEEP + 1), A + 4); else A = Math.min(a + (Z - A - KEEP + 1), Z - 4) }
      return A === a && Z === z ? w : [A, Z] // the same list, not a copy: a copy would redraw the page for ever
    })
  }, [])

  useLayoutEffect(hold) // whatever this redraw changed above the page, the words being read stay where they are
  // text that arrives, or a font, can change heights without a redraw here
  useEffect(() => { const o = new ResizeObserver(() => { hold(); fill(!touch.current && performance.now() - last.current > 160) }); if (body.current) o.observe(body.current); return () => o.disconnect() }, [hold, fill])
  useEffect(() => { fill(!touch.current && performance.now() - last.current > 160) }, [win, fill])
  // the text of the neighbours is fetched ahead, so their real height is known when they're added
  useEffect(() => { for (const i of [win[0] - 1, win[1] + 1]) if (CHAPTERS[i]) void Promise.all(need.current(CHAPTERS[i].b).map(want)).then(() => fill(!touch.current && performance.now() - last.current > 160)) }, [win, key, fill])

  const open = useCallback((p: Place, fl: boolean, jumped = false) => {
    const i = chapterAt(p.b, p.c)
    deep.current = jumped && low.current > 0; since.current = performance.now()
    aim.current = p.v > 1 || fl ? `v${i}-${p.v}` : `c${i}`
    clearTimeout(aimed.current); aimed.current = window.setTimeout(() => { aim.current = null; anchor.current = mark() }, 3500) // by then the text and fonts are in
    setCur(i); setWin([i, Math.min(i + 1, CHAPTERS.length - 1)]); said.current.opened()
    setFlash(fl ? `${i}-${p.v}` : ''); setGlow(jumped && !fl && p.v > 1 ? `${i}-${p.v}` : '')
  }, [mark])
  // a jump is made once. After that a new layout opens where the reader was, not at the last jump
  useLayoutEffect(() => { if (jump && jump.n !== done) { done = jump.n; open(jump.p, jump.flash, true) } else open(get('place'), false) }, [jump, open])

  useEffect(() => {
    const s = sc.current
    if (!s) return
    let prev = s.scrollTop, raf = 0
    const free = () => { aim.current = null }, unmark = () => { if (performance.now() - since.current > 350) setTimeout(() => { setFlash(''); setGlow('') }) } // a tap takes the mark of an opened verse away
    const rest = () => { clearTimeout(idle.current); idle.current = window.setTimeout(() => {
      if (touch.current) return
      hold(); anchor.current = mark(); fill(true)
      const k = where(), a = anchor.current, m = a && /^v(\d+)-(\d+)$/.exec(a.id)
      if (k !== undefined && k >= 0) { const v = m && +m[1] === k ? +m[2] + (a!.y < -24 ? 1 : 0) : 1; put('place', { ...CHAPTERS[k], v }) }
    }, 160) }
    const on = () => {
      last.current = performance.now()
      // the page was moved here to hold its place: what it holds stays the same, even when more has arrived since, and the bars stay as they are
      const y = s.scrollTop, own = Math.abs(y - mine.current) < 1, d = y - prev
      if (!own) { mine.current = -1; if (!aim.current) anchor.current = mark() }
      if (own) prev = y; else if (!aim.current && Math.abs(d) > 6 && y > 0) { said.current.bars(d < 0 || y < 40); prev = y } else if (aim.current) prev = y
      if (!raf) raf = requestAnimationFrame(() => { raf = 0; where(); fill(false) })
      rest()
    }
    const down = () => { touch.current = true; free() }, up = () => { touch.current = false; rest() }
    s.addEventListener('scroll', on, { passive: true }); s.addEventListener('wheel', free, { passive: true }); s.addEventListener('pointerdown', free); s.addEventListener('keydown', free); s.addEventListener('focusin', free); s.addEventListener('click', unmark, true)
    s.addEventListener('touchstart', down, { passive: true }); s.addEventListener('touchend', up); s.addEventListener('touchcancel', up)
    sync.current = window.setTimeout(rest, 400)
    return () => { clearTimeout(sync.current); clearTimeout(idle.current); cancelAnimationFrame(raf); s.removeEventListener('scroll', on); s.removeEventListener('wheel', free); s.removeEventListener('pointerdown', free); s.removeEventListener('keydown', free); s.removeEventListener('focusin', free); s.removeEventListener('click', unmark, true); clearTimeout(aimed.current); s.removeEventListener('touchstart', down); s.removeEventListener('touchend', up); s.removeEventListener('touchcancel', up) }
  }, [fill, mark, hold, where])
  const aiming = useCallback(() => !!aim.current, []) // the page still goes to the verse that was opened
  const list = Array.from({ length: win[1] - win[0] + 1 }, (_, k) => win[0] + k)
  const of = (k: string, i: number) => k.startsWith(i + '-') ? +k.split('-')[1] : 0
  // flash: the verse that was opened, marked until the next tap. glow: the verse where reading goes on, lit for a moment
  return { sc, body, list, cur, mark, hold, aiming, flash: (i: number) => of(flash, i), glow: (i: number) => of(glow, i) }
}
// for a layout that doesn't scroll (Columns): true once for each new jump, in whatever layout it was made
export const newJump = (n: number) => n !== done && !!(done = n)
