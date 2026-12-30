import { lazy, Suspense, useMemo, type ReactNode } from 'react'
import { peek, peekClose, push } from '../lib/nav'
import { Icon } from '../ui/Icon'
import { bare, counter, refOf, retryEnts, span, undelta, useEnts, useFile, year, type Ent, type Ents } from './data'
import { NAME, article, fileOf, keyVerses, nearOf, sources, type Src, type Tie } from './dict'
import { familyOf, type Rel } from './family'
import { Body, Chip, Clock, Credit, EntLine, Fail, H, Head, Line, More, Msg, Paras, Picture, Seg2, Segs, Tabs, VerseList, Wait, useArt, useKept } from './parts'
import { Ai, Card, Lbl, Less, Linked, Rd, Small } from './page'
import { eventPic } from './Study'
import { parse, paras, setCounts, type Near } from './text'

const PlaceMap = lazy(() => import('../maps/Place'))
type Tab = 'about' | 'family' | 'life' | 'events' | 'people' | 'places' | 'verses'
const verses = (n: number) => `${n.toLocaleString('en-US')} ${n === 1 ? 'verse' : 'verses'}`

export default function Entity({ id }: { id: string }) {
  const { E, bad } = useEnts(), f = E?.get(id)
  if (!f || !E) return <><Head title={bad ? 'Not loaded' : 'Opening…'} /><Body>{bad ? <Fail what="People and places" go={retryEnts} /> : E ? <Msg>Verbo has no page for this.</Msg> : <Msg>Loading…</Msg>}</Body></>
  return <Page E={E} f={f} />
}

