import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import app from '../gen/app.json'
import type { Go } from '../App'
import { BOOKS, CHAPTERS, LANG, VERSIONS, bookName, quote, readRef, refKey, textFile, verses, xrefFile, type Text, type Xref } from '../lib/bible'
import { useData } from '../lib/data'
import { peek, push } from '../lib/nav'
import { get, put, saveFailed, useStore, type Prefs, type Theme } from '../lib/store'
import { add, find, remove, useVerses } from '../mem/core'
import type { Note } from '../notes/db'
import { Icon } from '../ui/Icon'
import { Sheet } from '../ui/Sheet'
import { copy, soon, toast } from '../ui/toast'
import { FONTS } from './Chapter'
import { Low } from './low'
import { setView, useView, type Layout } from './view'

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
      <div className="flex flex-wrap justify-between px-1">{COLORS.map(k => { const on = vs.every(v => hl[refKey(b, c, v)] === k); return <button key={k} type="button" className="icb" aria-pressed={on} aria-label={on ? `Remove ${k} highlight` : `Highlight ${k}`} onClick={() => mark(k)}><i className="flex h-8 w-8 items-center justify-center rounded-full text-[#222]" style={{ background: (app.dots as Record<string, string>)[k] }}>{on && <Icon n="check" size={18} w={2.6} />}</i></button> })}<button type="button" aria-pressed={!!known} className="min-h-11 rounded-full px-2.5 text-[.9375rem] font-semibold" onClick={memorize}>{known ? 'Memorizing' : 'Memorize'}</button></div>
    </div>
  )
}

export function PassageSheet({ at, go, onClose }: { at: { b: number; c: number }; go: Go; onClose: () => void }) {
  const { ver } = useStore('prefs'), [q, setQ] = useState(''), [book, setBook] = useState(at.b), here = useRef<HTMLDivElement>(null)
  useEffect(() => { here.current?.parentElement?.parentElement && (here.current.closest('.overflow-y-auto')!.scrollTop = here.current.offsetTop - 160) }, [])
  const ref = q.trim() ? readRef(q) : null, k = q.trim().toLowerCase(), open = (b: number, c: number, v = 1, f = false) => { onClose(); go({ b, c, v }, f) }
  const list = BOOKS.map((x, i) => ({ i, t: x[2], n: bookName(i, ver), en: x[0] })).filter(x => !k || x.i === ref?.b || x.n.toLowerCase().includes(k) || x.en.toLowerCase().includes(k))
  return (
    <Sheet title="Go to passage" onClose={onClose} pin={
      <form onSubmit={e => { e.preventDefault(); if (ref) open(ref.b, ref.c, ref.v, !!ref.v) }}>
        <input value={q} onChange={e => setQ(e.target.value)} type="search" enterKeyHint="go" autoComplete="off" autoCorrect="off" aria-label="Book, chapter or verse" placeholder="John 3:16" className="h-12 w-full rounded-full border-2 border-control bg-surface px-5 text-[max(16px,1rem)]" />
      </form>}>
      {ref && <button type="button" className="btn mb-3 w-full bg-primary text-on-primary" onClick={() => open(ref.b, ref.c, ref.v, !!ref.v)}>Open {bookName(ref.b, ver)} {ref.c}{ref.v ? `:${ref.v}` : ''}</button>}
      {!list.length && <p className="py-4 text-muted">No book matches “{q.trim()}”.</p>}
      {(['ot', 'nt'] as const).map(t => { const l = list.filter(x => x.t === t); return !!l.length && (
        <section key={t} className="mb-4"><h3 className="mb-2 font-serif text-[1.0625rem] font-semibold">{t === 'ot' ? 'Old Testament' : 'New Testament'}</h3>
          <div className="grid grid-cols-2 gap-2">{l.map(x => { const on = x.i === book; return (
            <div key={x.i} ref={x.i === at.b ? here : undefined} className={on ? 'col-span-2' : ''}>
              <button type="button" aria-expanded={on} onClick={() => setBook(on ? -1 : x.i)} className={`min-h-12 w-full rounded-xl px-3.5 text-[.9375rem] font-semibold ${on ? 'bg-primary text-on-primary' : 'bg-surface shadow-1'}`}>{x.n}</button>
              {on && <div className="mt-2 mb-1 grid grid-cols-5 gap-2 sm:grid-cols-8">{Array.from({ length: BOOKS[x.i][1] }, (_, n) => { const now = x.i === at.b && n + 1 === at.c; return <button key={n} type="button" aria-label={`${x.n} ${n + 1}`} aria-current={now || undefined} onClick={() => open(x.i, n + 1)} className={`min-h-11 rounded-xl text-center font-semibold ${now ? 'bg-ink text-bg' : 'bg-chip'}`}>{n + 1}</button> })}</div>}
            </div>) })}</div></section>) })}
    </Sheet>
  )
}

