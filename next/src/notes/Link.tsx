import { useDeferredValue, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { refKey, textFile, verses } from '../lib/bible'
import { useData } from '../lib/data'
import { peek, type At } from '../lib/nav'
import { get, small, useStore } from '../lib/store'
import { ATLAS, mapOf, thumb, useAtlas } from '../maps/atlas'
import { V3 } from '../lib/data'
import { ask, borrow, useSearch } from '../search/client'
import { useMine } from '../search/mine'
import type { Row as Found, Scope } from '../search/types'
import type { Seg } from '../search/text'
import { useEnts } from '../study/data'
import { useFile } from '../lib/files'
import { Icon } from '../ui/Icon'
import { Sheet } from '../ui/Sheet'
import { toast } from '../ui/toast'
import { doc } from './plain'
import { isDev, useNotes, type Note } from './db'
import { flat, pageOf, parts, search, secName, useAllTomes, useShelf, useTome, type BookHit, type Shelf, type Tome } from './shelf'
import { scan, VMAP } from './refs'
import { esc } from './tpl'

// Add a link (the live app's nedLk and nedLp): one search over everything, in Search's order. Every row puts a link where the cursor was, with its card open.
// A book asks for the paragraph first.
type It = { k: 'v'; r: string; t: string; ty: string } | { k: 'e'; id: string; t: string; ty: string } | { k: 't'; ti: number; t: string; ty: string } | { k: 'w'; key: string; t: string; ty: string } | { k: 'm' | 'n'; id: string; t: string; ty: string } | { k: 'b'; w: string; sec: number; pi: number; t: string; pg: string; ty: string }
type G = 'bible' | 'people' | 'places' | 'maps' | 'events' | 'topics' | 'ow' | 'heads' | 'books' | 'notes'
type R = { it: It; aria: string; top: string; kind?: string; sub?: string; seg?: Seg[]; pic?: string; book?: boolean }
const P: Record<G, string> = {
  bible: 'M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h11', people: 'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c1-4 4-6 8-6s7 2 8 6', places: 'M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5', maps: 'M9 4 3 6v14l6-2 6 2 6-2V4l-6 2zM9 4v14M15 6v14',
  events: 'M5 5h14v15H5zM5 10h14M9 3v4M15 3v4', topics: 'M3 12V4h8l10 10-8 8zM7.5 7.5h.01', ow: 'M4 19l5-14 5 14M6 14h6M15 13a3 3 0 1 1 6 0v6M21 16h-4a2 2 0 0 0 0 4h4', heads: 'M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01', books: 'M4 4h5v16H4zM10 4h5v16h-5zM16 5l4 1-3 14-4-1z', notes: 'M5 4h10l4 4v12H5zM15 4v4h4M8 12h8M8 16h5',
}
const COL: Record<G, string> = { bible: 'var(--ref)', people: 'var(--primary)', places: 'var(--ent)', maps: '#3A7CA5', events: 'var(--link)', topics: 'var(--word)', ow: '#7A52B3', heads: '#B0782A', books: '#9A6B38', notes: '#2F8A5B' }
const NAME: [G, string, number][] = [['bible', 'Bible', 3], ['people', 'People', 3], ['places', 'Places', 3], ['maps', 'Maps and journeys', 2], ['events', 'Events', 2], ['topics', 'Topics', 3], ['ow', 'Original words', 3], ['heads', 'Headings', 3], ['books', 'Your books', 3], ['notes', 'Notes', 3]]
const of = (it: It): G => it.k === 'v' ? 'bible' : it.k === 'e' ? it.ty === 'Place' ? 'places' : it.ty === 'Event' ? 'events' : 'people' : it.k === 't' ? 'topics' : it.k === 'w' ? 'ow' : it.k === 'm' ? 'maps' : it.k === 'n' ? 'notes' : 'books'
const num = (n: number) => n.toLocaleString('en-US'), bare = (t: string) => t.replace(/\s*\([^)]*\)\s*$/, ''), cut = (t: string, n: number) => t.length > n ? t.slice(0, n - 1).replace(/\s+\S*$/, '') + '…' : t
const Tile = ({ g }: { g: G }) => <span aria-hidden="true" style={{ color: COL[g], background: `color-mix(in srgb,${COL[g]} 15%,var(--surface))` }} className="flex h-[30px] w-[30px] flex-none items-center justify-center rounded-[9px]"><Gl g={g} size={18} w={2.1} /></span>
const Gl = ({ g, size, w }: { g: G; size: number; w: number }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={P[g]} /></svg>
const Hits = ({ seg }: { seg: Seg[] }) => <>{seg.map(([t, m], i) => m ? <mark key={i} className="rounded-[3px] bg-[var(--uhl,rgba(255,214,102,.55))] text-inherit">{t}</mark> : t)}</>
const PILL = 'btn min-h-[44px] px-[18px] text-[.90625rem]', LINE = 'outline-offset-[-3px] focus-visible:outline-3 focus-visible:outline-accent'

// ---------- the links added last
type Rec = It & { u: string }
const recent = (): Rec[] => { try { const a = JSON.parse(small('link-recent') ?? '[]') as unknown; return Array.isArray(a) ? a.filter((x): x is Rec => !!x && typeof x === 'object' && 'vetwmnb'.includes(String((x as Rec).k)) && typeof (x as Rec).t === 'string') : [] } catch { return [] } }
function keepLast(it: It) { const u = it.k + ':' + ('id' in it ? it.id : 'r' in it ? it.r : 'key' in it ? it.key : 'ti' in it ? it.ti : it.w + '/' + it.sec); small('link-recent', JSON.stringify([{ ...it, u }, ...recent().filter(x => x.u !== u)].slice(0, 12))) }

// ---------- what goes in the note, written as the live app writes it
const svg = (d: string) => `<svg class="ic" width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`
const MAP = svg('<path d="M9 4 3 6.5v13.5L9 17.5l6 2.500 6-2.500V4l-6 2.500z"></path><path d="M9 4v13.500M15 6.500V20"></path>'), FILE = svg('<path d="M6 3h8l5 5v13H6zM14 3v5h5"></path>'), BOOK = svg('<path d="M4 5.500A2 2 0 0 1 6 4h5v16H6a2 2 0 0 0-2 1.500zM20 5.500A2 2 0 0 0 18 4h-5v16h5a2 2 0 0 1 2 1.500z"></path>')
export function linkHtml(it: It, q = ''): string {
  const t = esc(it.t)
  return it.k === 'v' ? `<span class="ref" data-r="${esc(it.r)}" data-open="1">${t}</span>` : it.k === 'e' ? `<span class="ent" data-name="${t}" data-id="${esc(it.id)}" data-open="1">${t}</span>`
    : it.k === 't' ? `<span class="topic" data-t="${esc(it.t.toLowerCase())}" data-ti="${it.ti}" data-name="${t}" data-open="1">${t}</span>` : it.k === 'w' ? `<span class="word" data-k="${esc(it.key)}" data-name="${t}" data-open="1">${t}</span>`
    : it.k === 'b' ? `<span class="blink" contenteditable="false" data-kind="book" data-w="${esc(it.w)}" data-sec="${it.sec}" data-q="${esc(q)}" data-pg="${it.pg}" role="link" tabindex="0" data-open="1">${BOOK}${t}${it.pg ? `<span class="pg"> · p. ${it.pg}</span>` : ''}</span>`
    : `<span class="blink" contenteditable="false" data-kind="${it.k === 'm' ? 'map' : 'note'}" data-id="${esc(it.id)}" role="link" tabindex="0" data-open="1">${it.k === 'm' ? MAP : FILE}${t}</span>`
}

type Para = { w: string; sec: number | null; pi: number }
export function LinkSheet({ note, work, put, onClose }: { note: string; work?: string; put: (html: string) => void; onClose: () => void }) {
  const [q, setQ] = useState(''), [qr, setQr] = useState(''), [f, setF] = useState<'all' | 'this' | G>('all'), [open, setOpen] = useState<Record<string, true>>({}), [para, setPara] = useState<Para | null>(null)
  const { ver } = useStore('prefs'), { A } = useSearch(), { E } = useEnts(), AT = useAtlas(), box = useRef<HTMLDivElement>(null), gone = useRef(false), rec = useMemo(recent, [])
  useFile(ATLAS); useData<number[][]>(VMAP); useMine()
  const shelf = useShelf(), hasQ = flat(q).length >= 2, rq = flat(qr).length >= 2 ? flat(qr) : '', tomes = useAllTomes(shelf, hasQ)
  useEffect(() => borrow(), []) // Search has its own words back when this closes
  useEffect(() => { const t = setTimeout(() => setQr(q), 250); return () => clearTimeout(t) }, [q])
  const scope: Scope = f === 'all' || f === 'this' || f === 'books' ? 'all' : f
  useEffect(() => { if (rq) ask({ q: rq, ver, sv: null, range: 'all', sort: 'best', scope, sug: false }) }, [rq, ver, scope])
  const S = rq && A?.q === rq ? A : null, last = useRef(S); if (S) last.current = S; const X = rq && hasQ ? S ?? last.current : null // the last results stay while the next ones are looked for
  const add = (it: It) => { if (it.k === 'b') return setPara({ w: it.w, sec: it.sec, pi: it.pi }); keepLast(it); gone.current = true; put(linkHtml(it)) }

  const deep = useDeferredValue(rq), { rows: all } = useNotes(), mine = useMemo(() => deep ? inNotes((all ?? []).filter(x => !x.gone && x.id !== note).map(x => x.n), deep.toLowerCase()) : [], [all, deep, note]), hits = useMemo(() => search(f === 'this' && work ? tomes.filter(t => t.id === work) : tomes, deep), [deep, tomes.length, f === 'this', work]) // eslint-disable-line
  const ref = useMemo(() => hasQ ? scan(q).find(h => h.i <= 2) : undefined, [q, hasQ]); useFile(ref ? textFile(ver, ref.b) : null)
  const said = ref ? verses(ver, ref.b, ref.c)?.[(ref.v ?? 1) - 1] ?? '' : ''
  const groups = useMemo(() => {
    if (!X) return []
    const g = (k: G) => X.groups.find(x => x.k === k), ent = (r: Found): R => { const ty = r.id.startsWith('fl') ? 'Place' : r.id.startsWith('fe') ? 'Event' : 'Person', t = bare(r.name); return { it: { k: 'e', id: r.id, t, ty }, aria: `Add a link to ${t}, ${ty}`, top: t, kind: ty, sub: r.sub !== ty ? r.sub : '' } }
    const rows: Record<G, R[]> = {
      bible: X.orig ? [] : X.verses.map(v => { const r = refKey(v.b, v.c, v.v); return { it: { k: 'v', r, t: r, ty: 'Verse' }, aria: `Add a link to ${r}`, top: v.ref, seg: close(v.seg) } }),
      people: g('people')?.rows.map(ent) ?? [], places: g('places')?.rows.map(ent) ?? [], events: g('events')?.rows.map(ent) ?? [],
      maps: g('maps')?.rows.map(r => { const id = r.id.slice(1), m = mapOf(AT, id); return { it: { k: 'm', id, t: r.name, ty: 'Map' }, aria: `Add a link to the map ${r.name}`, top: r.name, kind: 'Map', sub: r.sub, pic: thumb(m?.jid ?? id) } }) ?? [],
      topics: g('topics')?.rows.map(r => ({ it: { k: 't', ti: +r.id.slice(1), t: r.name, ty: 'Topic' }, aria: `Add a link to the topic ${r.name}`, top: r.name, kind: 'Nave’s topic', sub: r.sub })) ?? [],
      ow: g('ow')?.rows.flatMap((r): R[] => { const key = /[GH]\d+\w*$/.exec(r.id)?.[0]; if (!key) return []; const ty = key[0] === 'H' ? 'Hebrew word' : 'Greek word'; return [{ it: { k: 'w', key, t: r.name, ty }, aria: `Add a link to ${r.name}, ${ty}`, top: r.name, kind: r.tag, sub: r.sub }] }) ?? [],
      heads: g('heads')?.rows.map(r => ({ it: { k: 'v', r: r.sub, t: r.sub, ty: 'Verse' }, aria: `Add a link to ${r.sub}, ${r.name}`, top: r.name, kind: '', sub: r.sub })) ?? [],
      books: hits.slice(0, 60).map(h => { const pg = pageOf(h.w, h.sec, h.t.slice(0, 40)); return { it: { k: 'b', w: h.w.id, sec: h.sec, pi: h.pi, t: h.w.title, pg: '', ty: 'Book' }, aria: `Link a paragraph from ${h.w.title}`, top: `${h.w.title} · ${secName(h.w, h.sec)}${pg ? ` · p. ${pg}` : ''}`, book: true, seg: near(h) } }),
      notes: mine,
    }
    // people, places and events: as many as there are rows for, as in the live app
    return NAME.map(([k, name, lim]) => ({ k, name, lim, rows: rows[k], n: k === 'books' ? hits.length : /^(notes|people|places|events)$/.test(k) ? rows[k].length : k === 'bible' && X.orig ? 0 : g(k)?.n ?? 0 }))
  }, [X, hits, note, AT, mine])
  // an exact name stands above the rest, as in Search
  const ql = rq.toLowerCase(), best = X && f === 'all' ? groups.filter(g => g.k === 'people' || g.k === 'places' || g.k === 'events').flatMap(g => g.rows).find(r => r.top.toLowerCase() === ql) : undefined, B = best?.it.k === 'e' ? best.it : null, bn = B ? E?.get(B.id)?.count ?? 0 : 0
  const on = groups.filter(g => g.n > 0), top = () => requestAnimationFrame(() => { const s = box.current?.closest('dialog')?.querySelector('.overflow-y-auto'); if (s) s.scrollTop = 0 }), to = (k: typeof f) => { setF(k); setOpen({}); top() }
  const chips = X && (on.length || f !== 'all') ? [['all', 'All'] as const, ...(work ? [['this', 'This book'] as const] : []), ...groups.filter(g => g.n || f === g.k).map(g => [g.k, `${g.name} ${num(g.n)}`] as const)] : []
  const shown = groups.filter(g => g.n > 0 && (f === 'all' || f === g.k || (f === 'this' && g.k === 'books'))).map(g => ({ ...g, all: f !== 'all', rows: g.rows.filter(r => r !== best) })).filter(g => g.rows.length)

  return <>
    <Sheet title="Add a link" high="86%" onClose={() => { if (!gone.current) onClose() }} pin={<div className="-mb-3" ref={box}>
      <label className="mb-[10px] flex min-h-[44px] items-center gap-[8px] rounded-[12px] border border-control bg-surface pr-[6px] pl-[12px] focus-within:border-accent focus-within:shadow-[0_0_0_3px_color-mix(in_srgb,var(--accent)_18%,transparent)]"><span className="flex text-muted"><Icon n="search" size={18} /></span>
        <input type="text" enterKeyHint="search" autoComplete="off" autoCapitalize="off" spellCheck={false} aria-label="Search everything in Verbo" placeholder="Search everything" value={q} onChange={e => { setQ(e.target.value); setOpen({}) }} className="min-h-[44px] min-w-0 flex-1 bg-transparent text-[max(16px,1rem)] outline-none placeholder:text-muted" />
        {q && <button type="button" className="icb" aria-label="Clear search" onClick={() => { setQ(''); setQr(''); to('all') }}><Icon n="close" size={18} /></button>}</label>
      {!hasQ && <p className="-mt-[2px] mb-[10px] text-[.84375rem] text-muted">Verses, people, maps, topics, books and notes</p>}
      {chips.length > 0 && hasQ && <div role="group" aria-label="Filter" className="-mx-5 flex flex-none gap-[8px] overflow-x-auto overflow-y-hidden px-5 pt-[4px] pb-[8px] [scrollbar-width:none]">{chips.map(([k, t]) => <button key={k} type="button" aria-pressed={f === k} onClick={() => to(k)} className={`relative min-h-[36px] flex-none rounded-full border px-[12px] text-[.8125rem] whitespace-nowrap after:absolute after:inset-x-0 after:-inset-y-[4px] after:content-[''] ${f === k ? 'border-primary bg-primary font-semibold text-on-primary' : 'border-control bg-surface font-medium text-ink2'}`}>{t}</button>)}</div>}
    </div>}>
      <div className="-mx-5 text-left">
        {ref && <><h3 className="mx-[20px] mt-[2px] mb-[6px] text-[.875rem] font-semibold text-muted">Verse</h3><button type="button" onClick={() => add({ k: 'v', r: ref.q, t: ref.q, ty: 'Verse' })} className={`mx-[16px] mb-[6px] block w-[calc(100%-32px)] rounded-[12px] bg-chip px-[14px] py-[10px] text-left ${LINE}`}><span className="block text-[.8125rem] font-semibold text-refc">{ref.q} · {ver}</span><span className="block font-serif text-[.9375rem] leading-[1.5] text-ink2">{said || 'Tap to link this verse.'}</span></button></>}
        {B && hasQ && <div className="mx-[16px] mt-[2px] mb-[10px] flex flex-col gap-[10px] rounded-[18px] border border-line bg-surface p-[14px]">
          <div className="flex items-center gap-[12px]"><span aria-hidden="true" className="flex h-[44px] w-[44px] flex-none items-center justify-center rounded-[22px] bg-tint text-primary"><Gl g={of(B)} size={22} w={2} /></span><div className="min-w-0 flex-1"><p className="font-serif text-[calc(22px*var(--tb))] font-semibold">{B.t}</p><p className="mt-[2px] text-[.84375rem] text-muted">{B.ty}{bn ? ` · ${bn} ${bn === 1 ? 'verse' : 'verses'}` : ''}</p></div></div>
          <div className="flex gap-[8px]"><button type="button" className={`${PILL} bg-primary text-on-primary`} onClick={() => add(B)}>Add link</button><button type="button" className={`${PILL} border border-control bg-surface`} onClick={() => peek({ kind: B.ty.toLowerCase(), id: B.id } as At)}>Preview</button></div></div>}
        {hasQ && shown.map(g => <section key={g.k} aria-label={g.name} className="px-[20px]">
          <div className="sticky top-0 z-2 -mx-[20px] mb-[2px] flex items-center gap-[10px] bg-bg px-[20px] pt-[10px] pb-[6px]"><Tile g={g.k} /><h3 className="text-[1.125rem] leading-[1.2] font-bold">{g.name}</h3><span style={{ background: `color-mix(in srgb,${COL[g.k]} 14%,var(--surface))` }} className="rounded-full px-[8px] py-[4px] text-[max(11px,.78125rem)] leading-none font-semibold">{num(g.n)}</span><span className="flex-1" />
            {!g.all && g.n > g.lim && <button type="button" aria-label={`See all ${g.name}, ${num(g.n)}`} onClick={() => to(g.k)} className="-my-[2px] min-h-[44px] px-[2px] text-[.875rem] font-semibold text-primary">See all ›</button>}</div>
          {g.k === 'books' && g.all ? <ByBook hits={hits} open={open} more={id => setOpen(o => ({ ...o, [id]: true }))} go={h => setPara({ w: h.w.id, sec: h.sec, pi: h.pi })} />
            : g.rows.slice(0, g.all ? g.k === 'bible' ? 100 : 60 : g.lim).map((r, i) => <One key={i} r={r} go={() => add(r.it)} />)}
        </section>)}
        {hasQ && !shown.length && !ref && !B && (S && !S.load && deep === rq && q === qr ? <div className="px-[20px] py-[18px]"><p className="mb-[6px] text-[1rem] font-semibold">Nothing found</p><p className="text-[.875rem] leading-[1.5] text-muted">Try fewer words, a name, or a reference like John 3:16.</p></div> : <p role="status" className="mx-[20px] my-[10px] text-[.875rem] text-muted">Searching…</p>)}
        {!hasQ && <>
          {rec.length > 0 && <><h3 className="mx-[20px] mt-[8px] mb-[4px] text-[.875rem] font-semibold text-muted">Recent</h3>{rec.slice(0, 6).map(r => <button key={r.u} type="button" onClick={() => { const { u: _u, ...it } = r; add(it as It) }} className={`flex min-h-[52px] w-full items-center gap-[12px] px-[20px] py-[6px] text-left ${LINE}`}><Tile g={of(r)} /><span className="min-w-0 flex-1 truncate text-[1rem] font-medium">{r.t}{r.k === 'b' && r.pg ? ` · p. ${r.pg}` : ''}</span><span className="flex-none text-[.8125rem] text-muted">{r.ty}</span></button>)}</>}
          {shelf.length > 0 && <><h3 className="mx-[20px] mt-[8px] mb-[4px] text-[.875rem] font-semibold text-muted">Your books</h3><div className="flex gap-[14px] overflow-x-auto overflow-y-hidden px-[20px] pt-[4px] pb-[8px] [scrollbar-width:none]">{shelf.slice(0, 8).map(b => <button key={b.id} type="button" onClick={() => setPara({ w: b.id, sec: null, pi: -1 })} className="flex w-[96px] flex-none flex-col gap-[6px] text-left"><Small b={b} /><span className="line-clamp-2 text-[.84375rem] leading-[1.25] font-semibold">{b.title}</span><span className="text-[max(11px,.78125rem)] leading-[1.25] text-muted">{b.author}</span></button>)}</div></>}
        </>}
      </div>
    </Sheet>
    {para && <ParaSheet at={para} back={() => setPara(null)} close={() => { setPara(null); onClose() }} go={(it, line) => { keepLast(it); gone.current = true; put(linkHtml(it, line)) }} />}
  </>
}
// one place in a verse: a little before it, and what follows
function close(seg: Seg[]): Seg[] { const i = Math.max(0, seg.findIndex(x => x[1])), t = (l: Seg[]) => l.map(x => x[0]).join(''), a = t(seg.slice(0, i)), z = t(seg.slice(i + 1)); return [[a.length > 70 ? '…' + a.slice(-70) : a, 0], seg[i] ?? ['', 0], [cut(z, 130), 0]] as Seg[] }
// a note by its title, its words, the passage it quotes and the words of its handwriting; the line under it is where the words stand
function inNotes(l: Note[], ql: string): R[] {
  const out: R[] = []
  for (const n of l) {
    if (out.length >= 30) break
    const said = n.html?.includes('data-say="') ? [...doc(n.html).querySelectorAll<HTMLElement>('[data-say]')].map(e => e.dataset.say).join(' ') : ''
    if (!`${n.title || ''} ${n.body || ''} ${n.quote || ''} ${said}`.toLowerCase().includes(ql)) continue
    const t = n.title || 'Untitled note', b = n.body || '', i = b.toLowerCase().indexOf(ql), a = Math.max(0, i - 40)
    out.push({ it: { k: 'n', id: n.id, t, ty: 'Note' }, aria: `Add a link to the note ${t}`, top: t, kind: isDev(n) ? 'Devotion' : 'Note', sub: i >= 0 ? (a > 0 ? '…' : '') + cut(b.slice(a), 110) : cut(b, 110) })
  }
  return out
}
function near(h: BookHit): Seg[] { const a = Math.max(0, h.at - 50); return [[(a > 0 ? '…' : '') + h.t.slice(a, h.at), 0], [h.t.slice(h.at, h.at + h.len), 1], [cut(h.t.slice(h.at + h.len), 90), 0]] as Seg[] }
const Small = ({ b }: { b: Shelf }) => b.own?.cover ? <span aria-hidden="true" className="pic h-[86px] w-[60px] rounded-[6px] bg-cover bg-center shadow-[0_1px_4px_rgba(0,0,0,.25)]" style={{ backgroundImage: `url('${b.own.cover}')` }} /> : <span aria-hidden="true" className="flex h-[86px] w-[60px] items-end overflow-hidden rounded-[6px] bg-primary p-[6px] font-serif text-[11px] leading-[1.2] font-semibold text-on-primary shadow-[0_1px_4px_rgba(0,0,0,.25)]">{b.title.replace(/^(The|A|An) /, '').slice(0, 30)}</span>
const Plus = () => <span aria-hidden="true" className="grid h-[36px] w-[36px] flex-none place-items-center self-center rounded-[18px] border-[1.5px] border-control bg-surface text-primary"><Icon n="plus" size={18} /></span>
function One({ r, go }: { r: R; go: () => void }) {
  return <button type="button" aria-label={r.aria} onClick={go} className={`flex w-full items-start gap-[10px] py-[8px] text-left ${LINE}`}>
    {r.pic && <span aria-hidden="true" className="h-[48px] w-[64px] flex-none self-center overflow-hidden rounded-[10px] bg-chip"><img src={`${V3}data/${r.pic}`} alt="" loading="lazy" decoding="async" className="pic h-full w-full object-cover" /></span>}
    <span className="flex min-w-0 flex-1 flex-col gap-[2px]">{r.seg ? <><span className={`text-[.84375rem] font-semibold ${r.book ? 'text-ink2' : 'text-refc'}`}>{r.top}</span><span className="font-serif text-[1rem] leading-[1.5]"><Hits seg={r.seg} /></span></> : <><span className="text-[.96875rem] leading-[1.35] font-semibold">{r.top} <span className="ml-[2px] text-[.8125rem] font-normal text-muted">{r.kind}</span></span><span className="line-clamp-2 text-[.84375rem] leading-[1.4] text-muted">{r.sub}</span></>}</span><Plus />
  </button>
}
function ByBook({ hits, open, more, go }: { hits: BookHit[]; open: Record<string, true>; more: (id: string) => void; go: (h: BookHit) => void }): ReactNode {
  const by = new Map<Tome, BookHit[]>(); for (const h of hits.slice(0, 3000)) { const l = by.get(h.w); if (l) l.push(h); else by.set(h.w, [h]) }
  return [...by].map(([w, l]) => <div key={w.id} className="-mx-[20px]"><h4 className="flex items-center gap-[8px] px-[20px] pt-[14px] pb-[4px] text-[.875rem] font-semibold"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="flex-none text-primary"><path d="M4 5.500A2 2 0 0 1 6 4h5v16H6a2 2 0 0 0-2 1.500zM20 5.500A2 2 0 0 0 18 4h-5v16h5a2 2 0 0 1 2 1.500z" /></svg><span className="min-w-0 flex-1 truncate">{w.title}</span><span className="text-[max(11px,.75rem)] font-normal text-muted">{l.length}</span></h4>
    {(open[w.id] ? l.slice(0, 200) : l.slice(0, 3)).map((h, i) => { const pg = pageOf(w, h.sec, h.t.slice(0, 40)); return <button key={i} type="button" onClick={() => go(h)} className={`block w-full px-[20px] pt-[8px] pb-[10px] text-left ${LINE}`}><span className="block font-serif text-[.9375rem] leading-[1.5] text-ink2">{near(h).map(([t, m], j) => m ? <b key={j} className="rounded-[3px] bg-tint px-[2px] font-semibold text-ink">{t}</b> : t)}</span><span className="mt-[2px] block text-[max(11px,.75rem)] text-muted">{secName(w, h.sec)}{pg ? ` · p. ${pg}` : ''}</span></button> })}
    {!open[w.id] && l.length > 3 && <button type="button" onClick={() => more(w.id)} className={`block min-h-[44px] px-[20px] py-[10px] text-[.875rem] font-semibold text-primary ${LINE}`}>Show all {l.length} in this book</button>}</div>)
}

// ---------- which paragraph of the book
function ParaSheet({ at, back, close, go }: { at: Para; back: () => void; close: () => void; go: (it: It, line: string) => void }) {
  const w = useTome(at.w), [pick, setPick] = useState<{ sec: number; pi: number } | null>(at.sec === null ? null : { sec: at.sec, pi: at.pi }), box = useRef<HTMLDivElement>(null)
  useEffect(() => { if (w === null) { toast('This book is not on the phone any more.'); back() } }, [w]) // eslint-disable-line
  const full = useMemo(() => w ? w.secs.flatMap((s, i) => s.html() === null ? [] : [i]) : [], [w]), was = w ? get('shelf').places[w.id]?.s : undefined
  const sec = pick?.sec ?? (was !== undefined && full.includes(was) ? was : full[0] ?? 0), pi = pick?.pi ?? -1, L = w ? parts(w, sec) : [], cur = pi >= 0 ? L[pi] ?? '' : '', pg = w && cur ? pageOf(w, sec, cur.slice(0, 40)) : ''
  useLayoutEffect(() => { const r = box.current?.querySelector<HTMLElement>('[aria-checked=true]'), s = r?.closest<HTMLElement>('.overflow-y-auto'); if (r && s) s.scrollTop += r.getBoundingClientRect().top - s.getBoundingClientRect().top - (s.clientHeight - r.offsetHeight) / 2 }, [w]) // eslint-disable-line
  return <Sheet label="Pick a paragraph" title={w ? secName(w, sec) : 'Opening the book…'} high="86%" back={back} onClose={close}
    pin={<select aria-label="Chapter" value={sec} onChange={e => { setPick({ sec: +e.target.value, pi: -1 }); const s = box.current?.closest('.overflow-y-auto'); if (s) s.scrollTop = 0 }} className="-mb-[4px] min-h-[44px] w-full rounded-[12px] border border-line bg-surface px-[10px] text-[max(16px,1rem)]">{w && full.map(i => <option key={i} value={i}>{secName(w, i)}</option>)}</select>}
    foot={<div className="flex gap-[10px]"><button type="button" className="btn flex-1 border border-control bg-surface" onClick={back}>Back to results</button><button type="button" disabled={!cur} className="btn flex-1 border border-primary bg-primary text-on-primary disabled:opacity-45" onClick={() => w && go({ k: 'b', w: w.id, sec, pi, t: w.title, pg, ty: 'Book' }, cur.slice(0, 120))}>{cur ? `Link${pg ? ` · p. ${pg}` : ''}` : 'Choose a paragraph'}</button></div>}>
    <div ref={box} role="radiogroup" aria-label="Paragraphs" className="-mx-[4px]">{L.map((t, i) => t.length > 1 && <button key={i} type="button" role="radio" aria-checked={i === pi} onClick={() => setPick({ sec, pi: i })} className={`mb-[8px] flex w-full gap-[10px] rounded-[12px] border px-[12px] py-[10px] text-left font-serif text-[.9375rem] leading-[1.55] ${LINE} ${i === pi ? 'border-primary bg-tint' : 'border-line text-ink2'}`}><span aria-hidden="true" className={`mt-[2px] box-border h-[22px] w-[22px] flex-none rounded-full ${i === pi ? 'border-[7px] border-primary' : 'border-2 border-line'}`} /><span>{cut2(t)}</span></button>)}</div>
  </Sheet>
}
const cut2 = (t: string) => t.length > 420 ? t.slice(0, 420) + '…' : t
