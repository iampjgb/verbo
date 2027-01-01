import { lazy, Suspense, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { peek, type At } from '../lib/nav'
import { useStore } from '../lib/store'
import { LANG, bookName } from '../lib/bible'
import { Page, Seg, Tabs } from '../library/parts'
import { PILL } from '../menu/frame'
import { nearTo, units, useMap } from '../maps/atlas'
import { artOf, bare, counter, licence, refOf, retryEnts, useEnts, useFile, year, type Art, type Ent, type Ents } from '../study/data'
import { nearOf } from '../study/dict'
import { familyOf } from '../study/family'
import { Article, Summary } from '../study/Entity'
import { Ai, Card as Box, Lbl, Less, Small } from '../study/page'
import { Fail, Here, Img, Level, Msg, VerseLine, Wait, useArt, useVerse } from '../study/parts'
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

const PageMap = lazy(() => import('../maps/Place').then(m => ({ default: m.PageMap })))
const TABS = ['about', 'family', 'life', 'events', 'people', 'places', 'verses'] as const
type Tab = typeof TABS[number]
const VM = 'conc/vmap.json', openRef = (t: string) => { const a = parse(t); if (a) peek(a) }, openEnt = (id: string) => peek({ kind: id[1] === 'p' ? 'person' : id[1] === 'l' ? 'place' : 'event', id })

export default function Profile({ id, tab, back }: { id: string; tab?: string; back: () => void }) {
  const { E, bad } = useEnts(), f = E?.get(id)
  return f && E ? <Full E={E} f={f} tab={tab} back={back} /> : <Page id={id} title={E ? 'Not found' : 'Opening…'} back={back}>{bad ? <Fail what="People and places" go={retryEnts} /> : <p role="status" className="text-muted">{E ? 'Verbo has no page for this.' : 'Getting the details…'}</p>}</Page>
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
        {f.kind === 'place' ? f.who && <Who f={f} className="mx-[4px]" /> : <Top E={E} f={f} all={all} />}
        <Tabs list={list} now={now} on={pick} />
        {now === 'about' && <About E={E} f={f} all={all} />}
        {now === 'family' && <Family E={E} f={f} />}
        {(now === 'life' || now === 'events') && <Life E={E} ids={evs} />}
        {now === 'people' && <Names E={E} l={ppl.map(i => 'fp' + i)} />}
        {now === 'places' && <Names E={E} l={pls.map(i => 'fl' + i)} />}
        {now === 'verses' && <Verses E={E} f={f} all={all} vm={vm} />}
      </Page>
    </Level></Here>
  )
}
const Who = ({ f, className }: { f: Ent; className: string }) => <p className={`text-[.9375rem] leading-[1.45] ${className}`}>{f.who}{f.ai && <> <Ai className="ml-[4px] align-[2px]" /></>}</p>