function Page({ E, f }: { E: Ents; f: Ent }) {
  const [tab, setTab] = useKept<Tab>('tab', 'about'), art = useArt()(f), P = E.prof, VM = useFile<number[][]>('conc/vmap.json'); setCounts(VM)
  const pr = f.kind === 'person' ? P.p[f.n] ?? {} : {}, pp = f.kind === 'place' ? P.pl[f.n] ?? {} : {}, pe = f.kind === 'event' ? P.ev[f.n] ?? {} : {}
  // the whole list of verses; data/fact.json keeps only the first ones of a long list
  const at = counter(VM), dl = pr.v ?? pp.v ?? pe.v, all = useMemo(() => dl && at ? undelta(dl).map(at) : f.verses.map(v => v.split('.').map(Number)), [dl, !!at, f])
  const fam = useMemo(() => f.kind === 'person' ? familyOf(P.p, f.n) : null, [P, f]), evs = pr.e ?? pp.e ?? []
  const people = pe.pp ?? [...new Set((pp.e ?? []).flatMap(e => P.ev[e]?.pp ?? []))], places = pe.pl ?? []
  const n = (k: Tab, t: string, x: number): [Tab, string][] => x ? [[k, x > 1 ? `${t} ${x.toLocaleString('en-US')}` : t]] : []
  const list: [Tab, string][] = [['about', 'About'], ...(fam ? [...n('family', 'Family', fam.n), ...n('life', 'Life', evs.length)] : f.kind === 'place' ? [...n('events', 'Events', evs.length), ...n('people', 'People', people.length)] : [...n('people', 'People', people.length), ...n('places', 'Places', places.length)]), ...n('verses', 'Verses', all.length)]
  const now = list.some(x => x[0] === tab) ? tab : 'about'
  const kind = f.kind === 'person' ? 'Person' : f.kind === 'place' ? pp.t || 'Place' : 'Event'
  return (
    <>
      <Head title={f.name} sub={`${kind}${all.length ? ` · ${verses(all.length)}` : ''}`} />
      <Tabs name="Sections" list={list} now={now} on={setTab} />
      <Body k={now}>
        {now === 'about' && <>
          {art && <Picture a={art.big} name={f.name} />}
          {f.who && <p className="mb-3 text-[1rem] leading-normal font-medium">{f.who}{f.ai && <span className="ml-2 rounded-md bg-chip px-1.5 py-0.5 align-middle text-[.75rem] font-medium text-muted">Made with AI</span>}</p>}
          <Facts E={E} f={f} />
          {f.kind === 'event' ? all[0] && <><H>First verse</H><VerseList l={[all[0]]} /></> : <Article E={E} f={f} />}
          <Keys f={f} E={E} all={all} />
          {f.kind === 'event' && <Credit>Event data: Theographic Bible Metadata, CC BY-SA. Dates are estimates. Many scholars date these events differently.</Credit>}
        </>}
        {now === 'family' && fam && <Family E={E} f={f} fam={fam} />}
        {(now === 'life' || now === 'events') && <><EventList E={E} ids={evs} /><Credit>Events and dates: Theographic Bible Metadata, CC BY-SA. Dates are estimates. Many scholars date these events differently.</Credit></>}
        {now === 'people' && <EntList E={E} l={people.map(i => 'fp' + i)} />}
        {now === 'places' && <EntList E={E} l={places.map(i => 'fl' + i)} />}
        {now === 'verses' && <VerseList l={all} />}
      </Body>
      <div className="flex-none px-5 pt-2 pb-[calc(12px+env(safe-area-inset-bottom))]"><button type="button" className="btn w-full bg-primary text-on-primary" onClick={() => { peekClose(); push(`library/people/${f.id}`) }}>Open profile</button></div>
    </>
  )
}
export function EntList({ E, l }: { E: Ents; l: string[] }) { const [n, setN] = useKept('en', 40); return <>{l.slice(0, n).map(id => { const f = E.get(id); return f && <EntLine key={id} f={f} /> })}{l.length > n && <More n={`Show all ${l.length}`} go={() => setN(9999)} />}</> }
function EventList({ E, ids }: { E: Ents; ids: number[] }) {
  const [n, setN] = useKept('ev', 40)
  return <>{ids.slice(0, n).map(e => { const f = E.get('fe' + e), p = E.prof.ev[e]; return f && <Line key={e} t={f.name} s={[p?.y != null ? `about ${year(p.y)}` : '', p?.pl?.length ? E.get('fl' + p.pl[0])?.name : '', f.verses[0] ? refOf(f.verses[0]).t : ''].filter(Boolean).join(' · ')} pic={eventPic(E, e, f.name)} icon={<Clock />} go={() => peek({ kind: 'event', id: f.id })} /> })}{ids.length > n && <More n={`Show all ${ids.length}`} go={() => setN(9999)} />}</>
}

