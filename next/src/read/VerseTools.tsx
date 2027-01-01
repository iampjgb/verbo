import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { push } from '../lib/nav'
import { useStore } from '../lib/store'
import { Swipe } from '../menu/frame'
import { bin, draft, fresh, isDev, newId, save as keep, useNotes, type Note, type Row } from '../notes/db'
import { hap } from '../ui/hap'
import { toast } from '../ui/toast'
import { Low } from './low'
import { addTag, allTags, called, colorName, countTag, dots, favs, flipTag, hasTag, PAL, paint, paper, setMarks, type Tag } from './marks'

// The drawers behind the menu of a picked verse: Highlight colors, Tags and the quick note (hlpick, tags and qnote in the live app)
export const PILL = 'inline-flex items-center justify-center gap-[8px] rounded-full border border-control bg-surface px-[18px] text-center text-[.9375rem] font-semibold text-ink shadow-[0_1px_2px_rgba(0,0,0,.04)] active:opacity-70'
export const PRI = 'inline-flex items-center justify-center gap-[8px] rounded-full border border-primary bg-primary px-[18px] text-center text-[.9375rem] font-semibold text-on-primary shadow-p active:opacity-70'
const IN = 'min-h-[48px] w-full min-w-0 rounded-[14px] border border-line bg-surface px-[14px] text-[max(16px,min(1rem,25.6px))] leading-[normal] placeholder:text-hint'
const P = ({ children, className = '' }: { children: ReactNode; className?: string }) => <p className={`leading-[1.45] text-muted ${className}`}>{children}</p>
type Kind = 'colors' | 'tags' | 'note'
type Common = { refs: string[]; name: string; leaving: () => void; onClose: () => void }

export default function VerseTools({ kind, book, quote, note, ...p }: Common & { kind: Kind; book: string; quote: string; note: (x: Partial<Note>) => void }) {
  return kind === 'colors' ? <Colors {...p} /> : kind === 'tags' ? <Tags {...p} /> : <Quick {...p} book={book} quote={quote} note={note} />
}

