import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { BOOKS, CHAPTERS, textFile, verses } from '../lib/bible'
import { useData } from '../lib/data'
import { peek } from '../lib/nav'
import { useStore } from '../lib/store'
import { add, find, remove, useVerses } from '../mem/core'
import type { Note } from '../notes/db'
import { hap } from '../ui/hap'
import { copy, toast } from '../ui/toast'
import { adopt, called, dots, favs, paint, setHl, setMarks } from './marks'
import type { Sel } from './pane'
import { Safe } from './safe'
import { setView, view } from './view'

// The menu under a picked verse, the same as the live app's (.vbar in ../index.html). What its buttons open comes later: VerseTools.tsx and Share.tsx
const Tools = lazy(() => import('./VerseTools')), Share = lazy(() => import('./Share')), devotion = () => import('./devotion')
type Tool = null | 'colors' | 'tags' | 'note' | 'share'

const D: Record<string, ReactNode> = {
  mark: <path d="M6 3h12v18l-6-4-6 4z" />, saved: <path d="M6 3h12v18l-6-4-6 4z" fill="currentColor" />, close: <path d="M18 6 6 18M6 6l12 12" />,
  study: <path d="M2 6c3-1.5 6-1.5 10 1 4-2.5 7-2.5 10-1v13c-3-1.5-6-1.5-10 1-4-2.500-7-2.500-10-1zM12 7v13" />, note: <path d="M4 20h4L19 9l-4-4L4 16zm9.500-13.500 4 4" />,
  tags: <><path d="M3 12.500V4h8.500L21 13.500 13.500 21z" /><circle cx="7.500" cy="8.500" r="1.300" /></>, copy: <><rect x="8" y="8" width="12" height="12" rx="2" /><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" /></>,
  share: <path d="M12 3v12M7 8l5-5 5 5M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6" />, more: <><circle cx="5" cy="12" r="1.200" /><circle cx="12" cy="12" r="1.200" /><circle cx="19" cy="12" r="1.200" /></>,
  extend: <path d="M3 12h18M7 8l-4 4 4 4M17 8l4 4-4 4" />, refs: <path d="M10 14a4 4 0 0 0 5.700 0l3-3a4 4 0 0 0-5.700-5.700l-1 1M14 10a4 4 0 0 0-5.700 0l-3 3a4 4 0 0 0 5.700 5.700l1-1" />, compare: <path d="M4 8h14l-3-3M20 16H6l3 3" />,
  devotion: <path d="M12 21c-2-1.700-4.800-2.300-9-2.300V9.500c1.700 0 3.200.1 4.500.4M12 21c2-1.700 4.800-2.300 9-2.300V9.500c-1.700 0-3.200.1-4.500.4M12 21v-5.500M12 12.300S7.900 9.800 7.900 6.700A2.300 2.300 0 0 1 12 5.300a2.300 2.300 0 0 1 4.100 1.400c0 3.100-4.100 5.600-4.100 5.600z" />,
  memorize: <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.500c.7.7 1 1.500 1 2.500h6c0-1 .3-1.800 1-2.500A6 6 0 0 0 12 3z" />, remove: <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" />,
}
export const Pic = ({ n, size = 22, className = '' }: { n: string; size?: number; className?: string }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`flex-none ${className}`}>{D[n]}</svg>
const Act = ({ ic, children, go, red, ...a }: { ic: string; children: string; go: () => void; red?: boolean; 'aria-expanded'?: boolean; 'aria-pressed'?: boolean }) => (
  <button type="button" onClick={() => { if (a['aria-pressed'] !== undefined) hap(); go() }} {...a} className={`flex min-h-[56px] min-w-0 flex-1 flex-col items-center justify-center gap-[4px] text-center text-[max(11px,.6875rem)] font-medium active:opacity-70 txl:max-[360px]:flex-[1_0_30%] ${red ? 'text-[#FF8FA0]' : ''}`}><Pic n={ic} /><span className="max-w-full truncate">{children}</span></button>
)
const ROW = 'flex txl:max-[360px]:flex-wrap', IB = 'inline-flex h-[44px] flex-none items-center justify-center rounded-[22px] active:opacity-70', GRAY = 'ink:[filter:saturate(.62)_brightness(.97)]'

