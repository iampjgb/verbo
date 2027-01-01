import { lazy, memo, Suspense, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent, type PointerEvent as PE, type ReactNode } from 'react'
import type { Go } from '../App'
import { BOOKS, VERSIONS, bookName, joined, textFile, type Text } from '../lib/bible'
import { useData } from '../lib/data'
import { peek, push } from '../lib/nav'
import { get, put, useStore, type Recent } from '../lib/store'
import { allRows, load as readNotes } from '../notes/db'
import { Pic } from '../notes/Words'
import { Safe } from '../read/safe'
import { Icon } from '../ui/Icon'
import { Sheet } from '../ui/Sheet'
import { copy, toast } from '../ui/toast'
import { ask, forget, ideas, mem, retry, useSearch } from './client'
import { useMine } from './mine'
import lists from './lists.json'
import { Bold, Chip, Count, Dot, Drop, Ic, Idea, Marked, Pick, Section, Tile, HEAD } from './parts'
import { keep } from '../library/parts'
import * as hist from './recent'
import { hebBook, readRefs, refLabel, type Ref } from './refs'
import { num, yearOf } from './text'
import type { Answer, Open, Scope, Sug } from './types'
import { TabsSq } from '../tabs/Square'
import { ask as askPage } from '../lib/ask'
import { setView } from '../read/view'
import { Thumb } from '../things/parts'
import { openThing } from '../things/open'
import type { Thing } from '../things/data'
import { doTool } from './tooldo'
import { findAt } from '../books/find'

const BestMore = lazy(() => import('./BestMore'))
type OpenIt = (o: Open, tag: string) => void
type Menu = 'ver' | 'range' | 'sort' | null
const TRY = [['jn 3:16', 'jn 3:16', 'Verse'], ['G26', 'G26', 'Strong’s'], ['“my shepherd”', '"my shepherd"', 'Exact words']]
const PARTS = (lists.groups as [string, string, number, number][]).map(g => [g[0], g[0] === 'acts' ? 'History (Acts)' : g[0] === 'rev' ? 'Prophecy (Revelation)' : g[1], g[2], g[3]] as const)
const SHOW: Partial<Record<Scope, number>> = { ref: 3, tl: 8, bible: 5, maps: 3, things: 3, triv: 3, events: 3, tools: 5, comm: 3, books: 3, notes: 3, hls: 3, marks: 3, media: 3 }
// in the live app the trivia facts come before Events on the page, though their chip comes later
const SEEN: Scope[] = ['tl', 'bible', 'people', 'places', 'maps', 'things', 'ref', 'triv', 'events', 'topics', 'ow', 'heads', 'words', 'comm', 'books', 'tools', 'notes', 'hls', 'marks', 'media']

