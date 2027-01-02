import type { ReactNode } from 'react'

// Small things the Journal's pages share. Sizes as in the live app: boxes in px, letters in rem; pictures grow a little with large text
const D = {
  dv: 'M12 21c-2-1.7-4.8-2.3-9-2.3V9.5c1.7 0 3.2.1 4.5.4M12 21c2-1.7 4.8-2.3 9-2.3V9.5c-1.700 0-3.200.1-4.500.4M12 21v-5.500M12 12.300S7.900 9.800 7.900 6.700A2.300 2.300 0 0 1 12 5.300a2.300 2.300 0 0 1 4.100 1.400c0 3.100-4.100 5.600-4.100 5.600z',
  nt: 'M6 3h8l5 5v13H6zM14 3v5h5M9 13h7M9 17h5', pen: 'M4 20l1-4L16 5l3 3L8 19zM14 7l3 3', cal: 'M6.500 5h11a3 3 0 0 1 3 3v9.500a3 3 0 0 1-3 3h-11a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3zM3.500 10h17M8 3v4M16 3v4',
  folder: 'M3 7a2 2 0 0 1 2-2h4l2 2.500h8a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z', search: 'M18 11a7 7 0 1 1-14 0 7 7 0 0 1 14 0zM20 20l-3.500-3.500', plus: 'M12 5v14M5 12h14', next: 'm9 18 6-6-6-6', back: 'm15 18-6-6 6-6', check: 'm5 12 5 5 9-10', tick: 'M5 12.5l4.5 4.5L19 7.5', down: 'm6 9 6 6 6-6',
  tpl: 'M7 4h10a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3zM4 9h16M9 9v11', trash: 'M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3', list: 'M4 6h16M4 12h16M4 18h16', cards: 'M6 4.500h12a2 2 0 0 1 2 2V9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6.500a2 2 0 0 1 2-2zM6 13.500h12a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-2.500a2 2 0 0 1 2-2z',
  lines: 'M5 7h14M5 12h14M5 17h9', star: 'm12 3.600 2.600 5.300 5.800.8-4.200 4.100 1 5.800-5.200-2.700-5.200 2.700 1-5.800L3.600 9.700l5.800-.8z',
}
export type Gl = keyof typeof D
export const ZOOM = 'tl:[zoom:1.15] txl:[zoom:1.3]'
export const G = ({ n, size = 22, w = 1.8, fixed, fill, className = '' }: { n: Gl; size?: number; w?: number; fixed?: boolean; fill?: boolean; className?: string }) => <svg width={size} height={size} viewBox="0 0 24 24" fill={fill ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`flex-none ${fixed ? '' : ZOOM} ${className}`}><path d={D[n]} /></svg>
export const Dots = ({ size = 22 }: { size?: number }) => <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={`flex-none ${ZOOM}`}>{[5, 12, 19].map(x => <circle key={x} cx={x} cy="12" r="1.3" fill="currentColor" stroke="currentColor" strokeWidth="1.8" />)}</svg>
// the words of a small heading, and a link that is only words
export const LBL = 'text-[.875rem] font-semibold text-muted', LINK = 'inline-flex min-h-[44px] items-center gap-[4px] text-[.875rem] font-semibold text-primary active:opacity-70'
// a choice among others, as in Group and filter
export const Opt = ({ on, go, children }: { on: boolean; go: () => void; children: ReactNode }) => <button type="button" aria-pressed={on} onClick={go} className={`min-h-[44px] rounded-[22px] border px-[16px] text-center text-[.9375rem] active:opacity-70 ${on ? 'border-primary bg-primary font-semibold text-on-primary' : 'border-control font-medium text-ink'}`}>{children}</button>
// the colours of the templates, by their name
export const toneOf = (name: string) => /SOAP/.test(name) ? 'text-primary' : /Prayer/.test(name) ? 'text-link' : /Sermon/.test(name) ? 'text-warn' : /Lectio|HEAR/.test(name) ? 'text-word' : 'text-ok'
