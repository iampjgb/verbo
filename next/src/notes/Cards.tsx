import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { BOOKS, bookName, textFile, verses, VERSIONS } from '../lib/bible'
import { useFile } from '../lib/files'
import { peek, type At } from '../lib/nav'
import { get as pref } from '../lib/store'
import { eraOf, spanOf, useMap } from '../maps/atlas'
import { make } from '../maps/engine'
import { parse, shorten } from '../study/text'
import { retryEnts, useEnts, zRef, type Ent, type Ents } from '../study/data'
import { topicFile, type Index, type Sub } from '../study/topics'
import { entryOf, letters, num, useCount, type Lex } from '../study/words'
import { Sheet } from '../ui/Sheet'
import { mapOf, thumb, useAtlas } from '../maps/atlas'
import { V3 } from '../lib/data'
import { isDev, useNotes } from './db'
import { around, secName, useTome } from './shelf'
import type { Card, Run } from './auto'
import { topics } from './auto'
import lists from './lists.json'
import { target } from './refs'

// What a linked word in a note opens: a small menu beside it, a card under its line, and "Which John?" for a name that several people have.
// The live app's ncMenu, ncCardHtml and nedPickOpen
const G = {
  down: 'm6 9 6 6 6-6', book: 'M4 5.5A2 2 0 0 1 6 4h5v16H6a2 2 0 0 0-2 1.5zM20 5.5A2 2 0 0 0 18 4h-5v16h5a2 2 0 0 1 2 1.5z', user: 'M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0zM4 21c1.5-4 4.5-6 8-6s6.5 2 8 6',
  map: 'M9 4 3 6.5v13.5L9 17.5l6 2.5 6-2.5V4l-6 2.5zM9 4v13.5M15 6.5V20', pin: 'M12 21s-6-5.5-6-11a6 6 0 0 1 12 0c0 5.5-6 11-6 11zM14.200 10a2.200 2.200 0 1 1-4.400 0 2.200 2.200 0 0 1 4.400 0z', word: 'M5 6h14M5 11h9M5 16h12M5 20h6',
  mark: 'M7 4h10v16l-5-4-5 4z', study: 'M4 5h5.500a2 2 0 0 1 2 2v10.500M11.500 17.500V7a2 2 0 0 1 2-2H19v7M4 5v12.500h7.500M20 16.500a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM19.200 18.700l2.300 2.300', close: 'M18 6 6 18M6 6l12 12',
  file: 'M6 3h8l5 5v13H6zM14 3v5h5',
  link: 'M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1',
}
const Pic = ({ n, size = 18, className = '' }: { n: keyof typeof G; size?: number; className?: string }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`flex-none ${className}`}><path d={G[n]} /></svg>
const kindName = (f: Ent) => f.kind === 'place' ? 'Place' : f.kind === 'event' ? 'Event' : 'Person'
const verOf = (r: Run) => { const v = r.mark.attrs.a['data-ver'] || pref('prefs').ver; return VERSIONS.some(x => x[0] === v) ? v as string : 'BSB' }
const topicOf = (r: Run) => { const a = r.mark.attrs.a; return a['data-ti'] !== undefined ? +a['data-ti'] : topics[a['data-t']] ?? null }

// where a link leads: the same drawers as everywhere else
export function drawerOf(r: Run): At | null {
  const a = r.mark.attrs.a, id = a['data-id'] ?? ''
  if (r.kind === 'ref') { const h = target(a['data-r'] ?? '') ?? target(r.text); return h ? h.v ? { kind: 'verse', b: h.b, c: h.c, v: h.v, ...(h.z ? { z: h.z } : {}) } : { kind: 'study', b: h.b, c: h.c } : parse(r.text) }
  if (r.kind === 'ent') { const k = /^fp/.test(id) ? 'person' : /^fl/.test(id) ? 'place' : /^fe/.test(id) ? 'event' : null; return k && { kind: k, id } }
  if (r.kind === 'word') return a['data-k'] ? { kind: 'word', id: a['data-k'] } : null
  if (r.kind === 'topic') { const t = topicOf(r); return t === null ? null : { kind: 'topic', id: String(t) } }
  return null
}

