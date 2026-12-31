import { memo, useCallback, useDeferredValue, useEffect, useMemo, useState, type ReactNode } from 'react'
import { BOOKS } from '../lib/bible'
import { push } from '../lib/nav'
import { useStore } from '../lib/store'
import type { PageProps } from '../library/more'
import { CardRow, Chips, Find, Page, Rows as Card, Seg, Wait, useKept } from '../library/parts'
import { listen } from '../audio/start'
import { file } from '../notes/db'
import { retryEnts } from '../study/data'
import { Fail } from '../study/parts'
import { Pill } from '../menu/frame'
import { Sheet } from '../ui/Sheet'
import { FILES, show, useAll, type Cat, type Item } from './data'
import { day, film, nameOf, useMine, type Own } from './mine'
import { useNear } from './parts'
import { Look } from './Look'

// Media: library/media, and library/media/<number> for one picture
type Tab = 'pics' | 'vid' | 'snd' | 'mine'
const CATS: [Cat | 'all', string][] = [['all', 'All'], ['p', 'People'], ['e', 'Events'], ['l', 'Places'], ['t', 'Things']]
export default function Media({ path, back, go }: PageProps) { return /^\d{1,5}$/.test(path) ? <Look i={+path} go={go} /> : <List back={back} /> }

function List({ back }: { back: () => void }) {
  const [tab, setTab] = useKept<Tab>('md:t', 'pics'), [c, setC] = useKept<Cat | 'all'>('md:c', 'all'), [q, setQ] = useKept('md:q', '')
  return (
    <Page id={`media:${tab}:${tab === 'pics' ? c + q : ''}`} title="Media" back={back} body="pt-[4px]" top={<div className="flex flex-none flex-col [&_svg]:[zoom:1]! gap-[10px] px-[20px] pt-[2px] pb-[10px]">
      <Chips name="Kind of media" list={[['pics', 'Pictures'], ['vid', 'Videos'], ['snd', 'Sound'], ['mine', 'From my notes']]} now={tab} on={setTab} />
      {tab === 'pics' && <><Seg name="Pictures of" list={CATS} now={c} on={setC} /><Find q={q} set={setQ} hint="Find a picture" /></>}
    </div>}>{tab === 'pics' ? <Pictures c={c} q={q} /> : <Own tab={tab} />}</Page>
  )
}

const H2 = ({ children, first }: { children: ReactNode; first?: boolean }) => <h2 className={`mb-[8px] text-[.875rem] font-semibold text-muted ${first ? 'mt-[16px]' : 'mt-[18px]'}`}>{children}</h2>
const MORE = 'mx-auto my-[16px]', PART = 'flex flex-col gap-[16px]'
const tile = 'block aspect-square w-full overflow-hidden rounded-[12px] bg-chip'
const Grid = ({ children }: { children: ReactNode }) => <ul className="grid grid-cols-3 gap-[6px] min-[600px]:grid-cols-5">{children}</ul>
const Tile = memo(function Tile({ x, lost }: { x: Item; lost: () => void }) { // the browser's own waiting fetches far more than what is near
  const [ref, near] = useNear<HTMLButtonElement>()
  return <button ref={ref} type="button" aria-label={x.t + (x.r ? `, ${BOOKS[x.r[0]][0]} ${x.r[1]}` : '')} onClick={() => push(`library/media/${x.i}`)} className={tile}>{near && <img src={x.th} alt="" decoding="async" className="pic h-full w-full object-cover" onError={e => { e.currentTarget.style.visibility = 'hidden'; lost() }} />}</button>
})
function Pictures({ c, q: q0 }: { c: Cat | 'all'; q: string }) {
  const { all, bad } = useAll(), q = useDeferredValue(q0).trim().toLowerCase(), l = useMemo(() => all ? show(all, c, q) : [], [all, c, q]), [n, setN] = useKept(`md:n:${c}:${q}`, 60), [lost, setLost] = useState(false), [turn, setTurn] = useState(0)
  const miss = useCallback(() => setLost(true), [])
  useEffect(() => { const f = () => { setLost(false); setTurn(t => t + 1) }; addEventListener('online', f); return () => removeEventListener('online', f) }, []) // pictures that couldn't be had are asked for again
  if (bad) return <Fail what="The pictures" go={retryEnts} />
  if (!all) return <Wait files={FILES} what="The list of pictures" />
  return <>
    <p role="status" className="mx-[2px] mb-[10px] text-[.84375rem] text-muted">{`${l.length.toLocaleString('en-US')} ${l.length === 1 ? 'picture' : 'pictures'}`}</p>
    {lost && <p role="status" className="mb-[12px] text-[.875rem] leading-[1.5] text-muted">Some pictures need internet. The ones you have opened before still show.</p>}
    <Grid key={turn}>{l.slice(0, n).map(x => <li key={x.i}><Tile x={x} lost={miss} /></li>)}</Grid>
    {l.length > n && <Pill className={MORE} go={() => setN(n + 90)}>Show more</Pill>}
    {!l.length && <p className="mx-[4px] my-[18px] leading-[1.5] text-muted">No picture matches. Try a name, like Moses, or a book.</p>}
  </>
}

