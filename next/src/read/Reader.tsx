import { peek as openPeek } from '../lib/nav'
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { Go } from '../App'
import { CHAPTERS, bookName, chapterAt, textFile } from '../lib/bible'
import { isBad, peek, want } from '../lib/data'
import { get, put, useStore, type Place } from '../lib/store'
import { Listen } from '../audio/Listen'
import type { Note } from '../notes/db'
import { Icon } from '../ui/Icon'
import { Chapter } from './Chapter'
import { LinksSheet, OptionsSheet, PassageSheet, VersionSheet, VerseBar } from './sheets'

const TOP = 57, AHEAD = 1600, KEEP = 12
type Anchor = { id: string; y: number } | null

// Reading goes on without an end, in both directions. Chapters below may be added at any time, because that moves nothing.
// Chapters above are added only while the page is still: changing the scroll place in the middle of a swipe stops the swipe on an iPhone.
export function Reader({ jump, go, note }: { note: (x: Partial<Note>) => void; jump: { p: Place; flash: boolean; n: number } | null; go: Go }) {
  const prefs = useStore('prefs'), [start] = useState(() => jump?.p ?? get('place'))
  const at0 = chapterAt(start.b, start.c)
  const [win, setWin] = useState<[number, number]>([at0, Math.min(at0 + 1, CHAPTERS.length - 1)])
  const [cur, setCur] = useState(at0), [sel, setSel] = useState<number[] | null>(null), [flash, setFlash] = useState('')
  const [sheet, setSheet] = useState<null | 'passage' | 'version' | 'options' | { at: number; v: number }>(null), [bars, setBars] = useState(true)
  const sc = useRef<HTMLDivElement>(null), body = useRef<HTMLDivElement>(null), anchor = useRef<Anchor>(null), aim = useRef<string | null>(null)
  const touch = useRef(false), last = useRef(0), idle = useRef(0), sync = useRef(0), aimed = useRef(0)

  // the heading or verse at the top of the page, and how far from the top it is
  const mark = useCallback((): Anchor => {
    const s = sc.current, b = body.current
    if (!s || !b) return null
    const top = s.getBoundingClientRect().top + TOP
    for (const ch of b.children) {
      if (ch.getBoundingClientRect().bottom <= top) continue
      const L = ch.querySelectorAll<HTMLElement>('[data-at]'); let lo = 0, hi = L.length - 1
      while (lo < hi) { const m = (lo + hi) >> 1; if (L[m].getBoundingClientRect().bottom > top) hi = m; else lo = m + 1 }
      if (L[lo]) return { id: L[lo].id, y: L[lo].getBoundingClientRect().top - top }
    }
    return null
  }, [])
  const hold = useCallback(() => {
    const s = sc.current
    if (!s) return
    const top = s.getBoundingClientRect().top + TOP
    if (aim.current) { const e = document.getElementById(aim.current) ?? document.getElementById(aim.current.replace(/^v(\d+)-.*/, 'c$1')); if (e) { s.scrollTop += e.getBoundingClientRect().top - top - 14; anchor.current = mark(); return } }
    const a = anchor.current, e = a && document.getElementById(a.id)
    if (a && e) { const d = e.getBoundingClientRect().top - top - a.y; if (Math.abs(d) > .5) s.scrollTop += d }
  }, [mark])

  // which chapter is being read: the last one that starts above a line a quarter down the page
  const where = useCallback(() => {
    const s = sc.current, b = body.current
    if (!s || !b) return
    const r = s.getBoundingClientRect(), line = r.top + TOP + Math.min(r.height * .25, 160); let k = -1
    for (const ch of b.children) if (k < 0 || ch.getBoundingClientRect().top <= line) k = +(ch as HTMLElement).dataset.ch!
    if (k >= 0) setCur(k)
    return k
  }, [])
  const fill = useCallback((still: boolean) => {
    const s = sc.current
    if (!s) return
    const v = get('prefs').ver, ready = (i: number, or = false) => { const f = CHAPTERS[i] && textFile(v, CHAPTERS[i].b); return !!f && (!!peek(f) || (or && isBad(f))) } // after a chapter that couldn't be loaded, none is added
    const down = s.scrollHeight - s.scrollTop - s.clientHeight, up = s.scrollTop
    setWin(w => {
      const [a, z] = w; let A = a, Z = z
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
  useEffect(() => { for (const i of [win[0] - 1, win[1] + 1]) if (CHAPTERS[i]) void want(textFile(prefs.ver, CHAPTERS[i].b)).then(() => fill(!touch.current && performance.now() - last.current > 160)) }, [win, prefs.ver, fill])

  const open = useCallback((p: Place, fl: boolean) => {
    const i = chapterAt(p.b, p.c)
    aim.current = p.v > 1 || fl ? `v${i}-${p.v}` : `c${i}`
    clearTimeout(aimed.current); aimed.current = window.setTimeout(() => { aim.current = null; anchor.current = mark() }, 3500) // by then the text and fonts are in
    setCur(i); setWin([i, Math.min(i + 1, CHAPTERS.length - 1)]); setSel(null); setBars(true)
    setFlash(fl ? `${i}-${p.v}` : '')
  }, [mark])
  useLayoutEffect(() => { open(jump?.p ?? start, !!jump?.flash) }, [jump, open, start])

  useEffect(() => {
    const s = sc.current
    if (!s) return
    let prev = s.scrollTop, raf = 0
    const free = () => { aim.current = null }
    const rest = () => { clearTimeout(idle.current); idle.current = window.setTimeout(() => {
      if (touch.current) return
      anchor.current = mark(); fill(true)
      const k = where(), a = anchor.current, m = a && /^v(\d+)-(\d+)$/.exec(a.id)
      if (k !== undefined && k >= 0) { const v = m && +m[1] === k ? +m[2] + (a!.y < -24 ? 1 : 0) : 1; put('place', { ...CHAPTERS[k], v }) }
    }, 160) }
    const on = () => {
      last.current = performance.now()
      if (!aim.current) anchor.current = mark()
      const y = s.scrollTop, d = y - prev
      if (!aim.current && Math.abs(d) > 6 && y > 0) { setBars(d < 0 || y < 40); prev = y } else if (aim.current) prev = y
      if (!raf) raf = requestAnimationFrame(() => { raf = 0; where(); fill(false) })
      rest()
    }
    const down = () => { touch.current = true; free() }, up = () => { touch.current = false; rest() }
    s.addEventListener('scroll', on, { passive: true }); s.addEventListener('wheel', free, { passive: true }); s.addEventListener('pointerdown', free); s.addEventListener('keydown', free); s.addEventListener('focusin', free)
    s.addEventListener('touchstart', down, { passive: true }); s.addEventListener('touchend', up); s.addEventListener('touchcancel', up)
    sync.current = window.setTimeout(rest, 400)
    return () => { clearTimeout(sync.current); clearTimeout(idle.current); cancelAnimationFrame(raf); s.removeEventListener('scroll', on); s.removeEventListener('wheel', free); s.removeEventListener('pointerdown', free); s.removeEventListener('keydown', free); s.removeEventListener('focusin', free); clearTimeout(aimed.current); s.removeEventListener('touchstart', down); s.removeEventListener('touchend', up); s.removeEventListener('touchcancel', up) }
  }, [fill, mark, where])

  const act = (e: React.MouseEvent | React.KeyboardEvent) => {
    const t = (e.target as HTMLElement).closest<HTMLElement>('[data-go]')
    if (!t) return setSel(null)
    const [i, v] = t.dataset.go!.split('-').map(Number)
    if (t.dataset.x) return setSheet({ at: i, v })
    setSel(s => { // another verse of the same chapter is added to the choice
      if (!s || s[0] !== i) return [i, v]
      const r = s.includes(v, 1) ? s.filter((x, k) => !k || x !== v) : [i, ...[...s.slice(1), v].sort((a, b) => a - b)]
      return r.length > 1 ? r : null
    })
  }
  const { b, c } = CHAPTERS[cur], list = Array.from({ length: win[1] - win[0] + 1 }, (_, k) => win[0] + k)
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div data-bars={bars ? 'on' : 'off'} className={`absolute inset-x-0 top-0 z-6 flex items-center gap-1 bg-bg px-1.5 pt-[calc(6px+env(safe-area-inset-top))] pb-1.5 transition-transform duration-240 ease-out ${bars ? '' : '-translate-y-full'}`}>
        <button type="button" aria-label={`${bookName(b, prefs.ver)} ${c}, go to a chapter`} onClick={() => setSheet('passage')} className="flex min-h-11 min-w-0 flex-1 items-center justify-center gap-1 rounded-full bg-chip px-3 font-serif text-[1rem] lg:mx-auto lg:max-w-140 font-semibold"><span className="truncate">{bookName(b, prefs.ver)}</span>{' '}<span>{c}</span></button>
        <button type="button" aria-label={`${prefs.ver}, change Bible version`} onClick={() => setSheet('version')} className="mx-0.5 h-11 flex-none rounded-full border border-line bg-surface px-3 text-[.8125rem] font-bold">{prefs.ver}</button>
        <button type="button" className="icb" aria-label="Study this chapter" onClick={() => openPeek({ kind: 'study', b, c })}><Icon n="study" /></button>
        <Listen at={cur} top={() => { const a = mark(), m = a && a.y < -24 && /^(v\d+-)(\d+)$/.exec(a.id); return m ? m[1] + (+m[2] + 1) : a?.id }} />
        <button type="button" className="icb" aria-label="Reading options" onClick={() => setSheet('options')}><Icon n="options" /></button>
      </div>
      <div ref={sc} className="absolute inset-0 touch-pan-y overflow-x-hidden overflow-y-auto [overflow-anchor:none]" data-reader tabIndex={-1} onClick={act} onKeyDown={e => { if ((e.key === 'Enter' || e.key === ' ') && (e.target as HTMLElement).dataset.go) { e.preventDefault(); act(e) } }}>
        <div ref={body} className="mx-auto max-w-170 px-5.5 pt-[calc(77px+env(safe-area-inset-top))] pb-35">
          {list.map(i => <Chapter key={i} i={i} sel={sel && sel[0] === i ? sel : null} flash={flash.startsWith(i + '-') ? +flash.split('-')[1] : 0} />)}
        </div>
      </div>
      {sel && <VerseBar sel={sel} note={note} onClose={() => setSel(null)} />}
      {sheet === 'passage' && <PassageSheet at={{ b, c }} go={go} onClose={() => setSheet(null)} />}
      {sheet === 'version' && <VersionSheet onClose={() => setSheet(null)} />}
      {sheet === 'options' && <OptionsSheet onClose={() => setSheet(null)} />}
      {sheet && typeof sheet === 'object' && <LinksSheet at={sheet.at} v={sheet.v} go={go} onClose={() => setSheet(null)} />}
    </div>
  )
}
