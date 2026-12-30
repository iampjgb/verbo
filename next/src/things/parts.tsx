import { useEffect, useRef, useState } from 'react'
import { peek } from '../lib/nav'
import { Icon } from '../ui/Icon'
import { D, line, picture, type Pic, type Thing } from './data'

// true once a place is near the part of the page that is seen: nothing is fetched for what nobody scrolls to
const wake = new WeakMap<Element, () => void>(); let eye: IntersectionObserver | undefined
export function useNear<T extends Element>(): [React.RefObject<T | null>, boolean] {
  const ref = useRef<T>(null), [on, set] = useState(false)
  useEffect(() => {
    const e = ref.current; if (!e || on) return
    eye ??= new IntersectionObserver(l => { for (const x of l) if (x.isIntersecting) { eye!.unobserve(x.target); wake.get(x.target)?.() } }, { rootMargin: '300px', scrollMargin: '300px' } as IntersectionObserverInit)
    wake.set(e, () => set(true)); eye.observe(e); return () => eye!.unobserve(e)
  }, [on])
  return [ref, on]
}
const JAR = 'M8 4h8M9 4v4c-3 1.5-4 4-4 6.5C5 18 7.500 20 12 20s7-2 7-5.500C19 12 18 9.500 15 8V4M6 13h12'
// the small picture: one of a hundred on a sheet
export function Thumb({ x }: { x: Thing }) {
  const [ref, near] = useNear<HTMLSpanElement>(), g = x.g, k = (g ?? 0) % 100
  return <span ref={ref} aria-hidden="true" className="pic flex h-[60px] w-[60px] flex-none items-center justify-center overflow-hidden rounded-[12px] bg-chip bg-no-repeat text-muted" style={g != null && near ? { backgroundImage: `url(${D}things/sheet${Math.floor(g / 100)}.webp)`, backgroundSize: '600px auto', backgroundPosition: `-${k % 10 * 60}px -${Math.floor(k / 10) * 60}px` } : undefined}>{g == null && <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" className="opacity-55"><path d={JAR} /></svg>}</span>
}
export const ThingRow = ({ x, sub }: { x: Thing; sub?: string }) => (
  <button type="button" onClick={() => peek({ kind: 'thing', id: x.key })} className="flex w-full items-center gap-[14px] py-[8px] active:opacity-70">
    <Thumb x={x} /><span className="flex min-w-0 flex-1 flex-col gap-[2px] [overflow-wrap:anywhere]"><b className="text-[1rem] leading-[1.3] font-semibold">{x.t}</b><small className="text-[.84375rem] text-muted">{sub ?? line(x)}</small></span><span className="flex-none text-muted"><Icon n="next" size={16} /></span>
  </button>
)
export function Figure({ p, name }: { p: Pic; name: string }) { // a picture that can't be loaded goes with its caption
  const [bad, setBad] = useState(false); if (bad) return null
  return <figure><img src={picture(p)} alt={p[1] || name} loading="lazy" decoding="async" onError={() => setBad(true)} className="pic block max-h-[300px] w-full rounded-[16px] bg-white object-contain" /><figcaption className="mt-[6px] text-[max(11px,.71875rem)] leading-[1.4] text-muted">{p[1] && `${p[1]} · `}{p[2]} · resized</figcaption></figure>
}