function Colors({ refs, name, leaving, onClose }: Common) {
  const hl = useStore('hl'), M = useStore('marks'), dark = useStore('prefs').theme === 'dark', pal = paper(dark), F = favs(M), [edit, setEdit] = useState(false), [ed, setEd] = useState<string | null>(null), done = useRef<() => void>(null)
  const pick = (c: string) => { hap(); if (edit) return setEd(c); paint(refs, c); done.current?.() }
  const word = (v: string) => { const names = { ...M.names }; if (!ed) return; if (v.trim()) names[ed] = v.slice(0, 30); else delete names[ed]; setMarks({ names }) }
  const show = () => {
    if (!ed) return; hap(); const on = F.includes(ed)
    if (!on && F.length >= 5) return toast('The verse bar holds 5 colors. Turn one off first.')
    if (on && F.length <= 1) return toast('Keep at least one color in the verse bar')
    setMarks({ fav: on ? F.filter(c => c !== ed) : [...F, ed] })
  }
  return (
    <Low name="Highlight colors" max={90} body="px-[20px] pb-[24px]" leaving={leaving} onClose={onClose} shutRef={done}
      right={<button type="button" aria-pressed={edit} onClick={() => { hap(); setEd(edit ? null : ed ?? F[0]); setEdit(!edit) }} className={`${PILL} relative min-h-[40px] after:absolute after:inset-x-0 after:-inset-y-[3px] after:content-['']`}>{edit ? 'Done' : 'Edit'}</button>}>
      <P className="mb-[4px] text-[.875rem]">{edit ? 'Pick a color to name it or to show it in the verse bar.' : `Tap a color to highlight ${name}. A star marks the colors in the verse bar.`}</P>
      {PAL.map(([t, l]) => <section key={t}><h3 className="mt-[16px] mb-[8px] text-[.875rem] font-semibold text-muted">{t}</h3><div className="grid grid-cols-5 gap-x-[4px] gap-y-[8px]">{l.map(c => {
        const on = edit ? ed === c : refs.every(r => hl[r] === c), own = M.names[c]
        return <button key={c} type="button" aria-label={`${edit ? 'Edit' : 'Highlight'} ${called(M, c)}${own ? ` (${colorName(c)})` : ''}`} aria-pressed={on} onClick={() => pick(c)} className="flex min-h-[44px] flex-col items-center gap-[6px] py-[4px] active:opacity-70">
          <span className="relative block h-[44px] w-[44px] rounded-[22px]" style={{ background: pal[c], boxShadow: on ? '0 0 0 2px var(--surface),0 0 0 4px var(--ink)' : 'inset 0 0 0 1px rgba(0,0,0,.08)' }}>{F.includes(c) && <span aria-hidden="true" className="absolute -top-[5px] -right-[5px] h-[20px] w-[20px] rounded-[10px] bg-surface text-center text-[max(11px,.75rem)] leading-[20px] text-accent shadow-[0_1px_3px_rgba(0,0,0,.25)]">★</span>}</span>
          <span className={`max-w-full text-center text-[max(11px,.75rem)] leading-[1.25] wrap-anywhere ${own ? 'text-ink2' : 'text-muted'}`}>{own || (edit ? colorName(c) : 'Add name')}</span>
        </button>
      })}</div></section>)}
      {edit && ed && <div className="card mt-[18px] flex flex-col gap-[10px] p-[14px]">
        <div className="flex items-center gap-[12px]"><span className="block h-[44px] w-[44px] flex-none rounded-[22px]" style={{ background: pal[ed] }} /><input type="text" maxLength={30} enterKeyHint="done" aria-label={`Name for ${colorName(ed)} highlights`} placeholder="Name, for example Promises" value={M.names[ed] ?? ''} onChange={e => word(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); word((M.names[ed] ?? '').trim()); e.currentTarget.blur() } }} className={IN} /></div>
        <button type="button" role="switch" aria-checked={F.includes(ed)} onClick={show} className="flex min-h-[48px] items-center gap-[12px] text-[.9375rem] active:opacity-70"><span className="flex-1 text-left">Show in the verse bar</span><span aria-hidden="true" className={`relative h-[28px] w-[46px] flex-none rounded-[14px] transition-colors duration-160 ${F.includes(ed) ? 'bg-primary' : 'bg-line shadow-[inset_0_0_0_1px_var(--control)]'}`}><i className={`absolute top-[3px] left-[3px] h-[22px] w-[22px] rounded-[11px] bg-white shadow-[0_1px_3px_rgba(0,0,0,.3)] transition-transform duration-160 ${F.includes(ed) ? 'translate-x-[18px]' : ''}`} /></span></button>
        <p className="text-[.8125rem] leading-[1.4] text-muted">{`${F.length} of 5 colors are in the verse bar.`}</p>
      </div>}
      <P className="mt-[18px] text-[.8125rem]">Each color has a darker match for dark mode, so the words stay easy to read.</P>
    </Low>
  )
}

