import { lazy, Suspense, useDeferredValue, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { BOOKS, LANG, VERSIONS, bookName, gap, headFile, letters as marks, textFile, xrefFile, type Heads, type Text, type Xref } from '../lib/bible'
import { isBad, retry as again, useData } from '../lib/data'
import { menu, peek, push, type At, type Stop } from '../lib/nav'
import { useStudyList } from '../lib/stx'
import { small, useStore } from '../lib/store'
import { useNotes, type Note } from '../notes/db'
import { clean } from '../notes/plain'
import { Icon } from '../ui/Icon'
import { VersionSheet } from '../read/sheets'
import { Arcs } from './Arcs'
import { ArkRow, arkHere } from './ArkRow'
import { useCites, type Cite } from './cites'
import { commFile, commsFor, entries, eventArt, failed, named, onVerse, personArt, refOf, retryEnts, sectionPic, useEnts, useFile, useVix, year, type Ent, type Ents, type Vix } from './data'
import JOHN3 from './john3.json'
import { Arrow, Rail, Small } from './kit'
import { Body, Chip, Credit, EntLine, Fail, Head, Html, Img, Line, More, Msg, ChapterNames, Pin, Person, Seg2, Tabs, VerseLine, Wait, tellNext, useArt, useGo, useKept, useNote } from './parts'
import { Background, Media, Parallels, Things, mediaIn, useParallels, useThings } from './Tabs2'
import { namesIn } from './text'
import { says, themeOf, useHere, type Here, type Ix } from './themes'
import { Tools } from './Tools'
import { kindOf, topicFile, topicsOf, why, type Index, type Names, type Sub } from './topics'
import Trivia, { empty, useTrivia } from './Trivia'
import { letters, num } from './words'

const ChapterMap = lazy(() => import('../maps/Chapter'))
const BOTH = ['trivia', 'notes', 'people', 'places', 'events', 'media'] // these stay open when "This verse" turns into "Whole chapter" and back

// notes on a verse, or on a chapter when v is 0: by their passage, by a range, or by a link in their text (stNotesFor)
export function notesFor(notes: Note[], book: string, c: number, v: number): { n: Note; at: number; why: string }[] {
  const rx = /^(.*\S)\s+(\d+)(?::(\d+))?(?:[\u2013-](\d+))?/, out: { n: Note; at: number; why: string }[] = []
  for (const n of notes) {
    const m = rx.exec(n.ref ?? ''); let hit: number | null = null, why = ''
    if (m && m[1] === book && +m[2] === c) { const a = m[3] ? +m[3] : 1, b = m[4] ? +m[4] : m[3] ? +m[3] : 999; if (!v || (v >= a && v <= b)) { hit = a; why = v && (a !== v || b !== v) && m[4] ? 'On a range with this verse' : '' } }
    if (hit == null) for (const q of (n.html ?? '').matchAll(/data-r="([^"]+)"/g)) { const r = rx.exec(q[1]); if (r && r[1] === book && +r[2] === c && (!v || +r[3] === v)) { hit = +r[3] || 1; why = `Links to ${q[1]} in its text`; break } }
    if (hit != null) out.push({ n, at: hit, why })
  }
  return out.sort((a, b) => a.at - b.at)
}

// John 3 has cross-references of its own in the live app, chosen by hand: they stand in the place of the long list
const linksOf = (b: number, c: number, v: number, X?: Xref): number[][] => (b === 42 && c === 3 && (JOHN3 as Record<string, number[][]>)[`3:${v}`]) || X?.[`${c}:${v}`] || []
type Way = { l: string; v: number; one: boolean; t: string }

export default function Study({ at }: { at: Extract<At, { kind: 'study' }> }) {
  const { b, c } = at, study = useStudyList(), [v, setV] = useKept('v', at.v ?? 1), [scope, setScope] = useKept<'v' | 'c'>('scope', at.v ? 'v' : 'c'), one = scope === 'v'
  const [vt, setVt] = useKept('vt', (at.v && at.tab) || (study.v[0] ?? 'words')), [ct, setCt] = useKept('ct', (!at.v && at.tab) || (study.c[0] ?? 'outline')), [way, setWay] = useKept<Way | null>('way', null), { ver: readerVer, letters: small_ } = useStore('prefs'), [ver, setVer] = useKept('studyVer', readerVer), [picking, setPicking] = useState(false)
  const file = textFile(ver, b), book = useData<Text>(file), A = book?.[c], original = useData<Text>(textFile(readerVer, b))?.[c], ref = `${bookName(b, readerVer)} ${c}${one ? `:${v}` : ''}`, eng = `${BOOKS[b][0]} ${c}`
  const vtext = studyVerse(ver, A, v), differs = !!(original && A && original.length !== A.length)
  const V = useVix(), { E, bad } = useEnts(), X = useData<Xref>(xrefFile(b)), { rows } = useNotes(), TV = useFile<Record<string, number[]>>(`topics/v/${b}.json`), I = useFile<Index>('topics/index.json')
  const dv = useDeferredValue(v), vv = one ? dv : 0
  const tags = useMemo(() => V && E ? named(V, b, c, vv) : null, [V, E, b, c, vv]), pick = (k: string) => tags ? [...tags.keys()].filter(t => t[0] === k) : []
  const links = linksOf(b, c, dv, X), hand = b === 42 && c === 3, notes = useMemo(() => rows ? notesFor(rows.filter(r => !r.gone).map(r => r.n), BOOKS[b][0], c, vv) : [], [rows, b, c, vv])
  const TH = useHere(b, c, vv), tops = useMemo(() => { if (!TV || !I) return null; const l = topicsOf(TV, I, c, vv); return TH.T ? l.filter(t => !(kindOf(E, I, t) === 't' && TH.T!.pages.has(themeOf(TH.I, t)))) : l }, [TV, I, E, TH.T, c, vv]), late = !TH.T && !failed(TH.file) && !failed('dbt/ix1.gz')
  const fx = useTrivia(b, c), things = useThings(b, c, vv), par = useParallels(b, c)
  const n = { notes: notes.length, people: pick('p').length, places: pick('l').length, events: pick('e').length, topics: (tops?.length ?? 0) + (TH.T?.n ?? 0), things: things?.length ?? 0, par: par?.length ?? 0 }
  const T = (k: string, t: string, x: number, wait: boolean): [string, string][] => wait || x ? [[k, x ? `${t} ${x.toLocaleString('en-US')}` : t]] : [], w = !tags, triv: [string, string][] = empty(fx) ? [] : [['trivia', 'Trivia']]
  const shared = [['notes', n.notes ? `Notes ${n.notes}` : 'Notes'], ...T('people', 'People', n.people, w), ...T('places', 'Map', n.places, w), ...T('things', 'Things', n.things, !things), ...T('events', 'Events', n.events, w), ...T('topics', 'Topics', n.topics, !tops)]
  const all = one ? [['words', 'Words'], ...(links.length || !X ? [['refs', 'Cross-refs']] : []), ...triv, ['comm', 'Commentary'], ['compare', 'Compare'], ...shared, ['media', 'Media'], ['lib', 'Library']] : [['outline', 'Outline'], ...triv, ...T('parallels', 'Parallels', n.par, !par), ...shared, ...(hand ? [['background', 'Background']] : []), ['media', 'Media']]
  const want = one ? vt : ct, pk = study[one ? 'v' : 'c'], some = pk.flatMap(k => all.filter(x => x[0] === k)), base = some.length ? some : all, list = base.some(x => x[0] === want) ? base : all.some(x => x[0] === want) && !pk.includes(want) ? [...base, ...all.filter(x => x[0] === want)] : base // a tab that is switched off still opens when something leads to it
  const now = list.some(x => x[0] === want) ? want : list[0][0] // a tab that is empty here gives way to the first
  const here = useMemo(() => V && E ? namesIn(E, named(V, b, c).keys()) : undefined, [V, E, b, c])
  const step = (d: number) => { setWay(null); setV(v + d) }, tab = (k: string) => { setWay(null); if (one) setVt(k); else setCt(k) }
  const turn = (k: 'v' | 'c') => { setWay(null); const from = k === 'c' ? vt : ct; if (BOTH.includes(from) && study[k].includes(from)) { if (k === 'c') setCt(from); else setVt(from) } setScope(k) }
  const jump = (to: number) => { setWay({ l: one ? `${eng}:${v}` : `All trivia in ${eng}`, v, one, t: want }); setV(to); setVt('trivia'); setScope('v') }
  const back = () => { const x = way!; setWay(null); setV(x.v); if (x.one) setVt(x.t); else { setCt(x.t); setScope('c') } }
  // Edit Study is a page of the menu. It closes this drawer, and Back shows it again (lib/nav.ts)
  const edit = () => menu('study' + (one ? '' : '/c'))
  const kn = now === 'people' ? 'p' : 'l'
  return (
    <>
      <Head title={ref} name="Study" way={way ? { l: way.l, go: back } : undefined} titleAfter={<button type="button" aria-label={`Bible version: ${ver} — ${VERSIONS.find(x => x[0] === ver)?.[1] ?? ver}. Change`} onClick={() => setPicking(true)} className="flex min-h-[44px] flex-none items-center gap-[4px] rounded-full border border-line bg-surface px-[9px] text-[.8125rem] font-bold whitespace-nowrap text-ink active:opacity-70">{ver}<span aria-hidden="true" className="text-[15px] leading-none">⌄</span></button>}>
        <button type="button" className="icb" aria-label="Choose what to show" onClick={edit}><Icon n="options" /></button>
        {one && <><button type="button" className="icb disabled:opacity-35" aria-label="Previous verse" disabled={v <= 1} onClick={() => step(-1)}><Icon n="back" /></button><button type="button" className="icb disabled:opacity-35" aria-label="Next verse" disabled={!original || v >= original.length} onClick={() => step(1)}><Icon n="next" /></button></>}
      </Head>
      {one && <><Words1 key={`${v}-${ver}`} lang={LANG[ver] ?? 'en'} t={A ? vtext.text || vtext.msg : isBad(file) ? 'This Bible could not be loaded. Check your connection.' : book ? 'This chapter is not available in this Bible.' : 'Loading…'} retry={isBad(file) ? () => again(file) : undefined} />{differs && <p className="mx-[20px] mb-[8px] text-[.78125rem] leading-[1.4] text-muted">Verse numbering differs in this chapter. Check the verse in context.</p>}</>}
      <div className="flex-none px-4 pb-[10px]"><Seg2 sm name="Study scope" list={[['v', 'This verse'], ['c', 'Whole chapter']]} now={scope} on={turn} /></div>
      {one && <Tools b={b} c={c} v={v} ver={ver} text={vtext.text} name={ref} />}
      <Tabs name="Study sections" list={list as [string, string][]} now={now} on={tab} />
      <Body k={now + scope + v}>
        {now === 'compare' && <div className="px-[20px] pt-[4px] pb-[16px]">{[ver, ...VERSIONS.map(x => x[0]).filter(k => k !== ver)].map(k => <CompareVerse key={k} ver={k} b={b} c={c} v={v} count={original?.length} />)}</div>}
        {now === 'words' && <Words b={b} c={c} v={dv} />}
        {now === 'refs' && <Refs l={links} f={xrefFile(b)} ready={!!X || links.length > 0} b={b} k={`${c}:${dv}`} mark={small_ && A ? marks(X, c, A.length)[dv] : ''} />}
        {now === 'trivia' && <Trivia b={b} c={c} v={vv} m={fx} jump={jump} />}
        {now === 'comm' && <ChapterNames value={here}><Commentary b={b} c={c} v={dv} E={E} /></ChapterNames>}
        {now === 'outline' && <>{arkHere(b, c, 0) && <ArkRow b={b} c={c} v={0} />}<Outline b={b} c={c} ver={ver} /></>}
        {now === 'parallels' && <Parallels l={par} b={b} c={c} />}
        {now === 'notes' && <NotesTab l={notes} b={b} c={c} v={vv} />}
        {now === 'things' && <Things l={things} b={b} c={c} v={vv} />}
        {now === 'media' && <Media l={mediaIn(notes)} b={b} c={c} v={vv} A={A} />}
        {now === 'background' && <Background />}
        {now === 'lib' && <InBooks b={b} c={c} v={dv} />}
        {now === 'topics' && (tops && I && !late ? <Topics key={vv} ids={tops} I={I} b={b} c={c} v={vv} E={E} H={TH.T} Ix={TH.I} TV={TV!} /> : <Wait f={isBadF(`topics/v/${b}.json`)} what="The topics" />)}
        {(now === 'people' || now === 'places' || now === 'events') && (bad ? <Fail what="People and places" go={retryEnts} /> : tags && E && V ? now === 'events' ? <Events ids={pick('e')} E={E} V={V} one={one} /> : <>{kn === 'l' && <Suspense><ChapterMap b={b} c={c} v={vv} ids={pick('l').sort((x, y) => tags.get(x)![0] - tags.get(y)![0])} E={E} /></Suspense>}<Named ids={pick(kn)} tags={tags} E={E} one={one} place={kn === 'l'} /></> : <Msg>Loading…</Msg>)}
      </Body>
      {picking && <VersionSheet selected={ver} onPick={setVer} onClose={() => setPicking(false)} />}
    </>
  )
}
// The text is looked up by its numbered verse in each Bible. Never replace an omitted or joined verse with another version's wording.
function studyVerse(ver: string, A: string[] | undefined, v: number) {
  if (!A) return { text: '', msg: 'Loading…' }
  if (v > A.length) return { text: '', msg: 'This verse is not numbered in this Bible.' }
  return { text: A[v - 1] ?? '', msg: A[v - 1] ? '' : gap(ver, A, v - 1) }
}
function CompareVerse({ ver, b, c, v, count }: { ver: string; b: number; c: number; v: number; count?: number }) {
  const file = textFile(ver, b), T = useData<Text>(file), A = T?.[c], { text, msg } = studyVerse(ver, A, v), bad = isBad(file)
  return <section className="py-[10px]" data-compare-version={ver}>
    <div className="flex flex-wrap items-baseline gap-[8px] text-[.8125rem]"><b className="text-primary">{ver}</b><span className="text-muted">{VERSIONS.find(x => x[0] === ver)?.[1]}</span></div>
    {text ? <p lang={LANG[ver] ?? 'en'} className="mt-[5px] font-serif text-[.9375rem] leading-[1.6]">{text}</p> : <p role="status" className="mt-[5px] text-[.9375rem] leading-[1.6] text-muted">{bad ? 'This Bible could not be loaded. Check your connection.' : T && !A ? 'This chapter is not available in this Bible.' : msg}</p>}
    {A && count && count !== A.length ? <p className="mt-[5px] text-[.75rem] text-muted">Verse numbering differs in this chapter. Check in context.</p> : null}
    {bad && <button type="button" className="btn mt-[5px] border border-line bg-surface" onClick={() => again(file)}>Try again</button>}
  </section>
}
// the verse itself: five lines at most, and the rest behind a tap
function Words1({ t, lang, retry }: { t: string; lang: string; retry?: () => void }) {
  const [on, setOn] = useState(false), [cut, setCut] = useState(false), ref = useRef<HTMLParagraphElement>(null)
  useEffect(() => { const e = ref.current!; const f = () => { if (!on) setCut(e.scrollHeight > e.clientHeight + 2) }; f(); const o = new ResizeObserver(f); o.observe(e); return () => o.disconnect() }, [t, on])
  return <div className="flex-none px-5 pb-[10px]"><p ref={ref} lang={lang} tabIndex={on ? 0 : undefined} className={`font-serif text-[1.09375rem] leading-[1.6] ${on ? 'max-h-52 overflow-y-auto' : 'line-clamp-5'}`}>{t}</p>{(cut || on) && <button type="button" className="relative inline-flex min-h-[32px] items-center text-[.8125rem] font-semibold text-link underline underline-offset-3 after:absolute after:-inset-x-[8px] after:-inset-y-[14px] after:content-['']" aria-expanded={on} onClick={() => setOn(!on)}>{on ? 'Show less' : 'Read more'}</button>}{retry && <button type="button" className="btn mt-2 bg-chip" onClick={retry}>Try again</button>}</div>
}
const isBadF = (f: string) => isBad(f) ? f : isBad('topics/index.json') ? 'topics/index.json' : null

function Words({ b, c, v }: { b: number; c: number; v: number }) {
  const f = `ilx/${b}.json`, W = useFile<Record<string, string[][]>>(f), L = W?.[`${c}:${v}`]
  if (!W) return <Wait f={f} what="The Greek and Hebrew words" />
  if (!L?.length) return <Msg>No original-language words for this verse.</Msg>
  const he = b < 39
  return <>
    <p className="mt-[6px] mb-[2px] text-[.8125rem] text-muted">Tap a word for its meaning and all its verses.</p>
    {L.map((w, i) => { const id = w[3] || '', s = num(id), text = <><span className="min-w-[110px]"><span lang={he ? 'he' : 'el'} dir={he ? 'rtl' : 'ltr'} className="block text-left font-serif text-[1.1875rem] text-word">{w[0].replace(/[\u00B7\u0387;:,.\u05C3\u05BE]+$/, '')}</span><span className="block text-[.8125rem] text-muted italic">{letters(w[1])}</span></span><span className="min-w-0 flex-1 text-[.9375rem]">{(w[2] || '').replace(/<([^>]*)>/g, '($1)')}</span></>
      return /^[GH]\d/.test(id)
        ? <button key={i} type="button" onClick={() => peek({ kind: 'word', id, at: [b, c, v, i] })} className="-mx-2 flex min-h-[52px] w-[calc(100%+16px)] items-center gap-3 rounded-2xl px-2 py-[8px]">{text}<span className="-mr-[6px] text-[max(11px,.78125rem)] font-medium text-muted">{s}</span><Arrow /></button>
        : <div key={i} className="flex min-h-[52px] items-center gap-3 py-[8px]">{text}</div> })}
    <Credit>Words: STEPBible.org interlinear, CC BY 4.0. Meanings: STEPBible.org Greek and Hebrew lexicons, CC BY 4.0.</Credit>
  </>
}

const stop = (r: number[]): Stop => ({ b: r[0], c: r[1], v: r[2], ...(r.length > 4 ? { z: r[4], ...(r[3] !== r[1] ? { c2: r[3] } : {}) } : r[3] > r[2] ? { z: r[3] } : {}) })
function Refs({ l, f, ready, b: me, k, mark }: { l: number[][]; f: string; ready: boolean; b: number; k: string; mark?: string }) {
  const [sel, setB] = useKept<number>('rb', -1), { ver } = useStore('prefs'), n = useMemo(() => { const n = new Map<number, number>(); for (const x of l) n.set(x[0], (n.get(x[0]) ?? 0) + 1); return n }, [l])
  if (!ready) return <Wait f={f} what="Cross-references" />
  const arcs = l.length > 3 && [...n.keys()].some(x => x !== me), b = arcs && n.has(sel) ? sel : -1, some = b < 0 ? l : l.filter(x => x[0] === b), stops = some.map(stop), old = l.filter(x => x[0] < 39).length, nt = l.length - old, name = (x: number) => bookName(x, ver)
  return <>
    {mark && <p className="mb-[4px] text-[max(11px,.75rem)] leading-[1.4] text-muted"><b className="font-semibold text-ref underline decoration-dotted underline-offset-2">{mark}</b> · Cross-references for {BOOKS[me][0]} {k}</p>}
    {arcs && <>
      <Arcs n={n} me={me} sel={b} ver={ver} k={k} pick={x => setB(x === b || x < 0 ? -1 : x)} />
      <p aria-live="polite" className="mt-[4px] text-[.90625rem] leading-[1.45]">{b >= 0 ? `${n.get(b)} ${n.get(b) === 1 ? 'link' : 'links'}${b === me ? ' inside ' : ' in '}${name(b)}.` : `${l.length} linked verses${nt && old ? ': ' : '. '}${!nt ? 'All in the Old Testament.' : !old ? 'All in the New Testament.' : `${old} Old Testament, ${nt} New.`}`}</p>
      <div className="-mx-5 pt-[8px]"><Rail plain name="Show one book" now={b}><Chip on={b < 0} go={() => setB(-1)}>All {l.length}</Chip>{[...n].sort((x, y) => y[1] - x[1] || x[0] - y[0]).map(([x, m]) => <Chip key={x} on={b === x} go={() => setB(b === x ? -1 : x)}>{name(x)} {m}</Chip>)}</Rail></div>
    </>}
    {some.map((x, i) => <VerseLine key={x.join() + i} r={x} tight go={() => peek({ kind: 'verse', ...stops[i], walk: { l: stops, i, kind: 'cross-ref' } })} />)}
    <Small className="mt-[10px]">Cross-references: OpenBible.info, CC BY, ranked by reader votes.</Small>
  </>
}

function Commentary({ b, c, v, E }: { b: number; c: number; v: number; E: Ents | null }) {
  const every = commsFor(b, c), { cm } = useStudyList(), mine = cm.flatMap(k => every.filter(x => x.id === k)), all = mine.length ? mine : every, [id, setId] = useState(() => small('comm') ?? cm[0] ?? 'otn')
  const C = all.find(x => x.id === id) ?? all.find(x => x.id === (id === 'otn' ? 'mh' : 'otn')) ?? all[0], f = commFile(C.id, b), R = useFile<unknown>(f)
  const L = useMemo(() => onVerse(C.id, entries(C.id, R, c), v), [C, R, c, v]), pick = (k: string) => { setId(k); small('comm', k) }
  return <>
    {!mine.length && cm.length > 0 && <p role="status" className="mb-[8px] text-[.875rem] leading-[1.45] text-muted">None of the commentaries you chose covers {BOOKS[b][0]}. These do.</p>}
    <div className="-mx-5"><Rail plain name="Commentary" now={C.id}>{all.map(x => <Chip key={x.id} on={x.id === C.id} go={() => pick(x.id)}>{x.short}</Chip>)}</Rail></div>
    {!R ? <Wait f={f} what={C.name} /> : !L.length ? <Msg>{C.name} has no note on this verse.</Msg>
      : C.id === 'otn' ? <Plain l={L} b={b} c={c} v={v} />
        : L.map((x, i) => <Entry key={`${C.id}${c}:${v}${i}`} x={x} head={`${BOOKS[b][0]} ${c}:${x.a}${x.z > x.a ? `–${x.z}` : ''}`} E={E} rich={C.id !== 'mh' && C.id !== 'sco'} />)}
    <button type="button" className="btn mt-1 w-full border border-control bg-surface" onClick={() => push(`library/cm/${C.id}/${b}/${c}${v ? '/' + v : ''}`)}>Open {C.name}</button>
    {C.id !== 'otn' && <Credit>{C.full}, by {C.by}. Public domain.</Credit>}
  </>
}
function Entry({ x, head, E, rich }: { x: { html: string; part: string }; head: string; E: Ents | null; rich: boolean }) {
  const html = useMemo(() => clean(rich ? x.html.replace(/^(?:<h4>(?:(?!<\/h4>).)*<\/h4>)*(?:<div class="utbl">(?:(?!<div class="utbl">).)*?<\/table><\/div>.*?<\/div><\/div>)?/, '') || x.html : x.html), [x, rich]), long = html.length > 620, [on, setOn] = useKept('e' + head + x.part, false)
  return (
    <article className="card mb-3 p-4">
      <h3 className="mb-1.5 text-[.875rem] font-semibold">{head}{x.part && <span className="font-normal text-muted"> · {x.part}</span>}</h3>
      <div className={long && !on ? 'max-h-60 overflow-hidden [mask-image:linear-gradient(#000_75%,transparent)]' : ''} inert={long && !on}><Html html={html} E={E} /></div>
      {long && <button type="button" className="btn mt-2 bg-chip" aria-expanded={on} onClick={() => setOn(!on)}>{on ? 'Show less' : 'Read more'}</button>}
    </article>
  )
}
// Plain notes: one card, a row for each phrase of the verse. A row that has more slides to a page of its own
const words = (h: string) => clean(h).replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&nbsp;/g, ' ')
function Plain({ l, b, c, v }: { l: { a: number; z: number; html: string; part: string }[]; b: number; c: number; v: number }) {
  const at = `${BOOKS[b][0]} ${c}:${v}`, span = (x: { a: number; z: number }) => `${BOOKS[b][0]} ${c}:${x.a}${x.z > x.a ? `–${x.z}` : ''}`
  const rows = l.filter(x => !x.part).flatMap(x => x.html.split(/(?=<h4>)/)).map(h => { const m = /^<h4>(.*?)<\/h4>(?:<p class="pnw">(.*?)<\/p>)?/.exec(h), t = words(m?.[1] ?? ''), w = words(m?.[2] ?? ''), any = t === 'About this verse'; return { any, t, w: w || (any ? `More on ${at}` : ''), go: h.length > (m?.[0].length ?? 0) ? { r: at, t: any ? '' : t, h: h.replace(/^<h4>.*?<\/h4>/, '') } : null } }).sort((a, z) => +a.any - +z.any), about = l.filter(x => x.part)
  const Row = ({ t, w, go }: { t: string; w: string; go: { r: string; t: string; h: string } | null }) => { const x = <><span className="min-w-0 flex-1"><b className="block font-serif text-[1rem] leading-[1.45] font-medium">{t}</b>{w && <span className="mt-[3px] block text-[.875rem] leading-[1.45] text-muted">{w}</span>}</span>{go && <Arrow size={16} />}</>, k = 'flex min-h-[44px] w-full items-center gap-[10px] py-[13px]'; return go ? <button type="button" className={k} onClick={() => peek(tellNext({ kind: 'more', id: 'pn' }, { pn: go }))}>{x}</button> : <div className={k}>{x}</div> }
  return <div className="flex flex-col gap-[10px]">
    {rows.length > 0 && <section className="card px-[16px] py-[4px]">{rows.map((r, i) => <Row key={i} {...r} />)}</section>}
    {about.length > 0 && <section className="card px-[16px] py-[4px]"><h3 className="mt-[12px] text-[.875rem] font-semibold">About this passage</h3>{about.map((x, i) => <Row key={i} t={x.part} w={span(x)} go={{ r: span(x), t: x.part, h: x.html }} />)}</section>}
    <Small className="mx-[4px]">Adapted from the Open Translator’s Notes, © 2024 SIL International, CC BY-SA 4.0. Advice for translators is left out.</Small>
  </div>
}

