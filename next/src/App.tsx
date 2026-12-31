import { Component, lazy, Suspense, useCallback, useEffect, useLayoutEffect, useState, type CSSProperties, type ReactNode } from 'react'
import { Mini } from './audio/Mini'
import { Home } from './home/Home'
import { back, menu as openMenu, menuShut, push, under, useMenu, usePath, usePeek, wish } from './lib/nav'
import { put, useStore, type Place } from './lib/store'
import { Journal } from './notes/Journal'
import { startDays, useDot } from './menu/Button'
import { setGo, setNew } from './menu/go'
import { startUpdates } from './updates'
import { UpdateBar } from './updates/Bar'
import { fresh, type Note } from './notes/db'
import { adopt } from './read/marks'
import { Reader } from './read/Reader'
import { TrialSheet } from './ui/TrialSheet'
import { Icon, type IconName } from './ui/Icon'
import { Toast } from './ui/toast'
import { ShareHost } from './share/Host'
import { TabsLayer } from './tabs/Layer'

// Each area loads when it's first opened, so the start stays fast
const Search = lazy(() => import('./search/Search')), Library = lazy(() => import('./library/Library')), Peek = lazy(() => import('./study/Peek')), Maps = lazy(() => import('./maps/Maps')), Own = lazy(() => import('./books/Own')), Marks = lazy(() => import('./marks/Marks')), Player = lazy(() => import('./audio/Player')), Margin = lazy(() => import('./margin/Margin')), Memorize = lazy(() => import('./mem/Memorize')), Menu = lazy(() => import('./menu/Menu'))
// a fault in the menu must never take the reader and the notes down with it
class Guard extends Component<{ children: ReactNode }, { bad: boolean }> { state = { bad: false }; static getDerivedStateFromError() { return { bad: true } } render() { return this.state.bad ? null : this.props.children } }
export type Go = (p: Place, flash?: boolean) => void
const TABS: [string, IconName][] = [['Home', 'home'], ['Read', 'read'], ['Library', 'library'], ['Search', 'search'], ['Journal', 'journal']]
const page = (h = under()) => /^#(read$|player|margin(\/|$))/.test(h) ? 1 : /^#library/.test(h) ? 2 : /^#search/.test(h) ? 3 : /^#(journal|note-)/.test(h) ? 4 : 0
const noteId = () => /^#note-([\w-]+)$/.exec(under())?.[1] ?? null

