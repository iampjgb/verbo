import { memo } from 'react'
import { BOOKS, CHAPTERS, LANG, bookName, letters, verses, xrefFile, type Xref } from '../lib/bible'
import { isBad, useData } from '../lib/data'
import { useStore } from '../lib/store'
import { Pin } from '../margin/Pin'
import { usePins } from '../margin/pins'
import { Again, Head, Verse } from './cmpparts'
import { form, gloss, grammar, isOT, language, mixed, wordFile, type Word, type Words } from './ilx'
import { useLook, type Look } from './look'
import { titles, useTitles } from './rows'
import type { View } from './view'

type Lines = View['il']
// how the lines are drawn in every case: under the verse, or beside it (side), and beside it with lines under each word (det)
const cx = (...x: (string | false)[]) => x.filter(Boolean).join(' ')

function OneWord({ w, k, on, ot, il }: { w: Word; k: string; on: boolean; ot: boolean; il: Lines }) {
  const f = form(w, ot), lit = on && 'bg-[color-mix(in_srgb,var(--word)_16%,transparent)] shadow-[0_0_0_2px_color-mix(in_srgb,var(--word)_40%,transparent)]', { side } = il, grid = side && ot
  if (!il.tr && !il.me && !il.gr) return <><button type="button" data-w={k} aria-label={`${f}, ${gloss(w)}`} className={cx('inline rounded-[4px] px-[1px] active:opacity-70', lit)}>{f}</button>{' '}</>
  const line = cx('font-sans [direction:ltr] [unicode-bidi:isolate]', grid && 'block text-right wrap-break-word')
  return (
    <button type="button" data-w={k} className={cx('inline-flex flex-col rounded-[6px] px-[3px] py-[2px] leading-[1.2] active:opacity-70', grid ? 'w-full items-stretch' : cx('mx-[-3px] my-[-2px]', ot ? 'items-end text-right' : 'items-start', side && `[@container(max-width:619px)]:max-w-full`), side ? '[@container(min-width:620px)]:min-h-[34px]' : 'min-h-[34px]', lit)}>
      <b className={cx('font-normal', grid && 'block text-right')}>{f}</b>
      {il.tr && <i lang="en" className={cx(line, 'mt-[2px] text-muted not-italic', side ? 'text-[max(11px,.7em)]' : 'text-[12px]')}>{w[1]}</i>}
      {il.me && <em lang="en" className={side ? cx('text-ink not-italic [direction:ltr] [font-family:var(--rf)] [unicode-bidi:isolate] leading-[1.3]', grid ? 'block text-right text-[max(12px,.765em)] wrap-break-word' : cx(`[@container(max-width:619px)]:wrap-anywhere`, ot ? 'text-[max(12px,.765em)]' : 'text-[max(12px,.885em)]')) : cx(line, 'mt-[2px] text-[max(13px,.68em)] text-ink not-italic')}>{gloss(w)}</em>}
      {il.gr && <small lang="en" className={cx(line, 'mt-[1px] text-[11px] font-medium text-muted', side ? 'leading-[1.3]' : 'whitespace-nowrap')}>{grammar(w[4], ot)}</small>}
    </button>
  )
}