function Outline({ b, c, ver }: { b: number; c: number; ver: string }) {
  const hf = headFile(ver), O = useData<Heads>(hf), B = useData<Heads>('heads.json'), go = useGo(), A = useData<Text>(textFile(ver, b))?.[c]; useFile('scene/scenes5.json')
  // John 3 has an outline of its own in the live app, written by hand (OUTLINE)
  const main = (H: Heads | undefined) => (H?.[BOOKS[b][0]]?.[c] ?? []).filter(h => !h[2]), own = main(O), L0 = own.length || (hf && !O && !isBad(hf)) ? own : main(B), mine = own.length > 0
  const hand = b === 42 && c === 3, L = hand ? [[1, 'Jesus and Nicodemus'], [16, 'God so loved the world'], [22, 'John the Baptist points to Jesus']] as typeof L0 : L0
  if (!L.length) return B || isBad('heads.json') ? B ? <Msg>This chapter has no section headings.</Msg> : <Wait f="heads.json" what="The section headings" /> : <Msg>Loading…</Msg>
  const eng = ['BSB', 'KJV', 'WEB'].includes(ver)
  return <>
    <p className="mt-[8px] mb-[4px] text-[.8125rem] text-muted">{mine && ver === 'ADB' ? 'Section headings from Ang Salita ng Diyos. Tap one to jump to it.' : ver === 'BSB' || (mine && !eng) ? 'Tap a section to jump to it.' : `Section headings from the BSB. ${eng ? '' : 'This Bible has none of its own here. '}Tap one to jump to it.`}</p>
    {L.map((h, i) => { const z = L[i + 1] ? L[i + 1][0] - 1 : A?.length ?? 0, p = sectionPic(b, c, h[0]); return <button key={i} type="button" onClick={() => go(b, c, h[0])} className="-mx-2 flex min-h-[52px] w-[calc(100%+16px)] items-center gap-[14px] rounded-2xl px-2 py-[10px]"><span className="min-w-[64px] flex-none text-[.875rem] font-semibold text-primary">{`${c}:${h[0]}${z > h[0] ? `–${z}` : ''}`}</span><span lang={mine && !hand ? LANG[ver] ?? 'en' : 'en'} className="min-w-0 flex-1 font-serif text-[1.0625rem]">{h[1]}</span>{p && <span className="h-13 w-13 flex-none overflow-hidden rounded-xl bg-chip"><Img src={p} alt="" className="h-full w-full object-cover" /></span>}<Arrow /></button> })}
  </>
}

