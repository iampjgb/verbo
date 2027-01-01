import { useMemo, useState, type ReactNode } from 'react'
import { EMOJI } from '../margin/core'
import { isBad, useData } from '../lib/data'
import { small } from '../lib/store'
import { mark, paint, quote, rule, style, list, align, indent, type Now } from './editor'
import type { Command } from 'prosemirror-state'

// The tools of a note as in the live app: the row under the page (.ned-bar), Text format (.ned-pan), Line spacing and paper (.npg) and Emoji (.ned-emo).
// On a wide screen the row is a column at the left, with a name under each tool, and the panels open beside it (.ned-w)
export const G = {
  chk: 'M8 4h8a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4zM8.500 12l2.500 2.500 4.500-5', plus: 'M12 5v14M5 12h14', pen: 'M4 20l1-4L16 5l3 3L8 19zM14 7l3 3',
  link: 'M10 14a4 4 0 0 0 5.700 0l3-3a4 4 0 0 0-5.700-5.700l-1 1M14 10a4 4 0 0 0-5.700 0l-3 3a4 4 0 0 0 5.700 5.700l1-1',
  undo: 'M9 14 4 9l5-5M4 9h10.500a5.500 5.500 0 0 1 0 11H11', redo: 'm15 14 5-5-5-5M20 9H9.500a5.500 5.500 0 0 0 0 11H13',
  space: 'M11 6h9M11 12h9M11 18h9M5 5v14M2.800 7.200 5 5l2.200 2.200M2.800 16.800 5 19l2.200-2.200', emo: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0zM8 14.500a5 5 0 0 0 8 0M9 9.200v.6M15 9.200v.6',
  tidy: 'M4 6h9M4 11h6M4 16h5M4 21h9M17 6l1.300 3.200 3.200 1.300-3.200 1.300L17 15l-1.300-3.200-3.200-1.300 3.200-1.300z',
  spell: 'M3 15l4-10 4 10M4.5 11.5h5M13 17l3 3 5-6.5M14 4.5h2.4a2.4 2.4 0 0 1 0 4.8H14zM14 4.5v8',
  b: 'M7 5h6a3.500 3.500 0 0 1 0 7H7zM7 12h7a3.500 3.500 0 0 1 0 7H7z', i: 'M14 5h-4M14 19h-4M13 5l-2 14', u: 'M7 4v7a5 5 0 0 0 10 0V4M5 20h14', s: 'M4 12h16M16 7a4 3 0 0 0-8 0c0 4 8 3 8 7a4 3 0 0 1-8 1',
  q: 'M5 6v12M10 8h10M10 12h10M10 16h7', hr: 'M4 12h16M8 6h8M8 18h8', ul: 'M9 6h11M9 12h11M9 18h11', ol: 'M10 6h10M10 12h10M10 18h10M4 5h1.500v4M4 9h3M4 15h2.500a1 1 0 0 1 0 2L4 19h3',
  out: 'M11 6h9M11 12h9M11 18h9M7 9l-3 3 3 3', in: 'M11 6h9M11 12h9M11 18h9M4 9l3 3-3 3', al: 'M4 6h16M4 10h10M4 14h16M4 18h10', ac: 'M4 6h16M7 10h10M4 14h16M7 18h10', ar: 'M4 6h16M10 10h10M4 14h16M10 18h10',
  tpl: 'M7 4h10a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3zM4 9h16M9 9v11', down: 'm6 9 6 6 6-6', next: 'm9 6 6 6-6 6', close: 'M18 6 6 18M6 6l12 12', find: 'M18 11a7 7 0 1 1-14 0 7 7 0 0 1 14 0zM20 20l-3.500-3.500',
  cal: 'M6.500 5h11a3 3 0 0 1 3 3v9.500a3 3 0 0 1-3 3h-11a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3zM3.500 10h17M8 3v4M16 3v4', book: 'M4 5.500A2 2 0 0 1 6 4h5v16H6a2 2 0 0 0-2 1.500zM20 5.500A2 2 0 0 0 18 4h-5v16h5a2 2 0 0 1 2 1.500z',
  share: 'M12 15V4M8 8l4-4 4 4M5 12v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6', copy: 'M10 8h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-8a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2zM16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2', exp: 'M12 4v11M8 11l4 4 4-4M5 20h14',
  folder: 'M3 7a2 2 0 0 1 2-2h4l2 2.500h8a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z', words: 'M18 11a7 7 0 1 1-14 0 7 7 0 0 1 14 0zM20 20l-3.500-3.500', tag: 'M12.500 3.500H5A1.500 1.500 0 0 0 3.500 5v7.500L12 21l9-9zM7.500 8a.5.5 0 1 0 1 0 .5.5 0 0 0-1 0',
  trash: 'M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3', star: 'M12 4l2.4 5 5.4.6-4 3.7 1.1 5.4L12 16l-4.900 2.700 1.100-5.400-4-3.700 5.400-.6z', notebook: 'M12 6.500C10 5 7 4.500 3.500 4.800v13.500c3.500-.3 6.500.2 8.500 1.700 2-1.500 5-2 8.500-1.700V4.800C17 4.500 14 5 12 6.500zM12 6.500V20',
}
export type Glyph = keyof typeof G
export const Gl = ({ n, size = 22, w = 1.8, className = '' }: { n: Glyph; size?: number; w?: number; className?: string }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`flex-none ${className}`}><path d={G[n]} />{n === 'ul' && [6, 12, 18].map(y => <circle key={y} cx="4.500" cy={y} r="1" fill="currentColor" />)}</svg>
export const still = (e: { preventDefault: () => void }) => e.preventDefault() // the note keeps its cursor and the keyboard

