import { useEffect, useRef, useState } from 'react'
import { peek, push, type At } from '../lib/nav'
import { small } from '../lib/store'
import type { PageProps } from '../library/more'
import { CardRow, Chips, Credit, Find, Page, Pick, Rows, Thumb, Wait, useKept } from '../library/parts'
import { personArt, retryEnts, useEnts, type Ents } from '../study/data'
import { Fail, tellNext, useArt } from '../study/parts'
import { ADAM, lineOf, type Line, type Lines, type Name, type Section } from './line'
import { findKin, kinLine } from './lists'
import { meanOf, useNames } from './names'
import { Card, CountSheet, Frame, LINES, useLines } from './parts'
import { genTree, type Trail, type Tree } from './tree'

// Genealogy: library/gen. A person to stand at in the tree is handed over here, by a profile or by a count
let goal: { id: number; trail?: Trail | null } | null = null
export function openTree(id: number, trail?: Trail) { goal = { id, trail }; push('library/gen') }
const family = (id: number) => peek(tellNext({ kind: 'person', id: 'fp' + id } as At, { tab: 'family' }))
type View = 'tree' | 'list'

export default function Genealogy({ back }: PageProps) {
  const { E, bad } = useEnts(), L = useLines(), [v0, setV] = useKept<View>('gen:view', small('gnview') === '"list"' ? 'list' : 'tree'), [q, setQ] = useKept('gen:q', ''), G = E && L ? lineOf(E, L) : null, dq = q.trim().toLowerCase(), v = goal ? 'tree' : v0
  useEffect(() => { if (goal && v0 !== 'tree') setV('tree') })
  const pick = (x: View) => { small('gnview', JSON.stringify(x)); setV(x); setQ('') }
  const tools = <div className="flex flex-none items-center gap-[8px] px-[20px] pt-[4px] pb-[10px] [&_svg]:[zoom:1]!"><Pick on={v === 'tree'} go={() => pick('tree')}>Tree</Pick><Pick on={v === 'list'} go={() => pick('list')}>List</Pick><Find q={q} set={setQ} hint="Find a person" className="min-h-[46px] min-w-0 grow basis-0 rounded-[22px]" /></div>
  const wait = bad ? <Fail what="People and places" go={retryEnts} /> : <Wait files={[LINES]} what="The family lines" />
  if (v === 'tree' && !dq) return <Frame title="Genealogy" back={back} tools={tools}>{G && E ? <TreeView E={E} G={G} /> : <div className="px-[20px]">{wait}</div>}</Frame>
  return (
    <Page id={dq ? 'gen:find' : 'gen:list'} title="Genealogy" back={back} top={tools}>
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

const Face = ({ n }: { n: number }) => { const a = personArt(n)?.face; return a ? <Thumb src={a} className="h-[36px] w-[36px] rounded-[18px] bg-chip bg-center" /> : null }
function Hits({ E, q, go }: { E: Ents; q: string; go: (n: number) => void }) {
  useArt(); const l = findKin(E, q)
  return <><Rows className="mt-[10px]">{l.slice(0, 40).map(f => <CardRow key={f.id} lead={<Face n={f.n} />} t={f.name} s={kinLine(E, f)} go={() => go(f.n)} />)}</Rows>
    <p role="status" className="mx-[4px] my-[16px] text-muted empty:hidden">{!l.length ? 'No one by that name. Try another spelling.' : l.length > 40 ? `Showing 40 of ${l.length.toLocaleString('en-US')}. Type more of the name.` : ''}</p></>
}

// ---------- the list: chains from father to son, the tribes by mother, kings and priests in order
const Box = ({ x }: { x: Name }) => <button type="button" onClick={() => family(x[0])} className="flex min-h-[52px] w-full max-w-[236px] items-center gap-[10px] rounded-[16px] border border-line bg-surface px-[12px] py-[8px] shadow-1 active:opacity-70"><Face n={x[0]} /><span className="min-w-0"><b className="block text-[.9375rem] leading-[1.3] font-semibold [overflow-wrap:anywhere]">{x[1]}</b><small className="block text-[max(11px,.78125rem)] leading-[1.35] text-muted">{x[3] ? `${x[3]} · ` : ''}{x[2]}</small></span></button>
const Chain = ({ l }: { l: Name[] }) => <ol className="flex flex-col items-center">{l.map((x, i) => <li key={i} className="flex w-full flex-col items-center">{i > 0 && <span aria-hidden="true" className="h-[12px] w-[2px] bg-control opacity-60" />}<Box x={x} /></li>)}</ol>
const Note = ({ children, className = 'mb-[12px] text-[.875rem]' }: { children: string; className?: string }) => <p className={`leading-[1.5] text-muted ${className}`}>{children}</p>
function ListView({ L }: { L: Lines }) {
  useArt(); const [k, setK] = useKept('gen:k', 'adam'), l = L.find(x => x.k === k) ?? L[0]
  const body = (g: Section) => g.two ? <><div aria-hidden="true" className="relative mx-[25%] h-[16px] overflow-hidden opacity-60 before:absolute before:inset-x-0 before:top-0 before:h-[40px] before:rounded-[10px] before:border-2 before:border-control before:content-['']" /><div className="grid grid-cols-2 items-start gap-[12px]">{g.two.map(t => <div key={t.t}><h3 className="mb-[8px] text-center text-[.875rem] leading-[1.35] font-semibold">{t.t}</h3><Chain l={t.p} />{t.n && <Note className="my-[12px] text-[.8125rem]">{t.n}</Note>}</div>)}</div></>
    : k === 'tribes' ? <div className="grid grid-cols-2 gap-[8px] *:max-w-none">{g.p!.map(x => <Box key={x[0]} x={x} />)}</div>
    : k === 'kings' ? <Rows>{g.p!.map((x, i) => <CardRow key={i} lead={<span aria-hidden="true" className="w-[24px] flex-none text-center text-[.8125rem] font-medium text-muted">{i + 1}</span>} t={x[1]} s={`${x[3] ? `${x[3]} · ` : ''}${x[2]}`} go={() => family(x[0])} />)}</Rows>
    : <Chain l={g.p!} />
  return <>
    <Chips name="Family line" list={L.map(x => [x.k, x.t])} now={l.k} on={setK} className="-mx-[20px] mt-[12px] mb-[6px] px-[20px] py-[2px]" />
    <Note className="mt-[6px] mb-[16px] text-[.875rem]">{l.s}</Note>
    {l.sec.map(g => <section key={g.t} className="mb-[22px]"><h2 className="mb-[10px] text-[1rem] leading-[1.35] font-semibold">{g.t}</h2>{g.n && <Note>{g.n}</Note>}{body(g)}</section>)}
    <Credit>Lines follow the verses shown under each name. Family records: Theographic Bible Metadata, CC BY-SA 4.0.</Credit>
  </>
}