export function VersionSheet({ onClose }: { onClose: () => void }) {
  const { ver } = useStore('prefs')
  return <Sheet title="Bible version" onClose={onClose}><div className="flex flex-col gap-1">{VERSIONS.map(([k, n, m]) => (
    <button key={k} type="button" aria-pressed={k === ver} onClick={() => { set({ ver: k }); onClose() }} className={`flex min-h-14 items-center gap-3 rounded-2xl px-3 ${k === ver ? 'bg-chip' : ''}`}><b className="w-11 text-[.875rem]">{k}</b><span className="min-w-0 flex-1"><span className="block font-semibold">{n}</span><span className="block text-[.8125rem] text-muted">{m}</span></span>{k === ver && <Icon n="check" size={20} w={2.2} />}</button>))}</div></Sheet>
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
      <button key={k} type="button" aria-pressed={theme === k} onClick={() => set({ theme: k })} className="flex min-w-0 flex-1 flex-col items-center gap-[6px] text-[max(11px,min(.78125rem,17.5px))] font-semibold active:opacity-70">
        <i aria-hidden="true" style={{ background: back, color: ink }} className={`flex h-[52px] w-full items-center justify-center rounded-[14px] font-serif text-[min(1.25rem,28px)] not-italic ${theme === k ? 'border-3 border-primary' : 'border border-control'}`}>Aa</i><span>{theme === k && <i aria-hidden="true" className="not-italic">✓{'\u00a0'}</i>}{t}</span>
      </button>))}</div>
  )
}
const LAYOUTS: [Layout | 'margins', string, ReactNode][] = [
  ['single', 'One pane', <><rect x="6" y="3.5" width="12" height="17" rx="2" /><path d="M9 8h6M9 11.5h6M9 15h4" /></>],
  ['compare', 'Compare', <><rect x="2.5" y="4" width="8.5" height="16" rx="1.8" /><rect x="13" y="4" width="8.5" height="16" rx="1.8" /><path d="M5 8.5h3.5M5 12h3.5M15.5 8.5h3.5M15.5 12h3.5" /></>],
  ['split', 'Split', <><rect x="4" y="2.5" width="16" height="8.5" rx="1.8" /><rect x="4" y="13" width="16" height="8.5" rx="1.8" /><path d="M7 6.5h10M7 17h10" /></>],
  ['margins', 'Margins', <path d="M4 20h4L19 9l-4-4L4 16zm9.5-13.5 4 4" />],
]
const Svg = ({ children, w = 2 }: { children: ReactNode; w?: number }) => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
const Way = ({ icon, name, note, go }: { icon: ReactNode; name: string; note: string; go: () => void }) => (
  <button type="button" onClick={go} className="flex min-h-[60px] w-full items-center gap-[12px] border-t border-[color-mix(in_srgb,var(--ink)_8%,transparent)] px-[20px] py-[8px] text-left active:opacity-70">
    <span className="flex w-[28px] justify-center font-serif text-[1.0625rem] font-semibold">{icon}</span>
    <span className="flex flex-1 flex-col"><span className="text-[.9375rem] font-semibold">{name}</span><span className="text-[max(11px,.78125rem)] text-muted">{note}</span></span>
  </button>
)
const noMargins = () => soon('Margin Bible') // its page and its pencils are not in the trial yet
export function LayoutSheet({ display, onClose }: { display: () => void; onClose: () => void }) {
  const { layout, col2, ver2 } = useView(), { ver } = useStore('prefs')
  const pick = (k: Layout | 'margins') => { onClose(); if (k === 'margins') return noMargins(); setView({ layout: k }); if (k === 'compare') toast(`Comparing ${ver} with ${ver2}`) }
  return (
    <Low name="Reading options" onClose={onClose}>
      <div className="px-[20px] pt-[4px] pb-[6px]"><Themes /></div>
      <Lbl className="mx-[20px] my-[8px]">Layout</Lbl>
      <div role="radiogroup" aria-label="Layout" className="grid grid-cols-4 gap-[8px] px-[20px] pb-[14px]">{LAYOUTS.map(([k, t, icon]) => <button key={k} type="button" role="radio" aria-checked={layout === k} onClick={() => pick(k)} className={`flex min-h-[72px] flex-col items-center justify-center gap-[6px] rounded-[14px] px-[4px] py-[10px] text-center text-[.8125rem] font-semibold active:opacity-70 ${layout === k ? 'bg-tint text-primary' : 'bg-chip'}`}><Svg w={1.8}>{icon}</Svg><span>{t}</span></button>)}</div>
      <Sw name="Two columns" note="Like a printed Bible" on={layout === 'single' && col2} flip={() => setView({ col2: !(layout === 'single' && col2), layout: 'single' })} />
      <Sw name="Margin pencils" note="Shows where you wrote in Margin Bible" on={false} flip={noMargins} />
      <Way icon="Aa" name="Text and display" note="Size, font, spacing and theme" go={display} />
      <Way icon={<Svg w={1.8}><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="3" /></Svg>} name="Focus mode" note="One chapter with nothing else on the screen" go={() => { onClose(); push('player') }} />
    </Low>
  )
}

