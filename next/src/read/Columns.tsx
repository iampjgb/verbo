import { memo, Suspense, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { useAudio } from '../audio/start'
import app from '../gen/app.json'
import { BOOKS, CHAPTERS, LANG, RED, bookName, chapterAt, gap, label, refKey, textFile, type Text } from '../lib/bible'
import { isBad, retry, useData, want } from '../lib/data'
import { get, put, useStore } from '../lib/store'
import { COLUMN_FONTS, columnText } from './ColumnOptions'
import './columns.css'
import { newJump } from './endless'
import { AlsoLine, Names, textIsIn, useExtras, useHeads, type Extras, type Head } from './extras'
import { keys, tap, type PaneProps } from './pane'
import { useTurn, type Dir } from './turn'
import { useView } from './view'

// Two columns, like a printed Bible: one chapter set in CSS columns, a whole number of lines high, moved a page at a time with transform.
// As in the live app it has the headings, the "Also in" lines and the names, but no pictures, no letters, no "Parallels:" line and no row about the book.
const POETRY = [17, 18, 19, 21, 24] // Job, Psalms, Proverbs, Song of Solomon, Lamentations: every verse begins a line
const HEAD = 100, GAP = 20 // above and below the text together, and between the columns

type Aim = { i: number; v: number | 'end' } // where a chapter opens
type Mark = { i: number; v: number; lit: boolean } // a verse that was opened, marked until the next tap; or where reading goes on, lit for a moment
type Held = { i: number; v: number; p: number; sig: string } // the place being read: it survives another size, font, width or Bible

export default function Columns(p: PaneProps) {
  const { ver, sp, nums, red, names } = useStore('prefs'), { fs, font, L } = columnText(useView(), sp), { jump, sel, setSel, setBars, cur, top } = p
  const [at, setAt] = useState(() => { const q = get('place'); return chapterAt(q.b, q.c) }), [mark, setMark] = useState<Mark | null>(null), [lift, setLift] = useState(0)
  const { b, c } = CHAPTERS[at], file = textFile(ver, b), A = useData<Text>(file)?.[c], name = `${bookName(b, ver)} ${c}`
  const H = useHeads(at, ver), E = useExtras(at, ver, H.at, false), extra = Object.keys(E.v).length, hl = useStore('hl')
  const said = useAudio(s => s.playing && s.b === b && s.c === c ? s.v : 0), voice = useAudio(s => s.playing ? chapterAt(s.b, s.c) : -1)
  const sc = useRef<HTMLDivElement>(null), body = useRef<HTMLDivElement>(null), range = useRef<HTMLSpanElement>(null)
  const page = useRef(0), aim = useRef<Aim | null>({ i: at, v: get('place').v }), held = useRef<Held | null>(null), drawn = useRef<(() => void) | null>(null), heard = useRef({ i: -1, v: 0 })

  // pages are measured, never counted: the browser decides where a column ends
  const measure = useCallback(() => {
    const B = body.current!, left = B.getBoundingClientRect().left, w = B.clientWidth + GAP
    return { w, n: Math.max(1, Math.ceil((B.scrollWidth + GAP - 2) / w)), of: (r: DOMRect) => Math.max(0, Math.floor((r.left - left + 3) / w)) }
  }, [])
  const verses = () => [...body.current!.querySelectorAll<HTMLElement>('[data-v]')]
  const pageOf = useCallback((v: number) => { const r = body.current!.querySelector(`[data-v="${v}"]`)?.getClientRects()[0]; return r ? measure().of(r) : -1 }, [measure])

  // shows a page at once, writes its verses in the running head and saves the place: the first verse that begins on it
  const show = useCallback((to: number, sig?: string) => {
    const B = body.current!, m = measure(), q = page.current = Math.max(0, Math.min(m.n - 1, to)); let a = 0, z = 0, first = 0
    for (const e of verses()) {
      const r = e.getClientRects(); if (!r.length) continue
      const x = m.of(r[0]), y = m.of(r[r.length - 1]), v = +e.dataset.v!
      if (x > q) break
      if (y < q) continue
      a ||= v; z = v; if (x === q) first ||= v
    }
    B.style.transform = q ? `translateX(${-q * m.w}px)` : ''
    range.current!.textContent = !a ? '' : a === z ? String(a) : `${a} to ${z}`
    const v = first || a || 1; held.current = { i: at, v, p: q, sig: sig ?? held.current?.sig ?? '' }; put('place', { ...CHAPTERS[at], v })
  }, [at, measure])

  // after every redraw: whole lines on a page, and the page that holds the place
  const sync = useCallback(() => {
    const s = sc.current, B = body.current
    if (!s?.clientWidth || !B) return
    const high = Math.max(2, Math.floor((s.clientHeight - HEAD) / L)) * L; B.style.height = high + 'px'
    if (!A) { B.style.transform = ''; page.current = 0; range.current!.textContent = ''; held.current = null; return }
    const sig = [at, ver, high, B.clientWidth, B.scrollWidth, fs, font, extra].join(), was = held.current?.i === at ? held.current : null, to = aim.current?.i === at ? aim.current.v : 0
    if (to) aim.current = null // an aim at another chapter waits until that one is drawn
    if (to || !was) { const v = to || 1, q = v === 'end' ? 1e6 : pageOf(v); show(q < 0 ? 0 : q, sig); if (v !== 'end' && q >= 0) held.current!.v = v }
    else if (was.sig !== sig) { const { v } = was, q = pageOf(v); show(q < 0 ? 0 : q, sig); if (q >= 0) held.current!.v = v }
    const f = drawn.current; drawn.current = null; if (f) requestAnimationFrame(f)
  }, [A, L, at, ver, fs, font, extra, pageOf, show])

  // a verse near the bottom would sit behind its own menu: the page moves up just enough, and back down after
  const raise = useCallback(() => {
    const S = sc.current, bar = sel && sel[0] === at ? S?.parentElement?.querySelector<HTMLElement>(':scope > [role="toolbar"]') : null; let up = 0
    if (S && bar) {
      const B = body.current!, box = S.getBoundingClientRect(), now = B.getBoundingClientRect().top - box.top - 90 // how far it is moved already, also half way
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
    return () => { clearTimeout(t); o.disconnect(); document.fonts?.removeEventListener('loadingdone', font) }
  }, [sync, raise])
  useEffect(() => { for (const i of [at - 1, at + 1]) if (CHAPTERS[i]) void want(textFile(ver, CHAPTERS[i].b)) }, [at, ver])
  useEffect(() => { top.current = () => held.current ? { id: `v${held.current.i}-${held.current.v}`, y: 0 } : null; return () => { top.current = null } }, [top])

  const open = useCallback((i: number, v: Aim['v']) => { aim.current = { i, v }; put('place', { ...CHAPTERS[i], v: 1 }); setAt(i); setSel(null) }, [setSel])
  const turn = useTurn({
    sc, updown: true,
    copy: s => s.cloneNode(true) as HTMLElement,
    step: dir => { const was = page.current, q = was + dir; return !A || q < 0 || q >= measure().n ? null : { go: () => show(q), undo: () => show(was) } },
    beyond: (dir, ready) => {
      const i = at + dir; if (!CHAPTERS[i]) return false
      drawn.current = ready; flushSync(() => open(i, dir < 0 ? 'end' : 1)); return true
    },
    still: () => !sel && !document.querySelector('dialog[open]'),
  })
  const go = useRef<(d: Dir) => void>(turn); go.current = d => { if (!sel && !document.querySelector('dialog[open]')) turn(d) }

  // the arrow keys and the wheel
  useEffect(() => {
    const s = sc.current!, key = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || sel || (e.target as HTMLElement).closest?.('input,textarea,select,[contenteditable="true"],dialog')) return
      const d = ({ ArrowRight: 1, ArrowDown: 1, PageDown: 1, ArrowLeft: -1, ArrowUp: -1, PageUp: -1 } as Record<string, Dir>)[e.key]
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

  const act = tap(p), reds = useMemo(() => red ? RED[`${BOOKS[b][0]} ${c}`] ?? [] : [], [red, b, c])
  const calm = A?.map((_, k) => k + 1).filter(n => reds.includes(n) || hl[refKey(b, c, n)] || said === n || (sel?.[0] === at && sel.includes(n, 1))).join(' ') // these verses have a colour of their own, and their names take it over
  // the focus may land on a verse of another page: that page is shown, and the box itself never scrolls
  const focus = (e: React.FocusEvent) => { const v = (e.target as HTMLElement).closest<HTMLElement>('[data-v]')?.dataset.v; if (sc.current) sc.current.scrollLeft = sc.current.scrollTop = 0; if (v && e.target.matches(':focus-visible')) { const q = pageOf(+v), r = body.current!.querySelector(`[data-v="${v}"]`)!.getClientRects(); if (q >= 0 && measure().of(r[r.length - 1]) !== page.current && q !== page.current) show(q) } }
  return (
    <div ref={sc} data-reader tabIndex={-1} onClickCapture={() => setMark(null)} onClick={act} onKeyDown={keys(act)} onFocus={focus} onScroll={e => { e.currentTarget.scrollLeft = e.currentTarget.scrollTop = 0 }}
      className={`absolute inset-x-0 top-[env(safe-area-inset-top)] bottom-0 lg:bottom-[64px] touch-pinch-zoom overflow-hidden outline-none before:absolute before:bottom-[14px] before:left-1/2 before:w-px before:bg-[color-mix(in_srgb,var(--ink)_18%,transparent)] ${lift ? 'before:top-0' : 'before:top-[92px]'}`}>
      <h2 className="sr-only">{name}</h2>
      <div aria-hidden="true" className={`absolute inset-x-[16px] top-[66px] flex justify-between gap-[12px] text-[max(11px,.75rem)] leading-[16px] font-semibold text-muted ${lift ? 'invisible' : ''}`}><span>{name}</span><span ref={range} data-range /></div>
      <div ref={body} lang={LANG[ver] ?? 'en'} data-columns style={{ fontFamily: COLUMN_FONTS[font], fontSize: fs, lineHeight: `${L}px`, translate: lift ? `0px ${-lift}px` : undefined }}
        className="absolute inset-x-[16px] top-[90px] columns-2 gap-[20px] hyphens-auto wrap-break-word transition-[translate] duration-240 ease-[ease] [column-fill:auto] [orphans:1] [widows:1]">
        {A ? <Page i={at} A={A} L={L} heads={H.at} extras={E.v} reds={reds} sel={sel && sel[0] === at ? sel : null} mark={mark?.i === at ? mark : null} said={said} /> : isBad(file)
          ? <div className="font-sans text-[.875rem] leading-normal hyphens-manual"><p className="mb-[12px]">This chapter couldn’t be loaded. Check your internet, then try again.</p><button type="button" className="btn mb-[8px] w-full bg-primary px-[8px]! text-on-primary" onClick={() => retry(file)}>Try again</button></div>
          : <p role="status" className="font-sans text-[.875rem] leading-normal text-muted">Loading…</p>}
      </div>
      {A && names && <Suspense><Names box={body} i={at} ver={ver} all sig={`${A.length} ${nums} ${calm}`} /></Suspense>}
    </div>
  )
}

const Page = memo(function Page({ i, A, L, heads, extras, reds, sel, mark, said }: { i: number; A: string[]; L: number; heads: Record<number, Head>; extras: Extras['v']; reds: number[]; sel: number[] | null; mark: Mark | null; said: number }) {
  const { b, c } = CHAPTERS[i], { ver, nums, theme } = useStore('prefs'), hl = useStore('hl'), po = POETRY.includes(b)
  const pal = app.hl[theme === 'dark' ? 'dark' : 'light'] as Record<string, string>
  return A.map((t, k) => {
    const n = k + 1, on = !!sel?.includes(n, 1), h = hl[refKey(b, c, n)], { h: title, s: under } = heads[n] ?? {}, par = extras[n]?.par, quiet = !!h || said === n || on || reds.includes(n), opened = mark?.v === n && !on
    // the text has a <span> of its own: without it Chrome counts the space after a verse into the width of a full line, and breaks one word sooner than v3
    return [
      title && <h3 key={`h${n}`} className="break-inside-avoid break-after-avoid font-sans text-[.84em] font-bold hyphens-manual" style={{ marginTop: n > 1 ? L : 0 }}>{title}</h3>,
      under && <p key={`s${n}`} className="break-after-avoid text-[.92em] text-muted italic">{under}</p>,
      par && <AlsoLine key={`a${n}`} x={par} />,
      n === 1 && <span key="c" aria-hidden="true" className="float-left -ml-px pr-[6px] font-semibold" style={{ fontSize: L * 2.1, lineHeight: `${L * 2}px`, height: L * 2 }}>{c}</span>,
      <div key={n} id={`v${i}-${n}`} data-v={n} data-quiet={quiet ? '' : undefined} data-go={`${i}-${n}`} className={`rounded-[4px] box-decoration-clone ${po ? `block ${n > 1 ? 'pl-[.9em] -indent-[.9em]' : ''}` : "inline after:content-['_']"} ${opened ? mark.lit ? 'tc-flash' : 'tc-open' : ''}`}
        style={{ background: h ? pal[h] : said === n ? 'var(--tint)' : on ? 'color-mix(in srgb,var(--primary) 16%,transparent)' : opened && !mark.lit ? 'var(--vmk)' : undefined, color: reds.includes(n) ? h ? 'var(--redhl)' : 'var(--red)' : undefined }}>
        <span role="button" tabIndex={0} aria-pressed={on} data-go={`${i}-${n}`} className="t cursor-pointer focus-visible:rounded-[3px] focus-visible:outline-2 focus-visible:outline-ref">
          {nums && n > 1 && <span className="mr-[.18em] align-[.45em] font-sans text-[.6em] leading-[0] font-semibold text-muted">{label(ver, A, k)}</span>}<span data-words className={t ? '' : 'font-sans text-[.8em] text-muted'}>{t || gap(ver, A, k)}</span>
        </span>
      </div>,
    ]
  })
})