const Verses = memo(function Verses({ i, ver, W, X, il, look, tapped, par }: { i: number; ver: string; W?: Words; X?: Xref; il: Lines; look: Look; tapped: string | null; par: boolean }) {
  const { b, c } = CHAPTERS[i], A = verses(ver, b, c)!, T = titles(useTitles(ver), b, c), ot = isOT(b), book = BOOKS[b][0], lang = language(b, c, W), file = wordFile(b), name = `${bookName(b, ver)} ${c}`
  const p = useStore('prefs'), pins = usePins(b, c, p.pen), let_ = p.letters ? letters(X, c, A.length) : {}, { side } = il, det = side && (il.tr || il.me || il.gr), plain = !il.tr && !il.me && !il.gr
  const msg = 'pt-[6px] pb-[10px] font-sans leading-normal text-muted'
  return <>
    <Head i={i} b={b} c={c} ver={ver} par={par} />
    <div className="@container" style={{ fontSize: p.fs }}>
      {!W && (isBad(file)
        ? <div className={`${msg} text-[14px]`}>The {lang} words for {book} aren’t on this phone yet. Connect to the internet once to download them. <Again file={file} /></div>
        : <div role="status" className={`${msg} text-[14px]`}>Getting the {lang} words for {book}…</div>)}
      {A.map((t, k) => {
        const n = k + 1, ws = W?.[`${c}:${n}`], mix = ot ? mixed(ws) : '', tag = !!mix && lang !== 'Aramaic', m = look(n)
        return (
          <div key={n} className="contents">
            {T.h[n] && <h3 className="mt-[16px] mb-[2px] font-sans text-[14px] font-bold text-muted">{T.h[n]}</h3>}
            <div data-cols className={cx('pt-[10px] pb-[12px]', side ? cx('grid items-start', det ? 'grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-[12px]' : 'grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-[14px]') : '[@container(min-width:620px)]:grid [@container(min-width:620px)]:grid-cols-[1fr_1.25fr] [@container(min-width:620px)]:items-start [@container(min-width:620px)]:gap-[24px]')}>
              <div id={`v${i}-${n}`} data-at data-go={`${i}-${n}`} lang={LANG[ver]} className={cx('-mx-[4px] box-content w-full rounded-[6px] px-[4px] py-[2px]', side ? cx('text-[.84em] leading-normal', tag && 'row-span-2') : 'mb-[8px] leading-[1.55] [@container(min-width:620px)]:mb-0')} style={{ background: m.bg, color: m.color }}>
                <Verse i={i} n={n} on={m.on} num={p.nums ? n : undefined} letter={t ? let_[n] : undefined} quiet={m.quiet} name={name} pin={pins.has(n) ? <Pin b={b} c={c} v={n} /> : undefined}>{t}</Verse>
              </div>
              {ws?.length ? <>
                {tag && <span className={cx('inline-block rounded-[8px] bg-chip px-[8px] py-[2px] font-sans text-[12px] leading-normal font-semibold text-ink2', side ? 'col-start-2 justify-self-start' : 'mt-[6px]')}>{mix}</span>}
                <div lang={ot ? mix === 'Aramaic' ? 'arc' : 'he' : 'grc'} className={cx('leading-[1.55] text-ink', ot ? '[direction:rtl]' : '', ot ? "font-['SBL_Hebrew','Ezra_SIL','Taamey_Frank_CLM','Times_New_Roman',serif]" : "font-[Literata,'Gentium_Plus','SBL_Greek','Times_New_Roman',serif]", side ? ot ? 'text-[1.1em]' : 'text-[.95em]' : ot ? 'text-[1.25em]' : 'text-[1.15em]',
                  !plain && (det && ot ? 'grid grid-cols-[repeat(auto-fill,minmax(72px,1fr))] items-start gap-x-[10px] gap-y-[12px]' : cx('flex flex-wrap items-start gap-x-[20px] gap-y-[12px]', side && `[@container(max-width:619px)]:gap-x-[12px] [@container(max-width:619px)]:gap-y-[8px]`)))}>
                  {ws.map((w, j) => w[0] ? <OneWord key={j} w={w} k={`${i}-${n}-${j}`} on={tapped === `${n}-${j}`} ot={ot} il={il} /> : null)}
                </div>
              </> : W && t ? <div className={`${msg} text-[13px]`}>The {lang} words for this verse are not in this data set.</div> : null}
            </div>
          </div>
        )
      })}
      {W && <p className="mt-[14px] font-sans text-[12px] leading-[1.45] text-muted">{lang} words, meanings and grammar: STEPBible.org, Tyndale House Cambridge, CC BY 4.0. Tap a word for its full entry.</p>}
    </div>
  </>
})

// a chapter word by word. tapped: the verse and word whose drawer is open
export function Inter({ i, ver, sel, tapped, il, par }: { i: number; ver: string; sel: number[] | null; tapped: string | null; il: Lines; par: boolean }) {
  const { b } = CHAPTERS[i]
  return <Verses i={i} ver={ver} W={useData<Words>(wordFile(b))} X={useData<Xref>(useStore('prefs').letters ? xrefFile(b) : null)} il={il} par={par} look={useLook(i, sel)} tapped={tapped} />
}
