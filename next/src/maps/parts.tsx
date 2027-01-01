import { useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { copy, toast } from '../ui/toast'
import { Fail } from '../study/parts'
import { make, type Op } from './engine'
import { relief, useMap } from './atlas'

export const G: Record<string, string> = {
  map: 'M9 4 3 6.500v13.500L9 17.500l6 2.500 6-2.500V4l-6 2.500zM9 4v13.500M15 6.500V20', ot: 'M6 4h11a2 2 0 0 1 2 2v13a1 1 0 0 1-1 1H8a2 2 0 0 1-2-2zM6 18a2 2 0 0 1 2-2h11M10 8h5M10 11h5', gospels: 'M12 3v18M7 8h10', acts: 'M3 17l2 3h14l2-3zM12 3v14M12 4l6 9h-6M12 6l-5 7h5',
  full: 'M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7', aim: 'M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM19 12a7 7 0 1 1-14 0 7 7 0 0 1 14 0zM12 2v3M12 19v3M2 12h3M19 12h3', out: 'M7 17 17 7M9 7h8v8',
}
export const Sign = ({ n, size = 22, w = 1.8 }: { n: string; size?: number; w?: number }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="flex-none"><path d={G[n]} /></svg>

export function ThenNow({ now, on, className = '' }: { now: boolean; on: (x: boolean) => void; className?: string }) {
  return <div role="group" aria-label="Map view" data-over="" className={`absolute z-2 flex rounded-full bg-surface p-[3px] shadow-1 ${className}`}>{([[false, 'Then'], [true, 'Now']] as const).map(([v, t]) => <button key={t} type="button" aria-pressed={now === v} onClick={() => on(v)} className={`relative min-h-[34px] rounded-full px-[15px] text-[.8125rem] font-semibold after:absolute after:-inset-y-[5px] after:inset-x-0 ${now === v ? 'bg-primary text-on-primary' : 'text-ink'}`}>{t}</button>)}</div>
}
export const Tag = ({ on, go, children }: { on: boolean; go: () => void; children: ReactNode }) => <button type="button" aria-pressed={on} onClick={go} className={`min-h-11 flex-none rounded-full border px-3.5 text-[.8125rem] font-semibold whitespace-nowrap ${on ? 'border-ink bg-ink text-bg' : 'border-control bg-surface'}`}>{children}</button>
export const Note = ({ children }: { children: ReactNode }) => <p className="mt-2 text-[.75rem] leading-normal text-muted">{children}</p>
export const Badge = ({ n }: { n: number }) => <span className="flex h-6 min-w-6 flex-none items-center justify-center rounded-full bg-primary px-1 text-[.78125rem] font-bold text-on-primary">{n}</span>
export const Dot = () => <span className="mx-1.5 h-3 w-3 flex-none rounded-full bg-primary" />

// coordinates: a tap opens Google Maps, touching and holding copies them. A phone that copies nothing during a touch gets a second try when the finger is up
export function Geo({ g, near, link }: { g: [number, number]; near?: boolean; link?: boolean }) { // link: only the words, on a full page
  const t = useRef(0), held = useRef(false), late = useRef(false), q = `${g[0].toFixed(5)},${g[1].toFixed(5)}`, up = () => clearTimeout(t.current)
  const say = `${Math.abs(g[0]).toFixed(4)}° ${g[0] < 0 ? 'S' : 'N'}, ${Math.abs(g[1]).toFixed(4)}° ${g[1] < 0 ? 'W' : 'E'}`
  return (
    <a href={`https://www.google.com/maps/search/?api=1&query=${q}`} target="_blank" rel="noopener noreferrer" draggable={false}
      onPointerDown={() => { held.current = late.current = false; up(); t.current = window.setTimeout(() => { held.current = true; navigator.clipboard?.writeText(q).then(() => toast('Coordinates copied'), () => { late.current = true }) ?? (late.current = true) }, 500) }} onPointerUp={() => { up(); if (late.current) { late.current = false; void copy(q, 'Coordinates copied') } }} onPointerLeave={up} onPointerCancel={up}
      onClick={e => { if (held.current) { e.preventDefault(); held.current = false } }} onContextMenu={e => e.preventDefault()} aria-label={link ? `${say}. Open in Google Maps, or hold to copy` : undefined} className={link ? 'flex min-h-[44px] flex-none items-center text-[.875rem] font-semibold text-primary select-none active:opacity-70 [-webkit-touch-callout:none]' : 'flex min-h-14 items-center gap-3 rounded-2xl bg-chip px-3.5 py-2.5 select-none [-webkit-touch-callout:none]'}>
      {link ? 'Google Maps ›' : <><Sign n="aim" /><span className="min-w-0 flex-1"><span className="block text-[.9375rem] font-semibold tabular-nums">{say}</span><span className="block text-[.8125rem] text-muted">{near ? 'Possible location · ' : ''}Open in Google Maps · hold to copy</span></span><Sign n="out" size={18} /></>}
    </a>
  )
}

// a small map that stands in a page. It is drawn to the width it has there
let ids = 0
export function Small({ op, h, max = 9999, now = false, name, children }: { max?: number; op: (w: number) => Omit<Op, 'W' | 'H' | 'uid'> | null; h: number; now?: boolean; name: string; children?: ReactNode }) {
  const box = useRef<HTMLDivElement>(null), art = useRef<HTMLDivElement>(null), [w, setW] = useState(0), [uid] = useState(() => 's' + ids++), { R, bad, again } = useMap(now)
  useLayoutEffect(() => { const e = box.current!, f = () => setW(Math.min(Math.round(e.clientWidth), max)); f(); const o = new ResizeObserver(f); o.observe(e); return () => o.disconnect() }, [bad])
  const o = w ? op(w) : null, key = JSON.stringify(o && { ...o, at: o.at?.id, areas: o.areas?.length })
  const svg = useMemo(() => R && o ? make({ ...o, W: w, H: h, uid, now, relief: o.relief ?? relief() }, R.D, R.P) : '', [R?.D.base, R?.D.now, R?.D.anc, R?.D.terr, R?.P, key, w, h, now])
  useLayoutEffect(() => { if (art.current) art.current.innerHTML = svg }, [svg, bad])
  if (bad) return <Fail what="The map" go={again} />
  return <div ref={box} className="relative overflow-hidden rounded-[16px] shadow-1" style={{ height: h }}><div ref={art} role="img" aria-label={name} className="pic absolute inset-0 [&_svg]:pointer-events-none [&_svg]:h-full [&_svg]:w-full" />{!svg && <p role="status" className="absolute inset-0 flex items-center justify-center text-[.875rem] text-muted">Drawing the map…</p>}{children}</div>
}
export const FullButton = ({ go }: { go: () => void }) => <button type="button" aria-label="Open the full map" onClick={go} className="absolute top-[10px] right-[10px] z-2 flex h-[44px] w-[44px] items-center justify-center rounded-[12px] bg-surface shadow-1"><Sign n="full" size={20} w={2} /></button>
