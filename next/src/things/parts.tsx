import { useEffect, useRef, useState, type ReactNode } from 'react'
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
  return <span ref={ref} aria-hidden="true" className="pic flex h-15 w-15 flex-none items-center justify-center overflow-hidden rounded-[14px] bg-chip bg-no-repeat text-muted" style={g != null && near ? { backgroundImage: `url(${D}things/sheet${Math.floor(g / 100)}.webp)`, backgroundSize: '600px auto', backgroundPosition: `-${k % 10 * 60}px -${Math.floor(k / 10) * 60}px` } : undefined}>{g == null && <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" className="opacity-60"><path d={JAR} /></svg>}</span>
}
export function ThingRow({ x, sub }: { x: Thing; sub?: string }) {
  return (
    <button type="button" onClick={() => peek({ kind: 'thing', id: x.key })} className="-mx-2 flex w-[calc(100%+16px)] items-center gap-3.5 rounded-2xl px-2 py-2">
      <Thumb x={x} /><span className="min-w-0 flex-1 [overflow-wrap:anywhere]"><span className="block text-[1rem] leading-snug font-semibold">{x.t}</span><span className="block text-[.84375rem] text-muted">{sub ?? line(x)}</span></span><span className="flex-none text-muted"><Icon n="next" size={18} /></span>
    </button>
  )
}
export function Figure({ p, name }: { p: Pic; name: string }) { // a picture that can't be loaded goes with its caption
  const [bad, setBad] = useState(false); if (bad) return null
  return <figure className="mb-4"><img src={picture(p)} alt={p[1] || name} loading="lazy" decoding="async" onError={() => setBad(true)} className="pic block max-h-75 min-h-24 w-full rounded-2xl bg-white object-contain" /><figcaption className="mt-1.5 text-[.75rem] leading-snug text-muted">{p[1] && `${p[1]} · `}{p[2]} · resized</figcaption></figure>
}
// equal parts in one bar, as wide as the page
export function Bar<T extends string>({ list, now, on, name }: { list: [T, string][]; now: T; on: (k: T) => void; name: string }) {
  return <div role="group" aria-label={name} className="flex flex-wrap rounded-[26px] bg-chip p-1">{list.map(([k, t]) => <button key={k} type="button" aria-pressed={now === k} onClick={() => on(k)} className={`min-h-11 flex-1 rounded-full px-1.5 text-center text-[.875rem] font-semibold whitespace-nowrap ${now === k ? 'bg-surface shadow-1' : 'text-ink2'}`}>{t}</button>)}</div>
}
export const H2 = ({ children }: { children: ReactNode }) => <h2 className="mt-5 mb-1.5 text-[.875rem] font-semibold text-muted">{children}</h2>
