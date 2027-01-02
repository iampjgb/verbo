import { useEffect, useRef, type ReactNode } from 'react'
import { Icon } from '../ui/Icon'
import { stepText, steps, type Verse } from './core'
import { TabsSq } from '../tabs/Square'

const G: Record<string, string> = {
  play: 'M8 5.5v13l11-6.5z', stop: 'M7 6h10v12H7z', pause: 'M7 5h4v14H7zM13 5h4v14h-4z', // filled
  quiz: 'M9.2 9a2.9 2.9 0 1 1 4.3 2.5c-.9.5-1.5 1.1-1.5 2.2M12 17.2h.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z', ears: 'M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v6H5a1 1 0 0 1-1-1zM20 14h-3v6h2a1 1 0 0 0 1-1z',
  mic: 'M9 6a3 3 0 0 1 6 0v5a3 3 0 0 1-6 0zM5 11a7 7 0 0 0 14 0M12 18v3', down: 'm6 9 6 6 6-6', again: 'M4 12a8 8 0 1 0 2.5-5.800M4 4v4h4',
}
export const Glyph = ({ n, size = 18, w = 1.9 }: { n: string; size?: number; w?: number }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="flex-none"><path d={G[n]} /></svg>
export const Solid = ({ n, size = 24 }: { n: 'play' | 'stop' | 'pause'; size?: number }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="flex-none"><path d={G[n]} /></svg>

// top: a value that takes the page back to its top when it changes
export function Page({ title, back, tool, children, top }: { title: string; back: () => void; tool?: ReactNode; children: ReactNode; top?: unknown }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => { if (ref.current) ref.current.scrollTop = 0 }, [top])
  return (
    <div className="absolute inset-0 flex flex-col">
      <header className="mx-auto flex min-h-14 w-full max-w-195 flex-none items-center gap-1 pt-[calc(6px+env(safe-area-inset-top))] pr-4 pb-1.5 pl-1.5"><button type="button" className="icb" aria-label="Back" onClick={back}><Icon n="back" /></button><h1 className="min-w-0 flex-1 truncate font-serif text-[1.25rem] font-semibold">{title}</h1>{tool}<TabsSq /></header>
      <div ref={ref} className="min-h-0 flex-1 overflow-x-hidden overflow-y-auto"><div className="mx-auto flex min-h-full max-w-195 flex-col px-5 pt-2 pb-[calc(24px+env(safe-area-inset-bottom))]">{children}</div></div>
    </div>
  )
}
// six small steps; the words beside it, or its label, say how many are done
export function Steps({ x, label }: { x: Verse; label?: boolean }) {
  return <span role={label ? 'img' : undefined} aria-label={label ? stepText(x) : undefined} aria-hidden={label ? undefined : true} className="flex w-14.5 flex-none gap-0.5">{[0, 1, 2, 3, 4, 5].map(i => <i key={i} className={`h-[5px] flex-1 rounded-sm ${i < steps(x) ? 'bg-ink' : 'bg-chip'}`} />)}</span>
}
export const pill = 'btn border border-control bg-surface'
export const Label = ({ children }: { children: ReactNode }) => <h2 className="mt-5 mb-2 px-1 text-[.875rem] font-semibold text-muted">{children}</h2>
