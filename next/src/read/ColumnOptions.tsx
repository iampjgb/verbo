import type { CSSProperties } from 'react'
import { useStore } from '../lib/store'
import './columns.css'
import { setView, useView, type View } from './view'

// Two columns keeps its own text size and font, so the usual reading page stays as it is
export const COLUMN_FONTS: Record<string, string> = {
  Literata: 'Literata,Georgia,serif', Lora: 'Lora,Georgia,serif', 'Source Serif': "'Source Serif 4',Georgia,serif", Garamond: "'EB Garamond',Georgia,serif", Merriweather: 'Merriweather,Georgia,serif',
  Gentium: "'Gentium Book Plus',Georgia,serif", Atkinson: "'Atkinson Hyperlegible',Inter,sans-serif", Dyslexic: "OpenDyslexic,'Atkinson Hyperlegible',sans-serif", Classic: "'STIX Two Text','Times New Roman',serif", Narrow: "'Verbo Narrow',Georgia,serif",
}
const MIN = 11, MAX = 24, USUAL = 15
const LINE: Record<string, number> = { compact: 1.36, comfortable: 1.48, airy: 1.64 } // by the line spacing of the reader (sp in view.ts); without it, comfortable
export function columnText(v: View & { sp?: string }) { // L: the height of a line in whole px, so that a page can hold a whole number of them
  const fs = v.c2fs && v.c2fs >= MIN && v.c2fs <= MAX ? Math.round(v.c2fs) : USUAL
  return { fs, font: v.c2font && COLUMN_FONTS[v.c2font] ? v.c2font : 'Narrow', L: Math.round(fs * (LINE[v.sp ?? ''] ?? LINE.comfortable)) }
}

// On or off. Two columns belongs to the single layout
export function ColumnSwitch() {
  const v = useView(), on = v.col2 && v.layout === 'single'
  return (
    <div className="flex min-h-[52px] w-full items-center justify-between gap-[14px] px-[20px] py-[10px] text-[1rem] leading-[normal]">
      <span>Two columns<small className="mt-[2px] block text-[.8125rem] text-muted">Like a printed Bible</small></span>
      <button type="button" role="switch" aria-label="Two columns" aria-checked={on} onClick={() => setView({ col2: !on, layout: 'single' })} className={`relative h-[26px] w-[46px] flex-none rounded-[13px] after:absolute after:-inset-x-[4px] after:-inset-y-[10px] ${on ? 'bg-primary' : 'bg-line'}`}>
        <span className={`absolute top-[2px] h-[22px] w-[22px] rounded-[11px] bg-white shadow-[0_1px_3px_rgba(0,0,0,.3)] transition-[left] duration-160 ${on ? 'left-[22px]' : 'left-[2px]'}`} />
      </button>
    </div>
  )
}

// Size and font of the text in two columns, for the Text and display sheet while two columns is on. It brings its own side space of 20 px
export function ColumnOptions() {
  const { fs, font } = columnText(useView()), { ts } = useStore('prefs'), size = (n: number) => setView({ c2fs: Math.max(MIN, Math.min(MAX, n)) })
  const step = 'relative min-h-[44px] min-w-[32px] text-center font-serif leading-[normal] font-semibold after:absolute after:-inset-[6px]'
  return (
    <div className="leading-[normal]">
      <section className="flex flex-col gap-[10px] px-[20px] pt-[16px]">
        <div className="flex items-center justify-between">
          <h3 className="text-[.875rem] font-semibold text-muted">Bible text in two columns</h3>
          <span className="flex items-center gap-[6px] text-[.875rem] font-semibold"><span className="text-muted">{fs}</span><button type="button" aria-label={`Reset text size to ${USUAL}`} onClick={() => size(USUAL)} className="relative min-h-[32px] px-[2px] text-primary after:absolute after:-inset-[6px]">Reset</button></span>
        </div>
        <div className="rounded-[14px] bg-chip px-[14px] py-[12px] leading-[1.55]" style={{ fontFamily: COLUMN_FONTS[font], fontSize: fs }}>In the beginning was the Word, and the Word was with God.</div>
        <div className="flex items-center gap-[12px]">
          <button type="button" aria-label="Smaller text" onClick={() => size(fs - 1)} className={`${step} text-[.875rem]`}>A</button>
          <input type="range" min={MIN} max={MAX} step={1} value={fs} aria-label="Text size" onChange={e => size(+e.target.value)} className="tc-range min-w-0 flex-1" style={{ '--p': `${Math.round((fs - MIN) / (MAX - MIN) * 100)}%` } as CSSProperties} />
          <button type="button" aria-label="Larger text" onClick={() => size(fs + 1)} className={`${step} text-[calc(13px+.8125rem)]`}>A</button>
        </div>
      </section>
      <section className="px-[20px] pt-[14px]">
        <h3 className="mb-[8px] text-[.875rem] font-semibold text-muted">Font</h3>
        <div role="group" aria-label="Font" className={`grid gap-[8px] ${ts >= 1.45 ? 'grid-cols-2' : ts > 1 ? 'grid-cols-3' : 'grid-cols-4'}`}>
          {Object.keys(COLUMN_FONTS).map(k => (
            <button key={k} type="button" aria-pressed={k === font} onClick={() => setView({ c2font: k })} className={`flex min-w-0 flex-col items-center gap-[3px] rounded-[14px] px-[2px] py-[8px] text-[max(11px,.71875rem)] font-semibold ${k === font ? 'bg-primary text-on-primary' : 'bg-chip'}`}>
              <span aria-hidden="true" className="text-[calc(11.5px+.71875rem)] leading-[30px] font-normal" style={{ fontFamily: COLUMN_FONTS[k] }}>Ag</span><span>{k}</span>
            </button>
          ))}
        </div>
      </section>
    </div>
  )
}
