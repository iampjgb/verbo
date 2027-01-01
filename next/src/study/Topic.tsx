import { lazy, Suspense, useMemo } from 'react'
import { bookName } from '../lib/bible'
import { peek } from '../lib/nav'
import { failed, useEnts, useFile } from './data'
import { Body, Credit, EntLine, H, Head, Line, More, Msg, VerseLine, Wait, useKept } from './parts'
import { themeOf, useThemes } from './themes'
import { about, covers, kindOf, label, topicFile, type Index, type Names, type Sub } from './topics'

const Theme = lazy(() => import('./Theme'))

// from anywhere but Study's own list, a topic that the Dictionary of Bible Themes has too opens there (xTopPeek)
export default function Topic({ id }: { id: string }) {
  const [here] = useKept<number[] | null>('here', null), X = useThemes(), I = useFile<Index>('topics/index.json'), { E, bad } = useEnts()
  const [only] = useKept<number[] | null>('only', null)
  if (only) return <Only id={id} at={only} />
  if (here) return <Nave id={id} />
  if ((!X && !failed('dbt/ix1.gz')) || (!E && !bad) || (!I && !failed('topics/index.json'))) return <><Head title="Opening…" /><Body><Msg>Loading…</Msg></Body></>
  const th = I && X && kindOf(E, I, +id) === 't' ? themeOf(X, +id) : -1
  return th >= 0 ? <Suspense fallback={<><Head title="Opening…" /><Body><Msg>Loading…</Msg></Body></>}><Theme at={{ kind: 'theme', id: String(th) }} /></Suspense> : <Nave id={id} />
}
// the verses of one chapter that a topic names: [book, chapter, verse, verse…], from Home's In this chapter
function Only({ id, at }: { id: string; at: number[] }) {
  const I = useFile<Index>('topics/index.json'), t = I?.[+id], [b, c, ...vs] = at
  return (
    <>
      <Head title={t?.[0] ?? 'Topic'} />
      <Body>
        {!I ? <Wait f="topics/index.json" what="The topics" /> : vs.length ? vs.slice(0, 80).map(v => <VerseLine key={v} r={[b, c, v]} />) : <VerseLine r={[b, c, 0]} />}
        {vs.length > 80 && <Msg>and {vs.length - 80} more</Msg>}
      </Body>
    </>
  )
}
function Nave({ id }: { id: string }) {
  const n = +id, I = useFile<Index>('topics/index.json'), N = useFile<Names>('topics/name.json'), t = I?.[n], f = I && t ? topicFile(I, n) : null, F = useFile<Record<string, Sub[]>>(f), { E } = useEnts()
  const [here] = useKept<number[] | null>('here', null), [show, setShow] = useKept('show', 12)
  // the entries that name the verse it was opened from come first
  const L = useMemo(() => { const l = (F?.[n] ?? []).filter(x => !x[2] && x[1].length), on = (x: Sub) => !!here && x[1].some(r => covers(r, here[0], here[1], here[2])); return { on: l.filter(on), all: [...l.filter(on), ...l.filter(x => !on(x))], see: (F?.[n] ?? []).filter(x => x[2]).map(x => x[0].replace(/^See\s+/i, '').trim()) } }, [F, n, here])
  if (!t || !I) return <><Head title="Topic" /><Body>{I ? <Msg>Verbo has no such topic.</Msg> : <Wait f="topics/index.json" what="The topics" />}</Body></>
  const who = about(E, I, n), see = L.see.map(s => [s, I.findIndex(z => z[0].toLowerCase() === s.toLowerCase())] as const).filter(x => x[1] >= 0)
  return (
    <>
      <Head title={t[0]} sub={`Topic${t[2] ? ` · ${t[2].toLocaleString('en-US')} ${t[2] === 1 ? 'reference' : 'references'}` : ''}`} />
      <Body>
        {who && <EntLine f={who} />}
        {!F ? <Wait f={f} what="This topic" /> : <>
          {here && L.on.length > 0 && L.on.length < L.all.length && <p className="pb-1 text-[.8125rem] text-muted">The entries on {bookName(here[0])} {here[1]}{here[2] ? `:${here[2]}` : ''} come first.</p>}
          {L.all.slice(0, show).map((x, i) => <Entry key={i} t={label(E, I, N, x[0], n)} l={x[1]} k={'g' + i} here={i < L.on.length ? here : null} />)}
          {L.all.length > show && <More n={`Show more entries (${L.all.length - show} left)`} go={() => setShow(show + 30)} />}
          {see.length > 0 && <><H>See also</H>{see.map(([s, i]) => <Line key={i} t={I[i][0] || s} s={`${I[i][2].toLocaleString('en-US')} ${I[i][2] === 1 ? 'reference' : 'references'}`} go={() => peek({ kind: 'topic', id: String(i) })} />)}</>}
          {!L.all.length && !see.length && <Msg>Nave’s lists no verses here.</Msg>}
        </>}
        <Credit>From Nave’s Topical Bible (public domain).</Credit>
      </Body>
    </>
  )
}
function Entry({ t, l, k, here }: { t: string; l: number[][]; k: string; here: number[] | null }) {
  const [n, setN] = useKept(k, 4), s = here ? [...l].sort((a, b) => +covers(b, here[0], here[1], here[2]) - +covers(a, here[0], here[1], here[2])) : l
  return <section><H>{t}</H>{s.slice(0, n).map((r, i) => <VerseLine key={r.join() + i} r={r} />)}{l.length > n && <button type="button" className="btn bg-chip" onClick={() => setN(n + 40)}>{l.length - n} more</button>}</section>
}
