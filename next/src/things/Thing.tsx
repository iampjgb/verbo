import { useState } from 'react'
import { BOOKS, bookName } from '../lib/bible'
import { back, peek, push } from '../lib/nav'
import { useStore } from '../lib/store'
import { Credit, Note, Page, Steps, Tabs } from '../library/parts'
import { useFile } from '../study/data'
import { Card, Lbl, Less, Linked, Vs } from '../study/page'
import { Body, H, Head, Msg, VerseLine, Wait } from '../study/parts'
import { setCounts } from '../study/text'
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
  return x ? <Full key={id} x={x} back={up} /> : <Page id="thing" title="Things" back={up}>{T ? <Note>Verbo has no page for this.</Note> : <Wait f={FILE} what="Things" />}</Page>
}
const LANG = { H: ['Hebrew', 'he'], A: ['Aramaic', 'arc'], G: ['Greek', 'el'] } as const
function Full({ x, back }: { x: Thing; back: () => void }) {
  const [st, setSt] = useState(() => kept.get(x.key) ?? { tab: 'about' as Tab, more: {} }), put = (y: Partial<typeof st>) => { const n = { ...st, ...y }; kept.set(x.key, n); setSt(n) }
  setCounts(useFile<number[][]>(VMAP)) // a reference to a verse that doesn't exist is no link
  const n = (k: Tab, t: string, c: number): [Tab, string, number][] => c ? [[k, t, c]] : [], all = refsOf(x), { tab } = st
  const secs = ([['d', x.k === 'o' ? 'What it was' : 'What it is like'], ['u', 'How it was used'], ['m', 'In Bible times'], ['s', 'Special meaning']] as const).flatMap(([k, h]) => { const ps = x[k]; if (!ps) return []; let i = 1, len = ps[0].length; while (i < ps.length && len + ps[i].length < 700) len += ps[i++].length; const on = st.more[k]; return [{ k, h, ps: on ? ps : ps.slice(0, i), more: !on && i < ps.length }] })
  return (
    <Page id={`thing:${x.key}:${tab}`} title={x.t} back={back} gap="gap-[14px]">
      {x.p[0] && <Figure p={x.p[0]} name={x.t} />}
      <Tabs list={[['about', 'About', 0], ...n('verses', 'Verses', x.n), ...n('words', 'Words', x.w.length)]} now={tab} on={tab => put({ tab })} />
      {tab === 'about' && <>
        {x.l && <p className="text-[1.0625rem] leading-[1.5]">{x.l}</p>}
        {x.q.length > 0 && <Card name="Key verses"><Lbl>Key verses</Lbl>{keys(x).map(r => <Vs key={r.join()} r={r} />)}</Card>}
        {secs.map(s => <Card key={s.k} name={s.h}><Lbl>{s.h}</Lbl>{s.ps.map((t, i) => <p key={i} className="mt-[8px] text-[.96875rem] leading-[1.55] text-ink2"><Linked l={refs(plain(t))} /></p>)}{s.more && <Less arrow={false} go={() => put({ more: { ...st.more, [s.k]: true } })}>Read more<span className="sr-only"> about {s.h.toLowerCase()}</span></Less>}</Card>)}
        {x.p.slice(1).map(p => <Figure key={p[0]} p={p} name={x.t} />)}
        <Credit>{credit(x)}</Credit>
      </>}
      {tab === 'verses' && <Steps id={`thing:${x.key}`} list={all} row={(r, i) => <li key={r.join()}>{all[i - 1]?.[0] !== r[0] && <h2 className="mt-[16px] mb-[2px] text-[1.0625rem] font-semibold">{BOOKS[r[0]][0]}</h2>}<Vs r={r} /></li>} />}
      {tab === 'words' && <div>
        <p className="mb-[6px] text-[.875rem] leading-[1.45] text-muted">The Hebrew, Aramaic and Greek words for it. Tap one to study it.</p>
        <ul>{x.w.map(([w, say, l, c, k], i) => {
          const row = <><span lang={LANG[l][1]} dir={l === 'G' ? 'ltr' : 'rtl'} className="min-w-[96px] flex-none font-serif text-[calc(21px*var(--tb))] text-word">{w}</span><span className="min-w-0 flex-1"><span className="block text-[.96875rem] font-semibold [overflow-wrap:anywhere]">{say || w}</span><span className="block text-[.8125rem] text-muted">{LANG[l][0]} · {c.toLocaleString('en-US')} {c === 1 ? 'verse' : 'verses'}{k && ` · ${num(k)}`}</span></span></>, cls = 'flex w-full items-center gap-[12px] py-[9px]'
          return <li key={i}>{k ? <button type="button" className={`${cls} active:opacity-70`} onClick={() => peek({ kind: 'word', id: k })}>{row}<span className="flex-none text-muted"><Icon n="next" size={16} /></span></button> : <div className={cls}>{row}</div>}</li>
        })}</ul>
      </div>}
    </Page>
  )
}
