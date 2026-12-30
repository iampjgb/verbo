import { useEffect, useMemo, useRef, useState } from 'react'
import type { Go } from '../App'
import { BOOKS, textFile, type Text } from '../lib/bible'
import { isBad, peek, want } from '../lib/data'
import { useData } from '../lib/data'
import { useStore } from '../lib/store'
import { Wait } from '../library/parts'
import { FONTS } from '../read/Chapter'
import { Icon } from '../ui/Icon'
import { toast } from '../ui/toast'
import './charts.css'
import { reader } from './Charts'
import { bookAt, model, momentAt, type Event as Ev, type Moments, type Old } from './harmony'
import { save, useSaved } from './keep'
import { Chain } from './parts'
import { stage, type Stage } from './stage'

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
    <div className="absolute inset-0 flex flex-col">
      <header className="z-6 flex flex-none items-center gap-1 px-1.5 pt-[calc(6px+env(safe-area-inset-top))] pb-1.5">
        <button type="button" className="icb" aria-label="Back" onClick={back}><Icon n="back" /></button><h1 className="min-w-0 flex-1 truncate font-serif text-[1.25rem] font-semibold">{X?.n ?? 'Event'}</h1>
        {X && X.acc.length > 1 && n > 1 && <button type="button" aria-label="Move the accounts together" aria-pressed={linked} className={`icb ${linked ? 'bg-primary text-on-primary' : ''}`} onClick={() => { save('harmlink', linked ? 0 : null); toast(linked ? 'Each account scrolls by itself' : 'The accounts move together') }}><Chain /></button>}
      </header>
      <div className="mx-auto flex min-h-0 w-full max-w-190 flex-1 flex-col px-3.5 pt-0.5 pb-[calc(12px+env(safe-area-inset-bottom))]">
        {n > 1 && <div className="mb-2 flex flex-none items-center gap-2">
          <button type="button" className="icb bg-chip disabled:opacity-35" aria-label="Previous moment" disabled={now <= 0} onClick={() => setM(now - 1)}><Icon n="back" /></button>
          <div aria-live="polite" className="min-w-0 flex-1 text-center"><b className="block font-serif text-[1.125rem] leading-tight font-semibold">{X!.ms[now][0]}</b><small className="mt-px block text-[.8125rem] font-medium text-muted">{X!.checked ? 'Moment ' : 'Matched automatically · '}{now + 1} of {n}</small></div>
          <button type="button" className="icb bg-chip disabled:opacity-35" aria-label="Next moment" disabled={now >= n - 1} onClick={() => setM(now + 1)}><Icon n="next" /></button>
        </div>}
        {X === null ? <p className="py-4 text-muted">There is no such event.</p> : (!X || !ready) && <Wait files={X ? files : wait} what="This event" />}
        <div ref={box} className={X && ready ? 'hvw' : 'hidden'} />
      </div>
    </div>
  )
}