// ---------- the card at the top of a person or an event: a picture, who it is, and the facts
function Top({ E, f, all }: { E: Ents; f: Ent; all: number[][] }) {
  const S = f.kind === 'person' ? storiesOf(f.n) : [], art = S[0]?.art ?? artOf(f)?.big, { tags, facts } = factsOf(E, f, all), tag = 'rounded-full px-[10px] py-[4px] text-[.8125rem]'
  return (
    <Box>
      {art && <Hero a={art} f={f} s={S[0]} />}
      <div className="flex flex-wrap gap-[6px]"><span className={`${tag} font-semibold ${f.kind === 'person' ? 'bg-tint text-primary' : 'bg-chip text-word'}`}>{f.kind === 'person' ? 'Person' : 'Event'}</span>{tags.map(t => <span key={t} className={`${tag} bg-chip font-medium text-ink2`}>{t}</span>)}</div>
      {f.who && <Who f={f} className="mt-[10px] mb-[2px]" />}
      <div className="mt-[12px] grid grid-cols-[1fr_1fr] gap-[8px]">{facts.map(x => <FactBox key={x.l} x={x} />)}</div>
    </Box>
  )
}
function FactBox({ x }: { x: Fact }) {
  const to = x.to, c = <><small className="block text-[max(11px,.75rem)] text-muted">{x.l}</small><b className={`text-[.9375rem] font-semibold ${to?.kind === 'verse' ? 'text-ref' : to ? 'text-ent' : ''}`}>{x.v}</b></>, cls = 'flex min-h-[52px] flex-col justify-center rounded-[12px] bg-chip px-[12px] py-[8px]'
  return to ? <button type="button" onClick={() => to.kind === 'verse' ? openRef(to.id) : openEnt(to.id)} className={`${cls} active:opacity-70`}>{c}</button> : <div className={cls}>{c}</div>
}
const A = ({ to, children }: { to: string; children: ReactNode }) => <a className="relative underline after:absolute after:-inset-x-1 after:-inset-y-3.5" href={to} target="_blank" rel="noopener noreferrer">{children}</a>
const site = (a: Art) => a.page.includes('commons.wikimedia') ? 'Wikimedia Commons' : 'Source', CAP = 'mx-[2px] mt-[4px] text-[max(11px,.6875rem)] text-muted'
function Hero({ a, f, s }: { a: Art; f: Ent; s?: Story }) {
  const note = f.kind === 'person' && !s && a.src.includes('/people/w/') && oldArt(f.n) ? 'An ancient carving.' : a.ai || f.kind === 'event' || s ? 'An idea of the scene, not a likeness.' : 'An artist’s idea, not a likeness.'
  if (f.kind === 'person' && a.by.startsWith('Jim Padgett')) return <figure className="mb-[12px]"><Img src={a.src} alt={s ? s.t : `Illustration of ${f.name}`} className="aspect-video w-full rounded-[14px] object-cover" /><figcaption className={CAP}>{`${s ? `${s.t} · ` : ''}${a.by}`}{' · '}<A to={licence(a.lic)}>{a.lic}</A>{` · ${a.note}`}</figcaption></figure>
  return (
    <figure className="mb-[12px]">
      <Img src={a.src} alt={`${s ? s.t : f.name}, as pictured by ${a.by}`} className={`h-[260px] w-full rounded-[14px] bg-chip ${a.wide ? 'object-cover' : 'object-contain'}`} style={{ objectPosition: a.wide ? a.y != null ? `center ${a.y}%` : 'center 22%' : undefined }} />
      <figcaption className={CAP}>{`${s ? `${s.t} · ${s.ref} · ` : ''}${a.by}`}{' · '}<A to={licence(a.lic)}>{a.lic}</A>{' · '}<A to={a.page}>{site(a)}</A>{` · ${a.note}. `}{note}{a.ai && ' Made with AI, checked by people.'}</figcaption>
    </figure>
  )
}

