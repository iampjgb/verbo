import { lazy, Suspense, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { peek, type At } from '../lib/nav'
import { useStore } from '../lib/store'
import { bookName } from '../lib/bible'
import { Page } from '../library/parts'
import { nearTo, units, useMap } from '../maps/atlas'
import { artOf, bare, counter, licence, refOf, retryEnts, useEnts, useFile, year, type Art, type Ent, type Ents } from '../study/data'
import { nearOf } from '../study/dict'
import { familyOf } from '../study/family'
import { Article, EntList, Summary } from '../study/Entity'
import { Chip, Credit, Fail, H, Here, Img, Level, Msg, VerseLine, VerseList, Wait, useArt } from '../study/parts'
import { parse, setCounts } from '../study/text'
import { topicFile, type Index, type Names as TopicNames, type Sub } from '../study/topics'
import { Icon } from '../ui/Icon'
import { Sheet } from '../ui/Sheet'
import { famTree } from './fam'
import { openTree } from './Genealogy'
import { ADAM, DAVID, lineOf, spotOf, type Line } from './line'
import { allOf, factsOf, keysOf, peopleOf, placesOf, refText, type Fact } from './lists'
import { meanOf, useNames } from './names'
import { line, seeName, topicOf, topicsFor, type Row, type See, type Topics } from './nave'
import '../study/study.css'
import { oldArt, storiesOf, type Story } from './pictures'
import { Card, CountSheet, LINES, useLines } from './parts'

const PlaceMap = lazy(() => import('../maps/Place'))
const TABS = ['about', 'family', 'life', 'events', 'people', 'places', 'verses'] as const
type Tab = typeof TABS[number]
const VM = 'conc/vmap.json', openRef = (t: string) => { const a = parse(t); if (a) peek(a) }, openEnt = (id: string) => peek({ kind: id[1] === 'p' ? 'person' : id[1] === 'l' ? 'place' : 'event', id })

export default function Profile({ id, tab, back }: { id: string; tab?: string; back: () => void }) {
  const { E, bad } = useEnts(), f = E?.get(id)
  return f && E ? <Full E={E} f={f} tab={tab} back={back} /> : <Page id={id} title={E ? 'Not found' : 'Opening…'} back={back}>{bad ? <Fail what="People and places" go={retryEnts} /> : <Msg>{E ? 'Verbo has no page for this.' : 'Getting the details…'}</Msg>}</Page>
}

function Full({ E, f, tab: t0, back }: { E: Ents; f: Ent; tab?: string; back: () => void }) {
  const [tab, set] = useState<Tab>(TABS.includes(t0 as Tab) ? t0 as Tab : 'about'), vm = useFile<number[][]>(VM), at = useMemo(() => vm ? counter(vm) : null, [vm]), all = useMemo(() => allOf(E, f, at), [E, f, at]), here = useRef<At>({ kind: f.kind, id: f.id }).current
  setCounts(vm); useArt()
  const fam = f.kind === 'person' ? familyOf(E.prof.p, f.n).n : 0, evs = f.kind === 'person' ? E.prof.p[f.n]?.e ?? [] : f.kind === 'place' ? E.prof.pl[f.n]?.e ?? [] : [], ppl = f.kind === 'person' ? [] : peopleOf(E, f), pls = placesOf(E, f), I = useFile<Index>('topics/index.json'), topic = I ? topicOf(I, f) : -1
  const list = ([['about', 'About', 0], ['family', 'Family', fam], ['life', 'Life', f.kind === 'person' ? evs.length : 0], ['events', 'Events', f.kind === 'place' ? evs.length : 0], ['people', 'People', ppl.length], ['places', 'Places', pls.length], ['verses', 'Verses', all.length || +(topic >= 0)]] as [Tab, string, number][]).filter(x => x[0] === 'about' || x[2])
  const now = list.some(x => x[0] === tab) ? tab : 'about'
  // the address remembers the tab, so Back and a saved address return to it
  const pick = (k: Tab) => { set(k); history.replaceState(history.state, '', `#library/people/${f.id}${k === 'about' ? '' : '/' + k}`) }
  return (
    <Here value={here}><Level value={2}>
      <Page id={`who:${f.id}`} title={f.name} back={back}>
        {f.kind === 'place' ? f.who && <p className="px-1 pb-3 text-[1rem] leading-normal">{f.who}{f.ai && <Ai />}</p> : <Top E={E} f={f} all={all} />}
        <div role="group" aria-label="Sections" className="mt-4 mb-4 flex gap-1">{list.map(([k, t, n]) => <button key={k} type="button" aria-pressed={k === now} onClick={() => pick(k)} className={`min-h-13 min-w-0 flex-1 rounded-2xl px-1 py-1.5 text-center ${k === now ? 'bg-tint font-semibold text-primary' : 'font-medium text-ink2'}`}><span className="block text-[.9375rem]">{t}</span>{n > 1 && <span className="block text-[.75rem] font-medium">{n.toLocaleString('en-US')}</span>}</button>)}</div>
        {now === 'about' && <About E={E} f={f} all={all} />}
        {now === 'family' && <Family E={E} f={f} />}
        {(now === 'life' || now === 'events') && <Life E={E} ids={evs} />}
        {now === 'people' && <EntList E={E} l={ppl.map(i => 'fp' + i)} />}
        {now === 'places' && <EntList E={E} l={pls.map(i => 'fl' + i)} />}
        {now === 'verses' && <Verses E={E} f={f} all={all} vm={vm} />}
      </Page>
    </Level></Here>
  )
}
const Ai = () => <span className="ml-2 rounded-md bg-chip px-1.5 py-0.5 align-middle text-[.75rem] font-medium text-ink2">Made with AI</span>

// ---------- the card at the top of a person or an event: a picture, who it is, and the facts
function Top({ E, f, all }: { E: Ents; f: Ent; all: number[][] }) {
  const S = f.kind === 'person' ? storiesOf(f.n) : [], art = S[0]?.art ?? artOf(f)?.big, { tags, facts } = factsOf(E, f, all)
  return (
    <section className="card p-4">
      {art && <Hero a={art} f={f} s={S[0]} />}
      <p className="flex flex-wrap gap-1.5 text-[.8125rem] font-medium">{[f.kind === 'person' ? 'Person' : 'Event', ...tags].map((t, i) => <span key={t} className={`rounded-full bg-chip px-2.5 py-1 ${i ? '' : 'font-semibold'}`}>{t}</span>)}</p>
      {f.who && <p className="mt-2.5 text-[.9375rem] leading-normal">{f.who}{f.ai && <Ai />}</p>}
      <div className="mt-3 grid grid-cols-2 gap-2">{facts.map(x => <FactBox key={x.l} x={x} />)}</div>
    </section>
  )
}
function FactBox({ x }: { x: Fact }) {
  const c = <><span className="block text-[.75rem] text-ink2">{x.l}</span><span className="block text-[.9375rem] leading-snug font-semibold">{x.v}</span></>, to = x.to
  return to ? <button type="button" onClick={() => to.kind === 'verse' ? openRef(to.id) : openEnt(to.id)} className="flex min-h-13 items-center justify-between gap-1 rounded-xl bg-chip px-3 py-2"><span className="min-w-0">{c}</span><Icon n="next" size={16} /></button> : <div className="min-h-13 rounded-xl bg-chip px-3 py-2">{c}</div>
}
const A = ({ to, children }: { to: string; children: ReactNode }) => <a className="relative underline underline-offset-2 after:absolute after:-inset-x-1 after:-inset-y-3.5" href={to} target="_blank" rel="noopener noreferrer">{children}</a>
const Lic = ({ a }: { a: Art }) => <><A to={licence(a.lic)}>{a.lic}</A> · <A to={a.page}>{a.page.includes('commons.wikimedia') ? 'Wikimedia Commons' : 'Source'}</A></>
function Hero({ a, f, s }: { a: Art; f: Ent; s?: Story }) {
  const note = f.kind === 'person' && !s && a.src.includes('/people/w/') && oldArt(f.n) ? 'An ancient carving.' : a.ai || f.kind === 'event' || s ? 'An idea of the scene, not a likeness.' : 'An artist’s idea, not a likeness.'
  return (
    <figure className="mb-3.5">
      <Img src={a.src} alt={`${s ? s.t : f.name}, as pictured by ${a.by}`} className={`w-full rounded-2xl bg-chip ${a.wide ? 'aspect-11/9 max-h-100 object-cover' : 'max-h-100 object-contain'}`} style={{ objectPosition: a.y != null ? `center ${a.y}%` : 'center 25%' }} />
      <figcaption className="mt-2 text-[.75rem] leading-relaxed text-muted">{s && `${s.t} · ${s.ref} · `}{a.by} · <Lic a={a} /> · {a.note}. {note}{a.ai && ' Made with AI, checked by people.'}</figcaption>
    </figure>
  )
}

// ---------- About
const Box = ({ children }: { children: ReactNode }) => <div className="card mt-4 px-4 pt-3 pb-4">{children}</div>
function About({ E, f, all }: { E: Ents; f: Ent; all: number[][] }) {
  const pr = f.kind === 'person' ? E.prof.p[f.n] : undefined, ev = f.kind === 'event' ? E.prof.ev[f.n] : undefined, w = f.kind === 'place' ? f : E.get('fl' + (pr?.bp ?? ev?.pl?.[0])), art = f.kind === 'place' ? artOf(f)?.big : null, keys = keysOf(E, f, all), near = useMemo(() => nearOf(E, f), [E, f])
  const figs = f.kind === 'person' ? storiesOf(f.n).slice(1).map(s => <Fig key={s.ref} s={s} />) : []
  return <>
    {w?.at && <Suspense fallback={<div className="mb-3 h-60" />}><PlaceMap f={w} k={f.kind} y={ev ? ev.y : pr ? pr.b ?? pr.d : null} /></Suspense>}
    {f.kind === 'place' && f.at && <><Today f={f} /><Near n={f.n} /></>}
    {art && <figure className="mt-4"><Img src={art.src} alt={art.alt ?? f.name} className="h-52 w-full rounded-2xl bg-chip object-cover" /><figcaption className="mt-2 text-[.75rem] leading-relaxed text-muted">{art.by} · <Lic a={art} /> · {art.note}</figcaption></figure>}
    <div className="card mt-4 px-4 pt-3 pb-4 empty:hidden">{f.kind === 'event' ? <Summary E={E} f={f} near={near} /> : <Article E={E} f={f} page={{ figs }} />}</div>
    {keys.length > 0 && <Box><H>Key verses</H><div className="flex flex-wrap gap-2">{keys.map(r => <Chip key={r} go={() => openRef(r)}>{r}</Chip>)}</div></Box>}
    <Sources map={!!w?.at} />
  </>
}
const Fig = ({ s }: { s: Story }) => <button type="button" className="mt-1 mb-3 block w-full" onClick={() => openRef(s.ref)}><Img src={s.art.src} alt="" className="aspect-2/1 w-full rounded-xl bg-chip object-cover" style={{ objectPosition: `center ${s.art.y ?? 50}%` }} /><span className="mt-1 block text-[.75rem] leading-relaxed text-muted">{s.t} · {s.ref} · {s.art.ai ? 'Open Bible Images, made with AI' : s.art.by}</span></button>
function Today({ f }: { f: Ent }) { // what stands there now
  const t = useFile<{ m: Record<string, [string, string?]> }>('map/now.json')?.m[f.n]
  return t ? <p className="mt-1 px-1 text-[.90625rem]"><b className="font-semibold">{t[0]}{t[1] ? `, near ${t[1]}` : ''}</b> <span className="text-muted">today{f.near && ', possible location'}</span></p> : null
}
function Near({ n }: { n: number }) {
  const { R } = useMap(), l = R ? nearTo(R.P, n, 4) : []; if (!l.length) return null
  return <div role="group" aria-label="Places near it" className="row0 -mx-5 mt-3 flex gap-1.5 overflow-x-auto overflow-y-hidden px-5 pb-1">{l.map(x => <button key={x.f.id} type="button" onClick={() => openEnt(x.f.id)} className="min-h-11 flex-none rounded-full border border-line bg-surface px-3.5 text-[.875rem] font-medium">{bare(x.f.name)} <span className="ml-1 text-[.8125rem] font-normal text-muted">{units(x.km)}</span></button>)}</div>
}
const SRC = 'Verses by topic: Nave’s Topical Bible. Dictionary: Easton’s Bible Dictionary (both public domain). Family, dates, places and events: Theographic Bible Metadata, CC BY-SA 4.0. Roles, tribes and some key verses: ACAI, Mission Mutual, CC BY-SA 4.0. Dates are estimates. Years follow the chronology Theographic uses, Floyd Nolen Jones’s, which builds on Ussher’s. Many scholars date these events differently.'
const MAP = ' Map: Natural Earth (public domain), Ancient World Mapping Center (ODbL) and OpenBible.info. Modern site names in the Now view: OpenBible.info Bible Geocoding, CC BY 4.0. Relief: Mapzen Terrain Tiles (SRTM, public domain).'
function Sources({ map }: { map: boolean }) {
  const [on, set] = useState(false)
  return <><button type="button" aria-expanded={on} onClick={() => set(!on)} className="mt-3 flex min-h-11 items-center gap-1 px-1 text-[.8125rem] font-medium text-ink2">Sources and dates <span className={on ? '-rotate-90' : 'rotate-90'}><Icon n="next" size={16} /></span></button>{on && <p className="px-1 text-[.78rem] leading-relaxed text-muted">{SRC}{map && MAP}</p>}</>
}

// ---------- Family: the place in the line, then the tree of this person
function Family({ E, f }: { E: Ents; f: Ent }) {
  const L = useLines(), G = L ? lineOf(E, L) : null, M = useNames(), o = familyOf(E.prof.p, f.n), [card, setCard] = useState<number | null>(null), [cnt, setCnt] = useState(false), spot = G ? spotOf(G, f.n) : null
  if (!G) return <Wait f={LINES} what="The family lines" />
  return <>
    {spot && <section className="card px-4 pt-3.5 pb-4">
      <h2 className="text-[.9375rem] font-semibold">{spot.h}</h2>
      <div className="gct" aria-hidden="true">{spot.line.map((x, i) => 'name' in x ? <b key={i} className={x.me ? 'me' : ''}>{x.name}</b> : <i key={i}><span>{x.n}</span></i>)}</div>
      <p className="mt-3 text-[.875rem] leading-normal text-ink2">{spot.t}</p>
      <div className="mt-3.5 flex flex-wrap gap-2"><button type="button" className="btn flex-auto bg-primary px-3 text-[.875rem] whitespace-nowrap text-on-primary" onClick={() => openTree(f.n)}>See in the tree</button><button type="button" className="btn flex-auto border border-control px-3 text-[.875rem] whitespace-nowrap" onClick={() => setCnt(true)}>Count generations</button></div>
    </section>}
    <div className="mt-4 mb-1 flex items-center justify-between text-[.9375rem] font-semibold"><span id="nm-l">Name meanings</span><button type="button" role="switch" aria-checked={M.on} aria-labelledby="nm-l" onClick={() => M.set(!M.on)} className="relative h-11 w-13"><span className={`absolute inset-x-0.5 top-2 h-7 rounded-full border transition-colors ${M.on ? 'border-primary bg-primary' : 'border-control bg-chip'}`}><span className={`absolute top-0.5 left-0.5 h-5.5 w-5.5 rounded-full shadow-1 transition-transform ${M.on ? 'translate-x-5 bg-on-primary' : 'bg-ink2'}`} /></span></button></div>
    <TreeBox E={E} G={G} n={f.n} M={M} tap={setCard} />
    {o.half.length > 0 && <section className="card mt-3 px-4 pt-3 pb-4"><H>Half siblings</H><div className="flex flex-wrap gap-2">{o.half.map(i => <Chip key={i} go={() => openEnt('fp' + i)}>{bare(E.get('fp' + i)?.name ?? '')}</Chip>)}</div></section>}
    {o.note && <p className="mt-3 px-1 text-[.8125rem] leading-relaxed text-ink2">{o.note}</p>}
    <p className="mt-4 text-center text-[.78rem] leading-relaxed text-muted">Tap a name to know more. An arrow opens the generation above or below, with how many there are. Wives and husbands are outlined, children are shaded. Family links come from Theographic Bible Metadata. Where Bible passages differ, a note says so.</p>
    {card != null && <Card key={card} E={E} G={G} id={card} here={f.n} close={() => setCard(null)} to={setCard} />}
    {cnt && <CountSheet E={E} G={G} a={ADAM} b={f.n === ADAM ? DAVID : f.n} close={() => setCnt(false)} show={(i, t) => { setCnt(false); openTree(i, t) }} />}
  </>
}
function TreeBox({ E, G, n, M, tap }: { E: Ents; G: Line; n: number; M: ReturnType<typeof useNames>; tap: (i: number) => void }) {
  const el = useRef<HTMLDivElement>(null), N = M.on ? M.N : undefined
  useEffect(() => famTree(el.current!, E, G, n, N ? i => meanOf(N, i) : null, tap), [E, G, n, N, tap])
  return <div ref={el} role="group" aria-label="Family tree" className="ftw -mx-5" />
}

// ---------- Life of a person, events of a place: in order, each with its year and place
function Life({ E, ids }: { E: Ents; ids: number[] }) {
  const [n, setN] = useState(30)
  return <>
    <ol className="card flex flex-col px-4 py-2">{ids.slice(0, n).map(e => { const f = E.get('fe' + e), p = E.prof.ev[e]; return f && <li key={e}><button type="button" onClick={() => openEnt(f.id)} className="flex min-h-13 w-full items-baseline gap-3 rounded-xl py-1.5"><span aria-hidden="true" className="h-2.5 w-2.5 flex-none rounded-full border-2 border-primary" /><span className="min-w-0"><b className="block text-[.9375rem] leading-snug font-semibold">{f.name}</b><span className="block text-[.8125rem] text-muted">{[p?.y != null ? `about ${year(p.y)}` : '', p?.pl?.length ? E.get('fl' + p.pl[0])?.name : '', f.verses[0] ? refOf(f.verses[0]).t : ''].filter(Boolean).join(' · ')}</span></span></button></li> })}</ol>
    {ids.length > n && <button type="button" className="btn mt-3 w-full bg-chip" onClick={() => setN(9999)}>Show all {ids.length}</button>}
    <Credit>Events and dates: Theographic Bible Metadata, CC BY-SA 4.0. Dates are estimates. Many scholars date these events differently.</Credit>
  </>
}

// ---------- Verses: in Bible order, or by topic
function Verses({ E, f, all, vm }: { E: Ents; f: Ent; all: number[][]; vm?: number[][] }) {
  const [by, setBy] = useState<'order' | 'topic'>('order'), I = useFile<Index>('topics/index.json'), N = useFile<TopicNames>('topics/name.json'), letter = f.name.toLowerCase().replace(/[^a-z]/g, '')[0] || 'x', S = useFile<Record<string, [string]>>(`sum/${letter}.json`)
  const F: Record<string, Record<string, Sub[]> | undefined> = {}, j = I ? topicOf(I, f) : -1, f1 = I && j >= 0 ? topicFile(I, j) : null; const a = useFile<Record<string, Sub[]>>(f1); if (f1) F[f1] = a
  const make = () => I && vm && j >= 0 ? topicsFor(E, f, I, N, vm, counter(vm)!, S?.[f.id]?.[0] ?? E.sum[f.id]?.[0] ?? '', p => F[p]) : null
  let T = make(); const f2 = T?.need && T.need !== f1 ? T.need : null, z = useFile<Record<string, Sub[]>>(f2); if (f2 && z) { F[f2] = z; T = make() } // a topic that only says "See X" needs X's file too
  const two = j >= 0 && all.length > 0 && !T?.lone, topic = j >= 0 && !T?.lone && (by === 'topic' || !all.length)
  return <>
    {two && <div role="group" aria-label="Verse order" className="mb-3 flex rounded-full bg-chip p-1">{([['order', 'In Bible order'], ['topic', 'By topic']] as ['order' | 'topic', string][]).map(([k, t]) => <button key={k} type="button" aria-pressed={topic === (k === 'topic')} onClick={() => setBy(k)} className={`min-h-11 flex-1 rounded-full text-center text-[.875rem] font-semibold ${topic === (k === 'topic') ? 'bg-surface shadow-1' : 'text-ink2'}`}>{t}</button>)}</div>}
    {topic ? T && !T.need && I ? <ByTopic E={E} f={f} I={I} N={N} T={T} /> : <Wait f={f2 ?? f1 ?? VM} what="The topics" /> : T?.lone ? <Lone all={all} l={T.lone} /> : <VerseList l={all} step={40} />}
    {(topic || T?.lone) && <Credit>Topics from Nave’s Topical Bible (public domain).</Credit>}
  </>
}
function Lone({ all, l }: { all: number[][]; l: NonNullable<Topics['lone']> }) {
  const [n, setN] = useState(40)
  return <>{all.slice(0, n).map((r, i) => <div key={i}>{(l.all ? !i : l.seen.has(r.join('.'))) && <p className="pt-2 text-[.875rem] font-medium text-muted">{l.t}</p>}<VerseLine r={r} /></div>)}{all.length > n && <button type="button" className="btn mt-2 w-full bg-chip" onClick={() => setN(n + 60)}>Show more</button>}</>
}
type Pick = { t: string; full: string; refs: number[][] }
function ByTopic({ E, f, I, N, T }: { E: Ents; f: Ent; I: Index; N?: TopicNames; T: Topics }) {
  const [open, setOpen] = useState<Record<string, boolean>>({}), [more, setMore] = useState<Record<string, boolean>>({}), [pick, setPick] = useState<Pick | null>(null), [allO, setAllO] = useState(false), flip = (k: string, was: boolean) => setOpen({ ...open, [k]: !was })
  const rows = (l: Row[]) => l.map((r, i) => <TopicRow key={i} r={r} go={setPick} />), sees = (l: See[], k: string) => l.length > 0 && <div className="mb-3"><div className="flex flex-wrap items-center gap-2">{l.map(s => { const on = !!open[k + s.id], nm = seeName(s); return s.id < 0 ? <span key={s.name} className="px-1 text-[.875rem] text-muted">See {nm}</span> : <button key={s.name} type="button" aria-expanded={on} onClick={() => flip(k + s.id, on)} className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-control bg-surface px-4 text-[.875rem] font-semibold">See {nm}<span className={on ? '-rotate-90' : 'rotate-90'}><Icon n="next" size={16} /></span></button> })}</div>{l.filter(s => s.id >= 0 && open[k + s.id]).map(s => <SeeBox key={s.name} s={s} E={E} I={I} N={N} go={setPick} />)}</div>
  return <>
    {T.note && <p className="mb-2 px-1 text-[.875rem] text-muted">{T.note}</p>}
    {T.groups.map((g, gi) => <div key={gi}>
      {g.cards.map((c, i) => { const on = open[c.key] ?? (g.parts ? !i : true), cut = g.parts && !more[c.key] && c.rows.length > 8; return <section key={c.key} className="card mb-3 px-4 py-1.5">{c.name && <Fold t={c.name} n={c.n} on={on} flip={() => flip(c.key, on)} />}{(on || !c.name) && <>{rows(cut ? c.rows.slice(0, 6) : c.rows)}{cut && <button type="button" className="min-h-11 text-[.875rem] font-semibold text-primary" onClick={() => setMore({ ...more, [c.key]: true })}>Show {c.rows.length - 6} more</button>}</>}</section> })}
      {sees(g.see, `s${gi}:`)}
    </div>)}
    {T.others.length > 0 && <><h2 className="mt-5 mb-2 px-1 text-[1rem] font-semibold">Others named {bare(f.name)}</h2>
      {(allO ? T.others : T.others.slice(0, 3)).map((o, i) => { const k = 'o' + i, on = !!open[k]; return <section key={k} className="card mb-3 px-4 py-1.5"><Fold T="h3" t={o.t} s={o.s} on={on} flip={() => flip(k, on)} />{on && <>{rows(o.rows)}{sees(o.see, k + ':')}</>}</section> })}
      {!allO && T.others.length > 3 && <button type="button" className="btn w-full bg-chip" onClick={() => setAllO(true)}>+ {T.others.length - 3} more</button>}</>}
    {pick && <Refs p={pick} close={() => setPick(null)} />}
  </>
}
const Fold = ({ t, s, n, on, flip, T = 'h2' }: { t: string; s?: string; n?: number; on: boolean; flip: () => void; T?: 'h2' | 'h3' }) => <T><button type="button" aria-expanded={on} onClick={flip} className="flex min-h-12.5 w-full items-center gap-2.5 py-2"><span className="min-w-0 flex-1 text-[1.03rem] leading-snug font-semibold">{t}{s && <span className="block text-[.8125rem] font-normal text-muted">{s}</span>}</span>{!!n && <span className="text-[.875rem] text-muted">{n}</span>}<span className={`text-muted ${on ? '-rotate-90' : 'rotate-90'}`}><Icon n="next" size={16} /></span></button></T>
function TopicRow({ r, go }: { r: Row; go: (p: Pick) => void }) {
  if ('note' in r) return <p className="py-2 text-[.875rem] font-medium text-muted">{r.note}</p>
  return <button type="button" aria-haspopup="dialog" onClick={() => go(r)} className="flex min-h-13 w-full items-center gap-3 py-2"><span className="min-w-0 flex-1"><b className="block text-[.96875rem] leading-snug font-medium">{r.t}</b><span className="mt-0.5 block text-[.84375rem] text-muted"><span className="font-medium text-ref">{refText(r.refs[0])}</span>{r.refs.length > 1 && ` + ${r.refs.length - 1} more`}</span></span><span className="text-muted"><Icon n="next" size={16} /></span></button>
}
// "See X": the first entries of that topic, and the topic itself
function SeeBox({ s, E, I, N, go }: { s: See; E: Ents; I: Index; N?: TopicNames; go: (p: Pick) => void }) {
  const p = topicFile(I, s.id), F = useFile<Record<string, Sub[]>>(p)
  return <div className="card mt-2 px-4 py-1.5">{F ? (F[s.id] ?? []).filter(x => x[1].length).slice(0, 8).map((x, i) => <TopicRow key={i} r={line(E, I, N, x, s.id)} go={go} />) : <Wait f={p} what="This topic" />}<button type="button" className="min-h-11 text-[.875rem] font-semibold text-primary" onClick={() => peek({ kind: 'topic', id: String(s.id) })}>Open {seeName(s)} in Topics</button></div>
}
// the verses of one entry
function Refs({ p, close }: { p: Pick; close: () => void }) {
  const { ver } = useStore('prefs')
  return <Sheet title={p.t} onClose={close}>{p.full !== p.t && <p className="mb-1 text-[.8125rem] leading-normal text-muted">Nave’s: “{p.full}”</p>}<div aria-label={`Verses in ${bookName(p.refs[0][0], ver)} and on`} role="group">{p.refs.slice(0, 80).map((r, i) => <VerseLine key={i} r={r} />)}</div>{p.refs.length > 80 && <Msg>and {p.refs.length - 80} more</Msg>}</Sheet>
}
