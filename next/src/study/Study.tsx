import { lazy, Suspense, useDeferredValue, useMemo, useState } from 'react'
import { BOOKS, LANG, bookName, gap, headFile, quote, refKey, textFile, xrefFile, type Heads, type Text, type Xref } from '../lib/bible'
import { isBad, retry as again, useData } from '../lib/data'
import { peek, push, type At } from '../lib/nav'
import { shown, useStudyList } from '../lib/stx'
import { small, useStore } from '../lib/store'
import { called, dots, favs, paint, setMarks } from '../read/marks'
import { Pic } from '../read/VerseBar'
import { useNotes, type Note } from '../notes/db'
import { clean } from '../notes/plain'
import { Icon } from '../ui/Icon'
import { copy, toast } from '../ui/toast'
import { commFile, commsFor, entries, eventArt, named, onVerse, personArt, rangeOf, retryEnts, sectionPic, useEnts, useFile, useVix, year, type Ent, type Ents, type Vix } from './data'
import { Body, Chip, Clock, Credit, EntLine, Fail, Head, Html, Img, Line, More, Msg, ChapterNames, Seg2, Tabs, VerseLine, Wait, tellNext, useArt, useGo, useKept, useNote } from './parts'
import { namesIn } from './text'
import { about, short, topicFile, topicsOf, why, type Index, type Names, type Sub } from './topics'
import { letters, num } from './words'

const ChapterMap = lazy(() => import('../maps/Chapter'))
type VT = 'words' | 'refs' | 'comm' | 'notes' | 'people' | 'places' | 'events' | 'topics'
type CT = 'outline' | 'notes' | 'people' | 'places' | 'events' | 'topics'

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