// ---------- About
function About({ E, f, all }: { E: Ents; f: Ent; all: number[][] }) {
  const pr = f.kind === 'person' ? E.prof.p[f.n] : undefined, ev = f.kind === 'event' ? E.prof.ev[f.n] : undefined, w = f.kind === 'place' ? f : E.get('fl' + (pr?.bp ?? ev?.pl?.[0])), art = f.kind === 'place' ? artOf(f)?.big : null, keys = keysOf(E, f, all), near = useMemo(() => nearOf(E, f), [E, f])
  const figs = f.kind === 'person' ? storiesOf(f.n).slice(1).map(s => <Fig key={s.ref} s={s} />) : [], today = useFile<{ m: Record<string, [string, string?]> }>(w?.at ? 'map/now.json' : null)?.m[w?.n ?? ''], last = f.kind === 'place' ? E.prof.pl[f.n]?.e?.at(-1) : undefined
  return <>
    {w?.at && <Suspense fallback={<div className="h-[270px]" />}><PageMap f={w} k={f.kind} today={today} y={ev ? ev.y : pr ? pr.b ?? pr.d : last != null ? E.prof.ev[last]?.y : null} /></Suspense>}
    {f.kind === 'place' && f.at && <Near n={f.n} />}
    {art && <figure className="mt-[14px] mb-[16px]"><Img src={art.src} alt={art.alt ?? f.name} className="h-[200px] w-full rounded-[14px] bg-chip object-cover object-[center_22%]" /><figcaption className={CAP}>{art.by}{' · '}<A to={licence(art.lic)}>{art.lic}</A>{' · '}<A to={art.page}>{site(art)}</A>{` · ${art.note}`}</figcaption></figure>}
    {f.kind === 'event' ? <Summary E={E} f={f} near={near} page={{ figs }} /> : <Article E={E} f={f} page={{ figs }} />}
    {keys.length > 0 && <Box><Lbl>Key verses</Lbl><div className="mt-[8px] flex flex-wrap gap-[6px]">{keys.map(r => <button key={r} type="button" onClick={() => openRef(r)} className="relative min-h-[36px] rounded-[10px] bg-chip px-[10px] py-[8px] text-[.875rem] font-medium text-ref after:absolute after:inset-x-0 after:-inset-y-[4px] after:content-[''] active:opacity-70">{r}</button>)}</div></Box>}
    <Sources map={!!w?.at} />
  </>
}
const Fig = ({ s }: { s: Story }) => <button type="button" className="mt-[4px] mb-[12px] block w-full active:opacity-70" onClick={() => openRef(s.ref)}><Img src={s.art.src} alt="" className="aspect-2/1 w-full rounded-[12px] object-cover" style={{ objectPosition: `center ${s.art.y ?? 50}%` }} /><span className="mt-[4px] block text-[max(11px,.75rem)] text-muted">{`${s.t} · ${s.ref} · ${s.art.ai ? 'Open Bible Images, made with AI' : s.art.by}`}</span></button>
function Near({ n }: { n: number }) {
  const { R } = useMap(), l = R ? nearTo(R.P, n, 4) : []; if (!l.length) return null
  return <div role="group" aria-label="Places near it" className="row0 -mx-[16px] -my-[4px] flex gap-[6px] overflow-x-auto overflow-y-hidden px-[16px] py-[4px]">{l.map(x => <button key={x.f.id} type="button" onClick={() => openEnt(x.f.id)} className="relative min-h-[36px] flex-none rounded-full border border-line bg-surface px-[12px] text-[.8125rem] font-medium after:absolute after:inset-x-0 after:-inset-y-[5px] after:content-[''] active:opacity-70">{bare(x.f.name)} <i className="ml-[4px] font-normal text-muted not-italic">{units(x.km)}</i></button>)}</div>
}
const SRC = 'Verses by topic: Nave’s Topical Bible. Dictionary: Easton’s Bible Dictionary (both public domain). Family, dates, places and events: Theographic Bible Metadata, CC BY-SA 4.0. Roles, tribes and some key verses: ACAI, Mission Mutual, CC BY-SA 4.0. Dates are estimates. Years follow the chronology Theographic uses, Floyd Nolen Jones’s, which builds on Ussher’s. Many scholars date these events differently.'
const MAP = ' Map: Natural Earth (public domain), Ancient World Mapping Center (ODbL) and OpenBible.info. Modern site names in the Now view: OpenBible.info Bible Geocoding, CC BY 4.0. Relief: Mapzen Terrain Tiles (SRTM, public domain).'
function Sources({ map }: { map: boolean }) {
  const [on, set] = useState(false)
  return <><button type="button" aria-expanded={on} onClick={() => set(!on)} className="flex min-h-[44px] items-center gap-[4px] self-start p-[4px] text-[.8125rem] font-medium text-muted active:opacity-70">Sources and dates <span className={on ? '-rotate-90' : 'rotate-90'}><Icon n="next" size={16} /></span></button>{on && <Small>{SRC}{map && MAP}</Small>}</>
}
// people or places, each with how often the Bible names it
function Names({ E, l }: { E: Ents; l: string[] }) {
  const [all, set] = useState(false)
  return <Box className="py-[4px]">{l.slice(0, all ? l.length : 60).map(id => { const f = E.get(id); return f && <button key={id} type="button" onClick={() => openEnt(id)} className="flex min-h-[48px] w-full items-center text-[.9375rem] active:opacity-70"><span className="flex-1">{f.name}</span><small className="text-[.8125rem] text-muted">{f.count.toLocaleString('en-US')} {f.count === 1 ? 'verse' : 'verses'} ›</small></button> })}{!all && l.length > 60 && <Less arrow={false} go={() => set(true)}>Show all {l.length}</Less>}</Box>
}

