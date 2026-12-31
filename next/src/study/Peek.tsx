import { lazy, Suspense } from 'react'
import type { Go } from '../App'
import type { At } from '../lib/nav'
import type { Note } from '../notes/db'
import Entity from './Entity'
import { Acts, Drawer } from './parts'
import Study from './Study'
import './study.css'
import Topic from './Topic'
import Verse from './Verse'

const MapPeek = lazy(() => import('../maps/Drawer')), ThingPeek = lazy(() => import('./Thing')), ThemePeek = lazy(() => import('./Theme')), MorePeek = lazy(() => import('./More')), Word = lazy(() => import('./Word'))
const NAME: Record<At['kind'], string> = { study: 'Study', verse: 'Verse', person: 'Person', place: 'Place', event: 'Event', word: 'Word study', topic: 'Topic', map: 'Map', thing: 'Thing', theme: 'Topic', more: 'Study' }
export default function Peek({ at, go, note }: { at: At; go: Go; note: (x: Partial<Note>) => void }) {
  return (
    <Acts value={{ go, note }}>
      <Drawer at={at} name={NAME[at.kind]}>
        {at.kind === 'study' ? <Study at={at} /> : at.kind === 'verse' ? <Verse at={at} /> : at.kind === 'word' ? <Suspense><Word at={at} /></Suspense> : at.kind === 'topic' ? <Topic id={at.id} /> : at.kind === 'map' ? <Suspense><MapPeek id={at.id} /></Suspense> : at.kind === 'thing' ? <Suspense><ThingPeek id={at.id} /></Suspense> : at.kind === 'theme' ? <Suspense><ThemePeek at={at} /></Suspense> : at.kind === 'more' ? <Suspense><MorePeek at={at} /></Suspense> : <Entity id={at.id} />}
      </Drawer>
    </Acts>
  )
}
