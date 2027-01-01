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
