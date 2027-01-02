import { useSyncExternalStore } from 'react'
import { get, put } from '../lib/store'
import { toast } from '../ui/toast'
import { all, full, lost, remove, save, type Book, type Kind } from './db'
import type { Flaw, Made, Told } from './make'
import { Bad, BIG_IN } from './zip'

// Adding files: each is read on the phone, turned into a book and saved, one after the other. Words and rules are the live app's (importFiles, badText and libSame in app.js).
export type Not = { name: string; kind: Kind; bad?: { why: string; n: number; of: number }; full?: boolean }
type State = { busy: { t: string; done: number; total: number } | null; not: Not[] }
let st: State = { busy: null, not: [] }
const subs = new Set<() => void>(), set = (x: Partial<State>) => { st = { ...st, ...x }; subs.forEach(f => f()) }
export const useAdding = () => useSyncExternalStore(f => { subs.add(f); return () => { subs.delete(f) } }, () => st)
export const clearNot = () => set({ not: [] })

export const size = (n: number) => n > 1048576 ? (n / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(n / 1024)) + ' KB'
const cap = (t: string) => t.charAt(0).toUpperCase() + t.slice(1), many = (n: number, one: string, more = one + 's') => `${n.toLocaleString('en-US')} ${n === 1 ? one : more}`, bare = (t: string) => t.replace(/[.\s]+$/, '')

// what is wrong inside a book that can still be read: said once, and kept in its description
export function flawed(f: Flaw): string {
  const a: string[] = []
  if (f.pics) a.push(f.pics === 1 ? 'One picture in this file is damaged and can’t be shown.' : `${f.pics} pictures in this file are damaged and can’t be shown.`)
  if (f.gone) a.push(f.gone === 1 ? 'One part of this file is missing.' : `${f.gone} parts of this file are missing.`)
  if (f.pages) a.push(f.pages < 0 ? 'Some pages in this file can’t be read.' : f.pages === 1 ? 'One page in this file can’t be read.' : `${f.pages} of the ${f.of} pages in this file can’t be read.`)
  if (f.words) a.push((f.pages ? 'Other parts are' : 'Part of this file is') + ' damaged. Some words may be wrong or missing.')
  if (f.pdfpics) a.push(f.pdfpics === 1 ? 'A picture in this file is damaged and may not show.' : 'Some pictures in this file are damaged and may not show.')
  return a.join(' ')
}
// why files weren't added, in words, and what to do about it
export function reason(L: Not[]): string {
  const why = (x: Not) => {
    const b = x.bad, word = /\.docx$/i.test(x.name), pdf = /\.pdf$/i.test(x.name)
    if (!b) return x.full ? 'there is no space for it on this phone.' : 'this phone wouldn’t save it.'
    if (b.why === 'not' || (b.why === 'old' && !word)) return `this isn’t ${word ? 'a Word' : pdf ? 'a PDF' : 'an EPUB'} file, even though its name says so.`
    if (b.why === 'old') return 'it has a password, or it is in an older Word format.'
    if (b.why === 'empty') return 'there is nothing to read in it.'
    if (b.why === 'text') return 'this file is damaged. ' + (b.n === b.of ? `None of its ${pdf ? 'pages' : 'text'} can be read.` : `${b.n} of its ${b.of} parts can’t be read.`)
    return 'this file is damaged, or it didn’t finish downloading.'
  }
  const fix = (b: Not['bad']) => !b || b.why === 'empty' ? '' : b.why === 'old' ? 'Open it in Word, save it as a .docx file without a password, then add that.' : 'Get a new copy from where you found it, then add that.'
  if (L.length === 1) return `${cap(why(L[0]))} ${fix(L[0].bad)}`.trim()
  return L.map(x => `${x.name}: ${why(x)}`).join('\n') + (L.some(x => fix(x.bad)) ? '\nGet new copies, then add those.' : '')
}

async function sha(b: Blob) { try { const h = await crypto.subtle.digest('SHA-256', await b.arrayBuffer()); return [...new Uint8Array(h)].map(x => x.toString(16).padStart(2, '0')).join('') } catch { return null } }
async function convert(f: File, ext: string, base: string, told: Told): Promise<Made> {
  if (ext === 'epub') return (await import('./epub')).epub(await f.arrayBuffer(), told)
  if (ext === 'docx') return (await import('./docx')).docx(await f.arrayBuffer(), base)
  if (ext === 'txt' || ext === 'md') return (await import('./plain')).plainText(await f.text(), ext === 'md', base)
  const P = await import('./pdf')
  if (!f.size) throw new Bad('empty')
  if (!await (await import('./pdfcheck')).isPdf(f)) throw new Bad('not')
  return P.pdf(f, base, told)
}
function card(f: File, kind: Kind, ext: string, base: string, w: Made, id: string, fsha: string | null, words: number): Book {
  const n = w.secs.filter(s => s.html !== null).length, flaw = flawed(w.flaw), title = (w.title || base).trim()
  const sub = ext === 'epub' ? `${w.author || 'Your file'} · EPUB` : ext === 'docx' ? `${w.author || 'Your file'} · Word · ${many(n, 'section')}` : ext === 'pdf' ? `${w.author ? w.author + ' · ' : ''}PDF · ${many(w.pdf!.n, 'page')}` : `${ext === 'md' ? 'Markdown' : 'Text'} · ${words.toLocaleString('en-US')} words`
  const inside = `${w.pdf ? many(w.pdf.n, 'page') : many(n, 'section')}, ${many(w.npic, 'image')}, ${many(w.ntab, 'table')}.`
  const use = f.size + w.secs.reduce((a, s) => a + (s.html?.length ?? 0), 0) + w.pics.reduce((a, p) => a + (typeof p === 'string' ? p.length : p.size), 0)
  return { id, title, author: w.author, kind, sub, desc: `Added from your files. It stays on this phone. ${inside}${flaw ? ' ' + flaw : ''}`, tag: ext.toUpperCase(), fname: f.name, fsize: f.size, fsha, cover: w.cover, at: Date.now(), use, ...(w.pdf ? { pdf: w.pdf } : {}) }
}