export type Page = { l: number; p: 'p' | 'l' | 'd' } // line spacing, and paper: plain, lines or dots
export const pageOfNote = (pg: unknown): Page => { const g = pg as Partial<Page> | null | undefined, l = +(g?.l ?? 0); return { l: l >= 1.2 && l <= 2.6 ? Math.round(l * 10) / 10 : 1.6, p: g?.p === 'l' || g?.p === 'd' ? g.p : 'p' } }
export const lastPage = (): Page | null => { try { const g = pageOfNote(JSON.parse(small('npg') ?? 'null')); return g.l !== 1.6 || g.p !== 'p' ? g : null } catch { return null } }
export const pageCls = (pg: unknown) => { const g = pageOfNote(pg); return `${pg && (g.l !== 1.6 || g.p !== 'p') ? 'npg-on ' : ''}${g.p !== 'p' ? 'npg-' + g.p : ''}` }

export type Panel = '' | 'aa' | 'pg' | 'emo'
type Bar = { st: Now | null; col: boolean; wide: boolean; dev: boolean; panel: Panel; set: (p: Panel) => void; run: (c: Command) => void; undo: () => void; redo: () => void; add: () => void; ink: () => void; link: () => void; tidy: () => void; done?: () => void }
export function NoteBar({ st, col, wide, dev, panel, set, run, undo, redo, add, ink, link, tidy, done }: Bar) {
  const cls = col ? 'flex min-h-[62px] w-full flex-none flex-col items-center justify-center gap-[4px] rounded-[14px] text-ink aria-pressed:bg-chip' : 'flex h-[44px] min-w-0 flex-[0_1_44px] items-center justify-center rounded-[22px] text-ink2 aria-pressed:bg-tint aria-pressed:text-primary disabled:opacity-35'
  const B = ({ n, t, on, go, off, children }: { n: string; t: string; on?: boolean; go: () => void; off?: boolean; children: ReactNode }) => <button type="button" aria-label={n} aria-pressed={on} disabled={off} onMouseDown={still} onClick={go} className={cls}>{children}{col && <small className="text-[max(11px,.75rem)] leading-[1.2] font-medium">{t}</small>}</button>
  return (
    <div role="toolbar" aria-label="Note tools" className={col ? 'absolute top-0 bottom-0 left-0 z-[3] flex w-[92px] flex-col items-stretch gap-[4px] overflow-y-auto bg-[linear-gradient(var(--line),var(--line))] bg-[length:1px_100%] bg-[position:100%_0] bg-no-repeat px-[6px] py-[10px] [scrollbar-width:none]' : 'relative z-[3] flex flex-none items-center gap-[2px] bg-surface px-[6px] pt-[4px] pb-[calc(4px+var(--sb,0px))]'}>
      <B n="Text format" t="Text" on={panel === 'aa'} go={() => set(panel === 'aa' ? '' : 'aa')}><span className={`font-serif text-[1.0625rem] font-semibold ${col ? 'leading-[22px]' : ''}`}>Aa</span></B>
      {wide && <B n="Line spacing and paper" t="Spacing" on={panel === 'pg'} go={() => set(panel === 'pg' ? '' : 'pg')}><Gl n="space" /></B>}
      <B n="Checklist" t="Checklist" on={st?.list === 'chk'} go={() => run(list('chk'))}><Gl n="chk" /></B>
      <B n="Add photo, video, voice note or file" t="Add" go={add}><Gl n="plus" /></B>
      <B n={wide ? 'Write by hand on the page' : 'Draw or write by hand'} t={wide ? 'Write' : 'Draw'} go={ink}><Gl n="pen" /></B>
      <button type="button" aria-label="Add a link to a verse or a book" onMouseDown={still} onClick={link} className={cls.replace(/text-ink2?\b/, 'text-ref')}><Gl n="link" />{col && <small className="text-[max(11px,.75rem)] leading-[1.2] font-medium">Verse</small>}</button>
      {wide && <B n="Emoji" t="Emoji" on={panel === 'emo'} go={() => set(panel === 'emo' ? '' : 'emo')}><Gl n="emo" /></B>}
      <button type="button" aria-label="Tidy this note" onMouseDown={still} onClick={tidy} className={cls.replace(/text-ink2?\b/, 'text-primary')}><Gl n="tidy" />{col && <small className="text-[max(11px,.75rem)] leading-[1.2] font-medium">Tidy</small>}</button>
      {!col && <span className="flex-1" />}
      {!col && dev && <B n="Undo" t="" off={!st?.undo} go={undo}><Gl n="undo" /></B>}
      {!col && <B n="Redo" t="" off={!st?.redo} go={redo}><Gl n="redo" /></B>}
      {done && <button type="button" aria-label="Done typing. Hides the keyboard and keeps the note open" onMouseDown={still} onClick={done} className="ml-auto flex h-[44px] flex-none items-center justify-center rounded-[22px] border-[1.5px] border-primary px-[12px] text-[.8125rem] font-semibold whitespace-nowrap text-primary">Done</button>}
    </div>
  )
}

