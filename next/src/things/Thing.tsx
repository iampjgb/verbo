import { useState } from 'react'
import { BOOKS, bookName } from '../lib/bible'
import { back, peek, push } from '../lib/nav'
import { useStore } from '../lib/store'
import { Credit, Page, Steps } from '../library/parts'
import { useFile } from '../study/data'
import { Body, H, Head, Msg, Tabs, VerseLine, Wait } from '../study/parts'
import '../study/study.css' // the look of links in running text
import { setCounts, type Seg } from '../study/text'
import { num, refs } from '../study/words'
import { Icon } from '../ui/Icon'
import { FILE, credit, line, plain, refsOf, useThings, type Thing } from './data'
import { Figure } from './parts'

const VMAP = 'conc/vmap.json'
const keys = (x: Thing) => x.q.map(q => q.split('.').map(Number))
// what the page of a thing remembers until the app is closed; opened from a drawer or a picture it starts anew
type Tab = 'about' | 'verses' | 'words'
const kept = new Map<string, { tab: Tab; more: Record<string, boolean> }>()
export function openThing(key: string) { kept.delete(key); push('library/things/' + key) }

// ---------- the small drawer
export default function ThingPeek({ id }: { id: string }) {
  const T = useThings(), x = T?.find(t => t.key === id), at = useStore('place'), { ver } = useStore('prefs')
  if (!x) return <><Head title={T ? 'Not found' : 'Opening…'} /><Body>{T ? <Msg>Verbo has no page for this.</Msg> : <Wait f={FILE} what="Things" />}</Body></>
  const here = refsOf(x).filter(r => r[0] === at.b && r[1] === at.c).slice(0, 6), key = keys(x).filter(r => !(r[0] === at.b && r[1] === at.c)), first = plain((x.d ?? x.u ?? x.m ?? x.s ?? [''])[0])
  return (
    <>
      <Head title={x.t} sub={line(x)} />
      <Body>
        {x.p[0] && <Figure p={x.p[0]} name={x.t} />}
        <p className="text-[1rem] leading-normal">{x.l || (first.length > 320 ? first.slice(0, 320).replace(/\s+\S*$/, '') + '…' : first)}</p>
        {here.length > 0 && <><H>In {bookName(at.b, ver)} {at.c}</H>{here.map(r => <VerseLine key={r.join()} r={r} />)}</>}
        {key.length > 0 && <><H>Key verses</H>{key.map(r => <VerseLine key={r.join()} r={r} />)}</>}
        <Credit>{credit(x)}</Credit>
      </Body>
      <div className="flex-none px-5 pt-2.5 pb-[calc(14px+env(safe-area-inset-bottom))]"><button type="button" className="btn w-full bg-primary text-on-primary" onClick={() => openThing(x.key)}>Open full page</button></div>
    </>
  )
}

