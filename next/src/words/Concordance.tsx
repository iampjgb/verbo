import { useCallback, useDeferredValue, useEffect, useMemo, useState } from 'react'
import { BOOKS, type Text } from '../lib/bible'
import { isBad, useFile } from '../lib/files'
import { back as home, peek, push } from '../lib/nav'
import { Credit, Find, Letters, Next, Note, Page, Pin, Sec, Square, Wait, nextLetter, useKept } from '../library/parts'
import type { PageProps } from '../library/more'
import { swap } from '../library/way'
import { useEnts, type Ents } from '../study/data'
import { Pill as Button } from '../menu/frame'
import { Lbl } from '../study/page'
import { Sheet } from '../ui/Sheet'
import { cap, count, english, family, filtered, forms, lineOf, original, prepare, senses, usesOf, word, type EnFile, type Filter, type Index, type Lexes, type Orig, type Use } from './data'
import { Go, LEXF, Marked, Pill, Pills, Rows, useLex, useMade } from './parts'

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
  const next = !dq && nx ? <Next l={num ? group(nx) : nx} go={() => setBy(nx)} /> : null, head = num ? group(by) : by.toUpperCase()
  const pick = (t: Tab) => { setTab(t); setQ(''); setBy('a') }
  return (
    <Page id={id} title="Concordance" back={back} gap="gap-[16px]" side={q.trim() ? undefined : num ? <Numbers now={by} max={max} on={setBy} /> : <Letters now={by} on={setBy} />}
      pin={<><Find q={q} set={setQ} hint={en ? 'Find an English word' : 'Number, word or meaning'} /><Square name="Language" list={[['en', 'English'], ['H', 'Hebrew'], ['G', 'Greek']]} now={tab} on={pick} />
        {!en && <Pills name="Order" list={[{ k: 'az', t: 'A–Z', on: !num, go: () => { setBy('a'); setQ('') } }, { k: 'num', t: 'By number', on: num, go: () => { setBy('1'); setQ('') } }]} />}</>}>
      {en ? <English key={id} id={id} l={by} q={dq} next={next} head={head} open={setOpen} /> : <Original key={id} id={id} L={tab} by={by} q={dq} next={next} head={head} />}
      <Credit>English words are from the King James Version, with the number of verses that use each one. Hebrew and Greek words use Strong’s numbers, with word data from STEPBible.org (CC BY 4.0).</Credit>
      {open && <WordSheet w={open} onClose={() => setOpen(null)} />}
    </Page>
  )
}
type Group = { id: string; q: string; next: React.ReactNode; head: string }
const Head = ({ q, n, t }: { q: string; n: number; t: string }) => q ? <p role="status" className="sr-only">{count(n, 'word')}</p> : <Sec>{t}</Sec>
const LIST = 'flex flex-col gap-[2px]', SUB = 'block text-[.8125rem] leading-[1.35] text-muted', MID = 'flex min-w-0 flex-1 flex-col gap-[1px]', TAG = 'inline-flex flex-none items-center rounded-full bg-[color-mix(in_srgb,var(--ent)_13%,transparent)] px-[9px] text-[max(11px,.75rem)] font-semibold text-ent'

