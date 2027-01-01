import { Component, lazy, Suspense, useCallback, useEffect, useLayoutEffect, useState, type CSSProperties, type ReactNode } from 'react'
import { Mini } from './audio/Mini'
import { Home } from './home/Home'
import { address, back, bare as noTabs, fromPeek, peekClose, menu as openMenu, menuShut, say, slide, steps, under, useMenu, usePath, usePeek, wish, type Step } from './lib/nav'
import { get, put, useStore, type Place } from './lib/store'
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
import { startTops, toTop, topOf } from './ui/tops'
import { toast, Toast } from './ui/toast'
import { bookName } from './lib/bible'
import { ShareHost } from './share/Host'
import { TabsLayer } from './tabs/Layer'

// Each area loads when it's first opened, so the start stays fast
const Search = lazy(() => import('./search/Search')), Library = lazy(() => import('./library/Library')), Peek = lazy(() => import('./study/Peek')), Maps = lazy(() => import('./maps/Maps')), Own = lazy(() => import('./books/Own')), Marks = lazy(() => import('./marks/Marks')), Player = lazy(() => import('./audio/Player')), Margin = lazy(() => import('./margin/Margin')), Memorize = lazy(() => import('./mem/Memorize')), Menu = lazy(() => import('./menu/Menu')), Explore = lazy(() => import('./explore/Explore'))
// a fault in the menu must never take the reader and the notes down with it
class Guard extends Component<{ children: ReactNode }, { bad: boolean }> { state = { bad: false }; static getDerivedStateFromError() { return { bad: true } } render() { return this.state.bad ? null : this.props.children } }
// flash: a verse was opened, and is marked · plain: chosen in the reader itself, so there is no way back to offer
export type Go = (p: Place, flash?: boolean, plain?: boolean) => void
const TABS: [string, IconName][] = [['Home', 'home'], ['Read', 'read'], ['Library', 'library'], ['Search', 'search'], ['Journal', 'journal']]
const KEYS = ['', 'read', 'library', 'search', 'journal']
const page = (h = under()) => /^#(read$|player|margin(\/|$))/.test(h) ? 1 : /^#library/.test(h) ? 2 : /^#search/.test(h) ? 3 : /^#(journal|note-)/.test(h) ? 4 : 0
// what the way back is called: the page as it stands
const nameOf = (at: Place) => { const h = under(), i = ['', '#read', '#library', '#search', '#journal'].indexOf(h); return i === 1 ? `${bookName(at.b, get('prefs').ver)} ${at.c}` : i >= 0 ? TABS[i][0] : document.querySelector('main h1')?.textContent?.trim().slice(0, 40) || 'the page before' }
// the Search tab puts the cursor in its box. A phone opens its keyboard only inside the tap, when the box isn't there yet: a box nobody sees holds it until then
function typeSearch() {
  const box = () => document.querySelector<HTMLInputElement>('main input[aria-label="Search"]'), take = () => { const e = box(); if (e && document.activeElement !== e) { e.focus({ preventScroll: true }); e.setSelectionRange(e.value.length, e.value.length) } return !!e }
  if (take()) return
  const k = document.createElement('input'); k.tabIndex = -1; k.setAttribute('aria-hidden', 'true'); k.style.cssText = 'position:fixed;top:0;left:0;width:1px;height:1px;opacity:0;font-size:16px;border:0;padding:0'; document.body.append(k); k.focus({ preventScroll: true })
  let n = 0; const f = () => { if (document.activeElement === k && !take() && n++ < 40) setTimeout(f, 40); else k.remove() }; setTimeout(f, 60)
}
const noteId = () => /^#note-([\w-]+)$/.exec(under())?.[1] ?? null

