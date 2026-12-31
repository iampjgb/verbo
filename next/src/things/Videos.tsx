import { useEffect, useMemo, useRef, useState } from 'react'
import type { Go } from '../App'
import { push } from '../lib/nav'
import { get, put, saveFailed, useStore, type Video } from '../lib/store'
import { Page } from '../library/parts'
import { Pill, Swipe } from '../menu/frame'
import { file, step } from '../notes/db'
import { sizeOf } from '../notes/editor'
import { readRefs, refLabel } from '../search/refs'
import { Sheet } from '../ui/Sheet'
import { toast } from '../ui/toast'
import { film, useMine, type Own } from './mine'

// Videos of the person's own, as in the live app (vdGet, vdRow, vdSave, vdMount): a file of the phone, a YouTube link or a link to a video file,
// with a title and a verse. The list is the live app's verbo-videos (the store's videos); a file is in vnext-lib's files store under the same id.
// Videos in notes show in the same list and open the same page. library/media/v/<id> plays one
type Row = Video & { n?: Own }
const ID = /^[\w-]{1,64}$/
// a link the person pasted: a YouTube video with where it starts, or a web address that ends in a video file (vdLink)
export function link(q0: string): { k: 'yt'; yt: string; st: number } | { k: 'url'; url: string } | null {
  let q = String(q0 || '').trim(); if (!q) return null; if (!/^https?:\/\//i.test(q)) q = 'https://' + q
  let u: URL; try { u = new URL(q) } catch { return null }
  const h = u.hostname.replace(/^(www|m|music)\./, ''), p = u.pathname.split('/').filter(Boolean); let id = ''
  if (h === 'youtu.be') id = p[0] ?? ''; else if (h === 'youtube.com' || h === 'youtube-nocookie.com') id = u.searchParams.get('v') || (/^(shorts|live|embed|v)$/.test(p[0] || '') ? p[1] ?? '' : '')
  if (id) { if (!/^[\w-]{11}$/.test(id)) return null; const t = String(u.searchParams.get('t') || u.searchParams.get('start') || ''), m = /^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s?)?$/.exec(t); return { k: 'yt', yt: id, st: m ? (+m[1] || 0) * 3600 + (+m[2] || 0) * 60 + (+m[3] || 0) : 0 } }
  if (/\.(mp4|m4v|mov|webm|m3u8)$/i.test(u.pathname)) { u.protocol = 'https:'; return { k: 'url', url: u.href } }
  return null
}
const save = (list: Video[]) => { put('videos', { list }); if (!saveFailed()) return true; toast('Could not save. Your phone may be full.'); return false }
const keepFile = (id: string, f: Blob) => step<void>('readwrite', t => { t.objectStore('files').put(f, id) })
const dropFile = (id: string) => step<void>('readwrite', t => { t.objectStore('files').delete(id) }).catch(() => {})
const ofNote = (x: Own): Row => ({ id: 'n-' + x.id, f: x.id, k: 'file', t: film(x), ref: x.n.ref && x.n.ref !== 'No passage' ? x.n.ref : '', at: x.n.updatedAt || x.n.createdAt || 0, n: x })
function useAllVideos(): Row[] {
  const own = useStore('videos').list, { M } = useMine()
  return useMemo(() => [...own.filter(v => ID.test(v.id)), ...(M?.vid ?? []).map(ofNote)].sort((a, b) => (b.at || 0) - (a.at || 0)), [own, M])
}
const clock = (n0?: number) => { const n = Math.round(n0 || 0); if (!n) return ''; const h = Math.floor(n / 3600), m = Math.floor(n % 3600 / 60), s = String(n % 60).padStart(2, '0'); return h ? `${h}:${String(m).padStart(2, '0')}:${s}` : `${m}:${s}` }
const where = (v: Row) => (v.n ? `In the note “${v.n.t}”` : v.k === 'yt' ? 'YouTube · needs internet' : v.k === 'url' ? 'Link · needs internet' : 'On this phone' + (v.sz ? ' · ' + sizeOf(v.sz) : '')) + (v.ref ? ' · ' + v.ref : '')
const thumb = (v: Row) => v.th || (v.k === 'yt' ? `https://i.ytimg.com/vi/${v.yt}/mqdefault.jpg` : '')

