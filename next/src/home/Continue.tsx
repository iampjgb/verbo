import { lazy, Suspense, useMemo } from 'react'
import type { Go } from '../App'
import { BOOKS, bookName, headFile, textFile, verName, type Heads, type Text } from '../lib/bible'
import { useData } from '../lib/data'
import { menu } from '../lib/nav'
import { get, put, useStore } from '../lib/store'
import { iso, planKey, planNow } from '../lib/today'
import { toast } from '../ui/toast'
import { Ic } from './bits'

const LastBook = lazy(() => import('./LastBook'))
const PILL = 'inline-flex min-h-[44px] flex-1 items-center justify-center gap-[6px] rounded-full border px-[12px] text-center text-[.8125rem] font-semibold whitespace-nowrap active:opacity-70 txl:min-h-[52px] txl:w-full txl:flex-none'

// Where reading goes on. Someone who has read nothing yet sees Start reading, with a plan as the second choice
export function Continue({ read, go }: { read: () => void; go: Go }) {
  const { b, c, v } = useStore('place'), { ver } = useStore('prefs'), { list } = useStore('plans'), days = useStore('days').list, books = Object.keys(useStore('shelf').places).length > 0, P = planNow(list), plan = P?.plan
  const n = useData<Text>(textFile(ver, b))?.[c]?.length ?? 0, f = headFile(ver) ?? 'heads.json', own = useData<Heads>(f)?.[BOOKS[b][0]]?.[c], bsb = useData<Heads>(own?.length ? null : 'heads.json')?.[BOOKS[b][0]]?.[c], H = own?.length ? own : bsb
  const head = useMemo(() => H?.filter(h => !h[2] && h[0] <= v).pop()?.[1], [H, v])
  const inPlan = !!P?.today.some(([x, y]) => x === b && y === c), done = !!plan?.read[planKey(b, c)], pct = n ? Math.round(v / n * 100) : 0, anew = b === 42 && c === 1 && v <= 1 && !done && !days.length
  const next = P && !inPlan && !P.done ? P.today.find(([x, y]) => !P.plan.read[planKey(x, y)]) : null
  const mark = () => { if (!plan || !P) return; const r = { ...plan.read, [planKey(b, c)]: iso() }; put('plans', { list: get('plans').list.map(p => p.id === plan.id ? { ...p, read: r } : p) }); toast(P.today.every(([x, y]) => r[planKey(x, y)]) ? 'Today’s reading is done' : 'Marked as read') }
  return (
    <section aria-label={anew ? 'Start reading' : 'Continue reading'} className="card flex flex-col gap-[2px] p-[16px] leading-[normal]">
      <div className="flex min-h-[24px] flex-wrap items-center justify-between gap-[8px]"><p className="text-[.8125rem] font-semibold text-muted">{anew ? 'Start reading' : 'Continue reading'}</p>{inPlan && <span className="rounded-full bg-ok-tint px-[8px] py-[4px] text-[max(11px,.75rem)] font-semibold text-ok">Today’s plan reading</span>}</div>
      <p className="mt-[4px] font-serif text-[calc(25px*var(--tb))] leading-[1.15] font-semibold">{bookName(b, ver)} {c}</p>
      {head && <p className="mt-[2px] text-[.875rem] text-ink2">{head}</p>}
      <p className="mt-[2px] min-h-[15px] text-[max(11px,.75rem)] text-muted">{n ? anew ? `${n} verses · ` : `Verse ${v} of ${n} · ` : ''}{verName(ver).replace(/ \(\d+\)$/, '')}</p>
      {!anew && <div role="progressbar" aria-label="How far you are in the chapter" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} className="mt-[8px] mb-[10px] h-[6px] overflow-hidden rounded-[3px] bg-chip"><i className="block h-full rounded-[3px] bg-primary" style={{ width: `${pct}%` }} /></div>}
      <div className={`flex items-center gap-[10px] txl:flex-col ${anew ? 'mt-[14px]' : ''}`}>
        <button type="button" className={`${PILL} border-primary bg-primary text-on-primary shadow-p`} onClick={read}>{anew ? 'Start' : 'Continue'}</button>
        {anew && !list.length && <button type="button" className={`${PILL} border-control bg-surface`} onClick={() => menu('plans')}>Choose a plan</button>}
        {inPlan && !done && <button type="button" className={`${PILL} border-control bg-surface`} onClick={mark}><Ic n="check" size={16} />Mark read</button>}
        {inPlan && done && <span className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-[6px] text-[.8125rem] font-semibold text-ok"><Ic n="check" size={16} />Read today</span>}
      </div>
      {next && P && <button type="button" className={PLUS} onClick={() => go({ b: next[0], c: next[1], v: 1 })}><Ic n="plan" className="text-ok" /><span className="min-w-0 flex-1">Today’s plan: {BOOKS[next[0]][0]} {next[1]} · Day {P.i + 1} of {P.def.days.length}</span><Ic n="next" size={16} className="text-muted" /></button>}
      {books && <Suspense><LastBook className={PLUS} /></Suspense>}
    </section>
  )
}
const PLUS = 'mt-[12px] flex min-h-[44px] items-center gap-[10px] rounded-[14px] bg-chip px-[12px] py-[10px] text-[.8125rem] font-semibold active:opacity-70'
