import { useEffect, useState } from 'react'
import { useKept } from '../../library/parts'
import { PILL } from '../../menu/frame'
import { Low } from '../../ui/Low'
import { calm } from '../../ui/move'
import { isDev, when, type Row } from '../db'
import { G, LINK } from './bits'
import { dayStart, month, moved, short } from './view'

// The Journal's calendar: a dot for a devotion and one for a note on each day. A tap on a day opens a drawer with what was written, and a way to write for that day
type Show = 'all' | 'dev' | 'note'
const WD = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
const first = (d: Date) => new Date(d.getFullYear(), d.getMonth(), 1).getTime()
export const longDay = (t: number) => { const d = new Date(t); return `${WD[d.getDay()]}, ${d.getDate()} ${month(d.getMonth())}${d.getFullYear() === new Date().getFullYear() ? '' : ' ' + d.getFullYear()}` }
const said = (l: Row[]) => { const a = l.filter(r => isDev(r.n)).length, b = l.length - a; return [a ? `${a} devotion${a > 1 ? 's' : ''}` : '', b ? `${b} note${b > 1 ? 's' : ''}` : ''].filter(Boolean).join(' and ') }
const Spot = ({ dv }: { dv: boolean }) => <i className={`block h-[6px] w-[6px] rounded-full ${dv ? 'bg-primary' : 'bg-muted'}`} />

