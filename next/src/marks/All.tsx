// Notes and marks (#library/all, the live app's "Your notes and marks"): devotions, notes, highlights and bookmarks in one list, in Bible order,
// with a chip for each kind and its count, a tag to filter by, and for highlights a chip for each colour. Home's Recent "See all" and My study's Highlights open it.
// The live app also groups devotions and notes by date, book, folder or tag, and has a calendar: here they are listed like the rest (a later step)
import { useMemo, useState } from 'react'
import { BOOKS, readRef, textFile, type Text } from '../lib/bible'
import { useData } from '../lib/data'
import { peek, push } from '../lib/nav'
import { useStore } from '../lib/store'
import { isDev, useNotes, type Note } from '../notes/db'
import { text as plainText } from '../notes/plain'
import { Page } from '../library/parts'
import { allTags, hasTag, type Tag } from '../read/marks'
import { colorName } from './data'

type Kind = 'all' | 'dv' | 'notes' | 'hl' | 'bm'
type Item = { key: string; ks: string[]; sort: number; ref: string; n?: Note }
const KINDS: [Kind, string][] = [['all', 'All'], ['dv', 'Devotions'], ['notes', 'Notes'], ['hl', 'Highlights'], ['bm', 'Bookmarks']]
const WORD: Record<string, [string, string]> = { all: ['item', 'items'], dv: ['devotion', 'devotions'], nt: ['note', 'notes'], hl: ['highlight', 'highlights'], bm: ['bookmark', 'bookmarks'] }
// Bible order: a reference that isn't a verse or chapter goes last
const ord = (r?: string) => { const p = r ? readRef(r) : null; return p ? (p.b * 200 + p.c) * 200 + (p.v || 0) : 1e9 }
const bookOf = (r?: string) => { const p = r ? readRef(r) : null; return p ? BOOKS[p.b][0] : 'Other' }
const short = (t: string) => t.length > 180 ? t.slice(0, 178).replace(/\s+\S*$/, '') + '…' : t

export default function All({ back, kind: k0 }: { back: () => void; kind?: string }) {
  const hl = useStore('hl'), M = useStore('marks'), { rows } = useNotes(), [K, setK] = useState<Kind>(KINDS.some(x => x[0] === k0) ? k0 as Kind : 'all'), [tag, setTag] = useState(''), [col, setCol] = useState(''), [lim, setLim] = useState(300)
  const tags = useMemo(() => allTags(M, rows), [M, rows]), T = tags.find(t => t.id === tag)
  const notes = useMemo(() => (rows ?? []).filter(r => !r.gone).map(r => r.n), [rows])
  const all = useMemo(() => {
    const out: Item[] = [], seen = new Set<string>()
    for (const r of [...Object.keys(hl), ...Object.keys(M.bm), ...Object.keys(M.tags)]) {
      if (seen.has(r) || !readRef(r)?.v) continue; seen.add(r)
      const ks = [...(hl[r] ? ['hl'] : []), ...(M.bm[r] ? ['bm'] : [])]; if (!ks.length && !M.tags[r]?.length) continue
      out.push({ key: r, ks: ks.length ? ks : ['tv'], sort: ord(r), ref: r })
    }
    for (const n of notes) out.push({ key: 'n' + n.id, ks: [isDev(n) ? 'dv' : 'nt'], sort: ord(n.ref), ref: n.ref ?? '', n })
    return out
  }, [hl, M, notes])
  const low = (s: string) => s.trim().toLowerCase()
  const inTag = (it: Item, t?: Tag) => !t || (it.n ? !!it.n.tags?.some(x => low(x) === low(t.name)) : hasTag(it.key, t, hl, M))
  const pool = all.filter(it => inTag(it, T)), kk = K === 'notes' ? 'nt' : K, cnt = (k: string) => k === 'all' ? pool.length : pool.filter(it => it.ks.includes(k)).length
  const total = kk === 'all' ? all.length : all.filter(it => it.ks.includes(kk)).length, W = WORD[kk], n = cnt(kk)
  const used = K === 'hl' ? [...new Set(pool.map(it => it.n ? '' : hl[it.key]).filter(Boolean))] : [], c = used.includes(col) ? col : ''
  const list = pool.filter(it => (kk === 'all' || it.ks.includes(kk)) && (!c || hl[it.key] === c)).sort((a, b) => a.sort - b.sort)
  const name = (x: string) => M.names[x]?.trim() || colorName(x)
  let last = ''
  return (
    <Page id={`all:${K}`} title="Notes and marks" back={back} pin={<div className="flex flex-col gap-[8px]">
      <div role="tablist" aria-label="Show" className="flex gap-[6px] overflow-x-auto [scrollbar-width:none]">{KINDS.map(([k, t]) => <button key={k} type="button" role="tab" aria-selected={K === k} aria-label={`${t}, ${cnt(k === 'notes' ? 'nt' : k)}`} onClick={() => { setK(k); setLim(300) }} className={`min-h-[40px] flex-none rounded-full border px-[14px] text-[.875rem] whitespace-nowrap ${K === k ? 'border-primary bg-primary font-semibold text-on-primary' : 'border-control bg-surface'}`}>{t}</button>)}</div>
      <div className="flex min-h-[40px] items-center gap-[8px] text-[.875rem]"><span role="status" className="text-muted">{T ? `${n} of ${total} ${W[total === 1 ? 0 : 1]}` : `${total} ${W[total === 1 ? 0 : 1]}`}</span>
        {T ? <button type="button" aria-label={`Clear the tag ${T.name}`} onClick={() => setTag('')} className="ml-auto inline-flex min-h-[36px] items-center gap-[6px] rounded-full bg-primary px-[12px] font-semibold text-on-primary">{T.name}<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg></button>
          : !!tags.length && <label className="relative ml-auto inline-flex min-h-[36px] items-center gap-[4px] rounded-full border border-control bg-surface px-[12px] font-semibold">Tag<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg><select aria-label="Filter by tag" value={tag} onChange={e => setTag(e.target.value)} className="absolute inset-0 w-full text-[max(16px,1rem)] opacity-0"><option value="">Any tag</option>{tags.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}</select></label>}</div>
      {used.length > 1 && <div role="group" aria-label="Highlight color" className="flex gap-[6px] overflow-x-auto pb-[4px] [scrollbar-width:none]">{['', ...used].map(x => <button key={x || 'all'} type="button" aria-pressed={c === x} onClick={() => setCol(x)} className={`inline-flex min-h-[36px] flex-none items-center gap-[6px] rounded-full border px-[12px] text-[.8125rem] ${c === x ? 'border-primary bg-primary font-semibold text-on-primary' : 'border-control bg-surface'}`}>{x && <span aria-hidden="true" className={`h-[12px] w-[12px] rounded-full hlc-${x}`} />}{x ? name(x) : 'All colors'}</button>)}</div>}
    </div>}>
      {list.slice(0, lim).map(it => { const b = bookOf(it.ref), hdr = b !== last; last = b; return <div key={it.key}>{hdr && <h2 className="mt-[10px] mb-[6px] text-[.8125rem] font-semibold text-muted">{b}</h2>}<Card it={it} K={K} hl={hl[it.key]} name={name} tags={it.n ? (it.n.tags ?? []) : tags.filter(t => hasTag(it.key, t, hl, M)).map(t => t.name)} /></div> })}
      {list.length > lim && <button type="button" className="btn mx-auto mt-[8px] border border-control bg-surface" onClick={() => setLim(lim + 300)}>Show {list.length - lim} more</button>}
      {T && <button type="button" className="mt-[8px] min-h-[44px] font-semibold text-primary" onClick={() => setTag('')}>Clear filter, show all {total}</button>}
      {!list.length && <p className="my-[24px] text-center leading-[1.5] text-muted">{T ? `Nothing here is tagged ${T.name} yet.` : K === 'hl' ? 'No highlights yet. Tap a verse and pick a color.' : K === 'bm' ? 'No bookmarks yet. Tap a verse and tap the bookmark.' : 'Nothing saved yet.'}</p>}
    </Page>
  )
}

