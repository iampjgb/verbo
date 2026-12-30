import type { ReactNode } from 'react'
import { BOOKS, LANG, gap, textFile, type Text } from '../lib/bible'
import { isBad, useData } from '../lib/data'
import { peek } from '../lib/nav'
import { useStore } from '../lib/store'

export function Seg<T extends string>({ name, list, now, on }: { name: string; list: [T, string][]; now: T; on: (x: T) => void }) {
  return <div role="group" aria-label={name} className="flex flex-none flex-wrap rounded-[24px] bg-chip p-1">{list.map(([k, t]) => <button key={k} type="button" aria-pressed={k === now} onClick={() => on(k)} className={`min-h-11 flex-auto rounded-full px-1.5 text-center text-[.875rem] font-semibold ${k === now ? 'bg-(--raised) shadow-1' : 'text-muted'}`}>{t}</button>)}</div>
}
export const H = ({ children, side }: { children: ReactNode; side?: ReactNode }) => <div className="flex min-h-11 items-center justify-between gap-2 px-1 pt-3 pb-1"><h2 className="text-[.875rem] font-semibold text-muted">{children}</h2>{side}</div>
export const box = 'w-full rounded-2xl border border-line bg-surface text-left'
export const Note = ({ children }: { children: ReactNode }) => <p className="mt-5 px-1 text-[.8125rem] leading-normal text-muted">{children}</p>
export const Pill = ({ children, main, onClick, className = '', ...p }: { children: ReactNode; main?: boolean; onClick: () => void; className?: string } & React.ButtonHTMLAttributes<HTMLButtonElement>) => <button type="button" onClick={onClick} className={`btn ${main ? 'bg-primary text-on-primary shadow-p' : 'border border-control bg-surface'} ${className}`} {...p}>{children}</button>

export type Spot = { b: number; c: number; v: number; z?: number }
export function spot(r: string): Spot { const m = /^(.+) (\d+):(\d+)(?:[-–](\d+))?$/.exec(r)!; return { b: BOOKS.findIndex(x => x[0] === m[1]), c: +m[2], v: +m[3], ...(m[4] ? { z: +m[4] } : {}) } }
export const see = (r: string | Spot) => peek({ kind: 'verse', ...(typeof r === 'string' ? spot(r) : r) })
// the words of a verse in the Bible being read, up to three verses of a range (the live app's xRefText)
export function Words({ at }: { at: string | Spot }) {
  const { ver } = useStore('prefs'), { b, c, v, z = v } = typeof at === 'string' ? spot(at) : at, f = textFile(ver, b), A = useData<Text>(f)?.[c]
  if (!A) return <span className="text-muted">{isBad(f) ? 'The verse couldn’t be loaded.' : 'Getting the verse…'}</span>
  const t = A.slice(v - 1, Math.min(z, v + 2)).filter(Boolean).join(' ')
  return <span lang={LANG[ver] ?? 'en'}>{t ? t + (z - v >= 3 ? ' …' : '') : gap(ver, A, v - 1)}</span>
}
export const Down = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="pointer-events-none flex-none"><path d="m6 9 6 6 6-6" /></svg>
export const Swap = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="flex-none"><path d="M8 4v16M4 8l4-4 4 4M16 20V4M12 16l4 4 4-4" /></svg>
export const Chain = () => <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M10 14a4 4 0 0 0 6 .4l3-3a4 4 0 0 0-5.700-5.700l-1.300 1.300M14 10a4 4 0 0 0-6-.4l-3 3a4 4 0 0 0 5.700 5.700l1.300-1.300" /></svg>
// a list to choose from, drawn as a button: the phone's own list opens over it
export function Choice({ name, list, now, on, shown, className = '' }: { name: string; list: [string, string][]; now: string; on: (x: string) => void; shown: string; className?: string }) {
  return <label className={`relative flex min-h-12 min-w-0 items-center justify-between gap-2 rounded-full border border-control bg-surface px-4 text-[1rem] font-semibold has-focus-visible:outline-3 has-focus-visible:outline-accent ${className}`}><span aria-hidden="true" className="min-w-0 truncate">{shown}</span><Down /><select aria-label={name} value={now} onChange={e => on(e.target.value)} className="absolute inset-0 h-full w-full cursor-pointer text-[max(16px,1rem)] opacity-0">{list.map(([k, t]) => <option key={k} value={k}>{t}</option>)}</select></label>
}
