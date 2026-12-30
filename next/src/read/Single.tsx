import { useCallback, useEffect } from 'react'
import { textFile } from '../lib/bible'
import { useStore } from '../lib/store'
import { Chapter } from './Chapter'
import { useEndless } from './endless'
import { keys, tap, type PaneProps } from './pane'

export default function Single(p: PaneProps) {
  const { ver } = useStore('prefs'), { sel, setSel, setBars, top } = p
  const E = useEndless({ jump: p.jump, files: b => [textFile(ver, b)], top: 57, land: .25, bars: setBars, opened: useCallback(() => { setSel(null); setBars(true) }, [setSel, setBars]), cur: p.cur }), act = tap(p)
  useEffect(() => { top.current = E.mark; return () => { top.current = null } }, [E.mark, top])
  return (
    <div ref={E.sc} className="absolute inset-0 touch-pan-y overflow-x-hidden overflow-y-auto [overflow-anchor:none]" data-reader tabIndex={-1} onClick={act} onKeyDown={keys(act)}>
      <div ref={E.body} className="mx-auto max-w-[704px] px-[22px] pt-[calc(77px+env(safe-area-inset-top))] pb-[140px] leading-[normal] [@media(min-width:560px)_and_(max-height:559.98px)]:max-w-[684px] [@media(min-width:640px)_and_(min-height:760px)]:max-w-[720px] [@media(min-width:640px)_and_(min-height:760px)]:px-[30px]">
        {E.list.map(i => <Chapter key={i} i={i} sel={sel && sel[0] === i ? sel : null} flash={E.flash(i)} glow={E.glow(i)} open={i === E.cur} />)}
      </div>
    </div>
  )
}
