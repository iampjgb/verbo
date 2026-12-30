import { useCallback, useDeferredValue, useEffect, useMemo, useState } from 'react'
import { BOOKS, type Text } from '../lib/bible'
import { isBad, retry, useFile } from '../lib/files'
import { back as home, peek, push } from '../lib/nav'
import { Credit, Find, Letters, Page, Wait, nextLetter, useKept } from '../library/parts'
import type { PageProps } from '../library/more'
import { swap } from '../library/way'
import { useEnts, type Ents } from '../study/data'
import '../study/study.css'
import { Icon } from '../ui/Icon'
import { Sheet } from '../ui/Sheet'
import { cap, count, english, family, filtered, forms, lineOf, original, prepare, senses, usesOf, word, type EnFile, type Filter, type Index, type Lexes, type Orig, type Use } from './data'
import { Go, LEXF, Lead, Marked, Pill, Pills, Rows, Seg, pill, useLex, useMade } from './parts'

const IX = 'conc/en-index.json', VM = 'conc/vmap.json', enFile = (w: string) => `conc/en/${w[0]}.json`
const ref = (u: Use) => `${BOOKS[u.b][0]} ${u.c}:${u.v}`
// what is chosen on the page of a word, until it is opened from the list again
type Chosen = Filter & { visit: number }
const chosen = new Map<string, Chosen>(), start = (): Chosen => ({ k: 'all', t: 'all', b: null, visit: Date.now() })

// Concordance: library/conc, and a word: library/conc/love
export default function Concordance({ path, back }: PageProps) {
  return /^[a-z]+$/.test(path) ? <WordPage key={path} w={path} back={() => home('library/conc')} /> : <List back={back} />
}

type Tab = 'en' | 'H' | 'G'
function List({ back }: { back: () => void }) {
  const [tab, setTab] = useKept<Tab>('conc:tab', 'en'), [q, setQ] = useKept('conc:q', ''), [by, setBy] = useKept('conc:l', 'a'), [open, setOpen] = useState<string | null>(null)
  const dq = useDeferredValue(q).trim().toLowerCase(), num = /^\d+$/.test(by), en = tab === 'en', id = `conc:${tab}:${dq || by}`
  const max = tab === 'G' ? 5624 : 8674, nx = num ? +by + 500 <= max ? String(+by + 500) : '' : nextLetter(by) ?? '', group = (n: string) => `${n}–${Math.min(+n + 499, max)}`
  const next = !dq && nx ? <button type="button" className="btn mt-3 w-full border border-control bg-surface" onClick={() => setBy(nx)}>Next: {num ? group(nx) : nx.toUpperCase()}</button> : null, head = num ? group(by) : by.toUpperCase()
  const pick = (t: Tab) => { setTab(t); setQ(''); setBy('a') }
  return (
    <Page id={id} title="Concordance" back={back} side={q.trim() ? undefined : num ? <Numbers now={by} max={max} on={setBy} /> : <Letters now={by} on={setBy} />}
      pin={<div className="flex flex-col gap-2"><Find q={q} set={setQ} hint={en ? 'Find an English word' : 'Number, word or meaning'} /><Seg name="Language" list={[['en', 'English'], ['H', 'Hebrew'], ['G', 'Greek']]} now={tab} on={pick} />
        {!en && <Pills name="Order" list={[{ k: 'az', t: 'A–Z', on: !num, go: () => { setBy('a'); setQ('') } }, { k: 'num', t: 'By number', on: num, go: () => { setBy('1'); setQ('') } }]} />}</div>}>
      {en ? <English key={id} id={id} l={by} q={dq} next={next} head={head} open={setOpen} /> : <Original key={id} id={id} L={tab} by={by} q={dq} next={next} head={head} />}
      <Credit>English words are from the King James Version, with the number of verses that use each one. Hebrew and Greek words use Strong’s numbers, with word data from STEPBible.org (CC BY 4.0).</Credit>
      {open && <WordSheet w={open} onClose={() => setOpen(null)} />}
    </Page>
  )
}
type Group = { id: string; q: string; next: React.ReactNode; head: string }
const Head = ({ q, n, t }: { q: string; n: number; t: string }) => q ? <p role="status" className="sr-only">{count(n, 'word')}</p> : <h2 className="pb-1 text-[.875rem] font-semibold text-muted">{t}</h2>
const None = ({ children }: { children: React.ReactNode }) => <p role="status" className="py-4 text-[.9375rem] text-muted">{children}</p>

