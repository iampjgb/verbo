import { lazy, Suspense, useState, type ComponentType, type ReactNode } from 'react'
import { BOOKS, quote, refKey } from '../lib/bible'
import { useStore } from '../lib/store'
import { add, find, remove, useVerses } from '../mem/core'
import { called, dots, favs, paint, setMarks } from '../read/marks'
import { copy, share, toast } from '../ui/toast'
import { useNote } from './parts'

// The tools for the verse that is open in Study: colors, bookmark, note, memorize, copy and share
type Pictures = ComponentType<{ at: { b: number; c: number; v: number; end: number }; onClose: () => void; onEsc: () => void }>
const sheet: (() => Promise<{ default: Pictures }>) | undefined = Object.values(import.meta.glob<{ default: Pictures }>('../read/Share.tsx'))[0], Sheet = sheet && lazy(sheet) // the picture maker, once this build has it; until then the phone's own way to share the words
const Tool = ({ d, on, go, children }: { d: string; on?: boolean; go: () => void; children: ReactNode }) => <button type="button" aria-pressed={on} onClick={go} className={`inline-flex min-h-[44px] flex-none items-center gap-[6px] rounded-full border px-[16px] text-[.875rem] whitespace-nowrap active:opacity-70 ${on ? 'border-primary bg-primary font-semibold text-on-primary' : 'border-control bg-surface font-medium text-ink2'}`}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>{children}</button>
export function Tools({ b, c, v, ver, text, name }: { b: number; c: number; v: number; ver: string; text: string; name: string }) {
  const { theme } = useStore('prefs'), hl = useStore('hl'), M = useStore('marks'), note = useNote(), key = refKey(b, c, v), had = !!M.bm[key], mem = useVerses(), at = { b: BOOKS[b][0], c, v, v2: v }, mine = find(mem, at, ver), [pic, setPic] = useState(false)
  const bookmark = () => { const bm = { ...M.bm }; if (had) delete bm[key]; else bm[key] = true; setMarks({ bm }); toast(had ? 'Bookmark removed' : `Bookmarked ${key}`) }
  return (
    <div role="toolbar" aria-label="Verse tools" className="flex flex-none items-center gap-[8px] overflow-x-auto overflow-y-hidden px-[12px] pb-[10px] [scrollbar-width:none]">
      <div className="flex flex-none items-center">
        {favs(M).map(k => { const on = hl[key] === k; return <button key={k} type="button" className="icb" aria-pressed={on} aria-label={`Highlight ${called(M, k)}`} onClick={() => paint([key], k)}><i className="h-[28px] w-[28px] rounded-[14px] ink:[filter:saturate(.62)_brightness(.97)]" style={{ background: dots(theme === 'dark')[k], boxShadow: on ? '0 0 0 2px var(--surface),0 0 0 4px var(--ink)' : 'inset 0 0 0 1px rgba(0,0,0,.08)' }} /></button> })}
        <button type="button" className="icb text-primary" aria-label="Bookmark" aria-pressed={had} onClick={bookmark}><svg width="22" height="22" viewBox="0 0 24 24" fill={had ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true"><path d="M6 3h12v18l-6-4-6 4z" /></svg></button>
      </div>
      <Tool d="M4 20h4L19 9l-4-4L4 16zM13.500 6.500l4 4" go={() => note(b, c, v)}>Note</Tool>
      <Tool d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.500c.7.7 1 1.500 1 2.500h6c0-1 .3-1.800 1-2.500A6 6 0 0 0 12 3z" on={!!mine} go={() => { if (mine) remove(mine); else void add(at, ver) }}>{mine ? 'Memorizing' : 'Memorize'}</Tool>
      <Tool d="M10 8h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-8a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2zM16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" go={() => copy(`${quote(text)}\n${name} (${ver})`)}>Copy</Tool>
      <Tool d="M12 3v12M7 8l5-5 5 5M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6" go={() => { if (sheet) setPic(true); else void share(`${quote(text)}\n${name} (${ver})`) }}>Share</Tool>
      {pic && Sheet && <Suspense><Sheet at={{ b, c, v, end: v }} onClose={() => setPic(false)} onEsc={() => setPic(false)} /></Suspense>}
    </div>
  )
}
