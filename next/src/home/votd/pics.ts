// The person's own pictures behind the verse of the day, as in the live app (vpAdd, vpDel, vpDrag, vpUrl).
// The list and the chosen background are in the store ('votd'); each picture itself is in the files store of vnext-lib, under an id 'vp…'.
// The notes' clean-up at the start only takes files whose id starts 'nf', so these stay.
import { useEffect, useSyncExternalStore } from 'react'
import { get, put, saveFailed, useStore, type VotdPic } from '../../lib/store'
import { file, step } from '../../notes/db'
import { toast } from '../../ui/toast'

const MAX = 7, ID = /^[\w-]{1,64}$/
export const allPics = (): VotdPic[] => { const l = get('votd').pics; return Array.isArray(l) ? l.filter(p => p && ID.test(p.id || '')) : [] }
const save = (pics: VotdPic[], bg?: string): boolean => {
  const v = get('votd'); put('votd', { ...v, pics, ...(bg ? { bg } : {}) })
  if (saveFailed()) { toast('Couldn’t save. Try again.'); return false }
  return true
}

// the stored pictures as addresses the page can show, made when one is first wanted
const urls = new Map<string, string>(), asked = new Set<string>(), subs = new Set<() => void>()
const tell = () => subs.forEach(f => f())
function want(id: string) {
  if (!id || asked.has(id)) return
  asked.add(id)
  file(id).then(b => { if (b instanceof Blob) { urls.set(id, URL.createObjectURL(b)); tell() } else asked.delete(id) }).catch(() => asked.delete(id))
}
function forget(id: string) { const u = urls.get(id); if (u) URL.revokeObjectURL(u); urls.delete(id); asked.delete(id); tell() }

// the picture's address; its small copy until the picture itself is read, and '' with neither
export function usePicUrl(id: string): string {
  const { pics } = useStore('votd')
  const u = useSyncExternalStore(f => { subs.add(f); return () => { subs.delete(f) } }, () => (id && urls.get(id)) || '')
  useEffect(() => { want(id) }, [id])
  if (!id) return ''
  return u || (Array.isArray(pics) ? pics.find(p => p.id === id)?.th : '') || ''
}

async function open(f: File): Promise<{ im: CanvasImageSource; w: number; h: number; done: () => void } | null> {
  try { const b = await createImageBitmap(f, { imageOrientation: 'from-image' }); return { im: b, w: b.width, h: b.height, done: () => b.close() } } catch { /* Safari before 17, or an odd file: try an <img> */ }
  return new Promise(ok => {
    const u = URL.createObjectURL(f), g = new Image()
    g.onload = () => { ok({ im: g, w: g.naturalWidth, h: g.naturalHeight, done: () => URL.revokeObjectURL(u) }) }
    g.onerror = () => { URL.revokeObjectURL(u); ok(null) }
    g.src = u
  })
}
// put it in the files store; a phone that can't keep a Blob there keeps its bytes (as notes/db.ts does)
async function keep(id: string, b: Blob) {
  try { await step<void>('readwrite', t => { t.objectStore('files').put(b, id) }) } catch (e) {
    if ((e as Error)?.name === 'QuotaExceededError') throw e
    const raw = { buf: await b.arrayBuffer(), type: b.type, name: '' }
    await step<void>('readwrite', t => { t.objectStore('files').put(raw, id) })
  }
}
const drop = (id: string) => step<void>('readwrite', t => { t.objectStore('files').delete(id) }).catch(() => {})

// a picture from the phone: kept at most 1600 px wide or high, with a 96 px copy for its tile, and set behind the verse
export async function addPic(f: File): Promise<string | null> {
  const l = allPics()
  if (l.length >= MAX) { toast('Keep up to 7 pictures. Remove one first.'); return null }
  const im = await open(f)
  if (!im || !im.w || !im.h) { im?.done(); toast('That file is not a picture Verbo can open'); return null }
  const mk = (n: number) => {
    const k = Math.min(1, n / Math.max(im.w, im.h)), c = document.createElement('canvas')
    c.width = Math.max(1, Math.round(im.w * k)); c.height = Math.max(1, Math.round(im.h * k))
    c.getContext('2d')?.drawImage(im.im, 0, 0, c.width, c.height); return c
  }
  const c = mk(1600), t = mk(96); im.done()
  const b = await new Promise<Blob | null>(ok => c.toBlob(ok, 'image/jpeg', .86))
  if (!b) { toast('Could not use this picture. Try another one.'); return null }
  // how much to darken it so white words read: from how bright its brightest parts are
  let sh = .6
  try {
    const d = t.getContext('2d')!.getImageData(0, 0, t.width, t.height).data, L: number[] = []
    for (let i = 0; i < d.length; i += 4) L.push(.2126 * d[i] + .7152 * d[i + 1] + .0722 * d[i + 2])
    L.sort((a, z) => a - z)
    const p = L[Math.floor(L.length * .97)]
    sh = Math.min(.54, Math.max(.25, 1 - 118 / Math.max(p, 1)))
  } catch { /* keep .6 */ }
  const id = 'vp' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6)
  try { await keep(id, b) } catch { toast('Not enough space on this phone for this picture.'); return null }
  void navigator.storage?.persist?.().catch(() => false)
  const pic: VotdPic = { id, w: c.width, h: c.height, x: 50, y: 50, sh: Math.round(sh * 100) / 100, th: t.toDataURL('image/jpeg', .7) }
  if (!save([pic, ...allPics()], 'p:' + id)) { void drop(id); return null }
  toast('Your picture is set')
  return id
}

// take it out, with Undo; the picture itself goes a few seconds later, only if it wasn't put back
// gives back the Undo, for a drawer that lies over the message at the bottom
export function removePic(id: string): (() => void) | null {
  const l = allPics(), i = l.findIndex(p => p.id === id), p = l[i]
  if (!p) return null
  const n = l.filter(x => x.id !== id), bg = get('votd').bg
  if (!save(n, bg === 'p:' + id || !bg ? (n[0] ? 'p:' + n[0].id : 's:sea') : undefined)) return null
  setTimeout(() => { if (!allPics().some(x => x.id === id)) { forget(id); void drop(id) } }, 9000)
  const undo = () => { const m = allPics(); if (m.some(x => x.id === id)) return; m.splice(Math.min(i, m.length), 0, p); save(m, 'p:' + id) }
  toast('Picture removed', { label: 'Undo', go: undo })
  return undo
}

// where the picture sits in the card, in % as in background-position
export function movePic(id: string, x: number, y: number) {
  const cl = (n: number) => Math.round(Math.max(0, Math.min(100, n)) * 10) / 10
  save(allPics().map(p => p.id === id ? { ...p, x: cl(x), y: cl(y) } : p))
}
