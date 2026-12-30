import { push } from '../lib/nav'
import { get } from '../lib/store'
import { CHAPTERS, verses } from '../lib/bible'
import { listen, useAudio } from './start'

// Read aloud in the reader's bar: starts at the verse at the top. When this chapter is being read already, it opens the player
export function Listen({ at, top }: { at: number; top: () => { id: string; y: number } | null }) {
  const { b, c } = CHAPTERS[at], on = useAudio(s => s.on && s.b === b && s.c === c), playing = useAudio(s => s.playing) && on
  return (
    <button type="button" className={`icb ${playing ? 'bg-tint text-primary' : ''}`} aria-label={on ? 'Read aloud is on. Open the player' : 'Read aloud'} aria-pressed={playing}
      onClick={() => {
        if (on) return push('player')
        const { ver } = get('prefs'), t = top(), m = /^v(\d+)-(\d+)$/.exec(t?.id ?? ''), h = m && document.getElementById(t!.id)!.offsetHeight + t!.y // how much of it can be seen
        listen(b, c, m && +m[1] === at ? Math.min(+m[2] + (t!.y < -24 || h! < 20 ? 1 : 0), verses(ver, b, c)?.length ?? 1) : 1, ver)
      }}>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 14v-2a9 9 0 0 1 18 0v2M21 15a2 2 0 0 1-2 2h-1a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1h3zM3 15a2 2 0 0 0 2 2h1a1 1 0 0 0 1-1v-4a1 1 0 0 0-1-1H3z" /></svg>
    </button>
  )
}
