// Explore on Home: the widgets the person chose, in their order (the live app's wTiles), with Edit, and Add a widget when there are none
import { lazy, Suspense, type ReactNode } from 'react'
import type { Go } from '../../App'
import { BOOKS, bookName, quote, textFile, xrefFile, type Text, type Xref } from '../../lib/bible'
import { V3, useData } from '../../lib/data'
import { menu, peek, push } from '../../lib/nav'
import { put, useStore, type Widget } from '../../lib/store'
import { iso, personOfDay, planKey, planNow, wordOfDay } from '../../lib/today'
import { dueToday, useVerses } from '../../mem/core'
import { useNotes } from '../../notes/db'
import { Icon } from '../../ui/Icon'
import { clean, def, FIRST, openW, useOpenW, votdAt, type Kind } from './defs'
import { useHome } from '../layout'
import { Wic, WIcon, type WIconName } from './icons'

const Edit = lazy(() => import('./Edit'))
export type { Open } from './defs'

// a widget that repeats something Home already shows (a card of Today, the chapter's people, the latest note) stays in the list but isn't drawn twice, as in the live app; with nothing left, Explore isn't drawn
export function Explore({ go }: { go: Go }) {
  const all = clean(useStore('widgets').list) ?? FIRST, setOpen = openW, H = useHome(), P = planNow(useStore('plans').list)
  const { rows } = useNotes(), day = (k: string) => !H.off.today && H.today.includes(k)
  const twice: Record<string, boolean> = { votd: day('votd'), memorize: day('mem'), plan: day('plan') && !!P, people: !H.off.chap, note: !H.off.recent && !!rows?.some(r => !r.gone) }
  const L = all.filter(w => !twice[w.id])
  if (all.length && !L.length) return null
  return (
    <section className="flex flex-col gap-2" aria-label="Explore">
      <div className="-mb-1 flex items-center justify-between"><h2 className="font-serif text-[1rem] font-semibold">Explore</h2><button type="button" className="min-h-11 px-1.5 text-[.8125rem] font-semibold text-primary" onClick={() => setOpen('edit')}>Edit</button></div>
      <div className="flex flex-col gap-2.5">{L.map(w => <Tile key={w.id} w={w} go={go} />)}</div>
      {!L.length && <button type="button" className="flex min-h-14 w-full items-center justify-center gap-2 rounded-[18px] bg-tint text-[1rem] font-semibold text-primary" onClick={() => setOpen('add')}><Icon n="plus" size={20} />Add a widget</button>}
    </section>
  )
}
// Edit widgets and Add a widget, on Home even when Explore is switched off (Edit Home opens Add a widget too)
export function WidgetSheets() {
  const open = useOpenW()
  return open ? <Suspense><Edit page={open} set={openW} /></Suspense> : null
}

function Tile({ w, go }: { w: Widget; go: Go }) {
  switch (w.id) {
    case 'person': return <Person />
    case 'word': return <Word />
    case 'votd': return <Votd go={go} />
    case 'plan': return <PlanTile go={go} />
    case 'memorize': return <Mem />
    case 'people': return <People />
    case 'refs': return <Refs />
    case 'note': return <Note />
    default: return null
  }
}

// a widget as a row (.wt.wtr): its icon, what it is and its title, a line under it, a bar of how far, and a button under it
function Row({ id, k, t, d, bar, btn, onBtn, open }: { id: string; k?: string; t: string; d?: string; bar?: number; btn?: string; onBtn?: () => void; open: () => void }) {
  const D = def(id)!, kk = k ?? D.name
  return (
    <div className="card flex min-w-0 flex-col rounded-[18px]" data-widget={id}>
      <button type="button" className="flex min-h-16 w-full min-w-0 items-center gap-3 rounded-[18px] px-3.5 py-3" aria-label={[kk, t, d].filter(Boolean).join(', ')} onClick={open}>
        <Wic n={D.ic} kc={D.kc} big />
        <span className="flex min-w-0 flex-1 flex-col gap-0.5"><span className="text-[.9375rem] font-semibold text-ink">{kk} · {t}</span>{d && <span className="text-[.8125rem] leading-[1.4] text-muted">{d}</span>}{bar != null && <span className="mt-2 mb-0.5 block h-1.5 overflow-hidden rounded-[3px] bg-chip"><i className="block h-1.5 rounded-[3px] bg-ok" style={{ width: `${bar}%` }} /></span>}</span>
        <Icon n="next" size={18} w={2} />
      </button>
      {btn && <button type="button" className="-mt-1.5 flex min-h-11 items-center gap-1.5 self-start px-3.5 pb-1.5 text-[.875rem] font-semibold text-primary" onClick={onBtn}><Icon n="check" size={18} />{btn}</button>}
    </div>
  )
}