// covered: tells the reader that a drawer lies over the page, so the verse isn't shown as picked and the page stands where it was
export function VerseBar({ sel, setSel, note, covered }: { sel: number[]; setSel: (s: Sel) => void; note: (x: Partial<Note>) => void; covered: (on: boolean) => void }) {
  const [i, v, ...rest] = sel, end = rest.at(-1) ?? v, { b, c } = CHAPTERS[i], book = BOOKS[b][0], key = `${book} ${c}`
  const { ver, theme } = useStore('prefs'), hl = useStore('hl'), M = useStore('marks'), A = useData(textFile(ver, b)) as Record<string, string[]> | undefined
  const refs = sel.slice(1).map(n => `${key}:${n}`), ref = `${key}:${v}${end > v ? `–${end}` : ''}`, all = (f: (r: string) => boolean) => refs.every(f)
  const [more, setMore] = useState(false), [tool, setTool] = useState<Tool>(null), [out, setOut] = useState(false), box = useRef<HTMLDivElement>(null), here = useRef({ sel, tool }); here.current = { sel, tool }
  const close = () => setSel(null), text = (n: number) => verses(ver, b, c)?.[n - 1] ?? '', words = () => sel.slice(1).map(text)
  useEffect(() => { void adopt() }, [])
  // open: a drawer takes the place of the menu. When it starts to go away the menu is there again, under it
  const open = (t: Tool) => { setTool(t); setOut(false); covered(true) }
  const leaving = () => { setOut(true); covered(false) }, gone = () => { setTool(null); setOut(false); covered(false) }
  useEffect(() => () => covered(false), [covered])
  // a taller menu may lie over the verse: the page looks again how far it has to move up
  const high = box.current?.offsetHeight ?? 0, was = useRef(high)
  useLayoutEffect(() => { const h = box.current?.offsetHeight ?? 0; if (h && was.current && h !== was.current) setSel([...here.current.sel]); if (h) was.current = h })
  useEffect(() => { // Escape closes it, unless something lies over the page
    const f = (e: KeyboardEvent) => { if (e.key === 'Escape' && !e.defaultPrevented && !here.current.tool && !document.querySelector('dialog[open]') && !box.current?.closest('[inert]')) { e.preventDefault(); setSel(null) } }
    addEventListener('keydown', f); return () => removeEventListener('keydown', f)
  }, [setSel])

  const saved = all(r => !!M.bm[r]), pal = dots(theme === 'dark'), one = { b: book, c, v, v2: end }, known = find(useVerses(), one, ver)
  const bookmark = () => { hap(); const bm = { ...M.bm }; for (const r of refs) if (saved) delete bm[r]; else bm[r] = true; setMarks({ bm }); toast(saved ? 'Bookmark removed' : `Bookmarked ${ref}`) }
  const study = (tab?: string) => { close(); peek({ kind: 'study', b, c, v, ...(tab ? { tab } : {}) }) }
  const copyIt = () => { const t = words().filter(Boolean).join(' '); if (!t) return toast('No verse text to copy'); void copy(`${t}\n— ${ref} (${ver})`, `Copied ${ref}`); close() }
  const compare = () => { const { ver2 } = view(), other = ver !== ver2 ? ver2 : ver === 'KJV' ? 'BSB' : 'KJV'; close(); setView({ layout: 'compare', ver2: other }); toast(`Comparing ${ver} with ${other}`) }
  const devote = async () => { close(); try { note(await (await devotion()).devotionOn(b, c, v, end, ver)) } catch { toast('This needs internet once. Try again when you’re online.') } }

  return <>
    {(!tool || (out && (tool === 'colors' || tool === 'tags'))) && <div ref={box} role="toolbar" aria-label="Verse tools" className="absolute inset-x-[8px] bottom-[8px] z-20 animate-[lift_.16s_ease-out] rounded-[18px] bg-bar px-[6px] pt-[6px] pb-[4px] text-[1rem] leading-[normal] text-on-bar shadow-2 wm:mx-auto wm:max-w-[572px] wl:mx-auto wl:max-w-[572px] ls:bottom-[10px] lg:bottom-[20px]">
      <div className="flex items-center pl-[12px]">
        <span className="flex-1 text-[.9375rem] font-semibold">{ref}</span>
        <button type="button" aria-label="Bookmark" aria-pressed={saved} onClick={bookmark} className={`${IB} ${saved ? 'gap-[6px] bg-white/12 pr-[14px] pl-[10px]' : 'w-[44px]'}`}>{saved ? <><Pic n="saved" className="text-accent" /><span className="text-[.875rem] font-semibold">Saved</span></> : <Pic n="mark" />}</button>
        <button type="button" aria-label="Close verse tools" onClick={close} className={`${IB} w-[44px]`}><Pic n="close" /></button>
      </div>
      <div className="flex items-start justify-between px-[4px]">
        {favs(M).map(k => { const on = all(r => hl[r] === k), name = M.names[k]; return (
          <button key={k} type="button" aria-label={`Highlight ${called(M, k)}`} aria-pressed={on} onClick={() => { hap(); paint(refs, k) }} className="flex min-h-[44px] min-w-0 flex-1 flex-col items-center justify-start gap-[7px] py-[4px] active:opacity-70">
            <span style={{ background: pal[k] }} className={`box-content h-[28px] w-[28px] flex-none rounded-[14px] border border-white/35 ${GRAY} ${on ? 'shadow-[0_0_0_3px_var(--on-bar)]' : ''}`} />
            {name && <small aria-hidden="true" className={`min-h-[13px] max-w-full truncate px-[2px] text-[max(11px,.6875rem)] leading-[1.2] opacity-85 ${GRAY}`}>{name}</small>}
          </button>) })}
        <button type="button" aria-label="More highlight colors" onClick={() => open('colors')} className="flex min-h-[44px] min-w-0 flex-1 flex-col items-center justify-start gap-[7px] py-[4px] active:opacity-70">
          <span aria-hidden="true" className={`box-content flex h-[28px] w-[28px] flex-none items-center justify-center rounded-[14px] border-[1.5px] border-dashed border-white/60 text-[1.25rem] leading-none ${GRAY}`}>+</span>
          <small aria-hidden="true" className="min-h-[13px] max-w-full truncate px-[2px] text-[max(11px,.6875rem)] leading-[1.2] opacity-85">Colors</small>
        </button>
      </div>
      <div className={`mt-[2px] ${ROW}`}>
        <Act ic="study" go={() => study()}>Study</Act><Act ic="note" go={() => open('note')}>Note</Act><Act ic="tags" go={() => open('tags')}>Tags</Act><Act ic="copy" go={copyIt}>Copy</Act><Act ic="share" go={() => open('share')}>Share</Act><Act ic="more" aria-expanded={more} go={() => setMore(!more)}>{more ? 'Less' : 'More'}</Act>
      </div>
      {more && <div className={ROW}>
        <Act ic="extend" go={() => { if (A?.[c] && end < A[c].length) setSel([...sel, end + 1]) }}>Extend</Act><Act ic="refs" go={() => study('refs')}>Cross refs</Act><Act ic="compare" go={compare}>Compare</Act><Act ic="devotion" go={() => void devote()}>Devotion</Act>
        <Act ic="memorize" aria-pressed={!!known} go={() => { if (known) remove(known); else void add(one, ver) }}>{known ? 'Memorizing' : 'Memorize'}</Act>
        {refs.some(r => hl[r]) && <Act ic="remove" red go={() => { const h = { ...hl }; for (const r of refs) delete h[r]; setHl(h); toast('Highlight removed') }}>Remove</Act>}
      </div>}
    </div>}
    {tool && <Safe quiet><Suspense>{tool === 'share'
      ? <Share at={{ b, c, v, end }} onClose={close} onEsc={gone} />
      : <Tools kind={tool} refs={refs} name={ref} book={book} quote={words().join(' ')} leaving={leaving} onClose={tool === 'note' ? close : gone} note={note} />}</Suspense></Safe>}
  </>
}
