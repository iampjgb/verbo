import { lazy, Suspense, type CSSProperties, type ReactNode } from 'react'
import app from '../gen/app.json'
import type { Go } from '../App'
import { BOOKS, CHAPTERS, VER_ABOUT, VERSIONS, bookName, quote, refKey, verses } from '../lib/bible'
import { SIZES, setDisp, setSize, setTheme } from '../lib/display'
import { peek, push } from '../lib/nav'
import { get, put, saveFailed, useStore, type Prefs, type Theme } from '../lib/store'
import { add, find, remove, useVerses } from '../mem/core'
import type { Note } from '../notes/db'
import { Icon } from '../ui/Icon'
import { copy, soon, toast } from '../ui/toast'
import { FONTS } from './Chapter'
import { Low } from './low'
import { setView, useView, view, type Layout } from './view'

const ColumnOptions = lazy(() => import('./ColumnOptions').then(m => ({ default: m.ColumnOptions })))
// shared with Settings; they come a moment later
const parts = () => import('../menu/display'), AutoTheme = lazy(() => parts().then(m => ({ default: m.AutoTheme }))), Brightness = lazy(() => parts().then(m => ({ default: m.Brightness }))), PhoneSize = lazy(() => parts().then(m => ({ default: m.PhoneSize })))
const set = (x: Partial<Prefs>) => put('prefs', { ...get('prefs'), ...x })
const COLORS = ['gold', 'green', 'blue', 'pink', 'purple']

export function VerseBar({ sel, onClose, note }: { note: (x: Partial<Note>) => void; sel: number[]; onClose: () => void }) {
  const [i, ...vs] = sel, { b, c } = CHAPTERS[i], hl = useStore('hl'), { ver } = useStore('prefs')
  const span = vs.map((v, k) => k && vs[k - 1] === v - 1 ? (vs[k + 1] === v + 1 ? '' : `–${v}`) : `${k ? ', ' : ''}${v}`).join(''), ref = `${bookName(b, ver)} ${c}:${span}`
  const mark = (k: string) => { const n = { ...hl }, all = vs.every(v => hl[refKey(b, c, v)] === k); for (const v of vs) if (all) delete n[refKey(b, c, v)]; else n[refKey(b, c, v)] = k; put('hl', n); if (saveFailed()) toast('Not saved: this device has no room left.'); onClose() }
  // a verse, or verses next to each other, as one memory verse
  const one = { b: BOOKS[b][0], c, v: vs[0], v2: vs[vs.length - 1] }, known = find(useVerses(), one, ver)
  const memorize = () => { if (known) remove(known); else if (one.v2 - one.v !== vs.length - 1) return toast('Pick verses that follow each other to memorize them'); else void add(one, ver); onClose() }
  return (
    <div role="toolbar" aria-label={ref} className="absolute inset-x-3 bottom-3 z-20 mx-auto max-w-120 animate-[up_.24s_cubic-bezier(.32,.72,0,1)] rounded-[22px] bg-bar p-2 text-on-bar shadow-2">
      <div className="flex items-center"><p className="flex-1 truncate pl-3 font-semibold">{ref}</p><button type="button" className="min-h-11 rounded-full px-3 font-semibold" onClick={() => { onClose(); peek({ kind: 'study', b, c, v: vs[0] }) }}>Study</button><button type="button" className="icb" aria-label="Write a note" onClick={() => note({ ref: `${BOOKS[b][0]} ${c}:${span}`, book: BOOKS[b][0], kind: 'verse', method: 'Verse note' })}><Icon n="note" /></button><button type="button" className="icb" aria-label="Copy" onClick={() => { copy(`${quote(vs.map(v => verses(ver, b, c)?.[v - 1] ?? '').filter(Boolean).join(' '))}\n${ref} (${ver})`); onClose() }}><Icon n="copy" /></button><button type="button" className="icb" aria-label="Close" onClick={onClose}><Icon n="close" /></button></div>
      <div className="flex flex-wrap justify-between px-1">{COLORS.map(k => { const on = vs.every(v => hl[refKey(b, c, v)] === k); return <button key={k} type="button" className="icb" aria-pressed={on} aria-label={on ? `Remove ${k} highlight` : `Highlight ${k}`} onClick={() => mark(k)}><i className="flex h-8 w-8 items-center justify-center rounded-full text-dot-ink" style={{ background: (app.dots as Record<string, string>)[k] }}>{on && <Icon n="check" size={18} w={2.6} />}</i></button> })}<button type="button" aria-pressed={!!known} className="min-h-11 rounded-full px-2.5 text-[.9375rem] font-semibold" onClick={memorize}>{known ? 'Memorizing' : 'Memorize'}</button></div>
    </div>
  )
}

