import { lazy, Suspense, useDeferredValue, useMemo } from 'react'
import { peek } from '../lib/nav'
import type { PageProps } from '../library/more'
import { Credit, Find, Letters, Next, Note, Page, Row, Sec, Seg, Steps, Thumb, useKept } from '../library/parts'
import { personArt, retryEnts, useEnts, type Ent, type Ents } from '../study/data'
import { Fail, Msg, useArt } from '../study/parts'
import { quote, textFile, type Text } from '../lib/bible'
import { useData } from '../lib/data'
import { find, known, named, title, verses, who, type Kind } from './lists'

const Profile = lazy(() => import('./Profile'))
// People and places: library/people, and the full page of a person, place or event: library/people/fp57[/tab]
export default function People({ path, back }: PageProps) {
  const [id, tab] = path.split('/')
  return /^f[ple]\d{1,5}$/.test(id) ? <Suspense fallback={<div className="p-6"><Msg>Opening…</Msg></div>}><Profile key={id} id={id} tab={tab} back={back} /></Suspense> : <List back={back} />
}
const Face = ({ f, big }: { f: Ent; big?: boolean }) => { const a = f.kind === 'person' ? personArt(f.n)?.face : ''; return a ? <Thumb src={a} className={`rounded-full bg-tint bg-position-[center_15%] ${big ? 'h-[64px] w-[64px]' : 'h-[44px] w-[44px]'}`} /> : <span aria-hidden="true" className={`pic flex flex-none items-center justify-center rounded-full bg-tint font-semibold text-primary ${big ? 'h-[64px] w-[64px] text-[1.25rem]' : 'h-[44px] w-[44px] text-[1rem]'}`}>{f.name[0].toUpperCase()}</span> }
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
  return (
    <Page id={id} title="People and places" back={back} side={!q.trim() && E ? <Letters now={L} on={jump} /> : undefined}>
      <Find q={q} set={setQ} hint={k === 'place' ? 'Find a place' : 'Find a person'} />
      <Seg<Kind> name="Show" list={[['person', 'People'], ['place', 'Places']]} now={k} on={setK} />
      {!E ? bad ? <Fail what="People and places" go={retryEnts} /> : <Note>Loading…</Note> : <>
        {!dq && k === 'person' && <Known E={E} />}
        {!dq ? <Sec>{L.toUpperCase()}</Sec> : <h2 role="status" className={rows.length ? 'sr-only' : 'text-[.875rem] leading-[1.45] text-muted'}>{rows.length ? `${rows.length.toLocaleString('en-US')} ${k === 'place' ? rows.length === 1 ? 'place' : 'places' : rows.length === 1 ? 'person' : 'people'}` : `${k === 'place' ? 'No place matches' : 'No person matches'} “${q.trim()}”.`}</h2>}
        <Steps key={id} id={id} list={rows} row={f => <li key={f.id}><Row lead={<Face f={f} />} t={title(f)} s={who(f) || <First f={f} />} onClick={() => open(f)} /></li>} />
        {!dq && nx && <Next l={nx} go={() => setL(nx)} />}
      </>}
      <Credit>From Theographic Bible Metadata, UBS dictionaries and ACAI (all CC BY-SA 4.0). Pictures: Jim Padgett / Sweet Publishing, CC BY-SA 3.0, artists on Wikimedia Commons, and Open Bible Images, each credited on the person’s page. They are cropped here.</Credit>
    </Page>
  )
}
function Known({ E }: { E: Ents }) {
  const l = known(E); if (!l.length) return null
  return <><h2 className="mt-[2px] text-[.9375rem] font-semibold">Well known</h2><div className="row0 -ml-[20px] flex gap-[14px] overflow-x-auto overflow-y-hidden pt-[2px] pb-[6px] pl-[20px]">{l.map(f => <button key={f.id} type="button" onClick={() => open(f)} className="flex w-[68px] flex-none flex-col items-center gap-[6px] active:opacity-70"><Face f={f} big /><span className="text-center text-[max(11px,.78125rem)] font-medium">{f.name.replace(/\s*\(.*$/, '').replace('Jesus Christ', 'Jesus').replace('Simon Peter', 'Peter')}</span></button>)}</div></>
}
