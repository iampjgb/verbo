import { Fragment, memo, Suspense, useEffect, useMemo, useRef, useState } from 'react'
import app from '../gen/app.json'
import { useAudio } from '../audio/start'
import { BOOKS, CHAPTERS, LANG, RED, bookName, gap, label, letters, refKey, textFile, xrefFile, type Text, type Xref } from '../lib/bible'
import { isBad, retry, useData } from '../lib/data'
import { get, put, useStore } from '../lib/store'
import { defOf, iso, planKey, planToday } from '../lib/today'
import { menu } from '../lib/nav'
import { goTo } from '../menu/go'
import { toast } from '../ui/toast'
import { About, Also, Names, Parallels, Pic, Picture, textIsIn, useQuiet, useExtras, useHeads, type Extra } from './extras'
import { Pin } from '../margin/Pin'
import { usePins } from '../margin/pins'
import { Safe } from './safe'
import { Marked } from './mark'
import { SPACE } from './view'

// the live app's fonts, under its names
export const FONTS: Record<string, string> = { Literata: 'Literata,Georgia,serif', Lora: 'Lora,Georgia,serif', 'Source Serif': "'Source Serif 4',Georgia,serif", Garamond: "'EB Garamond',Georgia,serif", Merriweather: 'Merriweather,Georgia,serif', Gentium: "'Gentium Book Plus',Georgia,serif", Atkinson: "'Atkinson Hyperlegible',Inter,sans-serif", Dyslexic: "OpenDyslexic,'Atkinson Hyperlegible',sans-serif", Classic: "'STIX Two Text','Times New Roman',serif", Narrow: "'Verbo Narrow',Georgia,serif" }

// One chapter of the single reader. flash: a verse that was opened, marked until the next tap. glow: the verse where reading goes on. open: the chapter being read. names: false where the live app has no name links (Split).
// The sizes are in px: the Bible text has a size of its own and doesn't follow the size of the app's text
export const Chapter = memo(function Chapter({ i, sel, flash, glow = 0, open = false, names = true }: { names?: boolean; i: number; sel: number[] | null; flash: number; glow?: number; open?: boolean }) {
  const { b, c } = CHAPTERS[i], p = useStore('prefs'), hl = useStore('hl'), { bm } = useStore('marks'), file = textFile(p.ver, b), box = useRef<HTMLElement>(null), [pic, setPic] = useState<Extra['pic'] | null>(null)
  const A = useData<Text>(file)?.[c], X = useData<Xref>(p.letters ? xrefFile(b) : null), H = useHeads(i, p.ver), E = useExtras(i, p.ver, H.at)
  const says = useAudio(s => s.on && s.playing && s.b === b && s.c === c ? s.v : 0)
  const let_ = useMemo(() => letters(X, c, A?.length ?? 0), [X, A, c]), red = p.red ? RED[`${BOOKS[b][0]} ${c}`] ?? [] : []
  const pal = app.hl[p.theme === 'dark' ? 'dark' : 'light'] as Record<string, string>
  useEffect(() => { if (A) textIsIn() }, [A])
  const quiet = useQuiet(), pins = usePins(b, c, p.pen) // where the reader wrote in the Margin Bible
  let calm = '' // which verses have a colour of their own: their letters and names take it over
  const rows = A?.map((t, k) => {
    const n = k + 1, on = !!sel?.includes(n, 1), h = hl[refKey(b, c, n)], num = label(p.ver, A, k), isRed = red.includes(n), mark = flash === n && !on
    const back = h ? pal[h] : says === n ? 'var(--tint)' : on ? 'color-mix(in srgb,var(--primary) 16%,transparent)' : undefined, quiet = !!back || isRed, x = E.v[n], hd = H.at[n]
    if (quiet) calm += n + ' '
    // a heading, its picture and the first words under it stay on one page (.keep, pages.css). The hair of padding keeps the picture where it stands without the box
    const above = <>
        {x?.pic && <Pic x={x.pic} small={!x.pic.wide} open={setPic} />}
        {hd?.h && <h3 className={`mt-[18px] mb-[6px] font-sans text-[15px] font-bold ${x?.pic && !x.pic.wide ? 'pt-[13px] pb-[9px]' : ''}`}>{hd.h}{H.tag && <span className="ml-[8px] rounded-[6px] bg-chip px-[6px] py-[3px] align-[2px] text-[11px] leading-none font-semibold text-muted">{H.tag}</span>}</h3>}
        {hd?.s && <p className="mt-[4px] mb-[8px] text-muted italic">{hd.s}</p>}
        {x?.par && <Also x={x.par} />}
    </>
    return (
      <Fragment key={n}>
        {n > 1 && (hd || x) ? <div className="keep pt-[.016px]">{above}</div> : above}
        <div id={`v${i}-${n}`} data-at data-v={n} data-quiet={quiet ? '' : undefined} className={`verse ${mark ? h ? 'flash own' : 'flash' : glow === n && !on ? 'glow' : ''}`} style={{ background: back, color: isRed ? h ? 'var(--redhl)' : 'var(--red)' : undefined }}>
          <span role="button" tabIndex={0} aria-pressed={on} data-go={`${i}-${n}`} className="t">{p.nums && <span className="n">{num}</span>}{t || <span className="font-sans text-[.8em] text-muted">{gap(p.ver, A, k)}</span>}</span>
          {t && let_[n] && <span role="button" tabIndex={0} data-go={`${i}-${n}`} data-x="1" aria-label={`Cross-references ${let_[n]} for ${bookName(b, p.ver)} ${c}:${n}`} className="x" style={quiet ? { color: 'inherit' } : undefined}><span aria-hidden="true">{'\u2060'}{let_[n]}</span></span>}
          {bm[refKey(b, c, n)] && <Marked size={14} className="ml-[4px]" />}
          {pins.has(n) && <Pin b={b} c={c} v={n} />}
        </div>
      </Fragment>
    )
  })
  return (
    <section ref={box} data-ch={i} lang={LANG[p.ver] ?? 'en'} className="pb-[60px] last:pb-0" style={{ fontFamily: FONTS[p.font] ?? FONTS.Literata, fontSize: p.fs, lineHeight: SPACE[p.sp] ?? 1.75 }}>
      <h2 id={`c${i}`} data-at className="mb-[6px] font-serif text-[30px] leading-[1.2] font-semibold">{`${bookName(b, p.ver)} ${c}`}</h2>
      {c === 1 && <About b={b} />}
      {E.line && <Parallels x={E.line} />}
      {rows ?? (isBad(file)
        ? navigator.onLine === false
          // the live app's words when the chapter isn't saved and there is no internet (noText): save it all, or go to the chapter that is always there
          ? <div className="card my-6 flex flex-col gap-[12px] p-4 font-sans text-[.9375rem]"><p className="m-0">This chapter isn’t saved on this phone yet.</p><p className="m-0 text-muted">Open it once while you are online, or save the whole Bible on this phone.</p><div className="flex flex-wrap gap-[8px]"><button type="button" className="btn bg-primary text-on-primary" onClick={() => menu('offline')}>Save the whole Bible</button><button type="button" className="btn border border-control bg-surface" onClick={() => goTo({ b: 42, c: 3, v: 1 })}>Go to John 3</button></div></div>
          : <div className="card my-6 p-4 font-sans text-[.9375rem]"><p>This chapter couldn’t be loaded. Check your internet, then try again.</p><button type="button" className="btn mt-3 bg-primary text-on-primary" onClick={() => retry(file)}>Try again</button></div>
        : <p role="status" className="min-h-[70vh] pt-4 font-sans text-[.9375rem] text-muted">Loading…</p>)}
      {rows && <PlanMarks b={b} c={c} />}
      {A && names && p.names && quiet && <Safe quiet><Suspense><Names box={box} i={i} ver={p.ver} all={open} sig={`${A.length} ${p.nums} ${calm}`} /></Suspense></Safe>}
      {pic && <Safe quiet><Suspense><Picture id={pic.id} name={pic.name} about={pic.ref} onClose={() => setPic(null)} /></Suspense></Safe>}
    </section>
  )
})