// its page comes a moment after the first text, before anyone can ask for it (textIsIn)
const Passage = lazy(() => import('./Passage'))
export const PassageSheet = (p: { at: { b: number; c: number }; go: Go; onClose: () => void }) => <Suspense><Passage {...p} /></Suspense>

// Bibles that can't come with Verbo: a person adds their own copy
const OWN: [string, string][] = [['NIV', 'New International Version'], ['ESV', 'English Standard Version'], ['NKJV', 'New King James Version'], ['NLT', 'New Living Translation'], ['NASB', 'New American Standard Bible'], ['AMP', 'Amplified Bible']]
export function VersionSheet({ onClose }: { onClose: () => void }) {
  const { ver } = useStore('prefs'), row = 'flex min-h-[52px] w-full items-center gap-[14px] px-[20px] py-[10px] text-[1rem] active:opacity-70', ab = 'w-[48px] flex-none font-serif font-bold'
  return (
    <Low name="Bible version" max={80} tall body="" onClose={onClose}>
      {VERSIONS.map(([k, n]) => (
        <button key={k} type="button" aria-pressed={k === ver} onClick={() => { if (k === view().ver2) setView({ ver2: ver }); set({ ver: k }); toast(`Reading the ${n}`); onClose() }} className={row}>
          <span className={`${ab} text-primary`}>{k}</span><span className="flex min-w-0 flex-1 flex-col"><span className="font-semibold">{n}</span><span className="text-[.8125rem] text-muted">{VER_ABOUT[k]}</span></span>{k === ver && <span className="text-primary"><Icon n="check" size={20} /></span>}
        </button>))}
      <h3 className="px-[20px] pt-[18px] pb-[4px] text-[.875rem] font-semibold text-muted">Add your own copy</h3>
      <p className="mx-[20px] mb-[6px] text-[.8125rem] leading-[1.45] text-muted">Bibles you own as an EPUB or PDF can be added and read offline.</p>
      {OWN.map(([k, n]) => <button key={k} type="button" onClick={() => toast(`In the app you add your own copy of the ${k} from an EPUB or PDF`)} className={`${row} text-muted`}><span className={ab}>{k}</span><span className="flex-1">{n}</span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg></button>)}
      <div className="px-[20px] pt-[12px] pb-[24px]"><button type="button" onClick={() => { onClose(); put('shelf', { ...get('shelf'), kind: 'Bibles' }); push('library') }} className="inline-flex min-h-[44px] items-center justify-center gap-[8px] rounded-full border border-line bg-surface px-[18px] text-[.9375rem] font-semibold shadow-[0_1px_2px_rgba(0,0,0,.04)] active:opacity-70"><Icon n="library" size={18} />Get more Bibles</button></div>
    </Low>
  )
}

