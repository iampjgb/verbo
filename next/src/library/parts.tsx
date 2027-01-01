import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { Choice, IB, Ic } from '../menu/frame'
import { Icon } from '../ui/Icon'
import gen from './gen.json'
import { isBad, retry } from './files'
import { TabsSq } from '../tabs/Square'

const G: Record<string, string> = {
  grid: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z', list: 'M4 6h16M4 12h16M4 18h16', aa: 'M2.500 18 8 5l5.500 13M4.600 13.500h6.800M14 18l3.500-8.500L21 18M15.200 15.300h4.600',
  dict: 'M5 4h12a2 2 0 0 1 2 2v14H7a2 2 0 0 1-2-2zM5 18a2 2 0 0 1 2-2h12M9 8h6M9 11h4', map: 'M9 4 3 6.500v13.500L9 17.500l6 2.500 6-2.500V4l-6 2.500zM9 4v13.500M15 6.500V20', tag: 'M3 12V4h8l10 10-8 8zM7.500 7.500h.01', intro: 'M4 5h7v14H4zM13 5h7v14h-7zM6.500 9h2M6.500 12h2M15.500 9h2M15.500 12h2', search: 'M18 11a7 7 0 1 1-14 0 7 7 0 0 1 14 0zM20 20l-3.500-3.500',
}
export const Glyph = ({ n, size = 22 }: { n: string; size?: number }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="flex-none"><path d={G[n] ?? n} /></svg>

// ---- covers, drawn as in the live app (covBg, genBg) ----
type Cov = { label: string; c1: string; c2: string; g: string }
const COV = gen.cov as unknown as Record<string, Cov>, made = new Map<string, CSSProperties>()
function paint(id: string, title: string): CSSProperties {
  const had = made.get(id)
  if (had) return had
  let c = COV[id]
  if (!c) { let h = 0; for (let i = 0; i < title.length; i++) h = (h * 31 + title.charCodeAt(i)) % 360; c = { label: 'Classic', c1: `hsl(${h},45%,22%)`, c2: `hsl(${h},40%,38%)`, g: '<path d="M62 92h76v76H62z M62 92q38 16 76 0" stroke="#D9B65C" fill="none" stroke-width="1.6"/>' } }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 300" preserveAspectRatio="xMidYMid slice"><rect x="9" y="9" width="182" height="282" fill="none" stroke="#D9B65C" stroke-width="1.6" opacity=".9"/><rect x="15" y="15" width="170" height="270" fill="none" stroke="#D9B65C" stroke-width=".6" opacity=".7"/>${c.g}</svg>`
  const s = { background: `url('data:image/svg+xml,${encodeURIComponent(svg).replace(/'/g, '%27')}') center/100% 100% no-repeat, radial-gradient(120% 90% at 30% 10%,${c.c2},${c.c1})` }
  made.set(id, s); return s
}
export const Cover = ({ id, title, short }: { id: string; title: string; short?: string }) => <span aria-hidden="true" className="cov pic" style={paint(id, title)}><i className="s" /><span className="l">{COV[id]?.label ?? 'Classic'}</span><span className="t">{short ?? title}</span></span>

// ---- pages of the Library: the live app's page. Boxes in px, letters in rem, as in the menu (../menu/frame) ----
const tops = new Map<string, number>()
// line: a long title stays on one line
export const Head = ({ title, back, tool, line }: { title: ReactNode; back: () => void; tool?: ReactNode; line?: boolean }) => (
  <header className="z-6 flex min-h-[calc(60px+env(safe-area-inset-top))] flex-none items-center gap-[2px] bg-bg px-[6px] pt-[calc(4px+env(safe-area-inset-top))] pb-[4px] leading-[normal]">
    <button type="button" className={IB} aria-label="Back" onClick={back}><Ic n="back" /></button><h1 className={`min-w-0 flex-1 font-serif font-semibold ${line ? 'truncate text-[calc(20px*min(var(--ts),1.45))]' : 'text-[calc(19px*min(var(--ts),1.45))] txl:leading-[1.2]'}`}>{title}</h1>{tool}
    <TabsSq />
  </header>
)
export const PAGE = 'box absolute inset-0 mx-auto flex max-w-[540px] flex-col bg-bg leading-[normal] wm:max-w-[820px] wl:max-w-[820px] ls:max-w-none ls:px-[max(env(safe-area-inset-left),calc((100vw-760px)/2))]'
// top: stays above what scrolls. side: the strip of letters. gap: between the parts
// pin: stays under the header while the rest goes by
export function Page({ title, back, children, top, pin, id, tool, side, gap = 'gap-[16px]', body = 'pt-[16px]' }: { side?: ReactNode; pin?: ReactNode; body?: string; title: ReactNode; back: () => void; children: ReactNode; top?: ReactNode; id: string; tool?: ReactNode; gap?: string }) {
  const ref = useScroll(id)
  return (
    <div className={PAGE}>
      <Head title={title} back={back} tool={tool} />{top}
      <div ref={ref} data-body className={`relative flex min-h-0 flex-1 flex-col overflow-x-hidden overflow-y-auto pl-[20px] ${side ? 'pr-[40px]' : 'pr-[20px]'} pb-[calc(32px+env(safe-area-inset-bottom))] *:flex-none ${gap} ${body}`}>{pin && <Pin>{pin}</Pin>}{children}</div>{side}
    </div>
  )
}
// low: starts further down on the page
export const Pin = ({ children, low }: { children: ReactNode; low?: boolean }) => <div className={`sticky -top-[16px] z-3 -mx-[20px] flex flex-col gap-[10px] bg-bg px-[20px] pb-[8px] ${low ? 'pt-[8px]' : '-mt-[16px] pt-[12px]'}`}>{children}</div>
// a page keeps its scroll place until the app is closed. key: a page that shows something else starts at its top
export function useScroll(key: string) {
  const ref = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const e = ref.current!, want = tops.get(key) ?? 0
    e.scrollTop = want
    // what the page shows can still be loading: try again until the place is there, or a finger takes over
    let t = 0, n = 0; const stop = () => clearInterval(t)
    if (want && e.scrollTop < want - 2) { t = window.setInterval(() => { e.scrollTop = want; if (e.scrollTop >= want - 2 || ++n > 60) stop() }, 40); e.addEventListener('pointerdown', stop, { once: true }); e.addEventListener('wheel', stop, { once: true }) }
    const on = () => tops.set(key, t && n <= 60 && e.scrollTop < want - 2 ? want : e.scrollTop)
    e.addEventListener('scroll', on, { passive: true })
    return () => { e.removeEventListener('scroll', on); stop() }
  }, [key])
  return ref
}
// what a page of lists remembers until the app is closed: the words typed, the letter, the filter
const kept = new Map<string, unknown>()
// what a page keeps, set before it opens (Search opens a month, a letter or a number this way)
export const keep = (key: string, x: unknown) => { kept.set(key, x) }
export function useKept<T>(key: string, first: T): [T, (x: T) => void] { const [v, set] = useState<T>(() => (kept.get(key) as T) ?? first); return [v, x => { kept.set(key, x); set(x) }] }

