import { useMemo } from 'react'
import type { Go } from '../App'
import { BOOKS, bookName } from '../lib/bible'
import { push } from '../lib/nav'
import { useStore } from '../lib/store'
import { useFile } from './files'
import gen from './gen.json'
import { Credit, Page, Row, Wait } from './parts'
import { Rich, paras } from './Rich'
import { swap } from './way'

type Intros = { f: [string, string][]; p: string[] }[]
const NOTE = 'Adapted from Tyndale Open Study Notes, © 2022 Tyndale House Publishers. CC BY-SA 4.0. Book names are written out. The original is free at tyndaleopenresources.com.'
const Orig = ({ i }: { i: number }) => { const [o, t] = gen.orig[i], h = i < 39; return <><span lang={h ? 'he' : 'el'} dir={h ? 'rtl' : 'ltr'}>{o}</span> <i>{t}</i></> }

// library/intro
export function Intros({ back }: { back: () => void }) {
  const { ver } = useStore('prefs')
  return (
    <Page id="intro" title="About the books" back={back}>
      <p className="pb-2 text-[.9375rem] text-ink2">Who wrote each book of the Bible, when, and why.</p>
      {(['ot', 'nt'] as const).map(t => <section key={t} className="mt-3"><h2 className="font-serif text-[1.0625rem] font-semibold">{t === 'ot' ? 'Old Testament' : 'New Testament'}</h2><ul>{BOOKS.map((x, i) => x[2] === t && <li key={i}><Row t={bookName(i, ver)} s={<Orig i={i} />} onClick={() => push(`library/intro/${i}`)} /></li>)}</ul></section>)}
      <Credit>{NOTE}</Credit>
    </Page>
  )
}
// library/intro/42
export function Intro({ i, go, back }: { i: number; go: Go; back: () => void }) {
  const { ver } = useStore('prefs'), I = useFile<Intros>('intros1.gz'), vm = useFile('conc/vmap.json'), x = I?.[i], ps = useMemo(() => x ? paras(x.p) : [], [x, vm]), h = ps.findIndex(p => /^h/.test(p.k)), k = h < 0 ? ps.length : h, name = bookName(i, ver)
  const near = (j: number) => BOOKS[j] ? <button type="button" className="btn min-w-0 flex-1 border border-control bg-surface" onClick={() => swap(`library/intro/${j}`)}><span className="truncate">{bookName(j, ver)}</span></button> : <span className="flex-1" />
  return (
    <Page id={`intro:${i}`} title={`About ${name}`} back={back}>
      <div className="card mb-4 px-4 py-3"><p className="text-[1.25rem]"><Orig i={i} /></p><p className="text-[.8125rem] text-muted">{i < 39 ? 'Hebrew' : 'Greek'}: {gen.orig[i][2]}</p></div>
      {!x ? <Wait files={['intros1.gz']} what="The introduction" /> : <>
        <Rich ps={ps.slice(0, k)} />
        <dl className="card my-4 flex flex-col gap-4 p-4">{x.f.map(([l, t]) => <div key={l}><dt className="text-[.875rem] text-muted">{l}</dt><dd className="text-[.9375rem] leading-relaxed">{t}</dd></div>)}</dl>
        <button type="button" className="btn mb-4 bg-primary text-on-primary" onClick={() => go({ b: i, c: 1, v: 1 })}>Read {name} 1</button>
        <Rich ps={ps.slice(k)} />
        <div className="mt-6 flex gap-2.5">{near(i - 1)}{near(i + 1)}</div>
      </>}
      <Credit>{NOTE}</Credit>
    </Page>
  )
}
