import { useDeferredValue, useMemo } from 'react'
import type { PageProps } from '../library/more'
import { Chips, Credit, Find, Note, Page, Steps, Wait, useKept } from '../library/parts'
import { FILE, KINDS, find, useThings, type Kind } from './data'
import { ThingRow } from './parts'
import { ThingPage } from './Thing'

// Things: library/things, and library/things/<key> for one of them
export default function Things({ path, back }: PageProps) { return path ? <ThingPage id={path} /> : <List back={back} /> }
function List({ back }: { back: () => void }) {
  const T = useThings(), [q, setQ] = useKept('th:q', ''), dq = useDeferredValue(q).trim().toLowerCase(), [k, setK] = useKept<Kind>('th:k', 'all'), [c, setC] = useKept('th:c', '')
  const l = useMemo(() => T ? find(T, dq, k, c) : [], [T, dq, k, c]), id = `things:${k}:${c}:${dq}`
  return (
    <Page id={id} title="Things" back={back}>
      <Find q={q} set={setQ} hint="Find an object, animal or plant" />
      <Chips name="Show" className="-mx-[20px] px-[20px] py-[2px]" list={[['all', 'All'], ['o', 'Objects'], ['a', 'Animals'], ['p', 'Plants']]} now={k} on={x => { setK(x); setC('') }} />
      {k === 'o' && <Chips name="Kind of object" className="-mx-[20px] px-[20px] py-[2px]" list={KINDS.map(x => [x, x])} now={c} on={x => setC(x === c ? '' : x)} />}
      {!T ? <Wait files={[FILE]} what="Things" /> : <>
        {l.length ? <p role="status" className="sr-only">{`${l.length} ${l.length === 1 ? 'thing' : 'things'}`}</p> : <Note>Nothing matches. Try one word, like lamp or lion.</Note>}
        <Steps key={id} id={id} list={l} row={x => <li key={x.key}><ThingRow x={x} /></li>} />
      </>}
      <Credit>From the handbooks of the United Bible Societies (CC BY-SA 4.0), shortened. Summaries: ACAI (CC BY-SA 4.0).</Credit>
    </Page>
  )
}
