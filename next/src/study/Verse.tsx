import { useRef, type ReactNode } from 'react'
import { BOOKS, LANG, VERSIONS, bookName, gap, label, quote, refKey, textFile, type Text } from '../lib/bible'
import { isBad, retry, useData } from '../lib/data'
import { push, peekClose, type At, type Stop } from '../lib/nav'
import { get, put, saveFailed, useStore } from '../lib/store'
import { newTab } from '../tabs/tabs'
import { Icon } from '../ui/Icon'
import { copy, toast } from '../ui/toast'
import { useCites } from './cites'
import { licence, useFile, versePic } from './data'
import { Foot, Lbl, Main } from './kit'
import { Body, Fail, Head, Img, Msg, useGo, useKept, useNote } from './parts'

const OWN = ['CEB', 'ILO', 'HIL'] // these three show only when they are the reading version, as in the live app
const step = 'relative flex h-[36px] w-[36px] flex-none items-center justify-center rounded-full border border-line bg-surface shadow-1 after:absolute after:-inset-[4px] after:content-[""] disabled:opacity-35 active:opacity-70'
// A verse or a passage. From a list (cross-references, events, search results) the arrows and a swipe walk through that list; a search result stands between its neighbors, with the searched words marked
export default function Verse({ at }: { at: Extract<At, { kind: 'verse' }> }) {
  const prefs = useStore('prefs'), hl = useStore('hl'), W = at.walk, [i, setI] = useKept('i', W?.i ?? 0), p: Stop = W?.l[i] ?? at, res = W?.kind === 'result', [ver, setVer] = useKept('ver', W?.ver ?? prefs.ver), go = useGo(), note = useNote(), chap = !W && !!at.chap
  const { b, c, v } = p, f = textFile(ver, b), A = useData<Text>(f)?.[c], cross = p.c2 != null && p.c2 !== c, z = chap ? 3 : cross ? A?.length ?? v : Math.min(Math.max(v, p.z ?? v), A?.length ?? p.z ?? v), end = chap ? '' : cross ? `–${p.c2}:${p.z}` : z > v ? `–${z}` : '', book = bookName(b, ver), ref = chap ? `${book} ${c}` : `${book} ${c}:${v}${end}`, key = refKey(b, c, v)
  const from = res ? Math.max(1, v - 1) : v, last = res ? Math.min(A?.length ?? v, z + 1) : W ? Math.min(z, from + 11) : z, has = !!A && v <= A.length, vn = (VERSIONS.find(x => x[0] === ver)?.[1] ?? ver).replace(/\s*\(\d+\)$/, '')
  const EN = useData<Text>(LANG[ver] && !chap ? textFile('BSB', b) : null)?.[c], en = EN?.slice(v - 1, res ? v : z).filter(Boolean).join(' '), cites = useCites(b, c, v).slice(0, 4)
  useFile('scene/scenes5.json'); const pic = prefs.pics && !chap && !W && !cross ? versePic(b, c, v) : null
  const n = W?.l.length ?? 0, to = (d: number) => { if (i + d >= 0 && i + d < n) setI(i + d) }, say = { 'cross-ref': 'cross-reference', event: 'event', result: 'result' }[W?.kind ?? 'result']
  const sub = res ? `Result ${i + 1} of ${(W!.n ?? n) > n ? `the first ${n} · ${W!.n!.toLocaleString('en-US')} in all` : n} · ${vn}` : `${p.name ?? 'Verse'} · ${ver}`
  // a finger from side to side walks through the list; up and down is for the text
  const down = useRef<[number, number] | null>(null)
  const swipe = { onTouchStart: (e: React.TouchEvent) => { const t = e.touches[0]; down.current = e.touches.length === 1 && !(e.target as Element).closest('[data-rail]') ? [t.clientX, t.clientY] : null }, onTouchEnd: (e: React.TouchEvent) => { const s = down.current, t = e.changedTouches[0]; down.current = null; if (!s || n < 2) return; const x = t.clientX - s[0], y = t.clientY - s[1]; if (Math.abs(x) > 60 && Math.abs(x) > 2 * Math.abs(y)) to(x < 0 ? 1 : -1) } }
  const open = () => { const was = get('prefs').ver; if (res && ver !== was) { put('prefs', { ...get('prefs'), ver }); toast(`Now reading ${vn}`, { label: `Back to ${was}`, go: () => put('prefs', { ...get('prefs'), ver: was }) }) } go(b, c, v, !chap) }
  const paint = () => { const h = { ...get('hl') }, had = !!h[key]; if (had) delete h[key]; else h[key] = 'gold'; put('hl', h); toast(saveFailed() ? 'Not saved: this device has no room left.' : had ? 'Highlight removed' : `Highlighted ${ref}`) }
  return (
    <div className="flex min-h-0 flex-1 flex-col" {...swipe}>
      <Head title={ref} sub={<span className="block truncate">{sub}</span>} />
      <Body k={`${ver}${i}`} flush pinned>
      <div className={`mt-[4px] mb-[10px] flex flex-none items-center gap-[5px] -mx-[20px] ${n > 1 ? 'pr-[20px]' : ''}`}>
        <div data-rail role="group" aria-label="Bible version" className="flex min-w-0 flex-1 gap-[5px] overflow-x-auto overflow-y-hidden pl-[20px] [scrollbar-width:none] [&>*]:min-w-[44px] [&>*]:text-center">{VERSIONS.filter(x => !OWN.includes(x[0]) || x[0] === ver || x[0] === prefs.ver).map(([k, name]) => <button key={k} type="button" aria-pressed={k === ver} aria-label={`${k}, ${name}`} onClick={() => setVer(k)} className={`min-h-[44px] flex-none rounded-full border px-[9px] text-[.8125rem] ${k === ver ? 'border-primary bg-primary font-semibold text-on-primary' : 'border-control bg-surface font-medium'}`}>{k}</button>)}</div>
        {n > 1 && <div role="group" aria-label="Step through" className="flex flex-none items-center gap-[1px]"><button type="button" className={step} aria-label={`Previous ${say}`} disabled={i <= 0} onClick={() => to(-1)}><Icon n="back" size={18} /></button><span aria-live="polite" className="min-w-0 text-[max(11px,.78125rem)] font-semibold whitespace-nowrap text-muted">{i + 1} of {n}</span><button type="button" className={step} aria-label={`Next ${say}`} disabled={i >= n - 1} onClick={() => to(1)}><Icon n="next" size={18} /></button></div>}
      </div>
        {has ? <div lang={LANG[ver] ?? 'en'} className="font-serif text-[1.125rem] leading-[1.55]">{A.slice(from - 1, last).map((t, k) => { const m = from + k, on = m >= v && m <= z; return <p key={m} data-on={(res && on) || undefined} className={`mb-[8px] ${!res ? '' : on ? '-mx-[10px] rounded-[12px] hitv px-[10px] py-[6px]' : 'text-muted'}`}>{last > from && <span className="mr-[4px] align-[.45em] font-sans text-[.6em] leading-none font-semibold text-muted">{t ? label(ver, A, m - 1) : m}</span>}{t ? res && on ? <Marked t={t} words={W!.terms ?? []} whole={!!W!.whole} /> : t : <span className="text-[.9em] italic">{gap(ver, A, m - 1)}</span>}</p> })}</div>
          : isBad(f) ? <Fail what={book} go={() => retry(f)} /> : A ? <Msg>{book} {c} has {A.length} verses in this Bible.</Msg> : <Msg>Loading…</Msg>}
        {has && chap && <p className="mb-[8px] text-[.8125rem] text-muted">The first {last} verses of the chapter.</p>}
        {has && !res && (last < z || cross) && <p className="mb-[8px] text-[.8125rem] text-muted">Shows {book} {c}:{from}{last > from ? `–${last}` : ''}. Open the chapter for the rest.</p>}
        {pic && <figure className="mt-[8px] mb-[12px]"><Img src={pic.src} alt={pic.alt || `${ref}, as pictured by ${pic.by}`} className="h-[200px] w-full rounded-[16px] bg-chip object-cover" style={{ objectPosition: `center ${pic.y ?? 25}%` }} /><figcaption className="mt-[4px] text-[max(11px,.6875rem)] leading-relaxed text-muted">{pic.by} · <a className="underline" href={licence(pic.lic)} target="_blank" rel="noopener noreferrer">{pic.lic}</a> · <a className="underline" href={pic.page} target="_blank" rel="noopener noreferrer">{pic.page.includes('commons.wikimedia') ? 'Wikimedia Commons' : 'Source'}</a> · resized{pic.ai ? ' · made with AI' : ''}</figcaption></figure>}
        {en && <p className="mt-[4px] mb-[12px] rounded-[12px] bg-chip p-[12px] font-serif text-[1rem] leading-[1.5] text-ink2"><b className="block font-sans text-[max(11px,.71875rem)] leading-[1.6] font-bold text-muted">BSB · {BOOKS[b][0]} {c}:{v}{res ? '' : end}</b>{en}</p>}
        {!!cites.length && <><Lbl>Also cited in your library</Lbl>{cites.map((x, k) => <button key={k} type="button" onClick={() => { peekClose(true); push(x.to) }} className="flex min-h-[44px] w-full flex-col items-start justify-center gap-[2px] py-[10px]"><span className="text-[.9375rem] font-semibold">{x.src}</span><span className="text-[.8125rem] text-muted">{x.sec}</span></button>)}</>}
      </Body>
      {res ? <footer className="flex-none px-5 pb-[calc(14px+env(safe-area-inset-bottom))]">
        {n > 1 && <p className="mt-[2px] mb-[6px] text-center text-[max(11px,.78125rem)] text-muted">Swipe left or right for the next result</p>}
        <div className="flex justify-between gap-[4px] pt-[6px]">
          <Act main go={open} t="Open chapter" d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6" /><Act go={() => { if (newTab(true)) open() }} t="New tab" d="M3 7h18v13H3zM3 7l3-4h6l2 4" /><Act go={() => copy(`${quote(A?.[v - 1] ?? '')}\n${ref} (${ver})`, 'Verse copied')} t="Copy" d="M9 9h11v11H9zM5 15H4V4h11v1" /><Act go={paint} t={hl[key] ? 'Unhighlight' : 'Highlight'} d="M12 20h9M16.500 3.500a2.100 2.100 0 0 1 3 3L7 19l-4 1 1-4z" /><Act go={() => note(b, c, v)} t="Add note" d="M4 4h16v12l-4 4H4zM16 20v-4h4" />
        </div></footer>
        : <Foot><Main go={open}>{W ? `Open ${book} ${c}` : 'Open in Bible'}</Main></Foot>}
    </div>
  )
}
const Act = ({ t, d, go, main }: { t: string; d: string; go: () => void; main?: boolean }) => <button type="button" onClick={go} className="flex min-w-0 flex-1 flex-col items-center gap-[6px] py-[4px] text-[max(11px,.75rem)] font-medium text-ink2 active:opacity-70"><span className={`flex h-[46px] w-[46px] items-center justify-center rounded-full ${main ? 'bg-primary text-on-primary' : 'bg-chip text-ink'}`}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg></span><span>{t}</span></button>

