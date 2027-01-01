import { Fragment, createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import type { Go } from '../App'
import { BOOKS, LANG, bookName, gap, textFile, type Text } from '../lib/bible'
import { isBad, useData } from '../lib/data'
import { opened, peek, peekBack, peekClose, shuts, usePeek, type At } from '../lib/nav'
import { useStore } from '../lib/store'
import { useDock } from '../lib/wide'
import { doc } from '../notes/plain'
import type { Note } from '../notes/db'
import { Icon } from '../ui/Icon'
import { beside, Low } from '../ui/Low'
import { calm } from '../ui/move'
import { ART_FILES, artOf, failed, licence, retry, useFile, type Art, type Ent, type Ents } from './data'
import { link, parse, type Para, type Seg } from './text'

export type Do = { go: Go; note: (x: Partial<Note>) => void }
export const Acts = createContext<Do>({ go: () => {}, note: () => {} })
// open the Bible at a passage: the drawer goes first
export function useGo() { const { go } = useContext(Acts); return useCallback((b: number, c: number, v = 1, flash = true) => { peekClose(true); go({ b, c, v }, flash) }, [go]) }
export function useNote() { const { note } = useContext(Acts); return useCallback((b: number, c: number, v?: number | string) => { peekClose(true); note({ ref: `${BOOKS[b][0]} ${c}${v ? `:${v}` : ''}`, book: BOOKS[b][0], kind: 'verse', method: 'Verse note' }) }, [note]) }

// What a drawer remembers while another one stands on top of it: its tab, what was opened, where it was scrolled to
const kept = new WeakMap<At, Record<string, unknown>>()
export const Here = createContext<At>({ kind: 'study', b: 0, c: 1 })
// what a drawer has open now: the verse and the tab of Study
export const keptOf = (at: At) => kept.get(at) ?? {}
export function tellNext(at: At, x: Record<string, unknown>): At { kept.set(at, x); return at }
export function useKept<T>(k: string, first: T): [T, (x: T) => void] {
  const at = useContext(Here), bag = kept.get(at) ?? {}, [v, set] = useState<T>(() => k in bag ? bag[k] as T : first)
  return [v, useCallback((x: T) => { kept.set(at, { ...kept.get(at), [k]: x }); set(() => x) }, [at, k])]
}

// ---------- the drawer. Opening another thing slides it in from the right, Back slides the one before in from the left; only the first one rises
let up = 0, trail: At[] = []
const Grip = ({ shut, children }: { shut: () => void; children: ReactNode }) => { useEffect(() => shuts(shut), [shut]); return <Shut value={shut}>{children}</Shut> }
const gone = () => peekClose()
// From Study, and with a word or a list of verses in it, a drawer stands at 88% of the screen, or at half of it after a tap on its top; any other is as tall as what it holds, up to most, and up to 88% after that tap (lkView in the live app)
let tapped = false
export function Drawer({ at, name, most = 64, children }: { at: At; name: string; most?: number; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null), body = useRef<HTMLDivElement>(null), dock = useDock()
  const [dir] = useState(() => { if (!up) { trail = [...opened()]; return 0 } const i = trail.indexOf(at); if (i >= 0) { trail.length = i + 1; return -1 } trail.push(at); return 1 })
  // counted as long as it stands: the one that follows it slides in, only the first rises
  useLayoutEffect(() => { up++; if (dir && !calm()) body.current!.animate([{ transform: `translateX(${dir * 100}%)` }, { transform: 'none' }], { duration: 320, easing: 'cubic-bezier(.32,.72,0,1)' }); return () => { up-- } }, [dir])
  const own = at.kind === 'study', [big] = useState(() => opened().some(x => x.kind === 'study' || x.kind === 'more' || x.kind === 'word' || (x.kind === 'verse' && !!x.walk && x.walk.kind !== 'result')))
  const [tap, setTap] = useState(() => trail.length > 1 && tapped), long = big ? !tap : tap, size = own ? {} : { grab: { name: `Make the drawer ${long ? 'shorter' : 'taller'}`, go: () => { tapped = !tap; setTap(!tap) } }, fit: !big, max: big ? tap ? 50 : 88 : tap && most === 64 ? 88 : most }
  return (
    <Here value={at}>
      <Low key={String(dock)} name={name} box={ref} tall dock={dock ? 'right' : undefined} {...size} still={!!dir} hold={false} esc={trail.length > 1 ? peekBack : undefined} onClose={gone} head={shut => <div ref={body} className="flex min-h-0 flex-auto flex-col leading-[normal]"><Grip shut={shut}>{children}</Grip></div>}>{null}</Low>
    </Here>
  )
}
const Shut = createContext(() => {})
// what each open drawer is called: the way back to it says so
const called = new WeakMap<At, string>()
// name: what the way back to this drawer says; way: a way back inside this drawer; big: the title as it is drawn, when it is more than words
export function Head({ title, sub, big, name, way, children }: { title: ReactNode; sub?: ReactNode; big?: ReactNode; name?: string; way?: { l: string; go: () => void }; children?: ReactNode }) {
  const p = usePeek(), at = useContext(Here), close = useContext(Shut), u = p?.under, to = way?.l ?? (!u ? '' : u.kind === 'study' ? 'Study' : called.get(u) || 'Back')
  called.set(at, name ?? (typeof title === 'string' ? title : ''))
  return (
    <header className="flex-none touch-none select-none">
      {(way || p?.deep) && <button type="button" className="relative mb-[-4px] ml-[8px] flex min-h-[36px] max-w-[calc(100%-16px)] items-center gap-[2px] px-[12px] text-[.875rem] font-semibold text-link after:absolute after:inset-x-0 after:-top-[4px] after:-bottom-[4px] after:content-['']" aria-label={`Back to ${to}`} onClick={way?.go ?? peekBack}><Icon n="back" size={20} w={2} /><span className="truncate">{to}</span></button>}
      <div className="flex min-h-[48px] items-center pr-[8px] pl-[20px] tl:py-[6px] txl:py-[6px]">
        <div className={`min-w-0 flex-1 ${at.kind === 'study' ? 'py-[2px]' : ''}`}><h2 className={big ? 'flex flex-wrap items-baseline gap-x-[12px]' : 'font-serif text-[min(1.25rem,29px)] font-semibold [overflow-wrap:anywhere] tl:leading-[1.2] txl:leading-[1.2]'}>{big ?? title}</h2>{sub && <p className="mt-[1px] text-[min(.84375rem,19.575px)] text-muted">{sub}</p>}</div>
        {children}<button type="button" className="icb" aria-label={name === 'Study' ? 'Close study' : 'Close'} onClick={close}><Icon n="close" /></button>
      </div>
    </header>
  )
}
// the part that scrolls; Back brings it to where it was. k: what it shows, so another tab starts at its top. flush: no space above it. pinned: a button stays under it
export function Body({ children, k = '', flush, pinned }: { children: ReactNode; k?: string; flush?: boolean; pinned?: boolean }) {
  const ref = useRef<HTMLDivElement>(null), at = useContext(Here)
  useLayoutEffect(() => {
    const e = ref.current!, key = 'top' + k, d = e.closest('dialog')!
    if (!d.open) { if (d.dataset.dock) beside(d); else d.showModal() } // a closed drawer can't be scrolled, and this runs before the drawer's own effect
    e.scrollTop = (kept.get(at)?.[key] as number) ?? 0
    const on = () => { kept.set(at, { ...kept.get(at), [key]: e.scrollTop }) }
    e.addEventListener('scroll', on, { passive: true }); return () => e.removeEventListener('scroll', on)
  }, [at, k])
  return <div ref={ref} tabIndex={0} role="group" aria-label="Details" className={`min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 ${flush ? '' : 'pt-1'} ${pinned ? '' : 'pb-[calc(24px+env(safe-area-inset-bottom))]'} outline-none`}>{children}</div>
}
// the row of tabs, as in the live app (.tbw): a fade and an arrow on each side that has more tabs, and the chosen tab kept in view
export function Tabs<T extends string>({ list, now, on, name }: { list: [T, string][]; now: T; on: (k: T) => void; name: string }) {
  const ref = useRef<HTMLDivElement>(null), [lr, setLr] = useState([false, false])
  useLayoutEffect(() => { const r = ref.current, b = r?.querySelector<HTMLElement>('[aria-pressed=true]'); if (!r || !b) return; const x = b.offsetLeft - r.offsetLeft, pad = 44; if (x < r.scrollLeft + pad || x + b.offsetWidth > r.scrollLeft + r.clientWidth - pad) r.scrollLeft = Math.max(0, x - pad) }, [now, list.length])
  useEffect(() => {
    const r = ref.current; if (!r) return
    const f = () => { const x = r.scrollLeft, l = x > 4, m = x + r.clientWidth < r.scrollWidth - 4; setLr(o => o[0] === l && o[1] === m ? o : [l, m]) }
    f(); r.addEventListener('scroll', f, { passive: true }); const o = new ResizeObserver(f); o.observe(r); return () => { r.removeEventListener('scroll', f); o.disconnect() }
  }, [list.length])
  if (list.length < 2) return null
  const step = (d: number) => { const r = ref.current!; r.scrollBy({ left: d * Math.max(120, r.clientWidth * .7), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }) }
  const fade = 'pointer-events-none absolute top-0 bottom-px z-1 w-[64px] from-surface from-45% to-transparent'
  const arrow = 'absolute top-1/2 z-2 flex h-[36px] w-[36px] -translate-y-1/2 items-center justify-center rounded-[18px] border border-line bg-surface text-ink shadow-[0_2px_6px_rgba(0,0,0,.12)] after:absolute after:-inset-[4px] after:content-[\'\']'
  return <div className="relative flex-none">
    {lr[0] && <><span aria-hidden="true" className={`${fade} left-0 bg-linear-to-r`} /><button type="button" aria-label="Earlier tabs" className={`${arrow} left-[4px]`} onClick={() => step(-1)}><Icon n="back" size={18} /></button></>}
    <div ref={ref} data-slide role="group" aria-label={name} className="flex gap-[2px] overflow-x-auto overflow-y-hidden px-[10px] [scrollbar-width:none]">{list.map(([k, t]) => <button key={k} type="button" aria-pressed={k === now} onClick={() => on(k)} className={`relative my-[4px] min-h-[36px] flex-none rounded-[18px] px-[14px] text-[.875rem] leading-[normal] whitespace-nowrap after:absolute after:inset-x-0 after:-inset-y-[5px] after:content-[''] ${k === now ? 'bg-tint font-semibold text-primary' : 'font-medium text-muted'}`}>{t}</button>)}</div>
    {lr[1] && <><span aria-hidden="true" className={`${fade} right-0 bg-linear-to-l`} /><button type="button" aria-label="More tabs" className={`${arrow} right-[4px]`} onClick={() => step(1)}><Icon n="next" size={18} /></button></>}
  </div>
}
// sm: the smaller one of the live app (.seg.sm), with the one not chosen in grey
export function Seg2<T extends string>({ list, now, on, name, sm }: { list: [T, string][]; now: T; on: (k: T) => void; name: string; sm?: boolean }) {
  if (sm) return <div data-slide role="group" aria-label={name} className="inline-flex max-w-full flex-wrap gap-[2px] rounded-[24px] bg-chip p-[3px] leading-[normal]">{list.map(([k, t]) => <button key={k} type="button" aria-pressed={now === k} onClick={() => on(k)} className={`min-h-[36px] flex-none rounded-full px-[14px] text-center text-[.84375rem] font-semibold whitespace-nowrap ${now === k ? 'bg-surface text-ink shadow-1' : 'text-muted'}`}>{t}</button>)}</div>
  return <div data-slide role="group" aria-label={name} className="inline-flex max-w-full flex-wrap rounded-[26px] bg-chip p-1">{list.map(([k, t]) => <button key={k} type="button" aria-pressed={now === k} onClick={() => on(k)} className={`min-h-11 rounded-full px-4 text-center text-[.875rem] font-semibold ${now === k ? 'bg-surface shadow-1' : ''}`}>{t}</button>)}</div>
}
export const Chip = ({ on, go, children, label }: { on?: boolean; go: () => void; children: ReactNode; label?: string }) => <button type="button" aria-label={label} aria-pressed={on} onClick={go} className={`min-h-11 flex-none rounded-full border px-4 text-[.875rem] font-semibold ${on ? 'border-ink bg-ink text-bg' : 'border-control bg-surface'}`}>{children}</button>
// a heading comes right under the name of what it is in: 3 in a drawer, whose name is an h2, and 2 on a page, whose name is the h1
export const Level = createContext<2 | 3>(3)
export function H({ children }: { children: ReactNode }) { const T = useContext(Level) === 2 ? 'h2' : 'h3'; return <T className="mt-5 mb-1.5 text-[.875rem] font-semibold text-muted first:mt-2">{children}</T> }
export const Credit = ({ children }: { children: ReactNode }) => <p className="mt-5 text-[.75rem] leading-relaxed text-muted">{children}</p>
export const Msg = ({ children }: { children: ReactNode }) => <p role="status" className="py-4 text-[.9375rem] text-muted">{children}</p>
export function Fail({ what, go }: { what: string; go: () => void }) { return <div className="card my-3 p-4 text-[.9375rem]"><p>{what} couldn’t be loaded. Check your internet, then try again.</p><button type="button" className="btn mt-3 bg-primary text-on-primary" onClick={go}>Try again</button></div> }
// waiting for a file, or it can't be had
export const Wait = ({ f, what }: { f: string | null; what: string }) => f && failed(f) ? <Fail what={what} go={() => retry(f)} /> : <Msg>Loading…</Msg>
export const More = ({ n, go }: { n: string; go: () => void }) => <button type="button" className="btn mt-2 w-full bg-chip" onClick={go}>{n}</button>

// a row of a list: a picture or its place, the name, a line about it, and a note at the right
export function Line({ t, s, r, pic, icon, round, go, dim }: { t: ReactNode; s?: ReactNode; r?: string; pic?: string; icon?: ReactNode; round?: boolean; go: () => void; dim?: boolean }) {
  return (
    <button type="button" onClick={go} className="-mx-2 flex min-h-14 w-[calc(100%+16px)] items-center gap-3 rounded-2xl px-2 py-2.5">
      {(pic || icon) && <span className={`flex h-12 w-12 flex-none items-center justify-center overflow-hidden bg-chip text-muted ${round ? 'rounded-full' : 'rounded-xl'}`}>{pic ? <Img src={pic} alt="" className="h-full w-full object-cover" /> : icon}</span>}
      <span className="min-w-0 flex-1"><span className={`block text-[.9375rem] font-semibold ${dim ? 'text-ink2' : ''}`}>{t}</span>{s && <span className="line-clamp-3 text-[.8125rem] leading-snug text-muted">{s}</span>}</span>
      {r && <span className="max-w-24 flex-none text-right text-[.8125rem] text-muted">{r}</span>}<span className="flex-none text-muted"><Icon n="next" size={18} /></span>
    </button>
  )
}
export function Img({ src, alt, className, style }: { src: string; alt: string; className?: string; style?: React.CSSProperties }) { // a picture that can't be loaded leaves its place empty, never a broken sign
  const [bad, setBad] = useState(''); return bad === src ? null : <img src={src} alt={alt} loading="lazy" decoding="async" className={`pic ${className ?? ''}`} style={style} onError={() => setBad(src)} />
}
export const Person = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="8" r="4" /><path d="M4.500 20c1-4 4-5.500 7.500-5.500s6.500 1.500 7.500 5.500" /></svg>
export const Pin = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true"><path d="M12 21s7-6.200 7-11.500a7 7 0 0 0-14 0C5 14.800 12 21 12 21z" /><circle cx="12" cy="9.500" r="2.500" /></svg>
export const Clock = () => <Icon n="plan" />
export const iconOf = (k: Ent['kind']) => k === 'person' ? <Person /> : k === 'place' ? <Pin /> : <Clock />
// the picture lists, loaded once a list of people or places shows
export function useArt() { for (const f of ART_FILES) useFile(f); return artOf } // the list never changes, so the order of hooks doesn't either
export function EntLine({ f, r }: { f: Ent; r?: string }) { const art = useArt()(f); return <Line t={f.name} s={f.who} r={r} round={f.kind === 'person'} pic={art?.face} icon={iconOf(f.kind)} go={() => peek({ kind: f.kind, id: f.id })} /> }
export function Picture({ a, name }: { a: Art; name: string }) {
  return (
    <figure className="mb-3">
      <Img src={a.src} alt={a.alt || `${name}, as pictured by ${a.by}`} className="h-52 w-full rounded-2xl bg-chip object-cover" style={{ objectPosition: a.y != null ? `center ${a.y}%` : 'center 25%' }} />
      <figcaption className="mt-1.5 text-[.75rem] leading-relaxed text-muted">{a.by} · <a className="underline underline-offset-2" href={licence(a.lic)} target="_blank" rel="noopener noreferrer">{a.lic}</a> · <a className="underline underline-offset-2" href={a.page} target="_blank" rel="noopener noreferrer">{a.page.includes('commons.wikimedia') ? 'Wikimedia Commons' : 'Source'}</a> · {a.note}{a.ai ? ' · made with AI' : ''}</figcaption>
    </figure>
  )
}

// ---------- text with links
export function Segs({ l }: { l: Seg[] }) {
  return <>{l.map((s, i) => s.to ? <button key={i} type="button" className={`lk ${s.k === 'ref' ? 'lr' : ''}`} onClick={() => peek(s.to!)}>{s.t}</button> : s.k === 'note' ? <span key={i} className="rounded-md bg-chip px-1.5 text-[.85em] text-muted">{s.t}</span> : <span key={i}>{s.t}</span>)}</>
}
export function Paras({ l, clamp, figs }: { l: Para[]; clamp?: boolean; figs?: ReactNode[] }) { // figs: pictures between the paragraphs, one after each; the last paragraph gets the rest
  if (figs?.length) { const T = l.filter(p => p.k !== 'h' && p.k !== 'h2'); return <>{l.map((p, i) => { const n = T.indexOf(p); return <Fragment key={i}><Paras l={[p]} />{n >= 0 && (n === T.length - 1 ? figs.slice(n) : figs.slice(n, n + 1))}</Fragment> })}</> }
  const T = useContext(Level) === 2 ? 'h3' : 'h4'
  return <div className={`text-[.9375rem] leading-[1.6] ${clamp ? 'line-clamp-5' : ''}`}>{l.map((p, i) => p.k === 'h' || p.k === 'h2'
    ? <T key={i} className={`mt-4 mb-1 font-semibold ${p.k === 'h' ? 'text-[1.0625rem]' : ''}`}><Segs l={p.segs} /></T>
    : <p key={i} className={`mb-2.5 ${p.k === 'li' || p.k === 'on' ? 'relative pl-5' : ''}`}>{p.k === 'li' && <span className="absolute left-0 text-muted" aria-hidden={!p.n}>{p.n ? `${p.n}.` : '•'}</span>}<Segs l={p.segs} /></p>)}</div>
}
// HTML of a commentary, already cleaned: verses and names in it open their drawer
export const ChapterNames = createContext<Map<string, Ent> | undefined>(undefined)
export function Html({ html, E }: { html: string; E: Ents | null }) {
  const here = useContext(ChapterNames)
  const [fn, setFn] = useState('')
  const out = useMemo(() => {
    const d = doc(html), at = new Map<string, At>(); let n = 0
    const tap = (a: Element, to: At, k: string) => { const id = String(n++); at.set(id, to); a.setAttribute('data-at', id); a.setAttribute('role', 'button'); a.setAttribute('tabindex', '0'); a.className = 'lk ' + k }
    d.querySelectorAll('a').forEach(a => { const r = a.getAttribute('data-ref'), h = a.getAttribute('data-h'), to = r ? parse(r) : null; a.removeAttribute('href'); if (to) tap(a, to, 'lr'); else if (h) { a.setAttribute('role', 'button'); a.setAttribute('tabindex', '0'); a.setAttribute('aria-label', `Note ${a.textContent}`); a.className = 'lk' } })
    const w = document.createTreeWalker(d, NodeFilter.SHOW_TEXT), T: globalThis.Text[] = []; while (w.nextNode()) { const x = w.currentNode as globalThis.Text; if (!x.parentElement?.closest('a,h4,.nolk')) T.push(x) }
    link(E, T.map(x => x.data), { here }, false).forEach((l, i) => { if (!l.some(s => s.to)) return; T[i].replaceWith(...l.map(s => { if (!s.to) return document.createTextNode(s.t); const a = document.createElement('a'); a.textContent = s.t; tap(a, s.to, s.k === 'ref' ? 'lr' : ''); return a })) })
    return { html: d.innerHTML, at }
  }, [html, E, here])
  const tap = (e: React.MouseEvent | React.KeyboardEvent) => { const a = (e.target as Element).closest('a'); if (!a) return; e.preventDefault(); e.stopPropagation(); const to = out.at.get(a.dataset.at ?? ''); if (to) peek(to); else if (a.dataset.h) setFn(fn === a.dataset.h ? '' : a.dataset.h) }
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => { box.current!.innerHTML = out.html }, [out]) // set once: a redraw must not take a selection away
  return <><div ref={box} className="cm" onClick={tap} onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') tap(e) }} />{fn && <p role="status" className="mt-2 rounded-xl bg-chip p-3 text-[.875rem] leading-relaxed">{doc(fn).textContent}</p>}</>
}