function English({ id, l, q, next, head, open }: Group & { l: string; open: (w: string) => void }) {
  const I = useFile<Index>(IX), { E } = useEnts(), F = I && forms(I), rows = useMemo(() => I ? english(I, l, q) : [], [I, l, q])
  const row = useCallback(([w, n]: Index[number]) => <li key={w} className="relative flex items-center gap-[8px]">
    <button type="button" onClick={() => open(w)} className="-ml-[10px] flex min-h-[56px] min-w-0 flex-1 items-center gap-[12px] rounded-[12px] px-[10px] py-[8px] after:absolute after:inset-0 after:content-[''] active:bg-chip"><span className={MID}><span className="text-[.96875rem] font-semibold">{cap(w)}</span><span className={`${SUB} truncate tl:whitespace-normal txl:whitespace-normal`}>{lineOf(F!, w, n)}</span></span></button>
    <Tag E={E} w={cap(w)} /><Go /></li>, [F, E, open])
  if (!I) return <Wait files={[IX]} what="The concordance" />
  return <><Head q={q} n={rows.length} t={head} />{rows.length ? <Rows id={id} list={rows} row={row} after={next} className={LIST} /> : <Note>No KJV word starts with “{q}”.</Note>}</>
}
// the people, places and events of this name
function Tag({ E, w }: { E: Ents | null; w: string }) {
  const l = E?.by[w]; if (!l?.length) return null
  const k = l[0].kind, t = l.length === 1 ? cap(k) : l.every(f => f.kind === k) ? `${l.length} ${k === 'person' ? 'people' : k + 's'}` : ''; if (!t) return null
  const f = [...l].sort((a, b) => b.count - a.count)[0]
  return <button type="button" aria-label={`${w}, ${t}. Show details`} className={`relative z-1 min-h-[32px] after:absolute after:inset-x-0 after:-inset-y-[7px] after:content-[''] ${TAG}`} onClick={() => peek({ kind: f.kind, id: f.id })}>{t}</button>
}
const origRow = (x: () => Orig) => { const r = x(); return (
  <li key={r.id}><button type="button" onClick={() => peek({ kind: 'word', id: r.k })} className="-mx-[10px] flex min-h-[56px] w-[calc(100%+20px)] items-center gap-[12px] rounded-[12px] px-[10px] py-[8px] active:bg-chip tl:items-start txl:flex-wrap txl:gap-x-[12px] txl:gap-y-[4px]">
    <span className="flex w-[96px] flex-none flex-col items-start gap-[1px] tl:w-[118px] txl:w-full"><span lang={r.he ? 'he' : 'el'} dir={r.he ? 'rtl' : 'ltr'} className={`max-w-full truncate font-serif leading-[1.3] text-word ${r.lem.length > 9 ? 'text-[16px]' : r.lem.length > 6 ? 'text-[18px]' : 'text-[20px]'}`}>{r.lem}</span><span className={`${SUB} max-w-full [overflow-wrap:anywhere]`}>{r.tr}</span></span>
    <span className={`${MID} txl:basis-[70%]`}><span className="text-[.96875rem] font-semibold">{r.gl}</span><span className={SUB}>{r.sub}</span>{r.also && <span className={SUB}>{r.also}</span>}</span>
    {r.tag && <span className={`min-h-[26px] ${TAG}`}>{r.tag}</span>}<Go /></button></li>) }
function Original({ id, L, by, q, next, head }: Group & { L: 'H' | 'G'; by: string }) {
  const X = useLex(), D = X?.[L], ok = useMade(D, prepare), rows = useMemo(() => D && ok ? original(D, by, q) : [], [D, ok, by, q])
  if (!D || !ok) return <Wait files={LEXF} what="The dictionary" />
  return <><Head q={q} n={rows.length} t={head} />{rows.length ? <Rows id={id} list={rows} row={origRow} after={next} className={LIST} /> : <Note>{q ? `Nothing matches “${q}”.` : `No words begin with ${head}.`}</Note>}</>
}
// the strip at the right edge for the numbers, in groups of 500
function Numbers({ now, max, on }: { now: string; max: number; on: (n: string) => void }) {
  const l = Array.from({ length: Math.ceil(max / 500) }, (_, i) => String(i * 500 + 1))
  return <div role="group" aria-label="Jump to number" className="row0 absolute top-[150px] right-0 bottom-[calc(24px+env(safe-area-inset-bottom))] z-5 flex w-[34px] flex-col justify-between overflow-y-auto">{l.map(n => <button key={n} type="button" aria-pressed={n === now} onClick={() => on(n)} className="flex min-h-[24px] w-full flex-1 items-center justify-center"><span className={`rounded-[9px] px-[2px] text-[max(11px,.6875rem)] leading-[18px] font-semibold ${n === now ? 'bg-primary text-on-primary' : 'text-primary'}`}>{n}</span></button>)}</div>
}

