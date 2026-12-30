import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { Icon } from '../ui/Icon'
import gen from './gen.json'
import { isBad, retry } from './files'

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

// ---- pages of the Library ----
const tops = new Map<string, number>()
export function Page({ title, back, children, pin, id, tool, side }: { side?: ReactNode; title: string; back: () => void; children: ReactNode; pin?: ReactNode; id: string; tool?: ReactNode }) {
  const ref = useScroll(id)
  return (
    <div className="absolute inset-0 flex flex-col">
      <header className="z-6 flex flex-none items-center gap-1 px-1.5 pt-[calc(6px+env(safe-area-inset-top))] pb-1.5"><button type="button" className="icb" aria-label="Back" onClick={back}><Icon n="back" /></button><h1 className="min-w-0 flex-1 truncate font-serif text-[1.25rem] font-semibold">{title}</h1>{tool}</header>
      {pin && <div className="flex-none"><div className="mx-auto max-w-170 px-5 pb-2">{pin}</div></div>}
      <div className="relative min-h-0 flex-1"><div ref={ref} className="absolute inset-0 overflow-x-hidden overflow-y-auto"><div className={`mx-auto max-w-170 pl-5 ${side ? 'pr-11' : 'pr-5'} pt-2 pb-[calc(40px+env(safe-area-inset-bottom))]`}>{children}</div></div>{side}</div>
    </div>
  )
}
// a page keeps its scroll place until the app is closed. key: a page that shows something else starts at its top
export function useScroll(key: string) {
  const ref = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const e = ref.current!, want = tops.get(key) ?? 0
    e.scrollTop = want
    let t = 0
    if (want && e.scrollTop < want - 2) { const o = new ResizeObserver(() => { e.scrollTop = want; if (e.scrollTop >= want - 2) o.disconnect() }); if (e.firstElementChild) o.observe(e.firstElementChild); t = window.setTimeout(() => o.disconnect(), 2500); const stop = () => o.disconnect(); e.addEventListener('pointerdown', stop, { once: true }); e.addEventListener('wheel', stop, { once: true }) }
    const on = () => tops.set(key, e.scrollTop)
    e.addEventListener('scroll', on, { passive: true })
    return () => { e.removeEventListener('scroll', on); clearTimeout(t) }
  }, [key])
  return ref
}
// what a page of lists remembers until the app is closed: the words typed, the letter, the filter
const kept = new Map<string, unknown>()
export function useKept<T>(key: string, first: T): [T, (x: T) => void] { const [v, set] = useState<T>(() => (kept.get(key) as T) ?? first); return [v, x => { kept.set(key, x); set(x) }] }