function NotesTab({ l, b, c, v }: { l: { n: Note; at: number; why: string }[]; b: number; c: number; v: number }) {
  const note = useNote(), t = `${BOOKS[b][0]} ${c}${v ? `:${v}` : ''}`
  return <>
    <button type="button" className="btn mb-2 w-full border border-control bg-surface" onClick={() => note(b, c, v || undefined)}><Icon n="plus" size={18} />New note on {t}</button>
    {!l.length && <Msg>No notes here yet.</Msg>}
    {l.map(x => <Line key={x.n.id} t={x.n.title || 'Untitled note'} s={<>{[x.n.ref, x.why].filter(Boolean).join(' · ')}<br />{x.n.body.slice(0, 140)}</>} icon={<Icon n="note" />} go={() => push('note-' + x.n.id)} />)}
  </>
}

const list = (L: number[]) => `v. ${L.length > 4 ? `${L[0]}–${L[L.length - 1]}` : L.join(', ')}`
function Named({ ids, tags, E, one, place }: { ids: string[]; tags: Map<string, number[]>; E: Ents; one: boolean; place: boolean }) {
  const L = ids.map(t => ({ f: E.get('f' + t), v: tags.get(t)! })).filter((x): x is { f: Ent; v: number[] } => !!x.f).sort((a, b) => a.v[0] - b.v[0]), [n, setN] = useKept('all' + place, 40)
  if (!L.length) return <Msg>{place ? 'No places are named here.' : 'No one is named here.'}</Msg>
  return <>
    {place && !one && <h3 className="mt-[10px] mb-[4px] font-serif text-[1.125rem] font-semibold">{L.length} {L.length === 1 ? 'place' : 'places'}, in reading order</h3>}
    {L.slice(0, n).map(x => <EntLine key={x.f.id} f={x.f} r={one ? undefined : list(x.v)} />)}
    {L.length > n && <More n={`Show all ${L.length}`} go={() => setN(9999)} />}
    <Credit>{place ? 'Places' : 'People'}: Theographic Bible Metadata, CC BY-SA. Descriptions: UBS dictionaries © United Bible Societies, and ACAI, CC BY-SA 4.0. Some are made with AI and marked on the page.</Credit>
  </>
}