export default function Study({ at }: { at: Extract<At, { kind: 'study' }> }) {
  const { b, c } = at, [v, setV] = useKept('v', at.v ?? 1), [scope, setScope] = useKept<'v' | 'c'>('scope', at.v ? 'v' : 'c'), one = scope === 'v'
  const [vt, setVt] = useKept<VT>('vt', (at.tab ?? shown('v')[0] ?? 'words') as VT), [ct, setCt] = useKept<CT>('ct', (shown('c')[0] ?? 'outline') as CT), { ver, theme } = useStore('prefs'), hl = useStore('hl'), M = useStore('marks'), note = useNote(), study = useStudyList()
  const A = useData<Text>(textFile(ver, b))?.[c], ref = `${bookName(b, ver)} ${c}${one ? `:${v}` : ''}`, key = refKey(b, c, v), [long, setLong] = useState(false)
  const V = useVix(), { E, bad } = useEnts(), X = useData<Xref>(xrefFile(b)), { rows } = useNotes(), TV = useFile<Record<string, number[]>>(`topics/v/${b}.json`), I = useFile<Index>('topics/index.json')
  const dv = useDeferredValue(v), vv = one ? dv : 0
  const tags = useMemo(() => V && E ? named(V, b, c, vv) : null, [V, E, b, c, vv]), pick = (k: string) => tags ? [...tags.keys()].filter(t => t[0] === k) : []
  const links = X?.[`${c}:${dv}`] ?? [], notes = useMemo(() => rows ? notesFor(rows.filter(r => !r.gone).map(r => r.n), BOOKS[b][0], c, vv) : [], [rows, b, c, vv]), tops = useMemo(() => TV && I ? topicsOf(TV, I, c, vv) : null, [TV, I, c, vv])
  const n = { notes: notes.length, people: pick('p').length, places: pick('l').length, events: pick('e').length, topics: tops?.length ?? 0 }
  const T = (k: string, t: string, x: number, wait: boolean): [string, string][] => wait || x ? [[k, x ? `${t} ${x}` : t]] : [], w = !tags
  const shared = [...T('people', 'People', n.people, w), ...T('places', 'Places', n.places, w), ...T('events', 'Events', n.events, w), ...T('topics', 'Topics', n.topics, !tops)]
  const all = one ? [['words', 'Words'], ...(links.length || !X ? [['refs', 'Cross-refs']] : []), ['comm', 'Commentary'], ['notes', n.notes ? `Notes ${n.notes}` : 'Notes'], ...shared] : [['outline', 'Outline'], ['notes', n.notes ? `Notes ${n.notes}` : 'Notes'], ...shared]
  const pk = study[one ? 'v' : 'c'], some = pk.length ? pk.flatMap(k => all.filter(x => x[0] === k)) : all, list = some.length ? some : all
  const want: string = one ? vt : ct, now = list.some(x => x[0] === want) ? want : list[0][0] // a tab that is empty here gives way to the first
  const here = useMemo(() => V && E ? namesIn(E, named(V, b, c).keys()) : undefined, [V, E, b, c])
  const step = (d: number) => { setLong(false); setV(v + d) }
  const bookmark = () => { const bm = { ...M.bm }, had = !!bm[key]; if (had) delete bm[key]; else bm[key] = true; setMarks({ bm }); toast(had ? 'Bookmark removed' : `Bookmarked ${key}`) }
  const kn = now === 'people' ? 'p' : now === 'places' ? 'l' : 'e'
  return (
    <>
      <Head title={ref}>
        {one && <><button type="button" className="icb disabled:opacity-35" aria-label="Previous verse" disabled={v <= 1} onClick={() => step(-1)}><Icon n="back" /></button><button type="button" className="icb disabled:opacity-35" aria-label="Next verse" disabled={!A || v >= A.length} onClick={() => step(1)}><Icon n="next" /></button></>}
      </Head>
      {one && <div className="flex-none px-5 pb-2.5"><p lang={LANG[ver] ?? 'en'} className={`font-serif text-[1.0625rem] leading-[1.6] ${long ? 'max-h-52 overflow-y-auto' : 'line-clamp-4'}`} tabIndex={long ? 0 : undefined}>{A ? A[v - 1] || gap(ver, A, v - 1) : isBad(textFile(ver, b)) ? 'This verse couldn’t be loaded.' : 'Loading…'}</p>{(A?.[v - 1]?.length ?? 0) > 185 && <button type="button" className="min-h-8 text-[.8125rem] font-semibold underline underline-offset-3" aria-expanded={long} onClick={() => setLong(!long)}>{long ? 'Show less' : 'Read more'}</button>}{isBad(textFile(ver, b)) && <button type="button" className="btn mt-2 bg-chip" onClick={() => again(textFile(ver, b))}>Try again</button>}</div>}
      <div className="flex-none px-4 pb-2.5"><Seg2 name="Study" list={[['v', 'This verse'], ['c', 'Whole chapter']]} now={scope} on={k => { if (k === 'c' && shared.some(x => x[0] === vt) || k === 'c' && vt === 'notes') setCt(vt as CT); if (k === 'v' && ct !== 'outline') setVt(ct); setScope(k) }} /></div>
      {one && <div role="toolbar" aria-label="Verse tools" className="flex flex-none flex-wrap items-center px-3 pb-2">
        {favs(M).map(k => { const on = hl[key] === k; return <button key={k} type="button" className="icb" aria-pressed={on} aria-label={`Highlight ${called(M, k)}`} onClick={() => paint([key], k)}><i className="h-[28px] w-[28px] rounded-[14px]" style={{ background: dots(theme === 'dark')[k], boxShadow: on ? '0 0 0 2px var(--surface),0 0 0 4px var(--ink)' : 'inset 0 0 0 1px rgba(0,0,0,.08)' }} /></button> })}
        <button type="button" className="icb text-primary" aria-label="Bookmark" aria-pressed={!!M.bm[key]} onClick={bookmark}><Pic n={M.bm[key] ? 'saved' : 'mark'} /></button>
        <span className="flex-1" /><button type="button" className="icb" aria-label="Copy" onClick={() => copy(`${quote(A?.[v - 1] ?? '')}\n${ref} (${ver})`)}><Icon n="copy" /></button><button type="button" className="btn border border-control bg-surface px-4!" onClick={() => note(b, c, v)}><Icon n="note" size={18} />Note</button>
      </div>}
      <Tabs name="Study sections" list={list as [string, string][]} now={now} on={k => one ? setVt(k as VT) : setCt(k as CT)} />
      <Body k={now + scope + v}>
        {now === 'words' && <Words b={b} c={c} v={dv} />}
        {now === 'refs' && <Refs l={links} f={xrefFile(b)} ready={!!X} />}
        {now === 'comm' && <ChapterNames value={here}><Commentary b={b} c={c} v={dv} E={E} /></ChapterNames>}
        {now === 'outline' && <Outline b={b} c={c} />}
        {now === 'notes' && <NotesTab l={notes} b={b} c={c} v={vv} />}
        {now === 'topics' && (tops && I ? <Topics key={vv} ids={tops} I={I} b={b} c={c} v={vv} E={E} /> : <Wait f={isBadF(`topics/v/${b}.json`)} what="The topics" />)}
        {(now === 'people' || now === 'places' || now === 'events') && (bad ? <Fail what="People and places" go={retryEnts} /> : tags && E && V ? now === 'events' ? <Events ids={pick('e')} E={E} V={V} one={one} /> : <>{kn === 'l' && <Suspense><ChapterMap b={b} c={c} v={vv} ids={pick('l').sort((x, y) => tags.get(x)![0] - tags.get(y)![0])} E={E} /></Suspense>}<Named ids={pick(kn)} tags={tags} E={E} one={one} place={kn === 'l'} /></> : <Msg>Loading…</Msg>)}
      </Body>
    </>
  )
}
const isBadF = (f: string) => isBad(f) ? f : isBad('topics/index.json') ? 'topics/index.json' : null

