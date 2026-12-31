import { useCallback, useRef } from 'react'
import { useAudio } from '../audio/start'
import { usePins } from '../margin/pins'
import { useStore } from '../lib/store'
import { Chapter } from './Chapter'
import { usePager, type Shown } from './pager'
import type { PaneProps } from './pane'
import './pages.css'

// One pane, read in pages: the text begins under the top bar and ends above the page number, and only turning a page moves it
const TOP = 65, FOOT = 34
export default function Single(p: PaneProps) {
  const f = useStore('prefs'), num = useRef<HTMLParagraphElement>(null), listening = useAudio(s => s.on), here = useStore('place'), pins = usePins(here.b, here.c, f.pen) // the pencils move the words too
  const { at, body, pane, sel, mark, lift } = usePager({
    p, art: true, look: [f.fs, f.font, f.sp, f.nums, f.letters, f.par, f.pics, f.ts, [...pins].join(' ')].join(),
    gap: useCallback((B: HTMLElement) => parseFloat(getComputedStyle(B).columnGap), []),
    high: useCallback((room: number) => Math.max(80, room - TOP - FOOT), []),
    shown: useCallback((x: Shown | null) => { num.current!.textContent = x ? `${x.page} of ${x.pages}` : '' }, []),
  })
  return (
    // on wide screens the player of Read aloud lies over the reader: the page ends above it
    <div {...pane} className={`absolute inset-x-0 top-[env(safe-area-inset-top)] touch-pinch-zoom overflow-hidden outline-none ${listening ? 'bottom-0 lg:bottom-[68px]' : 'bottom-0'}`}>
      {/* only the page being read shows: the ones beside it lie outside this box */}
      <div className="relative mx-auto h-full max-w-[704px] overflow-clip leading-[normal] [@media(min-width:560px)_and_(max-height:559.98px)]:max-w-[684px] [@media(min-width:640px)_and_(min-height:760px)]:max-w-[720px]">
        <div ref={body} data-pages style={{ translate: lift ? `0px ${-lift}px` : undefined }}
          className="absolute inset-x-[22px] top-[65px] gap-[44px] [columns:auto_9999px] transition-[translate] duration-240 ease-[ease] [column-fill:auto] [orphans:1] [widows:1] [@media(min-width:640px)_and_(min-height:760px)]:inset-x-[30px] [@media(min-width:640px)_and_(min-height:760px)]:gap-[60px]">
          <Chapter key={at} i={at} sel={sel} flash={mark && !mark.lit ? mark.v : 0} glow={mark?.lit ? mark.v : 0} open />
        </div>
        <p ref={num} data-leafno aria-hidden="true" className={`absolute inset-x-0 bottom-[8px] text-center text-[max(11px,min(.75rem,15px))] leading-[16px] font-semibold text-muted ${lift ? 'invisible' : ''}`} />
      </div>
    </div>
  )
}