// an event's own scene, or the face of the king or prophet it is about (evThumb)
export function eventPic(E: Ents, n: number, name: string): string {
  const a = eventArt(n)?.face; if (a) return a
  const m = /^(?:Reign|Prophecies|Judgeship) of (\S+)|^Deliverance by (\S+)/.exec(name), q = m && (m[1] || m[2]); if (!q) return ''
  const i = (E.prof.ev[n]?.pp ?? []).find(i => E.get('fp' + i)?.name.split(' ')[0] === q && personArt(i)); return i == null ? '' : personArt(i)!.face
}
function Events({ ids, E, V, one }: { ids: string[]; E: Ents; V: Vix; one: boolean }) {
  useArt()
  const at = (t: string) => +t.slice(1), l = [...ids].sort((a, b) => (V.ev[at(a)]?.[0] || 0) - (V.ev[at(b)]?.[0] || 0)), rows: [number, string][] = l.map(t => [at(t), ''])
  if (!one && l.length) { // what came just before and just after, in time
    const o = V.ev.map((e, i) => [e[0], i]).sort((a, b) => a[0] - b[0]).map(x => x[1]), a = o.indexOf(at(l[0])), z = o.indexOf(at(l[l.length - 1]))
    if (a > 0) rows.unshift([o[a - 1], 'Before']); if (z < o.length - 1) rows.push([o[z + 1], 'After'])
  }
  const L = rows.flatMap(([n, pre]) => { const f = E.get('fe' + n); if (!f) return []; const a = refOf(f.verses[0] ?? '0.1.1'), z = refOf(f.verses[f.verses.length - 1] ?? '0.1.1'), s: Stop = { b: a.b, c: a.c, v: a.v, name: f.name, ...(z.b === a.b && (z.c !== a.c || z.v !== a.v) ? { z: z.v, ...(z.c !== a.c ? { c2: z.c } : {}) } : {}) }; return [{ n, pre, f, s, t: a.t + (s.z ? s.c2 ? `–${s.c2}:${s.z}` : `–${s.z}` : '') }] }), stops = L.map(x => x.s)
  return <>
    <div className="relative py-[8px] before:absolute before:top-[16px] before:bottom-[16px] before:left-[10px] before:w-[4px] before:bg-[radial-gradient(circle,var(--muted)_1.3px,transparent_1.8px)] before:bg-[length:4px_9px] before:bg-repeat-y before:opacity-55 before:content-['']">{L.map((x, i) => { const y = year(V.ev[x.n]?.[1]), pic = eventPic(E, x.n, x.f.name), here = !x.pre; return <button key={i} type="button" onClick={() => peek({ kind: 'verse', ...x.s, walk: { l: stops, i, kind: 'event' } })} className="relative flex min-h-[56px] w-full gap-[14px] py-[8px]">
      <span aria-hidden="true" className="flex w-[24px] flex-none justify-center pt-[4px]"><i className={`h-[12px] w-[12px] rounded-full border-2 ${here ? 'border-primary bg-primary shadow-[0_0_0_4px_var(--tint)]' : 'border-muted bg-surface'}`} /></span>
      <span className="min-w-0 flex-1"><span className="block text-[max(11px,.75rem)] leading-[1.35] text-muted">{[x.pre, y ? `about ${y}` : 'date unknown'].filter(Boolean).join(' · ')}</span><span className={`block text-[1rem] leading-[1.25] ${here ? 'font-semibold' : 'font-medium text-muted'}`}>{x.f.name}</span><span className="block text-[.8125rem] leading-[1.3] text-ref">{x.t}</span></span>
      {pic && <span className="h-[52px] w-[52px] flex-none overflow-hidden rounded-[12px] bg-chip"><Img src={pic} alt="" className="h-full w-full object-cover object-[center_20%]" /></span>}<span className="self-center"><Arrow /></span></button> })}</div>
    <Small className="mt-[10px]">Events and dates: Theographic Bible Metadata, CC BY-SA. Dates are estimates. Years follow the chronology Theographic uses, Floyd Nolen Jones’s, which builds on Ussher’s. Many scholars date these events differently.</Small>
  </>
}

