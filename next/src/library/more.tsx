import { lazy, type ComponentType } from 'react'
import type { Go } from '../App'

// The study pages of the Library, each loaded when it is opened. Its address is library/<key>[/…]; the page gets what follows the key.
export type PageProps = { path: string; go: Go; back: () => void }
type Page = { t: string; s: string; icon: string; kw: string; page: ComponentType<PageProps> }
export const MORE: Record<string, Page> = {
  people: { t: 'People and places', s: 'Who and where, A to Z', icon: 'who', kw: 'names men women kings prophets cities towns profile', page: lazy(() => import('../who/People')) },
  events: { t: 'Events', s: 'In time order, and a timeline of lives', icon: 'when', kw: 'timeline dates years history lives chronology world', page: lazy(() => import('../who/Events')) },
  gen: { t: 'Genealogy', s: 'The line to Jesus, as a tree', icon: 'tree', kw: 'family tree lines ancestors of jesus twelve tribes kings priests generations', page: lazy(() => import('../who/Genealogy')) },
  things: { t: 'Things', s: 'Objects, animals, plants', icon: 'M8 4h8M9 4v4c-3 1.5-4 4-4 6.5C5 18 7.5 20 12 20s7-2 7-5.5C19 12 18 9.5 15 8V4M6 13h12', kw: 'pictures', page: lazy(() => import('../things/Things')) },
  media: { t: 'Media', s: 'Pictures and sound', icon: 'M6 5h12a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3zM9.6 10a1.6 1.6 0 1 1-3.2 0 1.6 1.6 0 0 1 3.2 0zM4 17l5-4 3.5 3 3-2.5L20 17', kw: 'photos images audio video videos recordings', page: lazy(() => import('../things/Media')) },
  conc: { t: 'Concordance', s: 'Every word', icon: 'M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 21V5M9 13l2.5-6 2.5 6M10 11h3', kw: 'strongs strong’s every verse words greek hebrew king james', page: lazy(() => import('../words/Concordance')) },
  used: { t: 'Most used words', s: 'Top 10 and all', icon: 'M4 6h16M4 12h11M4 18h6', kw: 'count counts often common frequency statistics book', page: lazy(() => import('../words/Used')) },
  charts: { t: 'Study charts', s: 'Harmony, money', icon: 'M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-14a2 2 0 0 1-2-2v-12a2 2 0 0 1 2-2zM3 10h18M9 4v16M15 4v16', kw: 'harmony of the gospels parallel stories old testament parallels synopsis money coins currency weights measures denarius talent shekel cubit ephah length volume converter', page: lazy(() => import('../charts/Charts')) },
  letters: { t: 'Hebrew and Greek', s: 'Letters, numbers', icon: 'M4 5l9 14M11 5c1.5 2-.5 4-2.6 5.6M6.2 8.6C4 11 4 15 5.6 19M21 12c-1 4-2.3 6-4 6-1.6 0-2.5-1.3-2.5-3.2S15.6 11.5 17 11.5c2 0 2.4 4.5 4 6.5', kw: 'hebrew and greek letters alphabet aleph alpha numbers trace vowels learn', page: lazy(() => import('../words/Letters')) },
  hcal: { t: 'Hebrew calendar', s: 'Months and feasts', icon: 'M6 5h12a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3h-12a3 3 0 0 1-3-3v-10a3 3 0 0 1 3-3zM3 10h18M8 3v4M16 3v4M14.6 13.2a3 3 0 1 0 0 4.6 3.6 3.6 0 0 1 0-4.6z', kw: 'jewish hebrew date feast feasts festival passover pesach unleavened bread firstfruits pentecost weeks shavuot trumpets rosh hashanah atonement yom kippur tabernacles sukkot purim hanukkah dedication sabbath new moon jubilee nisan tishri adar', page: lazy(() => import('../charts/Calendar')) },
  food: { t: 'Food in the Bible', s: 'Meals and recipes', icon: 'M4 11h16a8 8 0 0 1-5 7.4V20H9v-1.600A8 8 0 0 1 4 11zM9 7.5c0-1.500 1.5-1.500 1.5-3M13.5 7.5c0-1.500 1.5-1.500 1.5-3', kw: 'foods cooking eat bread stew lentils trivia did you know', page: lazy(() => import('../things/Food')) },
  trivia: { t: 'Bible trivia', s: 'Questions, facts', icon: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0zM9.3 9.5a2.700 2.700 0 0 1 5.3.7c0 1.8-2.6 2.2-2.6 3.800M12 17.200v.1', kw: 'quiz question of the day game facts score', page: lazy(() => import('../charts/Trivia')) },
}
