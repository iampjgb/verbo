import { peekClose, push, type At } from '../lib/nav'
import { clean } from '../notes/plain'
import type { Cite } from './cites'
import { useEnts } from './data'
import { Foot, Main } from './kit'
import { Body, Head, Html, Msg, VerseLine, useKept } from './parts'

// Small pages of a list: what the plain notes say about one phrase, a passage of one of your books, and the verses of one line of a topic
export type Refs = { t: string; l: number[][]; why?: (string | 0)[] }
export type Pn = { r: string; t: string; h: string }
export default function More({ at }: { at: Extract<At, { kind: 'more' }> }) {
  const [pn] = useKept<Pn | null>('pn', null), [cite] = useKept<Cite | null>('cite', null), [refs] = useKept<Refs | null>('refs', null), { E } = useEnts()
  if (at.id === 'refs' && refs) return <><Head title={refs.t} sub={`${refs.l.length} ${refs.l.length === 1 ? 'reference' : 'references'}`} /><Body>{refs.l.map((r, i) => <VerseLine key={i} r={r} note={refs.why?.[i] || undefined} />)}</Body></>
  if (at.id === 'pn' && pn) return <><Head title={pn.r} /><Body>{pn.t && <p className="mb-[.6em] font-serif text-[1.125rem] leading-[1.5] font-medium">{pn.t}</p>}<Html html={clean(pn.h)} E={E} /></Body></>
  if (!cite) return <><Head title="Study" /><Body><Msg>Nothing to show.</Msg></Body></>
  const i = cite.full.indexOf(cite.hit)
  return <>
    <Head title={cite.src} sub={`${cite.sec} · cites ${cite.ref}`} />
    <Body><p className="my-[4px] font-serif text-[1.0625rem] leading-[1.65] whitespace-pre-line">{i < 0 ? cite.full : <>{cite.full.slice(0, i)}<mark className="hit">{cite.hit}</mark>{cite.full.slice(i + cite.hit.length)}</>}</p></Body>
    <Foot><Main go={() => { peekClose(true); push(cite.to) }}>Open in book</Main></Foot>
  </>
}
