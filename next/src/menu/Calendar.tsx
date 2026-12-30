import { useState } from 'react'
import { BOOKS } from '../lib/bible'
import { menu, menuShut } from '../lib/nav'
import { useStore } from '../lib/store'
import { iso, planNow } from '../lib/today'
import { goTo } from './go'
import { Ic, IB, Lbl, Page, Row } from './frame'

let kept = 0
export function Calendar() {
  const [off, setOff] = useState(kept), { list } = useStore('days'), { b, c, v } = useStore('place'), P = planNow(useStore('plans').list), now = new Date(), m = new Date(now.getFullYear(), now.getMonth() + off, 1), got = new Set(list), today = iso(now)
  const days = Array.from({ length: new Date(m.getFullYear(), m.getMonth() + 1, 0).getDate() }, (_, i) => iso(new Date(m.getFullYear(), m.getMonth(), i + 1))), n = days.filter(d => got.has(d)).length, step = (d: number) => { kept = off + d; setOff(kept) }
  void menuShut
  return <Page title="Calendar">
    <div className="flex items-center gap-[4px]"><h3 aria-live="polite" className="flex-1 font-serif text-[calc(22px*var(--tb))] font-semibold">{m.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</h3><button type="button" aria-label="Month before" onClick={() => step(-1)} className={IB}><Ic n="back" size={20} zoom /></button><button type="button" aria-label="Month after" onClick={() => step(1)} className={IB}><Ic n="next" size={20} zoom /></button></div>
    <div className="grid grid-cols-7 gap-[4px]">
      {['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].map(t => <span key={t} role="img" aria-label={t} className="text-center text-[max(11px,.75rem)] font-semibold text-muted">{t[0]}</span>)}
      {Array.from({ length: m.getDay() }, (_, i) => <span key={-i - 1} />)}
      {days.map((d, i) => { const read = got.has(d), on = d === today; return <span key={d} role="img" data-read={read || undefined} aria-label={`${i + 1}${on ? ', today' : ''}${read ? ', read' : ''}`} className={`box-border flex h-[40px] items-center justify-center rounded-[20px] text-[.875rem] ${read ? 'bg-ok-tint text-ok ink:bg-primary ink:text-on-primary' : ''} ${read || on ? 'font-bold' : ''} ${on ? 'border-2 border-primary' : ''} ${read && on ? 'shadow-[inset_0_0_0_2px_var(--bg)]' : ''}`}>{i + 1}</span> })}
    </div>
    <p className="text-[.8125rem] text-muted">{n ? `You read on ${n} ${n === 1 ? 'day' : 'days'} this month. Those days are filled in; today has a ring.` : 'Days you read are filled in; today has a ring.'}</p>
    <section className="flex flex-col gap-[10px] rounded-[16px] bg-surface p-[16px] shadow-1"><Lbl>Today, {now.getDate()} {now.toLocaleDateString('en-US', { month: 'long' })}</Lbl>
      <Row zoom className="min-h-[44px]! px-0! py-[4px]!" size={20} ic="book" text={`Keep reading ${BOOKS[b][0]} ${c}${v > 1 ? ` from verse ${v}` : ''}`} go={() => goTo({ b, c, v })} arrow={<Ic n="next" size={18} zoom />} />
      <Row zoom className="min-h-[44px]! px-0! py-[4px]!" size={20} tone="text-ok" ic="plans" text={P ? P.def.name : 'Start a plan'} go={() => menu('plans')} arrow={<Ic n="next" size={18} zoom />} />
    </section>
  </Page>
}