// a long list is drawn in parts: more rows as the end comes near
export function Steps<T>({ list, row, id, first = 40 }: { list: T[]; row: (x: T, i: number) => ReactNode; id: string; first?: number }) {
  const [n, setN] = useKept('n:' + id, first), end = useRef<HTMLLIElement>(null), more = list.length > n
  useEffect(() => { if (!more || !end.current) return; const o = new IntersectionObserver(x => { if (x.some(y => y.isIntersecting)) setN(n + 80) }, { rootMargin: '900px' }); o.observe(end.current); return () => o.disconnect() }, [more, n])
  return <ul>{list.slice(0, n).map(row)}{more && <li ref={end} aria-hidden="true" className="h-10" />}</ul>
}
export const Find = ({ q, set, hint }: { q: string; set: (q: string) => void; hint: string }) => <input type="search" value={q} onChange={e => set(e.target.value)} aria-label={hint} placeholder={hint} autoComplete="off" autoCorrect="off" className="h-12 w-full rounded-[14px] border border-control bg-chip px-4 text-[max(16px,1rem)] placeholder:text-muted" />
export function Chips<T extends string>({ name, list, now, on }: { name: string; list: [T, string][]; now: T; on: (x: T) => void }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => { const r = ref.current, c = r?.querySelector<HTMLElement>('[aria-pressed=true]'); if (r && c) r.scrollLeft = c.offsetLeft - (r.clientWidth - c.offsetWidth) / 2 }, [now])
  return <div ref={ref} role="group" aria-label={name} className="row0 relative -mx-5 flex gap-2 overflow-x-auto overflow-y-hidden px-5 py-1 lg:flex-wrap">{list.map(([k, t]) => <button key={k} type="button" aria-pressed={k === now} onClick={() => on(k)} className={`min-h-11 flex-none rounded-full border px-4 text-[.875rem] whitespace-nowrap ${k === now ? 'border-primary bg-primary font-semibold text-on-primary' : 'border-line bg-surface font-medium text-ink2'}`}>{t}</button>)}</div>
}
const AZ = 'abcdefghijklmnopqrstuvwxyz'.split('')
// the strip of letters at the right edge: tap one, slide along it, or use the arrow keys
export function Letters({ now, on }: { now: string; on: (l: string) => void }) {
  const ref = useRef<HTMLDivElement>(null), [drag, setDrag] = useState(false), at = (e: React.PointerEvent) => { const r = ref.current!.getBoundingClientRect(), l = AZ[Math.max(0, Math.min(25, Math.floor((e.clientY - r.top) / r.height * 26)))]; if (l !== now) on(l) }
  const step = (d: number) => { const l = AZ[AZ.indexOf(now) + d]; if (l) on(l) }
  return (
    <div ref={ref} role="slider" tabIndex={0} aria-label="Jump to letter" aria-orientation="vertical" aria-valuemin={1} aria-valuemax={26} aria-valuenow={AZ.indexOf(now) + 1} aria-valuetext={now.toUpperCase()}
      onPointerDown={e => { e.currentTarget.setPointerCapture(e.pointerId); setDrag(true); at(e) }} onPointerMove={e => { if (drag) at(e) }} onPointerUp={() => setDrag(false)} onPointerCancel={() => setDrag(false)}
      onKeyDown={e => { const d = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0; if (d) { e.preventDefault(); step(d) } }}
      className="absolute top-2 right-0 bottom-[calc(12px+env(safe-area-inset-bottom))] z-5 flex max-h-160 w-9 cursor-pointer touch-none flex-col items-center justify-between select-none">
      {AZ.map(l => <span key={l} aria-hidden="true" className={`flex h-[1.05rem] w-6.5 items-center justify-center rounded-full text-[11px] font-semibold ${l === now ? 'bg-primary text-on-primary' : 'text-ink2'}`}>{l.toUpperCase()}</span>)}
      {drag && <b aria-hidden="true" className="absolute top-1/3 right-14 flex h-16 w-16 items-center justify-center rounded-full bg-bar font-serif text-[1.75rem] text-on-bar shadow-2">{now.toUpperCase()}</b>}
    </div>
  )
}
export const nextLetter = (l: string) => AZ[AZ.indexOf(l) + 1]
export const Row = ({ t, s, tag, onClick, lead }: { t: ReactNode; s?: ReactNode; tag?: string; onClick: () => void; lead?: ReactNode }) => (
  <button type="button" onClick={onClick} className="flex min-h-14 w-full items-center gap-3 rounded-xl py-2.5">{lead}<span className="min-w-0 flex-1"><span className="block text-[.9375rem] font-semibold">{t}</span>{s && <span className="block text-[.8125rem] leading-snug text-muted">{s}</span>}</span>{tag && <span className="flex-none rounded-full bg-chip px-2.5 py-1 text-[.75rem] font-semibold">{tag}</span>}<span className="text-muted"><Icon n="next" size={18} /></span></button>
)
// while a file loads, or when it couldn't
export function Wait({ files, what }: { files: string[]; what: string }) {
  const bad = files.filter(isBad)
  return bad.length
    ? <div className="card my-4 p-4 text-[.9375rem]" role="alert"><p>{what} couldn’t be loaded. Check your internet, then try again.</p><button type="button" className="btn mt-3 bg-primary text-on-primary" onClick={() => bad.forEach(retry)}>Try again</button></div>
    : <p role="status" className="py-6 text-muted">Loading…</p>
}
export const Credit = ({ children }: { children: ReactNode }) => <p className="mt-6 text-[.78rem] leading-relaxed text-muted">{children}</p>
// signs of the study pages
Object.assign(G, { who: 'M13 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0zM2 20c.8-3.700 3.400-5.500 7-5.500s6.200 1.800 7 5.500M16 4.300a4 4 0 0 1 0 7.400M18.500 15c2 .8 3.200 2.500 3.500 5', when: 'M4 12h16M7 12V8M12 12v5M17 12V8M7 5h.01M12 20h.01M17 5h.01', tree: 'M9 3h6v5H9zM3 16h6v5H3zM15 16h6v5h-6zM12 8v4M6 16v-4h12v4' })