// ---------- verses
export function useVerse(b: number, c: number, v: number, z = v): { t: string | null; ver: string } {
  const { ver } = useStore('prefs'), f = textFile(ver, b), A = useData<Text>(f)?.[c]
  if (!A) return { t: isBad(f) ? 'This verse couldn’t be loaded.' : null, ver }
  if (!v) return { t: A[0] ?? '', ver }
  const n = Math.min(z, v + 2)
  return { t: A.slice(v - 1, n).filter(Boolean).join(' ') + (z > n ? ' …' : '') || gap(ver, A, v - 1), ver }
}
export function VerseLine({ r, note, dim, tight, go }: { r: number[]; note?: string; dim?: boolean; tight?: boolean; go?: () => void }) { // [book, chapter, verse] and, for a range, the last verse, or its chapter and verse
  const [b, c, v] = r, cross = r.length > 4 && r[3] !== c, z = r.length > 4 ? cross ? v + 2 : r[4] : r[3] && r[3] > v ? r[3] : v, { t, ver } = useVerse(b, c, v, z)
  const ref = `${bookName(b, ver)} ${c}${v ? `:${v}` : ''}${cross ? `–${r[3]}:${r[4]}` : z > v ? `–${z}` : ''}`
  return (
    <button type="button" onClick={go ?? (() => peek(v ? { kind: 'verse', b, c, v, ...(z > v ? { z } : {}) } : { kind: 'study', b, c }))} className="-mx-2 block w-[calc(100%+16px)] rounded-2xl px-2 py-2.5">
      <span className="flex items-center justify-between text-[.875rem] font-semibold text-ref"><span>{ref}{note && <span className="font-normal text-muted"> · {note}</span>}</span><span className="text-muted"><Icon n="next" size={18} /></span></span>
      <span lang={LANG[ver] ?? 'en'} className={`mt-0.5 font-serif ${tight ? 'line-clamp-2 text-[.9375rem] leading-[1.5]' : 'line-clamp-3 text-[1rem] leading-[1.55]'} ${dim ? 'text-ink2' : ''}`}>{t ?? 'Loading…'}</span>
    </button>
  )
}
export function VerseList({ l, step = 30 }: { l: number[][]; step?: number }) { const [n, setN] = useKept('n' + l.length, step); return <>{l.slice(0, n).map((r, i) => <VerseLine key={i} r={r} />)}{l.length > n && <More n={`Show more (${(l.length - n).toLocaleString('en-US')} left)`} go={() => setN(n + 60)} />}</> }