function Votd({ go }: { go: Go }) {
  const V = votdAt(0), t = useData<Text>(textFile('BSB', V.b))?.[V.c]?.[V.v - 1]
  return <Row id="votd" t={V.ref} d={t ? quote(t) : 'Read'} open={() => go({ b: V.b, c: V.c, v: V.v }, true)} />
}
function PlanTile({ go }: { go: Go }) {
  const { list } = useStore('plans'), { ver } = useStore('prefs'), P = planNow(list)
  if (!P) return <Row id="plan" t="Start a plan" d="A little every day" open={() => menu('plans')} />
  const all = P.def.days.flat().length, left = !P.done
  const mark = () => { const r = { ...P.plan.read }; for (const [b, c] of P.today) r[planKey(b, c)] ??= iso(); put('plans', { list: list.map(p => p === P.plan ? { ...p, read: r } : p) }) }
  return <Row id="plan" k={`Reading plan · Day ${P.i + 1}`} t={P.today.map(([b, c]) => `${bookName(b, ver)} ${c}`).join(', ') || P.def.name} d={P.def.name} bar={Math.max(2, Math.round(P.had / all * 100))} btn={left ? 'Mark read' : undefined} onBtn={mark}
    open={() => go({ b: P.today[0][0], c: P.today[0][1], v: 1 })} />
}
function Mem() {
  const l = useVerses(), n = dueToday(l).length
  return <Row id="memorize" k="Memory verses" t={n ? `${n} to review` : l.length ? 'All done today' : 'Learn a verse by heart'} d={n ? 'Review' : l.length ? `${l.length} ${l.length === 1 ? 'verse' : 'verses'}` : 'Choose one'} open={() => push(n ? 'memorize/review' : 'memorize')} />
}
function People() {
  const { b, c } = useStore('place')
  return <Row id="people" k={`People in ${BOOKS[b][0]} ${c}`} t="Who’s here" d="Open" open={() => peek({ kind: 'study', b, c })} />
}
function Refs() {
  const { b, c, v } = useStore('place'), X = useData<Xref>(xrefFile(b)), l = X?.[`${c}:${v}`]
  const d = !X ? 'Linked verses' : !l?.length ? 'No linked verses for this one' : l.slice(0, 3).map(x => `${BOOKS[x[0]][0]} ${x[1]}:${x[2]}`).join(', ') + (l.length > 3 ? ` and ${l.length - 3} more` : '')
  return <Row id="refs" t={`${BOOKS[b][0]} ${c}:${v}`} d={d} open={() => peek({ kind: 'study', b, c, v })} />
}
function Note() {
  const { rows } = useNotes(), n = rows?.filter(r => !r.gone).sort((a, z) => (z.n.updatedAt ?? 0) - (a.n.updatedAt ?? 0))[0]?.n
  return n ? <Row id="note" t={n.title || n.ref || 'Untitled'} d={n.title ? n.ref || 'Open' : 'Open'} open={() => push('note-' + n.id)} />
    : <Row id="note" t="No notes yet" d="Open notes" open={() => push('journal')} />
}

// Person of the day and Word of the day: the bigger cards, with a picture at the side
const HILLS = <><circle cx="20" cy="42" r="10" fill="#fff" opacity=".55" /></>
function Person() {
  const p = personOfDay()
  return <Feature id="person" kind="Person of the day" title={p.name} text={p.who} foot={`${p.count} verses`} onClick={() => peek({ kind: 'person', id: p.id })} sky="linear-gradient(160deg,#4f7fae,#b9d0dd)" hills={['#6f9677', '#33573f']}
    mark={p.face ? <img src={V3 + p.face} alt="" className="h-19 w-19 rounded-full object-cover shadow-[0_0_0_3px_var(--surface)]" /> : <b className="flex h-19 w-19 items-center justify-center rounded-full bg-surface font-serif text-[1.75rem]">{p.name[0]}</b>} />
}
function Word() {
  const w = wordOfDay()
  return <Feature id="word" kind="Word of the day" title={`${w.say} · ${w.means}`} text={w.text} foot={w.lang} onClick={() => peek({ kind: 'word', id: w.id })} sky="linear-gradient(160deg,#6d4f8f,#e3c9d6)" hills={['#a9788f', '#5d3550']}
    mark={<b lang={w.lang === 'Hebrew' ? 'he' : 'el'} className="flex h-14.5 min-w-14.5 items-center justify-center rounded-full bg-paper px-1.5 font-serif text-[1.0625rem] text-paper-ink shadow-2">{w.word}</b>} />
}
function Feature({ id, kind, title, text, foot, mark, sky, hills, onClick }: { id: string; kind: string; title: string; text: string; foot: string; mark: ReactNode; sky: string; hills: [string, string] | string[]; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="card flex w-full overflow-hidden" data-widget={id}>
      <span aria-hidden="true" className="pic relative flex min-h-41 w-24 flex-none items-center justify-center self-stretch" style={{ background: sky }}>
        <svg viewBox="0 0 104 180" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full">{HILLS}<path fill={hills[0]} d="M0 130Q30 100 62 128T104 112V180H0Z" /><path fill={hills[1]} d="M0 152Q40 128 70 152T104 148V180H0Z" /></svg>
        <span className="relative">{mark}</span>
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-[3px] px-3.5 pt-3 pb-2">
        <span className="text-[.8125rem] font-semibold text-primary">{kind}</span>
        <span className="flex items-center gap-2 font-serif text-[1.125rem] leading-tight font-bold"><span className="min-w-0 flex-1">{title}</span><Icon n="next" size={18} w={2} /></span>
        <span className="line-clamp-3 text-[.8125rem] leading-[1.45] text-ink2">{text}</span>
        <span className="mt-auto flex min-h-9 items-center text-[.8125rem] font-semibold text-primary">{foot}</span>
      </span>
    </button>
  )
}

// a row of a list of widgets in the drawers: the icon, the name and a line under it (.wgrow, .wxrow)
export function WName({ ic, kc, name, desc }: { ic: WIconName; kc: Kind; name: string; desc: string }) {
  return <><Wic n={ic} kc={kc} /><span className="flex min-w-0 flex-1 flex-col gap-0.5 text-left"><span className="text-[.9375rem] font-semibold text-ink">{name}</span><span className="text-[.8125rem] leading-[1.4] text-muted">{desc}</span></span></>
}
export { WIcon }
