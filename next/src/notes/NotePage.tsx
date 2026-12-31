import { SWITCHED } from '../switch/where'
import { flushSync } from 'react-dom'
import { lazy, Suspense, useCallback, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { Bar, useWide } from '../ink/Bar'
import type { Stroke } from '../ink/Drawing'
import { Hand, ink as inkOf, piece, rows as rowsOf, size as sizeTo } from '../ink/hand'
import { lefty, tool } from '../ink/pens'
import { inkStyles } from '../ink/pal'
import { clean } from './plain'
import { Selection, type Command } from 'prosemirror-state'
import { bookName, readRef } from '../lib/bible'
import { want } from '../lib/data'
import { peek, type At } from '../lib/nav'
import { useStore } from '../lib/store'
import { Icon, type IconName } from '../ui/Icon'
import { Sheet } from '../ui/Sheet'
import { soon, toast } from '../ui/toast'
import { allRows, bin, blank, draft, file, finish, folders as setFolders, fresh, hold, isDev, kill, move, save, useLib, useNotes, type Note } from './db'
import { ables, AUTO, cardsOf, free, openOnes, plain, runs, setTo, type Card, type Run, type Said } from './auto'
import { Cards, drawerOf, LinkMenu, rowsFor, Which } from './Cards'
import { trKey } from '../search/text'
import { loadEnts, useEnts, type Ents } from '../study/data'
import { AddSheet, RecordSheet, Recorder } from './Add'
import { figure, insertFigure, list, mark, paint, quote, rule, start, style, type Now } from './editor'
import { foldOf, path } from './folders'
import { locked } from './html'
import './notes.css'
import { Chip, DateSheet, dateFor, dayOf, MoveSheet, shortDate, TagSheet, TemplateSheet, withTpl } from './parts'
import { doc } from './plain'
import { target, VMAP } from './refs'
import { all, esc, has, strip, unwritten } from './tpl'
import { TabsSq } from '../tabs/Square'
import { flip, type Leaf } from './book/flip'
import { at as bookAt, can as bookCan, geo, left as rowsLeft, vars } from './book/geo'
import { COVERS, draw as drawBook, PAPERS, pic, type Cover, type Paper } from './book/paper'
import { bookOf, coverOf, dockOf, firstPaper, isOn, lastCover, lastPaper, nameOf, notesOf, pageOf, paperOf, setDock, setLastIn, setOn, setPage } from './book/state'
import './book/book.css'
import { hasInk, WordsSheet, type Piece } from './Words'

type Ed = ReturnType<typeof start>
const Drawing = lazy(() => import('../ink/Drawing'))
inkStyles() // the colors of handwriting and drawings, in every look
const newId = () => 'nf' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6).padEnd(4, '0')
// a drawing as the live app writes it into the note (nedDrawSave)
const drawFig = (id: string, svg: string) => `<figure class="ndraw" contenteditable="false" data-file="${id}">${svg}<button type="button" class="natt-x" data-act="fdel" aria-label="Remove this drawing">\u00D7</button></figure>`
const STYLES = [['p', 'Body'], ['h1', 'Title'], ['h2', 'Heading'], ['h3', 'Subheading'], ['sm', 'Small']] as const
const HL = ['gold', 'green', 'blue', 'pink', 'purple']
// the notebook's own pictures (index.html: the open book, Pages, fold, Cover and paper, Words for handwriting)
const BOOK = 'M12 6.5C10 5 7 4.5 3.5 4.8v13.5c3.5-.3 6.5.2 8.5 1.7 2-1.5 5-2 8.5-1.7V4.8C17 4.5 14 5 12 6.5zM12 6.5V20'
const Svg = ({ d, w = 1.8, s = 22 }: { d: string; w?: number; s?: number }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
const Dots = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5" cy="12" r="1.8" /><circle cx="12" cy="12" r="1.8" /><circle cx="19" cy="12" r="1.8" /></svg>
const cx = (...a: (string | false | null | undefined)[]) => a.filter(Boolean).join(' ')

const flat = (t: string) => t.replace(/\s+/g, ' ').trim()
type Spot = { b: number; c: number; v?: number; z?: number }
const spot = (q: string): Spot | null => target(q) ?? readRef(q)
const at = (h: Spot): At => h.v ? { kind: 'verse', b: h.b, c: h.c, v: h.v, ...(h.z ? { z: h.z } : {}) } : { kind: 'study', b: h.b, c: h.c }
const SAFE = /^(image\/(png|jpe?g|gif|webp|avif|heic|heif|bmp)|video\/|audio\/|application\/pdf|text\/plain)/
// a photo from the camera is made smaller, as in the live app. The rest is copied: Safari can lose the bytes of a file that was only picked (see blobOwn in app.js)
async function ready(f: File): Promise<File> {
  if (/^image\/(jpeg|png|webp|heic|heif)/i.test(f.type) && f.size >= 600000) try {
    const m = await createImageBitmap(f), k = Math.min(1, 2048 / Math.max(m.width, m.height))
    if (k < 1 || f.size >= 2500000) { const c = document.createElement('canvas'); c.width = Math.round(m.width * k); c.height = Math.round(m.height * k); c.getContext('2d')!.drawImage(m, 0, 0, c.width, c.height); const b = await new Promise<Blob | null>(r => c.toBlob(r, 'image/jpeg', .85)); if (b) return new File([await b.arrayBuffer()], f.name, { type: b.type }) }
  } catch { /* kept as it is */ }
  const out: ArrayBuffer[] = []; for (let p = 0; p < f.size; p += 4194304) out.push(await f.slice(p, p + 4194304).arrayBuffer())
  return new File(out, f.name, { type: f.type })
}

export default function NotePage({ note, close, open }: { note: Note; close: () => void; open: (id: string, n?: Note) => void }) {
  const [n0] = useState(note), cur = useRef(note), was = useRef(note.updatedAt), title = useRef(note.autoTitle ? '' : note.title), ed = useRef<Ed | null>(null), box = useRef<HTMLDivElement>(null)
  const [st, setSt] = useState<Now | null>(null), [status, setStatus] = useState(''), [panel, setPanel] = useState(false), [kb, setKb] = useState(false), [sheet, setSheet] = useState<'ask' | 'tpl' | 'tplm' | 'date' | 'tags' | 'fold' | 'add' | null>(null), [lock, setLock] = useState(0), [, draw] = useState(0)
  const { folders, tpls } = useLib(), { rows } = useNotes(), had = useRef(allRows().some(x => x.id === note.id)), old = useRef(had.current), ttl = useRef<HTMLInputElement>(null), pick = useRef<HTMLInputElement>(null), method = useRef<string | null>(null)
  const dirty = useRef(false), timer = useRef(0), chain = useRef<Promise<unknown>>(Promise.resolve()), gone = useRef(false)
  // writing by hand: the note's page is shown as it is, the pens write on its pieces (ink/hand.ts), and the editor takes it back after
  const hand = useRef<Hand | null>(null), inkBox = useRef<HTMLDivElement>(null), scr = useRef<HTMLDivElement>(null), [inking, setInking] = useState(false), [, steps] = useState(0), wide = useWide()
  const [drawing, setDrawing] = useState<{ id: string; strokes: Stroke[]; el: HTMLElement | null } | null>(null)
  const body = () => hand.current && inkBox.current ? hand.current.saved() : ed.current?.html() ?? ''
  // the notebook look: on when it was chosen last and the screen has room for it (app.js: nbkCan, nbkOn, verbo-nbk)
  const fits = useSyncExternalStore(f => { addEventListener('resize', f); return () => removeEventListener('resize', f) }, () => bookCan())
  const [nb, setNb] = useState(isOn), nbk = nb && fits, [, resized] = useState(0), [bp, setBp] = useState(() => pageOf(note.id)), bpR = useRef(bp)
  const [menu, setMenu] = useState<'' | 'more' | 'pages' | 'cover'>(''), [fo, setFo] = useState(() => innerWidth < 500), [words, setWords] = useState<Piece[] | null>(null)
  // links that appear by themselves (auto.ts): their cards under the lines, the menu at a word, and Which John?
  const { E } = useEnts(), EN = useRef<Ents | null>(null), [cards, setCards] = useState<Card[]>([]), [count, setCount] = useState([0, 0]), [lm, setLm] = useState<{ r: Run; held: boolean; writing: boolean } | null>(null), [which, setWhich] = useState<Run | null>(null)
  EN.current = E
  const quiet = useRef(false), quietly = useCallback((f: () => void) => { quiet.current = true; try { f() } finally { quiet.current = false } }, []) // links made in a note that was only opened are saved with the next change
  const said = (): Said => ({ picks: (cur.current.entPick ?? {}) as Said['picks'], no: (cur.current.ncNo ?? {}) as Said['no'] })
  useEffect(() => { if (E) quietly(() => ed.current?.links()) }, [E, quietly])
  const leaf = useRef<Leaf | null>(null), bk = useRef<HTMLDivElement>(null), turnR = useRef<(d: 1 | -1, hold?: boolean) => Leaf | null>(() => null), { theme } = useStore('prefs'), dk = theme === 'dark'
  useEffect(() => { if (!nbk) return; const f = () => resized(k => k + 1); addEventListener('resize', f); return () => removeEventListener('resize', f) }, [nbk])
  useEffect(() => { if (!n0.bp && !n0.html && !n0.body) { const q = firstPaper(bookOf(folders, n0)); if (q) cur.current = { ...cur.current, bp: q } } }, [n0]) // eslint-disable-line // a new note starts with the paper used last

  const keep = useCallback((): Promise<boolean> => { // one save after the other
    clearTimeout(timer.current)
    if (!dirty.current || !ed.current || gone.current) return chain.current.then(() => !dirty.current)
    const h = body()
    if (blank(title.current, h, cur.current.quote) && (!isDev(cur.current) || !had.current)) { setStatus(''); return Promise.resolve(true) } // an emptied note is dealt with when it's closed
    const n = finish(method.current === null ? cur.current : { ...cur.current, method: method.current }, title.current, h); cur.current = n; dirty.current = false
    draft(n); setStatus('Saving…')
    const p = chain.current.then(() => save(n, was.current)).then(id => { was.current = n.updatedAt; had.current = true; if (id !== n.id) { cur.current = { ...n, id }; toast('This note was changed in another window. Your version is kept as a copy.') } if (!dirty.current) setStatus('Saved'); return true }, () => { dirty.current = true; setStatus('Not saved'); return false })
    chain.current = p
    return p
  }, [])
  const change = useCallback(() => { if (quiet.current) return; dirty.current = true; setStatus('Saving…') /* never Saved while the newest letters aren't */; clearTimeout(timer.current); timer.current = window.setTimeout(() => void keep(), 500) }, [keep])

  useEffect(() => { void want(VMAP) }, [])
  useEffect(() => {
    const e = start(box.current!, n0.html ?? (n0.body ? n0.body.split('\n').map(l => { const p = document.createElement('p'); p.textContent = l; return p.outerHTML }).join('') : ''), isDev(n0) ? 'Devotion' : 'Note', { change, state: (x, m) => {
      setSt(x)
      const m0 = method.current ?? n0.method ?? 'Blank', m1 = m ?? n0.method ?? 'Blank'; if (m0 === m1) return
      method.current = m1
      if (!isDev(n0) && (!title.current.trim() || title.current.trim() === m0)) { title.current = m1 === 'Blank' ? '' : m1; if (ttl.current) ttl.current.value = title.current } // the template's name is the title, until there is another one
      draw(k => k + 1)
    }, gone: (what, back) => { void keep(); toast(what, { label: 'Undo', go: () => { back(); void keep() } }) }, tap: t => {
      const d = t.dataset, c = t.classList, id = d.id ?? ''
      if (c.contains('ndt')) return setSheet('date')
      if (c.contains('natt-file')) return void show(t.closest<HTMLElement>('figure')!)
      if (c.contains('ndraw')) return c.contains('nink') ? startInk(d.file ?? null, t) : void openDraw(t)
      if (c.contains('blink') && d.kind === 'note') { if (allRows().some(x => x.id === id && !x.gone)) return void keep().then(ok => { if (ok) open(id) }); return toast((SWITCHED ? 'This note isn’t here.' : 'This note isn’t in the trial.')) }
      soon(d.kind === 'map' ? 'Opening a map from a note' : c.contains('blink') ? 'Opening a book from a note' : 'This link')
    }, E: () => EN.current, said, link: (r, held) => { const v = ed.current!.view; v.dispatch(v.state.tr.setMeta(AUTO, { tap: r.from })); setLm({ r, held, writing: v.hasFocus() }) },
    cards: () => queueMicrotask(() => { const v = ed.current?.view; if (!v || v.isDestroyed) return; setCards(cardsOf(v)); setCount([ables(v.state.doc).length, openOnes(v.state.doc).length]) }) })
    ed.current = e; setLock(locked(e.view.state.doc)); if (EN.current) quietly(() => e.links()); else void loadEnts()
    const hide = () => { if (document.visibilityState === 'hidden') void keep() }, off = () => void keep()
    document.addEventListener('visibilitychange', hide); addEventListener('pagehide', off)
    return () => { document.removeEventListener('visibilitychange', hide); removeEventListener('pagehide', off); void keep(); clearTimeout(timer.current); ed.current = null; e.end() }
  }, [n0, change, keep, open])

  // the keyboard covers the page on a phone: the page takes the part that is still seen, so the tools stand right above the keys
  const page = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const V = visualViewport; if (!V) return
    const f = () => { const p = page.current; if (!p) return; const up = V.scale < 1.05 && innerHeight - V.height > 120; setKb(up); if (p.classList.contains('nbk-on')) return; const r = p.parentElement!.getBoundingClientRect(); p.style.cssText = up ? `position:fixed;left:${r.left}px;right:auto;width:${r.width}px;top:${V.offsetTop}px;height:${V.height}px;z-index:40` : '' }
    V.addEventListener('resize', f); V.addEventListener('scroll', f); return () => { V.removeEventListener('resize', f); V.removeEventListener('scroll', f) }
  }, [])

  const leave = async (done = false) => {
    if (recNow.current) await endRec(true)
    stopInk(); ed.current?.flush()
    const h = ed.current?.html() ?? '', n = cur.current, dev = isDev(n), none = dev && !title.current.trim() && unwritten(h)
    if (dev && !old.current && none && !done) { // started now, and nothing was written: no draft is left behind
      dirty.current = false; gone.current = true; await chain.current; if (had.current) await kill([cur.current.id]).catch(() => {}); toast('Nothing written, so it was not kept'); return close()
    }
    if (dirty.current && !dev && blank(title.current, h, n.quote)) { dirty.current = false; gone.current = true; await chain.current; if (had.current) { const id = cur.current.id; await bin(id, Date.now()); toast('The empty note was moved to Recently deleted', { label: 'Undo', go: () => void bin(id, undefined) }) } return close() }
    if (dev && done && !n.completedAt) { if (none) { toast('Saved as a draft. Write something to complete it.'); if (!had.current) { had.current = true; dirty.current = true } } else { cur.current = { ...n, completedAt: Date.now() }; dirty.current = true } }
    if (await keep()) close(); else toast('Not saved. Your words are still here. Try again.')
  }
  // writing by hand on the page (the live app's nkStart and nkOff)
  const startInk = (_id: string | null, at?: HTMLElement) => {
    const e = ed.current; if (!e || hand.current) return
    e.flush(); const h = e.html(), F = [...e.view.dom.querySelectorAll('figure.nink')], i = at ? F.findIndex(f => f.contains(at) || at.contains(f)) : -1
    ;(document.activeElement as HTMLElement | null)?.blur?.(); setPanel(false)
    flushSync(() => setInking(true))
    const el = inkBox.current!; el.innerHTML = clean(h)
    el.querySelectorAll<HTMLElement>('figure.natt[data-file]').forEach(f => void file(f.dataset.file!).then(b => { const m = f.querySelector<HTMLImageElement | HTMLMediaElement>('img,video,audio'); if (m && b instanceof Blob && el.isConnected) m.src = URL.createObjectURL(b) }, () => {}))
    hand.current = new Hand(el, { scroller: () => scr.current, change, steps: () => steps(k => k + 1), ...(page.current?.classList.contains('nbk-on') ? { book: { left: (f: HTMLElement) => rowsLeft(geo(), bk.current!.getBoundingClientRect(), f.getBoundingClientRect()), fill: () => fill() } } : {}) })
    if (i >= 0) el.querySelectorAll('figure.nink')[i]?.scrollIntoView({ block: 'nearest' })
  }
  const stopInk = () => {
    const H = hand.current, e = ed.current; if (!H) return
    const h = H.end(); hand.current = null; inkBox.current?.querySelectorAll<HTMLMediaElement>('[src^="blob:"]').forEach(m => URL.revokeObjectURL(m.src))
    if (e) e.put(h || '<p><br></p>', method.current ?? cur.current.method ?? 'Blank')
    flushSync(() => setInking(false)); change()
  }
  // Drawing: the strokes are kept in the files of the note, and a picture of them stands in the note (nedDrawOpen, nedDrawSave)
  const openDraw = async (f: HTMLElement) => {
    const id = f.dataset.file; let strokes: Stroke[] = []
    if (id) { const b = await file(id).catch(() => undefined); if (b && !(b instanceof Blob) && Array.isArray(b.strokes)) strokes = b.strokes as Stroke[] }
    ;(document.activeElement as HTMLElement | null)?.blur?.(); setPanel(false)
    setDrawing({ id: id ?? newId(), strokes, el: f })
  }
  const drawDone = (s: Stroke[], svg: string) => {
    const D = drawing, e = ed.current; setDrawing(null); if (!D || !e) return
    if (!svg) { if (D.el) e.swap(D.el, null); void keep(); return }
    hold(D.id, { strokes: s }); const h = drawFig(D.id, svg)
    if (!(D.el && e.swap(D.el, h))) e.run(insertFigure(h))
    void keep()
  }
  const meta = (x: Partial<Note>) => { cur.current = { ...cur.current, ...x }; change(); draw(k => k + 1) }
  const setDate = (day: number | null) => {
    const n = cur.current, was = n.date ?? null, wrote = n.createdAt || Date.now(), date = dateFor(day, wrote), put = (d: number | null) => { meta({ date: d }); ed.current?.dates(d || wrote); void keep() }
    setSheet(null); if ((was && dayOf(was)) === (date && dayOf(date))) return
    put(date); toast(`Note date changed to ${shortDate(date || wrote, false)}`, { label: 'Undo', go: () => { if (ed.current) put(was) } })
  }
  const template = (t: Parameters<typeof withTpl>[1]) => { setSheet(null); const e = ed.current; if (!e) return; const x = withTpl(e.html(), t, cur.current, tpls); e.put(x.html, t.name); if (x.say) toast(x.say) }
  const untpl = (keepIt: boolean) => { setSheet(null); const e = ed.current; if (!e) return; const x = strip(e.html(), keepIt, all(tpls)); e.put(x.html, 'Blank'); const now = e.view.state.doc; toast(x.names + (keepIt ? ' headings removed' : ' removed'), { label: 'Undo', go: () => { if (ed.current === e && e.view.state.doc.eq(now)) e.run(e.undo); else toast('You wrote more since then. Use Undo in the tool bar.') } }) }
  const add = async (l: File[]) => {
    flushSync(() => setSheet(null)); ed.current?.view.focus() // the cursor is back at once: a large video takes a while to read, and what is typed meanwhile must land in the note
    for (const f0 of l) {
      if (f0.size > 100 * 1048576) { toast(f0.name + ' is over 100 MB. It was not added.'); continue }
      let f: File; try { f = await ready(f0) } catch { toast(`${f0.name || 'This file'} couldn’t be read. It was not added.`); continue }
      const e = ed.current; if (!e) return toast(`The note closed, so ${f0.name || 'the file'} was not added.`)
      const id = 'nf' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6).padEnd(4, '0'); hold(id, f); e.run(insertFigure(figure(id, f0.name, f.size, f.type || f0.type)))
    }
    if (l.length && !(await keep())) toast('There isn’t enough space on this device, so this note isn’t saved yet. Remove the photo or file, or free some space.') // now, not after the usual pause: the photo and the note go in together
  }
  // a voice note: it goes in where the cursor is. Closing the note keeps what was said so far
  const [rec, setRec] = useState<Recorder | null>(null), recNow = useRef<Recorder | null>(null)
  const record = async () => { setSheet(null); if (recNow.current) return; const r = await Recorder.start(); if (!r) return; if (!ed.current) { void r.end(false); return toast('The voice note stopped because the note closed.') } recNow.current = r; setRec(r) }
  const endRec = async (keepIt: boolean) => { const r = recNow.current; if (!r) return; recNow.current = null; const f = await r.end(keepIt); flushSync(() => setRec(null)); if (f && ed.current) await add([f]) }
  useEffect(() => () => { if (recNow.current) { void recNow.current.end(false); toast('The voice note stopped because the note closed.') } }, [])
  const show = async (f: HTMLElement) => {
    const b = await file(f.dataset.file!).catch(() => undefined); if (!(b instanceof Blob)) return toast('This file isn’t on this device.')
    const u = URL.createObjectURL(SAFE.test(b.type) ? b : new Blob([b], { type: 'application/octet-stream' })), a = document.createElement('a'); a.href = u; if (SAFE.test(b.type)) { a.target = '_blank'; a.rel = 'noopener' } else a.download = f.dataset.name || 'file'; a.click(); setTimeout(() => URL.revokeObjectURL(u), 60000)
  }
  const markUp = () => { const e = ed.current, n = cur.current; if (e && n.quote) e.put(`<p data-verse="1"><b>Passage:</b> ${esc(n.quote + (n.ref && n.ref !== 'No passage' ? ` (${n.ref})` : ''))}</p>` + (e.html() || '<p><br></p>'), method.current ?? n.method ?? 'Blank') }
  const run = (c: Command) => ed.current?.run(c)
  const B = ({ n, ic, t, on, go: g, off }: { n: string; ic?: IconName; t?: React.ReactNode; on?: boolean; go: () => void; off?: boolean }) => <button type="button" aria-label={n} aria-pressed={on} disabled={off} onMouseDown={e => e.preventDefault()} onClick={g} className={`icb disabled:opacity-35 ${on ? 'bg-chip' : ''}`}>{ic ? <Icon n={ic} /> : t}</button>
  // the menu at a link, and what its rows do
  const vw = () => ed.current!.view, now = (r: Run) => runs(vw().state.doc).find(x => x.from === r.from && x.kind === r.kind && x.text === r.text) ?? null
  const shutMenu = useCallback(() => { setLm(null); const v = ed.current?.view; if (v && !v.isDestroyed) v.dispatch(v.state.tr.setMeta(AUTO, { tap: null })) }, [])
  const blurNote = () => (document.activeElement as HTMLElement | null)?.blur?.()
  const setCard = (r: Run, a: Record<string, string | null>) => { const x = now(r); if (x) setTo(vw(), [x], a) }
  const acts = (r: Run) => ({
    toggle: () => { const x = now(r); if (!x) return; const open = x.mark.attrs.a['data-open'] === undefined; setTo(vw(), [x], { 'data-open': open ? '1' : null }); if (open) setTimeout(() => { const v = ed.current?.view; if (v && !v.isDestroyed) cardsOf(v).find(c => c.run.from === x.from)?.host.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }) }, 60) },
    drawer: () => { const to = drawerOf(r); if (to) { blurNote(); peek(to) } },
    pick: () => { blurNote(); setWhich(r) },
    plain: () => { const x = now(r); if (x) { plain(vw(), x); toast(`“${x.text}” stays plain text`) } },
    plainAll: () => { // in this note only, and remembered with it
      const l = runs(vw().state.doc), nm = r.name, S = said(), key = trKey(nm), t = r.mark.attrs.a['data-t'] as string
      if (r.kind === 'word') meta({ ncNo: { ...S.no, ['w:' + key]: 1 } }); else if (r.kind === 'topic') meta({ ncNo: { ...S.no, ['t:' + t]: 1 } }); else meta({ entPick: { ...S.picks, [nm]: '-' } })
      free(vw(), l.filter(x => r.kind === 'word' ? x.kind === 'word' && trKey(x.text) === key : r.kind === 'topic' ? x.kind === 'topic' && x.mark.attrs.a['data-t'] === t : (x.kind === 'ent' || x.kind === 'amb') && x.name === nm)); toast(`“${nm}” stays plain text in this note`)
    },
    again: () => { const x = now(r); if (x) { free(vw(), [x]); ed.current!.links() } },
  })
  const chosen = (id: string | null) => {
    const r = which!, l = runs(vw().state.doc).filter(x => (x.kind === 'ent' || x.kind === 'amb') && x.name === r.name); setWhich(null)
    meta({ entPick: { ...said().picks, [r.name]: id ?? '-' } })
    if (id) setTo(vw(), l, { class: 'ent', 'data-id': id, 'data-amb': '1' }); else free(vw(), l)
  }
  const passages = (): [number, number][] => { const l = [spot(cur.current.ref ?? ''), ...(ed.current ? runs(vw().state.doc).filter(r => r.kind === 'ref').map(r => spot(r.mark.attrs.a['data-r'] ?? r.text)) : [])]; return l.flatMap(h => h ? [[h.b, h.c] as [number, number]] : []) }
  const allCards = (on: boolean) => setTo(vw(), ables(vw().state.doc), { 'data-open': on ? '1' : null })
  const n = cur.current, dev = isDev(n), ref = n.ref && n.ref !== 'No passage' && !n.work ? n.ref : '', R = ref ? spot(ref) : null, { ver } = useStore('prefs')
  const D = ed.current?.view.state.doc, tplOn = D ? D.content.content.some(x => /\bntpl\b/.test(x.attrs.a?.class ?? '')) : has(n.html ?? ''), inside = !!n.quote && flat(D ? D.textBetween(0, D.content.size, ' ') : doc(n.html ?? '').textContent ?? '').includes(flat(n.quote)), mine = rows?.find(x => x.id === n.id)?.n ?? n, fold = foldOf(folders, mine), day = n.date || n.createdAt || Date.now(), tags = n.tags ?? [], src = R ? `${bookName(R.b, ver)} ${R.c}${R.v ? ':' + R.v : ''}${R.z ? '–' + R.z : ''}` : n.work ? n.ref ?? '' : ''
  const today = dayOf(Date.now()), near = dayOf(day) === today ? 'Today' : dayOf(day) === dayOf(today - 432e5) ? 'Yesterday' : ''

  // ---- the notebook look (app.js: nbkTog, nbkTurn, nbkGoto, nbkWire, nbkSync, nbkCare, nbkInk, nbkSetC, nbkSetP)
  const book = bookOf(folders, mine), cover = coverOf(book), paper = paperOf(n), g = nbk ? geo(kb) : null
  bpR.current = bp
  const used = () => { const b = bk.current, G = geo(); return b ? Math.max(1, Math.round((b.scrollWidth - G.cw) / G.W) + 1) : 1 }
  const goPage = (k: number) => { bpR.current = k; setBp(k); setPage(cur.current.id, k); if (hand.current) requestAnimationFrame(() => hand.current?.fill()) }
  // a new page: a new note in the same folder, after this one
  const newPage = () => { setMenu(''); const q = firstPaper(book), x = fresh({ ...(cur.current.fold ? { fold: cur.current.fold } : {}), ...(q ? { bp: q } : {}) }); stopInk(); void keep().then(ok => { if (ok) open(x.id, x); else toast('Not saved. Your words are still here. Try again.') }) }
  const goNote = (x: Note) => { setMenu(''); if (x.id === cur.current.id) return; stopInk(); void keep().then(ok => { if (ok) open(x.id); else toast('Not saved. Your words are still here. Try again.') }) }
  // one page on or back; past the last page comes the next note. With hold, a finger has the leaf, or nothing turns (null)
  const turn = (d: 1 | -1, holdIt = false): Leaf | null => {
    const pg = page.current; if (!pg || !nbk) return null
    leaf.current?.stop(); leaf.current = null
    const G = geo(), P = bpR.current, top = Math.ceil(used() / G.c) - 1, to = P + d
    if (to >= 0 && (to <= top || !!hand.current)) {
      if (document.activeElement && pg.contains(document.activeElement)) (document.activeElement as HTMLElement).blur()
      const F = flip(pg, G, d, dk ? '#26241f' : '#f8f3e4'); goPage(to); if (!F) return null
      const L: Leaf = { set: F.set, stop: F.stop, end: (yes, done) => F.end(yes, () => { if (leaf.current === L) leaf.current = null; if (!yes) goPage(P); done?.() }) }
      leaf.current = L; if (holdIt) return L
      L.end(true); return null
    }
    const list = notesOf(rows ?? [], folders, book), i = list.findIndex(x => x.id === cur.current.id), x = i < 0 ? null : list[i - d] ?? null
    if (!x) { if (!holdIt) { if (d < 0) toast('This is the first page'); else toast('This is the last page', { label: 'New page', go: newPage }) } return null }
    if (holdIt) return null
    setPage(x.id, d < 0 ? 99 : 0); goNote(x); return null
  }
  turnR.current = turn
  const toggle = () => { const v = !nbk; stopInk(); setOn(v); setNb(v); setMenu(''); setBp(pageOf(cur.current.id)) }
  const setCover = (k: Cover) => { if (coverOf(book) === k) return; if (book) void setFolders(l => l.map(f => f.id === book.id ? { ...f, cv: k } : f)); else { lastCover(k); resized(x => x + 1) } }
  const setPaper = (k: Paper) => { if (paperOf(cur.current) === k) return; meta({ bp: k }); if (book) void setFolders(l => l.map(f => f.id === book.id ? { ...f, bp: k } : f)); else lastPaper(k) }
  // room to write by hand: to the end of the last page, and on the empty pages in view. A piece never grows past its page
  const fill = () => {
    const el = inkBox.current, b = bk.current; if (!el || !b) return
    const G = geo(), B = () => b.getBoundingClientRect(), own = (f: HTMLElement) => f.dataset.p === '33' && f.dataset.w === '436'
    el.querySelectorAll<HTMLElement>('figure.nink').forEach(f => {
      if (f.classList.contains('nink-s') || !own(f)) return
      if (!inkOf(f).children.length) { sizeTo(f, 3); return }
      const was = +f.dataset.n! || 1; sizeTo(f, 1); sizeTo(f, Math.max(1, Math.min(Math.max(was, rowsOf(f) + 1), rowsLeft(G, B(), f.getBoundingClientRect()))))
    })
    let l = el.lastElementChild as HTMLElement | null; if (l?.matches('section.ntpl')) l = (l.lastElementChild as HTMLElement | null) ?? l
    if (!l || !l.matches('figure.nink[data-w="436"][data-p="33"]')) { const f = piece(436, 1, 33); el.append(f); l = f }
    const a = bookAt(G, B(), l.getBoundingClientRect()); sizeTo(l, Math.max(inkOf(l).children.length ? rowsOf(l) : 1, rowsLeft(G, B(), l.getBoundingClientRect())))
    const need = (bpR.current + 1) * G.c; for (let i = a.p + 1, z = 0; i < need && z < 4; i++, z++) el.append(piece(436, G.n, 33))
  }
  // Words for handwriting: the pieces with something written or drawn
  const hwList = (): Piece[] => (ed.current?.pieces() ?? []).filter(x => hasInk(x.h))
  const openWords = () => { stopInk(); setMenu(''); ;(document.activeElement as HTMLElement | null)?.blur?.(); setWords(hwList()) }
  const hwCan = menu === 'more' && (inking ? /<figure\b[^>]*\bndraw\b/.test(body()) : hwList().length > 0)
  // the page the note was on, and the note open last in its notebook
  useEffect(() => { if (nbk) setLastIn(book, cur.current.id) }, [nbk, book?.id]) // eslint-disable-line
  // text and pictures stand on the lines: a box gets room below it to the next line; and never past the last page
  useLayoutEffect(() => {
    const b = bk.current; if (!nbk || !b) return
    const A: Animation[] = []; let raf = 0
    const sync = () => {
      raf = 0; A.splice(0).forEach(a => a.cancel()); const G = geo()
      b.querySelectorAll<HTMLElement>('.nbk-src, .ned > .raw, .ned section.ntpl > .raw, .ned.inking > figure, .ned.inking section.ntpl > figure').forEach(x => { if (x.matches('figure.nink[data-w="436"][data-p="33"]') || x.querySelector('figure.nink[data-w="436"][data-p="33"]')) return; const h = x.offsetHeight, m = Math.ceil(h / G.lh - .02) * G.lh - h; if (m > .5) A.push(x.animate([{ marginBottom: m + 'px' }, { marginBottom: m + 'px' }], { duration: 1, fill: 'forwards' })) })
      const top = Math.ceil(used() / G.c) - 1; if (bpR.current > top && !hand.current) goPage(Math.max(0, top))
    }
    sync(); const o = new MutationObserver(() => { if (!raf) raf = requestAnimationFrame(sync) }); o.observe(b, { childList: true, subtree: true, characterData: true })
    void document.fonts?.ready.then(() => { if (!raf) raf = requestAnimationFrame(sync) })
    return () => { o.disconnect(); cancelAnimationFrame(raf); A.forEach(a => a.cancel()) }
  }, [nbk, g?.k, inking]) // eslint-disable-line
  // the page with the cursor comes into view
  useEffect(() => {
    const b = bk.current, s = getSelection(); if (!nbk || !b || hand.current || !s?.rangeCount || !box.current?.contains(s.anchorNode) || !box.current.contains(document.activeElement)) return
    const r = s.getRangeAt(0); let q: DOMRect | undefined = r.getClientRects()[0]; if (!q || !q.height) { let e = s.anchorNode as Node | null; if (e && e.nodeType !== 1) e = e.parentNode; q = (e as Element | null)?.getBoundingClientRect() }
    if (!q) return; const G = geo(), p = Math.max(0, Math.floor(bookAt(G, b.getBoundingClientRect(), q).x / G.c)); if (p !== bpR.current) goPage(p)
  }, [st]) // eslint-disable-line
  // fingers and keys: a swipe turns the page and follows the finger; Page Up and Page Down turn it too
  useEffect(() => {
    const pg = page.current; if (!nbk || !pg) return
    type S = { x: number; y: number; n: number; lx: number; lt: number; v: number; d: 0 | 1 | -1; p: number; F?: Leaf | null }
    let S: S | null = null
    const pt = (e: TouchEvent) => { const t = e.touches; return t.length > 1 ? [(t[0].clientX + t[1].clientX) / 2, (t[0].clientY + t[1].clientY) / 2] : [t[0].clientX, t[0].clientY] }
    const down = (e: TouchEvent) => {
      if (S?.F) return
      const t = e.target as Element, n = e.touches.length, H = hand.current, sel = getSelection()
      const q = t.closest?.('[role=toolbar],.vk-tools,[role=menu],[role=dialog],.nbk-n,header,input[type=range]'), wr = H && !tool().hand && !H.penSeen && n === 1 && t.closest?.('figure.nink')
      if (q || wr || n > 2 || (sel && !sel.isCollapsed)) { S = null; return }
      const p = pt(e); S = { x: p[0], y: p[1], n, lx: p[0], lt: e.timeStamp, v: 0, d: 0, p: 0 }
    }
    const move = (e: TouchEvent) => {
      const z = S; if (!z) return; if (e.touches.length !== z.n) { if (!z.F) S = null; return }
      const p = pt(e), dx = p[0] - z.x, dy = p[1] - z.y
      if (!z.d) {
        if (Math.abs(dy) > 14 && Math.abs(dy) > Math.abs(dx) * 1.1) { S = null; return }
        if (Math.abs(dx) < 9 || Math.abs(dx) < Math.abs(dy)) return
        const sel = getSelection(); if (sel && !sel.isCollapsed) { S = null; return }
        z.d = dx < 0 ? 1 : -1; z.x = p[0]; z.F = turnR.current(z.d, true); z.lx = p[0]; z.lt = e.timeStamp
      }
      if (e.cancelable) e.preventDefault()
      const t = e.timeStamp - z.lt; if (t > 0) { z.v = z.v * .5 + (z.lx - p[0]) * z.d / t * .5; z.lx = p[0]; z.lt = e.timeStamp }
      const G = geo(); z.p = Math.max(0, (z.x - p[0]) * z.d / (G.W * (G.two ? 1.35 : .8))); z.F?.set(Math.min(.97, z.p))
    }
    const up = (e: TouchEvent) => { const z = S; if (!z || (z.F && e.touches.length)) return; S = null; if (!z.d) return; if (e.cancelable) e.preventDefault(); const yes = e.type === 'touchend' && (z.p > .13 || (z.v > .18 && z.p > .015)); if (z.F) z.F.end(yes); else if (yes) turnR.current(z.d) }
    const key = (e: KeyboardEvent) => { if (e.key !== 'PageDown' && e.key !== 'PageUp') return; e.preventDefault(); turnR.current(e.key === 'PageDown' ? 1 : -1) }
    pg.addEventListener('touchstart', down, { passive: true }); pg.addEventListener('touchmove', move, { passive: false }); pg.addEventListener('touchend', up, { passive: false }); pg.addEventListener('touchcancel', up); pg.addEventListener('keydown', key)
    return () => { pg.removeEventListener('touchstart', down); pg.removeEventListener('touchmove', move); pg.removeEventListener('touchend', up); pg.removeEventListener('touchcancel', up); pg.removeEventListener('keydown', key); leaf.current?.stop(); leaf.current = null }
  }, [nbk])
  // a tap on empty paper puts the cursor at the end
  const paperTap = (e: React.MouseEvent) => { if (!nbk || hand.current) return; const t = e.target as Element; if (t !== bk.current && !t.closest('.nbk')) return; ed.current?.run((s0, go) => { go?.(s0.tr.setSelection(Selection.atEnd(s0.doc))); return true }) }
  const art = g ? drawBook(g, dk, cover, paper) : '', two = !!g?.two, ph = !!g?.ph, lh = lefty(), N1 = bp * (g?.c ?? 1) + 1, foldOn = nbk && fo && !inking
  const notesIn = menu === 'pages' ? notesOf(rows ?? [], folders, book) : []
  return (
    <div ref={page} className={nbk ? cx('nbk-on fixed inset-0 z-50', dk && 'nbk-dk') : 'absolute inset-0 flex flex-col bg-bg'} style={g ? vars(g, bp) as CSSProperties : undefined} onClick={paperTap}>
      {nbk && <div className="nbk" aria-hidden="true" dangerouslySetInnerHTML={{ __html: art }} />}
      <header className={nbk ? 'absolute top-[var(--ht)] right-[calc(var(--bx)+16px)] left-[calc(var(--bx)+14px)] z-[5] flex h-[48px] items-center gap-1' : 'flex flex-none items-center gap-1 px-1.5 pt-[calc(6px+env(safe-area-inset-top))] pb-1'}>
        <button type="button" className="icb" aria-label="Back to Journal" onClick={() => void leave()}><Icon n="back" /></button>
        <div className="min-w-0 flex-1">{nbk ? <h1 className="truncate text-[.8125rem] leading-[18px] font-semibold">{nameOf(book)}</h1> : <h1 className="font-serif text-[1.125rem] leading-tight font-semibold">{dev ? 'Devotion' : 'Note'}</h1>}<p role="status" className="min-h-4 text-[.8125rem] text-muted">{status}</p></div>
        {status === 'Not saved' && <button type="button" className="btn bg-primary px-4! text-on-primary" onClick={() => void keep()}>Try again</button>}
        {nbk && dev && <button type="button" className="btn bg-primary px-4! text-on-primary" onClick={() => void leave(true)}>Finish</button>}
        {fits && !nbk && <button type="button" className="icb" aria-label="Open as a notebook" title="Open as a notebook" onClick={toggle}><Svg d={BOOK} /></button>}
        {nbk && <button type="button" className="icb" aria-label="Pages" aria-expanded={menu === 'pages'} onClick={() => setMenu(menu === 'pages' ? '' : 'pages')}><Svg d="M4 7h16M4 12h16M4 17h10" w={1.9} /></button>}
        <button type="button" className="icb" aria-label="More" aria-expanded={menu === 'more'} onClick={() => setMenu(menu === 'more' ? '' : 'more')}><Dots /></button>
        {!nbk && <button type="button" className="icb" aria-label="Delete note" onClick={() => setSheet('ask')}><Icon n="trash" /></button>}
      {!dev && !nbk && <TabsSq />}</header>
      <div ref={scr} className={nbk ? 'nbk-scr' : 'min-h-0 flex-1 overflow-y-auto overscroll-contain'} onClick={e => { if (e.target === e.currentTarget) ed.current?.view.focus() }}>
        <div ref={bk} className={nbk ? 'nbk-body' : 'mx-auto max-w-170 px-5 pt-1 pb-[40vh]'}>
          {(src || n.quote) && <div className={cx(nbk ? 'nbk-src' : 'mb-3', 'rounded-[16px] bg-chip')}>
            <button type="button" disabled={!R} onClick={() => R && peek(at(R))} className="flex min-h-11 w-full flex-col gap-1.5 px-4 py-3">
              <span className="flex w-full items-center gap-2 text-[.875rem] font-semibold"><Icon n="read" size={18} /><span className="min-w-0 flex-1">{src || 'Quote'}</span>{R && <>Open<Icon n="next" size={16} w={2} /></>}</span>
              {n.quote && !(dev && inside) && <span className="font-serif text-[.9375rem] leading-relaxed text-ink2">{n.quote}</span>}
            </button>
            {dev && n.quote && !inside && <div className="flex justify-end px-2.5 pb-2.5"><button type="button" onClick={markUp} className="btn min-h-10! bg-surface px-4! text-[.8125rem]!">Mark up in note</button></div>}
          </div>}
          {(!nbk || dev) && <div className={nbk ? 'flex h-[var(--lh)] items-center gap-2 overflow-hidden' : 'mb-2 flex flex-wrap gap-2'}>
            <Chip ic="tpl" label={`Template: ${method.current ?? n.method ?? 'Blank'}. Change template`} onClick={() => setSheet(tplOn ? 'tplm' : 'tpl')}>{method.current ?? n.method ?? 'Blank'}</Chip>
            <Chip ic="cal" label={`Note date, ${shortDate(day)}${near ? ', ' + near.toLowerCase() : ''}. Change date`} onClick={() => setSheet('date')}>{shortDate(day)}</Chip>
            <Chip ic="folder" label={fold ? `Folder: ${path(folders, fold).map(f => f.n).join(', ')}. Move to another folder` : 'Move to folder'} onClick={() => setSheet('fold')}>{fold ? path(folders, fold).slice(-1)[0].n : 'Folder'}</Chip>
            <Chip ic="tag" label={tags.length ? `Tags: ${tags.join(', ')}. Change tags` : 'Add tags'} onClick={() => setSheet('tags')}>{tags.length ? tags.join(', ') : 'Tags'}</Chip>
            {!dev && count[0] > 0 && <div role="group" aria-label="Cards in this note" className="ml-auto inline-flex gap-[2px] rounded-full border border-line bg-chip p-[3px]">{([['Hide all', false, count[1] === 0], ['Show all', true, count[1] === count[0]]] as const).map(([t, on, is]) => <button key={t} type="button" aria-pressed={is} onMouseDown={e => e.preventDefault()} onClick={() => allCards(on)} className={`relative min-h-[32px] rounded-full px-[12px] text-[.84375rem] font-semibold after:absolute after:inset-x-0 after:-inset-y-[6px] after:content-[''] ${is ? 'bg-surface text-ink shadow-[0_1px_3px_rgba(0,0,0,.14)]' : 'text-ink2'}`}>{t}</button>)}</div>}
          </div>}
          <input ref={ttl} defaultValue={title.current} aria-label="Title" placeholder={n0.autoTitle && n0.title ? n0.title : 'Title (optional)'} autoComplete="off" onChange={e => { title.current = e.target.value; change() }} onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); ed.current?.view.focus() } }} className={nbk ? 'nbk-title bg-transparent font-semibold outline-none placeholder:text-muted' : 'mb-2 w-full bg-transparent py-1 text-[1.3125rem] font-semibold outline-none placeholder:text-muted'} />
          {lock > 0 && !nbk && <p className="mb-3 rounded-[14px] bg-chip px-4 py-3 text-[.875rem]">{lock === 1 ? 'One part' : `${lock} parts`} of this note can’t be edited in the trial. It stays in the note, unchanged.</p>}
          <div ref={box} hidden={inking} />
          {inking && <div ref={inkBox} className="ned" role="region" aria-label="Writing by hand. One finger writes, two fingers scroll" />}
        </div>
      </div>
      {inking && <Bar undo={() => hand.current?.undo(-1)} redo={() => hand.current?.undo(1)} can={hand.current?.can() ?? [false, false]} done={stopInk} hand={nbk} dk={g ? dockOf(two, lh) : undefined} setDk={nbk ? e => { setDock(e); resized(k => k + 1) } : undefined} />}
      {drawing && <Suspense fallback={null}><Drawing strokes={drawing.strokes} onCancel={() => setDrawing(null)} onDone={drawDone} /></Suspense>}
      <div hidden={inking} className={nbk ? '' : `flex-none bg-surface shadow-[0_-6px_20px_rgba(0,0,0,.06)] ${kb ? '' : 'pb-[env(safe-area-inset-bottom)]'}`}>
        {panel && st && <div className={nbk ? cx('absolute z-[6] flex w-[min(372px,calc(100%-24px))] flex-col gap-2 rounded-[22px] bg-surface p-3 shadow-3', two ? cx('top-1/2 -translate-y-1/2', lh ? 'left-[calc(var(--bx)+84px)]' : 'right-[calc(var(--bx)+84px)]') : 'bottom-[calc(90px+var(--sb))] left-1/2 -translate-x-1/2') : 'mx-auto flex max-w-170 flex-col gap-2 px-3 pt-3'}>
          <div role="group" aria-label="Style" className="flex gap-1 overflow-x-auto overflow-y-hidden">{STYLES.map(([k, t]) => <button key={k} type="button" aria-pressed={st.block === k && !st.list && !st.quote} onMouseDown={e => e.preventDefault()} onClick={() => run(style(k))} className={`btn flex-none px-3.5! ${st.block === k && !st.list && !st.quote ? 'bg-primary text-on-primary' : 'bg-chip'}`}>{t}</button>)}</div>
          <div role="group" aria-label="Format" className="flex flex-wrap items-center gap-1">
            {([['b', 'Bold', <b>B</b>], ['i', 'Italic', <i className="font-serif">I</i>], ['u', 'Underline', <u>U</u>], ['s', 'Strikethrough', <s>S</s>]] as const).map(([k, n, t]) => <B key={k} n={n} t={<span className="text-[1.0625rem]">{t}</span>} on={st[k]} go={() => run(mark(k))} />)}
            <B n="Bulleted list" ic="bullets" on={st.list === 'ul'} go={() => run(list('ul'))} /><B n="Numbered list" ic="numbers" on={st.list === 'ol'} go={() => run(list('ol'))} />
            <B n="Quote" ic="quote" on={st.quote} go={() => run(quote)} /><B n="Divider" ic="minus" go={() => run(rule)} />
            {HL.map(c => <B key={c} n={`Highlight ${c}`} on={st.hl === c} t={<i className={`h-6 w-6 rounded-full border border-control hlc-${c}`} />} go={() => run(paint(st.hl === c ? '' : c))} />)}
          </div>
        </div>}
        <div role="toolbar" aria-label="Writing tools" className={nbk ? cx('absolute z-[4] flex items-center gap-[2px] rounded-[32px] border border-[color:color-mix(in_srgb,var(--ink)_26%,var(--surface))] bg-surface shadow-[0_6px_22px_rgba(0,0,0,.2)]',
          kb ? 'bottom-[calc(8px+var(--sb))] left-1/2 -translate-x-1/2 px-[10px] py-[4px]' : two ? cx('top-1/2 -translate-y-1/2 flex-col px-[6px] py-[8px]', lh ? 'left-[calc(var(--bx)+14px)]' : 'right-[calc(var(--bx)+14px)]') : ph ? 'bottom-[calc(6px+var(--sb))] left-1/2 max-w-[calc(100%-16px)] -translate-x-1/2 overflow-x-auto px-[8px] py-[3px] [scrollbar-width:none]' : 'bottom-[20px] left-1/2 -translate-x-1/2 px-[10px] py-[6px]')
          : 'mx-auto flex max-w-170 items-center justify-between px-2 py-1'}>
          {nbk && <button type="button" className="icb" aria-label={fo ? 'Show all the tools' : 'Fold the tools away'} title={fo ? 'Show all the tools' : 'Fold the tools away'} aria-expanded={!fo} onMouseDown={e => e.preventDefault()} onClick={() => { setFo(!fo); setPanel(false) }}><Svg d={fo ? 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5' : 'M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5'} /></button>}
          {!foldOn && <><B n="Text format" t={<span className="font-serif text-[1.125rem] font-semibold">Aa</span>} on={panel} go={() => setPanel(!panel)} />
          <B n="Checklist" ic="tick" on={st?.list === 'chk'} go={() => run(list('chk'))} /><B n="Add a photo or file" ic="plus" go={() => setSheet('add')} /></>}
          <B n={wide || nbk ? 'Write by hand on the page' : 'Draw or write by hand'} ic="note" go={() => wide || nbk ? startInk(null) : void openDraw(document.createElement('figure'))} />
          {!foldOn && <><B n="Undo" ic="undo" off={!st?.undo} go={() => run(ed.current!.undo)} /><B n="Redo" ic="redo" off={!st?.redo} go={() => run(ed.current!.redo)} /></>}
          {nbk ? kb && <button type="button" className="btn border border-control px-4!" onMouseDown={e => e.preventDefault()} onClick={() => { (document.activeElement as HTMLElement)?.blur(); setPanel(false) }}>Done</button> : kb ? <button type="button" className="btn border border-control px-4!" onMouseDown={e => e.preventDefault()} onClick={() => { (document.activeElement as HTMLElement)?.blur(); setPanel(false) }}>Done</button> : <button type="button" className="btn bg-primary px-4! text-on-primary" onClick={() => void leave(dev)}>{dev ? 'Finish' : 'Close'}</button>}
        </div>
      </div>
      {nbk && !inking && (!ph || fo) && <>
        <button type="button" aria-label={`Page ${N1}. Back one page`} onClick={() => turn(-1)} className={cx('nbk-n absolute z-[3] flex items-center gap-1 text-[.875rem] font-medium text-muted', ph ? 'bottom-[calc(8px+var(--sb))] left-[24px] h-[52px] min-w-[84px]' : cx('bottom-[14px] h-[44px] min-w-[56px]', lh && two ? 'left-[calc(var(--bx)+82px)]' : 'left-[calc(var(--bx)+22px)]'))}><Icon n="back" size={ph ? 22 : 18} />{N1}</button>
        <button type="button" aria-label={`${two ? `Page ${N1 + 1}. ` : ''}Next page`} onClick={() => turn(1)} className={cx('nbk-n absolute z-[3] flex items-center justify-end gap-1 text-[.875rem] font-medium text-muted', ph ? 'right-[22px] bottom-[calc(8px+var(--sb))] h-[52px] min-w-[84px]' : cx('bottom-[14px] h-[44px] min-w-[56px]', two && !lh ? 'right-[calc(var(--bx)+82px)]' : 'right-[calc(var(--bx)+24px)]'))}>{two ? N1 + 1 : ''}<Icon n="next" size={ph ? 22 : 18} /></button>
      </>}
      {menu && <button type="button" aria-label={menu === 'cover' ? 'Close cover and paper' : menu === 'pages' ? 'Close the list' : 'Close menu'} className="absolute inset-0 z-[7] cursor-default" onClick={() => setMenu('')} />}
      {menu === 'more' && <div role="menu" aria-label="Note actions" className={cx('absolute z-[8] flex w-[min(300px,calc(100%-28px))] flex-col rounded-[18px] bg-raised py-[6px] shadow-3', nbk ? 'top-[calc(var(--ht)+50px)] right-[calc(var(--bx)+16px)]' : 'top-[calc(54px+env(safe-area-inset-top))] right-[8px]')}>
        {fits && <button type="button" role="menuitem" className="flex min-h-[48px] items-center gap-3 px-4 text-[.9375rem]" onClick={toggle}><Svg d={BOOK} />{nbk ? 'Plain look' : 'Notebook look'}</button>}
        {nbk && <button type="button" role="menuitem" className="flex min-h-[48px] items-center gap-3 px-4 text-[.9375rem]" onClick={() => setMenu('cover')}><Svg d="M6 3.5h12A1.5 1.5 0 0 1 19.5 5v14a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 19V5A1.5 1.5 0 0 1 6 3.5zM8.5 3.5v17M12 8h4.5" />Cover and paper</button>}
        {hwCan && <button type="button" role="menuitem" className="flex min-h-[48px] items-center gap-3 px-4 text-[.9375rem]" onClick={openWords}><Svg d="M4 7V5h10v2M9 5v13M7 18h4M14 13h6M14 17h4" />Words for handwriting</button>}
        <button type="button" role="menuitem" className="flex min-h-[48px] items-center gap-3 px-4 text-[.9375rem] text-danger" onClick={() => { setMenu(''); setSheet('ask') }}><Icon n="trash" />Delete note</button>
      </div>}
      {menu === 'pages' && <div role="menu" aria-label={`Pages in ${nameOf(book)}`} className="absolute top-[calc(var(--ht)+50px)] right-[calc(var(--bx)+16px)] z-[8] flex max-h-[min(70%,560px)] w-[min(300px,calc(100%-28px))] flex-col overflow-y-auto rounded-[18px] bg-raised py-[6px] shadow-3">
        <div className="flex flex-col gap-[1px] px-[12px] pt-[10px] pb-[8px]"><b className="font-serif text-[1.0625rem] leading-[1.3] font-semibold">{nameOf(book)}</b><small className="text-[.8125rem] text-muted">{notesIn.length === 1 ? '1 note' : `${notesIn.length} notes`}</small></div>
        <button type="button" role="menuitem" className="flex min-h-[48px] items-center gap-3 px-[12px] text-[.9375rem]" onClick={newPage}><Icon n="plus" /><b className="font-semibold">New page</b></button>
        {notesIn.slice(0, 60).map(x => <button key={x.id} type="button" role="menuitem" aria-current={x.id === cur.current.id} onClick={() => goNote(x)} className="flex min-h-[48px] items-center px-[12px] text-left aria-[current=true]:bg-chip">
          <span className="flex min-w-0 flex-col py-[6px]"><b className="truncate font-semibold txl:whitespace-normal txl:[overflow-wrap:anywhere]">{x.title || 'Untitled note'}</b><small className="text-[.8125rem] text-muted">{shortDate(x.date || x.createdAt || x.updatedAt || Date.now())}</small></span>
        </button>)}
      </div>}
      {menu === 'cover' && <div role="dialog" aria-label="Cover and paper" className="absolute top-[calc(var(--ht)+50px)] right-[calc(var(--bx)+16px)] z-[8] box-border max-h-[calc(100%-var(--ht)-70px)] w-[372px] max-w-[calc(100%-28px)] overflow-y-auto rounded-[22px] bg-raised px-[16px] pt-[16px] pb-[14px] shadow-3">
        <h3 className="mx-[4px] mb-[6px] truncate text-[.875rem] font-semibold text-muted">Cover of {nameOf(book)}</h3>
        <div role="group" aria-label="Cover" className="grid grid-cols-3 gap-[6px]">{COVERS.map(([k, t]) => <button key={k} type="button" aria-pressed={cover === k} onClick={() => setCover(k)} className="flex min-h-[44px] flex-col items-center gap-[8px] rounded-[16px] px-[2px] pt-[10px] pb-[8px] text-center text-[.84375rem] leading-[1.25] font-semibold aria-pressed:bg-tint aria-pressed:shadow-[inset_0_0_0_2.5px_var(--primary)]"><i aria-hidden="true" dangerouslySetInnerHTML={{ __html: pic(k, false, dk) }} />{t}</button>)}</div>
        <h3 className="mx-[4px] mt-[14px] mb-[6px] text-[.875rem] font-semibold text-muted">Paper</h3>
        <div role="group" aria-label="Paper" className="grid grid-cols-3 gap-[6px]">{PAPERS.map(([k, t]) => <button key={k} type="button" aria-pressed={paper === k} onClick={() => setPaper(k)} className="flex min-h-[44px] flex-col items-center gap-[8px] rounded-[16px] px-[2px] pt-[10px] pb-[8px] text-center text-[.84375rem] leading-[1.25] font-semibold aria-pressed:bg-tint aria-pressed:shadow-[inset_0_0_0_2.5px_var(--primary)]"><i aria-hidden="true" dangerouslySetInnerHTML={{ __html: pic(k, true, dk) }} />{t}</button>)}</div>
      </div>}
      {!inking && <Cards list={cards} on={r => ({ hide: () => setCard(r, { 'data-open': null }), ver: v => setCard(r, { 'data-ver': v }), blur: blurNote })} />}
      {lm && <LinkMenu name={lm.r.kind === 'ref' ? lm.r.text : lm.r.name} rows={rowsFor(lm.r, lm.held, E, acts(lm.r))} writing={lm.writing} close={shutMenu} near={() => page.current?.querySelector('.nctap')?.getBoundingClientRect() ?? null} />}
      {which && <Which name={which.name} now={which.mark.attrs.a['data-id'] ?? ''} near={passages()} choose={chosen} open={f => { setWhich(null); peek({ kind: f.kind, id: f.id }) }} onClose={() => setWhich(null)} />}
      {words && <WordsSheet list={words} set={(at, h) => ed.current?.setRaw(at, h)} onClose={() => setWords(null)} />}
      <input ref={pick} type="file" multiple hidden aria-hidden="true" onChange={e => { const l = [...e.target.files ?? []]; e.target.value = ''; void add(l) }} />
      {sheet === 'ask' && <Sheet title="Delete this note?" onClose={() => setSheet(null)}><div className="flex flex-col gap-3 text-[.9375rem]"><p>{SWITCHED ? 'It goes to Recently deleted, for 30 days.' : 'It goes to Recently deleted in the trial, for 30 days. The note in the real Verbo stays.'}</p><button type="button" className="btn bg-primary text-on-primary" onClick={async () => { gone.current = true; dirty.current = false; await chain.current; if (had.current) { const id = cur.current.id; await bin(id, Date.now()); toast('Note deleted', { label: 'Undo', go: () => void bin(id, undefined) }) } close() }}>Delete note</button></div></Sheet>}
      {sheet === 'add' && <AddSheet onClose={() => setSheet(null)} wide={wide} voice={() => void record()} draw={() => { setSheet(null); if (wide) void openDraw(document.createElement('figure')); else startInk(null) }} pick={(a, cam, many) => { const i = pick.current!; i.accept = a; i.multiple = many; if (cam) i.setAttribute('capture', 'environment'); else i.removeAttribute('capture'); i.click() }} />}
      {rec && <RecordSheet r={rec} end={k => void endRec(k)} />}
      {sheet === 'tplm' && <Sheet title={method.current ?? n.method ?? 'Template'} onClose={() => setSheet(null)}><div className="flex flex-col gap-2">{([['Change template', () => setSheet('tpl')], ['Remove headings, keep my writing', () => untpl(true)], ['Remove everything', () => untpl(false)]] as const).map(([t, f]) => <button key={t} type="button" className="flex min-h-13 items-center rounded-[14px] bg-chip px-4 font-semibold" onClick={f}>{t}</button>)}</div></Sheet>}
      {sheet === 'tpl' && <TemplateSheet note={{ ...n, method: method.current ?? n.method }} onClose={() => setSheet(null)} use={template} />}
      {sheet === 'date' && <DateSheet note={n} onClose={() => setSheet(null)} set={setDate} />}
      {sheet === 'tags' && <TagSheet tags={tags} known={[...new Set((rows ?? []).filter(r => !r.gone).flatMap(r => r.n.tags ?? []))].sort()} onClose={() => setSheet(null)} set={t => meta({ tags: t })} />}
      {sheet === 'fold' && <MoveSheet list={folders} notes={(rows ?? []).filter(r => !r.gone).map(r => r.n)} at={fold} onClose={() => setSheet(null)} pick={async to => { setSheet(null); if (to === fold) return; const where = to ? `“${folders.find(f => f.id === to)?.n}”` : 'no folder'; if (had.current) { try { await move([cur.current.id], to); toast('Moved to ' + where, { label: 'Undo', go: () => void move([cur.current.id], fold) }) } catch { toast('Not moved. Try again.') } } else { cur.current = { ...cur.current, fold: to ?? undefined }; draw(k => k + 1); toast(to ? `This note goes in ${where}` : 'This note is in no folder') } }} />}
    </div>
  )
}
