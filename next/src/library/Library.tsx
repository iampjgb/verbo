import { lazy, Suspense } from 'react'
import type { Go } from '../App'
import { BOOKS } from '../lib/bible'
import { Classic, PRE } from './Classic'
import { COMMS, Commentary } from './Commentary'
import { Article, DICTS, Dictionary, type Kind } from './Dictionary'
import { Intro, Intros } from './Intro'
import { MORE } from './more'
import { Shelf } from './Shelf'
import { Topics } from './Topics'
import { Words } from './Words'

const Research = lazy(() => import('./Research')), NotesAll = lazy(() => import('../marks/All'))
const Themes = lazy(() => import('./Theme').then(m => ({ default: m.Themes }))), ThemePage = lazy(() => import('./Theme').then(m => ({ default: m.ThemePage }))), Ark = lazy(() => import('./Ark').then(m => ({ default: m.Ark })))

export default function Library({ path, go, back }: { path: string; go: Go; back: (to: string) => void }) {
  const [a, b, ...c] = path.split('/'), up = () => back('library'), n = (x?: string) => /^\d{1,6}$/.test(x ?? '')
  if (a === 'cm' && COMMS.some(x => x.id === b) && c.every((x, i) => n(x) || (i === 1 && x === 'at')) && (!c.length || +c[0] < 66)) return <Commentary key={b} id={b} at={c} go={go} back={up} />
  if (a === 'rs' && (b === 'eph' || b === 'deut')) return <Suspense><Research key={b} id={b} ch={n(c[0]) ? c[0] : undefined} back={up} /></Suspense>
  if (a === 'bk' && PRE.some(x => x.id === b)) return <Classic key={b} id={b} sec={n(c[0]) || c[0] === 'today' ? c[0] : undefined} back={up} />
  if (a === 'dict' && DICTS.some(x => x[0] === b)) return n(c[0]) ? <Article kind={b as Kind} i={+c[0]} back={up} /> : <Dictionary kind={b as Kind} back={up} />
  if (a === 'all') return <Suspense><NotesAll key={b ?? ''} back={up} kind={b} /></Suspense>
  if (a === 'words') return <Words back={up} />
  if (a === 'topics') return <Topics back={up} />
  if (a === 'theme' && n(b)) return <Suspense><ThemePage key={path} i={+b} part={n(c[0]) ? +c[0] : undefined} /></Suspense>
  if (a === 'themes' && /^[0-8]$/.test(b ?? '')) return <Suspense><Themes key={b} g={+b} /></Suspense>
  if (a === 'ark') return <Suspense><Ark at={[b, ...c].filter(n)} go={go} back={up} /></Suspense>
  if (a === 'intro') return n(b) && +b < BOOKS.length ? <Intro i={+b} go={go} back={up} /> : <Intros back={up} />
  if (Object.hasOwn(MORE, a)) { const { page: Page } = MORE[a]; return <Page key={a} path={path.slice(a.length + 1)} go={go} back={up} /> }
  return <Shelf go={go} />
}