const STY = [['h1', 'Title', 'font-serif text-[1.125rem] font-semibold'], ['h2', 'Heading', 'text-[1rem] font-semibold'], ['h3', 'Subheading', 'text-[.875rem] font-semibold'], ['p', 'Body', 'text-[.9375rem]'], ['sm', 'Small', 'text-[.8125rem]']] as const
const HLS = ['gold', 'green', 'blue', 'pink', 'purple']
const wrap = (col: boolean, more = '') => (col ? 'absolute top-[20px] left-[100px] z-[6] box-border flex max-h-[calc(100%-40px)] w-[372px] max-w-[calc(100%-116px)] flex-col gap-[10px] overflow-y-auto rounded-[20px] border border-[color:color-mix(in_srgb,var(--ink)_18%,var(--surface))] bg-surface p-[14px] shadow-[0_8px_30px_rgba(0,0,0,.18)] ' : 'flex flex-none flex-col gap-[10px] bg-bg px-[12px] pt-[12px] pb-[calc(16px+var(--sb,0px))] ') + more
const GRP = 'flex overflow-hidden rounded-[12px] border border-control bg-surface'
export function AaPanel({ st, col, phone, pg, run, spacing }: { st: Now; col: boolean; phone: boolean; pg: Page; run: (c: Command) => void; spacing: () => void }) {
  const B = ({ n, ic, on, go }: { n: string; ic: Glyph; on?: boolean; go: () => void }) => <button type="button" aria-label={n} aria-pressed={on} onMouseDown={still} onClick={go} className="flex min-h-[44px] flex-1 items-center justify-center text-ink2 focus-visible:outline-offset-[-3px] aria-pressed:bg-tint aria-pressed:text-primary"><Gl n={ic} size={20} /></button>
  const blk = st.list || st.quote ? '' : st.block
  return (
    <div role="group" aria-label="Text format" className={wrap(col)}>
      <div role="group" aria-label="Text style" className="-mx-[12px] flex gap-[8px] overflow-x-auto overflow-y-hidden px-[12px] [scrollbar-width:none]">{STY.map(([k, t, c]) => <button key={k} type="button" aria-pressed={blk === k} onMouseDown={still} onClick={() => run(style(k))} className={`flex min-h-[44px] flex-none items-center rounded-[12px] border border-control bg-surface px-[14px] whitespace-nowrap text-ink2 focus-visible:outline-offset-[-3px] aria-pressed:border-primary aria-pressed:bg-tint aria-pressed:text-primary ${c}`}>{t}</button>)}</div>
      <div className="flex gap-[8px]"><div className={`${GRP} flex-1`}>{([['Bold', 'b'], ['Italic', 'i'], ['Underline', 'u'], ['Strikethrough', 's']] as const).map(([n, k]) => <B key={k} n={n} ic={k} on={st[k]} go={() => run(mark(k))} />)}</div><div className={`${GRP} flex-[.55]`}><B n="Quote" ic="q" on={st.quote} go={() => run(quote)} /><B n="Divider line" ic="hr" on={false} go={() => run(rule)} /></div></div>
      <div className="flex gap-[8px]"><div className={`${GRP} flex-1`}>{([['Bullet list', 'ul'], ['Numbered list', 'ol'], ['Checklist', 'chk']] as const).map(([n, k]) => <B key={k} n={n} ic={k} on={st.list === k} go={() => run(list(k))} />)}</div><div className={`${GRP} flex-[.7]`}><B n="Outdent" ic="out" go={() => run(indent(-1))} /><B n="Indent" ic="in" go={() => run(indent(1))} /></div></div>
      <div className="flex gap-[8px]"><div className={`${GRP} flex-1`}>{([['Align left', 'al', ''], ['Align center', 'ac', 'center'], ['Align right', 'ar', 'right']] as const).map(([n, k, v]) => <B key={k} n={n} ic={k} on={(st.al || '') === v} go={() => run(align(v))} />)}</div>
        <div role="group" aria-label="Highlight" className={`${GRP} min-h-[44px] flex-[1.3] items-center justify-around px-[4px]`}>
          <button type="button" aria-label="No highlight" onMouseDown={still} onClick={() => run(paint(''))} className="flex h-[44px] w-[32px] items-center justify-center focus-visible:outline-offset-[-3px]"><i className="relative block h-[24px] w-[24px] box-content rounded-full border border-black/8 bg-surface before:absolute before:top-[11px] before:right-[3px] before:left-[3px] before:h-[1.5px] before:-rotate-45 before:bg-muted before:content-['']" /></button>
          {HLS.map(c => <button key={c} type="button" aria-label={`Highlight ${c}`} aria-pressed={st.hl === c} onMouseDown={still} onClick={() => run(paint(c))} className="flex h-[44px] w-[32px] items-center justify-center focus-visible:outline-offset-[-3px]"><i className={`box-content block h-[24px] w-[24px] rounded-full border border-black/8 hlc-${c}`} /></button>)}
        </div></div>
      {phone && <button type="button" onMouseDown={still} onClick={spacing} className="flex min-h-[46px] items-center gap-[10px] rounded-[12px] border border-line bg-surface px-[12px] text-[.875rem] font-semibold focus-visible:outline-offset-[-2px]"><Gl n="space" size={20} /><span className="flex-1">Line spacing and paper</span><small className="text-[.8125rem] font-normal text-muted">{({ 1.4: 'Narrow', 1.6: 'Normal', 2: 'Wide' } as Record<number, string>)[pg.l] ?? pg.l}, {{ p: 'plain', l: 'lines', d: 'dots' }[pg.p]}</small><Gl n="next" size={18} /></button>}
    </div>
  )
}