function remove(v: Video, back?: () => void) {
  const old = get('videos').list; if (!save(old.filter(x => x.id !== v.id))) return; back?.()
  if (v.k === 'file') setTimeout(() => { if (!get('videos').list.some(x => x.id === v.id)) void dropFile(v.id) }, 9000)
  toast(`Removed “${v.t}”`, { label: 'Undo', go: () => { const l = get('videos').list; if (!l.some(x => x.id === v.id)) save([...l, v].sort((a, b) => (b.at || 0) - (a.at || 0))) } })
}

// ---------- the Videos part of Media
export function Videos() {
  const all = useAllVideos(), [edit, setEdit] = useState<Video | null | undefined>(undefined)
  return <>
    <Pill className="mt-[14px] mb-[12px] w-full max-w-none" go={() => setEdit(null)}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>Add a video</Pill>
    <ul className="flex flex-col gap-[12px]">{all.map(v => { const s = where(v), th = thumb(v), bd = v.k === 'yt' ? 'YouTube' : clock(v.dur)
      const card = <button type="button" aria-label={`Play ${v.t || 'video'}. ${s}`} onClick={() => push('library/media/v/' + v.id)} className="card block w-full overflow-hidden text-left text-ink active:opacity-70">
        <span className="relative block aspect-video overflow-hidden bg-[linear-gradient(150deg,#7d7f78,#3b3c38)]">{th && <img src={th} alt="" loading="lazy" className="pic block h-full w-full object-cover" />}
          <span aria-hidden="true" className="absolute top-1/2 left-1/2 flex h-[50px] w-[50px] -translate-1/2 items-center justify-center rounded-full bg-black/64 text-white"><svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5z" /></svg></span>
          {bd && <i className="absolute right-[8px] bottom-[8px] rounded-[6px] bg-black/74 px-[7px] py-[3px] font-sans text-[max(11px,.75rem)] font-semibold text-white not-italic">{bd}</i>}</span>
        <span className="block px-[14px] pt-[11px] pb-[13px]"><b className="block text-[.96875rem] leading-[1.35] font-semibold [overflow-wrap:anywhere]">{v.t || 'Video'}</b><small className="mt-[2px] block text-[.8125rem] leading-[1.4] text-muted">{s}</small></span></button>
      return <li key={v.id}>{v.n ? card : <Swipe name="Delete" go={() => remove(v)}>{card}</Swipe>}</li> })}</ul>
    {!all.length && <p className="mx-[4px] my-[18px] leading-[1.5] text-muted">No videos yet. Add one from your phone, or paste a YouTube link. Videos in your notes show here too.</p>}
    {edit !== undefined && <AddVideo v={edit} onClose={() => setEdit(undefined)} />}
  </>
}

