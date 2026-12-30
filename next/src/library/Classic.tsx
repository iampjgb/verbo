import { useMemo } from 'react'
import { get, type Spot } from '../lib/store'
import { Book, type Work } from './Book'
import { again, useEpub } from './epub'
import { isBad, useFile } from './files'
import gen from './gen.json'
import { Page } from './parts'
import { Source } from './Commentary'

export type Pre = { id: string; file: string; title: string; author: string; desc: string }
export const PRE = gen.pre as Pre[]

// library/bk/pre-confessions   library/bk/pre-confessions/4
export function Classic({ id, sec, back }: { id: string; sec?: string; back: () => void }) {
  const P = PRE.find(x => x.id === id)!, e = useEpub(P.file), vm = useFile('conc/vmap.json')
  const work = useMemo<Work | null>(() => e.made ? { id, title: P.title, secs: e.made.secs, toc: e.made.toc, credit: <><p>{P.title}, by {P.author}.</p><Source id={id} /></> } : null, [e.made, id, P])
  const aim = useMemo(() => ({ sec: +(sec ?? 0) }), [sec]), exact = useMemo(() => (history.state?.at ?? (sec ? null : get('shelf').places[id] ?? null)) as Spot | null, [id, sec])
  if (!work || !(vm || isBad('conc/vmap.json'))) return (
    <Page id="wait" title={P.title} back={back}>{e.bad
      ? <div className="card my-4 p-4 text-[.9375rem]" role="alert"><p>This book couldn’t be loaded. Check your internet, then try again.</p><button type="button" className="btn mt-3 bg-primary text-on-primary" onClick={() => again(P.file)}>Try again</button></div>
      : <p role="status" className="py-6 text-muted">Opening the book…</p>}</Page>
  )
  return <Book work={work} aim={aim} exact={exact} back={back} />
}
