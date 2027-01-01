import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { Icon } from '../ui/Icon'

// Small parts of the drawers, with the live app's measures: letters in rem, boxes in px
export const GROW = 'relative after:absolute after:-inset-y-[5px] after:inset-x-0 after:content-[""]' // a touch area larger than the button looks
export const Lbl = ({ children, className = 'mt-[12px] mb-[4px]' }: { children: ReactNode; className?: string }) => <h3 className={`text-[.875rem] font-semibold text-muted ${className}`}>{children}</h3>
export const Small = ({ children, className = 'mt-[8px]' }: { children: ReactNode; className?: string }) => <p className={`text-[max(11px,.75rem)] leading-[1.45] text-muted ${className}`}>{children}</p>
export const Arrow = ({ size = 18 }: { size?: number }) => <span className="flex-none text-muted"><Icon n="next" size={size} w={2} /></span>
// a small pill that opens something
export const Pill = ({ go, children, label }: { go: () => void; children: ReactNode; label?: string }) => <button type="button" aria-label={label} onClick={go} className="inline-flex min-h-[44px] items-center rounded-full border border-line bg-surface px-[14px] text-[.875rem] font-semibold text-ref active:opacity-70">{children}</button>
export const LinkBtn = ({ go, children, open }: { go: () => void; children: ReactNode; open?: boolean }) => <button type="button" onClick={go} aria-expanded={open} className={`min-h-[36px] pt-[8px] text-[.84375rem] font-semibold text-link ${GROW}`}>{children}</button>
export const Strong = ({ go, children }: { go: () => void; children: ReactNode }) => <button type="button" onClick={go} className={`py-[6px] text-[.9375rem] leading-[1.4] font-semibold ${GROW}`}>{children}</button>
// the one main button, always in view at the bottom of a drawer
export const Foot = ({ children }: { children: ReactNode }) => <footer className="flex-none px-5 pt-[14px] pb-[calc(24px+env(safe-area-inset-bottom))]">{children}</footer>
export const Main = ({ go, children }: { go: () => void; children: ReactNode }) => <button type="button" onClick={go} className="btn w-full border border-primary bg-primary text-on-primary shadow-p">{children}</button>

// a row of pills that scrolls sideways, with an arrow on the side that has more. hold: what stands at its right end
export function Rail({ name, children, now, className = '', pad = 20, plain }: { plain?: boolean; name: string; children: ReactNode; now?: unknown; className?: string; pad?: number }) {
  const ref = useRef<HTMLDivElement>(null), [m, setM] = useState([false, false])
  const see = () => { const r = ref.current; if (!r) return; const l = r.scrollLeft > 4, z = r.scrollLeft + r.clientWidth < r.scrollWidth - 4; setM(o => o[0] === l && o[1] === z ? o : [l, z]) }
  useLayoutEffect(() => {
    const r = ref.current!, b = r.querySelector<HTMLElement>('[aria-pressed=true]')
    if (b) { const x = b.offsetLeft - r.offsetLeft; if (x < r.scrollLeft + 40 || x + b.offsetWidth > r.scrollLeft + r.clientWidth - 40) r.scrollLeft = x - (r.clientWidth - b.offsetWidth) / 2 }
    see(); const o = new ResizeObserver(see); o.observe(r); return () => o.disconnect()
  }, [now])
  const step = (d: number) => ref.current!.scrollBy({ left: d * ref.current!.clientWidth * .7, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  const A = (d: number, t: string) => <button type="button" aria-label={t} onClick={() => step(d)} className={`absolute top-[calc(50%-3px)] z-2 flex h-[36px] w-[36px] -translate-y-1/2 items-center justify-center rounded-full border border-line bg-surface shadow-1 after:absolute after:-inset-[4px] after:content-[""] ${d < 0 ? 'left-[4px]' : 'right-[4px]'}`}><Icon n={d < 0 ? 'back' : 'next'} size={18} /></button>
  const L = plain ? '' : m[0] ? 'transparent 18px,#000 66px' : '#000 0,#000 66px', Z = m[1] ? '#000 calc(100% - 66px),transparent calc(100% - 18px)' : '#000 calc(100% - 66px),#000 100%', mask = !plain && (m[0] || m[1]) ? `linear-gradient(90deg,${L},${Z})` : undefined
  return <div className={`relative flex-none ${className}`}>
    {!plain && m[0] && A(-1, 'Earlier sections')}
    <div ref={ref} role="group" aria-label={name} onScroll={see} style={{ paddingInline: pad, maskImage: mask, WebkitMaskImage: mask }} className={`flex overflow-x-auto overflow-y-hidden pt-[4px] pb-[10px] [scrollbar-width:none] ${plain ? 'gap-[8px]' : 'gap-[6px]'}`}>{children}</div>
    {!plain && m[1] && A(1, 'More sections')}
  </div>
}
export const Tab = ({ on, go, children }: { on: boolean; go: () => void; children: ReactNode }) => <button type="button" aria-pressed={on} onClick={go} className={`min-h-[36px] flex-none rounded-full border px-[13px] text-[.84375rem] font-semibold whitespace-nowrap ${GROW} ${on ? 'border-primary bg-primary text-on-primary' : 'border-line bg-surface text-ink2'}`}>{children}</button>