// at the end of a chapter that a reading plan has: mark it as read, or take the mark away (planMarks in the live app)
function PlanMarks({ b, c }: { b: number; c: number }) {
  const { list } = useStore('plans'), k = planKey(b, c), L = list.flatMap(pl => { const def = defOf(pl), d = def?.days.findIndex(dl => dl.some(([x, y]) => x === b && y === c)) ?? -1; return def && d >= 0 ? [{ pl, def, d, on: !!pl.read[k] }] : [] })
  if (!L.length) return null
  const flip = (id: string, on: boolean) => {
    const l = get('plans').list.map(p => { if (p.id !== id) return p; const read = { ...p.read }; if (on) read[k] = iso(); else delete read[k]; return { ...p, read } }); put('plans', { list: l })
    if (on) { const t = planToday(l.find(p => p.id === id)); toast(t?.done ? 'Today’s reading is done' : 'Marked as read') }
  }
  return (
    <div className="mt-[26px] flex flex-col gap-[8px] font-sans">{L.map(({ pl, def, d, on }) => (
      <button key={pl.id} type="button" role="switch" aria-checked={on} onClick={() => flip(pl.id, !on)} className={`flex min-h-[56px] w-full items-center gap-[12px] rounded-[14px] px-[14px] py-[10px] text-left ${on ? 'bg-ok-tint text-ok' : 'bg-chip text-ink'}`}>
        <span className="flex h-[26px] w-[26px] flex-none items-center justify-center rounded-[13px] border-2 border-current">{on && <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 5 5 9-10" /></svg>}</span>
        <span className="flex flex-1 flex-col leading-[normal]"><span className="text-[.9375rem] font-semibold">{on ? 'Read ✓' : `Mark ${BOOKS[b][0]} ${c} as read`}</span><span className="text-[max(11px,.78125rem)] opacity-80">{def.name} · day {d + 1}</span></span>
      </button>))}
    </div>
  )
}
