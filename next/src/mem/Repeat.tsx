import { useEffect } from 'react'
import { LANG } from '../lib/bible'
import { useStore } from '../lib/store'
import { Icon } from '../ui/Icon'
import { name, useVerses } from './core'
import { Page } from './parts'
import { Round } from './Practice'
import { leaveRepeat, moveRepeat, openRepeat, opts, pauseRepeat, repeat, setRepeat, startRepeat, useVoices } from './sound'

export function Repeat({ back }: { back: () => void }) {
  const r = repeat.use(), l = useVerses(), x = l.find(y => y.id === r.ids[r.i]), P = opts().lr; useStore('memset'); useVoices()
  // opened by its address: ready, but silent until play is tapped, since a phone needs a tap for sound
  useEffect(() => { if (!repeat.get().ids.length) openRepeat(false); return () => { leaveRepeat(); repeat.set({ ids: [], i: 0, on: null }) } }, [])
  const side = (d: number, t: string) => <button type="button" aria-label={t} onClick={() => moveRepeat(d)} className="flex h-12.5 w-12.5 items-center justify-center rounded-full bg-chip"><Icon n={d < 0 ? 'back' : 'next'} size={26} w={2} /></button>
  const row = 'flex min-h-13.5 w-full items-center justify-between gap-3 px-3.5 text-[.96875rem] font-medium', val = 'text-[.9375rem] font-semibold'
  return (
    <Page title="Listen and repeat" back={back} tool={x && <span className="flex-none text-[.875rem] font-semibold text-muted">{r.i + 1} of {r.ids.length}</span>}>
      {!x ? <p className="text-muted">Add a memory verse first.</p> : <>
        <section className="card p-4"><h2 className="font-serif text-[1.25rem] font-semibold">{name(x)}</h2><p lang={LANG[x.ver] ?? 'en'} className="mt-2.5 min-h-47 font-serif text-[1.3125rem] leading-relaxed wrap-anywhere">{r.on === 'gap' ? '' : x.tx}</p></section>
        <p role="status" className="mt-5 mb-3.5 text-center font-semibold">{!r.on ? 'Paused' : r.on === 'load' ? 'Loading…' : r.on === 'gap' ? 'Your turn. Say it out loud.' : 'Listen'}</p>
        <div className="mb-5.5 flex items-center justify-center gap-6">{side(-1, 'Previous verse')}<Round big n={r.on ? 'pause' : 'play'} label={r.on ? 'Pause' : 'Play'} on={() => r.on ? pauseRepeat() : startRepeat()} />{side(1, 'Next verse')}</div>
        <div className="card py-1">
          <button type="button" role="switch" aria-checked={!!P.q} className={row} onClick={() => setRepeat({ q: P.q ? 0 : 1 })}><span>Quiet time to repeat<span className="block text-[.8125rem] font-normal text-muted">As long as the verse</span></span><span className={val}>{P.q ? 'On' : 'Off'}</span></button>
          <button type="button" className={row} onClick={() => setRepeat({ n: P.n % 3 + 1 })}><span>Play each verse</span><span className={val}>{P.n === 1 ? 'Once' : `${P.n} times`}</span></button>
          <button type="button" className={row} onClick={() => setRepeat({ r: P.r === 1 ? .8 : P.r === .8 ? .6 : 1 })}><span>Speed</span><span className={val}>{P.r}×</span></button>
        </div>
        <p className="mt-3 px-1 text-[.8125rem] leading-relaxed text-muted">Keep Verbo open. Your phone may stop the sound when the screen is locked.</p></>}
    </Page>
  )
}