// ---------- sound, and what is in the person's own notes
const openNote = (x: Own) => push('note-' + x.n.id)
const Row = ({ t, s, on, a }: { t: string; s: string; on: () => void; a?: string }) => <CardRow dark label={a} t={t} s={s} go={on} />
const Rows = ({ t, l, d }: { t: string; l: Own[]; d: string }) => l.length ? <section aria-label={t} className={PART}><H2>{t}</H2><Card>{l.map((x, i) => <Row key={x.id + i} t={nameOf(x, d)} s={[`In “${x.t}”`, day(x.n)].filter(Boolean).join(' · ')} on={() => openNote(x)} />)}</Card></section> : null
function Own({ tab }: { tab: Tab }) {
  const { M, failed } = useMine(), [film, setFilm] = useState<Own | null>(null), [n, setN] = useKept('md:own', 120)
  const none = M && (tab === 'vid' ? !M.vid.length : tab === 'mine' && !Object.values(M).some(l => l.length))
  return <>
    {tab === 'snd' && <Bible />}
    {failed ? <p role="alert" className="py-4">Your notes couldn’t be read. Nothing was changed.</p> : !M ? <p role="status" className="py-4 text-muted">Loading…</p> : <>
      {tab === 'mine' && M.img.length > 0 && <section aria-label="Photos" className={PART}><H2>Photos</H2><Grid>{M.img.slice(0, n).map((x, i) => <li key={x.id + i}><Photo x={x} /></li>)}</Grid>{M.img.length > n && <div className="flex"><Pill className={MORE} go={() => setN(n + 120)}>Show more photos</Pill></div>}</section>}
      {tab === 'vid' && M.vid.length > 0 && <Films t="Videos in your notes" l={M.vid} on={setFilm} />}
      {tab === 'mine' && M.vid.length > 0 && <Films t="Videos" l={M.vid} on={setFilm} />}
      {tab === 'snd' && <Rows t="Recordings in your notes" l={M.aud} d="Voice recording" />}
      {tab === 'mine' && <><Rows t="Recordings" l={M.aud} d="Voice recording" /><Rows t="Drawings" l={M.draw} d="Drawing" /><Rows t="Files" l={M.file} d="File" /></>}
      {none && <p className="mx-[4px] my-[18px] leading-[1.5] text-muted">{tab === 'vid' ? 'No videos yet. Videos in your notes show here.' : 'Photos, recordings, videos and drawings you add to a note show here.'}</p>}
      {tab === 'vid' && <p className="mt-[12px] text-[.875rem] leading-[1.45] text-muted">Adding a video of its own, or a YouTube link, isn’t part of this trial yet.</p>}
    </>}
    {film && <Film x={film} onClose={() => setFilm(null)} />}
  </>
}
const Films = ({ t, l, on }: { t: string; l: Own[]; on: (x: Own) => void }) => <section aria-label={t} className={PART}><H2>{t}</H2><ul className="flex flex-col gap-[12px]">{l.map((x, i) => <li key={x.id + i}><button type="button" aria-label={`Play ${film(x)}`} onClick={() => on(x)} className="card block w-full overflow-hidden active:opacity-70"><span className="relative block aspect-video bg-[linear-gradient(150deg,#7d7f78,#3b3c38)]"><span className="absolute top-1/2 left-1/2 flex h-[50px] w-[50px] -translate-1/2 items-center justify-center rounded-full bg-[rgba(0,0,0,.64)] text-white"><svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.500v13l11-6.500z" /></svg></span></span><span className="block px-[14px] pt-[11px] pb-[13px]"><b className="block text-[.96875rem] leading-[1.35] font-semibold [overflow-wrap:anywhere]">{film(x)}</b><small className="mt-[2px] block text-[.8125rem] leading-[1.4] text-muted">{[`In the note “${x.t}”`, x.n.ref && x.n.ref !== 'No passage' ? x.n.ref : ''].filter(Boolean).join(' · ')}</small></span></button></li>)}</ul></section>
// a file of a note, while it's shown. undefined: being read, '': not on this device
function useUrl(id: string, on = true) {
  const [u, set] = useState<string>()
  useEffect(() => { if (!on) return; let url = '', live = true; file(id).then(b => { if (!live) return; if (b instanceof Blob) url = URL.createObjectURL(b); set(url) }, () => { if (live) set('') }); return () => { live = false; if (url) URL.revokeObjectURL(url) } }, [id, on])
  return u
}
function Photo({ x }: { x: Own }) {
  const [ref, near] = useNear<HTMLButtonElement>(), u = useUrl(x.id, near)
  return <button ref={ref} type="button" aria-label={`Photo in ${x.t}`} onClick={() => openNote(x)} className={tile}>{u ? <img src={u} alt="" decoding="async" className="pic h-full w-full object-cover" /> : u === '' && <span className="flex h-full items-center justify-center p-2 text-center text-[.75rem] text-muted">Not on this device</span>}</button>
}
function Film({ x, onClose }: { x: Own; onClose: () => void }) {
  const u = useUrl(x.id), [bad, setBad] = useState(false)
  return (
    <Sheet title={film(x)} onClose={onClose}>
      <div className="flex flex-col gap-3 text-[.9375rem] leading-relaxed">
        {u && !bad && <video src={u} controls playsInline preload="metadata" onError={() => setBad(true)} className="pic max-h-[56dvh] w-full rounded-2xl bg-chip" />}
        {(bad || u === '') && <p role="status">{bad ? 'This phone can’t play this kind of video.' : 'This video is not on this phone.'}</p>}
        <p className="text-muted">In the note “{x.t}”</p>
        <button type="button" className="btn bg-primary text-on-primary" onClick={() => openNote(x)}>Open the note</button>
      </div>
    </Sheet>
  )
}
function Bible() { // the recorded Bible: the chapter in the reader, and the chapters saved on this phone (src/audio/keep.ts)
  const { b, c } = useStore('place'), [l, setL] = useState<[number, number][]>([])
  useEffect(() => { let on = true; void (async () => { try { if (!await caches.has('vnext-audio')) return; const k = new Set((await (await caches.open('vnext-audio')).keys()).flatMap(r => { const m = /BSB_(\d+)_\w+_(\d+)(?:_\w)?\.mp3/.exec(r.url); return m ? [(+m[1] - 1) * 1000 + +m[2]] : [] })); if (on) setL([...k].sort((x, y) => x - y).map(x => [Math.floor(x / 1000), x % 1000])) } catch { /* nothing saved can be read */ } })(); return () => { on = false } }, [])
  const play = (b: number, c: number) => { listen(b, c, 1, 'BSB'); push('player') }
  return <section aria-label="Recorded Bible" className={PART}><H2 first>Recorded Bible</H2><Card><Row t={`Listen to ${BOOKS[b][0]} ${c}`} s="Berean Standard Bible" on={() => play(b, c)} />{l.map(([b, c]) => <Row key={b + ':' + c} t={`${BOOKS[b][0]} ${c}`} s="Saved on this phone" on={() => play(b, c)} />)}</Card></section>
}
