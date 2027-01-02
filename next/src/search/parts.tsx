import type { ReactNode } from 'react'
import { Icon } from '../ui/Icon'
import type { Seg } from './text'

const P: Record<string, string> = {
  b: 'M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h11', p: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c1-4 4-6 8-6s7 2 8 6', l: 'M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11zM12 12.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5',
  e: 'M5 5h14v15H5zM5 10h14M9 3v4M15 3v4', t: 'M3 12V4h8l10 10-8 8zM7.500 7.500h.01', w: 'M4 5h9M8.500 3v2c0 4-2 7-5 8.500M6 9c1.500 2.500 4 4 7 4.500M13 21l4-9 4 9M14.500 17.500h5', h: 'M9 6h11M9 12h11M9 18h11M4.500 6h.01M4.500 12h.01M4.500 18h.01',
  bm: 'M6 3h12v18l-6-4-6 4z', n: 'M5 3h10l4 4v14H5zM14 3v5h5M8 13h8M8 17h6', d: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2', s: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-3.500-3.500', c: 'M4 20h16M6 16l8.500-8.500 4 4L10 20H6zM14.500 7.500l2-2a1.400 1.400 0 0 1 2 0l2 2a1.400 1.400 0 0 1 0 2l-2 2',
  dv: 'M12 21c-2-1.700-4.800-2.300-9-2.300V9.500c1.700 0 3.200.1 4.500.4M12 21c2-1.700 4.800-2.300 9-2.300V9.500c-1.700 0-3.200.1-4.500.4M12 21v-5.500M12 12.300S7.900 9.800 7.900 6.700A2.300 2.300 0 0 1 12 5.300a2.300 2.300 0 0 1 4.100 1.400c0 3.100-4.100 5.600-4.100 5.600z',
  m: 'M9 4 3 6.500v13.500L9 17.500l6 2.500 6-2.500V4l-6 2.500zM9 4v13.500M15 6.500V20',
  kw: 'M4 19l5-14 5 14M6 14h6M15 13a3 3 0 1 1 6 0v6M21 16h-4a2 2 0 0 0 0 4h4', cm: 'M4 5h16v11H9l-5 4z', bk: 'M4 4h5v16H4zM10 4h5v16h-5zM16 5l4 1-3 14-4-1z', x: 'M4 6h16M4 12h16M4 18h10', tv: 'M12 3a6 6 0 0 0-3.500 10.900V17h7v-3.100A6 6 0 0 0 12 3zM9.500 20h5',
  rf: 'M4 5h7v14H4zM13 5h7v14h-7zM6.5 9h2M6.5 12h2M15.5 9h2M15.5 12h2', 'rf:f': 'M5 5h14v15H5zM5 10h14M9 3v4M15 3v4', 'rf:m': 'M12 21a9 9 0 100-18 9 9 0 000 18zM12 7v5l3 2', 'rf:a': 'M5 20l7-16 7 16M8 14h8', 'rf:c': 'M12 20a8 8 0 100-16 8 8 0 000 16zM12 8v8M9.5 10h5M9.5 14h5', 'rf:l': 'M3 9h18v7H3zM7 9v3M11 9v4M15 9v3M19 9v4', 'rf:n': 'M9 4L7 20M17 4l-2 16M4 9h16M3 15h16', 'rf:r': 'M5 11h14a7 7 0 01-14 0zM9 7c0-1 1-1 1-2M14 7c0-1 1-1 1-2', 'rf:b': 'M5 4h11a3 3 0 013 3v13H8a3 3 0 01-3-3zM5 17a3 3 0 013-3h11', 'rf:t': 'M12 3a6 6 0 00-3.5 10.9V17h7v-3.1A6 6 0 0012 3zM9.5 20h5',
  md: 'M9 4 3 6v14l6-2 6 2 6-2V4l-6 2zM9 4v14M15 6v14', th: 'M8 4h8M9 4v4c-3 1.500-4 4-4 6.500C5 18 7.500 20 12 20s7-2 7-5.500C19 12 18 9.500 15 8V4M6 13h12', pin: 'M12 17v5M8 3h8l-1 6 3 4H6l3-4z', more: 'm6 9 6 6 6-6', study: 'M4 5.500A2.500 2.500 0 0 1 6.500 3H20v15H6.500A2.500 2.500 0 0 0 4 20.500zM4 20.500A2.500 2.500 0 0 0 6.500 21H20',
}
export const Ic = ({ k, size = 20, w = 1.9 }: { k: string; size?: number; w?: number }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="flex-none"><path d={P[k] ?? P.s} /></svg>
export const HEAD: Record<string, string> = { tl: 'd', bible: 'b', people: 'p', places: 'l', events: 'e', maps: 'm', things: 'th', topics: 't', ow: 'w', triv: 'tv', heads: 'h', words: 'kw', comm: 'cm', books: 'bk', tools: 'x', ref: 'rf', notes: 'n', hls: 'c', marks: 'bm', media: 'md' }
const TONE: Record<string, string> = { b: 'var(--ref)', p: 'var(--primary)', l: 'var(--ent)', m: 'var(--ent)', e: 'var(--link)', t: 'var(--word)', w: 'var(--word)', n: 'var(--ok)', dv: 'var(--ok)', c: 'var(--accent)', bm: 'var(--accent)', th: 'var(--ent)', tv: 'var(--accent)', kw: 'var(--ink2)', cm: 'var(--word)', bk: 'var(--ent)', md: 'var(--link)' }
const tone = (k: string) => TONE[k] ?? (k.startsWith('rf') ? 'var(--warn)' : undefined)
const tint = (k: string) => ({ color: tone(k) ?? 'var(--muted)', background: `color-mix(in srgb, ${tone(k) ?? 'var(--muted)'} 14%, var(--surface))` })
export const Tile = ({ k, small }: { k: string; small?: boolean }) => <span aria-hidden="true" style={tint(k)} className={`flex flex-none items-center justify-center ${small ? 'h-6 w-6 rounded-[7px]' : 'h-7.5 w-7.5 rounded-[9px]'}`}><Ic k={k} size={small ? 15 : 18} /></span>
export const Dot = ({ k, big }: { k: string; big?: boolean }) => <span aria-hidden="true" style={tint(k)} className={`flex flex-none items-center justify-center rounded-full ${big ? 'h-12 w-12' : 'h-9.5 w-9.5'}`}><Ic k={k} size={big ? 24 : 20} /></span>
export const Count = ({ children }: { children: ReactNode }) => <span className="rounded-full bg-chip px-2 py-1 text-[max(11px,.78125rem)] leading-none font-semibold">{children}</span>

// the words found. The mark is only for the eye; the text reads as one line
export const Marked = ({ seg }: { seg: Seg[] }) => <>{seg.map(([t, m], i) => m ? <mark key={i} className="rounded-[3px] bg-[var(--uhl,rgba(255,214,102,.55))] text-inherit">{t}</mark> : t)}</>
export const Bold = ({ seg }: { seg: Seg[] }) => <>{seg.map(([t, m], i) => m ? <b key={i} className="font-bold">{t}</b> : t)}</>

export function Section({ k, name, n, all, children }: { k: string; name: string; n: string; all?: () => void; children: ReactNode }) {
  return (
    <section aria-label={name} className="px-5">
      <div className="sticky -top-px z-2 -mx-5 mb-1 flex min-h-13 items-center gap-2.5 bg-bg px-5 py-2">
        <Tile k={HEAD[k]} /><h2 className="text-[1.125rem] leading-tight font-bold">{name}</h2><Count>{n}</Count>
        {all && <button type="button" aria-label={`See all ${name}, ${n}`} onClick={all} className="-my-1 ml-auto min-h-11 text-[.875rem] font-semibold text-primary">See all ›</button>}
      </div>
      {children}
    </section>
  )
}
export const Chip = ({ on, children, go }: { on?: boolean; children: ReactNode; go: () => void }) => <button type="button" aria-pressed={on} onClick={go} className={`min-h-11 flex-none rounded-full border px-4 text-[.875rem] whitespace-nowrap ${on ? 'border-primary bg-primary font-semibold text-on-primary' : 'border-control bg-surface font-medium text-ink2'}`}>{children}</button>
// a suggestion to search: in the live app every word of it is in a span, and .gschip span makes it 12 px and grey
export const Idea = ({ children, go }: { children: ReactNode; go: () => void }) => <button type="button" onClick={go} className="relative inline-flex h-[34px] flex-none items-center gap-[6px] rounded-[17px] bg-chip px-[13px] text-[max(11px,.75rem)] leading-[normal] font-medium whitespace-nowrap text-muted after:absolute after:-inset-y-[5px] after:inset-x-0 after:content-[''] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">{children}</button>
export const Drop = ({ children, label, go }: { children: ReactNode; label: string; go: () => void }) => <button type="button" aria-haspopup="dialog" aria-label={label} onClick={go} className="inline-flex min-h-11 flex-none items-center gap-1 rounded-full bg-chip pr-2.5 pl-3.5 text-[.875rem] font-medium whitespace-nowrap">{children}<Ic k="more" size={18} /></button>
// a row of a sheet: chosen or not
export const Pick = ({ on, a, b, n, go, end }: { on: boolean; a: string; b?: string; n?: string; go: () => void; end?: ReactNode }) => (
  <div className="flex w-full items-center">
    <button type="button" aria-pressed={on} onClick={go} className="flex min-h-13 min-w-0 flex-1 items-center gap-3 text-[.9375rem]">
      <b className={`font-semibold ${b ? 'min-w-12' : ''} ${on ? 'text-primary' : ''}`}>{a}</b><span className="min-w-0 flex-1 truncate text-muted">{b}</span><span className="text-muted tabular-nums">{n}</span><span className="flex w-5.5 text-primary">{on && <Icon n="check" size={22} w={2.4} />}</span>
    </button>{end}
  </div>
)
