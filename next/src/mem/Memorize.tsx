import { useEffect, useState } from 'react'
import { check, keep } from '../audio/keep'
import { BOOKS } from '../lib/bible'
import { want } from '../lib/data'
import { look } from './recording'
import type { Go } from '../App'
import { back as leave, push } from '../lib/nav'
import { useStore } from '../lib/store'
import { iso } from '../lib/today'
import { Icon } from '../ui/Icon'
import { toast } from '../ui/toast'
import { AddSheet } from './AddSheet'
import { add, dueToday, inDays, list, minutes, name, soonest, spanName, steps, useVerses, when, type Span, type Verse } from './core'
import { Glyph, Label, Page, Steps, pill } from './parts'
import { Practice } from './Practice'
import { Quiz, openQuiz } from './Quiz'
import { Repeat } from './Repeat'
import { begin, practice } from './session'
import { openRepeat } from './sound'

// Memorize: #memorize, #memorize/practice, #memorize/repeat, #memorize/quiz; #memorize/review starts today's review (Home)
export default function Memorize({ path, go, back }: { path: string; go: Go; back: () => void }) {
  const up = () => leave('memorize')
  return path === 'review' ? <Review /> : path === 'practice' ? <Practice go={go} back={up} /> : path === 'repeat' ? <Repeat back={up} /> : path === 'quiz' ? <Quiz back={up} /> : <List back={back} />
}