function English({ id, l, q, next, head, open }: Group & { l: string; open: (w: string) => void }) {
  const I = useFile<Index>(IX), { E } = useEnts(), F = I && forms(I), rows = useMemo(() => I ? english(I, l, q) : [], [I, l, q])
  const row = useCallback(([w, n]: Index[number]) => <li key={w} className="relative flex items-center gap-2">
    <button type="button" onClick={() => open(w)} className="after:absolute after:inset-0 after:content-[''] flex min-h-14 min-w-0 flex-1 items-center gap-3 rounded-xl py-2"><span className="min-w-0 flex-1"><span className="block text-[.9375rem] font-semibold">{cap(w)}</span><span className="block text-[.8125rem] leading-snug text-muted">{lineOf(F!, w, n)}</span></span></button>
    <Tag E={E} w={cap(w)} /><Go /></li>, [F, E, open])
  if (!I) return <Wait files={[IX]} what="The concordance" />
  return <><Head q={q} n={rows.length} t={head} />{rows.length ? <Rows id={id} list={rows} row={row} after={next} /> : <None>No KJV word starts with “{q}”.</None>}</>
}
// the people, places and events of this name
function Tag({ E, w }: { E: Ents | null; w: string }) {
  const l = E?.by[w]; if (!l?.length) return null
  const k = l[0].kind, t = l.length === 1 ? cap(k) : l.every(f => f.kind === k) ? `${l.length} ${k === 'person' ? 'people' : k + 's'}` : ''; if (!t) return null
  const f = [...l].sort((a, b) => b.count - a.count)[0]
  return <button type="button" aria-label={`${w}, ${t}. Show details`} className="relative z-1 flex min-h-11 flex-none items-center" onClick={() => peek({ kind: f.kind, id: f.id })}><span className="rounded-full bg-chip px-2.5 py-1 text-[.75rem] font-semibold text-ink2">{t}</span></button>
}
const origRow = (x: () => Orig) => { const r = x(); return (
  <li key={r.id} className="@container"><button type="button" onClick={() => peek({ kind: 'word', id: r.k })} className="flex min-h-14 w-full items-center gap-3 rounded-xl py-2">
    <span className="w-[min(6.4rem,34%)] flex-none"><span lang={r.he ? 'he' : 'el'} dir={r.he ? 'rtl' : 'ltr'} className={`block text-left font-serif leading-snug [overflow-wrap:anywhere] ${r.lem.length > 9 ? 'text-[1rem]' : r.lem.length > 6 ? 'text-[1.125rem]' : 'text-[1.25rem]'}`}>{r.lem}</span><span className="block text-[.8125rem] text-muted [overflow-wrap:anywhere]">{r.tr}</span></span>
    <span className="min-w-0 flex-1"><span className="block text-[.9375rem] font-semibold [overflow-wrap:anywhere]">{r.gl}</span><span className="block text-[.8125rem] text-muted">{r.sub}</span>{r.also && <span className="block text-[.8125rem] text-muted">{r.also}</span>}{r.tag && <span className="mt-1 hidden rounded-full bg-chip px-2.5 py-1 text-[.75rem] font-semibold text-ink2 @max-[17rem]:inline-block">{r.tag}</span>}</span>
    {r.tag && <span className="flex-none @max-[17rem]:hidden rounded-full bg-chip px-2.5 py-1 text-[.75rem] font-semibold text-ink2">{r.tag}</span>}<Go /></button></li>) }