// ---------- Add a video, or Edit video (title and verse only)
const FIELD = 'min-h-[50px] w-full rounded-[14px] border-[1.5px] border-control bg-surface px-[14px] font-sans text-[max(16px,1.0625rem)] font-medium text-ink outline-none placeholder:text-hint focus-visible:outline-3 focus-visible:outline-accent'
function peek(f: File): Promise<{ dur: number; th: string }> { // its length and a small picture from it (vdPeek)
  return new Promise(ok => {
    const v = document.createElement('video'), u = URL.createObjectURL(f), o = { dur: 0, th: '' }; let d = 0
    const end = () => { if (d) return; d = 1; URL.revokeObjectURL(u); v.removeAttribute('src'); ok(o) }; setTimeout(end, 5000)
    v.muted = true; v.playsInline = true; v.preload = 'auto'; v.onerror = end
    v.onloadedmetadata = () => { if (isFinite(v.duration)) o.dur = Math.round(v.duration); try { v.currentTime = Math.min(1.5, (v.duration || 2) / 3) } catch { end() } }
    v.onseeked = () => setTimeout(() => { try { const w = 320, h = Math.round(w * v.videoHeight / v.videoWidth) || 180, c = document.createElement('canvas'); c.width = w; c.height = Math.min(h, 400); const x = c.getContext('2d')!; x.drawImage(v, 0, 0, w, h); const q = x.getImageData(0, 0, w, c.height).data; let lo = 255, hi = 0; for (let k = 0; k < q.length; k += 404) { lo = Math.min(lo, q[k]); hi = Math.max(hi, q[k]) } const t = c.toDataURL('image/jpeg', .55); if (hi - lo > 24 && t.length < 60000) o.th = t } catch { /* no picture */ } end() }, 250)
    v.src = u
  })
}
export function AddVideo({ v, onClose }: { v: Video | null; onClose: () => void }) {
  const [u, setU] = useState(''), [t, setT] = useState(v?.t ?? ''), [r, setR] = useState(v?.ref ?? ''), [f, setF] = useState<File | null>(null), [err, setErr] = useState(''), [busy, setBusy] = useState(false), pick = useRef<HTMLInputElement>(null), asked = useRef('')
  const L = link(u), title = v ? 'Edit video' : 'Add a video'
  const typed = (q: string) => { setU(q); setErr(''); const x = link(q); if (!x || x.k !== 'yt' || asked.current === x.yt) return; asked.current = x.yt // the title YouTube gives, when none is typed
    fetch('https://www.youtube.com/oembed?format=json&url=' + encodeURIComponent('https://www.youtube.com/watch?v=' + x.yt)).then(r => r.ok ? r.json() : null).then((j: { title?: string } | null) => { if (j?.title) setT(t0 => t0 || String(j.title).slice(0, 120)) }).catch(() => {}) }
  const chose = async (x: File) => {
    setErr(''); if (!/^video\//.test(x.type) && !/\.(mp4|m4v|mov|webm)$/i.test(x.name)) return setErr('That is not a video.')
    if (x.size > 500 * 1048576) return setErr(`This video is ${sizeOf(x.size)}. Verbo takes videos up to 500 MB.`)
    let free = 0; try { const e = await navigator.storage.estimate(); free = (e.quota ?? 0) - (e.usage ?? 0) } catch { /* not known */ }
    if (free && x.size > free * .95) return setErr(`There is not enough space on this phone for ${sizeOf(x.size)}.`)
    const nm = x.name.replace(/\.\w{2,4}$/, '').replace(/[_-]+/g, ' ').trim(); setF(x); setT(t0 => t0 || (/^(img|vid|mov|dsc|trim|video|image)?[ .\d]*$/i.test(nm) ? '' : nm))
  }
  const done = async () => {
    if (busy) return; const tt = t.replace(/\s+/g, ' ').trim(), rq = r.trim(); let ref = ''
    if (rq) { const h = readRefs(rq).refs[0]; if (!h || h.heb) return setErr('I could not read that verse. Try it like John 3:16.'); ref = refLabel(h) }
    const list = get('videos').list
    if (v) { if (save(list.map(x => x.id === v.id ? { ...x, t: tt || x.t, ref } : x))) { onClose(); toast('Saved') } return }
    const id = 'v' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); let nv: Video
    if (f) { setBusy(true); const pk = await peek(f); try { await keepFile(id, f) } catch { setBusy(false); return setErr('There is not enough space on this phone to save this video.') } try { await navigator.storage.persist() } catch { /* asked */ } nv = { id, k: 'file', t: tt || 'My video', ref, sz: f.size, at: Date.now(), ...pk } }
    else { if (!L) return setErr(u.trim() ? 'Paste a YouTube link, or a link that ends in .mp4 or .mov.' : 'Choose a video or paste a link first.'); nv = { id, t: tt || (L.k === 'yt' ? 'YouTube video' : 'Video'), ref, at: Date.now(), ...L } }
    if (!save([nv, ...get('videos').list])) { if (f) void dropFile(id); setBusy(false); return }
    onClose(); toast(`Added “${nv.t}”`)
  }
  const hint = v ? '' : f ? f.size > 100 * 1048576 ? 'Backups leave out videos over 100 MB, so keep the original too.' : 'It plays without internet and goes in your backups.' : L?.k === 'url' ? 'It plays inside Verbo but needs internet. The website can see that you watched it.' : 'A YouTube video plays inside Verbo but needs internet. YouTube can see that you watched it.'
  return (
    <Sheet title={title} onClose={onClose}>
      <div className="flex flex-col gap-[12px] pt-[4px]">
        {!v && (f ? <div className="flex items-center gap-[8px] rounded-[14px] bg-chip py-[8px] pr-[4px] pl-[14px]"><span className="min-w-0 flex-1"><b className="block truncate text-[.9375rem] font-semibold">{f.name}</b><small className="text-[.8125rem] text-muted">{sizeOf(f.size)} will be saved on this phone</small></span><button type="button" className="icb" aria-label="Choose another" onClick={() => setF(null)}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" /></svg></button></div>
          : <><Pill className="w-full max-w-none" go={() => pick.current?.click()}>Choose from this phone</Pill>
            <p className="text-center text-[.84375rem] text-muted">or paste a link</p>
            <input type="url" aria-label="Video link" placeholder="YouTube or video link" autoComplete="off" autoCapitalize="off" spellCheck={false} value={u} onChange={e => typed(e.target.value)} className={FIELD} /></>)}
        <input type="text" aria-label="Title" placeholder="Title" maxLength={120} autoComplete="off" value={t} onChange={e => { setT(e.target.value); setErr('') }} className={FIELD} />
        <input type="text" aria-label="Verse, optional" placeholder="Verse, like John 3:16 (optional)" maxLength={60} autoComplete="off" value={r} onChange={e => { setR(e.target.value); setErr('') }} className={FIELD} />
        {err && <p role="alert" className="text-[.875rem] text-danger">{err}</p>}
        {hint && <p className="text-[max(11px,.78125rem)] leading-[1.45] text-muted">{hint}</p>}
        <Pill pri className="w-full max-w-none" off={busy} go={() => void done()}>{busy ? 'Saving…' : v ? 'Save' : 'Add'}</Pill>
        <input ref={pick} type="file" accept="video/*" hidden aria-label="Choose a video" onChange={e => { const x = e.target.files?.[0]; e.target.value = ''; if (x) void chose(x) }} />
      </div>
    </Sheet>
  )
}

