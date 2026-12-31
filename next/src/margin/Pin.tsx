import { lazy, Suspense, type KeyboardEvent, type MouseEvent } from 'react'
import { Safe } from '../read/safe'
import { closePin, openPin, usePin } from './pins'

const PinSheet = lazy(() => import('./Mini').then(m => ({ default: m.PinSheet })))

// a small pencil after a verse where the reader wrote beside it in the Margin Bible. It opens the drawer "Your margin"
// The word joiner in front keeps it on the line of the verse's last word. small: two columns, where it is a little smaller
export function Pin({ b, c, v, small }: { b: number; c: number; v: number; small?: boolean }) {
  const go = (e: MouseEvent | KeyboardEvent) => { e.preventDefault(); e.stopPropagation(); openPin(b, c, v) }
  return (
    <span role="button" tabIndex={0} aria-label={`You wrote beside verse ${v}. See your margin`} data-pin={v} onClick={go} onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') go(e) }}
      className="group relative inline cursor-pointer whitespace-nowrap select-none focus-visible:outline-none">
      {'\u2060'}
      <i className={`relative inline-grid place-items-center bg-tint align-middle text-primary not-italic after:absolute after:-inset-[10px] after:content-[''] group-focus-visible:outline-3 group-focus-visible:outline-accent ${small ? 'my-[-4px] mr-px ml-[5px] h-[20px] w-[20px] rounded-[7px]' : 'my-[-4px] mr-px ml-[5px] h-[24px] w-[24px] rounded-[8px]'}`}>
        <svg width={small ? 12 : 15} height={small ? 12 : 15} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 20l1-4L16 5l3 3L8 19z" /><path d="M14 7l3 3" /></svg>
      </i>
    </span>
  )
}

// the drawer, once, under the reader
export function PinHost() {
  const at = usePin()
  return at && <Safe quiet><Suspense><PinSheet key={`${at.b}/${at.c}/${at.v}`} {...at} onClose={closePin} /></Suspense></Safe>
}

// a chapter of the Margin Bible among the notes of the Journal's All: vs, its verses, and kd, the kinds of marks
export function MarginRow({ id, title, vs, kd, at, open }: { id: string; title: string; vs: string; kd: string; at: number; open: () => void }) {
  const text = [vs, kd].filter(Boolean).join(' \u00B7 ')
  return (
    <button type="button" data-mb={id} onClick={open} className="flex min-h-14 w-full items-center gap-3 px-4 py-2.5">
      <span className="sr-only">{`${title}, margin, ${vs}, ${kd}`}</span>
      <span aria-hidden="true" className="flex h-9 w-9 flex-none items-center justify-center rounded-[10px] bg-chip"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 20l1-4L16 5l3 3L8 19z" /><path d="M14 7l3 3" /></svg></span>
      <span aria-hidden="true" className="min-w-0 flex-1 text-left"><span className="block truncate text-[.9375rem] font-semibold">{title}</span><span className="block truncate text-[.8125rem] text-muted">{text || 'Margin'}</span></span>
      <span aria-hidden="true" className="flex-none text-[.8125rem] text-muted">{at ? new Date(at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : ''}</span>
    </button>
  )
}
