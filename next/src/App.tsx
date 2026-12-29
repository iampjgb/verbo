import { useCallback, useEffect, useLayoutEffect, useState } from 'react'
import { Home } from './home/Home'
import { put, useStore, type Place } from './lib/store'
import { Reader } from './read/Reader'
import { TrialSheet } from './ui/TrialSheet'
import { Icon, type IconName } from './ui/Icon'
import { Toast, soon } from './ui/toast'

export type Go = (p: Place, flash?: boolean) => void
const TABS: [string, IconName][] = [['Home', 'home'], ['Read', 'read'], ['Library', 'library'], ['Search', 'search'], ['Journal', 'journal']]
const page = () => location.hash === '#read' ? 1 : 0

export function App({ dress }: { dress: () => void }) {
  const prefs = useStore('prefs'), [tab, setTab] = useState(page), [about, setAbout] = useState(false), [jump, setJump] = useState<{ p: Place; flash: boolean; n: number } | null>(null)
  useLayoutEffect(dress, [prefs, dress])
  useEffect(() => { const f = () => setTab(page()); addEventListener('popstate', f); return () => removeEventListener('popstate', f) }, [])
  const open = useCallback((i: number) => {
    if (i > 1) return soon(TABS[i][0])
    if (i !== page()) history.pushState(null, '', i ? '#read' : location.pathname)
    setTab(i)
  }, [])
  const go: Go = useCallback((p, flash = false) => { put('place', p); setJump(j => ({ p, flash, n: (j?.n ?? 0) + 1 })); open(1) }, [open])
  return (
    <div className="relative flex h-full flex-col lg:flex-row-reverse">
      <main className="relative min-h-0 min-w-0 flex-1">{tab ? <Reader jump={jump} go={go} /> : <Home go={go} read={() => open(1)} about={() => setAbout(true)} />}</main>
      <nav aria-label="Main" className="relative z-30 flex flex-none bg-surface px-1.5 pt-1 pb-[max(4px,env(safe-area-inset-bottom))] shadow-[0_-6px_20px_rgba(0,0,0,.06)] lg:w-23 lg:flex-col lg:gap-2 lg:px-0 lg:pt-4">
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
