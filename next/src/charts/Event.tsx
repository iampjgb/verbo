import { useEffect, useMemo, useRef, useState } from 'react'
import type { Go } from '../App'
import { BOOKS, textFile, type Text } from '../lib/bible'
import { isBad, peek, want } from '../lib/data'
import { useData } from '../lib/data'
import { useStore } from '../lib/store'
import { Head, Note, PAGE, Wait } from '../library/parts'
import { IB, Ic } from '../menu/frame'
import { FONTS } from '../read/Chapter'
import { toast } from '../ui/toast'
import './charts.css'
import { reader } from './Charts'
import { bookAt, model, momentAt, type Event as Ev, type Moments, type Old } from './harmony'
import { save, useSaved } from './keep'
import { Chain } from './parts'
import { stage, type Stage } from './stage'

const ROUND = 'flex h-[46px] w-[46px] flex-none items-center justify-center rounded-full bg-chip active:opacity-70 disabled:opacity-35'
// Where a person was in each event, until the app is closed: reading one account and coming back shows the same moment
const was = new Map<string, number>()
export default function Event({ id, at, go, back }: { id: string; at: { b: number; c: number; v: number } | null; go: Go; back: () => void }) {
  const old = id[0] === 'o', H = useData<Ev[]>(old ? null : 'harmony.json'), M = useData<Moments>(old ? null : 'harmony-moments.json'), T = useData<Old[]>(old ? 'ot-parallels.json' : null), prefs = useStore('prefs'), { ver, fs, font } = prefs
  const X = useMemo(() => (old ? T : H && M) ? model(id, H, M, T) : undefined, [id, old, H, M, T]), files = useMemo(() => X ? [...new Set(X.acc.map(a => textFile(ver, bookAt(a.b))))] : [], [X, ver])
  useData<Text>(files[0] ?? null); useEffect(() => files.forEach(f => { if (!peek(f) && !isBad(f)) void want(f) }), [files])
  const ready = files.length > 0 && files.every(f => peek(f)), linked = useSaved<number>('harmlink') !== 0, [m, setM0] = useState<number | null>(null), [big, setBig] = useState<number | null>(null), box = useRef<HTMLDivElement>(null), st = useRef<Stage | null>(null), read = useRef(reader(go)); read.current = reader(go)
  const n = X?.ms.length ?? 0, now = Math.min(m ?? was.get(id) ?? (X && at ? momentAt(X, BOOKS[at.b][0], at.c, at.v) : 0), Math.max(0, n - 1)), setM = (k: number) => { was.set(id, k); setM0(k) }
  useEffect(() => {
    if (!X || !ready || !box.current) return
    const s = stage(box.current, X, ver, (b, c) => peek<Text>(textFile(ver, bookAt(b)))?.[c], { fs, font: FONTS[font] ?? FONTS.Literata }, { moment: setM, big: setBig, read: (b, c, v) => read.current(b, c, v) }); st.current = s
    return () => { s.end(); st.current = null }
  }, [X, ready, ver, fs, font])
  useEffect(() => { st.current?.show(now, big, linked) }, [now, big, linked, X, ready, ver, fs, font])
  const wait = old ? ['ot-parallels.json'] : ['harmony.json', 'harmony-moments.json']
  return (
    <div className={PAGE}>
      <Head line title={X?.n ?? 'Event'} back={back} tool={X && X.acc.length > 1 && n > 1 ? <button type="button" aria-label="Move the accounts together" aria-pressed={linked} className={`${IB} ${linked ? 'bg-primary text-on-primary' : ''}`} onClick={() => { save('harmlink', linked ? 0 : null); toast(linked ? 'Each account scrolls by itself' : 'The accounts move together') }}><Chain /></button> : undefined} />
      <div className="flex min-h-0 flex-1 flex-col px-[14px] pt-[2px] pb-[calc(12px+env(safe-area-inset-bottom))]">
        {n > 1 && <div className="mb-[9px] flex flex-none items-center gap-[8px]">
          <button type="button" className={ROUND} aria-label="Previous moment" disabled={now <= 0} onClick={() => setM(now - 1)}><Ic n="back" w={2} /></button>
          <div aria-live="polite" className="min-w-0 flex-1 text-center"><b className="block font-serif text-[1.125rem] leading-[1.25] font-semibold">{X!.ms[now][0]}</b><small className="mt-px block text-[.8125rem] font-medium text-muted">{X!.checked ? 'Moment ' : 'Matched automatically · '}{now + 1} of {n}</small></div>
          <button type="button" className={ROUND} aria-label="Next moment" disabled={now >= n - 1} onClick={() => setM(now + 1)}><Ic n="next" w={2} /></button>
        </div>}
        {X === null ? <Note>There is no such event.</Note> : (!X || !ready) && <Wait files={X ? files : wait} what="This event" />}
        <div ref={box} className={X && ready ? 'hvw' : 'hidden'} />
      </div>
    </div>
  )
}