function Tags({ refs, name, leaving, onClose }: Common) {
  const hl = useStore('hl'), M = useStore('marks'), dark = useStore('prefs').theme === 'dark', { rows } = useNotes(), L = allTags(M, rows), [v, setV] = useState(''), done = useRef<() => void>(null)
  const put = () => { const t = v.trim(); if (addTag(refs, v, rows)) { setV(''); toast(`Tagged ${name} ${t}`) } }
  return (
    <Low name={`Tags on ${name}`} max={90} body="px-[20px] pb-[24px]" leaving={leaving} onClose={onClose} shutRef={done}>
      <P className="mb-[6px] text-[.875rem]">A tag with a color also highlights the verse. A tag without a color just sorts it.</P>
      {!L.length && <p className="my-[16px] text-[.9375rem] leading-[1.5] text-muted">No tags yet. Add one below, or name a highlight color with More in the verse bar.</p>}
      <div role="group" aria-label="Tags">{L.map(t => {
        const on = refs.every(r => hasTag(r, t, hl, M)), row = (
          <button type="button" role="checkbox" aria-checked={on} onClick={() => { hap(); flipTag(refs, t) }} className="flex min-h-[52px] w-full items-center gap-[12px] py-[6px] text-[1rem] active:opacity-70">
            {t.color ? <span aria-hidden="true" className={`h-[22px] w-[22px] flex-none rounded-[11px] shadow-[inset_0_0_0_1px_rgba(0,0,0,.08)] ${dark ? '' : 'border border-muted'}`} style={{ background: dots(dark)[t.color] }} /> : <TagIcon />}
            <span className="min-w-0 flex-1 text-left wrap-anywhere">{t.name}<span className="text-[.8125rem] text-muted"> · {countTag(t, hl, M, rows)}</span></span>
            <span aria-hidden="true" className={`flex h-[26px] w-[26px] flex-none items-center justify-center rounded-[7px] border-2 ${on ? 'border-primary bg-primary text-on-primary' : 'border-muted text-transparent'}`}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 5 5 9-10" /></svg></span>
          </button>)
        return t.color ? <div key={t.id}>{row}</div> : <Swipe key={t.id} flat name="Delete" go={() => void drop(t, rows)}>{row}</Swipe>
      })}</div>
      <div className="mt-[14px] flex gap-[8px]"><input type="text" maxLength={30} enterKeyHint="done" aria-label="New tag" placeholder="New tag, for example Journeys" value={v} onChange={e => setV(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); put() } }} className={`${IN} flex-1`} /><button type="button" onClick={put} className={`${PILL} min-h-[48px]`}>Add</button></div>
      <button type="button" onClick={() => done.current?.()} className={`${PRI} mt-[14px] min-h-[48px] w-full`}>Done</button>
    </Low>
  )
}
const TagIcon = () => <svg width="22" height="22" viewBox="1.5 1.5 21 21" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="flex-none text-muted"><path d="M3.500 11.200V5A1.500 1.500 0 0 1 5 3.500h6.200a2 2 0 0 1 1.400.6l7.300 7.300a2 2 0 0 1 0 2.800l-5.700 5.700a2 2 0 0 1-2.800 0L4.100 12.600a2 2 0 0 1-.6-1.400Z" /><path d="M8 8h.01" strokeWidth="2.8" /></svg>
// a tag without a color, taken off every verse and every note. Undo puts it back where it was
async function drop(t: Tag, rows: Row[] | null) {
  const { get } = await import('../lib/store'), low = t.name.toLowerCase(), is = (x: unknown) => String(x ?? '').trim().toLowerCase() === low, m = get('marks'), had = (rows ?? []).filter(r => !r.gone && r.n.tags?.some(is))
  const swap = async (r: Row, tags: string[]) => { const { allRows } = await import('../notes/db'), now = allRows().find(x => x.id === r.id); if (now && !now.gone) await keep({ ...now.n, tags, updatedAt: Date.now() }, now.n.updatedAt) }
  setMarks({ list: m.list.filter(x => !is(x)), tags: Object.fromEntries(Object.entries(m.tags).map(([k, l]) => [k, l.filter(x => x !== t.id)] as const).filter(e => e[1].length)) })
  try { for (const r of had) await swap(r, r.n.tags!.filter(x => !is(x))) } catch { toast('Could not take the tag off your notes. Your phone may be full.'); return }
  toast(`Deleted the tag “${t.name}”`, { label: 'Undo', go: () => {
    const n = get('marks'), tags = { ...n.tags }; for (const [k, l] of Object.entries(m.tags)) if (l.includes(t.id) && !tags[k]?.includes(t.id)) tags[k] = [...tags[k] ?? [], t.id]
    setMarks({ list: m.list.some(is) && !n.list.some(is) ? [...n.list, m.list.find(is)!] : n.list, tags }); void (async () => { for (const r of had) await swap(r, r.n.tags!) })().catch(() => toast('Could not put the tag back on your notes. Your phone may be full.'))
  } })
}