function Original({ id, L, by, q, next, head }: Group & { L: 'H' | 'G'; by: string }) {
  const X = useLex(), D = X?.[L], ok = useMade(D, prepare), rows = useMemo(() => D && ok ? original(D, by, q) : [], [D, ok, by, q])
  if (!D || !ok) return <Wait files={LEXF} what="The dictionary" />
  return <><Head q={q} n={rows.length} t={head} />{rows.length ? <Rows id={id} list={rows} row={origRow} after={next} /> : <None>{q ? `Nothing matches “${q}”.` : `No words begin with ${head}.`}</None>}</>
}
// the strip at the right edge for the numbers, in groups of 500
function Numbers({ now, max, on }: { now: string; max: number; on: (n: string) => void }) {
  const l = Array.from({ length: Math.ceil(max / 500) }, (_, i) => String(i * 500 + 1))
  return <div role="group" aria-label="Jump to number" className="absolute top-2 right-0 bottom-[calc(12px+env(safe-area-inset-bottom))] z-5 flex max-h-220 w-11 flex-col overflow-y-auto [scrollbar-width:none]">{l.map(n => <button key={n} type="button" aria-pressed={n === now} onClick={() => on(n)} className="flex min-h-11 w-full flex-none items-center justify-center"><span className={`rounded-full px-1.5 py-0.5 text-[11px] font-semibold ${n === now ? 'bg-primary text-on-primary' : 'text-ink2'}`}>{n}</span></button>)}</div>
}

// ---------- one English word: a drawer with the first verses, then the page
function useWord(w: string) {
  const I = useFile<Index>(IX), file = enFile(w), F = useFile<EnFile>(file), vm = useFile<number[][]>(VM), L = useLex(), U = useMemo(() => F && vm ? usesOf(F, vm, w) : undefined, [F, vm, w])
  return { I, L, U, n: I?.find(x => x[0] === w)?.[1] ?? 0, bad: [file, VM].some(isBad) ? [file, VM, IX].filter(isBad) : [], wait: !(F && vm) }
}
const TOO = 'This word is too common to list every verse, as in a printed concordance.'
const Bad = ({ files }: { files: string[] }) => <div role="alert" className="card my-4 p-4 text-[.9375rem]"><p>This part of the concordance couldn’t be loaded. Check your internet, then try again.</p><button type="button" className="btn mt-3 bg-primary text-on-primary" onClick={() => files.forEach(retry)}>Try again</button></div>
const inShort = (L: Lexes | null, k: string) => { const x = L && word(L, k); return { he: k[0] === 'H', lem: x?.lem ?? k, t: x ? [x.tr, x.gl.split(':')[0].trim()].filter(Boolean).join(' · ') : '' } }