// ---------- one video: library/media/v/<id> (the live app's vplay)
export function VideoPage({ id, back, go }: { id: string; back: () => void; go: Go }) {
  const all = useAllVideos(), v = all.find(x => x.id === id), [err, setErr] = useState(''), [url, setUrl] = useState(''), [edit, setEdit] = useState(false), [online, setOnline] = useState(navigator.onLine)
  useEffect(() => { const f = () => setOnline(navigator.onLine); addEventListener('online', f); addEventListener('offline', f); return () => { removeEventListener('online', f); removeEventListener('offline', f) } }, [])
  const fid = v ? v.n ? v.n.id : v.k === 'file' ? v.id : '' : ''
  useEffect(() => { // the file, while the page is shown
    if (!fid) return; let u = '', live = true; setErr('')
    file(fid).then(b => { if (!live) return; if (b instanceof Blob) { u = URL.createObjectURL(b); setUrl(u) } else setErr('This video is not on this phone.') }, () => { if (live) setErr('This video could not be opened.') })
    return () => { live = false; if (u) URL.revokeObjectURL(u); setUrl('') }
  }, [fid])
  useEffect(() => { // YouTube says when it won't play a video here
    if (v?.k !== 'yt') return; const f = (e: MessageEvent) => { if (e.origin !== 'https://www.youtube-nocookie.com') return; let d: { event?: string; info?: unknown }; try { d = JSON.parse(e.data) } catch { return } if (d?.event === 'onError') setErr(e0 => e0 || ([100, 2, 5].includes(Number(d.info)) ? 'YouTube can’t find this video. It may be private or removed.' : 'YouTube will not play this video here. Its owner may only allow it on YouTube, or it was removed. Try Open in YouTube.')) }
    addEventListener('message', f); return () => removeEventListener('message', f)
  }, [v?.k])
  const h = v?.ref ? readRefs(v.ref).refs[0] : undefined, out = v?.k === 'yt' ? `https://www.youtube.com/watch?v=${v.yt}${v.st ? '&t=' + v.st : ''}` : v?.k === 'url' ? v.url : ''
  const msg = err || (v?.k === 'yt' && !online ? 'YouTube videos need internet. Connect, then open this again.' : '')
  const row = 'flex min-h-[52px] w-full items-center justify-between px-[14px] text-left text-[.96875rem] font-medium active:opacity-70'
  return (
    <Page id={'video:' + id} title="Video" back={back} gap="gap-[14px]">
      {!v ? <p className="text-muted">This video was removed.</p> : <>
        <div className="aspect-video flex-none overflow-hidden rounded-[16px] bg-black">
          {v.k === 'yt' ? online && <iframe title={v.t || 'YouTube video'} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" className="block h-full w-full border-0"
            src={`https://www.youtube-nocookie.com/embed/${v.yt}?playsinline=1&rel=0&enablejsapi=1&origin=${encodeURIComponent(location.origin)}${v.st ? '&start=' + v.st : ''}`}
            onLoad={e => { try { e.currentTarget.contentWindow?.postMessage(JSON.stringify({ event: 'listening', id: v.id, channel: 'widget' }), 'https://www.youtube-nocookie.com') } catch { /* it says nothing then */ } }} />
            : (v.k === 'url' || url) && <video key={v.id} src={v.k === 'url' ? v.url : url + (v.th ? '' : '#t=0.1')} poster={v.th || undefined} controls playsInline preload="metadata" className="block h-full w-full object-contain" onError={() => setErr(e0 => e0 || (v.k === 'url' ? 'This link did not play. Check your internet, or open it outside Verbo.' : 'This phone can’t play this kind of video.'))} />}
        </div>
        {msg && <p role="status" className="rounded-[12px] bg-tint px-[14px] py-[12px] text-[.90625rem] leading-[1.45]">{msg}</p>}
        <h3 className="font-serif text-[calc(21px*var(--tb))] leading-[1.3] font-semibold [overflow-wrap:anywhere]">{v.t || 'Video'}</h3>
        <p className="-mt-[8px] text-[.84375rem] text-muted">{where(v)}</p>
        <div className="flex flex-wrap gap-[8px]">
          {h && <Pill pri go={() => go({ b: h.b, c: h.c, v: h.v ?? 1 }, !!h.v)}>Read {v.ref}</Pill>}
          {v.n && <Pill go={() => push('note-' + v.n!.n.id)}>Open the note</Pill>}
          {out && <a className="inline-flex min-h-[44px] items-center rounded-full border border-control bg-surface px-[18px] text-[.9375rem] font-semibold text-ink no-underline active:opacity-70" href={out} target="_blank" rel="noopener noreferrer">{v.k === 'yt' ? 'Open in YouTube' : 'Open the link'}</a>}
        </div>
        {!v.n && <div className="card overflow-hidden">
          <button type="button" className={row} onClick={() => setEdit(true)}><span>Edit title and verse</span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="text-muted"><path d="m9 6 6 6-6 6" /></svg></button>
          <button type="button" className={`${row} line-t text-danger`} onClick={() => remove(v, back)}><span>Remove this video</span></button>
        </div>}
        {edit && <AddVideo v={v} onClose={() => setEdit(false)} />}
      </>}
    </Page>
  )
}
