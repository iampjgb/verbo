// The verse of the day's drawers (the live app's ovVotdMore and ovVotdWid): Background, Save, Use as a widget, Open in Bible, other days;
// and Use as a widget: a Lock Screen picture, or keep it on Verbo's Home
import { useState } from 'react'
import { Icon } from '../../ui/Icon'
import { Sheet } from '../../ui/Sheet'
import { toast } from '../../ui/toast'
import { has, openW, pinVotd } from '../widgets/defs'
import { Wic, WIcon, type WIconName } from '../widgets/icons'
import type { Kind } from '../widgets/defs'
import { get, put, useStore } from '../../lib/store'
import { BackgroundSheet } from './Background'
import { lockPicture } from './lock'

export type Votd = { ref: string; text: string; quote: string; open: () => void }
type Page = 'more' | 'bg' | 'wid'

function Line({ ic, kc, t, d, go, arrow = true, pressed }: { ic: WIconName; kc: Kind; t: string; d: string; go: () => void; arrow?: boolean; pressed?: boolean }) {
  return (
    <button type="button" onClick={go} aria-pressed={pressed} className="flex min-h-15 w-full items-center gap-3 rounded-[10px] py-2.5 text-left">
      <Wic n={ic} kc={kc} />
      <span className="flex min-w-0 flex-1 flex-col gap-0.5"><span className="text-[.9375rem] font-semibold text-ink">{t}</span><span className="text-[.8125rem] leading-[1.4] text-muted">{d}</span></span>
      {arrow && <span className="text-muted"><Icon n="next" size={18} /></span>}
    </button>
  )
}

// off: how many days back; past days come from Earlier day and Later day, 30 at most
export function VotdSheets({ start, v, off, setOff, close }: { start: Page; v: Votd; off: number; setOff: (n: number) => void; close: () => void }) {
  const [page, setPage] = useState<Page>(start), { bg } = useStore('votd')
  const saved = !!useStore('marks')[v.ref] // the live app's votdSave: the verse in verbo-read's marks
  useStore('widgets') // Keep on Verbo's Home changes when the list does
  if (page === 'bg') return <BackgroundSheet onClose={close} quote={v.quote} refText={v.ref} />
  if (page === 'wid') {
    const on = has('votd')
    return (
      <Sheet title="Use as a widget" onClose={close}>
        <div className="flex flex-col gap-3 pt-1">
          <Line ic="image" kc="blue" t="Lock Screen picture" d="A tall picture of the verse to save and set as your wallpaper" go={() => void lockPicture({ text: v.text, ref: v.ref, bg })} />
          <Line ic="grid" kc="rose" t={on ? 'Already on Verbo’s Home' : 'Keep on Verbo’s Home'} d={on ? 'It’s in Explore. Tap to edit them.' : 'Adds it to Explore, at the top'} go={() => { close(); if (!pinVotd()) openW('edit') }} />
          <p className="mt-1.5 text-[.84375rem] leading-[1.5] text-muted">A widget on your phone’s Home Screen needs an app from the App Store. Verbo is a web app, so it can’t add one there.</p>
        </div>
      </Sheet>
    )
  }
  return (
    <Sheet title={v.ref} onClose={close}>
      <div className="flex flex-col gap-3 pt-1">
        <Line ic="image" kc="blue" t="Background" d="Pick a scene or a color for the card" go={() => setPage('bg')} />
        <Line ic="bm" kc="rose" t={saved ? 'Saved as a bookmark' : 'Save as a bookmark'} d="Find it later in Your marks in the Library" arrow={false} pressed={saved} go={() => { const { [v.ref]: had, ...m } = get('marks'); if (had) { put('marks', m); toast('Bookmark removed') } else { put('marks', { ...m, [v.ref]: true }); toast('Bookmarked ' + v.ref) } }} />
        <Line ic="grid" kc="violet" t="Use as a widget" d="A Lock Screen picture, or keep it on Verbo’s Home" go={() => setPage('wid')} />
        <Line ic="book" kc="green" t="Open in Bible" d="Read it in its chapter" go={() => { close(); v.open() }} />
        <div role="group" aria-label="Other days" className="mt-2.5 flex gap-2">
          <button type="button" className="btn flex-1 gap-1 border border-control bg-surface px-2 text-[.875rem] disabled:opacity-40" disabled={off >= 30} onClick={() => setOff(Math.min(30, off + 1))}><Icon n="back" size={16} />Earlier day</button>
          {off > 0 && <button type="button" className="btn flex-1 border border-control bg-surface px-2 text-[.875rem]" onClick={() => setOff(0)}>Today</button>}
          <button type="button" className="btn flex-1 gap-1 border border-control bg-surface px-2 text-[.875rem] disabled:opacity-40" disabled={off <= 0} onClick={() => setOff(Math.max(0, off - 1))}>Later day<Icon n="next" size={16} /></button>
        </div>
      </div>
    </Sheet>
  )
}
export { WIcon }
