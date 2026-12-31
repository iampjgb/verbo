import type { ReactNode } from 'react'

// Small parts of Home, with the live app's sizes: a heading, the coloured square with an icon, and a row
export type Tone = 'rose' | 'blue' | 'green' | 'violet' | 'amber' | 'teal' | 'none'
const TONE: Record<Tone, string> = { rose: 'text-primary', blue: 'text-link', green: 'text-ok', violet: 'text-[var(--word)]', amber: 'text-warn', teal: 'text-ent', none: 'text-ink' }
const P = {
  dv: 'M12 21c-2-1.7-4.8-2.3-9-2.3V9.5c1.7 0 3.2.1 4.5.4M12 21c2-1.7 4.8-2.3 9-2.3V9.5c-1.7 0-3.2.1-4.5.4M12 21v-5.5M12 12.3S7.900 9.800 7.900 6.700A2.300 2.300 0 0 1 12 5.300a2.300 2.300 0 0 1 4.100 1.400c0 3.100-4.100 5.600-4.100 5.600z',
  nt: 'M6 3h8l5 5v13H6zM14 3v5h5M9 13h7M9 17h5', bulb: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.200 1 2.100h5c0-.9.400-1.600 1-2.100A6 6 0 0 0 12 3z',
  ask: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0zM9.300 9.500a2.700 2.700 0 0 1 5.300.7c0 1.800-2.600 2.200-2.600 3.800M12 17.200v.1', plan: 'M9 6h11M9 12h11M9 18h11M3 6l1.500 1.500L7 5M3 12l1.500 1.500L7 11M3 18l1.500 1.500L7 17',
  bm: 'M7 4h10v16l-5-4-5 4z', find: 'M18 11a7 7 0 1 1-14 0 7 7 0 0 1 14 0zM20 20l-3.500-3.500', book: 'M4 5.500A2 2 0 0 1 6 4h5v16H6a2 2 0 0 0-2 1.500zM20 5.500A2 2 0 0 0 18 4h-5v16h5a2 2 0 0 1 2 1.500z',
  user: 'M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0zM4 21c1.500-4 4.500-6 8-6s6.500 2 8 6', map: 'M9 4 3 6.500v13.500L9 17.500l6 2.500 6-2.500V4l-6 2.500zM9 4v13.500M15 6.500V20', word: 'M5 6h14M5 11h9M5 16h12M5 20h6',
  users: 'M12.500 8a3.500 3.500 0 1 1-7 0 3.500 3.500 0 0 1 7 0zM2.500 20c1.200-3.400 3.600-5 6.500-5s5.300 1.600 6.500 5M16 4.600a3.500 3.500 0 0 1 0 6.800M18 15.300c1.600.7 2.800 2.200 3.500 4.700',
  grid: 'M6 4h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM15 4h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-3a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM6 13h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2zM15 13h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-3a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2z',
  plus: 'M12 5v14M5 12h14', next: 'm9 6 6 6-6 6', back: 'm15 6-6 6 6 6', check: 'm5 12 5 5 9-10',
}
export type Ico = keyof typeof P
export const Ic = ({ n, size = 18, w = 1.8, className = '' }: { n: Ico; size?: number; w?: number; className?: string }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`flex-none ${className}`}><path d={P[n]} /></svg>
export const Square = ({ n, tone, small, dot }: { n?: Ico; tone: Tone; small?: boolean; dot?: string }) => <span aria-hidden="true" className={`flex flex-none items-center justify-center rounded-[10px] bg-[color-mix(in_srgb,currentColor_14%,transparent)] ${small ? 'h-[34px] w-[34px]' : 'h-[36px] w-[36px]'} ${TONE[tone]}`}>{dot ? <i className="h-[12px] w-[12px] rounded-full" style={{ background: dot }} /> : n && <Ic n={n} />}</span>
export const Title = ({ children, more }: { children: ReactNode; more?: ReactNode }) => <div className="flex items-baseline justify-between gap-[8px]"><h2 className="font-serif text-[1rem] leading-[normal] font-semibold">{children}</h2>{more}</div>
// a row of Today and of Getting started. due: something is still to be done today
// act: what a tap does, said only to a screen reader (the live app's .vhid)
export const Row = ({ n, tone, title, text, due, bar, act, onClick }: { n: Ico; tone: Tone; title: string; text: string; due?: boolean; bar?: number; act?: string; onClick: () => void }) => (
  <button type="button" onClick={onClick} className="flex min-h-[64px] w-full items-center gap-[12px] px-[14px] py-[10px] leading-[normal] active:opacity-70">
    <Square n={n} tone={tone} />
    <span className="min-w-0 flex-1"><span className="block text-[.875rem] font-semibold">{title}</span><span className={`mt-[1px] block text-[max(11px,.75rem)] ${due ? 'font-semibold text-ink2' : 'text-muted'}`}>{due && <i aria-hidden="true" className="mr-[6px] inline-block h-[7px] w-[7px] rounded-full bg-primary align-[1px]" />}{text}</span>
      {bar !== undefined && <span className="mt-[6px] block h-[6px] max-w-[190px] overflow-hidden rounded-[3px] bg-chip"><i className="block h-[6px] rounded-[3px] bg-ok" style={{ width: `${bar}%` }} /></span>}</span>
    {act && <span className="sr-only">{act}</span>}
    <Ic n="next" w={2} className="text-muted" />
  </button>
)