let line: Promise<void> = Promise.resolve()
export const add = (files: File[], kind: Kind) => line = line.then(() => run(files, kind)).catch(() => toast('That file could not be opened. It may be protected or damaged.')).finally(() => set({ busy: null }))
async function run(files: File[], kind: Kind) {
  if (!files.length) return
  toast(`Adding ${many(files.length, 'file')}…`)
  const added: Book[] = [], failed: string[] = [], skipped: string[] = [], backs: string[] = [], locked: string[] = [], big: string[] = [], nots: Not[] = []; let flaw = '', offline = false
  for (const f of files) {
    const ext = (f.name.split('.').pop() || '').toLowerCase(), base = f.name.replace(/\.[^.]+$/, '')
    set({ busy: { t: base, done: 0, total: 0 } })
    try {
      if (f.size > BIG_IN) throw new Bad('big')
      if (!/^(epub|pdf|docx|txt|md)$/.test(ext)) { failed.push(f.name); continue }
      const h = await sha(f), had = (await all()).find(x => x.fsha && h ? x.fsha === h : x.fname === f.name && x.fsize === f.size), back = had && await lost(had.id).catch(() => false) ? had : null
      if (had && !back) { skipped.push(had.title); continue }
      const id = back?.id ?? 'u' + Date.now().toString(36) + added.length
      const w = await convert(f, ext, base, (done, total) => set({ busy: { t: base, done, total } }))
      const b = card(f, kind, ext, base, w, id, h, ext === 'txt' || ext === 'md' ? (await f.text()).trim().split(/\s+/).length : 0)
      if (back) { b.title = back.title; b.kind = back.kind }
      void navigator.storage?.persist?.().catch(() => false)
      // a file that could not be saved is not added: no card that says it stays on this phone when it doesn't
      try { await save({ book: b, text: { id, secs: w.secs, toc: w.toc }, pics: w.pics, file: f }) } catch (e) { nots.push({ name: f.name, kind, full: full(e) }); continue }
      flaw = flawed(w.flaw); added.push(b); if (back) backs.push(b.title)
    } catch (e) {
      if (!(e instanceof Bad)) { if ((e as Error)?.message === 'no PDF reader') offline = true; failed.push(f.name) }
      else if (e.why === 'big') big.push(f.name)
      else if (e.why === 'locked' || e.why === 'password') { locked.push(e.why); failed.push(f.name) }
      else nots.push({ name: f.name, kind, bad: { why: e.why, n: e.n, of: e.of } })
    }
  }
  set({ busy: null, not: [...st.not.filter(x => !nots.some(n => n.name === x.name) && !added.some(a => a.fname === x.name)), ...nots].slice(-5) })
  const got = added.length === 1 ? `${bare(added[0].title)} was added. ` : added.length ? `${added.length} files were added. ` : ''
  if (big.length) return toast(`${got}${big.length === 1 ? big[0] + ' is' : big.length + ' files are'} too big for a phone to open. The limit is 300 MB.`)
  if (nots.length) { const save = nots.filter(x => !x.bad); return toast(`${got}${nots.length === 1 ? nots[0].name + ' wasn’t added.' : nots.length + ' files weren’t added.'}${save.length ? save.some(x => x.full) ? ' This phone is out of space.' : ' This phone wouldn’t save it.' : ''}`) }
  const sk = skipped.length === 1 ? `${bare(skipped[0])} is already in your library.` : skipped.length ? `${skipped.length} files are already in your library.` : ''
  if (added.length) return toast([added.length === 1 ? `${bare(added[0].title)}${backs.length ? ' is back in your library' : ' was added'}.${flaw ? ' ' + flaw : ''}` : `${added.length} files were added.`, failed.length ? `Could not open ${failed.join(', ')}.` : '', sk].filter(Boolean).join(' '))
  toast(sk || (failed.length > 1 ? `Could not open ${failed.join(', ')}.` : offline ? 'The PDF reader isn’t saved on this phone yet. Connect to the internet once, then try again.' : locked[0] === 'password' ? 'This PDF needs a password, so it can’t be added. Save a copy without the password, then add that.' : locked.length ? 'This book is locked by the store it came from, so other apps can’t open it.' : 'That file could not be opened. It may be protected or damaged.'))
}
export async function away(b: Book) {
  await remove(b.id)
  const sh = get('shelf'); if (sh.places[b.id]) { const { [b.id]: _, ...places } = sh.places; put('shelf', { ...sh, places }) }
}
