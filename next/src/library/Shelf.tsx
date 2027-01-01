import { HERE, NOTYET, REAL } from '../switch/where'
import { useDeferredValue, useMemo, useState, type ReactNode } from 'react'
import type { Go } from '../App'
import { VERSIONS, bookName } from '../lib/bible'
import { menu, push } from '../lib/nav'
import { get, put, useStore } from '../lib/store'
import { New } from '../home/New'
import { Low } from '../read/low'
import { AddSheet, Adding, OwnCover, OwnSheet } from '../books/parts'
import { useBooks, type Book } from '../books/db'
import { toast } from '../ui/toast'
import { MenuButton } from '../menu/Button'
import { PRE } from './Classic'
import { Source } from './Commentary'
import gen from './gen.json'
import { MORE } from './more'
import { Badge, RowSave, SaveLine, useKeeps } from './kept'
import { useRead } from './last'
import { MyNotes, MyStudy } from './MyStudy'
import { Chips, Cover, Glyph, Row, useKept, useScroll } from './parts'
import { Tiles, isTile, tilesFor } from './Tiles'
import { TabsSq } from '../tabs/Square'
import { useAsk } from '../lib/ask'

type Lib = { id: string; title: string; type: string; sub: string; desc: string; cv?: string; kw?: string; init?: string; own?: Book }
const PAGE: Record<string, string> = { eph: 'library/rs/eph', deut: 'library/rs/deut', dbt: 'library/topics', strongs: 'library/words', easton: 'library/dict/ea', tynd: 'library/dict/ty', smith: 'library/dict/sm', isbe: 'library/dict/is' }
const COMM = new Set(gen.comms.map(c => c.id)), BIBLE = new Set(VERSIONS.map(v => v[0].toLowerCase()))
const ALL: Lib[] = [...(gen.lib as Lib[]).filter(l => BIBLE.has(l.id) || COMM.has(l.id) || PAGE[l.id]), ...PRE.map(p => ({ id: p.id, title: p.title, type: 'Classics', init: p.title.slice(0, 2), sub: p.author, desc: p.desc, kw: p.author }))]
type Tool = [name: string, about: string, icon: string, path: string, words: string]
const pages = (...l: string[]) => l.map((k): Tool => [MORE[k].t, MORE[k].s, MORE[k].icon, `library/${k}`, MORE[k].kw])
// in the live app's order: the pages with pictures (Tiles), then Look up
const TOOLS: Tool[] = [
  ...pages('people', 'events'), ['Maps and journeys', '23 maps, 66 journeys', 'map', 'library/maps', 'atlas places routes paul exodus abraham'], ...pages('things', 'gen', 'media'), ...pages('conc', 'used'),
  ['Dictionary', 'Greek and Hebrew', 'M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h11M9 8h6', 'library/words', 'strongs strong’s lexicon dictionary aramaic greek and hebrew'], ['Topics', 'Nave’s A–Z', 'M3 12V4h8l10 10-8 8zM8.900 8.500a1.400 1.400 0 1 1-2.800 0 1.400 1.400 0 0 1 2.800 0z', 'library/topics', 'naves topical people places'],
  ...pages('charts', 'letters', 'hcal', 'food', 'trivia'), ['Bible dictionary', 'Three dictionaries, A to Z', 'dict', 'library/dict/ty', 'tyndale easton smith people places words'], ['About the books', 'Author, date and message', 'intro', 'library/intro', 'introduction introductions bible books'],
]
// what the real Verbo has and the trial doesn't, so nobody looks for it in vain
const NOT = [...(gen.lib as Lib[]).filter(l => !ALL.some(x => x.id === l.id)).map(l => l.title)]
const KINDS = ['Bibles', 'Commentaries', 'Dictionaries', 'Classics', 'Research', 'Books', 'Documents'] as const, HEAD: Record<string, string> = { Books: 'Your books', Documents: 'Your documents' }
type Filter = 'All' | 'My study' | 'Tools' | typeof KINDS[number] | 'Saved'
const FILTERS: Filter[] = ['All', 'My study', 'Tools', ...KINDS, 'Saved']
const Cov = ({ l, t, short }: { l: Lib; t?: string; short?: string }) => l.own ? <OwnCover b={l.own} /> : <Cover id={l.id} title={t ?? l.title} short={short} />
const short = (l: Lib) => l.cv ?? l.title

const SEARCH = 'M18 11a7 7 0 1 1-14 0 7 7 0 0 1 14 0zM20 20l-3.500-3.500'

