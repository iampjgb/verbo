import { useCallback, useEffect, useMemo, useRef, type ReactNode } from 'react'
import { hush } from '../audio/start'
import { BOOKS, LANG } from '../lib/bible'
import { useFile } from '../lib/files'
import { back as home, peek, push } from '../lib/nav'
import type { PageProps } from '../library/more'
import { Credit, Lab, Note, Page, Pick, Seg, Wait, useKept } from '../library/parts'
import { swap } from '../library/way'
import { useVerse } from '../study/parts'
import { IB, Ic, Pill } from '../menu/frame'
import { toast } from '../ui/toast'
import { GR, HE, KNOWN, MARKS, NUMS, SAY, VOWELS, begins, count, greek, hebrew, word, type Roots } from './data'
import { LEXF, useLex } from './parts'

const ROOTS = 'words/roots1.json'
// Hebrew and Greek letters: library/letters, and one letter: library/letters/h0
export default function Letters({ path, back }: PageProps) {
  const m = /^([hg])(\d{1,2})$/.exec(path), i = m ? +m[2] : -1
  return m && i < (m[1] === 'h' ? HE : GR).length ? <Letter key={path} he={m[1] === 'h'} i={i} back={() => home('library/letters')} /> : <List back={back} />
}
type View = 'h' | 'g' | 'n'
const Rtl = ({ he, children, className = '' }: { he: boolean; children: ReactNode; className?: string }) => <bdi lang={he ? 'he' : 'el'} className={`font-serif ${className}`}>{children}</bdi>

const TXT = 'mx-[4px] text-[.9375rem] leading-[1.6]'
function List({ back }: { back: () => void }) {
  const [v, setV] = useKept<View>('al:v', 'h'), he = v === 'h', L = he ? HE : GR
  return (
    <Page id={'al:' + v} title="Hebrew and Greek" back={back} gap="gap-[16px]">
      <Seg plain name="View" list={[['h', 'Hebrew'], ['g', 'Greek'], ['n', 'Numbers']]} now={v} on={setV} />
      {v === 'n' ? <Numbers /> : <>
        <p className={TXT}>{he ? '22 letters, read from right to left.' : '24 letters, capital and small.'} The number is what each letter stands for. Tap a letter.</p>
        <ul dir={he ? 'rtl' : 'ltr'} className="grid grid-cols-4 gap-[8px] txl:grid-cols-3">{L.map((x, i) => <li key={x[1]}><button type="button" onClick={() => push(`library/letters/${v}${i}`)} className="h-full w-full rounded-[14px] border border-line bg-surface px-[2px] pt-[8px] pb-[9px] text-center active:opacity-70"><Rtl he={he} className="block text-[calc(30px*var(--tb))] leading-[1.35]">{he ? x[0] : `${x[6]} ${x[0]}`}</Rtl><b dir="ltr" className="block text-[.84375rem] leading-[1.35] font-semibold">{x[1]}</b><small dir="ltr" className="block text-[max(11px,.78125rem)] leading-[1.35] text-muted"><span className="sr-only">sound </span>{x[2]}, <span className="sr-only">number </span>{x[3]}</small></button></li>)}</ul>
        <Lab>{he ? 'Vowel marks' : 'Marks and letter pairs'}</Lab>
        <p className={`-mt-[4px] ${TXT}`}>{he ? 'Hebrew letters are consonants. Small marks, added long after the Bible was written, show the vowels. Here each is shown with Bet.' : 'Marks were added by later copyists. Two vowels together often make one sound.'}</p>
        <ul>{(he ? VOWELS : MARKS).map(([c, n, s]) => <li key={n} className="flex min-h-[52px] items-center gap-[14px] px-[4px] pt-[9px] pb-[8px] text-[.96875rem] leading-[1.4] line-t"><Rtl he={he} className="w-[48px] flex-none text-center text-[calc(28px*var(--tb))] leading-[1.5]">{c}</Rtl><span><b className="font-semibold">{n}</b><small className="mt-px block text-[.8125rem] text-muted">{/^(adds|shows)/.test(s) ? 'It ' + s : s}</small></span></li>)}</ul>
        <Credit>{he ? 'The sounds are those of Hebrew as it is commonly taught today.' : 'The sounds are those taught in most Bible schools. Greeks today say some letters differently, and speakers in the first century did too.'}</Credit></>}
    </Page>
  )
}

