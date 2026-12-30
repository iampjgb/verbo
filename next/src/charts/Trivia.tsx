import { useEffect, useRef, useState } from 'react'
import type { PageProps } from '../library/more'
import { Page, Wait, useKept } from '../library/parts'
import { BOOKS } from '../lib/bible'
import { useData } from '../lib/data'
import { back as home, push } from '../lib/nav'
import { toast } from '../ui/toast'
import { save, saved, useSaved } from './keep'
import { Choice, H, Note, Pill, Seg, Words, box, see } from './parts'
import { FACTS, SUBJECTS, answer, dayKey, idOf, mix, ofDay, pick, refOf, score, start, type Game, type Trivia as Data, type What } from './triv'

// The round being played, until the app is closed. The question of the day is kept with the score, so it stands as it was answered all day
let game: Game | null = null
const FILE = 'trivia.json', up = () => home('library/trivia')
const begin = (T: Data, w: What, t: string) => { const ids = pick(T, w); if (!ids.length) return; game = start(T, ids, t, w); push('library/trivia/round') }
const verse = (q: Data['q'][number]) => ({ b: q[6], c: q[7], v: q[8], z: Math.max(q[8], q[9]) })
const Tint = ({ children, center }: { children: React.ReactNode; center?: boolean }) => <section className={`mt-3.5 rounded-[20px] bg-tint p-4 ${center ? 'text-center' : ''}`}>{children}</section>
const Line = ({ t, a, r, go }: { t: string; a?: string; r: string; go: () => void }) => <li><button type="button" className="block min-h-13 w-full px-1 py-2.5" onClick={go}><span className="block text-[.9375rem] leading-relaxed">{t}</span>{a && <b className="block text-[1rem] leading-snug font-semibold">{a}</b>}<b className="mt-0.5 block text-[.84375rem] font-semibold text-muted">{r}</b></button></li>