// ---------- Family: the place in the line, then the tree of this person
function Family({ E, f }: { E: Ents; f: Ent }) {
  const L = useLines(), G = L ? lineOf(E, L) : null, M = useNames(), o = familyOf(E.prof.p, f.n), [card, setCard] = useState<number | null>(null), [cnt, setCnt] = useState(false), spot = G ? spotOf(G, f.n) : null
  if (!G) return <Wait f={LINES} what="The family lines" />
  return <>
    {spot && <section className="mb-[18px] rounded-[18px] border border-line bg-surface px-[16px] pt-[14px] pb-[16px]">
      <h2 className="text-[.9375rem] font-semibold">{spot.h}</h2>
      <div className="gct" aria-hidden="true">{spot.line.map((x, i) => 'name' in x ? <b key={i} className={x.me ? 'me' : ''}>{x.name}</b> : <i key={i}><span>{x.n}</span></i>)}</div>
      <p className="mt-[12px] text-[.875rem] leading-[1.5] text-ink2">{spot.t}</p>
      <div className="mt-[14px] flex flex-wrap gap-[8px]"><button type="button" className={`${PILL} min-w-0 flex-auto !px-[11px] !text-[.875rem] whitespace-nowrap border-primary bg-primary text-on-primary shadow-p`} onClick={() => openTree(f.n)}>See in the tree</button><button type="button" className={`${PILL} min-w-0 flex-auto !px-[11px] !text-[.875rem] whitespace-nowrap border-control bg-surface shadow-[0_1px_2px_rgba(0,0,0,.04)]`} onClick={() => setCnt(true)}>Count generations</button></div>
    </section>}
    <div className="mx-[2px] mb-[8px] flex items-center justify-between text-[.9375rem] font-semibold"><span id="nm-l">Name meanings</span><button type="button" role="switch" aria-checked={M.on} aria-labelledby="nm-l" onClick={() => M.set(!M.on)} className={`relative h-[44px] w-[48px] before:absolute before:top-[9px] before:left-[3px] before:h-[26px] before:w-[42px] before:rounded-full before:border before:content-[''] ${M.on ? 'before:border-primary before:bg-primary' : 'before:border-line before:bg-chip'}`}><i className={`absolute top-[12px] h-[20px] w-[20px] rounded-full bg-white shadow-[0_1px_3px_rgba(0,0,0,.35)] ${M.on ? 'left-[22px]' : 'left-[6px]'}`} /></button></div>
    <TreeBox E={E} G={G} n={f.n} M={M} tap={setCard} />
    {o.half.length > 0 && <section className="card mb-[10px] p-[12px]"><div className="flex items-start gap-[8px]"><h2 className="w-[74px] flex-none text-[.8125rem] leading-[40px] font-normal text-muted">Half siblings</h2><div className="flex min-w-0 flex-1 flex-wrap gap-[6px]">{o.half.map(i => <button key={i} type="button" onClick={() => openEnt('fp' + i)} className="min-h-[40px] rounded-[20px] bg-chip px-[14px] py-[6px] text-[.875rem] font-semibold active:opacity-70">{bare(E.get('fp' + i)?.name ?? '')}</button>)}</div></div></section>}
    {o.note && <Small>{o.note}</Small>}
    <Small className="mt-[8px] text-center">Tap a name to know more. An arrow opens the generation above or below, with how many there are. Wives and husbands are outlined, children are shaded. Family links come from Theographic Bible Metadata. Where Bible passages differ, a note says so.</Small>
    {card != null && <Card key={card} E={E} G={G} id={card} here={f.n} close={() => setCard(null)} to={setCard} />}
    {cnt && <CountSheet E={E} G={G} a={ADAM} b={f.n === ADAM ? DAVID : f.n} close={() => setCnt(false)} show={(i, t) => { setCnt(false); openTree(i, t) }} />}
  </>
}
function TreeBox({ E, G, n, M, tap }: { E: Ents; G: Line; n: number; M: ReturnType<typeof useNames>; tap: (i: number) => void }) {
  const el = useRef<HTMLDivElement>(null), N = M.on ? M.N : undefined
  useEffect(() => famTree(el.current!, E, G, n, N ? i => meanOf(N, i) : null, tap), [E, G, n, N, tap])
  return <div ref={el} role="group" aria-label="Family tree" className="ftw -mx-[20px] mb-[14px]" />
}

