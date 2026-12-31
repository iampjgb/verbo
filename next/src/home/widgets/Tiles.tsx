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
import { readRef } from '../../lib/bible'
import { useEnts } from '../../study/data'
import { familyOf } from '../../study/family'
import { useFile } from '../../lib/files'
import G from '../../who/gen.json'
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
      <div className="mt-[8px] -mb-[4px] flex items-center justify-between leading-[normal]"><h2 className="font-serif text-[1rem] font-semibold text-ink">Explore</h2><button type="button" className="min-h-[44px] min-w-[44px] px-[6px] text-center text-[.8125rem] font-semibold text-primary" onClick={() => setOpen('edit')}>Edit</button></div>
      <div className="mt-[14px] grid grid-cols-[minmax(0,1fr)] gap-[10px]">{L.map(w => <Tile key={w.id} w={w} go={go} />)}</div>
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

// Person of the day and Word of the day: the bigger cards (.hqft in the live app). The whole card opens the person or the word;
// the person's card also has Family, Life and the verses, and pictures from the person's story under it
type Story = { img: string; kind: string; title: string; ref: string }
function Person() {
  const p = personOfDay(), n = +p.id.slice(2), { E } = useEnts(), pr = E?.prof.p[n], fam = pr ? familyOf(E!.prof.p, n).n : 0, J = useFile<{ s: Record<string, [string, string, string, number, number, string?]> }>('scene/scenes5.json')
  const to = (t: string) => () => push(`library/people/${p.id}/${t}`)
  const links: [string, () => void][] = pr ? [...(fam ? [['Family', to('family')] as [string, () => void]] : []), ...((pr.e ?? []).length ? [['Life', to('life')] as [string, () => void]] : []), ...(p.count ? [[`${p.count.toLocaleString('en-US')} ${p.count === 1 ? 'verse' : 'verses'}`, to('verses')] as [string, () => void]] : [])] : []
  const raw = (G.STORIES as unknown as Record<string, [string, string, string, string][]>)[n] ?? [], st: Story[] = raw.map(([f, kind, title, ref]) => ({ img: `${V3}data/${f[0] === '@' ? `scene/${f.slice(1)}.webp` : `story/${f}.jpg`}`, kind, title, ref }))
  const by = raw.map(([f]) => { const a = f[0] === '@' ? J?.s[f.slice(1)] : null; return a ? a[5] === 'ai' ? 'Open Bible Images, made with AI' : a[0] : 'Jim Padgett / Sweet Publishing' }).filter((b, i, l) => l.indexOf(b) === i).join('; ') + (raw.some(x => x[0][0] !== '@') ? ', CC BY-SA 3.0' : '')
  const name = p.name.replace(/\s*\(.*\)\s*$/, '')
  return (
    <Feature id="person" kind="Person of the day" title={p.name} text={p.who} meta={`${(p.count || 0).toLocaleString('en-US')} verses`} links={links} aria={`Person of the day, ${p.name}, Read more`} open={() => peek({ kind: 'person', id: p.id })} art="linear-gradient(160deg,#4f7fae,#b9d0dd)" hills={['#6f9677', '#33573f']}
      mark={p.face ? <img src={V3 + p.face} alt="" className="absolute top-1/2 left-1/2 h-[76px] w-[76px] -translate-x-1/2 -translate-y-1/2 rounded-full object-cover shadow-[0_0_0_3px_var(--surface)]" /> : <Ini>{p.name[0]}</Ini>}>
      {st.length > 0 && <div>
        <h3 className="mx-[2px] mt-[14px] mb-[8px] text-[.875rem] font-semibold">From {name}’s story</h3>
        <div className="flex gap-[10px] overflow-x-auto overflow-y-hidden pt-[2px] pb-[6px] [scrollbar-width:none]">{st.map(t => (
          <button key={t.img} type="button" onClick={() => { const r = readRef(t.ref); if (r) peek(r.v ? { kind: 'verse', b: r.b, c: r.c, v: r.v } : { kind: 'study', b: r.b, c: r.c }) }} className="card flex flex-[0_0_148px] flex-col items-stretch overflow-hidden text-left active:opacity-70">
            <img src={t.img} alt="" loading="lazy" className="pic h-[86px] w-full object-cover" />
            <span className="flex flex-col gap-[2px] px-[10px] pt-[8px] pb-[10px] leading-[normal]"><small className="text-[max(11px,.6875rem)] font-semibold text-primary">{t.kind}</small><b className="text-[.84375rem] leading-[1.25] font-semibold">{t.title}</b><i className="text-[max(11px,.71875rem)] text-muted not-italic">{t.ref}</i></span>
          </button>))}</div>
        <p className="mx-[2px] mt-[4px] text-[max(11px,.6875rem)] text-muted">Pictures: {by}</p>
      </div>}
    </Feature>
  )
}
const Ini = ({ children, wordy, lang }: { children: ReactNode; wordy?: boolean; lang?: string }) => <span lang={lang} className={`absolute top-1/2 left-1/2 box-border flex h-[58px] min-w-[58px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[29px] bg-[#fffdf8] font-serif font-bold text-[#2b2a33] shadow-[0_4px_12px_rgba(0,0,0,.2)] ${wordy ? 'px-[6px] text-[1.0625rem]' : 'text-[calc(28px*var(--tb))]'}`}>{children}</span>
function Word() {
  const w = wordOfDay()
  return <Feature id="word" kind="Word of the day" title={`${w.say} · ${w.means}`} text={w.text} meta={w.lang} aria={`Word of the day, ${w.say} · ${w.means}, Word study`} open={() => peek({ kind: 'word', id: w.id })} art="linear-gradient(160deg,#6d4f8f,#e3c9d6)" hills={['#a9788f', '#5d3550']}
    mark={<Ini wordy lang={w.lang === 'Hebrew' ? 'he' : 'el'}>{w.word}</Ini>} />
}

