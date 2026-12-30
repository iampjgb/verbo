import { useMemo } from 'react'
import { BOOKS, bookName, type Text } from '../lib/bible'
import { useData } from '../lib/data'
import { peek } from '../lib/nav'
import { counter, undelta, useFile } from './data'
import { Body, Chip, Credit, H, Head, More, Msg, Paras, Segs, Tabs, Wait, useKept } from './parts'
import { setCounts } from './text'
import { entryOf, kind, lemma, letters, meaning, num, parts, statFile, useCount, type Lex } from './words'
import { rxOf } from './topics'

type Stat = Record<string, [number[], [string, number][], number]>
const N = (n: number) => n.toLocaleString('en-US')
export default function Word({ id }: { id: string }) {
  const p = parts(id), lf = p ? `lex/${p.L}.json` : null, X = useFile<Lex>(lf), hit = useMemo(() => X ? entryOf(X, id) : null, [X, id]), e = hit?.e
  const sf = statFile(id), S = useFile<Stat>(sf), VM = useFile<number[][]>('conc/vmap.json'), [tab, setTab] = useKept<'mean' | 'uses'>('tab', 'mean'); setCounts(VM)
  const at = counter(VM), st = p ? S?.[p.n] : undefined, G = useMemo(() => { if (!st || !at) return null; const by = new Map<number, number[][]>(); const all = undelta(st[0]).map(at); for (const r of all) { const l = by.get(r[0]); if (l) l.push(r); else by.set(r[0], [r]) } return { by, n: all.length, uses: st[2], kjv: st[1] } }, [st, !!at])
  const M = useMemo(() => e && p ? meaning(e, p.L) : null, [e, id])
  if (!p) return <><Head title="Word" /><Body><Msg>Verbo has no such word.</Msg></Body></>
  const he = p.L === 'H', top = G?.kjv.find(x => x[0] !== 'o'), kj = (G?.kjv ?? []).filter(x => x[0] !== 'o'), got = (G?.kjv ?? []).reduce((a, x) => a + x[1], 0)
  return (
    <>
      <Head title={e ? <><span lang={he ? 'he' : 'el'} dir={he ? 'rtl' : 'ltr'} className="text-[1.5rem]">{lemma(e[0])}</span> <span className="ml-1.5 font-sans text-[1.0625rem]">{letters(e[1])}</span></> : num(id)} sub={e ? [e[3].split(':')[0].trim(), kind(e[2], p.L), `Strong’s ${num(id)}`].filter(Boolean).join(' · ') : undefined} />
      <Tabs name="Word sections" list={[['mean', 'Meaning'], ['uses', G ? `Verses ${N(G.n)}` : 'Verses']]} now={tab} on={setTab} />
      <Body k={tab}>
        {tab === 'mean' ? !X ? <Wait f={lf} what="The dictionary" /> : !e || !M ? <Msg>This number isn’t in the dictionary.</Msg> : <>
          <div className="grid grid-cols-3 gap-2">{[[N(G?.uses ?? useCount(id, e)), (G?.uses ?? useCount(id, e)) === 1 ? 'use' : 'uses'], ...(G ? [[N(G.n), G.n === 1 ? 'verse' : 'verses']] : []), ...(top ? [[top[0], 'KJV, most often']] : [])].map(([a, b]) => <div key={b} className="rounded-2xl bg-chip px-3 py-2.5"><b className="block truncate font-semibold">{a}</b><span className="text-[.8125rem] text-muted">{b}</span></div>)}</div>
          {M.head && <p className="mt-4 font-serif text-[1.1875rem] font-semibold">{M.head}</p>}
          {M.senses.length > 0 && <><H>{he ? 'Meanings' : 'How it is used'}</H><ol className="text-[.9375rem] leading-[1.6]">{M.senses.map((s, i) => <li key={i} className={`mb-3 ${s.n ? 'relative pl-6' : ''}`}>{s.n && <b className="absolute left-0 font-semibold text-muted">{s.n}</b>}<span className="font-semibold"><Segs l={s.title} /></span>{s.subs.length > 0 && <ul className="mt-1">{s.subs.map((u, j) => <li key={j} className={u.tag ? 'mt-1' : `relative pl-4 before:absolute before:left-0 before:text-muted before:content-['•'] ${u.deep ? 'ml-4' : ''}`}>{u.tag && <span className="mr-1.5 rounded-md bg-chip px-1.5 py-0.5 text-[.8125rem] text-muted">{u.tag}</span>}<Segs l={u.segs} /></li>)}</ul>}</li>)}</ol></>}
          {M.paras.length > 0 && <div className="mt-3"><Paras l={M.paras.map(segs => ({ k: 'p', segs }))} /></div>}
          {M.notes.length > 0 && <details className="mt-3 rounded-2xl bg-chip px-4 py-1"><summary className="flex min-h-11 cursor-pointer items-center font-semibold">Scholar notes</summary><p className="pb-3 text-[.875rem] leading-relaxed"><Segs l={M.notes} /></p></details>}
          {kj.length > 0 && <><H>In the King James Version</H><p className="flex flex-wrap gap-2">{kj.slice(0, 12).map(([w, n]) => <span key={w} className="rounded-full bg-chip px-3 py-1.5 text-[.875rem] font-medium">{w} <span className="text-muted">{N(n)}</span></span>)}</p><p className="mt-2 text-[.75rem] leading-relaxed text-muted">{got > G!.uses ? `These add up to ${N(got)} for ${N(G!.uses)} uses, because one use can be more than one KJV word.` : `Verbo matched ${N(got)} of ${N(G!.uses)} uses to a KJV word.`} The counts are close but not exact.</p></>}
          <Credit>Meaning: STEP Bible (STEPBible.org), Tyndale House, CC BY 4.0.{he ? '' : ' Greek entries draw on Abbott-Smith.'}</Credit>
        </> : G ? <Uses by={G.by} n={G.n} words={kj.map(x => x[0])} /> : S && !st ? <Msg>Verbo has no list of verses for this word.</Msg> : <Wait f={sf} what="The verses" />}
      </Body>
    </>
  )
}
// every verse, by book. A short list is all open; a long one opens a book at a time
function Uses({ by, n, words }: { by: Map<number, number[][]>; n: number; words: string[] }) {
  const L = [...by].sort((a, b) => a[0] - b[0]), few = n <= 10, [open, setOpen] = useKept<number>('book', L[0]?.[0] ?? -1), max = [...by].sort((a, b) => b[1].length - a[1].length).slice(0, 3)
  return <>
    {!few && L.length > 3 && <><H>Most in</H><div className="mb-2 flex flex-wrap gap-2">{max.map(([b, l]) => <Chip key={b} on={open === b} go={() => setOpen(b)}>{BOOKS[b][0]} {l.length}</Chip>)}</div></>}
    {L.map(([b, l]) => { const on = few || open === b; return <section key={b}>
      {few ? <H>{BOOKS[b][0]}</H> : <button type="button" aria-expanded={on} onClick={() => setOpen(on ? -1 : b)} className="flex min-h-12 w-full items-center gap-2"><span className="flex-1 font-semibold">{BOOKS[b][0]}</span><span className="text-[.875rem] text-muted">{l.length} {l.length === 1 ? 'verse' : 'verses'}</span><span aria-hidden="true" className="w-4 text-center text-muted">{on ? '▾' : '▸'}</span></button>}
      {on && <Verses l={l} words={words} />}
    </section> })}
    <Credit>Verses: King James Version, matched with STEPBible.org data, CC BY 4.0.</Credit>
  </>
}
function Verses({ l, words }: { l: number[][]; words: string[] }) {
  const [n, setN] = useKept('m' + l[0][0], 40), T = useData<Text>(`kjv/${l[0][0]}.json`)
  return <>{l.slice(0, n).map(([b, c, v]) => {
    const t = T?.[c]?.[v - 1], w = t ? words.find(x => rxOf(x).test(t)) : undefined, m = w ? rxOf(w).exec(t!) : null
    return <button key={c + ':' + v} type="button" onClick={() => peek({ kind: 'verse', b, c, v })} className="-mx-2 block w-[calc(100%+16px)] rounded-2xl px-2 py-2"><span className="block text-[.875rem] font-semibold text-ref">{bookName(b)} {c}:{v}</span><span className="line-clamp-4 font-serif text-[1rem] leading-[1.55]">{!t ? 'Loading…' : m ? <>{t.slice(0, m.index)}<b className="font-semibold">{m[0]}</b>{t.slice(m.index + m[0].length)}</> : t}</span></button>
  })}{l.length > n && <More n={`Show more (${l.length - n} left)`} go={() => setN(n + 100)} />}</>
}
