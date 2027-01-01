import { useEffect, useRef } from 'react'
import { bookName, chapterAt } from '../lib/bible'
import { push, usePath } from '../lib/nav'
import { useStore } from '../lib/store'
import { Icon } from '../ui/Icon'
import { count, line, narName, step, stop, toggle, version } from './engine'
import { S, nar, rec, useAudio } from './start'

const Btn = ({ name, d, go, small }: { name: string; d: string; go: () => void; small?: boolean }) => <button type="button" className={`flex h-11 flex-none items-center justify-center rounded-full ${small ? 'w-10' : 'w-11'}`} aria-label={name} onClick={go}><svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={d} /></svg></button>
export default function Bar() {
  const ver = useStore('prefs').ver, path = usePath(), playing = useAudio(s => s.playing), rate = useAudio(s => s.rate), none = useAudio(s => s.novoice), dur = useAudio(s => s.dur), pos = useAudio(s => s.pos)
  useAudio(s => [s.n, s.alt, s.b, s.c, s.v, s.ver].join())
  useEffect(() => version(ver), [ver])
  const id = `v${chapterAt(S.b, S.c)}-${S.v}`
  useKeepInView(id, playing, useAudio(s => s.turn))
  // the verse being read, unless it has a highlight of its own (that is written on the verse itself)
  const mark = playing && <style>{`#${id}{background-color:var(--tint)}`}</style>
  if (path === 'player') return <>{mark}</>
  const pct = Math.round(rec() && dur ? pos / dur * 100 : S.v / count() * 100), sub = rec() ? `Recording · ${narName(nar())}` : none ? 'No Filipino voice' : line().split(' · ')[0]
  return (
    <section aria-label="Read aloud" className="relative z-20 mx-2 my-2 flex flex-none items-center overflow-hidden rounded-2xl bg-surface pr-1 shadow-2 wl:absolute wl:right-0 dk:right-(--dock) wl:bottom-2 wl:left-23 wl:mx-auto wl:my-0 wl:max-w-170">
      {mark}
      <span className="absolute bottom-0 left-0 h-[3px] bg-primary" style={{ width: pct + '%' }} />
      <button type="button" aria-label={`Open player. ${playing ? '' : 'Paused · '}${bookName(S.b, S.ver)} ${S.c}:${S.v} ${sub} · ${rate}×`} onClick={() => push('player')} className="flex min-h-13 min-w-0 flex-1 flex-col justify-center pl-3.5">
        <span className="w-full truncate text-[.875rem] font-semibold">{playing ? '' : 'Paused · '}{bookName(S.b, S.ver)} {S.c}:{S.v}</span>{' '}<span className="w-full truncate text-[.75rem] text-muted">{sub} · {rate}×</span>
      </button>
      <Btn small name="Previous verse" d="M6 5h2v14H6zM20 5v14L9 12z" go={() => step(-1)} />
      <Btn name={playing ? 'Pause' : 'Play'} d={playing ? 'M7 5h3v14H7zM14 5h3v14h-3z' : 'M7 5v14l12-7z'} go={toggle} />
      <Btn small name="Next verse" d="M16 5h2v14h-2zM4 5v14l11-7z" go={() => step(1)} />
      <button type="button" className="flex h-11 w-10 flex-none items-center justify-center" aria-label="Stop listening" onClick={stop}><Icon n="close" /></button>
    </section>
  )
}

// The reader goes along with the voice, as long as the person doesn't scroll somewhere else. Then it waits until the verse being read is on the screen again, or a verse is picked
function useKeepInView(id: string, playing: boolean, turn: number) {
  const own = useRef(0), was = useRef(''), left = useRef(false), at = useRef(turn)
  useEffect(() => {
    const f = (e: Event) => { if (e.isTrusted && (e.target as Element | null)?.closest?.('[data-reader]')) { own.current = Date.now(); left.current = true } }
    for (const k of ['touchmove', 'wheel', 'keydown'] as const) addEventListener(k, f, { passive: true, capture: true })
    return () => { for (const k of ['touchmove', 'wheel', 'keydown'] as const) removeEventListener(k, f, { capture: true }) }
  }, [])
  useEffect(() => {
    const s = document.querySelector<HTMLElement>('[data-reader]'), before = was.current; was.current = id
    if (at.current !== turn) { at.current = turn; left.current = false }
    if (!playing || !s || s.closest('[data-paged]')) return // a reader with pages turns them itself (read/pager.tsx, read/paged.tsx)
    const box = s.getBoundingClientRect(), seen = (i: string) => { const r = document.getElementById(i)?.getBoundingClientRect(); return !!r && r.bottom > box.top + 57 && r.top < box.bottom - 20 }
    if (left.current) { if (Date.now() - own.current < 4000 || !(seen(before) || seen(id))) return; left.current = false }
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
    const go = () => {
      const r = document.getElementById(id)?.getBoundingClientRect(), y = s.getBoundingClientRect(); if (!r || left.current || (r.top >= y.top + 66 && r.bottom <= y.top + y.height * .72)) return
      s.dispatchEvent(new WheelEvent('wheel')) // the place the reader was opened at is let go
      s.scrollTo({ top: s.scrollTop + r.top - y.top - y.height * .28, behavior: calm ? 'auto' : 'smooth' })
    }
    go(); const t = [900, 2000].map(n => setTimeout(go, n)) // a chapter that is added meanwhile can stop the page on its way
    return () => t.forEach(clearTimeout)
  }, [id, playing, turn])
}