// a reference in the box is read here, at once
function refOf(q: string, counts?: number[][]) {
  const t = q.trim()
  if (!t || /^[gh]\s?0*\d{1,4}$/i.test(t) || yearOf(t)) return { refs: [] as Ref[], err: '', b: undefined, last: undefined }
  const r = readRefs(t, counts); if (r.refs.length || r.err) return r
  const b = /^[a-z' ]{3,}$/i.test(t) ? hebBook(t.toLowerCase().replace(/[^a-z]/g, '')) : -1
  return b >= 0 ? { refs: [{ b, c: 1, heb: true } as Ref], err: '' } : r
}

export default function Search({ go }: { go: Go }) {
  const [q, setQ] = useState(mem.q), [scope, setScope] = useState(mem.scope), [range, setRange] = useState(mem.range), [sort, setSort] = useState(mem.sort), [sv, setSv] = useState(mem.sv), [sug, setSug] = useState(false), [menu, setMenu] = useState<Menu>(null)
  const { ver } = useStore('prefs'), place = useStore('place'), { A, from, dead } = useSearch(), box = useRef<HTMLInputElement>(null), page = useRef<HTMLDivElement>(null), wait = useRef(0), held = useRef(0)
  const counts = useData<number[][]>('conc/vmap.json'), R = useMemo(() => refOf(q, counts), [q, counts]), has = !!q.trim()
  Object.assign(mem, { q, scope, range, sort, sv })

  const failed = useMine()
  useEffect(() => { ideas(place.b, place.c, ver) }, [place.b, place.c, ver])
  // typing waits for a short rest; everything else is asked at once
  const typed = useRef(q)
  useEffect(() => {
    if (!q.trim()) return forget()
    const a = { q, ver, sv, range, sort, scope, sug }, rest = typed.current === q ? 0 : 160
    typed.current = q
    const t = setTimeout(() => ask(a), rest); return () => clearTimeout(t)
  }, [q, ver, sv, range, sort, scope, sug])
  useEffect(() => { if (!mem.q) box.current?.focus({ preventScroll: true }) }, [])
  // back in Search: as it was left. A new answer to other words starts at the top
  const ql = A?.q
  const was = useRef<string | undefined>(ql)
  useLayoutEffect(() => { const p = page.current; if (!p) return; if (was.current === ql) p.scrollTop = mem.top; else { p.scrollTop = 0; was.current = ql } }, [ql, scope])

  const type = (t: string) => { setQ(t); setSug(true); if (!t) reset() }
  const reset = () => { setScope('all'); setRange('all'); setSort('best'); setSv(null); setSug(false); setMenu(null) }
  const search = useCallback((t: string) => { mem.top = 0; setQ(t); setScope('all'); setRange('all'); setSv(null); setSug(false) }, [])
  const open: OpenIt = useCallback((o, tag) => {
    hist.keep(mem.q, tag, o.at?.kind === 'verse' && o.at.walk ? { at: { ...o.at, walk: undefined } } : o); // the list itself is not kept
    setSug(false); box.current?.blur()
    if (o.kp) for (const [k, v] of o.kp) keep(k, v)
    if (o.act) doTool(o.act); else if (o.thing) openThing(o.thing); else if (o.lib) { push('library'); askPage('libItem', o.lib) } else if (o.path) { const m = o.hit && /^library\/own\/([^/]+)\/(\d+)$/.exec(o.path); if (m) findAt({ id: m[1], sec: +m[2], t: o.hit![0], n: o.hit![1] }); push(o.path) } else if (o.at) peek(o.at); else if (o.go) { go(o.go, true); if (o.res) setView({ layout: 'split', res: o.res }) } else if (o.note) push('note-' + o.note); else if (o.mb) push(o.mb)
  }, [go])
  const to = useCallback((k: Scope) => { mem.top = 0; setScope(k); setSug(false); if (page.current) page.current.scrollTop = 0 }, [])
  const send = () => { hist.keep(q); setSug(false); box.current?.blur() }

  // while typing goes on, the last results stay when they are for the start of the same words
  const a = q.trim().toLowerCase(), b = A?.q.trim().toLowerCase(), fresh = !!A && A.q === q, kin = !!A && !!b && (a.startsWith(b) || b.startsWith(a)), S = has && kin ? A : null, list = sug && S && !R.refs.length ? S.sug : []
  const chips = !!S && (S.total > 0 || scope !== 'all') && !R.refs.some(r => !r.heb)
  const slow = useSlow(has && a.length > 1 && !dead && (!fresh || A!.load))
  const status = !fresh || a.length < 2 ? slow ? 'Searching…' : '' : R.refs.length && !R.refs[0].heb ? `Go to ${refLabel(R.refs[0])}` : A!.load ? slow ? 'Searching…' : '' : A!.total ? `${num(A!.total)}${A!.plus ? '+' : ''} ${A!.total === 1 ? 'result' : 'results'}` : A!.names ? 'Nothing found so far. Some parts couldn’t be searched.' : 'No results'
  const down = (e: KeyboardEvent) => { if (e.key === 'Escape' && sug) { e.preventDefault(); setSug(false) } else if (e.key === 'ArrowDown' && list.length) { e.preventDefault(); document.querySelector<HTMLElement>('#sr-sug button')?.focus() } }

  return (
    <div className="absolute inset-0 flex flex-col bg-bg">
      <header className="z-10 flex-none pt-[env(safe-area-inset-top)]">
        <form role="search" onSubmit={e => { e.preventDefault(); send() }} className="mx-auto flex max-w-182 items-center gap-1 px-[16px] py-[10px]">
          <div data-sr className="flex min-h-[50px] min-w-0 flex-1 items-center gap-[6px] rounded-full border border-control bg-chip pr-1 pl-3.5 has-[input:focus-visible]:shadow-[0_0_0_2px_var(--primary)]">
            <span className="text-muted"><Icon n="search" size={20} /></span>
            <input ref={box} type="search" enterKeyHint="search" autoComplete="off" autoCorrect="off" spellCheck={false} aria-label="Search" placeholder="Search verses, words, topics" value={q} onChange={e => type(e.target.value)} onKeyDown={down}
              onBlur={() => { clearTimeout(wait.current); wait.current = window.setTimeout(() => { if (Date.now() - held.current > 700 && document.activeElement !== box.current && !document.activeElement?.closest('#sr-sug')) setSug(false) }, 250) }}
              className="min-h-11 min-w-0 flex-1 bg-transparent px-[2px] text-[max(16px,1rem)] outline-none placeholder:[color:revert] [&::-webkit-search-cancel-button]:hidden" />
            {q && <button type="button" className="icb" aria-label="Clear search" onPointerDown={e => e.preventDefault()} onClick={() => { mem.top = 0; setQ(''); reset(); box.current?.focus() }}><Icon n="close" /></button>}
          </div>
          <TabsSq />
        </form>
        <p role="status" className="sr-only">{status}</p>
        {chips && <Scopes A={S!} scope={scope} to={to} />}
      </header>
      <div className="relative min-h-0 flex-1">
        <div ref={page} inert={list.length > 0} onScroll={e => { mem.top = e.currentTarget.scrollTop }} className="absolute inset-0 overflow-y-auto overscroll-contain">
          <div className="mx-auto flex max-w-190 flex-col gap-4 pt-[11px] pb-10">
            {!has ? <Empty from={from.k === `${place.b}.${place.c}.${ver}` ? from.l : []} at={`${bookName(place.b, ver)} ${place.c}`} search={search} open={open} /> : <>
              {R.refs.length > 0 && <GoTo refs={R.refs} ver={ver} go={go} />}
              {R.err && R.b != null && <section aria-label="Reference not found" className="card mx-4 flex flex-col items-start gap-2 p-4"><p className="font-semibold">{R.err}</p><button type="button" className="btn border border-control bg-surface" onClick={() => go({ b: R.b!, c: R.last!, v: 1 })}>Go to {BOOKS[R.b][0]} {R.last}</button></section>}
              {dead && <Bad text="Search couldn’t start. Check your connection." />}
              {failed && <Bad text="Your notes couldn’t be read, so they weren’t searched. Nothing was changed." go={() => void readNotes()} />}
              {S && <Results A={S} scope={scope} done={fresh && !S.load} slow={slow} sort={sort} isRef={R.refs.some(r => !r.heb)} open={open} to={to} search={search} menu={setMenu} />}
              {!S && slow && !dead && !R.refs.length && <p className="px-5 text-[.875rem] text-muted">Searching…</p>}
            </>}
          </div>
        </div>
        {list.length > 0 && <>
          <div className="absolute inset-0 z-5 bg-bg" onPointerDown={() => { setSug(false) }} />
          <Suggest list={list} open={open} to={to} search={search} send={send} hold={() => { held.current = Date.now() }} up={() => box.current?.focus()} />
        </>}
      </div>
      {menu && S && <Menus k={menu} A={S} q={q} sort={sort} ver={ver} close={() => setMenu(null)} setSv={setSv} setRange={r => { mem.top = 0; setRange(r); setScope('bible') }} setSort={setSort} />}
    </div>
  )
}

// true when something has taken longer than a moment: a quick search shows no loading line
function useSlow(on: boolean) {
  const [s, set] = useState(false)
  useEffect(() => { if (!on) { set(false); return } const t = setTimeout(() => set(true), 300); return () => clearTimeout(t) }, [on])
  return s && on
}
const Bad = ({ text, go = retry }: { text: string; go?: () => void }) => <div className="mx-4 flex items-center gap-3 rounded-xl bg-chip px-3.5 py-3 text-[.875rem] leading-snug text-ink2"><span className="flex-1">{text}</span><button type="button" className="btn border border-control bg-surface" onClick={go}>Try again</button></div>

const Scopes = memo(function Scopes({ A, scope, to }: { A: Answer; scope: Scope; to: (k: Scope) => void }) {
  const bar = useRef<HTMLDivElement>(null), own = A.groups.findIndex(g => g.k === 'notes' || g.k === 'hls' || g.k === 'marks' || g.k === 'media')
  useEffect(() => { const b = bar.current, c = b?.querySelector<HTMLElement>('[aria-pressed=true]'); if (b && c) b.scrollTo({ left: c.offsetLeft - (b.clientWidth - c.offsetWidth) / 2, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }) }, [scope])
  return (
    <div ref={bar} data-slide role="group" aria-label="Search in" className="relative mx-auto flex max-w-182 gap-2 overflow-x-auto overflow-y-hidden px-4 pt-1 pb-2.5 [scrollbar-width:none] wl:flex-wrap wl:overflow-visible">
      <Chip on={scope === 'all'} go={() => to('all')}>All</Chip>
      {A.groups.map((g, i) => <span key={g.k} className="contents">{i === own && i > 0 && <span aria-hidden="true" className="my-2 w-0.5 flex-none rounded bg-line" />}<Chip on={scope === g.k} go={() => to(g.k)}>{g.name.replace(/ · .*/, '')} {num(g.n)}{g.plus ? '+' : ''}</Chip></span>)}
    </div>
  )
})

function GoTo({ refs, ver, go }: { refs: Ref[]; ver: string; go: Go }) {
  const [r, ...more] = refs, text = useData<Text>(textFile(ver, r.b)), a = text?.[r.c] ?? [], z = r.v ? r.c2 ? a.length : r.v2 ?? r.v : 1, end = Math.min(z, (r.v ?? 1) + 11, a.length), vs: ReactNode[] = [], plain: string[] = []
  for (let v = r.v ?? 1; v <= end; v++) { const t = a[v - 1]; if (t) { vs.push(<span key={v}>{end > (r.v ?? 1) && <sup className="mr-0.5 text-[.65em] font-semibold text-muted">{v}</sup>}{t} </span>); plain.push(t) } }
  const label = refLabel(r), note = text && !r.heb && r.v && !vs.length ? joined(ver, a, r.v - 1) ? 'These words are joined with the verse before in this Bible.' : `${BOOKS[r.b][0]} ${r.c}:${r.v} isn’t in this Bible.` : ''
  const at = (x: Ref) => () => { hist.keep(mem.q, refLabel(x), { go: { b: x.b, c: x.c, v: x.v ?? 1 } }); go({ b: x.b, c: x.c, v: x.v ?? 1 }, x.v != null) }
  return <>
    <section aria-label="Go to reference" className="card mx-4 flex flex-col gap-2 p-4">
      <p className="text-[.875rem] font-semibold text-muted">Go to</p>
      <p className="font-serif text-[1.375rem] font-semibold">{label}</p>
      {!r.heb && <p className="font-serif leading-[1.55] text-ink2">{vs.length ? vs : note || (text ? '' : 'Getting this passage…')}</p>}
      <div className="mt-1 flex gap-2"><button type="button" className="btn flex-1 bg-primary text-on-primary shadow-p" onClick={at(r)}><Icon n="read" size={18} />Read</button><button type="button" className="btn flex-1 border border-control bg-surface" onClick={() => { hist.keep(mem.q, label, { go: { b: r.b, c: r.c, v: r.v ?? 1 } }); peek({ kind: 'study', b: r.b, c: r.c, ...(r.v ? { v: r.v } : {}) }) }}><Ic k="study" size={18} />Study</button></div>
      {!!plain.length && !r.heb && <button type="button" className="btn border border-control bg-surface" onClick={() => void copy(`${plain.join(' ')} — ${label} (${ver})`, 'Copied with the reference')}><Icon n="copy" size={18} />Copy</button>}
    </section>
    {!!more.length && <section aria-label="More references" className="card mx-4 flex flex-col gap-1 px-4 py-3"><p className="text-[.875rem] font-semibold text-muted">Also</p>{more.map((x, i) => <button key={i} type="button" className="min-h-11 text-[1.0625rem] font-semibold" onClick={at(x)}>{refLabel(x)}</button>)}</section>}
  </>
}

const OpenRow = ({ children, go }: { children: ReactNode; go: () => void }) => <button type="button" onClick={go} className="flex min-h-12 w-full flex-col items-start gap-0.5 py-2.5">{children}</button>
// the picture of the handwriting that was found, as the live app shows it under the row (hwPic)
const HwPic = ({ id, say }: { id: string; say: string }) => { const h = allRows().find(r => r.id === id)?.n.html; return h ? <Pic html={h} say={say} small /> : null }
const TAG: Record<string, string> = { p: 'Person', l: 'Place', m: 'Map', e: 'Event', t: 'Topic', w: 'Word', h: '', n: 'Note', dv: 'Devotion' }

// at the top, as the live app's gsTop: a menu or tool whose name has the words, and parallel stories
const Top = ({ A, open }: { A: Answer; open: OpenIt }) => A.top.length ? <section aria-label="Best match" className="px-5">{A.top.map(r => <OpenRow key={r.id} go={() => open(r, '')}><span className="text-[.9375rem] font-semibold">{r.name}</span><span className="text-[.8125rem] text-muted">{r.sub}</span></OpenRow>)}</section> : null

const Results = memo(function Results({ A, scope, done, slow, sort, isRef, open, to, search, menu }: { A: Answer; scope: Scope; done: boolean; slow: boolean; sort: string; isRef: boolean; open: OpenIt; to: (k: Scope) => void; search: (t: string) => void; menu: (m: Menu) => void }) {
  const q = A.q.trim(), all = scope === 'all', B = A.best, seen = A.groups.filter(g => g.n && (all || g.k === scope)), first = A.begins || (B?.kind === 'ent' && /^fp/.test(B.id)), offBible = A.off && A.pct < 100
  const at = (g: { k: Scope; lead?: true }) => g.lead ? .5 : SEEN.indexOf(g.k), inOrder = [...seen].sort((x, y) => at(x) - at(y)), list = first ? [...inOrder.filter(g => g.k === 'people'), ...inOrder.filter(g => g.k !== 'people')] : inOrder, here = scope === 'all' ? A.total : A.groups.find(g => g.k === scope)?.n ?? 0, bad = !!A.names || offBible
  if (isRef) return null
  return <>
    {A.fixed && <p className="px-5 text-[.9375rem] leading-snug">{done && !bad && <>Nothing matched “{q}”. </>}Showing results for <b className="font-semibold">{A.fixed}</b>.</p>}
    {B && <section aria-label="Best match" className="card mx-4 flex flex-col gap-2.5 p-4">
      <p className="text-[.875rem] font-semibold text-primary">Best match</p>
      <div className="flex items-center gap-3"><Dot k={B.ic} big /><div className="min-w-0"><p className="font-serif text-[1.5rem] leading-tight font-semibold">{B.name}</p><p className="mt-0.5 text-[.875rem] text-muted">{B.sub}</p></div></div>
      <div className="grid grid-cols-2 gap-2">{B.facts.map(([l, v]) => <div key={l} className="flex flex-col gap-0.5 rounded-xl bg-chip px-3 py-2"><small className="text-[.8125rem] text-ink2">{l}</small><span className="text-[.9375rem] font-semibold">{v}</span></div>)}</div>
      <div className="flex flex-wrap gap-2"><button type="button" className="btn flex-auto bg-primary text-on-primary shadow-p" onClick={() => open(B, B.kind === 'word' ? 'Word' : TAG[B.ic] ?? '')}>{B.kind === 'word' ? 'Open word study' : B.kind === 'ref' ? B.openL : 'Open profile'}</button>
        {B.kind === 'ref' ? B.o2 && B.go2 && <button type="button" className="btn flex-auto border border-line bg-surface" onClick={() => open(B.go2!, '')}>{B.o2}</button> : <Safe quiet><Suspense><BestMore key={B.id} B={B} cls="btn flex-auto border border-line bg-surface" open={o => open(o, B.kind === 'word' ? 'Word' : TAG[B.ic])} done={() => hist.keep(q, TAG[B.ic], { at: B.at })} /></Suspense></Safe>}</div>
    </section>}
    {A.aka && <section aria-label={`Did you mean ${A.aka.to}`} className="card mx-4 flex flex-col gap-2.5 p-4">
      <p className="text-[.875rem] font-semibold text-primary">Did you mean {A.aka.to}?</p><p className="text-[.9375rem] leading-normal text-ink2">{A.aka.text}</p>
      <div className="flex flex-wrap gap-2"><button type="button" className="btn flex-auto bg-primary text-on-primary shadow-p" onClick={() => search(A.aka!.to)}>Search {A.aka.to}</button>{A.aka.at && <button type="button" className="btn flex-auto border border-control bg-surface" onClick={() => open({ at: A.aka!.at }, 'Person')}>{A.aka.to}’s profile</button>}</div>
    </section>}
    {(offBible ? !A.load : A.bibleLoad && slow) && <p className="mx-4 rounded-xl bg-chip px-3.5 py-2.5 text-[.875rem] leading-snug text-ink2">{A.off ? 'You’re offline. Searched only the Bible books saved on this device.' : `Getting the rest of the Bible versions… ${A.pct}% searched so far.`}</p>}
    {A.names && !A.load && <Bad text={`${A.names} couldn’t load. Check your connection.`} />}
    {!all && !here && A.total > 0 && done && !bad && <p className="px-5 text-[.8125rem] text-muted">Nothing here for this search. Tap All to see the rest.</p>}
    {!first && <Top A={A} open={open} />}
    {list.map(g => {
      const n = num(g.n) + (g.plus ? '+' : ''), max = all ? SHOW[g.k] ?? 4 : 60, more = all && g.n > max ? () => to(g.k) : undefined, after = first && g.k === 'people' ? <Top key="top" A={A} open={open} /> : null
      if (g.k === 'bible') return <Bible key="bible" A={A} n={n} all={all} max={max} more={more} sort={sort} open={open} search={search} menu={menu} />
      const rows = g.rows.filter(r => (!all || !B || r.id !== B.id) && !r.cat), l = rows.slice(0, max), cat = g.k === 'books' ? g.rows.filter(r => r.cat) : []; if (!l.length && !cat.length) return after
      return (<span key={g.k} className="contents">
        <Section k={g.k} name={g.name} n={n} all={more}>
          {g.note && <p className="mb-1.5 text-[.875rem] text-muted">{g.note}</p>}
          {l.map(r => r.seg
            ? <button key={r.id} type="button" onClick={() => open(r, '')} className="flex w-full flex-col items-start gap-0.5 py-2.5"><span className="text-[.84375rem] font-semibold text-ref">{r.name}</span><span className="text-[.9375rem] leading-normal"><Marked seg={r.seg} /></span></button>
            : g.k === 'things' || g.k === 'triv'
            ? <button key={r.id} type="button" onClick={() => open(r, '')} className="flex min-h-13 w-full items-center gap-3.5 py-2">{g.k === 'things' && <Thumb x={{ g: r.g != null && r.g >= 0 ? r.g : undefined } as Thing} />}<span className="flex min-w-0 flex-1 flex-col gap-0.5 [overflow-wrap:anywhere]"><b className={`text-[1rem] leading-[1.3] ${g.k === 'triv' ? 'font-medium leading-[1.4]' : 'font-semibold'}`}>{r.name}</b><small className="text-[.84375rem] text-muted">{r.sub}</small></span><span className="flex-none text-muted"><Icon n="next" size={16} /></span></button>
            : g.k === 'ref'
            ? <button key={r.id} type="button" onClick={() => open(r, '')} className="flex min-h-13 w-full items-center gap-3 py-2">{r.gl ? <span aria-hidden="true" style={{ color: 'var(--warn)', background: 'color-mix(in srgb, var(--warn) 14%, var(--surface))' }} className="flex h-9.5 w-9.5 flex-none items-center justify-center rounded-full"><bdi dir={r.he ? 'rtl' : 'ltr'} lang={r.he ? 'he' : 'el'} className="font-serif text-[1.3125rem] leading-none font-semibold">{r.gl}</bdi></span> : <Dot k={r.ic} />}<span className="flex min-w-0 flex-1 flex-col gap-0.5"><b className="text-[1rem] leading-[1.3] font-semibold">{r.name}</b><small className="text-[.84375rem] text-muted">{r.sub}</small></span><span className="flex-none text-muted"><Icon n="next" size={16} /></span></button>
            : g.k === 'topics'
            ? <button key={r.id} type="button" onClick={() => open(r, 'Topic')} className="flex min-h-13 w-full items-center gap-3 py-2"><Dot k={r.ic} /><span className="min-w-0 flex-1"><span className="block text-[.9375rem] font-semibold">{r.name}</span><span className="block text-[.8125rem] text-muted">{r.sub}</span></span><span className="text-muted"><Icon n="next" size={18} /></span></button>
            : <OpenRow key={r.id} go={() => open(r, r.go ? r.sub && g.k === 'heads' ? r.sub : r.name.replace(/ · .*/, '') : TAG[r.ic] ?? '')}><span className="text-[.9375rem] font-semibold">{r.ic.startsWith('c:') && <span aria-hidden="true" className="mr-2 inline-block h-3 w-3 rounded-full border border-control" style={{ background: `var(--hl-${r.ic.slice(2)})` }} />}{r.name}{r.tag && <span className="ml-1.5 text-[.8125rem] font-normal text-muted">{r.tag}</span>}</span><span className="text-[.8125rem] text-muted">{r.sub}</span>{r.say && <span className="text-[.8125rem] text-muted">{r.say}</span>}{r.hw && r.note && <HwPic id={r.note} say={r.hw} />}</OpenRow>)}
          {!all && (g.k === 'books' ? g.plus && <p className="mt-1 text-[.8125rem] text-muted">Showing the first ones in each book. Open a book to search all of it.</p> : g.plus ? <p className="mt-1 text-[.8125rem] text-muted">There are more words like these. Type more letters to narrow it.</p> : g.n > l.length && <p className="mt-1 text-[.8125rem] text-muted">Showing the first {num(l.length)} of {num(g.n)}. Add a word to narrow it.</p>)}
        </Section>
        {!!cat.length && <section aria-label="In the catalog" className="px-5"><h2 className="mb-1 text-[.875rem] font-semibold text-muted">In the catalog</h2>{cat.map(r => <OpenRow key={r.id} go={() => open(r, '')}><span className="text-[.9375rem] font-semibold">{r.name}</span><span className="text-[.8125rem] text-muted">{r.sub}</span></OpenRow>)}</section>}
        {after}
      </span>)
    })}
    {!here && slow && !A.bibleLoad && <p className="px-5 text-[.875rem] text-muted">Searching…</p>}
    {done && bad && !A.total && A.ql.length > 1 && <section className="card mx-4 flex flex-col gap-2 p-4.5"><p className="text-[1.0625rem] font-semibold">Nothing found for “{q}” so far</p><p className="text-[.875rem] text-muted">{A.off ? 'Some parts aren’t saved on this device.' : 'Some parts couldn’t be searched.'}</p></section>}
    {done && !bad && !A.total && A.ql.length > 1 && <section className="card mx-4 flex flex-col gap-2 p-4.5"><p className="text-[1.0625rem] font-semibold">No results for “{q}”</p><ul className="list-disc pl-4.5 text-[.875rem] leading-relaxed text-muted"><li>Check the spelling, or try a shorter word.</li><li>Use fewer words. Every word must be in the verse.</li><li>Try a reference like rom 8 28.</li><li>Names in the KJV can differ, such as Elias for Elijah.</li></ul></section>}
    {A.ql.length < 2 && <p className="px-5 text-[.875rem] text-muted">Type two letters or more.</p>}
    {!!A.miss.length && done && !bad && <section aria-label="Not found in" className="px-5"><h2 className="mb-1 text-[.875rem] font-semibold text-muted">Not found in</h2><p className="text-[.875rem] text-ink2">{A.miss.join(', ')}</p></section>}
    {!A.exact && /\s/.test(A.ql) && !yearOf(A.ql) && <p className="px-5 text-[.8125rem] leading-normal text-muted">Every word must be in the verse. Put words in “quotes” to find the exact phrase.</p>}
  </>
})

function Bible({ A, n, all, max, more, sort, open, search, menu }: { A: Answer; n: string; all: boolean; max: number; more?: () => void; sort: string; open: OpenIt; search: (t: string) => void; menu: (m: Menu) => void }) {
  const l = all ? A.verses.slice(0, max) : A.verses, nm = rangeName(A.range, A.sv), walk = A.walk.map(([b, c, v]) => ({ b, c, v })) // the arrows of the drawer go through the results
  const rows = l.map((v, i) => (
    <button key={`${v.b}.${v.c}.${v.v}`} type="button" onClick={() => open({ at: { kind: 'verse', b: v.b, c: v.c, v: v.v, ...(walk[i] ? { walk: { l: walk, i, kind: 'result', n: A.shown, ver: A.sv, terms: A.terms, whole: !!A.fixed } } : {}) } }, v.ref.replace(/ · .*/, ''))} className="flex w-full flex-col gap-0.5 py-2.5">
      <span className="text-[.84375rem] font-semibold text-ref">{v.ref}</span><span className="font-serif text-[.9375rem] leading-normal"><Marked seg={v.seg} /></span>
      {v.en && <span className="mt-1.5 rounded-[10px] bg-chip px-3 py-2 font-serif text-[.9375rem] leading-[1.45] text-ink2"><b className="block font-sans text-[max(11px,.71875rem)] font-bold">{v.enRef}</b><span className="line-clamp-2">{v.en}</span></span>}
    </button>
  ))
  const top = <>
    {A.vNote && <p className="mb-1.5 text-[.875rem] text-muted">{A.vNote}</p>}
    {!!A.bridge.length && <div role="group" aria-label="Try in English" className="mb-2 flex flex-wrap items-center gap-2 text-[.875rem]"><span className="text-muted">Try in English</span>{A.bridge.map(([w]) => <Chip key={w} go={() => search(w)}>{w}</Chip>)}</div>}
    <div role="group" aria-label="Bible results" className="-mx-5 mb-1.5 flex gap-2 overflow-x-auto overflow-y-hidden px-5 [scrollbar-width:none]">
      <Drop label={`Bible version: ${A.sv}, ${num(A.vBy[A.sv] ?? 0)}. Change`} go={() => menu('ver')}>{A.sv} · {num(A.vBy[A.sv] ?? 0)}</Drop>
      {!all && (A.books.length > 1 || A.range !== 'all') && <Drop label={`Books: ${nm}. Change`} go={() => menu('range')}>{nm}</Drop>}
      {!all && <Drop label={`Order: ${sort === 'order' ? 'Bible order' : 'Best match'}. Change`} go={() => menu('sort')}>{sort === 'order' ? 'Bible order' : 'Best match'}</Drop>}
    </div>
    {!all && A.phrase && <p className="mb-0.5 text-[.8125rem] text-muted">Whole phrase first</p>}
  </>
  if (!all) return <section aria-label="Bible" className="px-5">{top}{rows}{A.shown > l.length && <p className="mt-1 text-[.8125rem] text-muted">Showing the first {num(l.length)} of {num(A.shown)} verses.{A.range.startsWith('b') ? '' : ' Choose a book or add a word to narrow it.'}</p>}</section>
  return <Section k="bible" name="Bible" n={n} all={more}>{top}{rows}</Section>
}
const GAP = <span className="w-12 flex-none" /> // where other rows have an arrow
function rangeName(r: string, ver: string): string {
  if (r === 'ot' || r === 'nt') return r === 'nt' ? 'New Testament' : 'Old Testament'
  return /^b\d+$/.test(r) ? bookName(+r.slice(1), ver) : PARTS.find(x => x[0] === r)?.[1] ?? 'All books'
}

function Menus({ k, A, q, sort, ver, close, setSv, setRange, setSort }: { k: Menu; A: Answer; q: string; sort: 'best' | 'order'; ver: string; close: () => void; setSv: (v: string) => void; setRange: (r: string) => void; setSort: (s: 'best' | 'order') => void }) {
  const on = A.range, [ex, setEx] = useState(() => { const b = /^b(\d+)$/.exec(on); return b ? PARTS.find(g => +b[1] >= g[2] && +b[1] <= g[3])?.[0] ?? '' : '' })
  if (k === 'ver') return <Sheet title="Bible version" onClose={close}><p className="mb-2 text-[.875rem] text-muted">Verses that match “{q.trim()}” in each</p>{[...VERSIONS].sort((x, y) => +(y[0] === ver) - +(x[0] === ver)).map(([v, name]) => <Pick key={v} on={v === A.sv} a={v} b={name.replace(/\s*\(\d+\)$/, '')} n={v in A.vBy ? num(A.vBy[v]) : 'Search'} go={() => { setSv(v); close() }} />)}</Sheet>
  if (k === 'sort') return <Sheet title="Order" onClose={close}><p className="mb-2 text-[.875rem] text-muted">How the verses are listed</p>{([['best', 'Best match', 'Closest matches first'], ['order', 'Bible order', 'Genesis to Revelation']] as const).map(([v, a, b]) => <Pick key={v} on={v === sort} a={a} b={b} go={() => { setSort(v); close() }} />)}</Sheet>
  const all = A.books.reduce((x, b) => x + b[1], 0), pick = (r: string) => { setRange(r); close() }
  return (
    <Sheet title="Books" onClose={close}><p className="mb-2 text-[.875rem] text-muted">Tap an arrow to choose one book</p>
      <Pick on={on === 'all'} a="All books" n={num(all)} go={() => pick('all')} end={GAP} />
      {(['ot', 'nt'] as const).map(t => { const nt = t === 'nt', l = A.books.filter(b => (b[0] >= 39) === nt); if (!l.length) return null; return <div key={t}><h3 className="mt-2 text-[.875rem] font-semibold text-muted">{nt ? 'New Testament' : 'Old Testament'}</h3><Pick on={on === t} a={nt ? 'All of the New Testament' : 'All of the Old Testament'} n={num(l.reduce((x, b) => x + b[1], 0))} go={() => pick(t)} end={GAP} />
        {PARTS.filter(g => (g[2] >= 39) === nt).map(([id, name, a, z]) => {
          const bs = A.books.filter(b => b[0] >= a && b[0] <= z), n = bs.reduce((x, b) => x + b[1], 0); if (!n) return null
          if (bs.length === 1) return <Pick key={id} on={on === 'b' + bs[0][0] || on === id} a={bookName(bs[0][0], A.sv)} n={num(n)} go={() => pick('b' + bs[0][0])} end={GAP} />
          const op = ex === id
          return <div key={id}><Pick on={on === id} a={name} n={num(n)} go={() => pick(id)} end={<button type="button" aria-label={`Books in ${name}`} aria-expanded={op} onClick={() => setEx(op ? '' : id)} className="flex h-13 w-12 items-center justify-center text-ink2"><span className={`transition-transform duration-160 ${op ? 'rotate-180' : ''}`}><Ic k="more" /></span></button>} />
            {op && <div className="grid grid-cols-2 gap-x-2 pb-2 pl-2">{bs.map(([b, c]) => <button key={b} type="button" aria-pressed={on === 'b' + b} onClick={() => pick('b' + b)} className={`flex min-h-11 items-center gap-2 rounded-xl px-2.5 text-[.875rem] ${on === 'b' + b ? 'bg-chip font-semibold text-primary' : ''}`}><span className="min-w-0 flex-1 truncate">{bookName(b, A.sv)}</span><span className="text-muted tabular-nums">{num(c)}</span></button>)}</div>}</div>
        })}</div> })}
    </Sheet>
  )
}

const Suggest = memo(function Suggest({ list, open, to, search, send, hold, up }: { list: Sug[]; open: OpenIt; to: (k: Scope) => void; search: (t: string) => void; send: () => void; hold: () => void; up: () => void }) {
  const keys = (e: KeyboardEvent) => { if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return; const l = [...e.currentTarget.querySelectorAll('button')], i = l.indexOf(document.activeElement as HTMLButtonElement) + (e.key === 'ArrowDown' ? 1 : -1); e.preventDefault(); if (i < 0) up(); else l[i]?.focus() }
  return (
    <div id="sr-sug" role="group" aria-label="Suggestions" onPointerDown={hold} onKeyDown={keys} className="absolute inset-x-2.5 top-0.5 z-7 mx-auto max-h-[calc(100%-18px)] max-w-190 overflow-y-auto overscroll-contain rounded-[20px] bg-surface shadow-2">
      {list.map((g, i) => g.t === 'head' ? <div key={i} className="flex items-center gap-2 px-4 pt-3 pb-1"><Tile k={HEAD[g.k]} small /><span className="text-[.9375rem] font-bold">{g.name}</span><Count>{g.n}</Count></div>
        : g.t === 'chips' ? <div key={i} role="group" aria-label={g.label} className="flex flex-wrap items-center gap-1.5 px-4 pt-1.5 pb-2.5"><span className="w-full text-[.875rem] font-medium">{g.label}</span>{g.list.map(([w, n]) => <Chip key={w} go={() => search(w)}>{w} · {n}</Chip>)}</div>
          : <button key={i} type="button" onClick={() => g.scope ? to(g.scope) : g.at || g.go || g.note || g.mb ? open(g, g.verse ? g.sub.replace(/ · .*/, '') : g.go ? g.sub.replace(/^.* · /, '') : TAG[g.ic] ?? '') : send()} className={`flex min-h-15 w-full items-center gap-3 px-4 py-2 ${g.ic === 's' ? 'bg-chip' : ''}`}>
            <Dot k={g.ic} /><span className="min-w-0 flex-1"><span className={`block leading-snug ${g.verse ? 'line-clamp-2 font-serif' : 'font-medium'}`}><Bold seg={g.seg} /></span><span className={`block text-[.84375rem] ${g.ic === 's' ? 'text-ink2' : 'text-muted'}`}>{g.sub}</span></span></button>)}
    </div>
  )
})

// a recent search swiped left is removed, with Undo; swiped right it is pinned, or unpinned (xRecSwipe in the live app)
let swiped = 0
function swipe(ev: PE, r: Recent) {
  const el = ev.currentTarget as HTMLElement, x0 = ev.clientX, y0 = ev.clientY; let dx = 0, on = false
  const mv = (e: PointerEvent) => { dx = e.clientX - x0; if (!on && Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(e.clientY - y0)) on = true; if (on) el.style.transform = `translateX(${Math.max(-120, Math.min(120, dx))}px)` }
  const up = () => {
    removeEventListener('pointermove', mv); removeEventListener('pointerup', up); removeEventListener('pointercancel', up)
    el.style.transition = 'transform .18s'; el.style.transform = ''; setTimeout(() => { el.style.transition = '' }, 200)
    if (!on) return; swiped = Date.now()
    if (dx < -70) { const was = get('search'); hist.drop(r.q); toast(`Removed “${r.q}”`, { label: 'Undo', go: () => put('search', was) }) }
    else if (dx > 70) { hist.pin(r); toast(r.pin ? 'Unpinned' : 'Pinned to the top') }
  }
  addEventListener('pointermove', mv); addEventListener('pointerup', up); addEventListener('pointercancel', up)
}
const Empty = memo(function Empty({ from, at, search, open }: { from: string[]; at: string; search: (t: string) => void; open: OpenIt }) {
  const { list } = useStore('search'), [edit, setEdit] = useState(false), [every, setEvery] = useState(false), l = hist.shown(list), some = every || edit ? l : l.slice(0, 4)
  const row = 'flex gap-2 overflow-x-auto overflow-y-hidden px-5 py-[5px] -my-[5px] [scrollbar-width:none]', h = 'px-5 text-[.875rem] leading-[normal] font-semibold text-muted'
  return <>
    {!!l.length && <section aria-label="Recent searches">
      <div className="flex items-center justify-between px-5"><h2 className="text-[.875rem] font-semibold text-muted">Recent</h2><span className="flex gap-4">{edit && <button type="button" className="min-h-11 text-[.875rem] font-semibold text-primary" onClick={hist.clear}>Clear all</button>}<button type="button" className="min-h-11 text-[.875rem] font-semibold text-primary" onClick={() => setEdit(!edit)}>{edit ? 'Done' : 'Edit'}</button></span></div>
      {some.map(r => <div key={r.q} className="flex items-center bg-bg pr-2 pl-5" onPointerDown={e => { if (!edit) swipe(e, r) }}>
        <button type="button" onClick={() => { if (Date.now() - swiped < 400) return; if (r.o) { mem.q = r.q; open(r.o, r.t ?? ''); mem.q = '' } else search(r.q) }} className="flex min-h-11 min-w-0 flex-1 items-center gap-2.5 text-[.96875rem]">
          <span className="text-muted"><Ic k="d" size={18} /></span><span className="min-w-0 flex-1 truncate">{r.q}</span>{r.t && <span className="max-w-[42%] flex-none truncate text-[.8125rem] text-muted">{r.t}</span>}{r.pin && !edit && <span className="text-muted"><Ic k="pin" size={16} /><span className="sr-only">Pinned</span></span>}</button>
        {edit && <><button type="button" className={`icb ${r.pin ? 'text-primary' : 'text-muted'}`} aria-label={`${r.pin ? 'Unpin' : 'Pin'} ${r.q}`} onClick={() => hist.pin(r)}><Ic k="pin" /></button><button type="button" className="icb" aria-label={`Remove ${r.q}`} onClick={() => hist.drop(r.q)}><Icon n="close" size={20} /></button></>}
      </div>)}
      {!every && !edit && l.length > 4 && <button type="button" className="mx-5 min-h-11 text-[.875rem] font-semibold text-primary" onClick={() => setEvery(true)}>See all {l.length}</button>}
    </section>}
    {!!from.length && <section className="flex flex-col gap-[10px]"><h2 className={h}>From {at}</h2><div className={row}>{from.map(t => <Idea key={t} go={() => search(t)}>{t}</Idea>)}</div></section>}
    <section className="flex flex-col gap-[10px]"><h2 className={h}>Try</h2><div className={row}>{TRY.map(([t, s, k]) => <Idea key={k} go={() => search(s)}>{t}<span>{k}</span></Idea>)}</div></section>
  </>
})
