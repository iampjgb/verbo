import { useEffect, useRef, useState } from 'react'
import { peek, push, type At } from '../lib/nav'
import { small } from '../lib/store'
import type { PageProps } from '../library/more'
import { Chips, Credit, Page, Row, Wait, useKept } from '../library/parts'
import { personArt, retryEnts, useEnts, type Ents } from '../study/data'
import { Fail, Img, tellNext, useArt } from '../study/parts'
import { ADAM, lineOf, type Line, type Lines, type Name, type Section } from './line'
import { findKin, kinLine } from './lists'
import { meanOf, useNames } from './names'
import { Card, CountSheet, Frame, LINES, Pill, Search, useLines } from './parts'
import { genTree, type Trail, type Tree } from './tree'

// Genealogy: library/gen. A person to stand at in the tree is handed over here, by a profile or by a count
let goal: { id: number; trail?: Trail | null } | null = null
export function openTree(id: number, trail?: Trail) { goal = { id, trail }; push('library/gen') }
const family = (id: number) => peek(tellNext({ kind: 'person', id: 'fp' + id } as At, { tab: 'family' }))
type View = 'tree' | 'list'

export default function Genealogy({ back }: PageProps) {
  const { E, bad } = useEnts(), L = useLines(), [v0, setV] = useKept<View>('gen:view', small('who-gen') === 'list' ? 'list' : 'tree'), [q, setQ] = useKept('gen:q', ''), G = E && L ? lineOf(E, L) : null, dq = q.trim().toLowerCase(), v = goal ? 'tree' : v0
  useEffect(() => { if (goal && v0 !== 'tree') setV('tree') })
  const pick = (x: View) => { small('who-gen', x); setV(x); setQ('') }
  const tools = <div className="flex items-center gap-2"><Pill on={v === 'tree'} go={() => pick('tree')}>Tree</Pill><Pill on={v === 'list'} go={() => pick('list')}>List</Pill><Search q={q} set={setQ} hint="Find a person" /></div>
  const wait = bad ? <Fail what="People and places" go={retryEnts} /> : <Wait files={[LINES]} what="The family lines" />
  if (v === 'tree' && !dq) return <Frame title="Genealogy" back={back} tools={tools}>{G && E ? <TreeView E={E} G={G} /> : <div className="px-5">{wait}</div>}</Frame>
  return (
    <Page id={dq ? 'gen:find' : 'gen:list'} title="Genealogy" back={back} pin={tools}>
      {!G || !E || !L ? wait : dq ? <Hits E={E} q={dq} go={n => { if (v === 'tree' && G.has(n)) { goal = { id: n }; (document.activeElement as HTMLElement | null)?.blur(); setQ('') } else family(n) }} /> : <ListView L={L} />}
    </Page>
  )
}

function TreeView({ E, G }: { E: Ents; G: Line }) {
  const el = useRef<HTMLDivElement>(null), tree = useRef<Tree | null>(null), [card, setCard] = useState<number | null>(null), [cnt, setCnt] = useState<number | null>(null), M = useNames(), names = useRef(M), was = useRef('')
  names.current = M
  useEffect(() => {
    const g = goal; goal = null
    const t = tree.current = genTree(el.current!, G, { tap: setCard, count: setCnt, names: () => names.current.set(!names.current.on) }, names.current.on, i => meanOf(names.current.N, i), g)
    return () => { t.end(); tree.current = null }
  }, [G])
  // the switch, and the file of the meanings when it has come
  const sig = `${M.on}|${!!M.N}`; useEffect(() => { if (was.current && was.current !== sig) tree.current?.names(M.on, i => meanOf(M.N, i)); was.current = sig }, [sig, M])
  return <>
    <div ref={el} className="gtv" role="group" aria-label="Family tree from Adam to Jesus" />
    {card != null && <Card key={card} E={E} G={G} id={card} close={() => setCard(null)} to={i => { if (tree.current?.go(i)) setCard(null); else setCard(i) }} />}
    {cnt != null && <CountSheet E={E} G={G} a={ADAM} b={cnt} close={() => setCnt(null)} show={(i, t) => { setCnt(null); tree.current?.go(i, 500, t) }} />}
  </>
}