// ---------- the page: library/things/<key>
export function ThingPage({ id }: { id: string }) {
  const T = useThings(), x = T?.find(t => t.key === id), up = () => back('library/things')
  return x ? <Full key={id} x={x} back={up} /> : <Page id="thing" title="Things" back={up}>{T ? <p role="status" className="py-6 text-muted">Verbo has no page for this.</p> : <Wait f={FILE} what="Things" />}</Page>
}
// a comma or bracket after a link stays on its line
function Linked({ l }: { l: Seg[] }) {
  const end = (s?: Seg) => s && !s.to ? /^[,;.)]+/.exec(s.t)?.[0] ?? '' : ''
  return l.map((s, i) => s.to ? <span key={i} className="whitespace-nowrap"><button type="button" className="lk lr" onClick={() => peek(s.to!)}>{s.t}</button>{end(l[i + 1])}</span> : <span key={i}>{l[i - 1]?.to ? s.t.slice(end(s).length) : s.t}</span>)
}
const LANG = { H: ['Hebrew', 'he'], A: ['Aramaic', 'arc'], G: ['Greek', 'el'] } as const
function Full({ x, back }: { x: Thing; back: () => void }) {
  const [st, setSt] = useState(() => kept.get(x.key) ?? { tab: 'about' as Tab, more: {} }), put = (y: Partial<typeof st>) => { const n = { ...st, ...y }; kept.set(x.key, n); setSt(n) }
  setCounts(useFile<number[][]>(VMAP)) // a reference to a verse that doesn't exist is no link
  const n = (k: Tab, t: string, c: number): [Tab, string][] => c ? [[k, `${t} ${c.toLocaleString('en-US')}`]] : [], all = refsOf(x), { tab } = st
  const secs = ([['d', x.k === 'o' ? 'What it was' : 'What it is like'], ['u', 'How it was used'], ['m', 'In Bible times'], ['s', 'Special meaning']] as const).flatMap(([k, h]) => { const ps = x[k]; if (!ps) return []; let i = 1, len = ps[0].length; while (i < ps.length && len + ps[i].length < 700) len += ps[i++].length; const on = st.more[k]; return [{ k, h, ps: on ? ps : ps.slice(0, i), more: !on && i < ps.length }] })
  return (
    <Page id={`thing:${x.key}:${tab}`} title={x.t} back={back} pin={<div className="-mx-3"><Tabs name="Sections" list={[['about', 'About'], ...n('verses', 'Verses', x.n), ...n('words', 'Words', x.w.length)]} now={tab} on={tab => put({ tab })} /></div>}>
      {tab === 'about' && <>
        {x.p[0] && <Figure p={x.p[0]} name={x.t} />}
        {x.l && <p className="text-[1.0625rem] leading-normal">{x.l}</p>}
        {x.q.length > 0 && <section aria-label="Key verses" className="card mt-4 px-4 pt-3.5 pb-1.5 [&_.line-clamp-3]:line-clamp-none"><h2 className="text-[.875rem] font-semibold text-muted">Key verses</h2>{keys(x).map(r => <VerseLine key={r.join()} r={r} />)}</section>}
        {secs.map(s => <section key={s.k} aria-label={s.h} className="card mt-4 p-4"><h2 className="text-[.875rem] font-semibold text-muted">{s.h}</h2><div className="text-[.9375rem] leading-[1.6]">{s.ps.map((t, i) => <p key={i} className="mt-2"><Linked l={refs(plain(t))} /></p>)}</div>{s.more && <button type="button" className="btn mt-3 bg-chip" onClick={() => put({ more: { ...st.more, [s.k]: true } })}>Read more<span className="sr-only"> about {s.h.toLowerCase()}</span></button>}</section>)}
        <div className="mt-4">{x.p.slice(1).map(p => <Figure key={p[0]} p={p} name={x.t} />)}</div>
      </>}
      {tab === 'verses' && <Steps id={`thing:${x.key}`} list={all} row={(r, i) => <li key={r.join()}>{all[i - 1]?.[0] !== r[0] && <h2 className={`mb-1 text-[1.0625rem] font-semibold ${i ? 'mt-5' : 'mt-1'}`}>{BOOKS[r[0]][0]}</h2>}<VerseLine r={r} /></li>} />}
      {tab === 'words' && <>
        <p className="pb-2 text-[.9375rem] text-muted">The Hebrew, Aramaic and Greek words for it. Tap one to study it.</p>
        <ul>{x.w.map(([w, say, l, c, k], i) => {
          const row = <><span lang={LANG[l][1]} dir={l === 'G' ? 'ltr' : 'rtl'} className="min-w-[96px] flex-none text-left font-serif text-[1.3125rem]">{w}</span><span className="min-w-0 flex-1"><span className="block text-[1rem] font-semibold [overflow-wrap:anywhere]">{say || w}</span><span className="block text-[.84375rem] text-muted">{LANG[l][0]} · {c.toLocaleString('en-US')} {c === 1 ? 'verse' : 'verses'}{k && ` · ${num(k)}`}</span></span></>, cls = '-mx-2 flex min-h-14 w-[calc(100%+16px)] items-center gap-3 rounded-2xl px-2 py-2'
          return <li key={i}>{k ? <button type="button" className={cls} onClick={() => peek({ kind: 'word', id: k })}>{row}<span className="flex-none text-muted"><Icon n="next" size={18} /></span></button> : <div className={cls}>{row}</div>}</li>
        })}</ul>
      </>}
      <Credit>{credit(x)}</Credit>
    </Page>
  )
}
