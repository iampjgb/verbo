import { memo, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { CHAPTERS, LANG, VERSIONS, bookName, chapterAt, headFile, letters, textFile, verName, xrefFile, type Text, type Xref } from '../lib/bible'
import { isBad, peek as held, retry, useData, want } from '../lib/data'
import { peek, push, usePeek } from '../lib/nav'
import { get, put, useStore } from '../lib/store'
import { Icon } from '../ui/Icon'
import { Sheet } from '../ui/Sheet'
import { toast } from '../ui/toast'
import { FONTS } from './Chapter'
import { Again, Head, Num, Verse } from './cmpparts'
import { useEndless } from './endless'
import { language, wordFile, type Words } from './ilx'
import { Inter } from './Inter'
import { useLook } from './look'
import { keys, tap, type PaneProps } from './pane'
import { rows, titles, useTitles, type Piece } from './rows'
import { VersionSheet } from './sheets'
import { setView, useView, type View } from './view'

const GRK = 'GRK', FULL = 'Hebrew, Aramaic and Greek'
const second = (ver: string, b: number) => ver === GRK ? wordFile(b) : textFile(ver, b)

const PAIR = 'grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-[12px]', TITLE = 'font-sans text-[14px] font-bold', SUB = 'text-muted italic'
const Two = memo(function Two({ i, a, b2, sel, par }: { i: number; a: string; b2: string; sel: number[] | null; par: boolean }) {
  const { b, c } = CHAPTERS[i], p = useStore('prefs'), A = useData<Text>(textFile(a, b))![c], file = textFile(b2, b), B = useData<Text>(file)?.[c], X = useData<Xref>(p.letters ? xrefFile(b) : null)
  const own = headFile(a) !== headFile(b2), Ha = titles(useTitles(a), b, c), Hb = titles(useTitles(b2), b, c), look = useLook(i, sel), let_ = letters(X, c, A.length), name = `${bookName(b, a)} ${c}`
  const num = (n: string | number) => p.nums ? n : undefined
  const piece = (q: Piece, k: number, left: boolean) => {
    const L = q.marks.map(look), one = look(q.n), H = left ? Ha : own ? Hb : null
    return (
      <div key={(left ? 'a' : 'b') + q.n}>
        {!!k && H?.h[q.n] && <h3 className={`mx-[4px] mt-[14px] mb-[6px] leading-[1.35] ${TITLE}`}>{H.h[q.n]}</h3>}
        {!!k && H?.s[q.n] && <p className={`mx-[4px] mt-[4px] mb-[8px] ${SUB}`}>{H.s[q.n]}</p>}
        <div {...(q.own ? { id: `v${i}-${q.n}`, 'data-at': left || undefined } : {})} data-go={`${i}-${q.n}`} className={`rounded-[6px] ${q.t ? 'px-[4px] py-[8px]' : ''} ${left ? 'text-ink' : 'text-ink2'}`} style={{ background: L.find(m => m.bg)?.bg, color: left ? one.color : undefined }}>
          {q.t && <Verse i={i} n={q.n} on={one.on} num={num(q.num)} letter={left ? let_[q.n] : undefined} quiet={one.quiet} name={name}>{q.t}</Verse>}
        </div>
      </div>
    )
  }
  return <>
    <Head i={i} b={b} c={c} ver={a} par={par} />
    {!B && isBad(file) && <p className="mb-[10px] font-sans text-[14px] text-muted">{verName(b2)} for {name} isn’t on this phone yet. <Again file={file} /></p>}
    {rows(a, A, b2, B).map(r => {
      const n = r.n, m = look(n), gap = (t: string) => t && <span className="font-sans text-[.8em] text-muted">{t}</span>
      return (
        <div key={n} className="contents">
          {own ? (Ha.h[n] || Hb.h[n]) && <div className={`${PAIR} mt-[16px] mb-[6px] items-end px-[4px]`}>{[Ha.h[n], Hb.h[n]].map((t, k) => t ? <h3 key={k} className={`leading-[1.35] wrap-anywhere ${TITLE}`}>{t}</h3> : <span key={k} />)}</div>
            : Ha.h[n] && <h3 className={`mt-[16px] mb-[6px] ${TITLE}`}>{Ha.h[n]}</h3>}
          {own ? (Ha.s[n] || Hb.s[n]) && <div className={`${PAIR} mt-[4px] mb-[8px] px-[4px] ${SUB}`}><p>{Ha.s[n]}</p><p>{Hb.s[n]}</p></div>
            : Ha.s[n] && <p className={`mt-[4px] mb-[8px] ${SUB}`}>{Ha.s[n]}</p>}
          {r.L ? (
            <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-[4px]"><div lang={LANG[a] ?? 'en'}>{r.L.map((q, k) => piece(q, q.n - n || k, true))}</div><div lang={LANG[b2] ?? 'en'}>{r.R!.map((q, k) => piece(q, q.n - n || k, false))}</div></div>
          ) : (
            <div id={`v${i}-${n}`} data-at data-go={`${i}-${n}`} className={`${PAIR} rounded-[6px] px-[4px] py-[8px]`} style={{ background: m.bg }}>
              <span lang={LANG[a] ?? 'en'} style={{ color: m.color }}><Verse i={i} n={n} on={m.on} num={num(n)} letter={r.a ? let_[n] : undefined} quiet={m.quiet} name={name}>{r.a}{gap(r.ga)}</Verse></span>
              <span lang={LANG[b2] ?? 'en'} className="text-ink2">{p.nums && <Num n={n} />}{r.b}{gap(r.gb)}</span>
            </div>)}
        </div>
      )
    })}
  </>
})

const Chapter = memo(function Chapter({ i, a, b2, sel, tapped, il, par }: { i: number; a: string; b2: string; sel: number[] | null; tapped: string | null; il: View['il']; par: boolean }) {
  const { b, c } = CHAPTERS[i], file = textFile(a, b), A = useData<Text>(file)?.[c]
  return (
    <section data-ch={i} className="pb-[60px]">
      {A ? b2 === GRK ? <Inter i={i} ver={a} sel={sel} tapped={tapped} il={il} par={par} /> : <Two i={i} a={a} b2={b2} sel={sel} par={par} />
        : <><Head i={i} b={b} c={c} ver={a} par={false} />
          {isBad(file) ? <div className="card my-[24px] p-[16px] font-sans text-[15px] leading-normal"><p>This chapter couldn’t be loaded. Check your internet, then try again.</p><button type="button" className="btn mt-[12px] bg-primary text-on-primary" onClick={() => retry(file)}>Try again</button></div>
            : <p role="status" className="min-h-[70vh] font-sans text-[14px] text-muted">Getting {bookName(b, a)} {c}…</p>}</>}
    </section>
  )
})

const META: Record<string, string> = { BSB: 'Modern English · public domain', KJV: '1611/1769 · public domain', WEB: 'Modern English · public domain · uses God’s name, Yahweh', ADB: 'Tagalog · public domain', ASD: 'Tagalog · Biblica Open 2025, CC BY-SA 4.0', CEB: 'Cebuano · Biblica Open 2024, CC BY-SA 4.0', ILO: 'Ilocano · Door43 2019, CC BY-SA 4.0', HIL: 'Hiligaynon · Biblica Open 2022, CC BY-SA 4.0' }
function SecondSheet({ now, onClose }: { now: string; onClose: () => void }) {
  const list = [...VERSIONS.map(([k, n]) => [k, k, n, META[k]]), [GRK, 'Orig', FULL, 'Word by word, whole Bible, in the original languages · STEPBible.org, CC BY 4.0']]
  return (
    <Sheet title="Compare with" onClose={onClose}>
      <div className="-mx-5">{list.map(([k, ab, n, m]) => (
        <button key={k} type="button" aria-pressed={k === now} onClick={() => { setView({ ver2: k }); toast(`Comparing with ${n}`); onClose() }} className="flex min-h-[52px] w-full items-center gap-[14px] px-[20px] py-[10px] text-[1rem] leading-[normal] active:opacity-70">
          <span className="w-[48px] flex-none font-serif font-bold text-primary">{ab}</span><span className="flex min-w-0 flex-1 flex-col"><span className="font-semibold">{n}</span><span className="text-[.8125rem] text-muted">{m}</span></span>
          {k === now && <span className="text-primary"><Icon n="check" size={20} /></span>}
        </button>))}</div>
      <h3 className="pt-[18px] pb-[4px] text-[.875rem] leading-[normal] font-semibold text-muted">Add your own copy</h3>
      <p className="mb-[12px] text-[.8125rem] leading-[1.45] text-muted">Bibles you own as an EPUB or PDF can be added and read offline.</p>
      <button type="button" className="btn border border-control bg-surface" onClick={() => { onClose(); push('library/own') }}>Open the Library</button>
    </Sheet>
  )
}

const Down = () => <svg width="16" height="16" className="flex-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
const VER = 'flex text-center items-center px-[6px] gap-[2px] text-[.875rem] font-bold text-primary active:opacity-70'
function Chip({ on, name, short, say, tap: go }: { on: boolean; name: string; short?: string; say: string; tap: () => void }) {
  return (
    <button type="button" aria-pressed={on} aria-label={`${name}: ${say}`} onClick={go} className={`inline-flex min-h-[44px] min-w-0 flex-auto items-center justify-center gap-[4px] rounded-full border px-[8px] text-[.875rem] leading-[normal] whitespace-nowrap active:opacity-70 [@container(max-width:300px)]:gap-[3px] [@container(max-width:300px)]:px-[5px] [@container(max-width:300px)]:text-[.8125rem] ${on ? ON : OFF}`}>
      <svg viewBox="0 0 24 24" className="h-[15px] w-[15px] flex-none [@container(max-width:300px)]:h-[13px] [@container(max-width:300px)]:w-[13px]" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={on ? 'M5 12.5l4.5 4.5L19 7.5' : 'M12 5v14M5 12h14'} /></svg>
      {short ? <><span className="[@container(max-width:355px)]:hidden">{name}</span><span className="hidden [@container(max-width:355px)]:inline" aria-hidden="true">{short}</span></> : name}
    </button>
  )
}
const ON = 'border-[color-mix(in_srgb,var(--word)_45%,transparent)] bg-[color-mix(in_srgb,var(--word)_14%,var(--surface))] font-semibold text-[var(--word)]', OFF = 'border-line bg-surface font-medium text-ink2'

const wide = matchMedia('(min-width:1000px) and (min-height:560px)')
export default function Compare(p: PaneProps) {
  const prefs = useStore('prefs'), { ver } = prefs, { ver2, il, par } = useView(), { sel, setSel, bars, top } = p, open = usePeek()
  const [at, setAt] = useState(() => { const q = p.jump?.p ?? get('place'); return chapterAt(q.b, q.c) }), [pick, setPick] = useState<'a' | 'b' | null>(null), [word, setWord] = useState('')

  // the version read at the left was chosen at the right too: the two change places
  const was = useRef(ver)
  useLayoutEffect(() => { if (ver === ver2 && was.current !== ver) setView({ ver2: was.current }); was.current = ver }, [ver, ver2])
  useLayoutEffect(() => { if (get('prefs').ver === ver2) setView({ ver2: ver2 === 'KJV' ? 'BSB' : 'KJV' }) }, []) // eslint-disable-line

  // a newly chosen Bible is shown once its text is here: until then the page stays as it is, and so does the place
  const { b, c } = CHAPTERS[at], here = (f: string) => !!held(f) || isBad(f), fa = textFile(ver, b), fb = second(ver2, b), shown = useRef([ver, ver2])
  useData(fa); useData(fb)
  if (here(fa) && here(fb)) shown.current = [ver, ver2]
  const [a, b2] = shown.current, words = b2 === GRK, head = words ? 157 : 101

  const { setBars, cur: tell } = p, move = useCallback((on: boolean) => setBars(on || wide.matches), [setBars])
  useEffect(() => { const f = () => setBars(true); wide.addEventListener('change', f); return () => wide.removeEventListener('change', f) }, [setBars])
  const files = (k: number) => { const f = second(b2, k); return isBad(f) ? [textFile(a, k)] : [textFile(a, k), f] } // reading goes on when only the second Bible is missing
  const E = useEndless({ jump: p.jump, files, top: head, land: 2, keep: words ? 8 : undefined, bars: move, opened: useCallback(() => { setSel(null); setBars(true) }, [setSel, setBars]), cur: useCallback((i: number) => { setAt(i); tell(i) }, [tell]) })
  useEffect(() => { top.current = E.mark; return () => { top.current = null } }, [E.mark, top])
  useEffect(() => { for (const i of [at - 1, at + 1]) if (CHAPTERS[i]) { void want(textFile(ver, CHAPTERS[i].b)); void want(second(ver2, CHAPTERS[i].b)) } }, [at, ver, ver2])

  const verse = tap(p), act = (e: React.MouseEvent | React.KeyboardEvent) => {
    const w = (e.target as HTMLElement).closest<HTMLElement>('[data-w]')
    if (!w) return (e.target as HTMLElement).closest('button') ? undefined : verse(e)
    const [i, n, k] = w.dataset.w!.split('-').map(Number), q = CHAPTERS[i], id = held<Words>(wordFile(q.b))?.[`${q.c}:${n}`]?.[k]?.[3]
    if (id) { setSel(null); setWord(w.dataset.w!); peek({ kind: 'word', id }) }
  }
  const tapped = open && word ? word : ''
  const lang = language(b, c, useData<Words>(ver2 === GRK ? wordFile(b) : null)), right = ver2 === GRK ? lang === 'Hebrew and Aramaic' ? 'Hebrew, Aramaic' : lang : ver2
  const swap = () => { if (ver2 === GRK) return toast('Greek can be compared, not read on its own'); setView({ ver2: ver }); put('prefs', { ...get('prefs'), ver: ver2 }) }
  const set = (x: Partial<View['il']>) => setView({ il: { ...il, ...x } }), slim = !bars
  return <>
    <div data-cmpver className={`absolute inset-x-0 z-5 grid grid-cols-[1fr_auto_1fr] items-center gap-[4px] bg-bg px-[10px] leading-[normal] transition-[top,height,padding] duration-240 ease-[ease] motion-reduce:transition-none before:absolute before:inset-x-0 before:-top-[1px] before:h-[1px] before:bg-bg before:content-[''] ${slim ? 'top-0 h-[calc(36px+env(safe-area-inset-top))] pt-[env(safe-area-inset-top)] shadow-[0_1px_0_color-mix(in_srgb,var(--ink)_10%,transparent)]' : 'top-[calc(57px+env(safe-area-inset-top))] h-[44px]'}`}>
      <button type="button" aria-label={`Left version, ${ver}. Change`} onClick={() => setPick('a')} className={`justify-self-start ${VER} ${slim ? 'min-h-[36px]' : 'min-h-[40px]'}`}>{ver}<Down /></button>
      <span className="flex min-w-0 items-center justify-center">{slim
        ? <button type="button" aria-label={`${bookName(b, ver)} ${c}. Show the reading tools`} onClick={() => setBars(true)} className="min-h-[36px] max-w-[46vw] truncate px-[6px] text-[.875rem] leading-[36px] font-semibold active:opacity-70">{bookName(b, ver)} {c}</button>
        : <button type="button" aria-label="Swap the two versions" onClick={swap} className="icb active:opacity-70"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 7h11l-3-3M17 17H6l3 3" /></svg></button>}</span>
      <button type="button" aria-label={`Right version, ${right}. Change`} onClick={() => setPick('b')} className={`justify-self-end ${VER} ${slim ? 'min-h-[36px]' : 'min-h-[40px]'}`}>{right}<Down /></button>
    </div>
    {words && (
      <div role="group" aria-label={`Lines to show under each ${lang} word`} inert={slim} className={`@container absolute inset-x-0 top-[calc(101px+env(safe-area-inset-top))] z-5 flex items-center gap-[6px] bg-bg px-[10px] py-[6px] transition-opacity duration-160 ease-[ease] motion-reduce:transition-none ${slim ? 'pointer-events-none opacity-0' : ''}`}>
        <Chip on={il.tr} name="Transliteration" short="Translit." say="each word in English letters" tap={() => set({ tr: !il.tr })} />
        <Chip on={il.me} name="Meaning" say="English for each word" tap={() => set({ me: !il.me })} />
        <Chip on={il.gr} name="Grammar" say="short grammar tag for each word" tap={() => set({ gr: !il.gr })} />
        <button type="button" aria-pressed={il.side} aria-label="Side by side: English and the original in two columns" onClick={() => set({ side: !il.side })} className={`inline-flex min-h-[44px] w-[44px] flex-none items-center justify-center rounded-full border active:opacity-70 ${il.side ? ON : OFF}`}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3.5" y="4.5" width="17" height="15" rx="2" /><path d="M12 4.5v15" /></svg></button>
      </div>)}
    <div ref={E.sc} data-reader tabIndex={-1} onClick={act} onKeyDown={keys(act)} className="absolute inset-x-0 top-[env(safe-area-inset-top)] bottom-0 touch-pan-y overflow-x-hidden overflow-y-auto [overflow-anchor:none]">
      <div ref={E.body} className="mx-auto px-[14px] pb-[140px] leading-[1.6] [@media_(min-width:640px)_and_(min-height:760px)]:max-w-[760px] [@media_(min-width:1000px)_and_(min-height:560px)]:max-w-[760px] [@media_(min-width:560px)_and_(max-height:559.98px)]:max-w-[680px]" style={{ paddingTop: head + 14, fontSize: Math.max(14, prefs.fs - 2), fontFamily: 'var(--rf)', ['--rf' as string]: FONTS[prefs.font] ?? FONTS.Literata }}>
        {E.list.map(i => <Chapter key={i} i={i} a={a} b2={b2} sel={sel && sel[0] === i ? sel : null} tapped={tapped.startsWith(i + '-') ? tapped.slice(String(i).length + 1) : null} il={il} par={par} />)}
      </div>
    </div>
    {pick === 'a' && <VersionSheet onClose={() => setPick(null)} />}
    {pick === 'b' && <SecondSheet now={ver2} onClose={() => setPick(null)} />}
  </>
}