// ---------- numbers written with letters, and the words for counting
const at = (r: string) => { const m = /^(.+) (\d+):(\d+)$/.exec(r)!; return { b: BOOKS.findIndex(x => x[0] === m[1]), c: +m[2], v: +m[3] } }
function Numbers() {
  const [q, setQ] = useKept('al:q', ''), n = parseInt(q.replace(/\D/g, ''), 10) || 0, ok = n >= 1 && n <= 9999, K = KNOWN.find(k => k[0] === n), L = useLex(), H = hebrew(ok ? n : 1), G = greek(ok ? n : 1), sum = (p: number[]) => p.map(x => x.toLocaleString('en-US')).join(' + ')
  const cell = (id: string, x: number, he: boolean) => { const w = L && word(L, id); return w && <button type="button" onClick={() => peek({ kind: 'word', id: w.k })} className="min-h-[56px] min-w-0 flex-1 px-[2px] py-[5px] text-center active:opacity-70"><span className="sr-only">{x} in {he ? 'Hebrew' : 'Greek'} </span><Rtl he={he} className="block text-[1.25rem] leading-[1.4]">{w.lem}</Rtl><small className="block text-[.8125rem] leading-[1.3] text-muted">{w.tr}</small></button> }
  return <>
    <div className="flex min-h-[48px] items-center gap-[8px] rounded-[14px] border border-control bg-chip px-[12px] text-muted has-[input:focus-visible]:shadow-[0_0_0_2px_var(--primary)]"><input inputMode="numeric" value={q} onChange={e => setQ(e.target.value.replace(/[^\d,]/g, '').slice(0, 6))} aria-label="A number from 1 to 9,999" placeholder="Type a number, 1 to 9,999" autoComplete="off" className="min-h-[46px] w-0 min-w-0 flex-1 bg-transparent px-[2px] py-px text-[max(16px,1rem)] text-ink outline-none placeholder:text-hint placeholder:opacity-100" />{q && <button type="button" aria-label="Clear" onClick={() => setQ('')} className="-mr-[10px] flex h-[44px] w-[44px] flex-none items-center justify-center"><Ic n="close" size={18} w={2.2} /></button>}</div>
    <div role="group" aria-label="Numbers from the Bible" className="row0 -mx-[20px] flex gap-[8px] overflow-x-auto overflow-y-hidden px-[20px]">{KNOWN.map(([k]) => <Pick key={k} on={k === n} go={() => setQ(String(k))} className="px-[15px]!">{k}</Pick>)}</div>
    {!ok && <Note>{q ? 'Choose a number from 1 to 9,999.' : 'Try one of these numbers from the Bible.'}</Note>}
    {ok && <div aria-live="polite" className="grid grid-cols-2 gap-[8px]">{([['Hebrew', H], ['Greek', G]] as const).map(([t, x]) => <div key={t} className="min-w-0 rounded-[16px] border border-line bg-surface px-[6px] pt-[10px] pb-[11px] text-center"><bdi dir={t === 'Hebrew' ? 'rtl' : 'ltr'} lang={t === 'Hebrew' ? 'he' : 'el'} className="block font-serif text-[calc(32px*var(--tb))] leading-[1.4] [overflow-wrap:anywhere]">{x.r}</bdi><b className="block text-[.84375rem] leading-[1.35] font-semibold">{t}</b><small className="block text-[max(11px,.78125rem)] leading-[1.35] text-muted">{sum(x.p)}</small></div>)}</div>}
    {K && <Known r={K[1]} t={K[2]} />}
    <Lab>Counting words</Lab>
    {!L ? <Wait files={LEXF} what="The dictionary" /> : <ul className="-mx-[20px] overflow-x-clip px-[20px]">{NUMS.map(([x, h, g]) => <li key={x} className="flex items-center gap-[8px] pt-px line-t"><b className="w-[48px] flex-none pr-[4px] text-right font-serif text-[1rem] font-semibold">{x.toLocaleString('en-US')}</b>{cell(h, x, true)}{cell(g, x, false)}</li>)}</ul>}
    <Credit>The Bible writes its numbers out as words. Using letters as numbers came into common use later. 15 and 16 are written 9 + 6 and 9 + 7 in Hebrew, because 10 + 5 and 10 + 6 would spell part of God’s name. Greek uses three old letters for 6, 90 and 900. Word data from STEPBible.org (CC BY 4.0).</Credit></>
}
function Known({ r, t }: { r: string; t: string }) {
  const p = at(r), { t: text, ver } = useVerse(p.b, p.c, p.v)
  return <button type="button" onClick={() => peek({ kind: 'verse', ...p })} className="flex min-h-[52px] w-full flex-col gap-[2px] px-[4px] pb-[10px] active:opacity-70"><b className="text-[1rem] leading-[1.5] font-semibold text-muted">{r}, {t}</b><span lang={LANG[ver] ?? 'en'} className="font-serif text-[1rem] leading-[1.55]">{text ?? 'Getting the verse…'}</span></button>
}