export function App({ dress }: { dress: () => void }) {
  const prefs = useStore('prefs'), [tab, setTab] = useState(page), [id, setId] = useState(noteId), [made, setMade] = useState<Note | null>(null), [about, setAbout] = useState(false), [jump, setJump] = useState<{ p: Place; flash: boolean; n: number } | null>(null)
  useLayoutEffect(dress, [prefs, dress])
  // made is cleared too: a note opened again comes from the saved ones, not from the empty one it began as
  useEffect(() => { const f = () => { setTab(page()); setId(noteId()); setMade(null) }; addEventListener('popstate', f); f() /* an address that came between the first drawing and this */; return () => removeEventListener('popstate', f) }, [])
  const open = useCallback((i: number) => {
    const k = ['', 'read', 'library', 'search', 'journal'][i]; if (location.hash.slice(1) !== k) push(k, true) // also from a page inside the same tab
    setTab(i); setId(null)
  }, [])
  const go: Go = useCallback((p, flash = false) => menuShut(() => { put('place', p); setJump(j => ({ p, flash, n: (j?.n ?? 0) + 1 })); open(1) }), [open])
  useEffect(() => setGo(go), [go])
  // the menu, its pages and the update notice load once the first page is up
  const [menu, setMenu] = useState(false), shown = useMenu() !== '', dot = useDot(tab === 4); useEffect(() => { startDays(); startUpdates(() => openMenu('about')); const t = setTimeout(() => { setMenu(true); void adopt() }, 300); return () => clearTimeout(t) }, [])
  const openNote = useCallback((k: string, n?: Note) => { setMade(n ?? null); if (noteId()) history.replaceState(history.state, '', '#note-' + k); else history.pushState({ in: 1 }, '', '#note-' + k); setTab(4); setId(k) }, [])
  const closeNote = useCallback(() => { if (history.state?.in) history.back(); else { history.replaceState(null, '', '#journal'); setId(null) } }, [])
  const path = usePath(), peek = usePeek()
  const noteOn = useCallback((x: Partial<Note>) => { const n = fresh(x); openNote(n.id, n) }, [openNote]); useEffect(() => setNew(noteOn), [noteOn])
  const bare = !!(id && tab === 4) || (tab === 2 && path.startsWith('library/')) || /^memorize/.test(path) || path === 'margin' || path.startsWith('margin/') // pages without the row of tabs
  return (
    <>
    <div className="relative flex h-full flex-col lg:flex-row-reverse" inert={shown} data-under>
      <main className="relative min-h-0 min-w-0 flex-1"><Suspense fallback={<p role="status" className="p-6 text-muted">Opening…</p>}>{/^memorize/.test(path) ? <Memorize path={path.slice(9)} go={go} back={() => back('')} /> : path === 'player' ? <Player go={go} back={() => back('read')} /> : path === 'margin' || path.startsWith('margin/') ? <Margin key={path} at={decodeURIComponent(path.slice(7))} back={() => back('read')} /> : tab === 3 ? <Search go={go} /> : /^library\/maps?(\/|$)/.test(path) ? <Maps path={path} go={go} back={back} /> : /^library\/own(\/|$)/.test(path) ? <Own path={path} go={go} back={back} /> : /^library\/marks$/.test(path) ? <Marks go={go} back={back} /> : tab === 2 ? <Library go={go} path={path.replace(/^library\/?/, '')} back={back} /> : tab === 4 ? <Journal open={openNote} id={id} made={made} close={closeNote} go={go} /> : tab ? <Reader jump={jump} go={go} note={noteOn} /> : <Home go={go} read={() => open(1)} write={() => { wish.devotion = true; open(4) }} about={() => setAbout(true)} />}</Suspense></main>
      <Mini />
      <nav aria-label="Main" className={`relative z-30 flex-none ${bare ? 'hidden lg:flex' : 'flex'} bg-surface px-[6px] pb-[max(4px,env(safe-area-inset-bottom))] shadow-[0_-6px_20px_rgba(0,0,0,.06)] max-lg:wm:px-[calc((100%-560px)/2)] lg:w-[92px] lg:flex-col lg:gap-[6px] lg:px-0 lg:pt-[calc(env(safe-area-inset-top)+18px)] lg:shadow-[inset_-1px_0_0_var(--line)]`}>
        {/* one mark that glides to the open tab, as in the live app (.npill) */}
        <i aria-hidden="true" style={{ '--ni': tab } as CSSProperties} className="pointer-events-none absolute top-[6px] left-[6px] h-[32px] w-[calc((100%-12px)/5)] translate-x-[calc(var(--ni)*100%)] transition-transform duration-320 ease-[cubic-bezier(.32,.72,0,1)] before:absolute before:left-1/2 before:-ml-[28px] before:h-[32px] before:w-[56px] before:rounded-[16px] before:bg-tint before:content-[''] motion-reduce:transition-none max-lg:wm:left-[calc((100%-560px)/2)] max-lg:wm:w-[112px] lg:top-[calc(env(safe-area-inset-top)+23px)] lg:left-0 lg:w-[92px] lg:translate-x-0 lg:translate-y-[calc(var(--ni)*72px)]" />
        {TABS.map(([t, ic], i) => (
          <button key={t} type="button" aria-label={dot && i === 4 ? 'Journal, today’s devotion is waiting' : t} aria-current={i === tab ? 'page' : undefined} onClick={() => open(i)}
            className={`relative flex min-h-[60px] flex-1 flex-col items-center justify-center gap-[3px] text-[max(11px,calc(12px*min(var(--ts),1.12)))] leading-[normal] select-none lg:h-[66px] lg:min-h-0 lg:flex-none ${i === tab ? 'font-semibold text-primary' : 'font-medium text-muted'}`}>
            <span className={`flex transition-transform duration-320 ease-[cubic-bezier(.32,.72,0,1)] motion-reduce:transition-none ${i === tab ? '-translate-y-px scale-105' : ''}`}><Icon n={ic} size={24} /></span>{dot && i === 4 && <i aria-hidden="true" className="absolute top-[7px] left-[calc(50%+9px)] h-[9px] w-[9px] rounded-full bg-primary shadow-[0_0_0_2px_var(--surface)]" />}{t}
          </button>
        ))}
      </nav>
    </div>
    {/* outside the part that rests while the menu is open: its pages can open these too */}
      {peek && <Suspense><Peek key={peek.n} at={peek.at} go={go} note={noteOn} /></Suspense>}
      {about && <TrialSheet onClose={() => setAbout(false)} />}
      <ShareHost />
      <UpdateBar covered={shown || bare} />
      <Toast />
      <i aria-hidden="true" className="pointer-events-none fixed inset-0 z-[2147483001] bg-black opacity-[calc(1-var(--vdim,1))] transition-opacity duration-160" />
    {(menu || shown) && <Guard><Suspense><Menu /></Suspense></Guard>}
      <Guard><TabsLayer /></Guard>
    </>
  )
}