// the searched words in a verse (xSegs): the whole phrase when it stands there, else each word; a short word only as a whole one
export function marks(t: string, words: string[], whole: boolean): [string, boolean][] {
  let ws = words.map(w => whole ? w.replace(/[^a-z\u00C0-\u024F]/gi, '') : w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).filter(Boolean); if (!ws.length) return [[t, false]]
  if (ws.length > 1) { const ph = ws.join('\\W+'); if (new RegExp('\\b' + ph, 'i').test(t)) ws = [ph] }
  const rx = new RegExp(whole ? `\\b(${ws.join('|')})(?:’s|'s)?\\b` : `\\b(?:${ws.map(w => w.replace(/\\/g, '').length <= 3 ? w + '(?![a-z\u00C0-\u024F])' : w + '[a-z\u00C0-\u024F]*').join('|')})`, 'gi'), out: [string, boolean][] = []; let at = 0, m: RegExpExecArray | null
  while ((m = rx.exec(t))) { if (!m[0]) { rx.lastIndex++; continue } if (m.index > at) out.push([t.slice(at, m.index), false]); out.push([m[0], true]); at = m.index + m[0].length }
  if (at < t.length) out.push([t.slice(at), false])
  return out
}
function Marked({ t, words, whole }: { t: string; words: string[]; whole: boolean }): ReactNode { return marks(t, words, whole).map(([x, on], i) => on ? <mark key={i} className="hit">{x}</mark> : <span key={i}>{x}</span>) }
