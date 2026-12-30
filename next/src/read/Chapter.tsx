import { Fragment, memo, useMemo } from 'react'
import app from '../gen/app.json'
import { BOOKS, CHAPTERS, LANG, RED, bookName, gap, headFile, label, letters, refKey, textFile, xrefFile, type Heads, type Text, type Xref } from '../lib/bible'
import { isBad, retry, useData } from '../lib/data'
import { useStore } from '../lib/store'

// the live app's fonts, under its names
export const FONTS: Record<string, string> = { Literata: 'Literata,Georgia,serif', Lora: 'Lora,Georgia,serif', 'Source Serif': "'Source Serif 4',Georgia,serif", Garamond: "'EB Garamond',Georgia,serif", Merriweather: 'Merriweather,Georgia,serif', Gentium: "'Gentium Book Plus',Georgia,serif", Atkinson: "'Atkinson Hyperlegible',Inter,sans-serif", Dyslexic: "OpenDyslexic,'Atkinson Hyperlegible',sans-serif", Classic: "'STIX Two Text','Times New Roman',serif", Narrow: "'Verbo Narrow',Georgia,serif" }
const SPACE = { compact: 1.55, comfortable: 1.75, airy: 1.95 }

export const Chapter = memo(function Chapter({ i, sel, flash }: { i: number; sel: number[] | null; flash: number }) {
  const { b, c } = CHAPTERS[i], p = useStore('prefs'), hl = useStore('hl'), file = textFile(p.ver, b), hf = headFile(p.ver)
  const A = useData<Text>(file)?.[c], H = useData<Heads>(hf), X = useData<Xref>(p.letters ? xrefFile(b) : null)
  const heads = useMemo(() => { const m: Record<number, [string, boolean][]> = {}; for (const h of (hf && H?.[BOOKS[b][0]]?.[c]) || []) (m[h[0]] ??= []).push([h[1], !!h[2]]); return m }, [H, hf, b, c])
  const let_ = useMemo(() => letters(X, c, A?.length ?? 0), [X, A, c]), red = p.red ? RED[`${BOOKS[b][0]} ${c}`] ?? [] : []
  const pal = app.hl[p.theme === 'dark' ? 'dark' : 'light'] as Record<string, string>
  return (
    <section data-ch={i} lang={LANG[p.ver] ?? 'en'} className="pb-14" style={{ fontFamily: FONTS[p.font] ?? FONTS.Literata, fontSize: p.fs, lineHeight: SPACE[p.sp] ?? 1.75 }}>
      <h2 id={`c${i}`} data-at className="mb-1.5 font-serif text-[1.875rem] leading-tight font-semibold">{bookName(b, p.ver)} {c}</h2>
      {!A && (isBad(file)
        ? <div className="card my-6 p-4 font-sans text-[.9375rem]"><p>This chapter couldn’t be loaded. Check your internet, then try again.</p><button type="button" className="btn mt-3 bg-primary text-on-primary" onClick={() => retry(file)}>Try again</button></div>
        : <p role="status" className="min-h-[70vh] pt-4 font-sans text-[.9375rem] text-muted">Loading…</p>)}
      {A?.map((t, k) => {
        const n = k + 1, on = !!sel?.includes(n, 1), h = hl[refKey(b, c, n)], num = label(p.ver, A, k)
        return (
          <Fragment key={n}>
            {heads[n]?.map(([w, small], j) => small ? <p key={j} className="mt-3 text-[.9em] text-muted italic">{w}</p> : <h3 key={j} className="mt-4.5 mb-1.5 font-sans text-[.9375rem] leading-[1.75] font-bold">{w}</h3>)}
            <div id={`v${i}-${n}`} data-at className={`verse ${flash === n ? 'flash' : ''}`} style={{ background: h ? pal[h] : on ? 'var(--tint)' : undefined, color: red.includes(n) ? h ? 'var(--redhl)' : 'var(--red)' : undefined, boxShadow: on ? 'inset 0 0 0 2px var(--control)' : undefined }}>
              <span role="button" tabIndex={0} aria-pressed={on} data-go={`${i}-${n}`} className="t">{p.nums && <span className="n">{num}</span>}{t || <span className="text-[.85em] text-muted italic">{gap(p.ver, A, k)}</span>}</span>
              {let_[n] && <span role="button" tabIndex={0} data-go={`${i}-${n}`} data-x="1" aria-label={`${let_[n]}, cross-references for ${bookName(b, p.ver)} ${c}:${n}`} className="x" style={red.includes(n) ? { color: 'inherit' } : undefined}><span aria-hidden="true">{'\u2060'}{let_[n]}</span></span>}
            </div>
          </Fragment>
        )
      })}
    </section>
  )
})
