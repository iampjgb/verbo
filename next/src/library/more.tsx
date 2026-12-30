import { lazy, type ComponentType } from 'react'
import type { Go } from '../App'

// The study pages of the Library, each loaded when it is opened. Its address is library/<key>[/…]; the page gets what follows the key.
export type PageProps = { path: string; go: Go; back: () => void }
type Page = { t: string; s: string; icon: string; kw: string; page: ComponentType<PageProps> }
export const MORE: Record<string, Page> = {
  people: { t: 'People and places', s: 'Who and where, A to Z', icon: 'who', kw: 'names men women kings prophets cities towns profile', page: lazy(() => import('../who/People')) },
  events: { t: 'Events', s: 'In time order, and a timeline of lives', icon: 'when', kw: 'timeline dates years history lives chronology world', page: lazy(() => import('../who/Events')) },
  gen: { t: 'Genealogy', s: 'The line to Jesus, as a tree', icon: 'tree', kw: 'family tree lines ancestors of jesus twelve tribes kings priests generations', page: lazy(() => import('../who/Genealogy')) },
  things: { t: 'Things', s: 'Animals, plants and objects', icon: 'tag', kw: '', page: lazy(() => import('../things/Things')) },
  food: { t: 'Food in the Bible', s: 'What they ate', icon: 'tag', kw: '', page: lazy(() => import('../things/Food')) },
  media: { t: 'Media', s: 'Pictures, maps and films', icon: 'tag', kw: '', page: lazy(() => import('../things/Media')) },
  conc: { t: 'Concordance', s: 'Every word of the KJV', icon: 'tag', kw: '', page: lazy(() => import('../words/Concordance')) },
  used: { t: 'Most used words', s: 'In English, Greek and Hebrew', icon: 'tag', kw: '', page: lazy(() => import('../words/Used')) },
  letters: { t: 'Hebrew and Greek letters', s: 'Learn the alphabets', icon: 'tag', kw: '', page: lazy(() => import('../words/Letters')) },
  charts: { t: 'Study charts', s: 'Gospels side by side, money and measures', icon: 'tag', kw: '', page: lazy(() => import('../charts/Charts')) },
  hcal: { t: 'Hebrew calendar', s: 'Months and feasts', icon: 'tag', kw: '', page: lazy(() => import('../charts/Calendar')) },
  trivia: { t: 'Bible trivia', s: 'Questions with a verse for each answer', icon: 'tag', kw: '', page: lazy(() => import('../charts/Trivia')) },
}
