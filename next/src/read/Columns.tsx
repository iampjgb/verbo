import { memo, Suspense, useCallback, useMemo, useRef } from 'react'
import app from '../gen/app.json'
import { BOOKS, CHAPTERS, LANG, RED, bookName, gap, label, refKey, textFile } from '../lib/bible'
import { isBad, retry } from '../lib/data'
import { Pin } from '../margin/Pin'
import { usePins } from '../margin/pins'
import { useStore } from '../lib/store'
import { COLUMN_FONTS, columnText } from './ColumnOptions'
import './columns.css'
import { AlsoLine, Names, type Extras, type Head } from './extras'
import { Marked } from './mark'
import { usePager, type Mark, type Shown } from './pager'
import type { PaneProps } from './pane'
import { useView } from './view'

// Two columns, like a printed Bible: one chapter set in CSS columns, a whole number of lines high, moved a page at a time with transform.
// As in the live app it has the headings, the "Also in" lines and the names, but no pictures, no letters, no "Parallels:" line and no row about the book.
const POETRY = [17, 18, 19, 21, 24] // Job, Psalms, Proverbs, Song of Solomon, Lamentations: every verse begins a line
const HEAD = 100, GAP = 20 // above and below the text together, and between the columns


export default function Columns(p: PaneProps) {
  const { ver, sp, nums, red, names, pen } = useStore('prefs'), here = useStore('place'), pins = usePins(here.b, here.c, pen), { fs, font, L } = columnText(useView(), sp), hl = useStore('hl'), range = useRef<HTMLSpanElement>(null)
  const { at, A, heads, extras, body, pane, sel, mark, said, lift } = usePager({
    p, gap: GAP, art: false, look: `${fs} ${font} ${[...pins].join(' ')}`, // the pencils move the words too
    high: useCallback((room: number) => Math.max(2, Math.floor((room - HEAD) / L)) * L, [L]),
    shown: useCallback((x: Shown | null) => { range.current!.textContent = !x?.from ? '' : x.from === x.to ? String(x.from) : `${x.from} to ${x.to}` }, []),
  })
  const { b, c } = CHAPTERS[at], file = textFile(ver, b), name = `${bookName(b, ver)} ${c}`, reds = useMemo(() => red ? RED[`${BOOKS[b][0]} ${c}`] ?? [] : [], [red, b, c])
  const calm = A?.map((_, k) => k + 1).filter(n => reds.includes(n) || hl[refKey(b, c, n)] || said === n || sel?.includes(n, 1)).join(' ') // these verses have a colour of their own, and their names take it over
  return (
    <div {...pane}
      className={`absolute inset-x-0 top-[env(safe-area-inset-top)] bottom-0 lg:bottom-[64px] touch-pinch-zoom overflow-hidden outline-none before:absolute before:bottom-[14px] before:left-1/2 before:w-px before:bg-[color-mix(in_srgb,var(--ink)_18%,transparent)] ${lift ? 'before:top-0' : 'before:top-[92px]'}`}>
      <h2 className="sr-only">{name}</h2>
      <div aria-hidden="true" className={`absolute inset-x-[16px] top-[66px] flex justify-between gap-[12px] text-[max(11px,.75rem)] leading-[16px] font-semibold text-muted ${lift ? 'invisible' : ''}`}><span>{name}</span><span ref={range} data-range /></div>
      <div ref={body} lang={LANG[ver] ?? 'en'} data-columns style={{ fontFamily: COLUMN_FONTS[font], fontSize: fs, lineHeight: `${L}px`, translate: lift ? `0px ${-lift}px` : undefined }}
        className="absolute inset-x-[16px] top-[90px] columns-2 gap-[20px] hyphens-auto wrap-break-word transition-[translate] duration-240 ease-[ease] [column-fill:auto] [orphans:1] [widows:1]">
        {A ? <Page i={at} A={A} L={L} heads={heads.at} extras={extras.v} reds={reds} sel={sel} mark={mark} said={said} /> : isBad(file)
          ? <div className="font-sans text-[.875rem] leading-normal hyphens-manual"><p className="mb-[12px]">This chapter couldn’t be loaded. Check your internet, then try again.</p><button type="button" className="btn mb-[8px] w-full bg-primary px-[8px]! text-on-primary" onClick={() => retry(file)}>Try again</button></div>
          : <p role="status" className="font-sans text-[.875rem] leading-normal text-muted">Loading…</p>}
      </div>
      {A && names && <Suspense><Names box={body} i={at} ver={ver} all sig={`${A.length} ${nums} ${calm}`} /></Suspense>}
    </div>
  )
}

const Page = memo(function Page({ i, A, L, heads, extras, reds, sel, mark, said }: { i: number; A: string[]; L: number; heads: Record<number, Head>; extras: Extras['v']; reds: number[]; sel: number[] | null; mark: Mark | null; said: number }) {
  const { b, c } = CHAPTERS[i], { ver, nums, theme, pen } = useStore('prefs'), hl = useStore('hl'), { bm } = useStore('marks'), po = POETRY.includes(b), pins = usePins(b, c, pen)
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
        {bm[refKey(b, c, n)] && <Marked size={12} className="ml-[2px]" />}
        {pins.has(n) && <Pin b={b} c={c} v={n} small />}
      </div>,
    ]
  })
})