// ---------- the small menu at a tapped or held word
export type MenuRow = { t: string; s?: string; ic: keyof typeof G; up?: boolean; pri?: boolean; go: () => void }
export type Acts = { toggle: () => void; drawer: () => void; pick: () => void; plain: () => void; plainAll: () => void; again: () => void }
export function rowsFor(r: Run, held: boolean, E: Ents | null, on: Acts): MenuRow[] {
  const a = r.mark.attrs.a, nm = r.kind === 'ref' ? r.text : r.name, open = a['data-open'] !== undefined, f = r.kind === 'ent' ? E?.get(a['data-id']) : undefined, k = f ? kindName(f) : /^fl/.test(a['data-id'] ?? '') ? 'Place' : /^fe/.test(a['data-id'] ?? '') ? 'Event' : 'Person'
  const many = r.kind === 'amb' || (r.kind === 'ent' && (E?.by[nm]?.length ?? 0) > 1), who: MenuRow = { t: 'Choose who it is', s: r.kind === 'ent' ? `Now ${f?.name ?? nm}` : `There is more than one ${nm}`, ic: 'user', go: on.pick }
  if (r.kind === 'nolk') return [{ t: 'Link this again', s: `“${nm}” links like before`, ic: 'link', pri: true, go: on.again }]
  if (held) return [{ t: 'Don’t link this', s: `This “${nm}” stays plain text`, ic: 'close', pri: true, go: on.plain }, ...(r.kind !== 'ref' ? [{ t: `Don’t link “${nm}” in this note`, ic: 'close' as const, go: on.plainAll }] : []), ...(many ? [who] : [])]
  if (r.kind === 'amb') return [{ ...who, pri: true }, { t: 'Don’t link this', ic: 'close', go: on.plain }]
  const show = r.kind === 'ref' ? 'Show verse here' : r.kind === 'word' ? 'Show definition here' : r.kind === 'topic' ? 'Show verses here' : k === 'Place' ? 'Show map here' : k === 'Event' ? 'Show verses here' : 'Show summary here'
  const sub = r.kind === 'ref' ? `${a['data-r'] || nm} · ${verOf(r)}` : r.kind === 'word' ? 'Meaning and uses' : r.kind === 'topic' ? 'Nave’s topic' : k
  return [{ t: open ? 'Hide the card' : show, s: open ? '' : sub, ic: 'down', up: open, pri: true, go: on.toggle }, { t: 'Open in drawer', ic: 'study', go: on.drawer }, ...(many ? [who] : []), { t: 'Don’t link this', ic: 'close', go: on.plain }]
}
// it stands under the word, or above it when there is no room, and goes with it when the note scrolls
export function LinkMenu({ name, rows, near, writing, close }: { name: string; rows: MenuRow[]; near: () => DOMRect | null; writing: boolean; close: () => void }) {
  const ref = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const m = ref.current!, V = window.visualViewport
    const put = () => { const r = near(); if (!r) return close(); const H = V ? V.height + V.offsetTop : innerHeight, h = m.offsetHeight, w = m.offsetWidth; let y = r.bottom + 8; if (y + h > H - 8 && r.top - h - 8 > 8) y = r.top - h - 8; m.style.top = `${Math.max(8, y)}px`; m.style.left = `${Math.max(12, Math.min(r.left + r.width / 2 - w / 2, innerWidth - w - 12))}px` }
    const out = (e: Event) => { if (!m.contains(e.target as Node)) close() }, key = (e: KeyboardEvent) => { if (e.key === 'Escape') { e.stopPropagation(); close() } }, drag = () => close()
    put(); const t = setTimeout(() => { put(); addEventListener('pointerdown', out, true) }, 0), f = writing ? 0 : window.setTimeout(() => m.querySelector('button')?.focus({ preventScroll: true }), 30)
    addEventListener('keydown', key, true); addEventListener('scroll', put, { capture: true, passive: true }); addEventListener('touchmove', drag, { passive: true }); addEventListener('wheel', drag, { passive: true }); V?.addEventListener('resize', put); addEventListener('resize', put)
    return () => { clearTimeout(t); clearTimeout(f); removeEventListener('pointerdown', out, true); removeEventListener('keydown', key, true); removeEventListener('scroll', put, true); removeEventListener('touchmove', drag); removeEventListener('wheel', drag); V?.removeEventListener('resize', put); removeEventListener('resize', put) }
  }, []) // eslint-disable-line
  return createPortal(
    <div ref={ref} role="menu" aria-label={name} onMouseDown={e => e.preventDefault()} className="fixed z-60 w-[min(290px,calc(100vw-24px))] rounded-[16px] bg-surface py-[6px] leading-[normal] text-ink shadow-[0_12px_32px_rgba(30,15,10,.24),0_0_0_1px_var(--line)]">
      {rows.map(r => <button key={r.t} type="button" role="menuitem" onClick={() => { close(); r.go() }} className={`flex min-h-[48px] w-full items-center gap-[14px] px-[16px] py-[8px] text-left text-[.96875rem] leading-[1.3] focus-visible:rounded-[12px] focus-visible:-outline-offset-3 ${r.pri ? 'font-semibold' : ''}`}>
        <Pic n={r.ic} size={20} className={`${r.pri ? 'text-primary' : 'text-ink2'} ${r.up ? 'rotate-180' : ''}`} /><span><span className="block">{r.t}</span>{r.s && <span className="mt-[2px] block text-[.8125rem] font-normal text-muted">{r.s}</span>}</span>
      </button>)}
    </div>, document.body)
}