const SIZES = [.92, 1, 1.15, 1.3, 1.5, 1.75, 2] // of the app's text
const AB = 'relative min-h-[44px] min-w-[32px] text-center font-semibold active:opacity-70'
const Slide = ({ name, min, max, now, on, text }: { name: string; min: number; max: number; now: number; on: (n: number) => void; text?: string }) => <input type="range" aria-label={name} aria-valuetext={text} min={min} max={max} step={1} value={now} onChange={e => on(+e.target.value)} className="slide min-w-0 flex-1" style={{ '--p': `${Math.round((now - min) / (max - min) * 100)}%` } as CSSProperties} />
const Top = ({ name, now, reset, label }: { name: string; now: string | number; reset: () => void; label: string }) => <div className="flex items-center justify-between"><Lbl>{name}</Lbl><span className="flex items-center gap-[6px]"><output className="text-[.875rem] font-semibold text-muted">{now}</output><button type="button" aria-label={label} onClick={reset} className="relative min-h-[32px] px-[2px] text-center text-[.875rem] font-semibold text-primary after:absolute after:-inset-[6px] after:content-[''] active:opacity-70">Reset</button></span></div>
// the books of the Library open it from their own Reading options, without the choices that are only for the Bible
export const OptionsSheet = ({ onClose }: { onClose: () => void }) => <DisplaySheet book onClose={onClose} />
export function DisplaySheet({ book, onClose }: { book?: boolean; onClose: () => void }) {
  const p = useStore('prefs'), v = useView(), sp = v.sp ?? 'comfortable', k = SIZES.reduce((a, x, i) => Math.abs(x - p.ts) < Math.abs(SIZES[a] - p.ts) ? i : a, 0)
  const app = (i: number) => set({ ts: SIZES[Math.max(0, Math.min(6, i))] }), fs = (n: number) => set({ fs: Math.max(14, Math.min(28, n)) })
  return (
    <Low name="Text and display" onClose={onClose}>
      <section className="px-[20px] pt-[14px]"><Lbl className="mb-[8px]">Theme</Lbl><Themes /></section>
      <section className="flex flex-col gap-[10px] px-[20px] pt-[16px]">
        <Top name="App text" now={`${Math.round(p.ts * 100)}%`} reset={() => app(1)} label="Reset app text to 100%" />
        <div className="flex items-center gap-[12px]"><button type="button" aria-label="Smaller app text" onClick={() => app(k - 1)} className={`${AB} text-[14px]`}>A</button><Slide name="App text size" min={0} max={6} now={k} on={app} text={`${Math.round(p.ts * 100)}%`} /><button type="button" aria-label="Larger app text" onClick={() => app(k + 1)} className={`${AB} text-[26px]`}>A</button></div>
        <p className="text-[.8125rem] leading-[1.45] text-muted">Menus, lists, cards, dictionaries and commentaries.</p>
      </section>
      {/* with two columns, ColumnOptions.tsx belongs here in place of the size and the font: that page keeps its own */}
      <section className="flex flex-col gap-[10px] px-[20px] pt-[16px]">
        <Top name="Bible text" now={p.fs} reset={() => fs(18)} label="Reset text size to 18" />
        <div className="rounded-[14px] bg-chip px-[14px] py-[12px] leading-[1.55]" style={{ fontFamily: FONTS[p.font] ?? FONTS.Literata, fontSize: p.fs }}>In the beginning was the Word, and the Word was with God.</div>
        <div className="flex items-center gap-[12px]"><button type="button" aria-label="Smaller text" onClick={() => fs(p.fs - 1)} className={`${AB} font-serif text-[.875rem]`}>A</button><Slide name="Text size" min={14} max={28} now={p.fs} on={fs} /><button type="button" aria-label="Larger text" onClick={() => fs(p.fs + 1)} className={`${AB} font-serif text-[calc(13px+.8125rem)]`}>A</button></div>
      </section>
      <section className="px-[20px] pt-[14px]"><Lbl className="mb-[8px]">Font</Lbl>
        <div role="group" aria-label="Font" className="grid grid-cols-4 gap-[8px]">{Object.keys(FONTS).map(f => <button key={f} type="button" aria-pressed={p.font === f} onClick={() => set({ font: f })} className={`flex min-w-0 flex-col items-center gap-[3px] rounded-[14px] px-[2px] py-[8px] text-[max(11px,min(.71875rem,16.1px))] font-semibold active:opacity-70 ${p.font === f ? 'bg-primary text-on-primary' : 'bg-chip'}`}><em aria-hidden="true" className="text-[23px] leading-[30px] font-normal not-italic" style={{ fontFamily: FONTS[f] }}>Ag</em><span>{f}</span></button>)}</div>
      </section>
      <section className="flex flex-col gap-[10px] pt-[16px]"><Lbl className="px-[20px]">Line spacing</Lbl>
        <div role="group" aria-label="Line spacing" className="flex gap-[8px] overflow-x-auto overflow-y-hidden px-[20px] py-[2px] [scrollbar-width:none]">{([['compact', 'Compact'], ['comfortable', 'Comfortable'], ['airy', 'Airy']] as const).map(([k, t]) => <button key={k} type="button" aria-pressed={sp === k} onClick={() => setView({ sp: k })} className={`min-h-[44px] flex-none rounded-full border px-[16px] text-[.875rem] whitespace-nowrap active:opacity-70 ${sp === k ? 'border-primary bg-primary font-semibold text-on-primary' : 'border-control bg-surface font-medium text-ink2'}`}>{t}</button>)}</div>
      </section>
      {!book && <><section className="pt-[12px]">
        <Sw name="Verse numbers" on={p.nums} flip={() => set({ nums: !p.nums })} />
        {p.theme !== 'eink' && <Sw name="Words of Jesus in red" on={p.red} flip={() => set({ red: !p.red })} />}
        <Sw name="Cross-reference markers" on={p.letters} flip={() => set({ letters: !p.letters })} />
        <Sw name="Pictures while reading" on={v.pics} flip={() => setView({ pics: !v.pics })} />
        <Sw name="Margin pencils" on={false} flip={noMargins} />
      </section>
      {/* the live app keeps these two in Settings, under Basic or Pro. They stand here until that page is in the trial */}
      <section data-extra><Sw name="Name links" note="People and places you can tap" on={v.names} flip={() => setView({ names: !v.names })} /><Sw name="Parallel passages" note="Also in Mark and Luke" on={v.par} flip={() => setView({ par: !v.par })} /></section></>}
    </Low>
  )
}

