import { type ReactNode } from 'react'
import { menu, push } from '../lib/nav'
import { useStore } from '../lib/store'
import { planToday } from '../lib/today'
import { dueToday, useVerses } from '../mem/core'
import { isDev, says, useLib, useNotes, when, type Note } from '../notes/db'
import { allTags } from '../read/marks'
import { soon } from '../ui/toast'
import { LRow } from './Tiles'

// My study: everything a person makes or keeps, with how much there is of it
const n0 = (n: number, one: string, more = one + 's') => `${n.toLocaleString('en-US')} ${n === 1 ? one : more}`
const Ic = ({ d, size = 22 }: { d: string; size?: number }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="flex-none"><path d={d} /></svg>
const D = {
  jn: 'M19 11V5a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h4M3 8h4M3 12h4M3 16h4M11 8h4M14 20.500l.6-2.700 5-5a1.450 1.450 0 0 1 2.100 2.100l-5 5z', dv: 'M12 21c-2-1.700-4.800-2.300-9-2.300V9.500c1.700 0 3.200.1 4.500.4M12 21c2-1.700 4.800-2.300 9-2.300V9.500c-1.700 0-3.200.1-4.500.4M12 21v-5.500M12 12.300S7.900 9.800 7.900 6.700A2.300 2.300 0 0 1 12 5.300a2.300 2.300 0 0 1 4.100 1.400c0 3.100-4.100 5.600-4.100 5.600z',
  nt: 'M6 3h8l5 5v13H6zM14 3v5h5M9 13h7M9 17h5', hl: 'M4 20h6M14 4l6 6-8 8-6-6z', bm: 'M7 4h10v16l-5-4-5 4z', tg: 'M3 12V4h8l10 10-8 8zM8.900 8.500a1.400 1.400 0 1 1-2.800 0 1.400 1.400 0 0 1 2.800 0z', mm: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-3.600 10.800c.7.6 1.100 1.300 1.100 2.200h5c0-.9.400-1.600 1.100-2.200A6 6 0 0 0 12 3z',
  pl: 'm3 6 1.500 1.500L7 5M3 12l1.500 1.500L7 11M3 18l1.500 1.500L7 17M11 6.500h10M11 12.500h10M11 18.500h10',
}
const at = (n: Note) => n.updatedAt || n.date || n.createdAt || 0, open = (n: Note) => push('note-' + n.id)
export const studyHas = (q: string, w: string) => !q || `my study ${w}`.includes(q)
export function MyStudy({ q, list }: { q: string; list: boolean }) {
  const { rows } = useNotes(), { folders } = useLib(), hl = Object.keys(useStore('hl')).length, l = useVerses(), due = dueToday(l).length, plans = useStore('plans').list
  const all = (rows ?? []).filter(r => !r.gone).map(r => r.n), dv = all.filter(isDev), nt = all.length - dv.length, last = [...all].sort((a, b) => at(b) - at(a))[0], marks = useStore('marks'), bms = Object.keys(marks.bm).length, tags = allTags(marks, rows).length, plan = plans.map(p => planToday(p)).find(p => p && !p.whole), drafts = dv.filter(n => !n.completedAt).length
  const has = (w: string) => studyHas(q, w), J = () => push('journal'), name = last?.title || 'Untitled'
  type T = { k: keyof typeof D; t: string; short?: string; words: string; c: string; s: string; go: () => void; a: string } // a: what a screen reader says, as in the live app
  const L: T[] = [
    { k: 'hl', t: 'Highlights', words: 'highlights highlight marks colors colours', c: String(hl), s: hl ? hl.toLocaleString('en-US') : 'None yet', go: () => soon('The list of highlights'), a: `Highlights, ${hl}` }, { k: 'bm', t: 'Bookmarks', words: 'bookmarks bookmark marks', c: String(bms), s: bms ? bms.toLocaleString('en-US') : 'None yet', go: () => push('library/marks'), a: `Bookmarks, ${bms}` },
    { k: 'tg', t: 'Tags', words: 'tags tag', c: String(tags), s: tags ? String(tags) : 'None yet', go: () => push('library/marks'), a: `Tags, ${tags}` }, { k: 'mm', t: 'Memory verses', short: 'Memory', words: 'memory verses memorize memorise by heart', c: l.length ? due ? `${due} due` : String(l.length) : 'Start', s: l.length ? n0(l.length, 'verse') + (due ? ` · ${due} to review today` : '') : 'None yet', go: () => push('memorize'), a: `Memory verses, ${l.length ? `${l.length}, ${due} to review today` : 'none yet'}` },
    { k: 'pl', t: 'Reading plan', short: 'Plan', words: 'reading plan plans', c: plan ? `Day ${plan.i + 1}` : 'Start', s: plan ? `Day ${plan.i + 1} of ${plan.def.days.length}` : 'Start one', go: () => menu('plans'), a: `Reading plan, ${plan ? `Day ${plan.i + 1} of ${plan.def.days.length}` : 'Start one'}` },
  ], see = L.filter(x => has(x.words)), dvOn = has('devotions devotion journal prayer'), ntOn = has('notes note folders folder')
  if (!dvOn && !ntOn && !see.length) return null
  if (list) return (
    <div className="card py-[4px]">
      {dvOn && <LRow t="Devotions" s={dv.length ? dv.length + (drafts ? ` · ${n0(drafts, 'draft')}` : '') : 'None yet'} go={J}><Ic d={D.dv} /></LRow>}{ntOn && <LRow t="Notes" s={(nt ? nt.toLocaleString('en-US') : 'None yet') + (folders.length ? ` · ${n0(folders.length, 'folder')}` : '')} go={J}><Ic d={D.nt} /></LRow>}
      {see.map(x => <LRow key={x.k} t={x.t} s={x.s} go={x.go}><Ic d={D[x.k]} /></LRow>)}
    </div>
  )
  const count = (t: string, n: number, d: string, tone: string): ReactNode => <button type="button" aria-label={`${n} ${n === 1 ? t.toLowerCase().replace(/s$/, '') : t.toLowerCase()}`} onClick={J} className={`flex min-h-[48px] min-w-0 items-center gap-[8px] rounded-[12px] bg-[color-mix(in_srgb,currentColor_7%,var(--surface))] px-[12px] active:opacity-70 ${tone}`}><Ic d={d} /><span className="text-[.90625rem] font-semibold text-ink">{t}</span><b className="ml-auto font-serif text-[1.1875rem] font-semibold text-ink">{n}</b></button>
  return (
    <div role="group" aria-label="My study" className="flex flex-col gap-[10px] leading-[normal]">
      {(dvOn || ntOn) && <div className="card px-[14px] pt-[12px] pb-[14px]">
        <div className="mb-[10px] flex items-center gap-[12px]"><span aria-hidden="true" className="flex h-[36px] w-[36px] flex-none items-center justify-center rounded-[10px] bg-chip text-primary"><Ic d={D.jn} size={20} /></span>
          <button type="button" onClick={J} className="flex min-h-[44px] min-w-0 flex-1 flex-col justify-center active:opacity-70"><b className="text-[1rem] font-semibold">Journal</b><small className="block w-full truncate text-[.8125rem] text-muted">{last ? `Last: ${name}${isDev(last) && !last.completedAt ? ', draft' : ''}` : 'Your devotions and notes'}</small></button>
          {last && <button type="button" onClick={() => open(last)} aria-label={`Continue ${name}`} className="min-h-[44px] pr-[2px] pl-[8px] text-[.90625rem] font-semibold text-primary active:opacity-70">Continue</button>}</div>
        <div className="grid grid-cols-2 gap-[10px] txl:grid-cols-1">{count('Devotions', dv.length, D.dv, 'text-primary')}{count('Notes', nt, D.nt, 'text-link')}</div>
      </div>}
      {!!see.length && <div className="card flex overflow-hidden tm:flex-col tl:flex-col txl:flex-col">{see.map((x, i) => <button key={x.k} type="button" aria-label={x.a} onClick={x.go} className={`flex min-h-[76px] min-w-0 flex-1 flex-col items-center gap-[5px] px-[2px] pt-[12px] pb-[11px] active:opacity-70 tm:min-h-[52px] tm:flex-row tm:gap-[14px] tm:px-[16px] tm:py-[8px] tl:min-h-[52px] tl:flex-row tl:gap-[14px] tl:px-[16px] tl:py-[8px] txl:min-h-[52px] txl:flex-row txl:gap-[14px] txl:px-[16px] txl:py-[8px] ${i ? 'line-l tm:bg-none tl:bg-none txl:bg-none' : ''}`}>
        <span className="text-primary"><Ic d={D[x.k]} size={21} /></span><b className="text-[max(11px,.78125rem)] font-semibold whitespace-nowrap">{x.short ?? x.t}</b><small className="text-[max(11px,.75rem)] font-medium text-muted tm:ml-auto tl:ml-auto txl:ml-auto">{x.c}</small></button>)}</div>}
    </div>
  )
}
// the notes and devotions that were written last, or the ones that hold the words of a search
export function MyNotes({ q }: { q: string }) {
  const { rows } = useNotes(), L = (rows ?? []).filter(r => !r.gone).map(r => r.n).filter(n => !q || `${n.title} ${n.ref ?? ''} ${n.body} ${says(n.html)}`.toLowerCase().includes(q)).sort((a, b) => at(b) - at(a)).slice(0, 6)
  const day = (n: Note) => { const d = new Date(when(n)); return when(n) ? d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', ...(d.getFullYear() !== new Date().getFullYear() ? { year: 'numeric' as const } : {}) }) : '' }
  return L.length ? <section aria-label={q ? 'In your notes and devotions' : 'Recent'} className="leading-[normal]"><h2 className="mx-[4px] mt-[20px] mb-[10px] text-[1.0625rem] font-semibold">{q ? 'In your notes and devotions' : 'Recent'}</h2><div className="card py-[6px]">{L.map(n => <button key={n.id} type="button" onClick={() => open(n)} className="flex min-h-[56px] w-full items-center gap-[12px] px-[16px] py-[9px] active:opacity-70"><span className="min-w-0 flex-1"><span className="block truncate text-[1rem] font-semibold">{n.title || 'Untitled'}</span><span className="mt-[1px] block truncate text-[.8125rem] text-muted">{[isDev(n) ? 'Devotion' : 'Note', isDev(n) && !n.completedAt ? 'Draft' : '', day(n)].filter(Boolean).join(' · ')}</span></span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="flex-none text-muted"><path d="m9 6 6 6-6 6" /></svg></button>)}</div></section> : null
}