// ---------- one English word: a drawer with the first verses, then the page
function useWord(w: string) {
  const I = useFile<Index>(IX), file = enFile(w), F = useFile<EnFile>(file), vm = useFile<number[][]>(VM), L = useLex(), U = useMemo(() => F && vm ? usesOf(F, vm, w) : undefined, [F, vm, w])
  return { I, L, U, n: I?.find(x => x[0] === w)?.[1] ?? 0, bad: [file, VM].some(isBad) ? [file, VM, IX].filter(isBad) : [], wait: !(F && vm) }
}
const TOO = 'This word is too common to list every verse, as in a printed concordance.'
const Bad = ({ files }: { files: string[] }) => <Wait files={files} what="This part of the concordance" />
const inShort = (L: Lexes | null, k: string) => { const x = L && word(L, k); return { he: k[0] === 'H', lem: x?.lem ?? k, t: x ? [x.tr, x.gl.split(':')[0].trim()].filter(Boolean).join(' · ') : '' } }

// a Greek or Hebrew word behind the English one. on: the page shows only its verses
function Card({ k, n, L, on, go }: { k: string; n: number; L: Lexes | null; on?: boolean; go: () => void }) {
  const x = inShort(L, k)
  return (
    <button type="button" aria-pressed={on} onClick={go} className={`flex w-[156px] flex-none flex-col items-start gap-[2px] rounded-[14px] bg-surface active:opacity-70 ${on ? 'border-2 border-primary px-[11px] py-[9px]' : 'border border-line px-[12px] py-[10px]'}`}>
      {k && <span className="flex w-full items-baseline justify-between gap-[6px]"><span lang={x.he ? 'he' : 'el'} dir={x.he ? 'rtl' : 'ltr'} className="truncate font-serif text-[1.25rem] text-word">{x.lem}</span><span className="flex-none text-[max(11px,.75rem)] font-semibold text-muted">{k}</span></span>}
      <span className={`max-w-full truncate text-[.84375rem] font-semibold ${k ? '' : 'mt-[2px]'}`}>{k ? x.t : 'No Greek or Hebrew word matched'}</span>{n > 0 && <span className="text-[max(11px,.78125rem)] text-muted">{count(n, 'verse')}</span>}</button>
  )
}
const SENSES = 'row0 -mx-[20px] flex gap-[8px] overflow-x-auto overflow-y-hidden px-[20px] pt-[2px] pb-[4px]'
function WordSheet({ w, onClose }: { w: string; onClose: () => void }) {
  const { L, U, n, bad, wait } = useWord(w), S = U ? senses(U).slice(0, 4) : [], g = S.some(x => x[0][0] === 'G'), h = S.some(x => x[0][0] === 'H')
  const go = () => { chosen.set(w, start()); push(`library/conc/${w}`) }
  return (
    <Sheet title={cap(w)} sub={n ? `${count(n, 'verse')} in the King James Version` : 'King James Version'} onClose={onClose} foot={!wait && <Button pri className="w-full" go={go}>{U && n > 2 ? `See all ${n.toLocaleString('en-US')} verses` : 'Open the page'}</Button>}>
      {bad.length ? <Bad files={bad} /> : wait ? <Note>Loading…</Note> : !U ? <p className="text-[.875rem] leading-[1.45]">{TOO}</p> : <>
        {S.length > 0 && <><h3 className="mt-[16px] mb-[2px] text-[.875rem] font-semibold text-muted">{g && h ? 'Greek and Hebrew' : h ? 'Hebrew' : 'Greek'} behind it</h3>
          <div className={SENSES}>{S.map(([k]) => <Card key={k} k={k} n={0} L={L} go={() => peek({ kind: 'word', id: k })} />)}</div></>}
        <h3 className="mt-[16px] mb-[2px] text-[.875rem] font-semibold text-muted">{U.length > 2 ? 'First verses' : U.length === 1 ? 'The verse' : 'The verses'}</h3>
        <ul>{U.slice(0, U.length === 3 ? 2 : 3).map((u, i) => <Verse key={i} u={u} w={w} E={null} L={null} />)}</ul></>}
    </Sheet>
  )
}
// a verse of the King James Version. The reference opens the verse, the Greek or Hebrew word its own drawer, names theirs
function Verse({ u, w, E, L, on }: { on?: boolean; u: Use; w: string; E: Ents | null; L: Lexes | null }) {
  const f = `kjv/${u.b}.json`, T = useFile<Text>(f), t = T?.[u.c]?.[u.v - 1], x = L && u.k ? word(L, u.k)?.tr || u.k : '', open = () => peek({ kind: 'verse', b: u.b, c: u.c, v: u.v })
  return (
    <li className={`-mx-[10px] cursor-pointer rounded-[12px] p-[10px] active:bg-chip ${on ? 'mt-[4px]' : ''}`} onClick={open}>
      <div className="flex items-center justify-between gap-[8px]"><button type="button" aria-label={`${ref(u)}. Show the verse`} className="relative min-h-[28px] text-[.875rem] font-semibold text-ref after:absolute after:inset-x-0 after:-inset-y-[9px] after:content-['']">{ref(u)}</button>
        {x && <button type="button" lang="en" aria-label={`${x}, Strong’s ${u.k}. Show the word`} className="relative min-h-[28px] flex-none rounded-full bg-[color-mix(in_srgb,var(--word)_14%,transparent)] px-[10px] text-[max(11px,.78125rem)] font-semibold text-word after:absolute after:inset-x-0 after:-inset-y-[9px] after:content-['']" onClick={e => { e.stopPropagation(); peek({ kind: 'word', id: u.k }) }}>{x}</button>}</div>
      <p className="mt-[2px] font-serif text-[.96875rem] leading-[1.55]">{t == null ? isBad(f) ? 'This verse couldn’t be loaded.' : 'Loading…' : <Marked t={t} w={w} E={E} />}</p>
    </li>
  )
}

