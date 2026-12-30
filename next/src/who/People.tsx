import { lazy, Suspense, useDeferredValue, useMemo } from 'react'
import { peek } from '../lib/nav'
import type { PageProps } from '../library/more'
import { Credit, Find, Letters, Page, Row, Steps, useKept } from '../library/parts'
import { personArt, retryEnts, useEnts, type Ent, type Ents } from '../study/data'
import { Fail, Img, Msg, useArt } from '../study/parts'
import { quote, textFile, type Text } from '../lib/bible'
import { useData } from '../lib/data'
import { find, known, named, title, verses, who, type Kind } from './lists'

const Profile = lazy(() => import('./Profile'))
// People and places: library/people, and the full page of a person, place or event: library/people/fp57[/tab]
export default function People({ path, back }: PageProps) {
  const [id, tab] = path.split('/')
  return /^f[ple]\d{1,5}$/.test(id) ? <Suspense fallback={<div className="p-6"><Msg>Opening…</Msg></div>}><Profile key={id} id={id} tab={tab} back={back} /></Suspense> : <List back={back} />
}
const Face = ({ f, big }: { f: Ent; big?: boolean }) => { const a = f.kind === 'person' ? personArt(f.n)?.face : ''; return <span aria-hidden="true" className={`flex flex-none items-center justify-center overflow-hidden rounded-full bg-tint font-semibold text-primary ${big ? 'h-16 w-16 text-[1.25rem]' : 'h-11 w-11 text-[1rem]'}`}>{a ? <Img src={a} alt="" className="h-full w-full object-cover object-[center_15%]" /> : f.name[0].toUpperCase()}</span> }
const open = (f: Ent) => peek({ kind: f.kind, id: f.id })

// nothing is known beyond the verse: the verse itself
function First({ f }: { f: Ent }) {
  const [b, c, v] = (f.verses[0] ?? '').split('.').map(Number), t = useData<Text>(v ? textFile('BSB', b) : null)?.[c]?.[v - 1]
  return <>{t ? quote(t.length > 110 ? t.slice(0, 108).replace(/\s+\S*$/, '') + '…' : t) : verses(f.count)}</>
}
function List({ back }: { back: () => void }) {
  useArt()
  const { E, bad } = useEnts(), [k, setK] = useKept<Kind>('ppl:k', 'person'), [q, setQ] = useKept('ppl:q', ''), dq = useDeferredValue(q).trim().toLowerCase(), [L, setL] = useKept('ppl:l', 'a')
  const all = E ? named(E, k) : [], have = useMemo(() => [...new Set(all.map(f => f.name[0].toLowerCase()))].sort(), [all]), rows = useMemo(() => dq ? find(all, dq) : all.filter(f => f.name[0].toLowerCase() === L), [all, dq, L])
  const jump = (l: string) => setL(have.find(x => x >= l) ?? have[have.length - 1] ?? l), nx = have[have.indexOf(L) + 1], id = `ppl:${k}:${dq || L}`
  const Seg = <div role="group" aria-label="Show" className="flex rounded-full bg-chip p-1">{([['person', 'People'], ['place', 'Places']] as [Kind, string][]).map(([x, t]) => <button key={x} type="button" aria-pressed={k === x} onClick={() => setK(x)} className={`min-h-11 flex-1 rounded-full text-center text-[.875rem] font-semibold ${k === x ? 'bg-surface shadow-1' : 'text-ink2'}`}>{t}</button>)}</div>
  return (
    <Page id={id} title="People and places" back={back} side={!q.trim() && E ? <Letters now={L} on={jump} /> : undefined} pin={<div className="flex flex-col gap-3"><Find q={q} set={setQ} hint={k === 'place' ? 'Find a place' : 'Find a person'} />{Seg}</div>}>
      {!E ? bad ? <Fail what="People and places" go={retryEnts} /> : <Msg>Loading…</Msg> : <>
        {!dq && k === 'person' && <Known E={E} />}
        <h2 className="py-1 text-[.875rem] font-semibold text-muted" role={dq ? 'status' : undefined}>{!dq ? L.toUpperCase() : rows.length ? `${rows.length.toLocaleString('en-US')} ${k === 'place' ? rows.length === 1 ? 'place' : 'places' : rows.length === 1 ? 'person' : 'people'}` : `${k === 'place' ? 'No place matches' : 'No person matches'} “${q.trim()}”.`}</h2>
        <Steps key={id} id={id} list={rows} row={f => <li key={f.id}><Row lead={<Face f={f} />} t={title(f)} s={<span className="line-clamp-2">{who(f) || <First f={f} />}</span>} onClick={() => open(f)} /></li>} />
        {!dq && nx && <button type="button" className="btn mt-4 w-full border border-control bg-surface" onClick={() => setL(nx)}>Next: {nx.toUpperCase()}</button>}
      </>}
      <Credit>From Theographic Bible Metadata, UBS dictionaries and ACAI (all CC BY-SA 4.0). Pictures: Jim Padgett / Sweet Publishing, CC BY-SA 3.0, artists on Wikimedia Commons, and Open Bible Images, each credited on the person’s page. They are cropped here.</Credit>
    </Page>
  )
}
function Known({ E }: { E: Ents }) {
  const l = known(E); if (!l.length) return null
  return <><h2 className="pb-2 text-[.9375rem] font-semibold">Well known</h2><div className="row0 -ml-5 flex gap-3.5 overflow-x-auto overflow-y-hidden pt-0.5 pb-3 pl-5">{l.map(f => <button key={f.id} type="button" onClick={() => open(f)} className="flex w-17 flex-none flex-col items-center gap-1.5 text-center text-[.78rem] font-medium"><Face f={f} big />{f.name.replace(/\s*\(.*$/, '').replace('Jesus Christ', 'Jesus').replace('Simon Peter', 'Peter')}</button>)}</div></>
}