function Words({ b, c, v }: { b: number; c: number; v: number }) {
  const f = `ilx/${b}.json`, W = useFile<Record<string, string[][]>>(f), L = W?.[`${c}:${v}`]
  if (!W) return <Wait f={f} what="The Greek and Hebrew words" />
  if (!L?.length) return <Msg>No original-language words for this verse.</Msg>
  const he = b < 39
  return <>
    <p className="pb-1 text-[.8125rem] text-muted">Tap a word for its meaning and all its verses.</p>
    {L.map((w, i) => { const id = w[3] || '', s = num(id), text = <><span className="w-28 flex-none"><span lang={he ? 'he' : 'el'} dir={he ? 'rtl' : 'ltr'} className="block text-left font-serif text-[1.1875rem] leading-snug">{w[0].replace(/[\u00B7\u0387;:,.\u05C3\u05BE]+$/, '')}</span><span className="block text-[.8125rem] text-muted italic">{letters(w[1])}</span></span><span className="min-w-0 flex-1 text-[.9375rem]">{(w[2] || '').replace(/<([^>]*)>/g, '($1)')}</span></>
      return /^[GH]\d/.test(id)
        ? <button key={i} type="button" onClick={() => peek({ kind: 'word', id })} className="-mx-2 flex min-h-14 w-[calc(100%+16px)] items-center gap-3 rounded-2xl px-2 py-1.5">{text}<span className="text-[.8125rem] text-muted">{s}</span><span className="text-muted"><Icon n="next" size={18} /></span></button>
        : <div key={i} className="flex min-h-14 items-center gap-3 py-1.5">{text}</div> })}
    <Credit>Words: STEPBible.org interlinear, CC BY 4.0. Meanings: STEPBible.org Greek and Hebrew lexicons, CC BY 4.0.</Credit>
  </>
}

function Refs({ l, f, ready }: { l: number[][]; f: string; ready: boolean }) {
  const [b, setB] = useKept<number>('rb', -1), { ver } = useStore('prefs'), n = new Map<number, number>()
  if (!ready) return <Wait f={f} what="Cross-references" />
  for (const x of l) n.set(x[0], (n.get(x[0]) ?? 0) + 1)
  const now = n.has(b) ? b : -1, some = l.filter(x => now < 0 || x[0] === now), old = l.filter(x => x[0] < 39).length
  return <>
    <p className="pb-2 text-[.875rem] text-muted">{l.length} linked {l.length === 1 ? 'verse' : 'verses'}. {old === l.length ? l.length > 1 ? 'All in the Old Testament.' : 'In the Old Testament.' : !old ? l.length > 1 ? 'All in the New Testament.' : 'In the New Testament.' : `${old} in the Old Testament, ${l.length - old} in the New.`}</p>
    {n.size > 1 && l.length > 3 && <div role="group" aria-label="Show one book" className="-mx-5 flex gap-2 overflow-x-auto overflow-y-hidden px-5 pb-2 [scrollbar-width:none]"><Chip on={now < 0} go={() => setB(-1)}>All {l.length}</Chip>{[...n].sort((a, z) => a[0] - z[0]).map(([k, x]) => <Chip key={k} on={now === k} go={() => setB(k)}>{bookName(k, ver)} {x}</Chip>)}</div>}
    {some.map((x, i) => <VerseLine key={x.join() + i} r={x} />)}
    <Credit>Cross-references: OpenBible.info, CC BY, ranked by reader votes.</Credit>
  </>
}

