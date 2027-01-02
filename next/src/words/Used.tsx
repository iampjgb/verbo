import { useCallback, useDeferredValue, useMemo, useState } from 'react'
import { BOOKS, type Text } from '../lib/bible'
import { isBad, useFile } from '../lib/files'
import { back as home, peek, push } from '../lib/nav'
import type { PageProps } from '../library/more'
import { Choose, Credit, Find, Note, Page, Pick, Seg, Wait, useKept } from '../library/parts'
import { Pill } from '../menu/frame'
import { Sheet } from '../ui/Sheet'
import { arranged, count, counts, ranked, readCounts, versesOf, word, type Counted, type Order, type Ranked, type Scope, type WordFile, type Words } from './data'
import { Bar, LEXF, Rows, useLex, useMade } from './parts'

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
// a word or a book, how often, and a bar beside it
// kw: how wide the numbers before the words are, the same for the whole list
function Line({ r, kw, t, s, lang, n, part, open, go }: { r: number; kw?: number; t: string; s?: string; lang?: string; n: number; part: number; open?: boolean; go: () => void }) {
  return (
    <button type="button" aria-expanded={open} onClick={go} className="flex min-h-[48px] w-full items-center gap-[10px] px-[2px] pt-[7px] pb-[6px] text-[.875rem] line-t active:opacity-70">
      <span style={{ width: kw }} className="min-w-[22px] flex-none text-[.8125rem] font-semibold text-muted">{r}</span>
      <span className="w-[36%] flex-none text-[.9375rem] leading-[1.3] font-semibold [overflow-wrap:anywhere]"><bdi lang={lang}>{t}</bdi>{s && <small className="block text-[max(11px,.78125rem)] leading-[normal] font-normal text-muted">{s}</small>}</span>
      <Bar part={part} /><span className="min-w-[44px] flex-none text-right">{N(n)}<span className="sr-only"> {n === 1 ? 'time' : 'times'}</span></span>
    </button>
  )
}
const NONE: Ranked[] = []
function List({ back }: { back: () => void }) {
  const [s, setS] = useKept<Scope>('tw:s', 'all'), [b, setB] = useKept('tw:b', 0), [l, setL] = useKept<Lang>('tw:l', 'en'), [o, setO] = useKept<Order>('tw:o', 'most'), [q, setQ] = useKept('tw:q', ''), [small, setSmall] = useKept('tw:small', false), [full, setFull] = useKept('tw:full', false), [open, setOpen] = useState<string | null>(null)
  const dq = useDeferredValue(q), { L, A, files } = useCounts(l), all = useMemo(() => A ? ranked(A, L, s, b, small) : NONE, [A, L, s, b, small]), rows = useMemo(() => arranged(all, L, dq, o), [all, L, dq, o])
  const few = !full && rows.length > 10, top = all[0]?.n ?? 1, id = `tw:${l}:${s}:${s === 'book' ? b : ''}:${o}:${small}:${dq.trim()}`
  const kw = useMemo(() => Math.max(22, 6 + 8 * String((few ? rows.slice(0, 10) : rows).reduce((a, y) => Math.max(a, y.r), 1)).length), [rows, few])
  const row = useCallback((y: Ranked) => { const w = L && word(L, y.x.w); return <li key={y.x.w}><Line r={y.r} kw={kw} t={w ? w.lem : y.x.w} s={w ? `${w.tr}, ${w.gl}` : undefined} lang={w ? y.x.w[0] === 'H' ? 'he' : 'el' : undefined} n={y.n} part={y.n / top} go={() => setOpen(y.x.w)} /></li> }, [L, top, kw])
  // under the first ten, as in the live app; above the full list, whose end is 14,000 rows away
  const sw = <div className="mx-[2px] mt-[6px] flex items-center justify-between text-[.90625rem] font-medium"><span>Show small words like {l === 'or' ? '“to” and “in”' : '“the” and “and”'}</span><button type="button" role="switch" aria-label="Show small words" aria-checked={small} onClick={() => setSmall(!small)} className={`relative h-[44px] w-[48px] flex-none before:absolute before:top-[9px] before:left-[3px] before:h-[26px] before:w-[42px] before:rounded-full before:border before:content-[''] ${small ? 'before:border-primary before:bg-primary' : 'before:border-line before:bg-chip'}`}><i className={`absolute top-[12px] h-[20px] w-[20px] rounded-full bg-white shadow-[0_1px_3px_rgba(0,0,0,.35)] ${small ? 'left-[22px]' : 'left-[6px]'}`} /></button></div>
  return (
    <Page id={id} title="Most used words" back={back} gap="gap-[16px]">
      <Seg plain name="Which part of the Bible" list={[['all', 'All'], ['old', 'Old'], ['new', 'New'], ['book', 'One book']]} now={s} on={x => { setS(x); setFull(false) }} />
      {s === 'book' && <Choose wide name="Book" now={String(b)} list={BOOKS.map((x, i) => [String(i), x[0]])} on={x => { setB(+x); setFull(false) }} />}
      <div role="group" aria-label="Language" className="flex flex-wrap items-center gap-[8px]">{([['en', 'English'], ['or', 'Hebrew, Greek']] as const).map(([k, t]) => <Pick key={k} on={l === k} go={() => { setL(k); setQ(''); setFull(false) }}>{t}</Pick>)}</div>
      <div className="flex items-center gap-[8px]"><Find q={q} set={setQ} hint="Find a word" className="min-h-[48px] min-w-0 flex-1! rounded-[14px]" /><Choose round="rounded-[14px]" name="Order" now={o} list={[['most', 'Most first'], ['least', 'Least first'], ['az', 'A to Z']]} on={x => setO(x as Order)} /></div>
      {rows.length > 10 && full && sw}
      {!A ? <Wait files={files} what="The word counts" /> : rows.length ? <div><p role="status" className="sr-only">{dq.trim() ? count(rows.length, 'word') : ''}</p>{few ? <ul>{rows.slice(0, 10).map(row)}</ul> : <Rows key={id} id={id} list={rows} row={row} />}</div> : <Note>No word starts like that here.</Note>}
      {few && <Pill className="w-full" go={() => setFull(true)}>Show the full list, {N(rows.length)} words</Pill>}
      {(few || rows.length <= 10) && sw}
      <Credit>{l === 'or' ? 'Counted in the Hebrew and Greek text, every form of a word together.' : 'Counted in the Berean Standard Bible. Each spelling is its own word, so “son” and “sons” are apart.'}</Credit>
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
    <Sheet title={w ? w.lem : id} sub={`${count(x.t, 'time')} ${inText(l, id)}`} onClose={onClose} foot={<div className="flex flex-wrap gap-[10px]"><Pill pri className="flex-1 whitespace-nowrap" go={() => push(`library/used/${l}/${encodeURIComponent(id)}`)}>{nb > 5 ? `See all ${nb} books` : 'See the verses'}</Pill>{w && <Pill className="flex-1 whitespace-nowrap" go={() => peek({ kind: 'word', id: w.k })}>Word study</Pill>}</div>}>
      {w && <p className="text-[1.0625rem] leading-[1.5] font-semibold">{[w.tr, w.gl].filter(Boolean).join(', ')}</p>}
      {sp && <p className="text-[.9375rem] leading-[1.5]">LORD {N(sp[0])}, Lord {N(sp[1])}. {LORD}</p>}
      <h3 className="mt-[16px] mb-[2px] text-[.875rem] font-semibold text-muted">{nb > 1 ? 'Most in' : 'Only in'}</h3>
      <ul className="flex flex-col gap-[2px]">{top.map(([b, n]) => <li key={b} className="flex min-h-[30px] items-center gap-[8px] py-[4px] text-[.84375rem] text-ink2"><span className="w-[34%] flex-none truncate">{BOOKS[b][0]}</span><span aria-hidden="true" className="min-w-0 flex-1"><i className="block h-[12px] rounded-[6px] bg-primary" style={{ width: `${Math.max(1.5, n / top[0][1] * 100).toFixed(1)}%` }} /></span><span className="w-[44px] flex-none text-right font-semibold">{N(n)}</span></li>)}</ul>
    </Sheet>
  )
}
function WordPage({ l, w: id, back }: { l: Lang; w: string; back: () => void }) {
  const { D, L, A, files } = useCounts(l), x = useMemo(() => A?.find(y => y.w === id), [A, id]), w = L && word(L, id), sp = l === 'en' && id === 'Lord' ? D?.lord : undefined, k = `tw1:${l}:${id}`
  const [o, setO] = useKept<'most' | 'bible'>(k + ':o', 'most'), [open, setOpen] = useKept(k + ':b', -1), list = x ? o === 'most' ? byMost(x) : x.b : [], max = Math.max(1, ...list.map(y => y[1]))
  return (
    <Page id={k} title={w ? w.lem : l === 'or' ? 'Most used words' : id} back={back} gap="gap-[16px]">
      {!A ? <Wait files={files} what="The word counts" /> : !x ? <Note>The list doesn’t have this word.</Note> : <>
        <p className="mx-[2px] text-[.9375rem] leading-[1.5]">{w && <><b className="font-semibold">{w.tr}</b>, {w.gl}. </>}{count(x.t, 'time')} {inText(l, id)}, in {count(x.b.length, 'book')}.</p>
        {sp && <p className="mx-[2px] text-[.875rem] leading-[1.5] text-muted">LORD {N(sp[0])}, Lord {N(sp[1])}. {LORD}</p>}
        <div className="flex flex-wrap items-center gap-[8px]">{w && <Pick on={false} go={() => peek({ kind: 'word', id: w.k })}>Word study</Pick>}<span className="ml-auto"><Choose name="Order" now={o} list={[['most', 'Most first'], ['bible', 'Bible order']]} on={x => setO(x as 'most' | 'bible')} /></span></div>
        <ul>{list.map(([b, n], i) => <li key={b}><Line r={i + 1} t={BOOKS[b][0]} n={n} part={n / max} open={open === b} go={() => setOpen(open === b ? -1 : b)} />{open === b && <Verses l={l} w={id} b={b} />}</li>)}</ul></>}
      <Credit>Tap a book to read the verses, in the Berean Standard Bible.{l === 'or' ? ' Word data from STEPBible.org (CC BY 4.0).' : ''}</Credit>
    </Page>
  )
}
function Verses({ l, w, b }: { l: Lang; w: string; b: number }) {
  const f = `bsb/${b}.json`, g = l === 'or' ? `ilx/${b}.json` : null, T = useFile<Text>(f), I = useFile<Words>(g), [n, setN] = useKept(`tw2:${l}:${w}:${b}`, 20), V = useMemo(() => T && (I || !g) ? versesOf(w, b, T, I ?? null) : null, [T, I, g, w, b]), bad = [f, g].filter(x => x && isBad(x)) as string[]
  if (!V) return bad.length ? <Wait files={bad} what="The verses" /> : <Note>Loading…</Note>
  return <>
    <ul>{V.slice(0, n).map(v => <li key={`${v.c}:${v.v}`}><button type="button" onClick={() => peek({ kind: 'verse', b, c: v.c, v: v.v })} className="block w-full pt-[8px] pr-[4px] pb-[8px] pl-[32px] font-serif text-[.96875rem] leading-[1.5] active:opacity-70"><b className="block text-[.8125rem] leading-[normal] font-semibold text-ref font-sans">{BOOKS[b][0]} {v.c}:{v.v}</b>{v.p.map((p, i) => p.m ? <mark key={i} className="rounded-[4px] bg-chip px-[2px] font-semibold text-current">{p.t}</mark> : <span key={i}>{p.t}</span>)}</button></li>)}</ul>
    {V.length > n && <button type="button" className="relative min-h-[36px] pt-[8px] pl-[32px] after:absolute after:inset-x-0 after:-inset-y-[5px] after:content-[''] text-[.84375rem] font-semibold active:opacity-70" onClick={() => setN(n + 40)}>Show more verses<span className="sr-only"> ({V.length - n} left)</span></button>}</>
}