// the Dictionary of Bible Themes under its nine big themes, then the rest of Nave's
function Topics({ ids, I, b, c, v, E, H, Ix: X, TV }: { ids: number[]; I: Index; b: number; c: number; v: number; E: Ents | null; H: Here | null; Ix?: Ix; TV: Record<string, number[]> }) {
  const [n, setN] = useKept('tn', 30), [open, setOpen] = useKept<Record<number, boolean>>('tho', {})
  if (!ids.length && !H?.n) return <Msg>No topics are listed here.</Msg>
  return <>
    {X && H?.G.map(g => { const all = open[g.i] || g.l.length <= 4; return <section key={g.i} className="mb-[18px]"><h3 className="mt-[6px] mb-[4px] font-serif text-[1.0625rem] leading-[1.3] font-semibold">{g.h}</h3>{(all ? g.l : g.l.slice(0, 3)).map(h => { const s = says(X, h, v); return <Tq key={h.i + '.' + h.x[1]} {...s} go={() => peek(tellNext({ kind: 'theme', id: String(h.i), s: h.x[1], r: h.x[2] }, { here: [b, c, v] }))} /> })}{!all && <button type="button" className="min-h-[44px] text-[.875rem] font-semibold text-primary" onClick={() => setOpen({ ...open, [g.i]: true })}>Show all {g.l.length}</button>}</section> })}
    {!!H?.n && ids.length > 0 && <h3 className="mt-[20px] mb-[4px] font-serif text-[1.0625rem] leading-[1.3] font-semibold">More topics</h3>}
    {ids.slice(0, n).map(t => <Topic key={t} t={t} I={I} b={b} c={c} v={v} E={E} TV={TV} />)}
    {ids.length > n && <More n={`Show more (${ids.length - n} left)`} go={() => setN(n + 60)} />}
    <Small>From the Dictionary of Bible Themes, edited by Martin H. Manser (CC BY-SA 4.0), adapted. More topics from Nave’s Topical Bible (public domain).</Small>
  </>
}
const Tq = ({ t, s, go }: { t: string; s: string; go: () => void }) => <button type="button" onClick={go} className="flex min-h-[52px] w-full items-center gap-[12px] py-[8px]"><span className="min-w-0 flex-1"><b className="block text-[.96875rem] leading-[1.35] font-medium">{t}</b><small className="mt-[2px] block text-[.84375rem] leading-[1.35] text-muted">{s}</small></span><Arrow size={16} /></button>
const DOT: Record<'p' | 'l' | 't', [ReactNode, string]> = { p: [<Person key="p" />, 'bg-tint text-primary'], l: [<Pin key="l" />, 'bg-place text-ref'], t: [<svg key="t" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true"><path d="M5 7h14M5 12h14M5 17h10" /></svg>, 'bg-[color-mix(in_srgb,var(--word)_12%,transparent)] text-[var(--word)]'] }
function Topic({ t, I, b, c, v, E, TV }: { t: number; I: Index; b: number; c: number; v: number; E: Ents | null; TV: Record<string, number[]> }) {
  const F = useFile<Record<string, Sub[]>>(v ? topicFile(I, t) : null), N = useFile<Names>(v ? 'topics/name.json' : null), s = v ? why(E, I, N, F?.[t], t, b, c, v) : '', [ic, col] = DOT[kindOf(E, I, t)]
  const n = v ? 0 : Object.keys(TV).filter(k => k.startsWith(c + ':') && TV[k].includes(t)).length, total = I[t][2]
  return <button type="button" onClick={() => peek(tellNext({ kind: 'topic', id: String(t) }, { here: [b, c, v] }))} className="flex min-h-[56px] w-full items-center gap-[12px] py-[8px]"><span aria-hidden="true" className={`flex h-[40px] w-[40px] flex-none items-center justify-center rounded-full ${col}`}>{ic}</span><span className="min-w-0 flex-1"><b className="block text-[.9375rem] font-semibold">{I[t][0]}</b><span className="mt-[2px] block text-[.8125rem] text-muted">{s || (v ? `${total.toLocaleString('en-US')} ${total === 1 ? 'reference' : 'references'} in this topic` : n ? `${n} ${n === 1 ? 'verse' : 'verses'} in this chapter` : 'The whole chapter')}</span></span><Arrow /></button>
}

// ---------- where your own books cite this verse
function InBooks({ b, c, v }: { b: number; c: number; v: number }) {
  const l = useCites(b, c, v)
  if (!l.length) return <Msg>No book in your library cites {BOOKS[b][0]} {c}:{v}.</Msg>
  return <><p className="mt-[6px] mb-[2px] text-[.8125rem] text-muted">Passages in your books that cite this verse, or its whole chapter.</p>{l.map((x: Cite, i) => <button key={i} type="button" onClick={() => peek(tellNext({ kind: 'more', id: 'cite' }, { cite: x }))} className="flex min-h-[52px] w-full flex-col gap-[4px] py-[12px]"><span className="flex w-full items-center gap-[8px] text-[.875rem] font-semibold text-primary"><span className="min-w-0 flex-1">{x.src}</span><Arrow /></span><span className="text-[max(11px,.78125rem)] text-muted">{x.sec} · cites {x.ref}</span><span className="line-clamp-2 font-serif text-[.9375rem] leading-[1.5]">{x.snip}</span></button>)}</>
}
