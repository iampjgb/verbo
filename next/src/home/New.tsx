import { lazy, Suspense, useState } from 'react'
import { menu, push, wish } from '../lib/nav'
import { newNote } from '../menu/go'
import { Fab, type Make } from '../ui/Fab'

const AddVerse = lazy(() => import('../mem/AddSheet').then(m => ({ default: m.AddSheet })))
const devotion = (how: 'new' | 'pick') => { wish.devotion = how; push('journal') }

// The New button of Home and the Library: a memory verse, a reading plan, a note, a devotion, and in the Library a file. more: items that only this page has
// onDevotion: in the Journal itself
export function New({ more = [], onDevotion = devotion }: { more?: Make[]; onDevotion?: (how: 'new' | 'pick') => void }) {
  const [add, setAdd] = useState(false)
  const items: Make[] = [
    { k: 'mem', name: 'Memory verse', icon: <path d="M7 4h10v16l-5-4-5 4z" />, go: () => setAdd(true) },
    { k: 'plan', name: 'Reading plan', icon: <><rect x="4" y="5" width="16" height="16" rx="3" /><path d="M4 10h16M8 3v4M16 3v4m-7 8 2 2 4-4" /></>, go: () => menu('plans/new') },
    { k: 'note', name: 'Note', icon: <path d="M6 3h9l4 4v14H6zM9 11h7M9 15h7" />, go: () => newNote() },
    { k: 'dev', name: 'Devotion', icon: <path d="M12 7v13M12 7c-2-1.6-5-2-8-1.5v12c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5v-12c-3-.5-6 0-8 1.5Z" />, go: () => onDevotion('new'), hold: () => onDevotion('pick') },
    ...more,
  ]
  return <><Fab items={items} />{add && <Suspense><AddVerse onClose={() => setAdd(false)} /></Suspense>}</>
}