const Face = ({ n, size = 'h-9 w-9' }: { n: number; size?: string }) => { const a = personArt(n)?.face; return a ? <span className={`${size} flex-none overflow-hidden rounded-full bg-chip`}><Img src={a} alt="" className="h-full w-full object-cover object-[center_15%]" /></span> : null }
function Hits({ E, q, go }: { E: Ents; q: string; go: (n: number) => void }) {
  useArt(); const l = findKin(E, q)
  return <><ul className="card px-4 py-1 empty:hidden">{l.slice(0, 40).map(f => <li key={f.id}><Row lead={<Face n={f.n} />} t={f.name} s={kinLine(E, f)} onClick={() => go(f.n)} /></li>)}</ul>
    <p role="status" className="mt-4 text-[.9375rem] text-muted">{!l.length ? 'No one by that name. Try another spelling.' : l.length > 40 ? `Showing 40 of ${l.length.toLocaleString('en-US')}. Type more of the name.` : ''}</p></>
}

// ---------- the list: chains from father to son, the tribes by mother, kings and priests in order
const Box = ({ x }: { x: Name }) => <button type="button" aria-label={`${x[1]}, ${x[2]}. Open family`} onClick={() => family(x[0])} className="card flex min-h-13 w-full max-w-59 items-center gap-2.5 border border-line px-3 py-2"><Face n={x[0]} /><span className="min-w-0"><b className="block text-[.9375rem] leading-snug font-semibold [overflow-wrap:anywhere]">{x[1]}</b><span className="block text-[.78rem] leading-snug text-muted">{x[3] ? `${x[3]} · ` : ''}{x[2]}</span></span></button>
const Chain = ({ l }: { l: Name[] }) => <ol className="flex flex-col items-center">{l.map((x, i) => <li key={i} className="flex w-full flex-col items-center">{i > 0 && <span aria-hidden="true" className="h-3 w-0.5 bg-control opacity-60" />}<Box x={x} /></li>)}</ol>
const Note = ({ children }: { children: string }) => <p className="mb-3 text-[.875rem] leading-normal text-muted">{children}</p>
function ListView({ L }: { L: Lines }) {
  useArt(); const [k, setK] = useKept('gen:k', 'adam'), l = L.find(x => x.k === k) ?? L[0]
  const body = (g: Section) => g.two ? <div className="grid grid-cols-2 items-start gap-3">{g.two.map(t => <div key={t.t}><h3 className="mb-2 text-center text-[.875rem] leading-snug font-semibold">{t.t}</h3><Chain l={t.p} />{t.n && <div className="mt-3"><Note>{t.n}</Note></div>}</div>)}</div>
    : k === 'tribes' ? <div className="grid grid-cols-2 gap-2 *:max-w-none">{g.p!.map(x => <Box key={x[0]} x={x} />)}</div>
    : k === 'kings' ? <ol className="card px-4 py-1">{g.p!.map((x, i) => <li key={i}><Row lead={<span aria-hidden="true" className="w-6 flex-none text-center text-[.875rem] text-muted">{i + 1}</span>} t={x[1]} s={`${x[3] ? `${x[3]} · ` : ''}${x[2]}`} onClick={() => family(x[0])} /></li>)}</ol>
    : <Chain l={g.p!} />
  return <>
    <Chips name="Family line" list={L.map(x => [x.k, x.t])} now={l.k} on={setK} />
    <p className="mt-3 text-[.875rem] text-muted">{l.s}</p>
    {l.sec.map(g => <section key={g.t} className="mt-6"><h2 className="mb-2.5 text-[1rem] font-semibold">{g.t}</h2>{g.n && <Note>{g.n}</Note>}{body(g)}</section>)}
    <Credit>Lines follow the verses shown under each name. Family records: Theographic Bible Metadata, CC BY-SA 4.0. Pictures are credited on each person’s page.</Credit>
  </>
}