export function LinksSheet({ at, v, go, onClose }: { at: number; v: number; go: Go; onClose: () => void }) {
  const { b, c } = CHAPTERS[at], { ver } = useStore('prefs'), X = useData<Xref>(xrefFile(b))?.[`${c}:${v}`] ?? []
  return <Sheet title={`Cross-references · ${bookName(b, ver)} ${c}:${v}`} onClose={onClose}><div className="flex flex-col gap-2">{X.map((x, k) => <Link key={k} x={x} open={() => { onClose(); go({ b: x[0], c: x[1], v: x[2] }, true) }} />)}</div></Sheet>
}
function Link({ x, open }: { x: number[]; open: () => void }) { // [book, chapter, verse] and, for a range, [end chapter, end verse]
  const { ver } = useStore('prefs'), [b, c, v, c2, v2] = x, T = useData<Text>(textFile(ver, b)), end = c2 === undefined ? '' : c2 === c ? `–${v2}` : `–${c2}:${v2}`
  const t = T?.[c]?.slice(v - 1, c2 === c && v2 ? v2 : v).filter(Boolean).join(' ')
  return <button type="button" onClick={open} className="card p-4"><span className="block text-[.9375rem] font-semibold">{bookName(b, ver)} {c}:{v}{end}</span><span lang={LANG[ver] ?? 'en'} className="mt-1 line-clamp-4 font-serif text-[1rem] leading-[1.55]">{t ?? 'Loading…'}</span></button>
}