// a Greek or Hebrew word behind the English one. on: the page shows only its verses
function Card({ k, n, L, on, go }: { k: string; n: number; L: Lexes | null; on?: boolean; go: () => void }) {
  const x = inShort(L, k)
  return (
    <button type="button" aria-pressed={on} onClick={go} className={`flex w-40 flex-none flex-col justify-center gap-0.5 rounded-[14px] border px-3 py-2.5 ${on ? 'border-primary bg-tint' : 'border-line bg-surface'}`}>
      {k && <span className="flex w-full items-baseline justify-between gap-1.5"><span lang={x.he ? 'he' : 'el'} dir={x.he ? 'rtl' : 'ltr'} className="truncate font-serif text-[1.25rem] leading-snug">{x.lem}</span><span className="flex-none text-[.75rem] font-semibold text-muted">{k}</span></span>}
      <span className={`w-full text-[.84375rem] font-semibold ${k ? 'truncate' : ''}`}>{k ? x.t : 'No Greek or Hebrew word matched'}</span><span className="text-[.75rem] text-muted">{count(n, 'verse')}</span></button>
  )
}
function WordSheet({ w, onClose }: { w: string; onClose: () => void }) {
  const { L, U, n, bad, wait } = useWord(w), S = U ? senses(U).slice(0, 4) : [], g = S.some(x => x[0][0] === 'G'), h = S.some(x => x[0][0] === 'H')
  const go = () => { chosen.set(w, start()); push(`library/conc/${w}`) }
  return (
    <Sheet title={cap(w)} onClose={onClose}>
      <p className="-mt-1 text-[.875rem] text-muted">{n ? `${count(n, 'verse')} in the King James Version` : 'King James Version'}</p>
      {bad.length ? <Bad files={bad} /> : wait ? <p role="status" className="py-4 text-muted">Loading…</p> : !U ? <p className="py-3 text-[.9375rem]">{TOO}</p> : <>
        {S.length > 0 && <><h3 className="mt-4 mb-2 text-[.875rem] font-semibold text-muted">{g && h ? 'Greek and Hebrew' : h ? 'Hebrew' : 'Greek'} behind it</h3>
          <div className="row0 -mx-5 flex gap-2 overflow-x-auto overflow-y-hidden px-5 py-1">{S.map(([k, c]) => <Card key={k} k={k} n={c} L={L} go={() => peek({ kind: 'word', id: k })} />)}</div></>}
        <h3 className="mt-4 mb-1 text-[.875rem] font-semibold text-muted">{U.length > 2 ? 'First verses' : U.length === 1 ? 'The verse' : 'The verses'}</h3>
        <ul>{U.slice(0, U.length === 3 ? 2 : 3).map((u, i) => <Verse key={i} u={u} w={w} E={null} L={null} />)}</ul></>}
      {!wait && <div className="sticky bottom-0 -mx-5 bg-bg px-5 pt-2"><button type="button" className="btn w-full bg-primary text-on-primary" onClick={go}>{U && n > 2 ? `See all ${n.toLocaleString('en-US')} verses` : 'Open the page'}</button></div>}
    </Sheet>
  )
}
// a verse of the King James Version. The reference opens the verse, the Greek or Hebrew word its own drawer, names theirs
function Verse({ u, w, E, L }: { u: Use; w: string; E: Ents | null; L: Lexes | null }) {
  const f = `kjv/${u.b}.json`, T = useFile<Text>(f), t = T?.[u.c]?.[u.v - 1], x = L && u.k ? word(L, u.k)?.tr || u.k : '', open = () => peek({ kind: 'verse', b: u.b, c: u.c, v: u.v })
  return (
    <li className="-mx-2 cursor-pointer rounded-2xl px-2 pt-0.5 pb-2.5" onClick={open}>
      <div className="-mb-2 flex items-center justify-between gap-2"><button type="button" aria-label={`${ref(u)}. Show the verse`} className="min-h-11 text-[.875rem] font-semibold text-ref">{ref(u)}</button>
        {x && <button type="button" lang="en" aria-label={`${x}, Strong’s ${u.k}. Show the word`} className="flex min-h-11 min-w-11 items-center justify-end" onClick={e => { e.stopPropagation(); peek({ kind: 'word', id: u.k }) }}><span className="rounded-full bg-chip px-2.5 py-1 text-[.78125rem] font-semibold">{x}</span></button>}</div>
      <p className="font-serif text-[1rem] leading-[1.55]">{t == null ? isBad(f) ? 'This verse couldn’t be loaded.' : 'Loading…' : <Marked t={t} w={w} E={E} />}</p>
    </li>
  )
}