const NPI = { p: '', l: 'bg-[linear-gradient(currentColor,currentColor),linear-gradient(currentColor,currentColor)] bg-[position:0_4px,0_9px] bg-[length:100%_1.5px] bg-no-repeat', d: 'bg-[radial-gradient(circle,currentColor_1px,transparent_1.4px)] bg-[length:5px_5px]' }
export function PagePanel({ col, pg, set, inked }: { col: boolean; pg: Page; set: (x: Partial<Page>) => void; inked: boolean }) {
  const Seg = ({ items }: { items: [string, boolean, () => void, string?][] }) => <div className="mb-[6px] flex rounded-[14px] bg-chip p-[3px]">{items.map(([t, on, go, ic]) => <button key={t} type="button" aria-pressed={on} onMouseDown={still} onClick={go} className="flex min-h-[42px] flex-1 items-center justify-center gap-[8px] rounded-[11px] text-[.875rem] font-semibold text-muted focus-visible:outline-offset-[-2px] aria-pressed:bg-raised aria-pressed:text-ink aria-pressed:shadow-1">{ic !== undefined && <i aria-hidden="true" className={`box-border h-[18px] w-[18px] rounded-[4px] border-[1.5px] border-current ${ic}`} />}{t}</button>)}</div>
  const H = ({ children }: { children: ReactNode }) => <h3 className="mx-[2px] mb-[4px] text-[.875rem] leading-[normal] font-semibold text-muted">{children}</h3>
  return (
    <div role="group" aria-label="Page" className={wrap(col)}><div role="group" aria-label="Line spacing and paper" className="leading-[normal]">
      <H>Line spacing</H>
      {inked ? <p className="mx-[2px] mb-[10px] text-[.8125rem] text-muted">Spacing stays as it is while the page has handwriting, so your writing keeps its lines.</p> : <>
        <Seg items={([['Narrow', 1.4], ['Normal', 1.6], ['Wide', 2]] as const).map(([t, l]) => [t, pg.l === l, () => set({ l })])} />
        <input type="range" min="1.2" max="2.6" step="0.1" aria-label="Line spacing" aria-valuetext={`${pg.l} lines`} value={pg.l} onChange={e => set({ l: Math.round(+e.target.value * 10) / 10 })} className="mb-[4px] h-[44px] w-full accent-primary" /></>}
      <H>Paper</H>
      <Seg items={([['Plain', 'p'], ['Lines', 'l'], ['Dots', 'd']] as const).map(([t, p]) => [t, pg.p === p, () => set({ p }), NPI[p]])} />
      <p className="mx-[2px] mt-[2px] text-[.8125rem] leading-[normal] text-muted">For this page only. New pages start the same way.</p>
    </div></div>
  )
}

