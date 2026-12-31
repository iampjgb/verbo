import { useDeferredValue, useMemo, useState, type ReactNode } from 'react'
import type { Go } from '../App'
import { VERSIONS, bookName } from '../lib/bible'
import { push } from '../lib/nav'
import { get, put, useStore } from '../lib/store'
import { Icon } from '../ui/Icon'
import { Sheet } from '../ui/Sheet'
import { AddSheet, Adding, OwnCover, OwnSheet } from '../books/parts'
import { useBooks, type Book } from '../books/db'
import { MenuButton } from '../menu/Button'
import { PRE } from './Classic'
import { Source } from './Commentary'
import gen from './gen.json'
import { Chips, Cover, Find, Glyph, Row, useKept, useScroll } from './parts'
import { TabsSq } from '../tabs/Square'

type Lib = { id: string; title: string; type: string; sub: string; desc: string; cv?: string; kw?: string; init?: string; own?: Book }
const PAGE: Record<string, string> = { strongs: 'library/words', easton: 'library/dict/ea', tynd: 'library/dict/ty', smith: 'library/dict/sm' }
const COMM = new Set(gen.comms.map(c => c.id)), BIBLE = new Set(VERSIONS.map(v => v[0].toLowerCase()))
const ALL: Lib[] = [...(gen.lib as Lib[]).filter(l => BIBLE.has(l.id) || COMM.has(l.id) || PAGE[l.id]), ...PRE.map(p => ({ id: p.id, title: p.title, type: 'Classics', sub: `Classic · ${p.author}`, desc: p.desc, kw: p.author }))]
const TOOLS: [string, string, string, string, string][] = [
  ['Bible dictionary', 'Three dictionaries, A to Z', 'dict', 'library/dict/ty', 'tyndale easton smith people places words'], ['Greek and Hebrew', 'Every word, with its meaning', 'aa', 'library/words', 'strongs strong’s lexicon dictionary aramaic'],
  ['Topics', 'Nave’s, A to Z', 'tag', 'library/topics', 'naves topical people places'], ['Maps and journeys', '23 maps, 66 journeys', 'map', 'library/maps', 'atlas places routes paul exodus abraham'], ['About the books', 'Author, date and message', 'intro', 'library/intro', 'introduction introductions bible books'],
]
// what the real Verbo has and the trial doesn't, so nobody looks for it in vain
const NOT = [...(gen.lib as Lib[]).filter(l => !ALL.some(x => x.id === l.id)).map(l => l.title), 'People and places', 'Events', 'Things', 'Genealogy', 'Media', 'Concordance', 'Most used words', 'Study charts', 'Hebrew and Greek letters', 'Hebrew calendar', 'Food in the Bible', 'Bible trivia']
const KINDS = ['Bibles', 'Commentaries', 'Dictionaries', 'Classics', 'Books', 'Documents'] as const, HEAD: Record<string, string> = { Books: 'Your books', Documents: 'Your documents' }
type Filter = 'All' | 'Study tools' | typeof KINDS[number]
const FILTERS: Filter[] = ['All', 'Study tools', ...KINDS]
const Cov = ({ l, t, short }: { l: Lib; t?: string; short?: string }) => l.own ? <OwnCover b={l.own} /> : <Cover id={l.id} title={t ?? l.title} short={short} />
const short = (l: Lib) => l.cv ?? l.title

