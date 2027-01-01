import { Fragment, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import type { Go } from '../App'
import { BOOKS, bookName } from '../lib/bible'
import { useData } from '../lib/data'
import { push } from '../lib/nav'
import { useStore } from '../lib/store'
import { orig } from '../library/gen.json'
import { readRefs, refBook, refLabel } from '../search/refs'
import { toast } from '../ui/toast'
import { Low } from './low'

// Go to passage, as in the live app: a book or a reference in the box, the two testaments, chips that jump to a group of books, books two to a row,
// and the chapters of the open book in a panel under its row, with a way to its introduction and its title in Hebrew or Greek
type Test = 'all' | 'ot' | 'nt'
// key, testament, name, Tagalog name, first and last book, colour
export const GROUPS: [string, 'ot' | 'nt', string, string, number, number, string][] = [
  ['law', 'ot', 'Law', 'Kautusan', 0, 4, '#B7791F'], ['hist', 'ot', 'History', 'Kasaysayan', 5, 16, '#4F8A5B'], ['poet', 'ot', 'Poetry and wisdom', 'Tula at karunungan', 17, 21, '#8A5CB8'],
  ['major', 'ot', 'Major prophets', 'Mga pangunahing propeta', 22, 26, '#3A72B5'], ['minor', 'ot', 'Minor prophets', 'Mga menor na propeta', 27, 38, '#2C8C8C'], ['gosp', 'nt', 'Gospels', 'Mga Ebanghelyo', 39, 42, '#C2405A'],
  ['acts', 'nt', 'History', 'Kasaysayan', 43, 43, '#4F8A5B'], ['paul', 'nt', 'Paul’s letters', 'Mga sulat ni Pablo', 44, 56, '#3A72B5'], ['gen', 'nt', 'General letters', 'Mga pangkalahatang sulat', 57, 64, '#2C8C8C'], ['rev', 'nt', 'Prophecy', 'Propesiya', 65, 65, '#8A5CB8'],
]
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches
// the titles of the books in Hebrew and Greek, by letters only: what a person types in our letters or in theirs
const plain = (t: string) => t.normalize('NFD').replace(/[\u0300-\u036f\u0591-\u05c7\u02b9\u0374\u05f3'’\s.-]/g, '').toLowerCase().replace(/ς/g, 'σ').replace(/rh/g, 'r')
const TITLES = (orig as string[][]).map(r => [plain(r[0]), plain(r[1])])
const titled = (i: number, q: string) => { const k = plain(q); return k.length >= 3 && TITLES[i].some(x => x.startsWith(k)) }

function hear(i: number) {
  const he = i < 39, o = orig[i][0], t = he ? o.replace(/ א׳$/, ' אָלֶף').replace(/ ב׳$/, ' בֵּית') : o.replace(/Αʹ$/, 'άλφα').replace(/Βʹ$/, 'βήτα').replace(/Γʹ$/, 'γάμμα')
  try {
    const L = speechSynthesis.getVoices(), v = L.find(x => (he ? /^(he|iw)/i : /^el/i).test(x.lang))
    if (!v && L.length) return toast(`This phone has no ${he ? 'Hebrew' : 'Greek'} voice yet. You can add one in its speech settings.`)
    const u = new SpeechSynthesisUtterance(t); if (v) u.voice = v
    u.lang = v?.lang ?? (he ? 'he-IL' : 'el-GR'); u.rate = .7; speechSynthesis.cancel(); speechSynthesis.speak(u)
  } catch { toast('This phone cannot read aloud here') }
}
const Dot = ({ c, className = '' }: { c: string; className?: string }) => <i aria-hidden="true" style={{ background: c }} className={`flex-none rounded-full ${className}`} />

export default function Passage({ at, go, onClose }: { at: { b: number; c: number }; go: Go; onClose: () => void }) {
  const { ver } = useStore('prefs'), counts = useData<number[][]>('conc/vmap.json'), tl = ver === 'ADB' || ver === 'ASD'
  const [q, setQ] = useState(''), [test, setTest] = useState<Test>('all'), [book, setBook] = useState(BOOKS[at.b][1] > 1 ? at.b : -1), [top, setTop] = useState('')
  const row = useRef<HTMLDivElement>(null), list = useRef<HTMLDivElement>(null), held = useRef(0), sc = () => list.current?.parentElement ?? null
  const k = q.trim().toLowerCase(), look = (t: string) => /\d|\b[ivxlc]+\b/.test(t) ? readRefs(t, counts) : { refs: [], err: '' }, R = look(k), ref = R.refs[0], bad = !ref && R.err, only = ref?.b ?? (bad ? R.b : undefined)
  const open = (b: number, c: number, v?: number) => { onClose(); go({ b, c, v: v ?? 1 }, v != null, true) }
  const type = (t: string) => {
    const x = t.trim().toLowerCase(), r = look(x), b = r.refs[0]?.b ?? (r.err ? r.b : undefined); setQ(t)
    setBook(o => b !== undefined && BOOKS[b][1] > 1 ? b : o >= 0 && (!x || BOOKS[o][0].toLowerCase().includes(x)) && (test === 'all' || BOOKS[o][2] === test) ? o : -1)
  }
  const tight = k.replace(/[\s.]+/g, ''), hit = only === undefined && tight ? refBook(tight) : -1
  const books = BOOKS.map((_, i) => i).filter(i => (test === 'all' || BOOKS[i][2] === test || only === i) && (!k || (only !== undefined ? i === only
    : BOOKS[i][0].toLowerCase().includes(k) || BOOKS[i][0].toLowerCase().replace(/\s+/g, '').startsWith(tight) || i === hit || titled(i, k) || bookName(i, ver).toLowerCase().includes(k))))
  const parts = GROUPS.filter(g => test === 'all' || g[1] === test), name = (g: typeof GROUPS[number]) => tl ? g[3] : g[2]
  const TEST: Record<Test, string> = tl ? { all: 'Lahat', ot: 'Lumang Tipan', nt: 'Bagong Tipan' } : { all: 'All', ot: 'Old Testament', nt: 'New Testament' }

  // the open book with its whole group in view when that fits; its row at the top when it doesn't
  useLayoutEffect(() => {
    const s = sc(), e = list.current?.querySelector('[data-book][aria-expanded=true]'); if (!s || !e) return
    const sec = e.closest<HTMLElement>('[data-grp]'), r = e.closest<HTMLElement>('[data-row]')!, hd = sec?.querySelector<HTMLElement>('[data-head]'), first = sec?.querySelector('[data-row]') === r
    const fits = !!sec && r.getBoundingClientRect().bottom - sec.getBoundingClientRect().top < s.getBoundingClientRect().height - 8, to = sec && (first || fits) ? sec : r
    s.scrollTop += to.getBoundingClientRect().top - s.getBoundingClientRect().top - (to === sec ? 0 : hd ? hd.offsetHeight + 4 : 4)
  }, [book])
  const was = useRef(''), now = test + '|' + q
  useLayoutEffect(() => { if (was.current && was.current !== now) { const s = sc(); if (s) s.scrollTop = 0 } was.current = now }, [now])
  // the chip of the group at the top lights up while the list moves, and comes into view in its row
  const spy = () => {
    const s = sc(); if (!s || Date.now() < held.current) return; let g = ''
    const y = s.getBoundingClientRect().top + 52; list.current!.querySelectorAll<HTMLElement>('[data-grp]').forEach(e => { if (!g || e.getBoundingClientRect().top <= y) g = e.dataset.grp! })
    setTop(g)
  }
  useEffect(() => { const s = sc(); if (!s) return; let f = 0; const on = () => { f ||= requestAnimationFrame(() => { f = 0; spy() }) }; s.addEventListener('scroll', on, { passive: true }); const t = setTimeout(spy, 120); return () => { s.removeEventListener('scroll', on); cancelAnimationFrame(f); clearTimeout(t) } }, [test, !k]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { const b = row.current?.querySelector<HTMLElement>('[aria-pressed=true]'); if (b) row.current!.scrollTo({ left: Math.max(0, b.offsetLeft - 16), behavior: calm() ? 'auto' : 'smooth' }) }, [top])
  const jump = (g: string) => {
    const s = sc(), e = list.current?.querySelector(`[data-grp="${g}"]`); if (!s || !e) return
    held.current = Date.now() + (calm() ? 50 : 600); setTop(g); s.scrollTo({ top: s.scrollTop + e.getBoundingClientRect().top - s.getBoundingClientRect().top, behavior: calm() ? 'auto' : 'smooth' })
  }

  const rows = (l: number[], groups?: boolean): ReactNode => Array.from({ length: Math.ceil(l.length / 2) }, (_, n) => l.slice(n * 2, n * 2 + 2)).map(two => {
    const on = two.find(i => i === book)
    return (
      <div key={two[0]} data-row className="grid grid-cols-2 gap-[8px] pb-[8px] txl:grid-cols-1">
        {two.map(i => {
          const n = BOOKS[i][1], op = i === on, cur = i === at.b, g = GROUPS.find(x => i >= x[4] && i <= x[5])!, t = bookName(i, ver)
          return (
            <button key={i} type="button" data-book aria-expanded={op} onClick={() => n === 1 ? open(i, 1) : setBook(op ? -1 : i)}
              className={`flex min-w-0 items-center gap-[6px] rounded-[12px] border py-[6px] pr-[12px] pl-[13px] text-[.9375rem] ${groups ? 'min-h-[58px]' : 'min-h-[46px]'} ${op ? 'border-primary bg-[color-mix(in_srgb,var(--primary)_10%,var(--surface))] font-bold text-[color-mix(in_srgb,var(--primary)_86%,var(--ink))]' : cur ? 'border-primary bg-surface font-bold text-primary' : 'border-line bg-surface font-medium'}`}>
              <span className="flex min-w-0 flex-1 flex-col gap-[3px]"><span className="leading-[1.25] [overflow-wrap:anywhere]"><span aria-hidden="true">{t}</span><span className="sr-only">{`${t}, ${n === 1 ? '1 chapter' : `${n} chapters`}${groups ? `, ${name(g)}` : ''}`}</span></span>
                {groups && <span aria-hidden="true" className={`flex items-start gap-[5px] text-[max(11px,.75rem)] leading-[1.3] font-medium ${cur && !op ? '' : 'text-muted'}`}><Dot c={g[6]} className="mt-[4px] h-[7px] w-[7px]" />{name(g)}</span>}</span>
              <small aria-hidden="true" className={`text-[max(11px,.75rem)] font-medium ${cur && !op ? '' : 'text-muted'}`}>{n}</small>
            </button>)
        })}
        {on !== undefined && (
          <div className="col-span-full grid grid-cols-6 gap-[7px] rounded-[14px] bg-chip p-[10px] max-[340px]:grid-cols-5">
            <div className="col-span-full overflow-hidden rounded-[12px] bg-surface">
              <button type="button" onClick={() => { onClose(); push(`library/intro/${on}`) }} className="flex min-h-[44px] w-full items-center justify-between rounded-[12px] px-[14px] text-[.9375rem] font-semibold active:opacity-70">About {bookName(on, ver)}<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6" /></svg></button>
              <div className="flex items-center gap-[8px] line-t pt-[10px] pr-[6px] pb-[10px] pl-[14px]">
                <div className="min-w-0 flex-1"><p className="text-[.9375rem] leading-[1.45]"><span lang={on < 39 ? 'he' : 'el'} dir={on < 39 ? 'rtl' : 'ltr'} className={`mr-[6px] inline-block ${on < 39 ? 'text-[1.4375rem]' : 'text-[1.25rem]'}`}>{orig[on][0]}</span> <i>{orig[on][1]}</i></p><small className="mt-[2px] block text-[.875rem] leading-[1.4] text-muted">{on < 39 ? 'Hebrew' : 'Greek'}: {orig[on][2]}</small></div>
                {'speechSynthesis' in window && <button type="button" aria-label={`Hear ${orig[on][1]}`} onClick={() => hear(on)} className="inline-flex h-[44px] w-[44px] flex-none items-center justify-end rounded-full"><span className="flex h-[35px] w-[35px] items-center justify-center rounded-full bg-chip"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4 4 0 0 1 0 6M18 6.500a7.500 7.500 0 0 1 0 11" /></svg></span></button>}
              </div>
            </div>
            {Array.from({ length: BOOKS[on][1] }, (_, c) => { const here = on === at.b && c + 1 === at.c; return <button key={c} type="button" aria-label={`${bookName(on, ver)} ${c + 1}`} aria-current={here || undefined} onClick={() => open(on, c + 1)} className={`flex min-h-[44px] items-center justify-center rounded-[11px] text-[.875rem] font-semibold ${here ? 'bg-primary text-on-primary' : 'bg-surface'}`}>{c + 1}</button> })}
          </div>)}
      </div>
    )
  })

  return (
    <Low name="Go to passage" tall onClose={onClose} body="" pin={<>
      <form className="relative px-[16px] pt-[2px] pb-[12px]" onSubmit={e => { e.preventDefault(); if (ref) open(ref.b, ref.c, ref.v) }}>
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" className="pointer-events-none absolute top-[16px] left-[30px] text-muted"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
        <input value={q} onChange={e => type(e.target.value)} type="search" enterKeyHint="go" autoComplete="off" autoCorrect="off" spellCheck={false} aria-label="Book or reference" placeholder="Book or reference, like Jn 3:16"
          className="min-h-[48px] w-full appearance-none rounded-[14px] border-[1.5px] border-line bg-surface pr-[14px] pl-[42px] text-[max(16px,1rem)] outline-none placeholder:text-hint [&::-webkit-search-cancel-button]:hidden focus:border-2 focus:border-primary focus:shadow-[0_0_0_4px_color-mix(in_srgb,var(--primary)_14%,transparent)]" />
      </form>
      {ref && <div className="px-[16px] pb-[10px]"><button type="button" onClick={() => open(ref.b, ref.c, ref.v)} className="flex min-h-[48px] w-full items-center gap-[8px] rounded-full border border-primary bg-primary px-[18px] text-[.9375rem] font-semibold text-on-primary shadow-p active:opacity-70"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6" /></svg><span>Go to</span><span>{refLabel(ref)}</span></button></div>}
      {bad && <p role="status" className="mx-[20px] mb-[10px] text-[.9375rem] text-danger">{bad}</p>}
      <div role="group" aria-label="Testament" className="mx-[16px] mb-[8px] flex flex-none overflow-x-auto overflow-y-hidden rounded-[12px] bg-chip p-[3px] [scrollbar-width:none]">{(['all', 'ot', 'nt'] as const).map(t => <button key={t} type="button" aria-pressed={t === test} onClick={() => { setTest(t); setBook(b => b >= 0 && (t === 'all' || BOOKS[b][2] === t) ? b : -1) }} className={`relative h-[36px] rounded-[9px] text-center txl:flex-[1_0_auto]! txl:px-[14px] text-[.84375rem] font-semibold whitespace-nowrap after:absolute after:inset-x-0 after:-inset-y-[4px] after:content-[''] ${t === 'all' ? 'flex-[0_0_64px]' : 'flex-1'} ${t === test ? 'bg-surface text-primary shadow-[0_1px_3px_rgba(0,0,0,.12)]' : 'text-ink2'}`}>{TEST[t]}</button>)}</div>
      {!k && <div ref={row} role="group" aria-label={tl ? 'Pumunta sa pangkat' : 'Jump to a group'} className="pic relative flex flex-none items-center gap-[6px] overflow-x-auto overflow-y-hidden px-[16px] pb-[4px] [scrollbar-width:none]">{parts.map((g, i) => (
        <Fragment key={g[0]}>{i > 0 && parts[i - 1][1] !== g[1] && <span className="flex-none pr-[2px] pl-[12px] text-[max(11px,.78125rem)] font-medium whitespace-nowrap text-muted">{TEST.nt}</span>}
          <button type="button" aria-pressed={g[0] === top} onClick={() => jump(g[0])} style={{ '--gc': g[6] } as CSSProperties} className="flex h-[44px] flex-none items-center"><span className={`inline-flex h-[34px] items-center gap-[7px] rounded-[17px] pr-[13px] pl-[11px] text-[.84375rem] whitespace-nowrap ${g[0] === top ? 'bg-[color-mix(in_srgb,var(--gc)_18%,var(--surface))] font-semibold shadow-[inset_0_0_0_1.5px_var(--gc)]' : 'bg-chip font-medium'}`}><Dot c={g[6]} className="h-[8px] w-[8px]" />{name(g)}</span></button></Fragment>))}</div>}
    </>}>
      <div ref={list} className="px-[16px] pb-[calc(28px+env(safe-area-inset-bottom))]">
        {k ? books.length ? rows(books, true) : !ref && !bad && <p className="my-[24px] text-center text-muted">No book matches that.</p>
          : parts.map((g, i) => { const l = BOOKS.map((_, n) => n).slice(g[4], g[5] + 1); return (
            <section key={g[0]} data-grp={g[0]}>
              {test === 'all' && parts[i - 1]?.[1] !== g[1] && <h3 className="mx-[4px] pt-[14px] text-[1rem] font-bold">{TEST[g[1]]}</h3>}
              <div data-head className="pic sticky top-0 z-2 flex items-center gap-[10px] bg-surface px-[4px] pt-[12px] pb-[8px]"><Dot c={g[6]} className="h-[10px] w-[10px]" /><h4 className="text-[.90625rem] font-semibold">{name(g)}</h4><span className="ml-auto text-[max(11px,.78125rem)] font-medium text-muted">{l.length}{tl ? ' aklat' : l.length === 1 ? ' book' : ' books'}</span></div>
              {rows(l)}
            </section>) })}
      </div>
    </Low>
  )
}
