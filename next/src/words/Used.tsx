import { useCallback, useDeferredValue, useMemo, useState } from 'react'
import { BOOKS, type Text } from '../lib/bible'
import { isBad, retry, useFile } from '../lib/files'
import { back as home, peek, push } from '../lib/nav'
import type { PageProps } from '../library/more'
import { Credit, Find, Page, Wait, useKept } from '../library/parts'
import { Icon } from '../ui/Icon'
import { Sheet } from '../ui/Sheet'
import { arranged, count, counts, ranked, readCounts, versesOf, word, type Counted, type Order, type Ranked, type Scope, type WordFile, type Words } from './data'
import { Bar, Hit, LEXF, Rows, Seg, pill, useLex, useMade } from './parts'

type Lang = 'en' | 'or'
const FILE = { en: 'words/en.json', or: 'words/orig.json' }, N = (n: number) => n.toLocaleString('en-US')
const LORD = 'LORD in capitals stands for God’s name, YHWH.'

// Most used words: library/used, and a word: library/used/en/love or library/used/or/H157
export default function Used({ path, back }: PageProps) {
  const m = /^(en|or)\/(.+)$/.exec(path)
  return m ? <WordPage key={path} l={m[1] as Lang} w={m[2]} back={() => home('library/used')} /> : <List back={back} />
}
function useCounts(l: Lang) {
  const D = useFile<WordFile>(FILE[l]), L = useLex(l === 'or'), ok = useMade(D, readCounts), A = ok && (l === 'en' || L) ? counts(D) : undefined
  return { D, L, A, files: l === 'or' ? [FILE.or, ...LEXF] : [FILE.en] }
}
function Pick<T extends string>({ name, now, list, on, wide }: { name: string; now: T; list: [T, string][]; on: (x: T) => void; wide?: boolean }) {
  return <label className={`relative inline-flex min-h-12 items-center gap-1 overflow-hidden rounded-[14px] border border-control bg-surface pr-2 pl-3.5 text-[.875rem] font-semibold has-focus-visible:outline-3 has-focus-visible:outline-accent ${wide ? 'w-full justify-between' : 'flex-none'}`}><span aria-hidden="true">{list.find(x => x[0] === now)?.[1]}</span><span aria-hidden="true" className="rotate-90 text-muted"><Icon n="next" size={16} /></span><select aria-label={name} value={now} onChange={e => on(e.target.value as T)} className="absolute inset-0 h-full w-full cursor-pointer opacity-0 text-[max(16px,1rem)]">{list.map(([k, t]) => <option key={k} value={k}>{t}</option>)}</select></label>
}
// a word or a book, how often, and a bar beside it
function Line({ r, rw, t, s, lang, n, part, open, go }: { r: number; rw?: string; t: string; s?: string; lang?: string; n: number; part: number; open?: boolean; go: () => void }) {
  return (
    <button type="button" aria-expanded={open} onClick={go} className="flex min-h-13 w-full items-center gap-2.5 rounded-xl py-1.5">
      <span className="flex-none text-[.8125rem] font-semibold text-muted" style={{ minWidth: rw ?? '1.6rem' }}>{r}</span>
      <span className="w-[38%] flex-none text-[.9375rem] leading-snug font-semibold [overflow-wrap:anywhere]"><bdi lang={lang} className={lang ? 'font-serif text-[1.125rem]' : ''}>{t}</bdi>{s && <span className="block text-[.8125rem] font-normal text-muted">{s}</span>}</span>
      <Bar part={part} /><span className="min-w-11 flex-none text-right text-[.875rem]">{N(n)}<span className="sr-only"> {n === 1 ? 'time' : 'times'}</span></span>
    </button>
  )
}
const NONE: Ranked[] = []
function List({ back }: { back: () => void }) {
  const [s, setS] = useKept<Scope>('tw:s', 'all'), [b, setB] = useKept('tw:b', 0), [l, setL] = useKept<Lang>('tw:l', 'en'), [o, setO] = useKept<Order>('tw:o', 'most'), [q, setQ] = useKept('tw:q', ''), [small, setSmall] = useKept('tw:small', false), [full, setFull] = useKept('tw:full', false), [open, setOpen] = useState<string | null>(null)
  const dq = useDeferredValue(q), { L, A, files } = useCounts(l), all = useMemo(() => A ? ranked(A, L, s, b, small) : NONE, [A, L, s, b, small]), rows = useMemo(() => arranged(all, L, dq, o), [all, L, dq, o])
  const few = !full && rows.length > 10, top = all[0]?.n ?? 1, rw = `${.5 + .55 * String((few ? rows.slice(0, 10) : rows).reduce((a, y) => Math.max(a, y.r), 1)).length}rem`, id = `tw:${l}:${s}:${s === 'book' ? b : ''}:${o}:${small}:${dq.trim()}`
  const row = useCallback((y: Ranked) => { const w = L && word(L, y.x.w); return <li key={y.x.w}><Line r={y.r} rw={rw} t={w ? w.lem : y.x.w} s={w ? `${w.tr}, ${w.gl}` : undefined} lang={w ? y.x.w[0] === 'H' ? 'he' : 'el' : undefined} n={y.n} part={y.n / top} go={() => setOpen(y.x.w)} /></li> }, [L, top, rw])
  // under the first ten, as in the live app; above the full list, whose end is 14,000 rows away
  const sw = <button type="button" role="switch" aria-checked={small} onClick={() => setSmall(!small)} className="mt-2 flex min-h-13 w-full items-center justify-between gap-3 text-[.9375rem] font-medium"><span>Show small words like {l === 'or' ? '“to” and “in”' : '“the” and “and”'}</span><span aria-hidden="true" className={`flex h-7 w-12 flex-none items-center rounded-full border p-0.5 ${small ? 'justify-end border-primary bg-primary' : 'border-control bg-surface'}`}><i className={`h-5.5 w-5.5 rounded-full ${small ? 'bg-on-primary' : 'bg-control'}`} /></span></button>
  return (
    <Page id={id} title="Most used words" back={back}>
      <div className="flex flex-col gap-2.5">
        <Seg name="Which part of the Bible" list={[['all', 'All'], ['old', 'Old'], ['new', 'New'], ['book', 'One book']]} now={s} on={x => { setS(x); setFull(false) }} />
        {s === 'book' && <Pick wide name="Book" now={String(b)} list={BOOKS.map((x, i) => [String(i), x[0]])} on={x => { setB(+x); setFull(false) }} />}
        <div role="group" aria-label="Language" className="flex flex-wrap gap-2">{([['en', 'English'], ['or', 'Hebrew, Greek']] as const).map(([k, t]) => <button key={k} type="button" aria-pressed={l === k} onClick={() => { setL(k); setQ(''); setFull(false) }} className={pill(l === k)}>{t}</button>)}</div>
        <div className="flex flex-wrap gap-2"><div className="min-w-[8.5rem] flex-1"><Find q={q} set={setQ} hint="Find a word" /></div><Pick name="Order" now={o} list={[['most', 'Most first'], ['least', 'Least first'], ['az', 'A to Z']]} on={setO} /></div>
      </div>
      {rows.length > 10 && full && sw}
      <div className="mt-2">{!A ? <Wait files={files} what="The word counts" /> : rows.length ? <><p role="status" className="sr-only">{dq.trim() ? count(rows.length, 'word') : ''}</p>{few ? <ul>{rows.slice(0, 10).map(row)}</ul> : <Rows key={id} id={id} list={rows} row={row} />}</> : <p role="status" className="py-4 text-[.9375rem] text-muted">No word starts like that here.</p>}</div>
      {few && <button type="button" className="btn mt-2 w-full border border-control bg-surface" onClick={() => setFull(true)}>Show the full list, {N(rows.length)} words</button>}
      {(few || rows.length <= 10) && sw}
      <Credit>{l === 'or' ? 'Counted in the Hebrew and Greek text, every form of a word together. Word data from STEPBible.org (CC BY 4.0).' : 'Counted in the Berean Standard Bible. Each spelling is its own word, so “son” and “sons” are apart.'}</Credit>
      {open && <WordSheet l={l} w={open} onClose={() => setOpen(null)} />}
    </Page>
  )
}
const inText = (l: Lang, w: string) => l === 'or' ? `in the ${w[0] === 'H' ? 'Hebrew' : 'Greek'} text` : 'in the Berean Standard Bible'
const byMost = (x: Counted) => [...x.b].sort((a, b) => b[1] - a[1] || a[0] - b[0])