// ---------- the cards
type On = { hide: () => void; ver: (v: string) => void; blur: () => void; chip: () => void }
const Chips = ({ l, on }: { l: { t: string; to: At }[]; on: On }) => l.length ? <div className="mt-[8px] flex flex-wrap gap-[6px]">{l.map((x, i) => <button key={i} type="button" onClick={() => { on.blur(); peek(x.to) }} className="relative min-h-[32px] rounded-[16px] border border-line bg-surface px-[12px] text-[.84375rem] text-ref after:absolute after:inset-x-0 after:-inset-y-[6px] after:content-['']">{x.t}</button>)}</div> : null
function Shell({ r, k, ic, title, kind, extra, foot, on, children }: { r: Run; k: string; ic: keyof typeof G; title: ReactNode; kind?: string; extra?: ReactNode; foot?: ReactNode; on: On; children?: ReactNode }) {
  const to = drawerOf(r)
  return <div className="ncc" style={{ ['--k' as string]: k }}>
    <div className="flex min-h-[34px] items-center gap-[8px]"><Pic n={ic} className="text-[var(--k)]" />{title}{kind && <span className="text-[.84375rem] text-muted">· {kind}</span>}<span className="flex-1" />{extra}<button type="button" aria-label="Hide this card" onClick={on.hide} className="relative grid h-[36px] w-[36px] flex-none place-items-center rounded-[18px] bg-[color-mix(in_srgb,var(--k)_12%,var(--surface))] text-ink2 after:absolute after:-inset-[4px] after:content-['']"><Pic n="down" size={16} className="rotate-180" /></button></div>
    {children}
    {foot !== undefined && <div className="mt-[6px] flex items-center gap-[8px] text-[.8125rem] text-muted"><span className="min-w-0 flex-1">{foot}</span>{(to || r.chip) && <button type="button" onClick={() => { on.blur(); if (to) peek(to); else on.chip() }} className="relative min-h-[36px] px-[2px] text-[.875rem] font-semibold whitespace-nowrap text-primary after:absolute after:inset-x-0 after:-inset-y-[4px] after:content-['']">Open in drawer</button>}</div>}
  </div>
}
const T = ({ children }: { children: ReactNode }) => <b className="text-[.96875rem] font-semibold">{children}</b>
const Wait = ({ children }: { children: ReactNode }) => <p role="status" className="mt-[6px] mb-[2px] text-[.875rem] text-muted">{children}</p>
const Said = ({ children }: { children: ReactNode }) => <p className="mt-[4px] text-[.90625rem] text-ink2">{children}</p>
// names in the words of a verse can be tapped too
function Names({ t, E, on }: { t: string; E: Ents | null; on: On }) {
  if (!E) return t
  const out: ReactNode[] = []; let at = 0; E.rx.lastIndex = 0
  for (let m; (m = E.rx.exec(t));) {
    const n = m[2], i = m.index + m[1].length, l = [...(E.by[n] ?? [])].sort((a, b) => b.count - a.count); if (!l.length || i < at || BOOKS.some(b => b[0] === n)) continue
    const f = l.length === 1 || (l[0].count >= 50 && l[0].count >= 10 * l[1].count) ? l[0] : null; if (!f) continue
    out.push(t.slice(at, i), <button key={i} type="button" onClick={() => { on.blur(); peek({ kind: f.kind, id: f.id }) }} className="inline cursor-pointer text-ent underline decoration-dashed decoration-[1.5px] underline-offset-[3px]">{n}</button>); at = i + n.length
  }
  return <>{out}{t.slice(at)}</>
}
function VerseCard({ r, on }: { r: Run; on: On }) {
  const q = r.mark.attrs.a['data-r'] || r.text, h = target(q), ver = verOf(r), { E } = useEnts(); useFile(h ? textFile(ver, h.b) : null)
  if (!h) return <Shell r={r} k="var(--ref)" ic="book" title={<T>{q}</T>} on={on}><Wait>This reference could not be read.</Wait></Shell>
  const A = verses(ver, h.b, h.c), title = `${bookName(h.b, ver)} ${h.c}${h.v ? `:${h.v}${h.z && h.z !== h.v ? `–${h.z}` : ''}` : ''}`, from = h.v ?? 1, to = A ? Math.min(h.v ? h.z && h.z > h.v ? h.z : h.v : 3, A.length) : 0, end = Math.min(to, from + 7), L = VERSIONS.map(x => x[0])
  return <Shell r={r} k="var(--ref)" ic="book" title={<T>{title}</T>} on={on} foot={A && (to > end ? `Verses ${from}–${end} here, the rest in the drawer` : !h.v ? 'The first verses of the chapter' : end > from ? 'Verses' : 'Verse')}
    extra={<button type="button" aria-label={`${ver}, change the version`} onClick={() => on.ver(L[(L.indexOf(ver) + 1) % L.length])} className="relative min-h-[32px] rounded-[16px] border border-line bg-surface px-[12px] text-[.8125rem] font-semibold text-ink2 after:absolute after:inset-x-0 after:-inset-y-[6px] after:content-['']">{ver}</button>}>
    {A ? <p className="mt-[4px] font-serif text-[1.03125rem] leading-[1.6]">{Array.from({ length: Math.max(0, end - from + 1) }, (_, i) => <span key={i}>{end > from && <sup className="mr-[3px] ml-[2px] font-sans text-[max(11px,.6875rem)] font-semibold text-muted">{from + i}</sup>}<Names t={A[from + i - 1] ?? ''} E={E} on={on} />{' '}</span>)}</p> : <Wait>Getting the verse…</Wait>}
  </Shell>
}
function PlaceMap({ f }: { f: Ent }) {
  const { R } = useMap(false), box = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => { if (R && box.current && f.at) box.current.innerHTML = make({ W: 330, H: 150, lat: f.at[0], lon: f.at[1], span: spanOf(f, .26), main: f.n, uid: 'ncm' + f.n, era: eraOf(R.P, f.n) }, R.D, R.P) }, [R, f])
  return R ? <div ref={box} aria-hidden="true" className="pic mt-[6px] h-[150px] overflow-hidden rounded-[10px] [&_svg]:pointer-events-none [&_svg]:block [&_svg]:h-full [&_svg]:w-full" /> : <Wait>Getting the map…</Wait>
}
function NameCard({ r, on }: { r: Run; on: On }) {
  const { E, bad } = useEnts(), f = E?.get(r.mark.attrs.a['data-id'] ?? ''), now = useFile<{ m: Record<string, [string, string?]> }>(f?.kind === 'place' && f.at ? 'map/now.json' : null)
  if (!f) return <Shell r={r} k="var(--ent)" ic="user" title={<T>{r.name}</T>} on={on}><Wait>{bad ? <>This could not be loaded. <button type="button" className="font-semibold text-primary" onClick={retryEnts}>Try again</button></> : E ? 'This one is not in the list any more.' : 'Getting it…'}</Wait></Shell>
  const n = f.count ? `${f.count} ${f.count === 1 ? 'verse' : 'verses'}` : '', vs = f.verses.slice(0, 3).map(v => { const [b, c, x] = v.split('.').map(Number); return { t: `${bookName(b, verOf(r))} ${c}:${x}`, to: { kind: 'verse', b, c, v: x } as At } })
  if (f.kind === 'place' && f.at) { const td = now?.m[String(f.n)]; return <Shell r={r} k="var(--ent)" ic="map" title={<T>{f.name}</T>} kind="Place" on={on} foot={td ? `Today: ${td[0]}${td[1] ? `, near ${td[1]}` : ''}` : n}><PlaceMap f={f} /></Shell> }
  if (f.kind === 'event') return <Shell r={r} k="var(--ent)" ic="pin" title={<T>{f.name}</T>} kind="Event" on={on} foot={n}><Chips l={vs} on={on} /></Shell>
  let s = f.desc.replace(/\s+/g, ' ').replace(/\b([A-Z])([A-Z]{2,})\b/g, (_, a: string, b: string) => a + b.toLowerCase()).trim(); if (s.length > 230) { const c = s.slice(0, 230), p = Math.max(c.lastIndexOf('. '), c.lastIndexOf('; ')); s = p > 120 ? c.slice(0, p + 1) : shorten(s, 230) }
  return <Shell r={r} k="var(--ent)" ic={f.kind === 'place' ? 'map' : 'user'} title={<T>{f.name}</T>} kind={kindName(f)} on={on} foot={[s ? 'Easton’s' : '', n].filter(Boolean).join(' · ')}>{s ? <Said>{s}</Said> : <Chips l={vs} on={on} />}</Shell>
}
const POS: Record<string, string> = { N: 'noun', V: 'verb', A: 'adjective', ADV: 'adverb', INJ: 'word' }
function WordCard({ r, on }: { r: Run; on: On }) {
  const k = r.mark.attrs.a['data-k'] ?? '', L = k[0] === 'H' ? 'H' : 'G', X = useFile<Lex>(`lex/${L}.json`), e = X && entryOf(X, k)?.e
  if (!e) return <Shell r={r} k="var(--word)" ic="word" title={<T>{r.name}</T>} on={on}><Wait>{X ? 'No dictionary entry for this word.' : 'Getting the word…'}</Wait></Shell>
  const code = String(e[2] || ''), lang = /^A:/.test(code) ? 'Aramaic' : L === 'H' ? 'Hebrew' : 'Greek', pos = POS[(code.split(':')[1] || '').split('-')[0]] ?? '', gl = String(e[3] || '').trim(), up = (t: string) => t[0].toUpperCase() + t.slice(1), n = useCount(k, e)
  return <Shell r={r} k="var(--word)" ic="word" title={<><span lang={L === 'H' ? 'he' : 'el'} className="font-serif text-[1.1875rem] text-word">{e[0]}</span><T>{letters(e[1])}</T></>} kind={lang + (pos ? ' ' + pos : '')} on={on} foot={`${n ? `${n.toLocaleString('en-US')} uses · ` : ''}${num(k)}`}>{gl && <Said>{plainly(up(gl), String(e[4] || ''), gl)}</Said>}</Shell>
}
// the first sentence of the entry after its short meaning
function plainly(up: string, body: string, gl: string): string {
  // the entry without its notes in square brackets and its marks; its numbered parts follow one another, and what only says the short meaning again goes
  let b = body.replace(/\[[^\]]*\]/g, '').replace(/\(AS\)|\u2020/g, '').replace(/\s{2,}/g, ' ').trim().replace(/\s*§\s*$/, '').replace(/\s§\s/g, ' · ').replace(/^[:\s]+/, '').replace(/\s(\d+(?:[a-z]\d*)*[a-z]?)\)\s/g, ' · ').replace(/^1\)\s*/, '').replace(/^\s*·\s*/, '').trim()
  if (b.toLowerCase().startsWith(gl.toLowerCase())) b = b.slice(gl.length).replace(/^[\s:.,;·]+/, '')
  b = b.split(' · ').map(x => x.trim()).find(x => x && x.toLowerCase() !== gl.toLowerCase()) ?? ''
  b = b.replace(/^[^A-Za-z]*(?:[\u0370-\u03FF\u1F00-\u1FFF\u0590-\u05FF][^A-Za-z]*)+/, '').replace(/\([^)]*\)/g, '').replace(/\s{2,}/g, ' ').trim()
  const s = /^(.{12,}?[a-z]{2})[.;](\s|$)/.exec(b)?.[1] ?? b, d = (!s ? up : s.toLowerCase().startsWith(gl.toLowerCase()) ? s[0].toUpperCase() + s.slice(1) : up + (s.toLowerCase() !== gl.toLowerCase() ? ': ' + s : '')).replace(/[,;:\s]+$/, '')
  return d.length > 170 ? shorten(d, 168) : d + '.'
}
function TopicCard({ r, on }: { r: Run; on: On }) {
  const I = useFile<Index>('topics/index.json'), t = topicOf(r), x = I && t !== null ? I[t] : null, F = useFile<Record<string, Sub[]>>(x && t !== null ? topicFile(I!, t) : null)
  if (t === null || (I && !x)) return <Shell r={r} k="var(--primary)" ic="mark" title={<T>{r.name}</T>} on={on}><Wait>This topic is not in the list.</Wait></Shell>
  if (!x) return <Shell r={r} k="var(--primary)" ic="mark" title={<T>{r.name}</T>} on={on}><Wait>Getting the topic…</Wait></Shell>
  const refs = F?.[String(t)]?.flatMap(s => s[1] ?? []).slice(0, 4) ?? []
  return <Shell r={r} k="var(--primary)" ic="mark" title={<T>{x[0]}</T>} kind="Nave’s topic" on={on} foot={F && `${x[1] > 1 ? `${x[1]} parts · ` : ''}${x[2]} ${x[2] === 1 ? 'reference' : 'references'}`}>{F ? <Chips l={refs.map(q => ({ t: zRef(q, verOf(r)), to: (q[2] ? { kind: 'verse', b: q[0], c: q[1], v: q[2], ...(q[3] > q[2] ? { z: q[3] } : {}) } : { kind: 'study', b: q[0], c: q[1] }) as At }))} on={on} /> : <Wait>Getting the verses…</Wait>}</Shell>
}
// ---------- chips: a map or journey, a paragraph of a book, another note
const short = (t: string, n: number) => t.length > n ? shorten(t, n - 2) : t
function MapCard({ r, on }: { r: Run; on: On }) {
  const A = useAtlas(), m = mapOf(A, r.mark.attrs.a['data-id'] ?? '')
  if (!m) return <Shell r={r} k="#3A7CA5" ic="map" title={<T>{r.name}</T>} kind="Map" on={on}><Wait>{A ? 'This map is not in Maps and journeys.' : 'Getting the map…'}</Wait></Shell>
  return <Shell r={r} k="#3A7CA5" ic="map" title={<T>{m.t}</T>} kind="Map" on={on} foot={m.r + (m.nonum ? '' : ` · ${m.stops.length} stops`)}><img src={`${V3}data/${thumb(m.jid ?? m.id)}`} alt="" decoding="async" className="pic mt-[6px] block h-[150px] w-full rounded-[10px] object-cover" /></Shell>
}
function BookCard({ r, on }: { r: Run; on: On }) {
  const a = r.mark.attrs.a, sec = +(a['data-sec'] ?? 0), q = a['data-q'] ?? '', pg = a['data-pg'] ?? '', w = useTome(a['data-w'])
  const t = w ? around(w, sec, q)?.cur ?? q : q + '…'
  return <Shell r={r} k="#9A6B38" ic="book" title={<T>{w?.title ?? r.name.split(' · ')[0]}</T>} kind={pg ? `p. ${pg}` : ''} on={on} foot={w ? [w.author, secName(w, sec)].filter(Boolean).join(' · ') : undefined}><p className="mt-[4px] font-serif text-[1.03125rem] leading-[1.6]">{w ? short(t, 260) : t}</p></Shell>
}
function NoteCard({ r, on }: { r: Run; on: On }) {
  const n = useNotes().rows?.find(x => x.id === r.mark.attrs.a['data-id'] && !x.gone)?.n, b = (n?.body ?? '').replace(/\s+/g, ' ').trim()
  if (!n) return <Shell r={r} k="#2F8A5B" ic="file" title={<T>{r.name}</T>} kind="Note" on={on}><Wait>This note is not on this phone any more.</Wait></Shell>
  return <Shell r={r} k="#2F8A5B" ic="file" title={<T>{n.title || 'Untitled note'}</T>} kind={isDev(n) ? 'Devotion' : 'Note'} on={on} foot={n.ref && n.ref !== 'No passage' ? n.ref : ''}>{b && <Said>{short(b, 220)}</Said>}</Shell>
}
export function Cards({ list, on }: { list: Card[]; on: (r: Run) => On }) {
  return <>{list.map(({ key, run: r, host }) => createPortal(<div role="group" aria-label={r.kind === 'ref' ? r.mark.attrs.a['data-r'] || r.text : r.name}>{r.kind === 'ref' ? <VerseCard r={r} on={on(r)} /> : r.kind === 'ent' ? <NameCard r={r} on={on(r)} /> : r.kind === 'word' ? <WordCard r={r} on={on(r)} /> : r.kind === 'map' ? <MapCard r={r} on={on(r)} /> : r.kind === 'book' ? <BookCard r={r} on={on(r)} /> : r.kind === 'note' ? <NoteCard r={r} on={on(r)} /> : <TopicCard r={r} on={on(r)} />}</div>, host, key))}</>
}

