import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { useAudio } from '../audio/start'
import { CHAPTERS, chapterAt, textFile, type Text } from '../lib/bible'
import { covered } from '../lib/wide'
import { useData, want } from '../lib/data'
import { get, put, useStore } from '../lib/store'
import { newJump } from './endless'
import { textIsIn, useExtras, useHeads } from './extras'
import { keys, tap, type PaneProps } from './pane'
import { useTurn, type Dir } from './turn'

// Reading in pages, for one pane and for two columns: one chapter in CSS columns, moved a page at a time with transform. Nothing scrolls.
// The layout puts sc on the whole pane and body on the element with the columns. Its verses have data-v and the id v{chapter}-{verse}.
type Aim = { i: number; v: number | 'end' } // where a chapter opens
type Held = { i: number; v: number; k: number; sig: string } // the place being read, k pages after the one where its verse begins: it survives another size, font, width or Bible
export type Mark = { v: number; lit: boolean } | null // a verse that was opened, marked until the next tap; or where reading goes on, lit for a moment
export type Shown = { from: number; to: number; page: number; pages: number } // the first and the last verse on this page, 0 when there is none
export type Pages = {
  p: PaneProps
  gap: number | ((body: HTMLElement) => number) // between two pages
  high: (room: number) => number // the height of a page, from the height of the pane
  look: string // changes with whatever moves the words: size, font, spacing
  art: boolean // pictures beside the headings
  shown: (x: Shown | null) => void // writes where we are; called often, so it changes the page itself
}