function Card({ it, K, hl, name, tags }: { it: Item; K: Kind; hl?: string; name: (c: string) => string; tags: string[] }) {
  const n = it.n, { ver } = useStore('prefs'), p = n ? null : readRef(it.ref), V = useData<Text>(p ? textFile(ver, p.b) : null), words = p?.v ? V?.[p.c]?.[p.v - 1] ?? '' : ''
  const bm = it.ks.includes('bm'), head = n ? `${n.ref ? n.ref + ' · ' : ''}${isDev(n) ? 'Devotion' : 'Note'}` : K === 'bm' ? it.ref : K === 'hl' && hl ? `${it.ref} · ${name(hl)}` : `${it.ref} · ${hl && bm ? 'Highlight and bookmark' : hl ? `${name(hl)} highlight` : bm ? 'Bookmark' : 'Tagged verse'}`
  const title = n && n.title && n.title !== n.ref ? n.title : '', body = n ? short(plainText(n.html ?? '') || n.body || '') : short(words)
  const open = () => { if (n) push('note-' + n.id); else if (p?.v) peek({ kind: 'verse', b: p.b, c: p.c, v: p.v }) }
  return <button type="button" onClick={open} className={`card flex w-full flex-col gap-[4px] px-[16px] text-left active:opacity-70 ${K === 'bm' ? 'py-[12px]' : 'py-[14px]'}`}>
    <span className="text-[.8125rem] font-semibold text-primary">{head}</span>
    {title && <span className="text-[1rem] font-semibold [overflow-wrap:anywhere]">{title}</span>}
    {body && K !== 'bm' && <span className="line-clamp-3 font-serif text-[.9375rem] leading-[1.5]"><span className={`rounded-[4px] [box-decoration-break:clone] ${!n && hl ? `hlc-${hl}` : ''}`}>{body}</span></span>}
    {!!tags.length && <span className="mt-[2px] flex flex-wrap gap-[6px]">{tags.map(t => <span key={t} className="rounded-full bg-chip px-[8px] py-[2px] text-[.75rem] font-medium">{t}</span>)}</span>}
  </button>
}