// ---------- Life of a person, events of a place: in order, each with its year and place
function Life({ E, ids }: { E: Ents; ids: number[] }) {
  const [n, setN] = useState(30)
  return <Box>
    <ol className="relative flex flex-col pl-[20px] before:absolute before:top-[8px] before:bottom-[8px] before:left-[5px] before:w-[4px] before:bg-[radial-gradient(circle,var(--muted)_1.3px,transparent_1.8px)] before:bg-size-[4px_9px] before:bg-repeat-y before:opacity-55 before:content-['']">{ids.slice(0, n).map(e => { const f = E.get('fe' + e), p = E.prof.ev[e]; return f && <li key={e}><button type="button" onClick={() => openEnt(f.id)} className="relative block min-h-[44px] w-full pt-[6px] pb-[10px] text-[.8125rem] before:absolute before:top-[11px] before:-left-[18px] before:h-[14px] before:w-[14px] before:rounded-full before:border-2 before:border-primary before:bg-surface before:content-[''] active:opacity-70"><b className="block text-[.9375rem] font-semibold">{f.name}</b><small className="text-[.8125rem] text-muted">{[p?.y != null ? `about ${year(p.y)}` : '', p?.pl?.length ? E.get('fl' + p.pl[0])?.name : '', f.verses[0] ? refOf(f.verses[0]).t : ''].filter(Boolean).join(' · ')}</small></button></li> })}</ol>
    {ids.length > n && <Less go={() => setN(9999)}>Show all {ids.length}</Less>}
  </Box>
}