function WordPage({ w, back }: { w: string; back: () => void }) {
  const { I, L, U, n, bad, wait } = useWord(w), { E } = useEnts(), [f, setF] = useState<Chosen>(() => chosen.get(w) ?? start()), [books, setBooks] = useState(false)
  useEffect(() => { chosen.set(w, f) }, [w, f])
  const set = (x: Partial<Filter>) => { setF({ ...f, ...x }); setBooks(false) }, S = useMemo(() => U ? senses(U) : [], [U]), none = U?.filter(u => !u.k).length ?? 0
  const V = useMemo(() => U && filtered(U, f), [U, f]), fam = I ? family(forms(I), w) : [], num = (x: number) => x.toLocaleString('en-US')
  const items = useMemo(() => { const c = new Map(V?.books); return (V?.show ?? []).map((u, i, a) => ({ u, head: i && a[i - 1].b === u.b ? '' : count(c.get(u.b) ?? 0, 'verse') })) }, [V])
  const row = useCallback(({ u, head }: typeof items[number], i: number) => [head && <li key={`h${u.b}`}><h3 className="mt-3 mb-1 flex items-center justify-between gap-2 rounded-xl bg-chip px-3 py-2 text-[.9375rem] font-bold"><span>{BOOKS[u.b][0]}</span><span className="text-[.8125rem] font-medium text-ink2">{head}</span></h3></li>, <Verse key={i} u={u} w={w} E={E} L={L} />], [w, E, L])
  const id = `cw:${w}:${f.visit}:${f.k}:${f.t}:${f.b}`
  return (
    <Page id={id} title="Concordance" back={back}>
      <h2 className="font-serif text-[1.75rem] leading-tight font-semibold">{cap(w)}</h2>
      {n > 0 && <p className="mt-0.5 text-[.875rem] text-muted">{count(n, 'verse')} in the King James Version</p>}
      {fam.length > 1 && <div className="mt-2"><Pills name="Forms of the word" list={fam.map(x => ({ k: x, t: x, n: num(forms(I!).n.get(x) ?? 0), on: x === w, go: () => { if (x !== w) { chosen.set(x, start()); swap(`library/conc/${x}`) } } }))} /></div>}
      {bad.length ? <Bad files={bad} /> : wait ? <p role="status" className="py-6 text-muted">Loading…</p> : !U || !V ? <p className="py-4 text-[.9375rem]">{n ? TOO : I ? `The King James Version doesn’t have the word “${w}”.` : ''}</p> : <>
        <div className="sticky -top-2 z-4 -mx-5 bg-bg px-5 pt-3 pb-1">
          <Pills name="Show verses from" list={([['all', 'All', V.all], ['ot', 'Old Testament', V.ot], ['nt', 'New Testament', V.nt]] as const).map(([k, t, c]) => ({ k, t, n: num(c), on: f.t === k && f.b === null, go: () => set({ t: k, b: null }) }))}>
            <button type="button" aria-expanded={books} onClick={() => setBooks(!books)} className={pill(f.b !== null)}>{f.b === null ? 'Book' : `${BOOKS[f.b][0]} · ${V.books.find(x => x[0] === f.b)?.[1] ?? 0}`}<span aria-hidden="true" className={`transition-transform ${books ? '-rotate-90' : 'rotate-90'}`}><Icon n="next" size={14} w={2.2} /></span></button></Pills>
          {books && <div role="group" aria-label="Book" className="mt-1 flex max-h-[38vh] flex-wrap gap-2 overflow-y-auto pt-1 pb-2">{V.books.map(([b, c]) => <Pill key={b} p={{ k: '', t: BOOKS[b][0], n: num(c), on: f.b === b, go: () => set({ b: f.b === b ? null : b }) }} />)}</div>}
        </div>
        {S.length > 0 && <><Lead>Greek and Hebrew behind it</Lead>
          <div role="group" aria-label="Filter by the Greek or Hebrew word" className="row0 -mx-5 flex gap-2 overflow-x-auto overflow-y-hidden px-5 py-1 lg:flex-wrap">{[...S.slice(0, 10), ...(none ? [['', none] as [string, number]] : [])].map(([k, c]) => <Card key={k} k={k} n={c} L={L} on={f.k === k} go={() => set({ k: f.k === k ? 'all' : k })} />)}</div>
          {S.length > 10 && <p className="mt-1.5 text-[.8125rem] text-muted">The 10 found most, of {S.length} words.</p>}
          {f.k && f.k !== 'all' && <button type="button" className="btn mt-2 bg-chip" onClick={() => peek({ kind: 'word', id: f.k })}>About {inShort(L, f.k).t.split(' · ')[0] || f.k}</button>}</>}
        {f.b === null && V.most.length > 1 && <div className="row0 -mx-5 mt-2 flex items-center gap-2 overflow-x-auto overflow-y-hidden px-5 py-1"><span className="flex-none text-[.875rem] text-muted">Most in</span>{V.most.map(([b, c]) => <button key={b} type="button" onClick={() => set({ b })} className="min-h-11 flex-none rounded-full bg-chip px-3.5 text-[.875rem] font-semibold whitespace-nowrap text-ref">{BOOKS[b][0]} {num(c)}</button>)}</div>}
        {items.length ? <Rows key={id} id={id} list={items} row={row} size={20} /> : <None>No verses match these filters.</None>}</>}
      <Credit>Verses are in the King James Version. The app matches each verse to a Strong’s number using STEPBible word data (CC BY 4.0), so a few may be wrong or missing. Tap a verse, a name or the Greek or Hebrew word to see it in a drawer.</Credit>
    </Page>
  )
}