export function usePager(how: Pages) {
  const { p } = how, { jump, sel, setSel, setBars, cur, top } = p, { ver } = useStore('prefs'), H = useRef(how); H.current = how
  const [at, setAt] = useState(() => { const q = get('place'); return chapterAt(q.b, q.c) }), [mark, setMark] = useState<{ i: number; v: number; lit: boolean } | null>(null), [lift, setLift] = useState(0)
  const { b, c } = CHAPTERS[at], A = useData<Text>(textFile(ver, b))?.[c]
  const heads = useHeads(at, ver), extras = useExtras(at, ver, heads.at, how.art), look = [how.look, Object.keys(heads.at).length, Object.values(extras.v).map(x => (x.par ? 1 : 0) + (x.pic ? 2 : 0)).join(''), !!extras.line].join() // what arrives late moves the words too
  const said = useAudio(s => s.playing && s.b === b && s.c === c ? s.v : 0), voice = useAudio(s => s.playing ? chapterAt(s.b, s.c) : -1)
  const sc = useRef<HTMLDivElement>(null), body = useRef<HTMLDivElement>(null)
  const page = useRef(0), aim = useRef<Aim | null>({ i: at, v: get('place').v }), held = useRef<Held | null>(null), drawn = useRef<(() => void) | null>(null), heard = useRef({ i: -1, v: 0 })

  // pages are measured, never counted: the browser decides where a page ends
  const measure = useCallback(() => {
    const B = body.current!, r = B.getBoundingClientRect(), g = H.current.gap, gap = typeof g === 'number' ? g : g(B), w = r.width + gap
    const of = (q: DOMRect) => Math.max(0, Math.floor((q.left - r.left + 10) / w)) // 10: the colour behind a verse begins a little before the words
    // the last page is the one where the last verse ends. The width can't tell: the touch area of a letter in the last line may reach into a column of its own
    const end = [...B.querySelectorAll('[data-v]')].pop()?.getClientRects(); return { w, n: end?.length ? of(end[end.length - 1]) + 1 : 1, of }
  }, [])
  const verses = () => [...body.current!.querySelectorAll<HTMLElement>('[data-v]')]
  const pageOf = useCallback((v: number) => { const r = body.current!.querySelector(`[data-v="${v}"]`)?.getClientRects()[0]; return r ? measure().of(r) : -1 }, [measure])

  // shows a page at once, says which verses are on it and saves the place: the verse that was opened, while its page shows, or else the first verse that begins on it
  const show = useCallback((to: number, sig?: string, own = 0) => {
    const B = body.current!, m = measure(), q = page.current = Math.max(0, Math.min(m.n - 1, to)); let a = 0, z = 0, first = 0
    for (const e of verses()) {
      const r = e.getClientRects(); if (!r.length) continue
      const x = m.of(r[0]), y = m.of(r[r.length - 1]), v = +e.dataset.v!
      if (x > q) break
      if (y < q) continue
      a ||= v; z = v; if (x === q) first ||= v
    }
    B.style.transform = q ? `translateX(${-q * m.w}px)` : ''
    H.current.shown({ from: a, to: z, page: q + 1, pages: m.n })
    const v = own || first || a || 1; held.current = { i: at, v, k: q - Math.max(0, pageOf(v)), sig: sig ?? held.current?.sig ?? '' }; put('place', { ...CHAPTERS[at], v })
  }, [at, measure, pageOf])

  // after every redraw: the height of a page, and the page that holds the place
  const sync = useCallback(() => {
    const s = sc.current, B = body.current
    if (!s?.clientWidth || !B) return
    const high = H.current.high(s.clientHeight); B.style.height = high + 'px'
    if (!A) { B.style.transform = ''; page.current = 0; H.current.shown(null); if (held.current) held.current.sig = ''; return } // another Bible on its way: the verse is found again in it
    const sig = [at, ver, high, B.clientWidth, B.scrollWidth, look].join(), was = held.current?.i === at ? held.current : null, to = aim.current?.i === at ? aim.current.v : 0
    if (to) aim.current = null // an aim at another chapter waits until that one is drawn
    const v = to || (was ? 0 : 1)
    if (!v && was!.sig !== sig) { const r = body.current!.querySelector(`[data-v="${was!.v}"]`)?.getClientRects(), q = pageOf(was!.v); show(q < 0 || !r ? 0 : was!.k > 0 ? Math.min(q + was!.k, measure().of(r[r.length - 1])) : q + was!.k, sig, q < 0 ? 0 : was!.v) } // never past the end of that verse
    if (v) { const q = v === 'end' ? 1e6 : v === 1 ? 0 : pageOf(v); show(q < 0 ? 0 : q, sig, v !== 'end' && q >= 0 ? v : 0) } // verse 1 opens the chapter at its title
    const f = drawn.current; drawn.current = null; if (f) requestAnimationFrame(f)
  }, [A, at, ver, look, measure, pageOf, show])

  // a verse near the bottom would sit behind its own menu: the page moves up just enough, and back down after
  const raise = useCallback(() => {
    const S = sc.current, bar = sel && sel[0] === at ? S?.parentElement?.querySelector<HTMLElement>(':scope > [role="toolbar"]') : null; let up = 0
    if (S && bar) {
      const B = body.current!, box = S.getBoundingClientRect(); let base = 0; for (let e: HTMLElement | null = B; e && e !== S; e = e.offsetParent as HTMLElement | null) base += e.offsetTop
      const now = B.getBoundingClientRect().top - box.top - base // how far it is moved already, also half way
      const r = verses().filter(e => sel!.includes(+e.dataset.v!, 1)).flatMap(e => [...e.getClientRects()]).filter(q => q.right > box.left + 2 && q.left < box.right - 2)
      if (r.length) { const low = Math.max(...r.map(q => q.bottom)) - now, high = Math.min(...r.map(q => q.top)) - now; up = Math.max(0, Math.min(Math.round(low - (box.bottom - bar.offsetHeight - 14) + 6), Math.round(high - box.top - 64))) }
    }
    setLift(up)
  }, [sel, at])

  useLayoutEffect(() => { cur(at) }, [cur, at])
  useLayoutEffect(() => {
    if (!jump || !newJump(jump.n)) return
    const i = chapterAt(jump.p.b, jump.p.c); aim.current = { i, v: jump.p.v }; setAt(i); setMark(jump.flash || jump.p.v > 1 ? { i, v: jump.p.v, lit: !jump.flash } : null); setSel(null)
  }, [jump, setSel])
  useLayoutEffect(() => { setBars(true) }, [setBars])
  useLayoutEffect(sync)
  useLayoutEffect(raise)
  useEffect(() => { if (!mark?.lit) return; const t = setTimeout(() => setMark(null), 3200); return () => clearTimeout(t) }, [mark])
  useEffect(() => { if (A) textIsIn() }, [A])
  useEffect(() => {
    let t = 0; const later = () => { clearTimeout(t); t = window.setTimeout(() => { sync(); raise() }, 60) }, o = new ResizeObserver(later)
    const font = () => { if (held.current) held.current.sig = ''; later() } // the letters are others now, though the page may be as wide as before
    o.observe(sc.current!); document.fonts?.addEventListener('loadingdone', font)
    // Safari can break the lines again a moment later without saying so: twice we look whether the numbers still fit the page. The verse stays the same
    const again = [300, 1200].map(n => setTimeout(font, n))
    return () => { again.forEach(clearTimeout); clearTimeout(t); o.disconnect(); document.fonts?.removeEventListener('loadingdone', font) }
  }, [sync, raise])
  useEffect(() => { for (const i of [at - 1, at + 1]) if (CHAPTERS[i]) void want(textFile(ver, CHAPTERS[i].b)) }, [at, ver])
  useEffect(() => { top.current = () => held.current ? { id: `v${held.current.i}-${held.current.v}`, y: 0 } : null; return () => { top.current = null } }, [top])

  const open = useCallback((i: number, v: Aim['v']) => { aim.current = { i, v }; put('place', { ...CHAPTERS[i], v: 1 }); setAt(i); setSel(null) }, [setSel])
  // nothing turns while a verse is picked, or while a drawer or the menu lies over the reader
  const free = () => !sel && !sc.current?.closest('[inert]') && !covered()
  const turn = useTurn({
    sc, updown: true,
    copy: s => s.cloneNode(true) as HTMLElement,
    step: dir => { const was = page.current, q = was + dir; return !A || q < 0 || q >= measure().n ? null : { go: () => show(q), undo: () => show(was) } },
    beyond: (dir, ready) => {
      const i = at + dir; if (!CHAPTERS[i]) return false
      drawn.current = ready; flushSync(() => open(i, dir < 0 ? 'end' : 1)); return true
    },
    still: () => free(),
  })
  const go = useRef<(d: Dir) => void>(turn); go.current = d => { if (free()) turn(d) }

  // the keys and the wheel
  useEffect(() => {
    const s = sc.current!, key = (e: KeyboardEvent) => {
      const on = e.target as HTMLElement
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || sel || s.closest('[inert]') || on.closest?.('input,textarea,select,[contenteditable="true"],dialog')) return
      const d = e.key === ' ' ? (on.closest?.('button,a,[role="button"]') ? 0 : e.shiftKey ? -1 : 1) : ({ ArrowRight: 1, ArrowDown: 1, PageDown: 1, ArrowLeft: -1, ArrowUp: -1, PageUp: -1 } as Record<string, Dir>)[e.key]
      if (d) { e.preventDefault(); go.current(d) }
    }
    let sum = 0, last = 0, wait = 0
    const wheel = (e: WheelEvent) => {
      if (e.ctrlKey) return
      const n = Date.now(); if (n - last > 250) sum = 0; last = n; if (n < wait) return
      sum += Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX
      if (Math.abs(sum) > 40) { wait = n + 650; go.current(sum > 0 ? 1 : -1); sum = 0 }
    }
    document.addEventListener('keydown', key); s.addEventListener('wheel', wheel, { passive: true })
    return () => { document.removeEventListener('keydown', key); s.removeEventListener('wheel', wheel) }
  }, [sel])

  // listening: the page turns when the voice reaches the next one, unless you turned to another page yourself
  useEffect(() => {
    const was = heard.current; heard.current = { i: voice, v: said }
    if (voice >= 0 && voice !== at) { if (was.i === at && voice === at + 1) open(voice, 1); return }
    if (!said || (was.i === at && was.v === said)) return
    const q = pageOf(said); if (q < 0 || q === page.current || (was.i === at && was.v && pageOf(was.v) !== page.current)) return
    if (q === page.current + 1 && was.i === at && was.v) go.current(1); else show(q)
  }, [voice, said, at, open, pageOf, show])

  const act = tap(p), rest = () => { const s = sc.current; if (s && (s.scrollLeft || s.scrollTop)) s.scrollLeft = s.scrollTop = 0 }
  // the focus may land on something of another page: that page is shown, and the pane itself never scrolls
  const focus = (e: React.FocusEvent) => {
    rest(); const t = e.target as HTMLElement; if (t === sc.current || !body.current!.contains(t) || !t.matches(':focus-visible')) return
    const r = [...t.getClientRects()], m = measure(); if (r.length && !r.some(q => m.of(q) === page.current)) show(m.of(r[0]))
  }
  return {
    at, A, heads, extras, body, lift, said, sel: [sel ?? p.lit ?? null].find(s => s?.[0] === at) ?? null, mark: (mark?.i === at ? mark : null) as Mark,
    pane: { ref: sc, 'data-reader': true, 'data-paged': true, tabIndex: -1, onClickCapture: () => setMark(null), onClick: act, onKeyDown: keys(act), onFocus: focus, onScroll: rest },
  }
}