// ---------- a quick note: a few lines that are saved as you type
const plain = (n: Note) => /^(<p>([^<]|<br>)*<\/p>)*$/.test(n.html ?? '')
const esc = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
type QuickP = Common & { book: string; quote: string; note: (x: Partial<Note>) => void }
function Quick(p: QuickP) {
  const { rows, failed } = useNotes(), had = rows?.find(r => !r.gone && r.n.ref === p.name && !isDev(r.n) && !r.n.work), [first, setFirst] = useState<{ n: Note; saved: boolean } | null>(null), out = !!had && !first && !plain(had.n)
  useEffect(() => { // a note with more than plain lines opens in the editor
    if (failed) { toast('Your notes couldn’t be read. Try again.'); p.onClose() } else if (out) { p.onClose(); push('note-' + had!.id) }
    else if (rows && !first) setFirst(had ? { n: had.n, saved: true } : { n: fresh({ id: newId(), ref: p.name, book: p.book, method: 'Verse note', kind: 'verse' }), saved: false })
  }, [rows, failed])
  return first && <QuickNote {...p} first={first.n} saved={first.saved} />
}
export function QuickNote({ name, quote, note, onClose, first, saved }: QuickP & { first: Note; saved: boolean }) {
  const box = useRef<HTMLTextAreaElement>(null), n = useRef(first), at = useRef<number | undefined>(saved ? first.updatedAt : undefined), here = useRef(saved), gone = useRef(false), line = useRef<Promise<unknown>>(Promise.resolve()), t = useRef(0), full = useRef(false), done = useRef<() => void>(null), over = useRef(false)
  const [say, setSay] = useState(''), [tags, setTags] = useState(first.tags ?? []), [typing, setTyping] = useState(false), tag = useRef<HTMLInputElement>(null)
  useEffect(() => { const f = setTimeout(() => box.current?.focus(), 280); return () => clearTimeout(f) }, [])
  useEffect(() => { if (typing) tag.current?.focus({ preventScroll: true }) }, [typing])
  const made = (): Note | null => {
    const text = (box.current?.value ?? n.current.body).replace(/\s+$/, ''); if (!text.trim()) return null
    const own = n.current.autoTitle ? '' : n.current.title.trim(), now = Date.now()
    return { ...n.current, body: text, html: text.split('\n').map(l => `<p>${l ? esc(l) : '<br>'}</p>`).join(''), title: own || text.split('\n')[0].slice(0, 60), autoTitle: !own, when: 'Just now', updatedAt: now, createdAt: n.current.createdAt ?? now }
  }
  const save = useCallback(() => {
    clearTimeout(t.current); const m = made()
    if (!m) { if (here.current && !gone.current) { gone.current = true; line.current = line.current.then(() => bin(n.current.id, Date.now())).catch(() => setSay('Not saved')) } setSay(''); return line.current }
    if (here.current && !gone.current && m.body === n.current.body && JSON.stringify(m.tags) === JSON.stringify(first.tags) && n.current === first) { setSay(''); return line.current } // nothing was changed
    n.current = m; here.current = true; gone.current = false; setSay('Saving…')
    return line.current = line.current.then(() => keep(m, at.current)).then(id => { if (id !== m.id) n.current = { ...n.current, id }; at.current = m.updatedAt; if (n.current.updatedAt === m.updatedAt) setSay('Saved') }).catch(() => setSay('Not saved'))
  }, [])
  const type = () => { setSay('Saving…'); clearTimeout(t.current); t.current = window.setTimeout(save, 500); const m = made(); if (m) draft(m) }
  const setT = (l: string[]) => { n.current = { ...n.current, tags: l }; setTags(l); if (made()) void save() }
  const add = (v: string) => { const x = v.trim().replace(/\s+/g, ' ').slice(0, 30); setTyping(false); if (x) setT([...tags.filter(q => q.toLowerCase() !== x.toLowerCase()), x]) }
  // however it is closed, what was typed is saved
  const leave = () => {
    if (over.current) return; over.current = true
    const was = gone.current; void save(); if (gone.current && (was || saved || at.current)) toast('Empty note moved to Recently deleted', { label: 'Undo', go: () => { void line.current.then(() => keep({ ...(saved && first.body.length > n.current.body.length * 2 ? first : n.current), updatedAt: Date.now() }, at.current)).then(() => toast('Note restored')).catch(() => toast('Could not restore the note. Your phone may be full.')) } })
  }
  const end = () => { onClose(); if (full.current) void line.current.then(() => { if (here.current && !gone.current) push('note-' + n.current.id); else note({ ...n.current, body: '', html: '' }) }) }
  return (
    <Low name={`Note on ${name}`} max={90} closeable={false} shutRef={done} leaving={leave} onClose={end} body="px-[20px] pb-[24px]"
      right={<span role="status" className="mr-[8px] min-w-[60px] text-right text-[.8125rem] font-semibold text-ok">{say}</span>}>
      <div className="flex flex-col gap-[12px] pb-[20px]">
        {quote && <p tabIndex={0} className="max-h-[calc(min(32vh,232px)+24px)] flex-none overflow-y-auto overscroll-contain rounded-[12px] bg-chip px-[14px] py-[12px] font-serif text-[.9375rem] leading-[1.55] text-ink2">{quote}</p>}
        <textarea ref={box} defaultValue={first.body} onInput={type} aria-label="Your note" placeholder="Write a note…" className="block min-h-[120px] w-full resize-y rounded-[14px] bg-chip px-[14px] py-[12px] text-[max(16px,min(1rem,25.6px))] leading-[1.5] placeholder:text-hint" />
        <div className="flex flex-wrap items-center gap-[6px]">
          {tags.map(x => <button key={x} type="button" aria-label={`Remove tag ${x}`} onClick={() => setT(tags.filter(q => q !== x))} className="min-h-[44px] flex-none rounded-full border border-primary bg-primary px-[16px] text-center text-[.875rem] font-semibold whitespace-nowrap text-on-primary active:opacity-70">{x}<Small d="M18 6 6 18M6 6l12 12" /></button>)}
          {typing ? <input ref={tag} type="text" autoComplete="off" enterKeyHint="done" maxLength={30} aria-label="New tag" placeholder="Tag name" onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); add(e.currentTarget.value) } }} onBlur={e => add(e.target.value)} className="h-[44px] w-[160px] rounded-[18px] bg-chip px-[14px] text-[max(16px,min(1rem,25.6px))] placeholder:text-hint" />
            : <button type="button" onClick={() => setTyping(true)} className="min-h-[44px] flex-none rounded-full border border-control bg-surface px-[16px] text-center text-[.875rem] font-medium whitespace-nowrap text-ink2 active:opacity-70"><Small d="M12 5v14M5 12h14" />Tag</button>}
        </div>
        <div className="flex gap-[10px]"><button type="button" onClick={() => { full.current = true; done.current?.() }} className={`${PILL} min-h-[44px] flex-1`}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="flex-none tl:[zoom:1.15] txl:[zoom:1.3]"><rect x="4" y="4" width="16" height="16" rx="3" /><path d="M4 9h16M9 9v11" /></svg>Full note</button><button type="button" onClick={() => done.current?.()} className={`${PRI} min-h-[44px] flex-1`}>Done</button></div>
        <p className="text-center text-[max(11px,.78125rem)] text-muted">Full note opens the editor with templates, photos and links.</p>
      </div>
    </Low>
  )
}
const Small = ({ d }: { d: string }) => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="inline align-baseline tl:[zoom:1.15] txl:[zoom:1.3]"><path d={d} /></svg>