export function Shelf({ go }: { go: Go }) {
  const shelf = useStore('shelf'), place = useStore('place'), prefs = useStore('prefs'), [q, setQ] = useKept('lib:q', ''), dq = useDeferredValue(q).trim().toLowerCase(), [item, setItem] = useState<Lib | null>(null), sc = useScroll('shelf'), { books: mine, failed } = useBooks(), [adding, setAdding] = useState(false), read = useRead(), kept = useKeeps()
  const f: Filter = FILTERS.find(x => x === shelf.kind) ?? 'All', keep = (x: Partial<typeof shelf>) => put('shelf', { ...get('shelf'), ...x }), setF = (k: Filter) => { keep({ kind: k }); if (sc.current) sc.current.scrollTop = 0 }
  const LIBS = useMemo<Lib[]>(() => [...ALL, ...(mine ?? []).map(b => ({ id: b.id, title: b.title, type: b.kind, sub: b.sub, desc: b.desc, kw: `${b.author} ${b.fname}`, own: b }))], [mine]), saved = (l: Lib) => !!l.own || kept(l.id).on
  useAsk('libItem', id => { const l = LIBS.find(x => x.id === id); if (l) setItem(l) }) // a title found in Search opens its sheet
  const found = useMemo(() => LIBS.filter(x => !dq || `${x.title} ${x.sub} ${x.type} ${x.kw ?? ''}`.toLowerCase().includes(dq)), [LIBS, dq]), list = useMemo(() => {
    const rank = (id: string) => { const i = read.findIndex(r => r.id === id); return i < 0 ? 99 : i }, l = f === 'My study' || f === 'Tools' ? [] : found.filter(x => f === 'All' || f === 'Saved' || x.type === f)
    return shelf.title ? l.sort((a, b) => a.title.localeCompare(b.title)) : l.sort((a, b) => rank(a.id) - rank(b.id))
  }, [f, found, shelf.title, read]).filter(l => f !== 'Saved' || saved(l))
  const tool = f === 'All' || f === 'Tools', study = f === 'All' || f === 'My study', tools = tool ? TOOLS.filter(t => !isTile(t[0]) && (!dq || `${t[0]} ${t[1]} ${t[4]}`.toLowerCase().includes(dq))) : [], tiles = tool ? tilesFor(dq) : [], not = dq && tool ? NOT.filter(n => !isTile(n) && n.toLowerCase().includes(dq)) : [], shelves = f === 'All' && !dq
  const open = (l: Lib) => {
    setItem(null)
    if (BIBLE.has(l.id)) { put('prefs', { ...get('prefs'), ver: l.id.toUpperCase() }); toast(`Reading the ${l.title}`); go(get('place')) } else push(PAGE[l.id] ?? (COMM.has(l.id) ? `library/cm/${l.id}` : `library/bk/${l.id}`))
  }
  const say = (l: Lib) => l.own || kept(l.id).on ? 'saved on this phone' : kept(l.id).say.toLowerCase()
  const books = (l: Lib[], row = false): ReactNode => shelf.list
    ? <ul className="-mr-[14px] pb-[6px]">{l.map(x => { const k = kept(x.id), on = saved(x); return <li key={x.id} className="flex items-center"><button type="button" onClick={() => setItem(x)} className="flex min-h-[52px] min-w-0 flex-1 items-center gap-[14px] py-[10px] pr-[8px] leading-[normal] active:opacity-70"><span className="w-[52px] flex-none [&_.cov_.l]:hidden [&_.cov_.t]:hidden"><Cov l={x} /></span><span className="flex min-w-0 flex-col gap-[2px]"><span className="font-semibold">{x.title}</span><span className="text-[.8125rem] text-muted">{x.sub}</span><span className={`text-[max(11px,.78125rem)] ${on ? 'font-semibold text-ok' : 'text-muted'}`}>{x.own ? 'Saved' : k.say}</span></span></button><RowSave k={x.own ? { ...k, on: true } : k} title={x.title} more={() => setItem(x)} /></li> })}</ul>
    : <ul className={row ? 'row0 shelf relative -mx-[20px] flex gap-[14px] overflow-x-auto overflow-y-hidden px-[20px] pt-[4px] pb-[14px]' : 'mt-[18px] mb-[28px] grid grid-cols-2 gap-x-[20px] gap-y-[24px] sm:grid-cols-[repeat(auto-fill,minmax(160px,1fr))]'}>{l.map(x => <li key={x.id} className={row ? 'w-[108px] flex-none' : ''}>
      <div className="relative"><button type="button" tabIndex={-1} aria-hidden="true" onClick={() => setItem(x)} className="block w-full"><Cov l={x} short={short(x)} /></button>{!x.own && <Badge k={kept(x.id)} title={x.title} shelf={row} />}</div>
      <button type="button" onClick={() => setItem(x)} className="flex w-full flex-col gap-[3px] pt-[10px] leading-[normal]"><span className={`${row ? 'text-[.84375rem]' : 'text-[.875rem]'} leading-[1.25] font-semibold [overflow-wrap:anywhere]`}>{x.title}</span><span className="text-[max(11px,.78125rem)] text-muted">{x.sub}</span><span className="sr-only">{say(x)}</span></button></li>)}</ul>
  const H = ({ children }: { children: string }) => <h2 className="mt-[20px] mb-[10px] ml-[4px] text-[1.0625rem] leading-[normal] font-semibold">{children}</h2>, plain = 'relative flex min-h-[44px] items-center gap-[8px] leading-[normal]'
  const nothing = !list.length && !tools.length && !tiles.length && !not.length && !(study && (!dq || 'my study highlights bookmarks tags memory reading plan notes devotions'.includes(dq)))
  return (<>
    <div ref={sc} className="absolute inset-0 overflow-x-hidden overflow-y-auto">
      <div className="mx-auto px-[20px] pb-[84px] wm:max-w-[760px] wl:max-w-[1060px]">
        <div className="-mx-[10px] flex justify-between pt-[calc(6px+env(safe-area-inset-top))]"><MenuButton /><TabsSq /></div>
        <h1 className="mt-[4px] mb-[8px] font-serif text-[calc(30px*var(--tb))] leading-[normal] font-semibold">Library</h1>
        <button type="button" onClick={() => menu('offline')} className="-mt-[8px] mb-[2px] inline-flex min-h-[44px] items-center gap-[6px] text-[.84375rem] leading-[normal] font-medium active:opacity-70"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 18a5 5 0 0 1-.5-10A6 6 0 0 1 18 9a4.500 4.500 0 0 1-.5 9zM9.500 13l2 2 3.500-3.500" /></svg>{LIBS.filter(saved).length} on this phone</button>
        <div className="sticky top-0 z-5 -mx-[20px] -mt-[6px] bg-bg px-[16px] pt-[6px] pb-[4px]">
          <div className="flex min-h-[46px] items-center gap-[8px] rounded-[14px] bg-chip pr-[4px] pl-[12px] has-[input:focus-visible]:outline-3 has-[input:focus-visible]:outline-accent"><span className="text-muted"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={SEARCH} /></svg></span>
            <input type="search" value={q} onChange={e => setQ(e.target.value)} aria-label="Search your library" placeholder="Search your library" autoComplete="off" autoCorrect="off" className="min-h-[44px] min-w-0 flex-1 bg-transparent px-[2px] text-[max(16px,1rem)] outline-none placeholder:text-hint [&::-webkit-search-cancel-button]:hidden" />
            {q && <button type="button" className="icb" aria-label="Clear search" onPointerDown={e => e.preventDefault()} onClick={() => setQ('')}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" /></svg></button>}</div>
          <div className="mt-[12px] flex items-center gap-[8px]"><div className="min-w-0 flex-1 overflow-hidden leading-[normal] [margin-inline:-16px_0] [&>div]:w-full"><Chips name="Filter library" list={FILTERS.map(x => [x, x])} now={f} on={setF} className="px-[20px] py-[2px] wm:flex-wrap wm:gap-[6px] wm:overflow-visible wl:flex-wrap wl:gap-[6px] wl:overflow-visible wl:[&>button]:px-[10px]" /></div>
            <div data-slide role="group" aria-label="View" className="flex flex-none rounded-[12px] bg-chip p-[3px]">{([[false, 'M4.500 3h5A1.500 1.500 0 0 1 11 4.500v5A1.500 1.500 0 0 1 9.500 11h-5A1.500 1.500 0 0 1 3 9.500v-5A1.500 1.500 0 0 1 4.500 3zM14.500 3h5A1.500 1.500 0 0 1 21 4.500v5a1.500 1.500 0 0 1-1.500 1.500h-5A1.500 1.500 0 0 1 13 9.500v-5A1.500 1.500 0 0 1 14.500 3zM4.500 13h5a1.500 1.500 0 0 1 1.500 1.500v5A1.500 1.500 0 0 1 9.500 21h-5A1.500 1.500 0 0 1 3 19.500v-5A1.500 1.500 0 0 1 4.500 13zM14.500 13h5a1.500 1.500 0 0 1 1.500 1.500v5a1.500 1.500 0 0 1-1.500 1.500h-5a1.500 1.500 0 0 1-1.500-1.500v-5a1.500 1.500 0 0 1 1.500-1.500z', 'Cover view'], [true, 'M4 6h16M4 12h16M4 18h16', 'List view']] as const).map(([v, d, n]) => <button key={n} type="button" aria-label={n} aria-pressed={shelf.list === v} onClick={() => keep({ list: v })} className={`relative flex h-[32px] w-[40px] items-center justify-center rounded-[9px] after:absolute after:-inset-x-[2px] after:-inset-y-[6px] after:content-[''] ${shelf.list === v ? 'bg-surface text-primary shadow-[0_1px_3px_rgba(0,0,0,.2)]' : 'text-muted'}`}><svg width="18" height="18" viewBox="0 0 24 24" fill={v ? 'none' : 'currentColor'} stroke={v ? 'currentColor' : 'none'} strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d={d} /></svg></button>)}</div></div>
        </div>
        <div className="-mx-[4px]">
        <Adding again={() => setAdding(true)} />
        {failed && <p role="alert" className="card mt-3 p-4 text-[.9375rem]">Your own books couldn’t be opened. Close {HERE} and open it again.</p>}
        {study && <Part name="My study"><MyStudy q={dq} list={shelf.list} /></Part>}
        {f === 'My study' && !dq && <section aria-label="Continue"><H>Continue reading</H><div className="card divide-none px-4 py-1 wl:grid wl:grid-cols-2 wl:gap-x-6">
          <Row t={`${bookName(place.b, prefs.ver)} ${place.c}`} s={VERSIONS.find(v => v[0] === prefs.ver)?.[1]} onClick={() => go(get('place'))} lead={<span className="w-8 flex-none [&_.cov_.l]:hidden [&_.cov_.t]:hidden"><Cover id={prefs.ver.toLowerCase()} title="Bible" /></span>} />
          {read.slice(0, 3).map(r => { const l = LIBS.find(x => x.id === r.id); return l && <Row key={r.k} t={r.title} s={r.sub} onClick={() => push(r.to)} lead={<span className="w-8 flex-none [&_.cov_.l]:hidden [&_.cov_.t]:hidden"><Cov l={l} /></span>} /> })}
        </div></section>}
        {f === 'My study' && !dq && <Mine />}
        {(f === 'My study' || (f === 'All' && dq.length > 1)) && <MyNotes q={dq} />}
        {!!tiles.length && <section aria-label="Explore"><H>Explore</H><Tiles tools={TOOLS} q={dq} list={shelf.list} /></section>}
        {!!tools.length && <section aria-label="Study tools"><H>Look up</H><div className="card grid grid-cols-2 gap-x-[8px] py-[4px] leading-[normal] txl:grid-cols-1 wl:grid-cols-4">{tools.map(t => <button key={t[0]} type="button" onClick={() => push(t[3])} className="flex min-h-[64px] items-center gap-[10px] py-[10px] pr-[6px] pl-[14px] active:opacity-70"><span className="text-primary"><Glyph n={t[2]} /></span><span className="min-w-0"><span className="block text-[.875rem] font-semibold">{t[0]}</span><span className="block text-[.8125rem] text-muted">{t[1]}</span></span></button>)}</div></section>}
        {!!list.length && <div className={`${plain} mt-[10px] ml-[4px]`}>{f === 'All' && <h2 className="text-[1.0625rem] font-semibold">Books</h2>}<span role="status" className="text-[.8125rem] text-muted">{list.length}{f === 'All' ? '' : list.length === 1 ? ' item' : ' items'}</span><button type="button" onClick={() => keep({ title: !shelf.title })} aria-label={`Sort: ${shelf.title ? 'Title' : 'Recent'}, change order`} className="ml-auto min-h-[44px] pr-[4px] pl-[12px] text-[.8125rem] text-muted">Sort: <b className="font-semibold text-ink">{shelf.title ? 'Title' : 'Recent'}</b> ▾</button></div>}
        <div className="px-[4px]">{shelves ? KINDS.filter(k => list.some(x => x.type === k)).map(k => { const l = list.filter(x => x.type === k), h = HEAD[k] ?? k; return <section key={k} aria-label={h}><div className="mt-[8px] mb-[4px] flex min-h-[44px] items-center gap-[8px] leading-[normal]"><h3 className="text-[.9375rem] font-semibold">{h}</h3><span className="text-[.8125rem] text-muted">{l.length}</span>{!shelf.list && l.length > 3 && <button type="button" onClick={() => setF(k)} aria-label={`See all ${h}`} className="ml-auto min-h-[44px] pl-[10px] text-[.875rem] font-semibold text-primary">See all</button>}</div>{books(l, true)}</section> }) : books(list)}</div>
        {nothing && <div role="status" className="px-[8px] py-[36px] text-center leading-[normal]"><p className="text-[1.0625rem] font-semibold">Nothing found</p><p className="mt-[6px] text-[.9375rem] text-muted">{dq ? 'Try another word, or choose All.' : 'Tap Add a file to add one of your own.'}</p></div>}
        {!!not.length && <div className="card mt-5 p-4 text-[.9375rem]"><p className="font-semibold">Not {NOTYET}</p><p className="mt-1 text-ink2">{not.join(', ')}. You’ll find {not.length === 1 ? 'it' : 'them'} in the {REAL}.</p></div>}
        {!dq && tool && NOT.some(n => !isTile(n)) && <div className="card mt-6 p-4 text-[.875rem] leading-relaxed"><p className="font-semibold">Not {NOTYET}</p><p className="mt-1 text-ink2">{NOT.filter(n => !isTile(n)).join(', ')}. They are in the {REAL}.</p></div>}
        </div>
      </div>
    </div>
      <New more={[{ k: 'file', name: 'Add a file', icon: <path d="M12 16V5m0 0L8 9m4-4 4 4M5 19h14" />, go: () => setAdding(true) }]} />
      {adding && <AddSheet onClose={() => setAdding(false)} />}
      {item?.own && <OwnSheet b={item.own} onClose={() => setItem(null)} />}
      {item && !item.own && <Low name={item.title} bare body="" onClose={() => setItem(null)}><div className="flex flex-col gap-[12px] px-[20px] pb-[24px]">
        <div className="flex items-center gap-[14px]"><span aria-hidden="true" className="flex h-[60px] w-[60px] flex-none items-center justify-center rounded-[14px] bg-tint font-serif text-[1.125rem] font-bold text-primary">{item.init ?? item.title.replace(/^The /, '')[0]}</span><div><p className="font-serif text-[1.25rem] font-semibold">{item.title}</p><p className="mt-[2px] text-[.875rem] text-muted">{item.sub}</p></div></div>
        <p className="text-[.9375rem] leading-[1.55] text-ink2">{item.desc}</p><SaveLine k={kept(item.id)} title={item.title} open={item.id === 'isbe' && !kept('isbe').on ? undefined : () => open(item)} note={item.id === 'isbe' ? 'Save it first. It takes about 9.5 MB, and you can remove it again in Offline and backup.' : undefined} /><div className="text-[max(11px,.75rem)] leading-[1.45] text-muted"><Source id={item.id} /></div></div></Low>}
  </>)
}
// a part with a heading; one that has nothing to show for these words says nothing
function Part({ name, children }: { name: string; children: ReactNode }) { return <section aria-label={name} className="[&:not(:has(>:nth-child(2)))]:hidden"><h2 className="mt-[12px] mb-[10px] ml-[4px] text-[1.0625rem] leading-[normal] font-semibold">{name}</h2>{children}</section> }

// Your marks: bookmarks, tags, marks in books and videos (src/marks/)
function Mine() {
  const M = useStore('marks'), m = Object.keys(M.bm).length, t = Object.keys(M.tags).length, b = useStore('bookhl').list.length + useStore('bookbm').list.length, v = useStore('videos').list.length
  const n = (k: number, one: string, more = one + 's') => k ? `${k} ${k === 1 ? one : more}` : ''
  return <section aria-label="Your marks"><div className="card mt-5 px-4 py-1"><Row t="Your marks" s={[n(m, 'bookmark'), n(t, 'tagged verse'), n(b, 'mark in books', 'marks in books'), n(v, 'video')].filter(Boolean).join(' · ') || 'Bookmarks, tags, marks in books and videos'} onClick={() => push('library/marks')} lead={<span className="flex h-9 w-9 flex-none items-center justify-center rounded-[10px] bg-chip"><Glyph n="tag" size={20} /></span>} /></div></section>
}