// ---------- the facts at the top
function Facts({ E, f }: { E: Ents; f: Ent }) {
  const N = useFile<{ m: Record<string, [string, string?]> }>(f.kind === 'place' ? 'map/now.json' : null), L: { l: string; v: string; id?: string }[] = [], P = E.prof, ent = (l: string, id: string) => { const x = E.get(id); if (x) L.push({ l, v: x.name, id }) }
  const tags: string[] = []
  if (f.kind === 'person') {
    const p = P.p[f.n] ?? {}, a = p.a ?? [], s = span(p.b, p.d)
    if (a.length) tags.push(`Also called ${a.slice(0, 3).join(', ')}`)
    if (p.g?.includes('Genealogy of Jesus') && f.name !== 'Jesus Christ') tags.push('Ancestor of Jesus')
    if (f.role) L.push({ l: 'Role', v: f.role }); if (f.tribe) L.push({ l: 'Tribe', v: f.tribe }); if (s) L.push({ l: 'Lived', v: s })
    if (p.b != null && p.d != null && p.d - p.b > 0 && p.d - p.b < 1000) L.push({ l: 'Age', v: `about ${p.d - p.b - (p.b < 0 && p.d > 0 ? 1 : 0)} years` })
    if (p.bp != null) ent('Born', 'fl' + p.bp); if (p.dp != null) ent('Died', 'fl' + p.dp)
  } else if (f.kind === 'event') { const e = P.ev[f.n] ?? {}; if (e.y != null) L.push({ l: 'When', v: `about ${year(e.y)}` }); if (e.pl?.length) ent('Where', 'fl' + e.pl[0]) }
  const td = f.kind === 'place' ? N?.m[f.n] : undefined, wi = f.kind === 'event' ? P.ev[f.n]?.pl?.[0] : P.p[f.n]?.bp, w = f.kind === 'place' ? f : wi != null ? E.get('fl' + wi) : undefined // whose place the map shows
  if (td) L.push({ l: 'Today', v: td[0] + (td[1] ? `, near ${td[1]}` : '') })
  return <>
    {tags.length > 0 && <p className="mb-3 text-[.875rem] text-muted">{tags.join(' · ')}</p>}
    {L.length > 0 && <div className="mb-3 grid grid-cols-2 gap-2">{L.map(x => { const c = <><span className="block text-[.75rem] text-muted">{x.l}</span><span className="block text-[.9375rem] font-semibold">{x.v}</span></>; return x.id ? <button key={x.l} type="button" onClick={() => peek({ kind: x.id![1] === 'l' ? 'place' : 'person', id: x.id! })} className="flex items-center justify-between rounded-2xl bg-chip px-3.5 py-2.5"><span className="min-w-0">{c}</span><Icon n="next" size={16} /></button> : <div key={x.l} className="rounded-2xl bg-chip px-3.5 py-2.5">{c}</div> })}</div>}
    {w?.at && <Suspense><PlaceMap key={w.id} f={w} k={f.kind} y={f.kind === 'event' ? P.ev[f.n]?.y : f.kind === 'person' ? P.p[f.n]?.b ?? P.p[f.n]?.d : null} /></Suspense>}
  </>
}