function WordSheet({ l, w: id, onClose }: { l: Lang; w: string; onClose: () => void }) {
  const { D, L, A } = useCounts(l), x = A?.find(y => y.w === id), w = L && word(L, id), sp = l === 'en' && id === 'Lord' ? D?.lord : undefined
  if (!x) return null
  const top = byMost(x).slice(0, 5), nb = x.b.length
  return (
    <Sheet title={w ? w.lem : id} onClose={onClose}>
      <p className="-mt-1 text-[.875rem] text-muted">{count(x.t, 'time')} {inText(l, id)}</p>
      {w && <p className="mt-2 text-[1.0625rem] font-semibold">{[w.tr, w.gl].filter(Boolean).join(', ')}</p>}
      {sp && <p className="mt-2 text-[.9375rem] leading-relaxed">LORD {N(sp[0])}, Lord {N(sp[1])}. {LORD}</p>}
      <h3 className="mt-4 mb-1 text-[.875rem] font-semibold text-muted">{nb > 1 ? 'Most in' : 'Only in'}</h3>
      <ul>{top.map(([b, n]) => <li key={b} className="flex min-h-9 items-center gap-2.5 text-[.9375rem]"><span className="w-[38%] flex-none">{BOOKS[b][0]}</span><Bar part={n / top[0][1]} /><span className="min-w-11 text-right">{N(n)}</span></li>)}</ul>
      <div className="mt-4 flex flex-wrap gap-2.5"><button type="button" className="btn flex-1 bg-primary whitespace-nowrap text-on-primary" onClick={() => push(`library/used/${l}/${encodeURIComponent(id)}`)}>{nb > 5 ? `See all ${nb} books` : 'See the verses'}</button>{w && <button type="button" className="btn flex-1 bg-chip whitespace-nowrap" onClick={() => peek({ kind: 'word', id: w.k })}>Word study</button>}</div>
    </Sheet>
  )
}
function WordPage({ l, w: id, back }: { l: Lang; w: string; back: () => void }) {
  const { D, L, A, files } = useCounts(l), x = useMemo(() => A?.find(y => y.w === id), [A, id]), w = L && word(L, id), sp = l === 'en' && id === 'Lord' ? D?.lord : undefined, k = `tw1:${l}:${id}`
  const [o, setO] = useKept<'most' | 'bible'>(k + ':o', 'most'), [open, setOpen] = useKept(k + ':b', -1), list = x ? o === 'most' ? byMost(x) : x.b : [], max = Math.max(1, ...list.map(y => y[1]))
  return (
    <Page id={k} title={w ? w.lem : l === 'or' ? 'Most used words' : id} back={back}>
      {!A ? <Wait files={files} what="The word counts" /> : !x ? <p className="py-4 text-muted">The list doesn’t have this word.</p> : <>
        <p className="text-[.9375rem] leading-relaxed">{w && <><b className="font-semibold">{w.tr}</b>, {w.gl}. </>}{count(x.t, 'time')} {inText(l, id)}, in {count(x.b.length, 'book')}.</p>
        {sp && <p className="mt-1 text-[.875rem] leading-relaxed text-muted">LORD {N(sp[0])}, Lord {N(sp[1])}. {LORD}</p>}
        <div className="my-3 flex flex-wrap items-center gap-2">{w && <button type="button" className={pill(false)} onClick={() => peek({ kind: 'word', id: w.k })}>Word study</button>}<Pick name="Order" now={o} list={[['most', 'Most first'], ['bible', 'Bible order']]} on={setO} /></div>
        <ul>{list.map(([b, n], i) => <li key={b}><Line r={i + 1} t={BOOKS[b][0]} n={n} part={n / max} open={open === b} go={() => setOpen(open === b ? -1 : b)} />{open === b && <Verses l={l} w={id} b={b} />}</li>)}</ul></>}
      <Credit>Tap a book to read the verses, in the Berean Standard Bible.{l === 'or' ? ' Word data from STEPBible.org (CC BY 4.0).' : ''}</Credit>
    </Page>
  )
}
function Verses({ l, w, b }: { l: Lang; w: string; b: number }) {
  const f = `bsb/${b}.json`, g = l === 'or' ? `ilx/${b}.json` : null, T = useFile<Text>(f), I = useFile<Words>(g), [n, setN] = useKept(`tw2:${l}:${w}:${b}`, 20), V = useMemo(() => T && (I || !g) ? versesOf(w, b, T, I ?? null) : null, [T, I, g, w, b]), bad = [f, g].filter(x => x && isBad(x)) as string[]
  if (!V) return bad.length ? <div role="alert" className="py-2 pl-8 text-[.9375rem]"><p>The verses couldn’t be loaded. Check your internet, then try again.</p><button type="button" className="btn mt-2 bg-chip" onClick={() => bad.forEach(retry)}>Try again</button></div> : <p role="status" className="py-2 pl-8 text-muted">Loading…</p>
  return <>
    <ul className="pb-2 pl-6">{V.slice(0, n).map(v => <li key={`${v.c}:${v.v}`}><button type="button" onClick={() => peek({ kind: 'verse', b, c: v.c, v: v.v })} className="block w-full rounded-xl px-2 py-2"><span className="block text-[.8125rem] font-semibold text-ref">{BOOKS[b][0]} {v.c}:{v.v}</span><span className="font-serif text-[1rem] leading-[1.5]">{v.p.map((p, i) => p.m ? <Hit key={i}>{p.t}</Hit> : <span key={i}>{p.t}</span>)}</span></button></li>)}</ul>
    {V.length > n && <button type="button" className="btn mb-3 ml-8 bg-chip" onClick={() => setN(n + 40)}>Show more verses ({V.length - n} left)</button>}</>
}
