import type { ReactNode } from 'react'
import { BOOKS, LANG, gap, textFile, type Text } from '../lib/bible'
import { isBad, useData } from '../lib/data'
import { peek } from '../lib/nav'
import { useStore } from '../lib/store'

export const Foot = ({ children }: { children: ReactNode }) => <p className="mx-[4px] mt-[16px] text-[.8125rem] leading-[1.5] text-muted">{children}</p>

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
export const Down = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="pointer-events-none flex-none"><path d="m6 9 6 6 6-6" /></svg>
export const Swap = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="flex-none"><path d="M7 4v15M3.5 7.5 7 4l3.5 3.5M17 20V5M13.5 16.5 17 20l3.5-3.5" /></svg>
export const Chain = () => <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M10 14a4 4 0 0 0 6 .4l3-3a4 4 0 0 0-5.700-5.700l-1.300 1.300M14 10a4 4 0 0 0-6-.4l-3 3a4 4 0 0 0 5.700 5.700l1.300-1.300" /></svg>