export function Calendar({ rows, start, back, open, write }: { rows: Row[]; start: Show; back: () => void; open: (id: string) => void; write: (dev: boolean, day: number) => void }) {
  const now = new Date(), today = dayStart(now.getTime()), [at, setAt] = useKept('journal:month', first(now)), [show, setShow] = useState<Show>(start), [day, setDay] = useState<number | null>(null)
  const m = new Date(at), M = m.getMonth(), Y = m.getFullYear(), by = new Map<number, Row[]>(), sees = (r: Row) => show === 'all' || isDev(r.n) === (show === 'dev')
  for (const r of rows) { const t = when(r.n); if (t) { const k = dayStart(t), l = by.get(k); if (l) l.push(r); else by.set(k, [r]) } }
  const inM = rows.filter(r => { const d = new Date(when(r.n)); return d.getMonth() === M && d.getFullYear() === Y }), dn = inM.filter(r => isDev(r.n)).length
  const lead = m.getDay(), cells = Math.ceil((lead + new Date(Y, M + 1, 0).getDate()) / 7) * 7, days = [...by].filter(([k, l]) => { const d = new Date(k); return d.getMonth() === M && d.getFullYear() === Y && l.some(sees) }).length, name = month(M) + (Y === now.getFullYear() ? '' : ' ' + Y)
  const go = (k: number) => { setAt(new Date(Y, M + k, 1).getTime()); setDay(null) }
  useEffect(() => { // the tapped day stays in view above its drawer
    if (day === null) return
    const t = setTimeout(() => {
      const c = document.querySelector<HTMLElement>('[data-day][aria-pressed=true]'), sh = document.querySelector<HTMLElement>('dialog[open] [data-low-panel]'); let s = c?.parentElement; while (s && !/auto|scroll/.test(getComputedStyle(s).overflowY)) s = s.parentElement
      if (!c || !sh || !s) return; const top = innerHeight - sh.offsetHeight, r = c.getBoundingClientRect(), y = s.getBoundingClientRect().top
      if (r.bottom + 12 > top) s.scrollBy({ top: r.bottom + 12 - top, behavior: calm() ? 'auto' : 'smooth' }); else if (r.top < y + 8) s.scrollBy({ top: r.top - y - 8 })
    }, 60); return () => clearTimeout(t)
  }, [day])
  const L = day === null ? [] : (by.get(day) ?? []).filter(sees).sort((a, b) => +isDev(b.n) - +isDev(a.n) || when(a.n) - when(b.n)), P = `${PILL} flex-1 gap-[6px]! px-[10px]! whitespace-nowrap`, pri = 'border-primary bg-primary text-on-primary shadow-p', plain = 'border-control bg-surface shadow-[0_1px_2px_rgba(0,0,0,.04)]'
  return <>
    <div className="flex items-center"><button type="button" className={LINK} onClick={back}><G n="back" size={20} />Journal</button></div>
    <div className={`flex flex-col gap-[12px] ${day === null ? '' : 'pb-[62vh]'}`}>
      <div role="group" aria-label="Show on the calendar" className="-mx-[20px] flex gap-[8px] overflow-x-auto px-[20px] [scrollbar-width:none]">{([['all', 'Everything'], ['dev', `Devotions · ${dn}`], ['note', `Notes · ${inM.length - dn}`]] as [Show, string][]).map(([k, t]) => <button key={k} type="button" aria-pressed={show === k} onClick={() => { setShow(k); setDay(null) }} className={`min-h-[44px] flex-none rounded-full border px-[16px] text-center text-[.875rem] whitespace-nowrap active:opacity-70 ${show === k ? 'border-primary bg-primary font-semibold text-on-primary' : 'border-control bg-surface font-medium'}`}>{t}</button>)}</div>
      <div className="rounded-[20px] border border-line bg-surface p-[6px_6px_12px]">
        <div className="flex items-center justify-between gap-[8px] p-[2px_2px_2px_14px]"><b aria-live="polite" className="text-[1.0625rem] font-semibold">{month(M)} {Y}</b><span className="flex items-center">{at !== first(now) && <button type="button" className={LINK} onClick={() => { setAt(first(now)); setDay(null) }}>Today</button>}<button type="button" className="icb active:opacity-70" aria-label="Previous month" onClick={() => go(-1)}><G n="back" /></button><button type="button" className="icb active:opacity-70" aria-label="Next month" onClick={() => go(1)}><G n="next" /></button></span></div>
        <div className="grid grid-cols-[repeat(7,1fr)] justify-items-center gap-y-[2px]">
          {WD.map(t => <span key={t} aria-hidden="true" className="flex h-[26px] items-center text-[max(11px,.75rem)] font-semibold text-muted">{t.slice(0, 3)}</span>)}
          {Array.from({ length: cells }, (_, i) => {
            const d = new Date(Y, M, 1 - lead + i), t = d.getTime(), out = d.getMonth() !== M, l = (by.get(t) ?? []).filter(sees), on = day === t
            return <button key={t} type="button" data-day aria-pressed={on} aria-label={`${longDay(t)}${t === today ? ', today' : ''}${l.length ? ', ' + said(l) : ', nothing written'}`} onClick={() => { if (out) setAt(first(d)); setDay(t) }} className={`flex h-[50px] w-[44px] flex-col items-center rounded-[14px] pt-[6px] text-[.9375rem] focus-visible:-outline-offset-2 ${out ? 'opacity-40' : ''}`}>
              <span className={`flex h-[30px] w-[30px] items-center justify-center rounded-full ${on ? 'bg-primary font-bold text-on-primary' : t === today ? 'font-bold text-primary shadow-[inset_0_0_0_1.5px_var(--primary)]' : ''}`}>{d.getDate()}</span>
              <span aria-hidden="true" className="mt-[3px] flex h-[6px] gap-[3px]">{l.some(r => isDev(r.n)) && <Spot dv />}{l.some(r => !isDev(r.n)) && <Spot dv={false} />}</span></button> })}
        </div>
        <p aria-hidden="true" className="mx-[14px] mt-[8px] flex items-center gap-[16px] text-[.8125rem] text-muted">{show !== 'note' && <span className="inline-flex items-center gap-[6px]"><Spot dv />Devotion</span>}{show !== 'dev' && <span className="inline-flex items-center gap-[6px]"><Spot dv={false} />Note</span>}</p>
      </div>
      <p className="mx-[4px] text-[.875rem] leading-[1.4] text-muted">{days ? `You wrote on ${days} day${days > 1 ? 's' : ''} in ${name}. Tap a day to see what you wrote.` : `Nothing written in ${name} yet. Tap a day to start something.`}</p>
    </div>
    {day !== null && <Low name={longDay(day)} onClose={() => setDay(null)} body="px-[12px]" foot={day <= today ? <div className="mt-[6px] flex flex-none gap-[10px] px-[20px] pt-[13px] pb-[calc(16px+env(safe-area-inset-bottom))] line-t">{([[true, 'New devotion'], [false, 'New note']] as const).map(([dev, t]) => <button key={t} type="button" onClick={() => { setDay(null); write(dev, day) }} className={`${P} ${dev && !L.length ? pri : plain}`}><G n="plus" size={18} fixed />{t}</button>)}</div> : undefined}
      pin={L.length ? <p className="mx-[20px] mb-[6px] flex-none text-[.875rem] text-muted">{said(L)}</p> : undefined}>
      {L.length ? L.map((r, i) => {
        const n = r.n, dev = isDev(n), own = (n.title ?? '').trim(), t = own && own !== n.method ? own : n.ref || n.method || (dev ? 'Devotion' : 'Note'), st = dev ? n.completedAt ? 'Completed' : 'Draft' : ''
        return <button key={r.id} type="button" onClick={() => { setDay(null); open(r.id) }} className={`flex min-h-[64px] w-full items-start gap-[12px] px-[8px] py-[12px] text-left focus-visible:-outline-offset-2 active:opacity-70 ${i ? 'line-t' : ''}`}><span className="sr-only">{[t, dev ? 'devotion' : 'note', n.method, n.ref, st].filter(Boolean).join(', ')}</span>
          <span aria-hidden="true" className={`flex h-[36px] w-[36px] flex-none items-center justify-center rounded-[12px] ${dev ? 'bg-primary/14 text-primary' : 'bg-chip text-ink2'}`}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={dev ? 'M12 20s-7-4.400-7-10a4 4 0 0 1 7-2.600A4 4 0 0 1 19 10c0 5.600-7 10-7 10z' : 'M5 3h10l4 4v14H5zM14 3v5h5M8 13h8M8 17h6'} /></svg></span>
          <span aria-hidden="true" className="flex min-w-0 flex-1 flex-col gap-[2px]"><span className="text-[1rem] font-semibold [overflow-wrap:anywhere]">{t}</span><span className="text-[.8125rem] text-muted"><b className="font-semibold text-ink2">{dev ? 'Devotion' : 'Note'}</b>{[n.method, n.ref].filter(Boolean).map(v => ' · ' + v).join('')}</span>{st && <span className={`text-[.8125rem] ${n.completedAt ? 'text-ok' : 'text-muted'}`}>{st}</span>}{moved(n) && <span className="text-[.8125rem] text-muted">Written {short(n.createdAt!, new Date(n.createdAt!).getFullYear() !== now.getFullYear())}</span>}</span>
          <G n="next" size={18} fixed className="self-center text-muted" /></button> })
        : <div className="flex flex-col items-center gap-[6px] p-[8px_16px_16px] text-center"><span aria-hidden="true" className="mb-[4px] flex h-[56px] w-[56px] items-center justify-center rounded-[18px] bg-chip text-muted"><G n="cal" size={26} fixed /></span><b className="text-[1rem] font-bold">Nothing written for this day</b><span className="text-[.875rem] leading-[1.4] text-muted">{day > today ? 'This day is still ahead. You can write on it when it comes.' : `Start a devotion or a note, and it will be dated ${longDay(day)}.`}</span></div>}
    </Low>}
  </>
}
