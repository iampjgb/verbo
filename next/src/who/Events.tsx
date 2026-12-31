import { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react'
import { peek } from '../lib/nav'
import { small } from '../lib/store'
import type { PageProps } from '../library/more'
import { Chips, Credit, Find, Note, Page, Pick, Steps, Thumb, Wait, useKept } from '../library/parts'
import { refOf, retryEnts, useEnts, useFile, year, type Ents } from '../study/data'
import { Fail, useArt } from '../study/parts'
import { IB } from '../menu/frame'
import { eventPic } from '../study/Study'
import { lineOf, type Line } from './line'
import { ERAS, events, type Era, type When } from './lists'
import { lives, type Lives, type World } from './lives'
import { Card, Frame, LINES, Say, useLines } from './parts'

// Events: library/events. In time order, or as the Timeline of lives
type View = 'events' | 'lives'
export default function Events({ back }: PageProps) {
  const [v, setV] = useState<View>(small('evview') === '"lives"' ? 'lives' : 'events'), pick = (x: View) => { small('evview', JSON.stringify(x)); setV(x) }
  const tabs = <><Pick on={v === 'events'} go={() => pick('events')}>Events</Pick><Pick on={v === 'lives'} go={() => pick('lives')}>Lives</Pick></>
  return v === 'lives' ? <Timeline back={back} tabs={tabs} /> : <List back={back} tabs={tabs} />
}

function List({ back, tabs }: { back: () => void; tabs: React.ReactNode }) {
  const { E, bad } = useEnts(), [q, setQ] = useKept('ev:q', ''), dq = useDeferredValue(q).trim().toLowerCase(), [k, setK] = useKept<Era | 'all'>('ev:k', 'all'), id = `ev:${k}:${dq}`
  // the names of the periods stand between the rows, each with its number of events
  const rows = useMemo(() => { const l = E ? events(E).filter(x => (k === 'all' || x.e === k) && (!dq || x.f.name.toLowerCase().includes(dq))) : []; return ERAS.flatMap(([e, t]): (When | [string, number])[] => { const m = l.filter(x => x.e === e); return m.length ? [[t, m.length], ...m] : [] }) }, [E, k, dq])
  return (
    <Page id={id} title="Events" back={back} top={<div className="flex flex-none items-center gap-[8px] px-[20px] pt-[2px] pb-[10px]">{tabs}</div>}>
      <Find q={q} set={setQ} hint="Find an event" />
      <Chips<Era | 'all'> name="Period" list={[['all', 'All'], ...ERAS.map((x): [Era, string] => [x[0], x[2] ?? x[1]])]} now={k} on={setK} />
      {!E ? bad ? <Fail what="The events" go={retryEnts} /> : <Note>Loading…</Note> : <>
        <Steps key={id} id={id} list={rows} row={(x, i) => Array.isArray(x) ? <li key={x[0]}><h2 className={`${i ? 'pt-[26px]' : 'pt-[14px]'} pb-[4px] text-[1rem] font-semibold`}>{x[0]} <span className="text-[.8125rem] font-normal text-muted">{x[1]}</span></h2></li> : <li key={x.f.id}><Event E={E} x={x} /></li>} />
        {!rows.length && <Note>No event matches. Try another word.</Note>}
      </>}
      <Credit>The years are estimates. They follow Floyd Nolen Jones’s chronology, which builds on Ussher’s; many scholars date these events differently. From Theographic Bible Metadata, CC BY-SA 4.0. Pictures: mostly Open Bible Images, made with AI and checked by people, and James Tissot’s Bible of 1904. Open an event to see each picture’s credit.</Credit>
    </Page>
  )
}
function Event({ E, x }: { E: Ents; x: When }) {
  useArt(); const pic = eventPic(E, x.f.n, x.f.name)
  return (
    <button type="button" onClick={() => peek({ kind: 'event', id: x.f.id })} className="flex min-h-[56px] w-full items-center gap-[12px] py-[8px] active:opacity-70">
      <span className="w-[64px] flex-none text-right text-[max(11px,.78125rem)] font-semibold text-primary">{year(x.y)}</span><span aria-hidden="true" className="h-[9px] w-[9px] flex-none rounded-full bg-primary" />
      <span className="flex min-w-0 flex-1 flex-col gap-[2px]"><b className="text-[.96875rem] leading-[1.35] font-semibold">{x.f.name}</b><small className="text-[.8125rem] text-muted">{refOf(x.f.verses[0]).t}</small></span>
      {pic && <Thumb src={pic} className="h-[60px] w-[60px] rounded-[12px] bg-chip bg-position-[center_20%]" />}
    </button>
  )
}

const JUMP: [string, number][] = [['Adam', -4003], ['The flood', -2347], ['Abraham', -1995], ['Moses', -1570], ['David', -1084], ['Kings', -900], ['Exile', -620], ['Jesus', -3]], WORLD = 'world.json'
export const DATES = ['Bible dates follow Floyd Nolen Jones’s chronology, which builds on Ussher’s. They add up the ages and reigns the Bible gives. Many scholars date the early parts differently, and the further back, the wider the difference.', 'World dates are the usual scholarly ones, from chronologies of the Art Institute of Chicago, Reed College and Columbia University. Before about 1000 BC they are approximate.', 'The two do not always fit. By these dates, for example, Egypt’s Old Kingdom runs through the years given for the flood. Verbo shows both as they are.', 'Lives: 71 people have a birth year in the family records, and 46 of them a death year. A bar that fades out means the death year is not known. Records: Theographic Bible Metadata, CC BY-SA 4.0.']
function Timeline({ back, tabs }: { back: () => void; tabs: React.ReactNode }) {
  const { E, bad } = useEnts(), L = useLines(), W = useFile<World>(WORLD), G = E && L ? lineOf(E, L) : null, [world, setWorld] = useState(small('tlworld') === '1'), tl = useRef<Lives | null>(null), [say, setSay] = useState<{ t: string; l: string[] } | null>(null)
  const tools = <><div className="flex flex-none items-center gap-[8px] px-[20px] pt-[2px] pb-[10px]">{tabs}<span className="flex-1" /><Pick on={world} go={() => { small('tlworld', world ? '0' : '1'); setWorld(!world); tl.current?.world(!world) }}>World</Pick><button type="button" className={IB} aria-label="About these dates" onClick={() => setSay({ t: 'About these dates', l: DATES })}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 8h.01" /></svg></button></div>
    <div role="group" aria-label="Go to" className="row0 flex flex-none gap-[8px] overflow-x-auto overflow-y-hidden px-[20px] pb-[10px]">{JUMP.map(([t, y]) => <button key={t} type="button" onClick={() => tl.current?.to(y)} className="min-h-[44px] flex-none rounded-full border border-control bg-surface px-[16px] text-[.875rem] font-medium whitespace-nowrap active:opacity-70">{t}</button>)}</div></>
  return (
    <Frame title="Timeline" back={back} tools={tools}>
      {E && G && W ? <Chart E={E} G={G} W={W} world={world} tl={tl} say={(t, l) => setSay({ t, l })} /> : <div className="px-[20px]">{bad ? <Fail what="People and places" go={retryEnts} /> : <Wait files={[LINES, WORLD]} what="The timeline" />}</div>}
      {say && <Say {...say} close={() => setSay(null)} />}
    </Frame>
  )
}
function Chart({ E, G, W, world, tl, say }: { E: Ents; G: Line; W: World; world: boolean; tl: { current: Lives | null }; say: (t: string, l: string[]) => void }) {
  const el = useRef<HTMLDivElement>(null), [card, setCard] = useState<number | null>(null), act = useRef({ say, world }); act.current = { say, world }
  useEffect(() => { const t = tl.current = lives(el.current!, E, G, W, act.current.world, { person: setCard, event: id => peek({ kind: 'event', id }), say: (a, b) => act.current.say(a, b) }); return () => { t.end(); tl.current = null } }, [E, G, W, tl])
  return <><div ref={el} className="tlv" role="group" aria-label="Timeline of lives" />{card != null && <Card key={card} E={E} G={G} id={card} close={() => setCard(null)} to={setCard} />}</>
}