export function Shelf({ go }: { go: Go }) {
  const shelf = useStore('shelf'), place = useStore('place'), prefs = useStore('prefs'), [q, setQ] = useKept('lib:q', ''), dq = useDeferredValue(q).trim().toLowerCase(), [f, setF] = useKept<Filter>('lib:f', 'All'), [item, setItem] = useState<Lib | null>(null), sc = useScroll('shelf'), { books: mine, failed } = useBooks(), [adding, setAdding] = useState(false)
  const LIBS = useMemo<Lib[]>(() => [...ALL, ...(mine ?? []).map(b => ({ id: b.id, title: b.title, type: b.kind, sub: b.sub, desc: b.desc, kw: `${b.author} ${b.fname}`, own: b }))], [mine]), byId = (id: string) => LIBS.find(l => l.id === id)
  const read = useMemo(() => Object.entries(shelf.places).sort((a, b) => b[1].at - a[1].at).flatMap(([k, p]) => { const m = /^cm-([a-z]+)-(\d+)$/.exec(k), l = byId(m ? m[1] : k); return l ? [{ k, p, l, to: m ? `library/cm/${m[1]}/${m[2]}/at` : l.own ? `library/own/${k}` : `library/bk/${k}` }] : [] }), [shelf.places, LIBS])
  const list = useMemo(() => {
    const rank = (id: string) => { const i = read.findIndex(r => r.l.id === id); return i < 0 ? 99 : i }, l = LIBS.filter(x => (f === 'All' || x.type === f) && (!dq || `${x.title} ${x.sub} ${x.type} ${x.kw ?? ''}`.toLowerCase().includes(dq)))
    return shelf.title ? l.sort((a, b) => a.title.localeCompare(b.title)) : l.sort((a, b) => rank(a.id) - rank(b.id))
  }, [f, dq, shelf.title, read, LIBS])
  const tools = f === 'All' || f === 'Study tools' ? TOOLS.filter(t => !dq || `${t[0]} ${t[1]} ${t[4]}`.toLowerCase().includes(dq)) : [], not = dq ? NOT.filter(n => n.toLowerCase().includes(dq)) : []
  const keep = (x: Partial<typeof shelf>) => put('shelf', { ...get('shelf'), ...x }), shelves = f === 'All' && !dq
  const open = (l: Lib) => {
    setItem(null)
    if (BIBLE.has(l.id)) { put('prefs', { ...get('prefs'), ver: l.id.toUpperCase() }); go(get('place')) } else push(PAGE[l.id] ?? (COMM.has(l.id) ? `library/cm/${l.id}` : `library/bk/${l.id}`))
  }
  const books = (l: Lib[], row = false): ReactNode => shelf.list
    ? <ul className={row ? '' : 'mt-1'}>{l.map(x => <li key={x.id}><Row t={x.title} s={x.sub} onClick={() => setItem(x)} lead={<span className="w-9 flex-none [&_.cov_.l]:hidden [&_.cov_.t]:hidden"><Cov l={x} /></span>} /></li>)}</ul>
    : <ul className={row ? 'row0 shelf relative -mx-5 flex gap-3.5 overflow-x-auto overflow-y-hidden px-5 pt-1 pb-3.5' : 'mt-3 grid grid-cols-2 gap-x-5 gap-y-6 sm:grid-cols-[repeat(auto-fill,minmax(160px,1fr))]'}>{l.map(x => <li key={x.id} className={row ? 'w-27 flex-none' : ''}><button type="button" onClick={() => setItem(x)} className="block w-full"><Cov l={x} short={short(x)} />{row ? <span className="sr-only">{x.title}, {x.sub}</span> : <><span className="mt-2.5 block text-[.875rem] leading-snug font-semibold">{x.title}</span><span className="block text-[.8125rem] text-muted">{x.sub}</span></>}</button></li>)}</ul>
  const H = ({ children, n, all }: { children: string; n?: number; all?: () => void }) => <div className="mt-5 flex min-h-11 items-center gap-2"><h2 className="text-[1.0625rem] font-semibold">{children}</h2>{n !== undefined && <span className="text-[.8125rem] text-muted">{n}</span>}{all && <button type="button" onClick={all} aria-label={`See all ${children}`} className="ml-auto min-h-11 px-1 text-[.875rem] font-medium">See all</button>}</div>
  return (<>
    <div ref={sc} className="absolute inset-0 overflow-x-hidden overflow-y-auto">
      <div className="mx-auto max-w-135 px-5 pb-28 lg:max-w-250">
        <div className="-mx-2.5 flex justify-between pt-[calc(6px+env(safe-area-inset-top))]"><MenuButton /><TabsSq /></div>
        <h1 className="pt-1 pb-3 font-serif text-[1.875rem] leading-tight font-semibold">Library</h1>
        <div className="sticky top-0 z-5 -mx-5 bg-bg px-5 pt-1 pb-2">
          <Find q={q} set={setQ} hint="Search your library" />
          <div className="mt-2 flex items-center gap-2"><div className="min-w-0 flex-1 overflow-hidden px-5 [margin-inline:-20px_0]"><Chips name="Kind" list={FILTERS.filter(x => !HEAD[x] || x === f || mine?.some(b => b.kind === x)).map(x => [x, HEAD[x] ?? x])} now={f} on={setF} /></div>
            <div role="group" aria-label="View" className="flex flex-none rounded-[14px] bg-chip p-0.5">{([[false, 'grid', 'Cover view'], [true, 'list', 'List view']] as const).map(([v, g, n]) => <button key={g} type="button" aria-label={n} aria-pressed={shelf.list === v} onClick={() => keep({ list: v })} className={`flex h-11 w-11 items-center justify-center rounded-xl ${shelf.list === v ? 'bg-surface shadow-1' : ''}`}><Glyph n={g} size={20} /></button>)}</div></div>
        </div>
        <Adding again={() => setAdding(true)} />
        {failed && <p role="alert" className="card mt-3 p-4 text-[.9375rem]">Your own books couldn’t be opened. Close the trial and open it again.</p>}
        {shelves && <section aria-label="Continue"><H>Continue</H><div className="card divide-none px-4 py-1 lg:grid lg:grid-cols-2 lg:gap-x-6">
          <Row t={`${bookName(place.b, prefs.ver)} ${place.c}`} s={VERSIONS.find(v => v[0] === prefs.ver)?.[1]} onClick={() => go(get('place'))} lead={<span className="w-8 flex-none [&_.cov_.l]:hidden [&_.cov_.t]:hidden"><Cover id={prefs.ver.toLowerCase()} title="Bible" /></span>} />
          {read.slice(0, 3).map(r => <Row key={r.k} t={r.l.title} s={[r.p.n, r.p.p ? `${r.p.p}%` : ''].filter(Boolean).join(' · ')} onClick={() => push(r.to)} lead={<span className="w-8 flex-none [&_.cov_.l]:hidden [&_.cov_.t]:hidden"><Cov l={r.l} /></span>} />)}
        </div></section>}
        {shelves && <Mine />}
        {!!tools.length && <section aria-label="Study tools"><H>Study tools</H><div className="card grid grid-cols-1 gap-x-3 px-4 py-1.5 min-[360px]:grid-cols-2 lg:grid-cols-4">{tools.map(t => <button key={t[0]} type="button" onClick={() => push(t[3])} className="flex min-h-16 items-center gap-2.5 py-2"><Glyph n={t[2]} /><span className="min-w-0"><span className="block text-[.9375rem] leading-tight font-semibold">{t[0]}</span><span className="block text-[.8125rem] leading-snug text-muted">{t[1]}</span></span></button>)}</div></section>}
        {f !== 'Study tools' && !!list.length && <div className="mt-5 flex min-h-11 items-center"><h2 className="text-[1.0625rem] font-semibold">{f === 'All' ? 'Books' : HEAD[f] ?? f}</h2><span role="status" className="ml-2 text-[.8125rem] text-muted">{list.length}</span><button type="button" onClick={() => keep({ title: !shelf.title })} aria-label={`Sort: ${shelf.title ? 'Title' : 'Recent'}, change order`} className="ml-auto min-h-11 text-[.8125rem]">Sort: <b className="font-semibold">{shelf.title ? 'Title' : 'Recent'}</b></button></div>}
        {f !== 'Study tools' && (shelves ? KINDS.filter(k => list.some(x => x.type === k)).map(k => { const l = list.filter(x => x.type === k), h = HEAD[k] ?? k; return <section key={k} aria-label={h}><div className="-mt-3"><H n={l.length} all={() => { if (HEAD[k]) push('library/own'); else { setF(k); sc.current!.scrollTop = 0 } }}>{h}</H></div>{books(l, true)}</section> }) : books(list))}
        {!!dq && !list.length && !tools.length && !not.length && <p role="status" className="py-6 text-muted">Nothing here matches “{q.trim()}”.</p>}
        {!!not.length && <div className="card mt-5 p-4 text-[.9375rem]"><p className="font-semibold">Not in this trial yet</p><p className="mt-1 text-ink2">{not.join(', ')}. You’ll find {not.length === 1 ? 'it' : 'them'} in the real Verbo.</p></div>}
        {!dq && (f === 'All' || f === 'Study tools') && <div className="card mt-6 p-4 text-[.875rem] leading-relaxed"><p className="font-semibold">Not in this trial yet</p><p className="mt-1 text-ink2">{NOT.join(', ')}. They are in the real Verbo.</p></div>}
      </div>
    </div>
      <button type="button" aria-label="Add a book or file" onClick={() => setAdding(true)} className="absolute right-5 bottom-5 z-10 flex h-15 w-15 items-center justify-center rounded-full bg-primary text-on-primary shadow-p"><Icon n="plus" size={26} /></button>
      {adding && <AddSheet onClose={() => setAdding(false)} />}
      {item?.own && <OwnSheet b={item.own} onClose={() => setItem(null)} />}
      {item && !item.own && <Sheet title={item.title} onClose={() => setItem(null)}><div className="flex flex-col gap-3 text-[.9375rem] leading-relaxed"><div className="flex items-center gap-4"><span className="w-16 flex-none [&_.cov_.l]:hidden [&_.cov_.t]:hidden"><Cover id={item.id} title={item.title} /></span><p className="text-muted">{item.sub}</p></div><p>{item.desc}</p><button type="button" className="btn self-start bg-primary px-6 text-on-primary" onClick={() => open(item)}><Icon n="read" size={20} />Open</button><div className="text-[.8125rem] leading-relaxed text-muted"><Source id={item.id} /></div></div></Sheet>}
  </>)
}

// Your marks: bookmarks, tags, marks in books and videos (src/marks/)
function Mine() {
  const m = Object.keys(useStore('marks')).length, t = Object.keys(useStore('vtags')).length, b = useStore('bookhl').list.length + useStore('bookbm').list.length, v = useStore('videos').list.length
  const n = (k: number, one: string, more = one + 's') => k ? `${k} ${k === 1 ? one : more}` : ''
  return <section aria-label="Your marks"><div className="card mt-5 px-4 py-1"><Row t="Your marks" s={[n(m, 'bookmark'), n(t, 'tagged verse'), n(b, 'mark in books', 'marks in books'), n(v, 'video')].filter(Boolean).join(' · ') || 'Bookmarks, tags, marks in books and videos'} onClick={() => push('library/marks')} lead={<span className="flex h-9 w-9 flex-none items-center justify-center rounded-[10px] bg-chip"><Glyph n="tag" size={20} /></span>} /></div></section>
}
