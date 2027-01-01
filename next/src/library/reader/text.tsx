import { memo, useLayoutEffect, useRef, type RefObject } from 'react'
import type { At } from '../../lib/nav'
import { useFile } from '../../lib/files'
import { namer } from '../../read/split-names'
import { useWords, wordsIn } from '../../read/split-words'
import type { Name } from '../../read/split-names'
import { useEnts, useVix } from '../../study/data'
import type { Work } from '../Book'
import { dress, safe } from '../html'
import { source } from './measure'
import { putNames, type Find } from './names'
import SPELLED from './spelled.json'

// Greek and Hebrew words written in our letters: a link where the word is well known, stands in italics or in quotation marks, or the text says what it is (scanWords in app.js)
const spelled = new Map(SPELLED.map(x => x.split(' ') as [string, string]))
const KNOWN = new Set('agapao,agape,aionios,aletheia,anothen,baptizo,basileia,christos,didaskalos,kosmos,monogenes,pisteuo,pneuma,rhabbi,semeion,pharisaios,martyria,logos,ekklesia,charis,shalom,hesed,chesed,sarx,zoe,psyche'.split(','))
export function ours(t: string, lean: boolean): Name[] {
  const out: Name[] = []
  for (const m of t.matchAll(/[A-Za-z\u00C0-\u024F\u1E00-\u1EFF]{4,}/g)) {
    const n = m[0].normalize('NFD').replace(/[^A-Za-z]/g, '').toLowerCase(), id = spelled.get(n), i = m.index; if (!id) continue
    if (KNOWN.has(n) || lean || (/["\u201C\u2018']/.test(t[i - 1] ?? '') && /["\u201D\u2019']/.test(t[i + m[0].length] ?? '')) || /\b(Greek|Hebrew|Aramaic)\b[^.!?]{0,30}$/i.test(t.slice(Math.max(0, i - 60), i))) out.push({ i, t: m[0], to: { kind: 'word', id } })
  }
  return out
}

// The text of the section that is open, put on the page once, and again when the names arrive. Everything drawn on it (marks, signs of notes) comes after, by done()
// places: only places are links, for a book where most names are not the ones of the Bible
export const Section = memo(function Section({ work, i, text, to, done }: { work: Work; i: number; text: RefObject<HTMLDivElement | null>; to: RefObject<Map<string, At>>; done: () => void }) {
  const s = work.secs[i], html = source(work, i), { E } = useEnts(), V = useVix(), W = useWords(html), vm = useFile('conc/vmap.json'), now = useRef(done); now.current = done // vmap: a link to a verse that isn't there is no link
  useLayoutEffect(() => {
    const root = dress((work.safe ?? safe)(html), { b: s.b ?? -1, c: s.c ?? 0, at: s.b === undefined ? -1e9 : 0, sure: s.b !== undefined }, `s${i}-`); to.current = new Map()
    const who = E && V ? namer(E, V, s.b ?? -1, s.c ?? 0) : null
    const find: Find = (t, lean) => {
      const out = [...(who ? who(t).filter(n => !work.places || n.to.kind === 'place') : [])], add = (l: Name[]) => { for (const x of l) if (!out.some(y => x.i < y.i + y.t.length && x.i + x.t.length > y.i)) out.push(x) }
      if (W) add(wordsIn(W, t)); add(ours(t, lean)); return out.sort((a, b) => a.i - b.i)
    }
    putNames(root, find, to.current)
    text.current!.replaceChildren(...root.childNodes)
    for (const t of text.current!.querySelectorAll<HTMLElement>('.utw')) { const b = t.parentElement!.querySelector<HTMLElement>('.utb span'); if (b && t.scrollWidth <= t.clientWidth + 2) b.style.visibility = 'hidden' } // nothing to slide sideways
    now.current()
  }, [work, i, html, E, V, W, vm])
  return <div ref={text} data-sec={i} className="uhtml" />
})