// ---------- Verses: in Bible order, or by topic
function Verses({ E, f, all, vm }: { E: Ents; f: Ent; all: number[][]; vm?: number[][] }) {
  const [by, setBy] = useState<'order' | 'topic'>('order'), I = useFile<Index>('topics/index.json'), N = useFile<TopicNames>('topics/name.json'), letter = f.name.toLowerCase().replace(/[^a-z]/g, '')[0] || 'x', S = useFile<Record<string, [string]>>(`sum/${letter}.json`)
  const F: Record<string, Record<string, Sub[]> | undefined> = {}, j = I ? topicOf(I, f) : -1, f1 = I && j >= 0 ? topicFile(I, j) : null; const a = useFile<Record<string, Sub[]>>(f1); if (f1) F[f1] = a
  const make = () => I && vm && j >= 0 ? topicsFor(E, f, I, N, vm, counter(vm)!, S?.[f.id]?.[0] ?? E.sum[f.id]?.[0] ?? '', p => F[p]) : null
  let T = make(); const f2 = T?.need && T.need !== f1 ? T.need : null, z = useFile<Record<string, Sub[]>>(f2); if (f2 && z) { F[f2] = z; T = make() } // a topic that only says "See X" needs X's file too
  const two = j >= 0 && all.length > 0 && !T?.lone, topic = j >= 0 && !T?.lone && (by === 'topic' || !all.length)
  return <>
    {two && <Seg name="Verse order" list={[['order', 'In Bible order'], ['topic', 'By topic']]} now={topic ? 'topic' : 'order'} on={setBy} />}
    {topic ? T && !T.need && I ? <ByTopic E={E} f={f} I={I} N={N} T={T} /> : <Wait f={f2 ?? f1 ?? VM} what="The topics" /> : <InOrder all={all} l={T?.lone ?? null} />}
    {(topic || T?.lone) && <Small className="mx-[4px]">Topics from Nave’s Topical Bible (1896)</Small>}
  </>
}
// l: the page's only entry in the topics, whose words stand above its verses
function InOrder({ all, l }: { all: number[][]; l: Topics['lone'] | null }) {
  const [n, setN] = useState(40)
  return <Box className="py-[4px]">{all.slice(0, n).map((r, i) => <Verse key={i} r={r} tag={l && (l.all ? !i : l.seen.has(r.join('.'))) ? l.t : ''} />)}{all.length > n && <Less className="my-[10px]" go={() => setN(all.length <= 300 ? 300 : n === 40 ? 300 : n + 300)}>{all.length <= 300 ? `Show all ${all.length} verses` : `Show more (${(all.length - n).toLocaleString('en-US')} left)`}</Less>}</Box>
}
function Verse({ r: [b, c, v], tag }: { r: number[]; tag: string }) {
  const { t, ver } = useVerse(b, c, v)
  return <button type="button" onClick={() => peek({ kind: 'verse', b, c, v })} className="flex w-full flex-col gap-[3px] py-[10px] active:opacity-70">{tag && <em className="text-[.875rem] leading-[1.4] font-medium text-muted not-italic">{tag}</em>}<b className="text-[.9375rem] leading-[1.5] text-primary">{`${bookName(b, ver)} ${c}:${v}`}</b><span lang={LANG[ver] ?? 'en'} className="line-clamp-2 font-serif text-[1rem] leading-[1.55]"><span className="text-[.9375rem] leading-[1.5]">{t}</span></span></button>
}
type Pick = { t: string; full: string; refs: number[][] }
function ByTopic({ E, f, I, N, T }: { E: Ents; f: Ent; I: Index; N?: TopicNames; T: Topics }) {
  const [open, setOpen] = useState<Record<string, boolean>>({}), [more, setMore] = useState<Record<string, boolean>>({}), [pick, setPick] = useState<Pick | null>(null), [allO, setAllO] = useState(false), flip = (k: string, was: boolean) => setOpen({ ...open, [k]: !was })
  const rows = (l: Row[]) => l.map((r, i) => <TopicRow key={i} r={r} go={setPick} />)
  const sees = (l: See[], k: string) => l.length > 0 && <><div className="mt-[10px] flex flex-wrap items-center gap-[8px]">{l.map(s => { const on = !!open[k + s.id], nm = seeName(s); return s.id < 0 ? <span key={s.name} className="px-[4px] text-[.84375rem] text-muted">See {nm}</span> : <button key={s.name} type="button" aria-expanded={on} onClick={() => flip(k + s.id, on)} className="relative inline-flex min-h-[36px] items-center gap-[4px] rounded-full bg-chip px-[12px] text-[.84375rem] font-medium after:absolute after:inset-x-0 after:-inset-y-[4px] after:content-[''] active:opacity-70">See {nm} <span className={on ? '-rotate-90' : 'rotate-90'}><Icon n="next" size={14} /></span></button> })}</div>{l.filter(s => s.id >= 0 && open[k + s.id]).map(s => <SeeBox key={s.name} s={s} E={E} I={I} N={N} go={setPick} />)}</>
  return <>
    {T.note && <p className="mx-[4px] -mt-[6px] text-[.8125rem] text-muted">{T.note}</p>}
    {T.groups.map((g, gi) => <div key={gi} className="contents">
      {g.cards.map((c, i) => { const on = open[c.key] ?? (g.parts ? !i : true), cut = g.parts && !more[c.key] && c.rows.length > 8; return <section key={c.key} className={TQC}>{c.name && <Fold t={c.name} n={c.n} on={on} flip={() => flip(c.key, on)} />}{(on || !c.name) && <>{rows(cut ? c.rows.slice(0, 6) : c.rows)}{cut && <button type="button" className={TQM} onClick={() => setMore({ ...more, [c.key]: true })}>Show {c.rows.length - 6} more</button>}</>}</section> })}
      {sees(g.see, `s${gi}:`)}
    </div>)}
    {T.others.length > 0 && <><h2 className="mx-[4px] mt-[10px] text-[1rem] leading-[1.35] font-semibold">Others named {bare(f.name)}</h2>
      {(allO ? T.others : T.others.slice(0, 3)).map((o, i) => { const k = 'o' + i, on = !!open[k]; return <section key={k} className={TQC}><Fold T="h3" t={o.t} s={o.s} on={on} flip={() => flip(k, on)} />{on && <>{rows(o.rows)}{sees(o.see, k + ':')}</>}</section> })}
      {!allO && T.others.length > 3 && <button type="button" className={TQM} onClick={() => setAllO(true)}>+ {T.others.length - 3} more</button>}</>}
    {pick && <Refs p={pick} close={() => setPick(null)} />}
  </>
}
const TQC = 'card px-[16px] pt-[4px] pb-[6px]', TQM = 'min-h-[44px] text-[.875rem] font-semibold text-primary active:opacity-70'
const Fold = ({ t, s, n, on, flip, T = 'h2' }: { t: string; s?: string; n?: number; on: boolean; flip: () => void; T?: 'h2' | 'h3' }) => <T><button type="button" aria-expanded={on} onClick={flip} className="flex min-h-[50px] w-full items-center gap-[10px] py-[8px] active:opacity-70"><span className="min-w-0 flex-1 text-[1.03125rem] leading-[1.3] font-semibold">{t}{s && <small className="mt-[2px] block text-[.84375rem] leading-[1.35] font-normal text-muted">{s}</small>}</span>{!!n && <em className="text-[.875rem] font-normal text-muted not-italic">{n}</em>}<span className={`text-muted ${on ? '-rotate-90' : 'rotate-90'}`}><Icon n="next" size={16} /></span></button></T>
function TopicRow({ r, go }: { r: Row; go: (p: Pick) => void }) {
  if ('note' in r) return <p className="mt-[12px] mb-[2px] text-[.84375rem] leading-[1.4] font-medium text-muted">{r.note}</p>
  return <button type="button" aria-haspopup="dialog" onClick={() => go(r)} className="flex min-h-[52px] w-full items-center gap-[12px] py-[8px] active:opacity-70"><span className="min-w-0 flex-1"><b className="block text-[.96875rem] leading-[1.35] font-medium">{r.t}</b><small className="mt-[2px] block text-[.84375rem] leading-[1.35] text-muted"><i className="font-medium text-ref not-italic">{refText(r.refs[0])}</i>{r.refs.length > 1 && ` + ${r.refs.length - 1} more`}</small></span><span className="flex-none text-muted"><Icon n="next" size={16} /></span></button>
}
// "See X": the first entries of that topic, and the topic itself
function SeeBox({ s, E, I, N, go }: { s: See; E: Ents; I: Index; N?: TopicNames; go: (p: Pick) => void }) {
  const p = topicFile(I, s.id), F = useFile<Record<string, Sub[]>>(p)
  return <div className={TQC}>{F ? (F[s.id] ?? []).filter(x => x[1].length).slice(0, 8).map((x, i) => <TopicRow key={i} r={line(E, I, N, x, s.id)} go={go} />) : <Wait f={p} what="This topic" />}<button type="button" className={TQM} onClick={() => peek({ kind: 'topic', id: String(s.id) })}>Open {seeName(s)} in Topics</button></div>
}
// the verses of one entry
function Refs({ p, close }: { p: Pick; close: () => void }) {
  const { ver } = useStore('prefs')
  return <Sheet title={p.t} onClose={close}>{p.full !== p.t && <p className="mb-1 text-[.8125rem] leading-normal text-muted">Nave’s: “{p.full}”</p>}<div aria-label={`Verses in ${bookName(p.refs[0][0], ver)} and on`} role="group">{p.refs.slice(0, 80).map((r, i) => <VerseLine key={i} r={r} />)}</div>{p.refs.length > 80 && <Msg>and {p.refs.length - 80} more</Msg>}</Sheet>
}