// ---------- Which John? The likely one first: whom the passages of the note name, and who wrote those books
type Cand = { f: Ent; n: number }
const AUTH = lists.auth as Record<string, number[]>
export function whoFits(E: Ents, name: string, near: [number, number][]): Cand[] {
  return (E.by[name] ?? []).map(f => {
    let n = Math.log(1 + f.count) / 4; const books = AUTH[f.name]
    for (const [b] of near) if (books?.includes(b)) n += 4
    for (const [b, c] of near) { let hit = 0; for (const v of f.verses) { const p = v.split('.'); if (+p[0] === b) hit = Math.max(hit, +p[1] === c ? 5 : 2) } n += hit }
    return { f, n }
  }).sort((a, b) => b.n - a.n)
}
const line = (f: Ent) => { const d = (f.who || f.desc).replace(/\s*\([^)]*\)?/g, '').replace(/\s+/g, ' ').trim(), c = d.split(/(?<=[.;])\s/)[0] ?? ''; return (c.length > 96 ? shorten(c, 94) : c) || `${kindName(f)}, ${f.count} verses` }
export function Which({ name, now, near, choose, open, onClose }: { name: string; now: string; near: [number, number][]; choose: (id: string | null) => void; open: (f: Ent) => void; onClose: () => void }) {
  const { E, bad } = useEnts(), l = E ? whoFits(E, name, near) : [], [sel, setSel] = useState(now), kinds = [...new Set(l.map(x => kindName(x.f)))], kind = kinds.length === 1 ? kinds[0] : 'Person or place', likely = l.length > 1 && l[0].n - l[1].n >= 1.5 ? l[0].f.id : ''
  useEffect(() => { if (!sel && l.length) setSel(l[0].f.id) }, [E]) // eslint-disable-line
  const Row = ({ id, t, s, tag, plain }: { id: string; t: string; s: string; tag?: string; plain?: boolean }) => <button type="button" role="radio" aria-checked={sel === id} onClick={() => setSel(id)} className="-mx-[20px] flex min-h-[60px] w-[calc(100%+40px)] items-center gap-[12px] px-[20px] py-[8px] text-left leading-[normal]"><span aria-hidden="true" className={`h-[22px] w-[22px] flex-none rounded-full ${sel === id ? 'border-[7px] border-primary' : 'border-2 border-control'}`} /><span className="min-w-0 flex-1"><span className={`block text-[1rem] font-semibold ${plain ? '' : 'text-ent'}`}>{t}</span><span className="block text-[.8125rem] text-muted">{s}</span></span>{tag && <span className="pl-[8px] text-[max(11px,.75rem)] whitespace-nowrap text-muted">{tag}</span>}</button>
  return <Sheet title={`Which ${name}?`} sub={kind} onClose={onClose} foot={<div className="flex gap-[10px]"><button type="button" className="btn flex-1 border border-control bg-surface" onClick={() => choose(null)}>{now ? 'Unlink' : 'Leave unlinked'}</button><button type="button" className="btn flex-1 bg-primary text-on-primary" onClick={() => { if (sel === '-') choose(null); else if (sel === now && now) { const f = E?.get(now); if (f) open(f) } else if (sel) choose(sel) }}>{sel === '-' ? 'Done' : now && sel === now ? 'Open' : 'Link'}</button></div>}>
    {!E ? <p role="status" className="py-4 text-[.9375rem] text-muted">{bad ? <>The names could not be loaded. <button type="button" className="font-semibold text-primary" onClick={retryEnts}>Try again</button></> : 'Loading the names…'}</p> : <div role="radiogroup" aria-label={`Which ${name}?`}>{l.map(({ f }) => <Row key={f.id} id={f.id} t={f.name} s={line(f)} tag={f.id === likely ? 'Likely' : f.id === now ? 'Linked' : kinds.length > 1 ? kindName(f) : undefined} />)}<Row id="-" plain t={`Not a ${kind === 'Place' ? 'place' : kind === 'Person' ? 'person' : 'name'} here`} s="A book name, or plain text. It stays unlinked in this note." /></div>}
  </Sheet>
}