function Commentary({ b, c, v, E }: { b: number; c: number; v: number; E: Ents | null }) {
  const every = commsFor(b, c), { cm } = useStudyList(), mine = cm.flatMap(k => every.filter(x => x.id === k)), all = mine.length ? mine : every, [id, setId] = useState(() => small('comm') ?? cm[0] ?? 'otn')
  const C = all.find(x => x.id === id) ?? all.find(x => x.id === (id === 'otn' ? 'mh' : 'otn')) ?? all[0], f = commFile(C.id, b), R = useFile<unknown>(f)
  const L = useMemo(() => onVerse(C.id, entries(C.id, R, c), v), [C, R, c, v]), pick = (k: string) => { setId(k); small('comm', k) }
  return <>
    <div role="group" aria-label="Commentary" className="-mx-5 flex gap-2 overflow-x-auto overflow-y-hidden px-5 pb-3 [scrollbar-width:none]">{all.map(x => <Chip key={x.id} on={x.id === C.id} go={() => pick(x.id)}>{x.short}</Chip>)}</div>
    {!R ? <Wait f={f} what={C.name} /> : !L.length ? <Msg>{C.name} has no note on this verse.</Msg>
      : C.id === 'otn' ? <Plain l={L} E={E} b={b} c={c} />
        : L.map((x, i) => <Entry key={`${C.id}${c}:${v}${i}`} x={x} head={`${BOOKS[b][0]} ${c}:${x.a}${x.z > x.a ? `–${x.z}` : ''}`} E={E} rich={C.id !== 'mh' && C.id !== 'sco'} />)}
    <button type="button" className="btn mt-1 w-full border border-control bg-surface" onClick={() => push(`library/cm/${C.id}/${b}/${c}${v ? '/' + v : ''}`)}>Open {C.name}</button>
    <Credit>{C.full}, by {C.by}.{C.id === 'otn' ? ' Adapted, CC BY-SA 4.0.' : ' Public domain.'}</Credit>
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
// Plain notes: what a phrase of the verse means, with more behind a tap
function Plain({ l, E, b, c }: { l: { a: number; z: number; html: string; part: string }[]; E: Ents | null; b: number; c: number }) {
  const rows = l.filter(x => !x.part).flatMap(x => x.html.split(/(?=<h4>)/)).map(h => { const m = /^<h4>(.*?)<\/h4>(?:<p class="pnw">(.*?)<\/p>)?/.exec(h); return { t: m?.[1] ?? '', w: m?.[2] ?? '', rest: h.slice(m?.[0].length ?? 0) } }).sort((a, z) => +(a.t === 'About this verse') - +(z.t === 'About this verse'))
  return <>{rows.map((r, i) => <Phrase key={i} {...r} E={E} />)}{l.filter(x => x.part).map((x, i) => <Phrase key={'a' + i} t={x.part} w={`${BOOKS[b][0]} ${c}:${x.a}${x.z > x.a ? `–${x.z}` : ''}`} rest={x.html} E={E} />)}</>
}
const words = (h: string) => clean(h).replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&nbsp;/g, ' ')
function Phrase({ t, w, rest, E }: { t: string; w: string; rest: string; E: Ents | null }) {
  const [on, setOn] = useKept('p' + t + w, false), top = <><span className="block font-serif text-[1rem] font-semibold">{words(t)}</span>{w && <span className="mt-0.5 block text-[.9375rem] leading-relaxed text-ink2">{words(w)}</span>}</>
  return <div className="card mb-2 px-4 py-3">{rest ? <button type="button" aria-expanded={on} className="flex min-h-11 w-full items-center gap-3" onClick={() => setOn(!on)}><span className="min-w-0 flex-1">{top}</span><span className={`text-muted transition-transform ${on ? '-rotate-90' : 'rotate-90'}`}><Icon n="next" size={18} /></span></button> : top}{on && <div className="mt-2"><Html html={clean(rest)} E={E} /></div>}</div>
}

