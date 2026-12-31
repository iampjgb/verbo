import { useId, type ReactNode } from 'react'
import { dust } from '../ink/geo'
import type { Mark } from './core'

// A pencil line (a mark with g: 1) is its color with small gaps in it, like graphite on paper: the live app's mbGrain, one pattern for each color on the page
const DUST = dust(420, 11)
export function useGrain(L: Mark[], col: (s: Mark) => string): { url: (c: string) => string; defs: ReactNode } {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, ''), url = (c: string) => `url(#${id}g${c.replace(/[^a-z0-9]/gi, '')})`
  const cs = [...new Set(L.filter(s => s.g).map(col))]
  const defs = cs.length ? <defs>{cs.map(c => <pattern key={c} id={`${id}g${c.replace(/[^a-z0-9]/gi, '')}`} width="16" height="16" patternUnits="userSpaceOnUse">
    <rect width="16" height="16" fill={c} fillOpacity=".6" />
    <path d={DUST} stroke={c} strokeWidth=".42" strokeLinecap="round" strokeOpacity=".6" />
  </pattern>)}</defs> : null
  return { url, defs }
}