// a long list is drawn in parts: more rows as the end comes near
export function Steps<T>({ list, row, id, first = 40 }: { list: T[]; row: (x: T, i: number) => ReactNode; id: string; first?: number }) {
  const [n, setN] = useKept('n:' + id, first), end = useRef<HTMLLIElement>(null), more = list.length > n
  useEffect(() => { if (!more || !end.current) return; const o = new IntersectionObserver(x => { if (x.some(y => y.isIntersecting)) setN(n + 80) }, { rootMargin: '900px' }); o.observe(end.current); return () => o.disconnect() }, [more, n])
  return <ul>{list.slice(0, n).map(row)}{more && <li ref={end} aria-hidden="true" className="h-10" />}</ul>
}
// the box to type in, with its magnifier and a cross that empties it
export const Find = ({ q, set, hint, className = 'min-h-[48px] rounded-[14px]' }: { q: string; set: (q: string) => void; hint: string; className?: string }) => (
  <div className={`flex flex-none items-center gap-[8px] border border-control bg-chip px-[12px] text-muted has-[input:focus-visible]:shadow-[0_0_0_2px_var(--primary)] ${className}`}>
    <Magnifier size={18} />
    <input type="search" value={q} onChange={e => set(e.target.value)} aria-label={hint} placeholder={hint} autoComplete="off" autoCorrect="off" className="min-h-[44px] w-0 min-w-0 flex-1 bg-transparent px-[2px] py-px text-[max(16px,1rem)] text-ink outline-none placeholder:text-hint placeholder:opacity-100 [&::-webkit-search-cancel-button]:hidden [&::-webkit-search-decoration]:hidden" />
    {q && <button type="button" aria-label="Clear" onClick={() => set('')} className="-mr-[10px] flex h-[44px] w-[44px] flex-none items-center justify-center"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M7 7l10 10M17 7 7 17" /></svg></button>}
  </div>
)
export const Magnifier = ({ size = 18 }: { size?: number }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="flex-none tl:[zoom:1.15] txl:[zoom:1.3]"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
// a row that goes sideways: it fades and shows a round arrow where there is more
// plain: without the arrows and the fade
export function Strip({ name, children, now, className = '', role = 'group', plain, slide }: { slide?: string; plain?: boolean; name: string; children: ReactNode; now?: unknown; className?: string; role?: string }) {
  const ref = useRef<HTMLDivElement>(null), [at, setAt] = useState(''), [l, r] = [at.includes('l'), at.includes('r')]
  const see = () => { const e = ref.current; if (e) setAt((e.scrollLeft > 4 ? 'l' : '') + (e.scrollLeft + e.clientWidth < e.scrollWidth - 4 ? 'r' : '')) }
  useEffect(() => { const e = ref.current!, o = new ResizeObserver(see); o.observe(e); see(); return () => o.disconnect() }, [])
  useEffect(() => { const e = ref.current!, c = e.querySelector<HTMLElement>('[aria-pressed=true]'); if (c) { const p = e.getBoundingClientRect(), q = c.getBoundingClientRect(); const x = Math.max(0, Math.min(e.scrollWidth - e.clientWidth, e.scrollLeft + q.left - p.left - (e.clientWidth - c.offsetWidth) / 2)); if (Math.abs(x - e.scrollLeft) >= 3) e.scrollLeft = x } see() }, [now])
  const step = (d: number) => { const e = ref.current!; e.scrollBy({ left: d * Math.max(140, e.clientWidth * .65), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }) }
  const side = (on: boolean, d: number) => on && !plain && <button type="button" tabIndex={-1} aria-label={d < 0 ? 'Earlier filters' : 'More filters'} onClick={() => step(d)} className={`absolute top-1/2 z-2 flex h-[36px] w-[36px] -translate-y-1/2 items-center justify-center rounded-[18px] border border-line bg-surface text-ink shadow-[0_2px_6px_rgba(0,0,0,.12)] after:absolute after:-inset-[5px] after:content-[''] ${d < 0 ? 'left-[4px]' : 'right-[4px]'}`}><Ic n={d < 0 ? 'back' : 'next'} size={18} zoom /></button>
  const mask = plain ? undefined : l && r ? 'linear-gradient(90deg,transparent 18px,#000 66px,#000 calc(100% - 66px),transparent calc(100% - 18px))' : l ? 'linear-gradient(90deg,transparent 18px,#000 66px)' : r ? 'linear-gradient(270deg,transparent 18px,#000 66px)' : undefined
  return <div className="relative min-w-0 flex-none">{side(l, -1)}<div ref={ref} data-slide={slide} role={role} aria-label={name} onScroll={see} style={{ maskImage: mask, WebkitMaskImage: mask }} className={`row0 flex gap-[8px] overflow-x-auto overflow-y-hidden ${className}`}>{children}</div>{side(r, 1)}</div>
}
export function Chips<T extends string>({ name, list, now, on, className = '-mx-[20px] px-[20px]' }: { name: string; list: [T, string][]; now: T; on: (x: T) => void; className?: string }) {
  return <Strip name={name} now={now} slide="chips" className={className}>{list.map(([k, t]) => <Pick key={k} on={k === now} go={() => on(k)}>{t}</Pick>)}</Strip>
}
export const Pick = ({ on, go, children, className = '' }: { on: boolean; go: () => void; children: ReactNode; className?: string }) => <button type="button" aria-pressed={on} onClick={go} className={`min-h-[44px] flex-none rounded-full border px-[16px] text-center text-[.875rem] whitespace-nowrap active:opacity-70 ${on ? 'border-primary bg-primary font-semibold text-on-primary' : 'border-control bg-surface font-medium'} ${className}`}>{children}</button>
// equal parts in one bar, as wide as the page. plain: the open one on the colour of a card
export const Seg = <T extends string>({ name, list, now, on, plain }: { name: string; list: [T, string][]; now: T; on: (k: T) => void; plain?: boolean }) => <div data-slide role="group" aria-label={name} className="flex flex-none gap-[4px] rounded-full bg-chip p-[4px] tm:overflow-x-auto tl:overflow-x-auto txl:overflow-x-auto">{list.map(([k, t]) => <button key={k} type="button" aria-pressed={k === now} onClick={() => on(k)} className={`relative min-h-[40px] flex-1 rounded-full px-[6px] text-center text-[.875rem] font-semibold after:absolute after:-inset-x-[2px] after:-inset-y-[4px] after:content-[''] active:opacity-70 tm:flex-[1_0_auto] tm:whitespace-nowrap tl:flex-[1_0_auto] tl:whitespace-nowrap txl:flex-[1_0_auto] txl:whitespace-nowrap ${k === now ? `${plain ? 'bg-surface' : 'bg-raised'} text-ink shadow-1` : plain ? 'text-ink2' : 'text-muted'}`}>{t}</button>)}</div>
// the parts of a long page, the open one underlined; c: how many there are
export const Tabs = <T extends string>({ list, now, on }: { list: [T, string, number][]; now: T; on: (k: T) => void }) => <div role="group" aria-label="Sections" className="flex flex-wrap overflow-hidden pb-px line-b select-none">{list.map(([k, t, n]) => <button key={k} type="button" aria-pressed={k === now} onClick={() => on(k)} className={`relative min-h-[44px] min-w-auto flex-[1_1_0] py-[8px] text-center text-[.9375rem] whitespace-nowrap active:opacity-70 ${k === now ? 'font-semibold' : 'font-medium'}`}><span className="block min-w-[58px] px-[3px]">{t}</span><small className="block text-[max(11px,.6875rem)] leading-[14px] font-medium opacity-80">{n > 1 ? n.toLocaleString('en-US') : '\u00A0'}</small>{k === now && <i aria-hidden="true" className="absolute inset-x-0 -bottom-px h-[3px] bg-primary" />}</button>)}</div>
// a list to choose from, with its name in a round box
const DOWN = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23888' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`
// a card with a name, a line, and at the right when it is
export const Tile = ({ t, s, w, i, first, go, tag }: { t: string; s: string; w?: ReactNode; i?: string; first?: boolean; go: () => void; tag?: string }) => <button type="button" onClick={go} className={`flex min-h-[62px] w-full flex-none items-center gap-[12px] rounded-[16px] bg-surface active:opacity-70 ${first ? 'border-2 border-primary px-[13px] py-[9px]' : 'border border-line px-[14px] py-[10px]'}`}><span className="min-w-0 flex-1"><b className="block text-[1rem] leading-[1.3] font-semibold">{t}</b><small className="mt-[2px] block text-[.8125rem] leading-[1.35] text-muted">{s}</small></span>{w && <span className="flex-none text-right"><b className="block text-[.90625rem] leading-[1.3] font-semibold">{w}</b><small className="mt-[2px] block text-[.8125rem] leading-[1.35] text-muted">{i}</small></span>}{tag && <span className="flex-none rounded-full bg-chip px-[10px] py-[5px] text-[max(11px,.78125rem)] font-semibold text-ink2">{tag}</span>}</button>
// rows with a line above each one
export const LINE = 'flex min-h-[52px] w-full px-[4px] text-[.96875rem] leading-[1.4] line-t'
// a sentence and its verse
export const Said = ({ t, a, r, go }: { t: string; a?: string; r: string; go: () => void }) => <li><button type="button" onClick={go} className={`${LINE} flex-col gap-[2px] pt-[11px] pb-[10px] active:opacity-70`}><span className="text-[.9375rem] leading-[1.6]">{t}{a && <b className="mt-[2px] block text-[1rem] leading-[1.45] font-semibold">{a}</b>}</span><span className="text-[.9375rem] leading-[1.6]">{r}</span></button></li>
// a verse in a card
export const Shown = ({ r, go, children }: { r: string; go: () => void; children: ReactNode }) => <button type="button" onClick={go} className="card block w-full px-[16px] py-[14px] text-[1.125rem] leading-[1.55] active:opacity-70"><small className="mb-[4px] block text-[1em] font-semibold text-muted">{r}</small><span className="block font-serif">{children}</span></button>
export const Choose = ({ name, list, now, on, wide, round = 'rounded-[20px]' }: { name: string; list: [string, string][]; now: string; on: (v: string) => void; wide?: boolean; round?: string }) => <span className={`flex max-w-full ${wide ? 'w-full' : 'flex-none'}`}><Choice label={name} list={list} value={now} on={on} style={{ backgroundImage: DOWN }} className={`h-[46px] max-w-full border border-control bg-surface bg-[position:right_10px_center] bg-[size:16px] bg-no-repeat pr-[32px] pl-[12px] text-[max(16px,1rem)] font-semibold ${round}`} /></span>
// a small heading with room around it
export const Lab = ({ children, className = 'mt-[8px]' }: { children: ReactNode; className?: string }) => <h2 className={`mx-[4px] flex items-center text-[.875rem] font-semibold text-muted ${className}`}>{children}</h2>
// rows in a card: a name, a line about it and an arrow
export const Rows = ({ children, className = '' }: { children: ReactNode; className?: string }) => <ul className={`card py-[4px] ${className}`}>{children}</ul>
export const CardRow = ({ lead, t, s, go, label, end, bare, dark, still }: { still?: boolean; dark?: boolean; lead?: ReactNode; t: ReactNode; s?: ReactNode; go: () => void; label?: string; end?: ReactNode; bare?: boolean }) => <li><button type="button" aria-label={label} onClick={go} className="flex min-h-[54px] w-full items-center gap-[12px] px-[16px] py-[8px] active:opacity-70">{lead}<span className="min-w-0 flex-1 [overflow-wrap:anywhere]"><b className="block text-[.96875rem] leading-[1.3] font-semibold">{t}</b>{s && <small className="text-[.8125rem] leading-[1.4] text-muted">{s}</small>}</span>{end && <em className="flex-none text-[.9375rem] font-semibold not-italic">{end}</em>}{!bare && <span className={`flex-none ${dark ? '' : 'text-muted'}`}><Ic n="next" size={18} zoom={!still} /></span>}</button></li>
// two or three choices in one box with square corners
export const Square = <T extends string>({ name, list, now, on }: { name: string; list: [T, string][]; now: T; on: (k: T) => void }) => <div data-slide role="group" aria-label={name} className="flex flex-none rounded-[12px] bg-chip p-[3px]">{list.map(([k, t]) => <button key={k} type="button" aria-pressed={k === now} onClick={() => on(k)} className={`relative min-h-[38px] flex-1 rounded-[9px] text-center text-[.875rem] font-semibold after:absolute after:inset-x-0 after:-inset-y-[3px] after:content-[''] ${k === now ? 'bg-surface text-ink shadow-[0_1px_2px_rgba(0,0,0,.12)]' : 'text-muted'}`}>{t}</button>)}</div>
const AZ = 'abcdefghijklmnopqrstuvwxyz'.split('')
// the strip of letters at the right edge: tap one, slide along it, or use the arrow keys
export function Letters({ now, on, list = AZ, top = 'top-[150px]', name = 'Jump to letter' }: { name?: string; now: string; on: (l: string) => void; list?: string[]; top?: string }) {
  const n = list.length, ref = useRef<HTMLDivElement>(null), [drag, setDrag] = useState(false), at = (e: React.PointerEvent) => { const r = ref.current!.getBoundingClientRect(), l = list[Math.max(0, Math.min(n - 1, Math.floor((e.clientY - r.top) / r.height * n)))]; if (l !== now) on(l) }
  const step = (d: number) => { const l = list[list.indexOf(now) + d]; if (l) on(l) }
  return <>
    <div ref={ref} role="slider" tabIndex={0} aria-label={name} aria-orientation="vertical" aria-valuemin={1} aria-valuemax={n} aria-valuenow={list.indexOf(now) + 1} aria-valuetext={now.toUpperCase()}
      onPointerDown={e => { e.currentTarget.setPointerCapture(e.pointerId); setDrag(true); at(e) }} onPointerMove={e => { if (drag) at(e) }} onPointerUp={() => setDrag(false)} onPointerCancel={() => setDrag(false)}
      onKeyDown={e => { const d = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0; if (d) { e.preventDefault(); step(d) } }}
      className={`absolute right-[2px] bottom-[calc(24px+env(safe-area-inset-bottom))] z-5 flex w-[30px] cursor-pointer touch-none flex-col items-center justify-between select-none before:absolute before:inset-y-0 before:-right-[2px] before:-left-[13px] before:content-[''] ${top}`}>
      {list.map(l => <span key={l} aria-hidden="true" className={`flex h-[18px] min-w-[26px] items-center justify-center rounded-[9px] px-[2px] text-[max(11px,.6875rem)] font-semibold ${l === now ? 'bg-primary text-on-primary' : 'text-primary'}`}>{l.toUpperCase()}</span>)}
    </div>
    {drag && <b aria-hidden="true" style={{ fontSize: `calc(${now.length > 1 ? 26 : 36}px*var(--tb))` }} className="pointer-events-none absolute top-[42%] right-[60px] z-4 flex h-[76px] w-[76px] items-center justify-center rounded-full bg-bar font-semibold text-on-bar opacity-92">{now.toUpperCase()}</b>}
  </>
}
// the name of what follows, which stays at the top while its rows go by; and the way to the next letter
export const Sec = ({ children }: { children: ReactNode }) => <h2 className="sticky -top-px z-2 bg-bg py-[6px] text-[.8125rem] font-semibold tracking-[.06em] text-muted">{children}</h2>
export const Next = ({ l, go }: { l: string; go: () => void }) => <button type="button" onClick={go} className="min-h-[44px] self-stretch text-left text-[.9375rem] font-semibold active:opacity-70">Next: {/^\d/.test(l) ? l : l.toUpperCase()} <span aria-hidden="true">›</span></button>
export const nextLetter = (l: string) => AZ[AZ.indexOf(l) + 1]
// a small picture that is cut to its place; one that can't be loaded leaves the colour of the place
export const Thumb = ({ src, className = '' }: { src?: string | null; className?: string }) => <span aria-hidden="true" className={`pic block flex-none bg-cover bg-no-repeat ${className}`} style={src ? { backgroundImage: `url("${src}")` } : undefined} />
export const Arrow = () => <Icon n="next" size={16} />
export const Row = ({ t, s, tag, onClick, lead }: { t: ReactNode; s?: ReactNode; tag?: string; onClick: () => void; lead?: ReactNode }) => (
  <button type="button" onClick={onClick} className="flex min-h-[48px] w-full items-center gap-[12px] py-[10px] active:opacity-70">{lead}<span className="flex min-w-0 flex-1 flex-col gap-[2px]"><span className="text-[.9375rem] font-semibold">{t}</span>{s && <span className="truncate text-[.8125rem] text-muted tl:whitespace-normal txl:whitespace-normal">{s}</span>}</span>{tag && <Tag>{tag}</Tag>}<span className="flex-none text-muted"><Arrow /></span></button>
)
export const Tag = ({ children }: { children: ReactNode }) => <span className="flex-none rounded-full bg-tint px-[9px] py-[4px] text-[.75rem] font-semibold text-primary">{children}</span>
// while a file loads, or when it couldn't
export function Wait({ files, what }: { files: string[]; what: string }) {
  const bad = files.filter(isBad)
  return bad.length
    ? <div className="card my-4 p-4 text-[.9375rem]" role="alert"><p>{what} couldn’t be loaded. Check your internet, then try again.</p><button type="button" className="btn mt-3 bg-primary text-on-primary" onClick={() => bad.forEach(retry)}>Try again</button></div>
    : <Note>Loading…</Note>
}
export const Credit = ({ children }: { children: ReactNode }) => <p className="mt-[8px] text-[max(11px,.75rem)] leading-[1.45] text-muted">{children}</p>
export const Note = ({ children }: { children: ReactNode }) => <p role="status" className="text-[.875rem] leading-[1.45] text-muted">{children}</p>
// signs of the study pages
Object.assign(G, { who: 'M13 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0zM2 20c.8-3.700 3.400-5.500 7-5.500s6.200 1.800 7 5.500M16 4.300a4 4 0 0 1 0 7.400M18.500 15c2 .8 3.200 2.500 3.500 5', when: 'M4 12h16M7 12V8M12 12v5M17 12V8M7 5h.01M12 20h.01M17 5h.01', tree: 'M9 3h6v5H9zM3 16h6v5H3zM15 16h6v5h-6zM12 8v4M6 16v-4h12v4' })