// ---------- Reading options, and Text and display
const Lbl = ({ children, className = '' }: { children: ReactNode; className?: string }) => <h3 className={`text-[.875rem] font-semibold text-muted ${className}`}>{children}</h3>
const ROW = 'flex min-h-[52px] w-full items-center justify-between gap-[14px] px-[20px] py-[10px] text-[1rem]'
const Sw = ({ name, on, flip, note, text = name }: { name: string; text?: string; on: boolean; flip: () => void; note?: string }) => (
  <div className={ROW}><span>{text}{note && <small className="mt-[2px] block text-[.8125rem] text-muted">{note}</small>}</span>
    <button type="button" role="switch" aria-label={name} aria-checked={on} onClick={flip} className={`relative h-[26px] w-[46px] flex-none rounded-[13px] shadow-[inset_0_0_0_1px_var(--control)] after:absolute after:-inset-x-[4px] after:-inset-y-[10px] after:content-[''] active:opacity-70 ${on ? 'bg-primary' : 'bg-line'}`}><span className={`absolute top-[2px] h-[22px] w-[22px] rounded-[11px] bg-white shadow-[0_1px_3px_rgba(0,0,0,.3)] transition-[left] duration-160 ${on ? 'left-[22px]' : 'left-[2px]'}`} /></button>
  </div>
)
const THEMES: [Theme, string, string, string][] = [['eink', 'Paper', '#D3D4CF', '#1C1D1A'], ['paper', 'Cream', '#FFFBF7', '#222222'], ['white', 'White', '#FFFFFF', '#222222'], ['dark', 'Dark', '#121212', '#F2F2F2']]
function Themes() {
  const { theme } = useStore('prefs')
  return (
    <div role="group" aria-label="Theme" className="flex gap-[8px]">{THEMES.map(([k, t, back, ink]) => (
      <button key={k} type="button" aria-pressed={theme === k} onClick={() => setTheme(k)} className="flex min-w-0 flex-1 flex-col items-center gap-[6px] text-[max(11px,min(.78125rem,17.5px))] font-semibold active:opacity-70">
        <i aria-hidden="true" style={{ background: back, color: ink }} className={`flex h-[52px] w-full items-center justify-center rounded-[14px] font-serif text-[min(1.25rem,28px)] not-italic ${theme === k ? 'border-3 border-primary' : 'border border-control'}`}>Aa</i><span>{theme === k && <i aria-hidden="true" className="not-italic">✓{'\u00a0'}</i>}{t}</span>
      </button>))}</div>
  )
}
const Sun = ({ size }: { size: number }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="flex-none"><circle cx="12" cy="12" r="4" /><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4" /></svg>
const Bright = () => <div className="flex min-h-[44px] items-center gap-[12px]"><Sun size={18} /><Slide name="Brightness" min={30} max={100} step={5} now={useStore('disp').b} on={b => setDisp({ b })} /><Sun size={23} /></div>
const LAYOUTS: [Layout | 'margins', string, ReactNode][] = [
  ['single', 'One pane', <><rect x="6" y="3.5" width="12" height="17" rx="2" /><path d="M9 8h6M9 11.5h6M9 15h4" /></>],
  ['compare', 'Compare', <><rect x="2.5" y="4" width="8.5" height="16" rx="1.8" /><rect x="13" y="4" width="8.5" height="16" rx="1.8" /><path d="M5 8.5h3.5M5 12h3.5M15.5 8.5h3.5M15.5 12h3.5" /></>],
  ['split', 'Split', <><rect x="4" y="2.5" width="16" height="8.5" rx="1.8" /><rect x="4" y="13" width="16" height="8.5" rx="1.8" /><path d="M7 6.5h10M7 17h10" /></>],
  ['margins', 'Margins', <path d="M4 20h4L19 9l-4-4L4 16zm9.5-13.5 4 4" />],
]
const Svg = ({ children, w = 2 }: { children: ReactNode; w?: number }) => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
const Way = ({ icon, name, note, go }: { icon: ReactNode; name: string; note: string; go: () => void }) => (
  <button type="button" onClick={go} className="flex min-h-[60px] w-full items-center gap-[12px] line-t [--lc:color-mix(in_srgb,var(--ink)_8%,transparent)] px-[20px] pt-[9px] pb-[8px] text-left active:opacity-70">
    <span className="flex w-[28px] justify-center font-serif text-[1.0625rem] font-semibold">{icon}</span>
    <span className="flex flex-1 flex-col"><span className="text-[.9375rem] font-semibold">{name}</span><span className="text-[max(11px,.78125rem)] text-muted">{note}</span></span>
  </button>
)
const noMargins = () => soon('Margin Bible') // its page and its pencils are not in the trial yet
export function LayoutSheet({ display, onClose }: { display: () => void; onClose: () => void }) {
  const { layout, col2, ver2 } = useView(), { ver } = useStore('prefs')
  const pick = (k: Layout | 'margins') => { onClose(); if (k === 'margins') return noMargins(); const other = ver !== ver2 ? ver2 : ver === 'KJV' ? 'BSB' : 'KJV'; setView({ layout: k, ver2: other }); if (k === 'compare') toast(`Comparing ${ver} with ${other}`) }
  return (
    <Low name="Reading options" onClose={onClose}>
      <div className="px-[20px] pt-[4px] pb-[6px]"><Themes /><Bright /></div>
      <Lbl className="mx-[20px] my-[8px]">Layout</Lbl>
      <div role="radiogroup" aria-label="Layout" className="grid grid-cols-4 gap-[8px] px-[20px] pb-[14px]">{LAYOUTS.map(([k, t, icon]) => <button key={k} type="button" role="radio" aria-checked={layout === k} onClick={() => pick(k)} className={`flex min-h-[72px] flex-col items-center justify-center gap-[6px] rounded-[14px] px-[4px] py-[10px] text-center text-[.8125rem] font-semibold active:opacity-70 ${layout === k ? 'bg-tint text-primary' : 'bg-chip'}`}><Svg w={1.8}>{icon}</Svg><span>{t}</span></button>)}</div>
      <Sw name="Two columns" note="Like a printed Bible" on={layout === 'single' && col2} flip={() => setView({ col2: !(layout === 'single' && col2), layout: 'single' })} />
      <Sw name="Margin pencils" note="Shows where you wrote in Margin Bible" on={false} flip={noMargins} />
      <Way icon="Aa" name="Text and display" note="Size, font, spacing and theme" go={display} />
      <Way icon={<Svg w={1.8}><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="3" /></Svg>} name="Focus mode" note="One chapter with nothing else on the screen" go={() => { onClose(); push('player') }} />
    </Low>
  )
}

const AB = 'relative min-h-[44px] min-w-[32px] text-center font-semibold active:opacity-70'
const Slide = ({ name, min, max, step = 1, now, on, text }: { name: string; min: number; max: number; step?: number; now: number; on: (n: number) => void; text?: string }) => <input type="range" aria-label={name} aria-valuetext={text} min={min} max={max} step={step} value={now} onChange={e => on(+e.target.value)} className="slide min-w-0 flex-1" style={{ '--p': `${Math.round((now - min) / (max - min) * 100)}%` } as CSSProperties} />
const Top = ({ name, now, reset, label }: { name: string; now: string | number; reset: () => void; label: string }) => <div className="flex items-center justify-between"><Lbl>{name}</Lbl><span className="flex items-center gap-[6px]"><output className="text-[.875rem] font-semibold text-muted">{now}</output><button type="button" aria-label={label} onClick={reset} className="relative min-h-[32px] px-[2px] text-center text-[.875rem] font-semibold text-primary after:absolute after:-inset-[6px] after:content-[''] active:opacity-70">Reset</button></span></div>
// the books of the Library open it from their own Reading options, without the choices that are only for the Bible
export const OptionsSheet = ({ onClose }: { onClose: () => void }) => <DisplaySheet book onClose={onClose} />
export function DisplaySheet({ book, onClose }: { book?: boolean; onClose: () => void }) {
  const p = useStore('prefs'), v = useView(), two = !book && v.col2 && v.layout === 'single', sp = p.sp, k = SIZES.reduce((a, x, i) => Math.abs(x - p.ts) < Math.abs(SIZES[a] - p.ts) ? i : a, 0)
  const app = (i: number) => setSize(SIZES[Math.max(0, Math.min(6, i))]), fs = (n: number) => set({ fs: Math.max(14, Math.min(28, n)) })
  return (
    <Low name="Text and display" onClose={onClose}>
      <section className="px-[20px] pt-[14px]"><Lbl className="mb-[8px]">Theme</Lbl><Themes /><Suspense><AutoTheme /></Suspense></section>
      <Suspense><Brightness /></Suspense>
      <section className="flex flex-col gap-[10px] px-[20px] pt-[16px]">
        <Top name="App text" now={`${Math.round(p.ts * 100)}%`} reset={() => app(1)} label="Reset app text to 100%" />
        <div className="flex items-center gap-[12px]"><button type="button" aria-label="Smaller app text" onClick={() => app(k - 1)} className={`${AB} text-[14px]`}>A</button><Slide name="App text size" min={0} max={6} now={k} on={app} text={`${Math.round(p.ts * 100)}%`} /><button type="button" aria-label="Larger app text" onClick={() => app(k + 1)} className={`${AB} text-[26px]`}>A</button></div>
        <p className="text-[.8125rem] leading-[1.45] text-muted">Menus, lists, cards, dictionaries and commentaries.</p>
        <Suspense><PhoneSize /></Suspense>
      </section>
      {/* two columns has a size and a font of its own */}
      {two ? <Suspense><ColumnOptions /></Suspense> : <>
      <section className="flex flex-col gap-[10px] px-[20px] pt-[16px]">
        <Top name="Bible text" now={p.fs} reset={() => fs(18)} label="Reset text size to 18" />
        <div className="rounded-[14px] bg-chip px-[14px] py-[12px] leading-[1.55]" style={{ fontFamily: FONTS[p.font] ?? FONTS.Literata, fontSize: p.fs }}>In the beginning was the Word, and the Word was with God.</div>
        <div className="flex items-center gap-[12px]"><button type="button" aria-label="Smaller text" onClick={() => fs(p.fs - 1)} className={`${AB} font-serif text-[.875rem]`}>A</button><Slide name="Text size" min={14} max={28} now={p.fs} on={fs} /><button type="button" aria-label="Larger text" onClick={() => fs(p.fs + 1)} className={`${AB} font-serif text-[calc(13px+.8125rem)]`}>A</button></div>
      </section>
      <section className="px-[20px] pt-[14px]"><Lbl className="mb-[8px]">Font</Lbl>
        <div role="group" aria-label="Font" className="grid grid-cols-4 gap-[8px]">{Object.keys(FONTS).map(f => <button key={f} type="button" aria-pressed={p.font === f} onClick={() => set({ font: f })} className={`flex min-w-0 flex-col items-center gap-[3px] rounded-[14px] px-[2px] py-[8px] text-[max(11px,min(.71875rem,16.1px))] font-semibold active:opacity-70 ${p.font === f ? 'bg-primary text-on-primary' : 'bg-chip'}`}><em aria-hidden="true" className="text-[23px] leading-[30px] font-normal not-italic" style={{ fontFamily: FONTS[f] }}>Ag</em><span>{f}</span></button>)}</div>
      </section>
      </>}
      <section className="flex flex-col gap-[10px] pt-[16px]"><Lbl className="px-[20px]">Line spacing</Lbl>
        <div role="group" aria-label="Line spacing" className="flex gap-[8px] overflow-x-auto overflow-y-hidden px-[20px] py-[2px] [scrollbar-width:none]">{([['compact', 'Compact'], ['comfortable', 'Comfortable'], ['airy', 'Airy']] as const).map(([k, t]) => <button key={k} type="button" aria-pressed={sp === k} onClick={() => set({ sp: k })} className={`min-h-[44px] flex-none rounded-full border px-[16px] text-[.875rem] whitespace-nowrap active:opacity-70 ${sp === k ? 'border-primary bg-primary font-semibold text-on-primary' : 'border-control bg-surface font-medium text-ink2'}`}>{t}</button>)}</div>
      </section>
      {!book && <><section className="pt-[12px]">
        <Sw name="Verse numbers" on={p.nums} flip={() => set({ nums: !p.nums })} />
        {p.theme !== 'eink' && <Sw name="Words of Jesus in red" on={p.red} flip={() => set({ red: !p.red })} />}
        <Sw name="Cross-reference markers" on={p.letters} flip={() => set({ letters: !p.letters })} />
        <Sw name="Pictures while reading" on={p.pics} flip={() => set({ pics: !p.pics })} />
        <Sw name="Margin pencils" on={false} flip={noMargins} />
      </section></>}
    </Low>
  )
}
