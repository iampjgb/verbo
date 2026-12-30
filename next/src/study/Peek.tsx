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
import Word from './Word'

const MapPeek = lazy(() => import('../maps/Drawer')), ThingPeek = lazy(() => import('../things/Thing'))
const NAME: Record<At['kind'], string> = { study: 'Study', verse: 'Verse', person: 'Person', place: 'Place', event: 'Event', word: 'Word study', topic: 'Topic', map: 'Map', thing: 'Thing' }
export default function Peek({ at, go, note }: { at: At; go: Go; note: (x: Partial<Note>) => void }) {
  return (
    <Acts value={{ go, note }}>
      <Drawer at={at} name={NAME[at.kind]}>
        {at.kind === 'study' ? <Study at={at} /> : at.kind === 'verse' ? <Verse at={at} /> : at.kind === 'word' ? <Word id={at.id} /> : at.kind === 'topic' ? <Topic id={at.id} /> : at.kind === 'map' ? <Suspense><MapPeek id={at.id} /></Suspense> : at.kind === 'thing' ? <Suspense><ThingPeek id={at.id} /></Suspense> : <Entity id={at.id} />}
      </Drawer>
    </Acts>
  )
}