// ---------- the dictionaries: Tyndale first, then Easton's and Smith's; a summary only when none has an entry
// page: on a full profile, with its story pictures between the paragraphs and a way to the whole article
type Figs = { figs: ReactNode[] }
export function Article({ E, f, page }: { E: Ents; f: Ent; page?: Figs }) {
  const TM = useFile<Tie>('tyn/map1.json'), SM = useFile<Tie>('smith-map1.json'), src = sources(f, TM, SM), [want, setWant] = useKept<Src | ''>('dic', ''), k = want && src.includes(want) ? want : src[0]
  const ff = k && (k !== 't' || TM) ? fileOf(k, f) : null, F = useFile<unknown>(ff), [on, setOn] = useKept('dicOn', false), near = useMemo(() => nearOf(E, f), [E, f])
  const A = useMemo(() => { const a = k ? article(k, f, F) : null; return a && { l: paras(E, a.ps, near), mean: a.mean } }, [k, f, F, E, near])
  const stub = src.length === 1 && k === 'e' && (/^\W*See /.test(f.desc) || f.desc.length <= 24)
  if (!TM) return <Wait f="tyn/map1.json" what="The dictionary" />
  if (!k || stub) return page ? <Summary E={E} f={f} near={near} page={page} /> : <><Summary E={E} f={f} near={near} />{k && <p className="mb-2 text-[.9375rem] leading-[1.6]"><Segs l={paras(E, [f.desc], near)[0].segs} /></p>}</>
  const tie = (k === 't' ? TM : k === 's' ? SM : undefined)?.[f.id], whole = page && F && tie ? (F as [string, string[]][])[k === 't' ? tie[0] % 150 : tie[0]]?.[1].length > tie[2] - tie[1] : false
  const more = !!A && (A.l.length > 1 || (A.l[0]?.segs.reduce((n, x) => n + x.t.length, 0) ?? 0) > 260)
  if (page) { // each picture after its paragraph, the last paragraph takes the rest
    const l = !A ? [] : on || !more ? A.l : A.l.slice(0, 1), T = l.filter(p => p.k !== 'h' && p.k !== 'h2').length, all = on || !more, two = src.length > 1
    return <Card name="Dictionary">
      <Lbl more={!two && <span className="text-[max(11px,.78125rem)] font-normal">{NAME[k].join(', ')}</span>}>Dictionary</Lbl>
      {two && <div role="group" aria-label="Which dictionary" className="mt-[8px] mb-[12px] flex gap-[4px] rounded-full bg-chip p-[4px]">{src.map(x => <button key={x} type="button" aria-pressed={x === k} onClick={() => { setWant(x); setOn(false) }} className={`relative min-h-[40px] flex-1 rounded-full text-center text-[.875rem] font-semibold after:absolute after:inset-x-0 after:-inset-y-[4px] after:content-[''] tm:flex-[1_0_auto] tl:flex-[1_0_auto] txl:flex-[1_0_auto] ${x === k ? 'bg-surface text-ink shadow-1' : 'text-ink2'}`}>{src.length < 3 ? NAME[x].join(', ') : NAME[x][0]}</button>)}</div>}
      {!A ? <Wait f={ff} what="This part of the dictionary" /> : <>
        {A.mean && <p className="mt-[6px] mb-[10px] flex flex-wrap items-baseline gap-[10px] rounded-[12px] bg-chip px-[12px] py-[10px] text-[.9375rem]"><span className="text-[.8125rem] text-muted">Name means</span><b className="font-semibold">{A.mean}</b></p>}
        <Rd l={l} clamp={!all} figs={Array.from({ length: T }, (_, i) => i === T - 1 && all ? page.figs.slice(i) : page.figs.slice(i, i + 1))} />
        {more && <Less on={on} go={() => setOn(!on)}>{on ? 'Show less' : 'Read more'}</Less>}
        {whole && all && <Less arrow={false} go={() => push(`library/dict/${k === 't' ? 'ty' : 'sm'}/${tie![0]}`)}>Everyone and everything by this name ›</Less>}
        {k === 't' ? <Small>Adapted from Tyndale Open Bible Dictionary, 2023. CC BY-SA 4.0.</Small> : on && <Small>{NAME[k][0]} Bible Dictionary, {NAME[k][1]}. An older work, so some of its views are dated.</Small>}
      </>}
    </Card>
  }
  return (
    <section aria-label="Dictionary">
      <H>Dictionary</H>
      {src.length > 1 ? <div className="mb-2"><Seg2 name="Dictionary" list={src.map(x => [x, NAME[x][0]])} now={k} on={x => { setWant(x); setOn(false) }} /></div> : <p className="mb-1.5 text-[.8125rem] text-muted">{NAME[k].join(', ')}</p>}
      {!A ? <Wait f={ff} what="This part of the dictionary" /> : <>
        {A.mean && <p className="mb-2 text-[.9375rem]"><span className="text-muted">Meaning of the name: </span>{A.mean}</p>}
        <Paras l={on || !more ? A.l : A.l.slice(0, A.l[0].k === 'h' ? 2 : 1)} clamp={!on && more} figs={on || !more ? page?.figs : undefined} />{!on && more && page?.figs[0]}
        {more && <button type="button" className="btn mt-1 bg-chip" aria-expanded={on} onClick={() => setOn(!on)}>{on ? 'Show less' : 'Read more'}</button>}
        {whole && (on || !more) && <button type="button" className="btn mt-1 bg-chip" onClick={() => push(`library/dict/${k === 't' ? 'ty' : 'sm'}/${tie![0]}`)}>Everyone and everything by this name</button>}
        <Credit>{k === 't' ? 'Adapted from Tyndale Open Bible Dictionary, 2023. CC BY-SA 4.0.' : `${NAME[k][0]} Bible Dictionary, ${NAME[k][1]}, public domain. An older work, so some of its views are dated.`}</Credit>
      </>}
    </section>
  )
}
export function Summary({ E, f, near, page }: { E: Ents; f: Ent; near: Near; page?: Figs }) {
  const L = f.name.toLowerCase().replace(/[^a-z]/g, '')[0] || 'x', own = E.sum[f.id], S = useFile<Record<string, [string, string[]]>>(`sum/${L}.json`), x = S?.[f.id] ?? own, [on, setOn] = useKept('sumOn', false)
  if (!x) return null
  const s: string[] = []; let c = ''; for (const t of x[0].match(/[^.!?]+(?:[.!?]+["”’)]*|$)\s*/g) ?? []) { c += t; if (c.length >= 180) { s.push(c.trim()); c = '' } } if (c.trim()) s.push(c.trim())
  const src = `Made with AI${x[1]?.length ? ` from ${x[1].join(', ').replace(/,(?=[^,]*$)/, ' and')}` : ''}. Check the verses it cites.`
  if (page) { const P = paras(E, s, near), l = on ? P : P.slice(0, 1); return <Card name="Summary"><Lbl more={<Ai />}>Summary</Lbl>{l.map((p, i) => <div key={i} className="contents"><p className={`text-[.9375rem] leading-[1.6] ${i ? 'mt-[10px]' : 'mt-[6px]'}`}><Linked l={p.segs} /></p>{i === l.length - 1 && on ? page.figs.slice(i) : page.figs[i]}</div>)}{P.length > 1 && <Less on={on} go={() => setOn(!on)}>{on ? 'Show less' : 'Read more'}</Less>}<Small>{src}</Small></Card> }
  return <section aria-label="Summary"><H>Summary <span className="ml-1 rounded-md bg-chip px-1.5 py-0.5 text-[.75rem] font-medium">Made with AI</span></H><Paras l={paras(E, s, near)} /><Credit>{src}</Credit></section>
}

function Keys({ f, E, all }: { f: Ent; E: Ents; all: number[][] }) {
  if (f.kind === 'event') return null
  const k = keyVerses(E, f, all.map(r => refOf(r.join('.')).t)); if (!k.length) return null
  return <><H>Key verses</H><div className="flex flex-wrap gap-2">{k.map(r => <Chip key={r} go={() => { const a = parse(r); if (a) peek(a) }}>{r}</Chip>)}</div></>
}

// ---------- family: parents, brothers and sisters, then children by mother
function Family({ E, f, fam }: { E: Ents; f: Ent; fam: ReturnType<typeof familyOf> }) {
  const Kin = ({ l }: { l: Rel[] }) => <>{l.map(x => { const k = E.get('fp' + x.n); return k && <EntLine key={x.n} f={k} r={x.ref} /> })}</>, me = bare(f.name)
  return <>
    {fam.note && <p className="mb-2 rounded-2xl bg-chip p-3.5 text-[.875rem] leading-relaxed">{fam.note}</p>}
    {fam.parents.length > 0 && <><H>Parents</H><Kin l={fam.parents} /></>}
    {fam.sib.length > 0 && <><H>Brothers and sisters</H><Kin l={fam.sib.map(n => ({ n }))} /></>}
    {fam.half.length > 0 && <><H>Half-brothers and half-sisters</H><Kin l={fam.half.map(n => ({ n }))} /></>}
    {fam.groups.map((g, i) => { const sp = g.with != null ? E.get('fp' + g.with) : null; return <section key={i}>{sp ? <><H>With {bare(sp.name)}</H><EntLine f={sp} r={g.kids.length ? `${g.kids.length} ${g.kids.length === 1 ? 'child' : 'children'}` : undefined} />{g.kids.length > 0 && <div className="pl-5"><Kin l={g.kids} /></div>}</> : <><H>{fam.groups.length > 1 ? 'Other children' : `Children of ${me}`}</H><Kin l={g.kids} /></>}</section> })}
    <Credit>Family: Theographic Bible Metadata and ACAI (Mission Mutual), CC BY-SA 4.0, checked against the verses.</Credit>
  </>
}