// library/trivia, trivia/day (the question of the day) and trivia/round
export default function Trivia({ path, back }: PageProps) {
  const T = useData<Data>(FILE), [v, setV] = useKept<'p' | 'f' | 's'>('triv', 'p')
  if (path === 'day') return T ? <Play key="day" T={T} day /> : <Page id="trivQ" title="Question of the day" back={up}><Wait files={[FILE]} what="The questions" /></Page>
  if (path === 'round' && T && game) return <Play key="round" T={T} />
  return (
    <Page id={`triv:${v}`} title="Bible trivia" back={back}>
      <Seg name="View" list={[['p', 'Play'], ['f', 'Facts'], ['s', 'My score']]} now={v} on={setV} />
      {v === 'f' ? <ul className="mt-2">{FACTS.map(k => <Line key={k[1] + k[0]} t={k[0]} r={k[1]} go={() => see(k[1])} />)}</ul> : !T ? <Wait files={[FILE]} what="The questions" /> : v === 'p' ? <Front T={T} /> : <Mine T={T} />}
      <Note>{v === 'f' ? 'Every fact comes from the verse shown with it. Tap to read it.' : v === 's' ? 'Your score stays on this device. The trial keeps its own, apart from the one in the Verbo you use every day.' : T && `${T.q.length} questions, each checked against its verse. ${T.src}`}</Note>
    </Page>
  )
}
function Front({ T }: { T: Data }) {
  useSaved('triv')
  const d = score().d, done = d?.k === dayKey() ? d : null, n = new Map<number, number>()
  for (const q of T.q) n.set(q[6], (n.get(q[6]) ?? 0) + 1)
  const books = [...n].filter(x => x[1] >= 5).sort((a, b) => a[0] - b[0])
  return (
    <>
      <Tint><h2 className="text-[.84375rem] font-semibold text-ink2">Question of the day</h2><p className="mt-1.5 mb-3.5 font-serif text-[1.25rem] leading-snug">{T.q[ofDay(T)][1]}</p><Pill main className="min-h-12 w-full" onClick={() => push('library/trivia/day')}>{done ? done.ok ? 'You got it right. See it again' : 'See the answer again' : 'Answer it'}</Pill></Tint>
      <button type="button" className={`${box} mt-3.5 block min-h-15.5 px-3.5 py-2.5`} onClick={() => begin(T, { all: true }, 'Mixed round')}><b className="block text-[1rem] font-semibold">Mixed round</b><small className="mt-0.5 block text-[.8125rem] text-muted">Ten questions from every subject</small></button>
      <H>Choose a subject</H>
      <div className="grid grid-cols-2 gap-2">{SUBJECTS.map(([k, t, s]) => <button key={k} type="button" className={`${box} min-h-17 min-w-0 px-3.5 py-2.5`} onClick={() => begin(T, { s: k }, t)}><b className="block text-[.96875rem] leading-snug font-semibold">{t}</b><small className="mt-0.5 block text-[.8125rem] leading-snug text-muted">{s}</small></button>)}</div>
      <H>Or choose a book</H>
      <Choice name="Choose a book" list={[['', 'Books with five questions or more'], ...books.map(([b, c]) => [String(b), `${BOOKS[b][0]} (${c})`] as [string, string])]} now="" shown="Books with five questions or more" on={b => { if (b) begin(T, { b: +b }, BOOKS[+b][0]) }} />
    </>
  )
}
function Mine({ T }: { T: Data }) {
  useSaved('triv')
  const G = score(), miss = T.q.filter(q => G.miss.includes(idOf(q))).length
  if (!G.n) return <><p className="mt-3.5 px-1 text-[.9375rem] leading-relaxed">You have not played yet. Your score stays on this device.</p><Pill main className="mt-3 min-h-12 w-full" onClick={() => begin(T, { all: true }, 'Mixed round')}>Play ten questions</Pill></>
  return (
    <>
      <Tint><h2 className="text-[.84375rem] font-semibold text-ink2">Right answers</h2><p className="mt-0.5 font-serif text-[1.875rem] leading-snug">{G.r} of {G.n}</p><small className="text-[.84375rem] text-ink2">{Math.round(G.r / Math.max(1, G.n) * 100)}% of all the questions you answered</small></Tint>
      {miss > 0 && <button type="button" className={`${box} mt-3.5 block min-h-15.5 px-3.5 py-2.5`} onClick={() => begin(T, { miss: true }, 'Ones you missed')}><b className="block text-[1rem] font-semibold">Practise the ones you missed</b><small className="mt-0.5 block text-[.8125rem] text-muted">{miss}{miss === 1 ? ' question' : ' questions'}</small></button>}
      <H>By subject</H>
      <ul>{SUBJECTS.map(([k, t]) => { const u = G.s[k] ?? [0, 0]; return <li key={k} className="flex min-h-11 items-center gap-3 px-1 text-[.9375rem]"><span className="min-w-0 flex-[0_1_9rem]">{t}</span><i aria-hidden="true" className="h-2 min-w-6 flex-1 overflow-hidden rounded bg-chip"><b className="block h-full rounded bg-primary" style={{ width: `${u[0] ? Math.round(u[1] / u[0] * 100) : 0}%` }} /></i><em className="min-w-15.5 flex-none text-right text-[.84375rem] font-semibold not-italic">{u[0] ? `${u[1]} of ${u[0]}` : '–'}</em></li> })}</ul>
      <div className="mt-3 flex justify-center"><Pill className="text-(--danger)" onClick={() => { const was = saved('triv'); if (save('triv', null)) toast('Score cleared', { label: 'Undo', go: () => save('triv', was) }) }}>Clear my score</Pill></div>
    </>
  )
}
function Play({ T, day }: { T: Data; day?: boolean }) {
  const [z, setZ0] = useState<Game>(() => day ? start(T, [ofDay(T)], 'Question of the day', null, dayKey()) : game!), setZ = (x: Game) => { if (!day) game = x; setZ0(x) }
  const n = z.q.length, q = T.q[z.q[z.i]], done = z.pick !== null, ask = useRef<HTMLHeadingElement>(null), nx = useRef<HTMLDivElement>(null), at = useRef(0), seen = useRef(z.i)
  useEffect(() => { if (seen.current !== z.i) { seen.current = z.i; ask.current?.focus({ preventScroll: true }) } }, [z.i])
  const choose = (a: string) => { if (done) return; at.current = Date.now(); setZ(answer(T, z, a)); setTimeout(() => nx.current?.querySelector('button')?.focus({ preventScroll: true }), 60) }
  const next = () => { if (n === 1) { if (Date.now() - at.current < 500) return; up() } else setZ({ ...z, i: z.i + 1, pick: null }) } // a second tap meant for the answer doesn't close the page
  if (!q) {
    const hit = z.res.filter(Boolean).length, miss = z.q.filter((_, i) => !z.res[i]).map(i => T.q[i])
    return (
      <Page id="trivE" title={z.t} back={up}>
        <Tint center><h2 ref={ask} tabIndex={-1} className="outline-none"><small className="block text-[.84375rem] font-semibold text-ink2">You got</small><span className="my-0.5 block font-serif text-[2.125rem] leading-snug">{hit} of {n}</span></h2><small className="text-[.84375rem] text-ink2">{hit === n ? 'Every one right.' : hit >= n * .7 ? 'Well done.' : 'Read the verses below, then try again.'}</small></Tint>
        {miss.length > 0 && <><H>The ones you missed</H><ul>{miss.map(m => <Line key={idOf(m)} t={m[1]} a={m[2]} r={refOf(m)} go={() => see(verse(m))} />)}</ul></>}
        <div className="mt-4 flex flex-wrap gap-2.5"><Pill main className="min-h-12 flex-1" onClick={() => setZ(start(T, z.w && !('miss' in z.w) ? pick(T, z.w) : mix(z.q), z.t, z.w))}>Play again</Pill><Pill className="min-h-12 flex-1" onClick={up}>Done</Pill></div>
      </Page>
    )
  }
  return (
    <Page id={`trivQ:${z.i}:${z.res.length && !done ? 'q' : 'a'}`} title={z.t} back={up}>
      <p className="px-1 text-[.875rem] text-muted">{n > 1 ? `Question ${z.i + 1} of ${n}` : SUBJECTS.find(x => x[0] === q[0])?.[1]}</p>
      <h2 ref={ask} tabIndex={-1} className="mt-3 mb-4 px-1 font-serif text-[1.375rem] leading-snug outline-none">{q[1]}</h2>
      <div className="flex flex-col gap-2">{z.o[z.i].map(a => { const ok = a === q[2], me = a === z.pick; return <button key={a} type="button" aria-disabled={done} onClick={() => choose(a)} className={`flex min-h-13.5 w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-[1.03125rem] leading-snug font-semibold ${!done ? 'border border-line bg-surface' : ok ? 'bg-tint outline-2 -outline-offset-2 outline-ok' : me ? 'bg-surface outline-2 -outline-offset-2 outline-(--danger) outline-dashed' : 'border border-line bg-surface text-muted'}`}><span className="min-w-0 flex-1">{a}</span>{done && (ok || me) && <small className={`flex-none text-[.84375rem] ${ok ? 'text-ok' : 'text-(--danger)'}`}>{ok ? me ? 'Correct' : 'The answer' : 'Your answer'}</small>}</button> })}</div>
      <p role="status" className="sr-only">{done ? z.pick === q[2] ? 'Correct.' : `Not quite. The answer is ${q[2]}.` : ''}</p>
      {done && <>
        <button type="button" className="card mt-3.5 block w-full px-4 py-3.5" onClick={() => see(verse(q))}><small className="mb-1 block text-[.84375rem] font-semibold text-muted">{refOf(q)}</small><span className="font-serif text-[1rem] leading-[1.55]"><Words at={verse(q)} /></span></button>
        <div ref={nx} className="mt-4"><Pill main className="min-h-12 w-full" onKeyDown={e => { if (e.repeat && (e.key === 'Enter' || e.key === ' ')) e.preventDefault() }} onClick={next}>{n === 1 ? 'Done' : z.i === n - 1 ? 'See how you did' : 'Next'}</Pill></div>
      </>}
    </Page>
  )
}