function Review() {
  useEffect(() => { begin(dueToday(list()).map(x => x.id), false); history.replaceState(history.state, '', '#memorize/practice'); dispatchEvent(new PopStateEvent('popstate')) }, [])
  return null
}
const START: Span[] = ([['Psalms', 119, 11, 11], ['John', 3, 16, 16], ['Philippians', 4, 6, 6], ['Proverbs', 3, 5, 6], ['Romans', 8, 28, 28]] as const).map(([b, c, v, v2]) => ({ b, c, v, v2 }))
function List({ back }: { back: () => void }) {
  const l = useVerses(), { ver } = useStore('prefs'), [adding, setAdding] = useState(false), [busy, setBusy] = useState(false)
  const due = dueToday(l), rest = l.filter(x => !due.includes(x)).sort(soonest), n = due.length, t = iso(), next = rest.some(x => x.due <= t) ? undefined : rest[0], late = (x: Verse) => x.due <= t ? 'Tomorrow' : when(inDays(x.due))
  const coming = rest.filter(x => steps(x) < 6), known = rest.filter(x => steps(x) >= 6)
  // a page left open over midnight shows the new day
  const [, wake] = useState(0); useEffect(() => { const f = () => { if (!document.hidden) wake(Date.now()) }; document.addEventListener('visibilitychange', f); return () => document.removeEventListener('visibilitychange', f) }, [])
  return (
    <Page title="Memory verses" back={back}>
      {n > 0 && <section className="card mb-3 p-4"><h2 className="font-serif text-[1.25rem] leading-snug font-semibold">{n === 1 ? '1 verse' : `${n} verses`} to review today</h2><p className="mt-0.5 mb-3.5 text-[.90625rem] text-muted">{minutes(n)}</p><button type="button" className="btn w-full bg-primary text-on-primary shadow-p" onClick={() => practice(due.map(x => x.id), true)}>Start review</button></section>}
      {!n && !!l.length && <section className="card mb-3 p-4"><h2 className="font-serif text-[1.25rem] leading-snug font-semibold">Nothing to review today</h2><p className="mt-0.5 text-[.90625rem] text-muted">{next ? `Next: ${name(next)}, ${when(inDays(next.due)).replace(/^[TI]/, c => c.toLowerCase())}.` : 'You have done 10 today. The rest wait for tomorrow.'}</p></section>}
      {!l.length && <div className="mb-4 px-1 leading-relaxed"><p>Learn verses by heart, a few minutes a day. Verbo brings each one back just before you would forget it.</p><p className="mt-2.5 text-[.90625rem] text-muted">Add one here, or tap a verse while reading and choose Memorize.</p></div>}
      <button type="button" className={`${pill} w-full`} onClick={() => setAdding(true)}><Icon n="plus" size={18} w={2} />Add a verse</button>
      {!!l.length && <div className="mt-2.5 flex flex-wrap gap-2.5">
        <button type="button" className={`${pill} flex-1 px-2.5! whitespace-nowrap`} disabled={busy} onClick={async () => { setBusy(true); const ok = await openQuiz(l); setBusy(false); if (!ok) toast('These verses are too short for a quiz') }}><Glyph n="quiz" />{busy ? 'One moment…' : 'Verse quiz'}</button>
        {l.length > 1 && <button type="button" className={`${pill} flex-1 px-2.5! whitespace-nowrap`} onClick={() => { openRepeat(); push('memorize/repeat') }}><Glyph n="ears" />Listen and repeat</button>}
      </div>}
      {!l.length && <><Label>Good ones to start with</Label><div className="flex flex-wrap gap-2">{START.map((g, i) => <button key={i} type="button" className="btn border border-control bg-surface px-4! font-medium!" onClick={() => void add(g, ver)}>{spanName(g, ver)}</button>)}</div></>}
      <Group title="Today" list={due} word={x => x.last ? '' : 'New'} /><Group title="Coming up" list={coming} word={late} /><Group title="Known by heart" list={known} word={late} />
      <Offline l={l} />
      {adding && <AddSheet onClose={() => setAdding(false)} />}
    </Page>
  )
}
// the recordings of the memory verses, saved for offline (mmOff in the live app): only chapters that aren't on this phone yet
function Offline({ l }: { l: Verse[] }) {
  const [left, setLeft] = useState<[number, number][]>([]), [g, setG] = useState(''), key = l.filter(x => x.ver === 'BSB').map(x => `${x.b}|${x.c}`).join()
  const look2 = async () => {
    const seen = new Set<string>(), all: [number, number][] = []
    for (const x of l) { const b = BOOKS.findIndex(q => q[0] === x.b), k = `${b}|${x.c}`; if (x.ver !== 'BSB' || b < 0 || seen.has(k)) continue; seen.add(k); all.push([b, x.c]) }
    const out: [number, number][] = []; for (const [b, c] of all) if (!await check(b, c, 'H')) out.push([b, c])
    return out
  }
  useEffect(() => { let on = true; void look2().then(x => { if (on) setLeft(x) }); return () => { on = false } }, [key]) // eslint-disable-line react-hooks/exhaustive-deps
  const go = async () => {
    if (g) return
    if (navigator.onLine === false) { toast('You’re offline. Connect to download.'); return }
    let bad = 0; try { await navigator.storage?.persist?.() } catch { /* not known here */ }
    for (let i = 0; i < left.length; i++) { const [b, c] = left[i]; setG(`${i + 1} of ${left.length}`); try { if (!await keep(b, c, 'H')) bad++; await want(`audio/h${b}.json`) } catch { bad++ } }
    setG(''); look(); setLeft(await look2()); toast(bad ? 'Some audio didn’t download. Try again with internet.' : 'Your memory verses now play without internet')
  }
  if (!left.length && !g) return null
  return <><button type="button" className={`${pill} mt-[22px] w-full`} disabled={!!g} onClick={() => void go()}>{g ? `Saving ${g}…` : 'Save the audio for offline'}</button><p className="mx-[4px] mt-[8px] text-[.8125rem] leading-[1.45] text-muted">The recording comes one chapter at a time. Without it, your phone’s voice reads the verse when you are offline.</p></>
}
function Group({ title, list, word }: { title: string; list: Verse[]; word: (x: Verse) => string }) {
  const [more, setMore] = useState(60)
  if (!list.length) return null
  return (
    <section><Label>{title} · {list.length}</Label><ul className="card py-1.5">{list.slice(0, more).map(x => { const w = word(x); return (
      <li key={x.id}><button type="button" className="flex min-h-14 w-full items-center gap-3 px-4 py-2" onClick={() => practice([x.id], true)}>
        <span className="min-w-0 flex-1"><b className="block text-[.96875rem] leading-snug font-semibold">{name(x)}{x.ver !== 'BSB' && ` · ${x.ver}`}</b><span className="block truncate text-[.8125rem] leading-snug text-muted">{x.tx}</span></span>
        <span className="flex flex-none flex-col items-end gap-1.5">{w && <span className="text-[.8125rem] font-medium text-muted">{w}</span>}<Steps x={x} label /></span><Icon n="next" size={18} w={2} /></button></li>) })}</ul>
      {list.length > more && <button type="button" className="btn mt-2 w-full bg-chip" onClick={() => setMore(more + 200)}>Show more ({list.length - more} left)</button>}</section>
  )
}