function WordPage({ w, back }: { w: string; back: () => void }) {
  const { I, L, U, n, bad, wait } = useWord(w), { E } = useEnts(), [f, setF] = useState<Chosen>(() => chosen.get(w) ?? start()), [books, setBooks] = useState(false)
  useEffect(() => { chosen.set(w, f) }, [w, f])
  const set = (x: Partial<Filter>) => { setF({ ...f, ...x }); setBooks(false) }, S = useMemo(() => U ? senses(U) : [], [U]), none = U?.filter(u => !u.k).length ?? 0
  const V = useMemo(() => U && filtered(U, f), [U, f]), fam = I ? family(forms(I), w) : [], num = (x: number) => x.toLocaleString('en-US')
  const items = useMemo(() => { const c = new Map(V?.books); return (V?.show ?? []).map((u, i, a) => ({ u, head: i && a[i - 1].b === u.b ? '' : count(c.get(u.b) ?? 0, 'verse') })) }, [V])
  const row = useCallback(({ u, head }: typeof items[number], i: number) => [head && <li key={`h${u.b}`} className={`mb-[12px] ${i ? 'mt-[24px]' : 'mt-[8px]'}`}><h3 className="flex items-center justify-between gap-[8px] rounded-[12px] bg-chip px-[12px] py-[8px] text-[.8125rem] text-muted"><b className="text-[.9375rem]"><span className="text-[.8125rem]">{BOOKS[u.b][0]}</span></b><span>{head}</span></h3></li>, <Verse key={i} on={!head} u={u} w={w} E={E} L={L} />], [w, E, L])
  const id = `cw:${w}:${f.visit}:${f.k}:${f.t}:${f.b}`
  return (
    <Page id={id} title="Concordance" back={back} gap="gap-[16px]">
      <div><h2 className="font-serif text-[calc(28px*var(--tb))] font-semibold tracking-[.02em]">{cap(w)}</h2>
        {n > 0 && <p className="mt-[2px] text-[.875rem] text-muted">{count(n, 'verse')} in the King James Version</p>}</div>
      {fam.length > 1 && <Pills name="Forms of the word" list={fam.map(x => ({ k: x, t: x, n: num(forms(I!).n.get(x) ?? 0), on: x === w, go: () => { if (x !== w) { chosen.set(x, start()); swap(`library/conc/${x}`) } } }))} />}
      {bad.length ? <Bad files={bad} /> : wait ? <Note>Loading…</Note> : !U || !V ? <p className="text-[.875rem] leading-[1.45]">{n ? TOO : I ? `The King James Version doesn’t have the word “${w}”.` : ''}</p> : <>
        <Pin low>
          <Pills name="Show verses from" list={([['all', 'All', V.all], ['ot', 'Old Testament', V.ot], ['nt', 'New Testament', V.nt]] as const).map(([k, t, c]) => ({ k, t, n: num(c), on: f.t === k && f.b === null, go: () => set({ t: k, b: null }) }))}>
            <button type="button" aria-expanded={books} onClick={() => setBooks(!books)} className={`min-h-[44px] flex-none rounded-full border px-[16px] text-[.875rem] whitespace-nowrap active:opacity-70 ${f.b !== null ? 'border-primary bg-primary font-semibold text-on-primary' : 'border-control bg-surface font-medium'}`}>{f.b === null ? 'Book' : `${BOOKS[f.b][0]} · ${V.books.find(x => x[0] === f.b)?.[1] ?? 0}`} <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="inline-block"><path d={books ? 'm18 15-6-6-6 6' : 'm6 9 6 6 6-6'} /></svg></button></Pills>
          {books && <div role="group" aria-label="Book" className="flex max-h-[180px] flex-wrap gap-[8px] overflow-y-auto pt-[2px]">{V.books.map(([b, c]) => <Pill key={b} p={{ k: '', t: BOOKS[b][0], n: num(c), on: f.b === b, go: () => set({ b: f.b === b ? null : b }) }} />)}</div>}
        </Pin>
        {S.length > 0 && <><div className="mt-[6px] -mb-[4px]"><Lbl>Greek and Hebrew behind it</Lbl></div>
          <div role="group" aria-label="Filter by the Greek or Hebrew word" className={SENSES}>{[...S.slice(0, 10), ...(none ? [['', none] as [string, number]] : [])].map(([k, c]) => <Card key={k} k={k} n={c} L={L} on={f.k === k} go={() => set({ k: f.k === k ? 'all' : k })} />)}</div>
          {S.length > 10 && <p className="mt-[6px] text-[.8125rem] text-muted">The 10 found most, of {S.length} words.</p>}
          {f.k && f.k !== 'all' && <div><Button go={() => peek({ kind: 'word', id: f.k })}>About {inShort(L, f.k).t.split(' · ')[0] || f.k}</Button></div>}</>}
        {f.b === null && V.most.length > 1 && <div className="row0 -mx-[20px] -my-[7px] flex items-center gap-[6px] overflow-x-auto overflow-y-hidden px-[20px] py-[7px] text-[.8125rem] whitespace-nowrap"><span className="text-muted">Most in</span>{V.most.map(([b, c]) => <button key={b} type="button" onClick={() => set({ b })} className="relative min-h-[30px] flex-none rounded-full bg-[color-mix(in_srgb,var(--ref)_10%,transparent)] px-[12px] font-semibold text-ref after:absolute after:inset-x-0 after:-inset-y-[7px] after:content-['']">{BOOKS[b][0]} {num(c)}</button>)}</div>}
        {items.length ? <Rows key={id} id={id} list={items} row={row} size={20} /> : <Note>No verses match these filters.</Note>}</>}
      <Credit>Verses are in the King James Version. The app matches each verse to a Strong’s number using STEPBible word data (CC BY 4.0), so a few may be wrong or missing. Tap a verse, a name or the Greek or Hebrew word to see it in a drawer.</Credit>
    </Page>
  )
}