// ---------- one letter
function speak(t: string, he: boolean) { // starts inside the tap, as phones want it
  const none = () => toast('This phone cannot read aloud here')
  if (!('speechSynthesis' in window)) return none()
  try {
    const all = speechSynthesis.getVoices(), v = all.find(x => (he ? /^(he|iw)/i : /^el/i).test(x.lang))
    if (!v && all.length) return toast(`This phone has no ${he ? 'Hebrew' : 'Greek'} voice yet. You can add one in its speech settings.`)
    const u = new SpeechSynthesisUtterance(t); if (v) u.voice = v; u.lang = v ? v.lang : he ? 'he-IL' : 'el-GR'; u.rate = .7; if (speechSynthesis.speaking) hush(); speechSynthesis.speak(u)
  } catch { none() }
}
function inBible(he: boolean, i: number, name: string): [string, string, { b: number; c: number; v: number; z?: number }][] {
  if (he) { const a = i * 8 + 1; return [[`Psalms 119:${a}–${a + 7}`, `Each of these eight verses begins with ${name} in Hebrew.`, { b: 18, c: 119, v: a, z: a + 7 }], [`Proverbs 31:${10 + i}`, `This poem follows the alphabet. The verse begins with ${name}.`, { b: 19, c: 31, v: 10 + i }], ...(i === 9 ? [['Matthew 5:18', 'The “jot” Jesus speaks of is this letter, the smallest one.', { b: 39, c: 5, v: 18 }] as [string, string, { b: number; c: number; v: number }]] : [])] }
  if (i === 0 || i === 23) return [['Revelation 1:8', '“I am the Alpha and the Omega”: the first letter and the last.', { b: 65, c: 1, v: 8 }], ['Revelation 22:13', 'Said again, with “the First and the Last”.', { b: 65, c: 22, v: 13 }]]
  return i === 8 ? [['Matthew 5:18', 'The Greek word behind “jot” is iota.', { b: 39, c: 5, v: 18 }]] : []
}
function Letter({ he, i, back }: { he: boolean; i: number; back: () => void }) {
  const L = he ? HE : GR, x = L[i], end = he ? x[6] : x[7], X = useLex(), R = useFile<Roots>(ROOTS), W = useMemo(() => R && X ? begins(R, X, he, x[0]) : null, [R, X, he, x]), key = he ? 'h' : 'g'
  const step = (d: number, n: string) => <button type="button" className={IB} aria-label={n} onClick={() => swap(`library/letters/${key}${(i + d + L.length) % L.length}`)}><Ic n={d < 0 ? 'back' : 'next'} w={2.2} /></button>
  const facts: [string, string, string][] = [['Place', '', `${i + 1} of ${L.length}`], ['As a number', '', x[3]], ...(end ? [['Ends a word', end, 'its shape at the end of a word'] as [string, string, string]] : []), ...(x[5] ? [[/also s/.test(x[5]) ? 'Sounds like' : 'Compare', x[5][0], x[5].slice(1)] as [string, string, string]] : [])], B = inBible(he, i, x[1])
  return (
    <Page id={`al:${key}${i}`} title={x[1]} back={back} gap="gap-[16px]" tool={<>{step(-1, 'Letter before')}{step(1, 'Next letter')}</>}>
      <section className="flex items-center gap-[16px] rounded-[20px] bg-tint p-[16px]"><Rtl he={he} className="max-w-[46%] min-w-[96px] flex-none text-center text-[84px] leading-[1.2]">{he ? x[0] : x[6] + x[0]}</Rtl><div className="min-w-0 flex-1"><b className="text-[1.0625rem] font-semibold">Sound: {x[2]}</b><p className="mt-[3px] mb-[12px] text-[.9375rem] leading-[1.45]">{x[4]}</p><Pill go={() => speak(SAY[key][i], he)}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4 4 0 0 1 0 6M18 6.500a7.500 7.500 0 0 1 0 11" /></svg>Listen</Pill></div></section>
      <dl>{facts.map(([k, c, v]) => <div key={k} className="flex min-h-[52px] items-center gap-[14px] px-[4px] pt-[9px] pb-[8px] text-[.96875rem] leading-[1.4] line-t"><dt className="w-[112px] flex-none text-[.84375rem] leading-[normal] font-semibold text-muted">{k}</dt><dd>{c && <><Rtl he={he} className="text-[calc(22px*var(--tb))] leading-[1.2]">{c}</Rtl> </>}{v}</dd></div>)}</dl>
      <Pad c={x[0]} name={x[1]} he={he} />
      <Lab>Common words that begin with it</Lab>
      {!W ? <Wait files={[...LEXF, ROOTS]} what="The word list" /> : <ul>{W.map(w => <li key={w.k}><button type="button" onClick={() => peek({ kind: 'word', id: w.k })} className="flex min-h-[52px] w-full items-center gap-[14px] px-[4px] pt-[9px] pb-[8px] text-[.96875rem] leading-[1.4] line-t active:opacity-70"><Rtl he={he} className="w-[96px] flex-none text-center text-[calc(21px*var(--tb))] leading-[1.4]">{w.lem}</Rtl><span className="min-w-0 flex-1"><b className="font-semibold">{w.tr}</b> {w.gl}<small className="mt-px block text-[.8125rem] text-muted">{w.pos} · {count(w.n, 'time')}</small></span></button></li>)}</ul>}
      {B.length > 0 && <><Lab>In the Bible</Lab><ul>{B.map(([r, t, to]) => <li key={r}><button type="button" onClick={() => peek({ kind: 'verse', ...to })} className="flex min-h-[52px] w-full flex-col gap-[2px] px-[4px] pt-[11px] pb-[10px] line-t active:opacity-70"><b className="text-[1rem] leading-[1.5] font-semibold text-muted">{r}</b><span className="text-[1rem] leading-[1.5]">{t}</span></button></li>)}</ul></>}
      <Credit>{he ? 'Listen uses your phone’s Hebrew voice.' : 'Listen uses your phone’s Greek voice, which speaks today’s Greek, so it may differ from the sound shown here.'}</Credit>
    </Page>
  )
}
// Trace a letter with a finger, a pen or the mouse. What is drawn is kept while the page changes its size, and never saved
function Pad({ c, name, he }: { c: string; name: string; he: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null), lines = useRef<[number, number][][]>([]), on = useRef(false)
  const draw = useCallback(() => {
    const v = ref.current; if (!v) return
    const d = Math.min(3, devicePixelRatio || 1), w = v.clientWidth, h = v.clientHeight, g = v.getContext('2d')!; v.width = w * d; v.height = h * d
    g.scale(d, d); g.lineWidth = 11; g.lineCap = g.lineJoin = 'round'; g.strokeStyle = getComputedStyle(v).color
    for (const l of lines.current) { g.beginPath(); l.forEach(([x, y], i) => i ? g.lineTo(x + w / 2, y) : g.moveTo(x + w / 2, y)); if (l.length === 1) g.lineTo(l[0][0] + w / 2 + .1, l[0][1]); g.stroke() }
  }, [])
  useEffect(() => { const o = new ResizeObserver(draw); o.observe(ref.current!); return () => o.disconnect() }, [draw])
  const pt = (e: { clientX: number; clientY: number }): [number, number] => { const r = ref.current!.getBoundingClientRect(); return [e.clientX - r.left - r.width / 2, e.clientY - r.top] }
  const up = () => { on.current = false }
  return <>
    <div className="mx-[4px] mt-[8px] flex items-center justify-between"><h2 className="text-[.875rem] font-semibold text-muted">Trace it</h2><button type="button" className="min-h-[44px] px-[4px] text-[.875rem] font-semibold text-muted active:opacity-70" onClick={() => { lines.current = []; draw() }}>Clear</button></div>
    <div className="relative h-[232px] touch-none overflow-hidden rounded-[20px] border border-line bg-surface select-none">
      <bdi lang={he ? 'he' : 'el'} aria-hidden="true" className="pointer-events-none absolute inset-0 flex -translate-y-[9%] items-center justify-center font-serif text-[170px] leading-none text-ink opacity-[.14]">{c}</bdi>
      <canvas ref={ref} role="img" aria-label={`The letter ${name}, to trace with a finger`} className="absolute inset-0 h-full w-full cursor-crosshair touch-none text-primary"
        onPointerDown={e => { if (e.button) return; e.preventDefault(); e.currentTarget.setPointerCapture(e.pointerId); on.current = true; lines.current.push([pt(e)]); draw() }} onPointerUp={up} onPointerCancel={up}
        onPointerMove={e => { if (!on.current) return; const l = lines.current[lines.current.length - 1], g = ref.current!.getContext('2d')!, w = ref.current!.clientWidth / 2; g.beginPath(); g.moveTo(l[l.length - 1][0] + w, l[l.length - 1][1]); for (const x of e.nativeEvent.getCoalescedEvents?.() ?? []) { const p = pt(x); l.push(p); g.lineTo(p[0] + w, p[1]) } const p = pt(e); l.push(p); g.lineTo(p[0] + w, p[1]); g.stroke() }} />
    </div></>
}