export function App({ dress }: { dress: () => void }) {
  const prefs = useStore('prefs'), [tab, setTab] = useState(page), [id, setId] = useState(noteId), [made, setMade] = useState<Note | null>(null), [about, setAbout] = useState(false), [jump, setJump] = useState<{ p: Place; flash: boolean; n: number } | null>(null)
  useLayoutEffect(dress, [prefs, dress])
  // made is cleared too: a note opened again comes from the saved ones, not from the empty one it began as
  useEffect(() => {
    const f = () => {
      setTab(page()); setId(noteId()); setMade(null); topOf(decodeURIComponent(under().slice(1)))
      const { pl, ...s } = (history.state ?? {}) as Step; if (pl && under() === '#read') { history.replaceState(s, ''); put('place', pl); setJump(j => ({ p: pl, flash: false, n: (j?.n ?? 0) + 1 })) } // back from another passage
    }
    addEventListener('popstate', f); setTab(page()); setId(noteId()) /* an address that came between the first drawing and this */; const off = startTops(); return () => { removeEventListener('popstate', f); off() }
  }, [])
  useEffect(() => { dispatchEvent(new Event('trial-up')) }, []) // the first page is there: the start picture goes (public/boot.js)
  const show = useCallback((i: number) => { say(); setTab(i); setId(null) }, [])
  const go: Go = useCallback((p, flash = false, plain = false) => { const viaMenu = steps() > 0; menuShut(() => {
    const a = location.hash, away = a !== '#read', on = away || (!plain && (flash || fromPeek()))
    if (on) { const at = get('place'); if (!away) history.replaceState({ ...history.state, pl: at }, ''); address('read', { from: nameOf(at) }) }
    const run = () => { put('place', p); setJump(j => ({ p, flash, n: (j?.n ?? 0) + 1 })); show(1) }
    if (on && !viaMenu) slide(a, '#read', 'in', run); else run() // the menu slides away by itself, and shows the reader under it
  }) }, [show])
  // a tab at the bottom: the page slides in from the side you are heading to. The one that is open goes to its top, in the reader to the start of the chapter
  const tap = (i: number) => {
    peekClose() // a drawer that stands beside the text goes with it
    if (i === 3) typeSearch()
    const a = location.hash, root = a.slice(1) === KEYS[i]
    if (i === tab && root && !id) {
      const { from: _, ...s } = (history.state ?? {}) as Step; if (_) { history.replaceState(s, ''); say() }
      if (i !== 1) return toTop()
      const { b, c, v } = get('place'); if (v < 2) return
      go({ b, c, v: 1 }, false, true); return toast(`Start of ${bookName(b, get('prefs').ver)} ${c}`, { label: `Back to verse ${v}`, go: () => go({ b, c, v }, false, true) })
    }
    if (!root) address(KEYS[i]) // also from a page inside the same tab
    if (i === tab) { show(i); return topOf(KEYS[i]) }
    slide(a, i ? '#' + KEYS[i] : '', i === 3 ? 'rise' : i > tab ? 'r' : 'l', () => { show(i); topOf(KEYS[i]) })
  }
  useEffect(() => setGo(go), [go])
  // the menu, its pages and the update notice load once the first page is up
  const [menu, setMenu] = useState(false), shown = useMenu() !== '', dot = useDot(tab === 4); useEffect(() => { startDays(); startUpdates(() => openMenu('about')); const t = setTimeout(() => { setMenu(true); void adopt() }, 300); return () => clearTimeout(t) }, [])
  const openNote = useCallback((k: string, n?: Note) => {
    const a = location.hash, run = () => { say(); setMade(n ?? null); setTab(4); setId(k) }
    if (noteId()) { history.replaceState(history.state, '', '#note-' + k); return run() }
    address('note-' + k, n ? { up: 1 } : {}); slide(a, location.hash, n ? 'up' : 'in', run)
  }, [])
  const closeNote = useCallback(() => { if (history.state?.in) history.back(); else { history.replaceState(null, '', '#journal'); setId(null) } }, [])
  const path = usePath(), peek = usePeek()
  const noteOn = useCallback((x: Partial<Note>) => { const n = fresh(x); openNote(n.id, n) }, [openNote]); useEffect(() => setNew(noteOn), [noteOn])
  const bare = noTabs('#' + path)
  return (
    <>
    <div className="relative flex h-full flex-col wl:flex-row-reverse ls:flex-row-reverse" inert={shown} data-under>
      <main className="relative min-h-0 min-w-0 flex-1 ls:mr-[env(safe-area-inset-right)]"><Suspense fallback={<p role="status" data-opening className="p-6 text-muted">Opening…</p>}>{/^memorize/.test(path) ? <Memorize path={path.slice(9)} go={go} back={() => back('')} /> : path === 'player' ? <Player go={go} back={() => back('read')} /> : path === 'margin' || path.startsWith('margin/') ? <Margin key={path} at={decodeURIComponent(path.slice(7))} back={() => back('read')} /> : /^(explore(\/place)?$|profile\/)/.test(path) ? <Explore path={path} go={go} back={back} /> : tab === 3 ? <Search go={go} /> : /^library\/maps?(\/|$)/.test(path) ? <Maps path={path} go={go} back={back} /> : /^library\/own(\/|$)/.test(path) ? <Own path={path} go={go} back={back} /> : /^library\/marks$/.test(path) ? <Marks go={go} back={back} /> : tab === 2 ? <Library go={go} path={path.replace(/^library\/?/, '')} back={back} /> : tab === 4 ? <Journal open={openNote} id={id} made={made} close={closeNote} go={go} /> : tab ? <Reader jump={jump} go={go} note={noteOn} /> : <Home go={go} read={() => go(get('place'))} write={() => { wish.devotion = true; tap(4) }} about={() => setAbout(true)} />}</Suspense></main>
      <Mini />
      {/* the live app's row: 68 px and the round behind the open one, which glides. Letters grow to 112% at most */}
      <nav aria-label="Main" style={{ '--ni': tab, '--nvh': 'min(64px, (100dvh - 14px) / 5)' } as CSSProperties} className={`relative z-30 -mt-[4px] flex-none wl:mt-0 ${bare ? 'hidden wl:flex' : 'flex'} bg-surface px-[6px] pb-[max(4px,env(safe-area-inset-bottom))] shadow-[0_-6px_20px_rgba(0,0,0,.06)] mid:px-[calc((100%-560px)/2)] wl:w-[92px] wl:flex-col wl:gap-[6px] wl:px-0 wl:pt-[calc(env(safe-area-inset-top)+18px)] ls:mt-0 ls:w-[calc(68px+env(safe-area-inset-left))] ls:flex-col ls:justify-center ls:p-0 ls:pl-[env(safe-area-inset-left)] ls:shadow-[inset_-1px_0_0_var(--line)]`}>
        <i aria-hidden="true" className="pointer-events-none absolute top-[6px] left-[6px] h-[32px] w-[calc((100%-12px)/5)] translate-x-[calc(var(--ni)*100%)] transition-transform duration-320 ease-[cubic-bezier(.32,.72,0,1)] motion-reduce:transition-none mid:left-[calc((100%-560px)/2)] mid:w-[112px] before:absolute before:left-1/2 before:-ml-[28px] before:h-[32px] before:w-[56px] before:rounded-[16px] before:bg-tint before:content-[''] wl:top-[calc(env(safe-area-inset-top)+23px)] wl:left-0 wl:w-full wl:translate-x-0 wl:translate-y-[calc(var(--ni)*72px)] ls:top-[calc((100dvh-var(--nvh)*5)/2+(var(--nvh)-32px)/2-9px)] ls:left-[calc(env(safe-area-inset-left)+6px)] ls:w-[56px] ls:translate-x-0 ls:translate-y-[calc(var(--ni)*var(--nvh))]" />
        {TABS.map(([t, ic], i) => (
          <button key={t} type="button" aria-label={dot && i === 4 ? 'Journal, today’s devotion is waiting' : t} aria-current={i === tab ? 'page' : undefined} onClick={() => tap(i)}
            className={`relative flex h-[64px] min-w-0 flex-1 flex-col items-center justify-center gap-[3px] text-center text-[max(11px,min(.75rem,13.44px))] leading-[normal] select-none wl:h-[66px] wl:flex-none ls:h-(--nvh) ls:w-[68px] ls:flex-none ${i === tab ? 'font-semibold text-primary' : 'font-medium text-muted'}`}>
            <span data-sr={i === 3 && i !== tab || undefined} className={`flex h-[24px] items-center justify-center transition-transform duration-320 ease-[cubic-bezier(.32,.72,0,1)] motion-reduce:transition-none ${i === tab ? '-translate-y-px scale-105' : ''}`}><Icon n={ic} size={24} /></span>{dot && i === 4 && <i aria-hidden="true" className="absolute top-[7px] left-[calc(50%+9px)] h-[9px] w-[9px] rounded-full bg-primary shadow-[0_0_0_2px_var(--surface)]" />}{t}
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