function Outline({ b, c }: { b: number; c: number }) {
  const { ver } = useStore('prefs'), hf = headFile(ver), O = useData<Heads>(hf), B = useData<Heads>('heads.json'), go = useGo(), A = useData<Text>(textFile(ver, b))?.[c]; useFile('scene/scenes5.json')
  const main = (H: Heads | undefined) => (H?.[BOOKS[b][0]]?.[c] ?? []).filter(h => !h[2]), own = main(O), L = own.length || (hf && !O && !isBad(hf)) ? own : main(B), mine = own.length > 0
  if (!L.length) return B || isBad('heads.json') ? B ? <Msg>This chapter has no section headings.</Msg> : <Wait f="heads.json" what="The section headings" /> : <Msg>Loading…</Msg>
  const eng = ['BSB', 'KJV', 'WEB'].includes(ver)
  return <>
    <p className="pb-1 text-[.8125rem] text-muted">{mine && ver === 'ADB' ? 'Section headings from Ang Salita ng Diyos. Tap one to jump to it.' : ver === 'BSB' || (mine && !eng) ? 'Tap a section to jump to it.' : `Section headings from the BSB. ${eng ? '' : 'This Bible has none of its own here. '}Tap one to jump to it.`}</p>
    {L.map((h, i) => { const z = L[i + 1] ? L[i + 1][0] - 1 : A?.length ?? 0, p = sectionPic(b, c, h[0]); return <button key={i} type="button" onClick={() => go(b, c, h[0])} className="-mx-2 flex min-h-16 w-[calc(100%+16px)] items-center gap-3 rounded-2xl px-2 py-1.5"><span className="w-18 flex-none text-[.8125rem] font-semibold">{c}:{h[0]}{z > h[0] ? `–${z}` : ''}</span><span lang={mine ? LANG[ver] ?? 'en' : 'en'} className="min-w-0 flex-1 font-serif text-[1.0625rem] leading-snug">{h[1]}</span>{p && <span className="h-13 w-13 flex-none overflow-hidden rounded-xl bg-chip"><Img src={p} alt="" className="h-full w-full object-cover" /></span>}</button> })}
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
  return <>
    {rows.map(([n, pre], i) => { const f = E.get('fe' + n), y = year(V.ev[n]?.[1]); return f && <Line key={i} dim={!!pre} t={f.name} s={<>{[pre, y ? `about ${y}` : 'date unknown'].filter(Boolean).join(' · ')}<br />{rangeOf(f.verses)}</>} pic={eventPic(E, n, f.name)} icon={<Clock />} go={() => peek({ kind: 'event', id: f.id })} /> })}
    <Credit>Events and dates: Theographic Bible Metadata, CC BY-SA. Dates are estimates. Years follow the chronology Theographic uses, Floyd Nolen Jones’s, which builds on Ussher’s. Many scholars date these events differently.</Credit>
  </>
}

function Topics({ ids, I, b, c, v, E }: { ids: number[]; I: Index; b: number; c: number; v: number; E: Ents | null }) {
  const [n, setN] = useKept('tn', 30)
  return <>
    {ids.slice(0, n).map(t => <Topic key={t} t={t} I={I} b={b} c={c} v={v} E={E} />)}
    {ids.length > n && <More n={`Show more (${ids.length - n} left)`} go={() => setN(n + 60)} />}
    <Credit>From Nave’s Topical Bible (public domain).</Credit>
  </>
}
function Topic({ t, I, b, c, v, E }: { t: number; I: Index; b: number; c: number; v: number; E: Ents | null }) {
  const F = useFile<Record<string, Sub[]>>(v ? topicFile(I, t) : null), N = useFile<Names>(v ? 'topics/name.json' : null), s = v ? why(E, I, N, F?.[t], t, b, c, v) : '', f = about(E, I, t)
  return <Line t={I[t][0]} s={s || (f?.who ? short(f.who) : `${I[t][2].toLocaleString('en-US')} ${I[t][2] === 1 ? 'reference' : 'references'}`)} go={() => peek(tellNext({ kind: 'topic', id: String(t) }, { here: [b, c, v] }))} />
}