function Feature({ id, kind, title, text, meta, links = [], aria, open, art, hills, mark, children }: { id: string; kind: string; title: string; text: string; meta: string; links?: [string, () => void][]; aria: string; open: () => void; art: string; hills: [string, string]; mark: ReactNode; children?: ReactNode }) {
  return (
    <div className="flex min-w-0 flex-col gap-[8px] leading-[normal]" data-widget={id}>
      <div className="card relative flex w-full overflow-hidden rounded-[18px] text-left text-ink">
        <button type="button" aria-label={aria} onClick={open} className="absolute inset-0 z-1 cursor-pointer rounded-[18px] focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-accent" />
        <span aria-hidden="true" className="pic relative min-h-[164px] w-[96px] flex-none self-stretch" style={{ background: art }}>
          <svg viewBox="0 0 104 180" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full fill-white"><circle cx="20" cy="42" r="10" opacity=".55" /><path fill={hills[0]} d="M0 130 Q30 100 62 128 T104 112 V180 H0Z" /><path fill={hills[1]} d="M0 152 Q40 128 70 152 T104 148 V180 H0Z" /></svg>
          {mark}
        </span>
        <span className="flex min-w-0 flex-1 flex-col gap-[3px] px-[14px] pt-[12px] pb-[8px]">
          <span className="text-[.8125rem] font-semibold text-primary">{kind}</span>
          <span className="flex items-center gap-[8px] font-serif text-[1.125rem] leading-[1.25] font-bold [overflow-wrap:anywhere]"><span className="min-w-0 flex-1">{title}</span><span className="flex text-muted"><Icon n="next" size={18} w={2} /></span></span>
          <span className="line-clamp-3 text-[.8125rem] leading-[1.45] text-ink2">{text}</span>
          {links.length ? <span className="pointer-events-none relative z-2 mt-auto flex flex-wrap gap-[6px] pt-[2px]">{links.map(([t, g]) => <button key={t} type="button" onClick={g} className="pointer-events-auto relative isolate min-h-[44px] min-w-[44px] px-[12px] text-[.8125rem] font-semibold text-ink before:absolute before:inset-x-0 before:inset-y-[5px] before:-z-1 before:rounded-full before:bg-chip before:content-[''] focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-accent">{t}</button>)}</span>
            : <span className="mt-auto flex min-h-[36px] items-center justify-between gap-[8px] text-[.8125rem] font-semibold text-primary"><span>{meta}</span></span>}
        </span>
      </div>
      {children}
    </div>
  )
}

// a row of a list of widgets in the drawers: the icon, the name and a line under it (.wgrow, .wxrow)
export function WName({ ic, kc, name, desc }: { ic: WIconName; kc: Kind; name: string; desc: string }) {
  return <><Wic n={ic} kc={kc} /><span className="flex min-w-0 flex-1 flex-col gap-0.5 text-left"><span className="text-[.9375rem] font-semibold text-ink">{name}</span><span className="text-[.8125rem] leading-[1.4] text-muted">{desc}</span></span></>
}
export { WIcon }