const last = (): string[] => { try { const l = JSON.parse(small('emo') ?? '[]'); return Array.isArray(l) ? l.filter((x: unknown): x is string => typeof x === 'string' && x.length < 24).slice(0, 12) : [] } catch { return [] } }
export function EmojiPanel({ col, pick, close }: { col: boolean; pick: (e: string) => void; close: () => void }) {
  const [q, setQ] = useState(''), [every, setEvery] = useState(false), [g, setG] = useState(0), [mine, setMine] = useState(last), w = q.trim().toLowerCase(), F = 'emoji1.json', J = useData<[string, [string, string][]][]>(w || every ? F : null)
  const hits = useMemo(() => { if (!w || !J) return []; const W = w.split(/\s+/); return J.flatMap(x => x[1].filter(e => W.every(k => e[1].startsWith(k) || e[1].includes(' ' + k)))) }, [w, J])
  const Grid = ({ t, l }: { t: string; l: (string | [string, string])[] }) => l.length ? <><h3 className="mx-[2px] mt-[12px] mb-[2px] text-[.8125rem] leading-[normal] font-semibold text-muted">{t}</h3><div className="grid grid-cols-[repeat(auto-fill,minmax(46px,1fr))]">{l.map((x, i) => { const [e, n] = Array.isArray(x) ? [x[0], x[1].split(' | ')[0]] : [x, undefined]; return <button key={e + i} type="button" title={n} aria-label={n} onMouseDown={still} onClick={() => { const m = [e, ...last().filter(y => y !== e)].slice(0, 12); small('emo', JSON.stringify(m)); setMine(m); pick(e) }} className="h-[46px] rounded-[12px] text-center text-[27px] leading-none hover:bg-chip">{e}</button> })}</div></> : null
  const Say = ({ children }: { children: ReactNode }) => <p className="mx-[4px] my-[14px] text-[.875rem] leading-[1.45] text-muted">{children}</p>
  const wait = <Say>{isBad(F) ? 'The full list isn’t on this phone yet. Connect to the internet once.' : 'Getting the list…'}</Say>
  return (
    <div role="group" aria-label="Emoji" className={wrap(col, col ? 'h-[min(520px,calc(100%-40px))] pt-[4px]!' : 'box-border h-[min(46vh,380px)] pt-[4px]!')}>
      <div className="flex flex-none items-center"><h2 className="mx-[4px] flex-1 font-serif text-[1.25rem] leading-[1.5] font-semibold text-ink">Emoji</h2><button type="button" className="icb" aria-label="Close" onClick={close}><Gl n="close" /></button></div>
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
        <label className="flex min-h-[46px] items-center gap-[8px] rounded-[13px] bg-chip px-[12px] text-muted focus-within:outline-3 focus-within:outline-offset-1 focus-within:outline-accent"><Gl n="find" size={18} w={2} /><input type="text" value={q} onChange={e => setQ(e.target.value)} onKeyDown={e => { if (e.key !== 'Escape') e.stopPropagation() }} placeholder="Find an emoji" aria-label="Find an emoji" enterKeyHint="search" autoComplete="off" className="h-[46px] min-w-0 flex-1 bg-transparent px-[2px] text-[max(16px,1rem)] text-ink outline-none" /></label>
        {w ? !J ? wait : hits.length ? <Grid t={hits.length === 1 ? '1 found' : `${hits.length} found`} l={hits.slice(0, 90)} /> : <Say>No emoji found. Try another word, like prayer or joy.</Say>
          : every ? !J ? wait : <><div className="-mx-[4px] mt-[10px] flex gap-[4px] overflow-x-auto overflow-y-hidden px-[4px] [scrollbar-width:none]">{J.map((x, i) => <button key={x[0]} type="button" aria-pressed={i === g} onMouseDown={still} onClick={() => setG(i)} className="min-h-[44px] flex-none rounded-[22px] bg-chip px-[12px] text-[.84375rem] font-semibold aria-pressed:bg-primary aria-pressed:text-on-primary">{x[0]}</button>)}</div><Grid t={J[g][0]} l={J[g][1]} /></>
          : <><Grid t="Used last" l={mine.slice(0, 6)} /><Grid t="For Bible study" l={EMOJI} /><button type="button" onMouseDown={still} onClick={() => setEvery(true)} className="mt-[8px] flex min-h-[48px] w-full items-center justify-between px-[4px] text-[.9375rem] font-semibold line-t"><span>All emojis</span><Gl n="next" size={18} w={2} /></button></>}
      </div>
    </div>
  )
}
