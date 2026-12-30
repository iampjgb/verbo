import { useCallback, useEffect, useLayoutEffect, useState } from 'react'
import { Home } from './home/Home'
import { put, useStore, type Place } from './lib/store'
import { Journal } from './notes/Journal'
import { fresh, type Note } from './notes/db'
import { Reader } from './read/Reader'
import { TrialSheet } from './ui/TrialSheet'
import { Icon, type IconName } from './ui/Icon'
import { Toast, soon } from './ui/toast'

export type Go = (p: Place, flash?: boolean) => void
const TABS: [string, IconName][] = [['Home', 'home'], ['Read', 'read'], ['Library', 'library'], ['Search', 'search'], ['Journal', 'journal']]
const page = () => location.hash === '#read' ? 1 : /^#(journal|note-)/.test(location.hash) ? 4 : 0
const noteId = () => /^#note-([\w-]+)$/.exec(location.hash)?.[1] ?? null

export function App({ dress }: { dress: () => void }) {
  const prefs = useStore('prefs'), [tab, setTab] = useState(page), [id, setId] = useState(noteId), [made, setMade] = useState<Note | null>(null), [about, setAbout] = useState(false), [jump, setJump] = useState<{ p: Place; flash: boolean; n: number } | null>(null)
  useLayoutEffect(dress, [prefs, dress])
  useEffect(() => { const f = () => { setTab(page()); setId(noteId()) }; addEventListener('popstate', f); return () => removeEventListener('popstate', f) }, [])
  const open = useCallback((i: number) => {
    if (i === 2 || i === 3) return soon(TABS[i][0])
    if (i !== page() || noteId()) history.pushState(null, '', i ? i === 4 ? '#journal' : '#read' : location.pathname)
    setTab(i); setId(null)
  }, [])
  const go: Go = useCallback((p, flash = false) => { put('place', p); setJump(j => ({ p, flash, n: (j?.n ?? 0) + 1 })); open(1) }, [open])
  const openNote = useCallback((k: string, n?: Note) => { setMade(n ?? null); if (noteId()) history.replaceState(history.state, '', '#note-' + k); else history.pushState({ in: 1 }, '', '#note-' + k); setTab(4); setId(k) }, [])
  const closeNote = useCallback(() => { if (history.state?.in) history.back(); else { history.replaceState(null, '', '#journal'); setId(null) } }, [])
  const noteOn = useCallback((x: Partial<Note>) => { const n = fresh(x); openNote(n.id, n) }, [openNote])
  return (
    <div className="relative flex h-full flex-col lg:flex-row-reverse">
      <main className="relative min-h-0 min-w-0 flex-1">{tab === 4 ? <Journal open={openNote} id={id} made={made} close={closeNote} go={go} /> : tab ? <Reader jump={jump} go={go} note={noteOn} /> : <Home go={go} read={() => open(1)} about={() => setAbout(true)} />}</main>
      <nav aria-label="Main" className={`relative z-30 flex-none ${id && tab === 4 ? 'hidden lg:flex' : 'flex'} bg-surface px-1.5 pt-1 pb-[max(4px,env(safe-area-inset-bottom))] shadow-[0_-6px_20px_rgba(0,0,0,.06)] lg:w-23 lg:flex-col lg:gap-2 lg:px-0 lg:pt-4`}>
        {TABS.map(([t, ic], i) => (
          <button key={t} type="button" aria-label={t} aria-current={i === tab ? 'page' : undefined} onClick={() => open(i)}
            className={`flex min-h-14 flex-1 flex-col items-center justify-center gap-[3px] text-[.75rem] lg:flex-none ${i === tab ? 'font-semibold text-primary' : 'font-medium text-muted'}`}>
            <span className={`flex h-8 w-14 items-center justify-center rounded-full transition-colors duration-240 ${i === tab ? 'bg-tint' : ''}`}><Icon n={ic} size={24} /></span>{t}
          </button>
        ))}
      </nav>
      {about && <TrialSheet onClose={() => setAbout(false)} />}
      <Toast />
    </div>
  )
}
