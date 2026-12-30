import { useCallback, useEffect, useRef, useState } from 'react'
import type { Command } from 'prosemirror-state'
import type { Go } from '../App'
import { bookName, readRef } from '../lib/bible'
import { useStore } from '../lib/store'
import { Icon, type IconName } from '../ui/Icon'
import { Sheet } from '../ui/Sheet'
import { soon, toast } from '../ui/toast'
import { bin, blank, draft, finish, save, when, type Note } from './db'
import { list, mark, paint, quote, rule, start, style, type Now } from './editor'
import { locked } from './html'

type Ed = ReturnType<typeof start>
const STYLES = [['p', 'Body'], ['h1', 'Title'], ['h2', 'Heading'], ['h3', 'Subheading'], ['sm', 'Small']] as const
const HL = ['gold', 'green', 'blue', 'pink', 'purple']

export default function NotePage({ note, close, go }: { note: Note; close: () => void; go: Go }) {
  const [n0] = useState(note), cur = useRef(note), was = useRef(note.updatedAt), title = useRef(note.autoTitle ? '' : note.title), ed = useRef<Ed | null>(null), box = useRef<HTMLDivElement>(null)
  const [st, setSt] = useState<Now | null>(null), [status, setStatus] = useState(''), [panel, setPanel] = useState(false), [kb, setKb] = useState(false), [ask, setAsk] = useState(false), [lock, setLock] = useState(0)
  const dirty = useRef(false), timer = useRef(0), chain = useRef<Promise<unknown>>(Promise.resolve()), gone = useRef(false)

  const keep = useCallback((): Promise<boolean> => { // one save after the other
    clearTimeout(timer.current)
    if (!dirty.current || !ed.current || gone.current) return chain.current.then(() => !dirty.current)
    const h = ed.current.html()
    if (blank(title.current, h)) return Promise.resolve(true) // an emptied note is dealt with when it's closed
    const n = finish(cur.current, title.current, h); cur.current = n; dirty.current = false
    draft(n); setStatus('Saving…')
    const p = chain.current.then(() => save(n, was.current)).then(id => { was.current = n.updatedAt; if (id !== n.id) { cur.current = { ...n, id }; toast('This note was changed in another window. Your version is kept as a copy.') } if (!dirty.current) setStatus('Saved'); return true }, () => { dirty.current = true; setStatus('Not saved'); return false })
    chain.current = p
    return p
  }, [])
  const change = useCallback(() => { dirty.current = true; clearTimeout(timer.current); timer.current = window.setTimeout(() => void keep(), 500) }, [keep])

  useEffect(() => {
    const e = start(box.current!, n0.html ?? (n0.body ? n0.body.split('\n').map(l => { const p = document.createElement('p'); p.textContent = l; return p.outerHTML }).join('') : ''), 'Note', { change, state: setSt, tap: t => {
      const r = t.classList.contains('ref') ? readRef(t.dataset.r ?? t.textContent ?? '') : null
      if (r) void keep().then(() => go({ b: r.b, c: r.c, v: r.v ?? 1 }, !!r.v)); else soon(t.classList.contains('word') ? 'Word study' : t.classList.contains('ent') ? 'The page of a person or place' : 'This link')
    } })
    ed.current = e; setLock(locked(e.view.state.doc))
    const hide = () => { if (document.visibilityState === 'hidden') void keep() }, off = () => void keep()
    document.addEventListener('visibilitychange', hide); addEventListener('pagehide', off)
    return () => { document.removeEventListener('visibilitychange', hide); removeEventListener('pagehide', off); void keep(); clearTimeout(timer.current); ed.current = null; e.end() }
  }, [n0, change, keep, go])

  // the keyboard covers the page on a phone: the page takes the part that is still seen, so the tools stand right above the keys
  const page = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const V = visualViewport; if (!V) return
    const f = () => { const p = page.current; if (!p) return; const up = V.scale < 1.05 && innerHeight - V.height > 120; setKb(up); const r = p.parentElement!.getBoundingClientRect(); p.style.cssText = up ? `position:fixed;left:${r.left}px;right:auto;width:${r.width}px;top:${V.offsetTop}px;height:${V.height}px;z-index:40` : '' }
    V.addEventListener('resize', f); V.addEventListener('scroll', f); return () => { V.removeEventListener('resize', f); V.removeEventListener('scroll', f) }
  }, [])

  const leave = async () => {
    const h = ed.current?.html() ?? ''
    if (dirty.current && blank(title.current, h)) { dirty.current = false; gone.current = true; if (was.current) { await bin(n0.id, Date.now()); toast('The empty note was moved to Recently deleted', { label: 'Undo', go: () => void bin(n0.id, undefined) }) } return close() }
    if (await keep()) close(); else toast('Not saved. Your words are still here. Try again.')
  }
  const run = (c: Command) => ed.current?.run(c)
  const B = ({ n, ic, t, on, go: g, off }: { n: string; ic?: IconName; t?: React.ReactNode; on?: boolean; go: () => void; off?: boolean }) => <button type="button" aria-label={n} aria-pressed={on} disabled={off} onMouseDown={e => e.preventDefault()} onClick={g} className={`icb disabled:opacity-35 ${on ? 'bg-chip' : ''}`}>{ic ? <Icon n={ic} /> : t}</button>
  const d = when(n0), ref = n0.ref && n0.ref !== 'No passage' ? n0.ref : '', R = ref ? readRef(ref) : null, { ver } = useStore('prefs')
  return (
    <div ref={page} className="absolute inset-0 flex flex-col bg-bg">
      <header className="flex flex-none items-center gap-1 px-1.5 pt-[calc(6px+env(safe-area-inset-top))] pb-1">
        <button type="button" className="icb" aria-label="Back to Journal" onClick={leave}><Icon n="back" /></button>
        <div className="min-w-0 flex-1"><h1 className="font-serif text-[1.125rem] leading-tight font-semibold">{n0.kind === 'dev' ? 'Devotion' : 'Note'}</h1><p role="status" className="min-h-4 text-[.8125rem] text-muted">{status}</p></div>
        {status === 'Not saved' && <button type="button" className="btn bg-primary px-4! text-on-primary" onClick={() => void keep()}>Try again</button>}
        <button type="button" className="icb" aria-label="Delete note" onClick={() => setAsk(true)}><Icon n="trash" /></button>
      </header>
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain" onClick={e => { if (e.target === e.currentTarget) ed.current?.view.focus() }}>
        <div className="mx-auto max-w-170 px-5 pt-1 pb-[40vh]">
          {R && <button type="button" onClick={() => void keep().then(() => go({ b: R.b, c: R.c, v: R.v ?? 1 }, !!R.v))} className="mb-3 flex min-h-11 w-full items-center gap-2 rounded-[14px] bg-chip px-4 text-[.875rem] font-semibold"><Icon n="read" size={18} /><span className="flex-1">{bookName(R.b, ver)} {R.c}{R.v ? ':' + R.v : ''}</span>Open<Icon n="next" size={16} w={2} /></button>}
          {!!d && <p className="mb-1 text-[.8125rem] text-muted">{new Date(d).toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}</p>}
          <input defaultValue={title.current} aria-label="Title" placeholder={n0.autoTitle && n0.title ? n0.title : 'Title'} autoComplete="off" onChange={e => { title.current = e.target.value; change() }} onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); ed.current?.view.focus() } }} className="mb-2 w-full bg-transparent py-1 text-[1.3125rem] font-semibold outline-none placeholder:text-muted" />
          {lock > 0 && <p className="mb-3 rounded-[14px] bg-chip px-4 py-3 text-[.875rem]">{lock === 1 ? 'One part' : `${lock} parts`} of this note can’t be edited in the trial. It stays in the note, unchanged.</p>}
          <div ref={box} />
        </div>
      </div>
      <div className={`flex-none bg-surface shadow-[0_-6px_20px_rgba(0,0,0,.06)] ${kb ? '' : 'pb-[env(safe-area-inset-bottom)]'}`}>
        {panel && st && <div className="mx-auto flex max-w-170 flex-col gap-2 px-3 pt-3">
          <div role="group" aria-label="Style" className="flex gap-1 overflow-x-auto overflow-y-hidden">{STYLES.map(([k, t]) => <button key={k} type="button" aria-pressed={st.block === k && !st.list && !st.quote} onMouseDown={e => e.preventDefault()} onClick={() => run(style(k))} className={`btn flex-none px-3.5! ${st.block === k && !st.list && !st.quote ? 'bg-primary text-on-primary' : 'bg-chip'}`}>{t}</button>)}</div>
          <div role="group" aria-label="Format" className="flex flex-wrap items-center gap-1">
            {([['b', 'Bold', <b>B</b>], ['i', 'Italic', <i className="font-serif">I</i>], ['u', 'Underline', <u>U</u>], ['s', 'Strikethrough', <s>S</s>]] as const).map(([k, n, t]) => <B key={k} n={n} t={<span className="text-[1.0625rem]">{t}</span>} on={st[k]} go={() => run(mark(k))} />)}
            <B n="Quote" ic="quote" on={st.quote} go={() => run(quote)} /><B n="Divider" ic="minus" go={() => run(rule)} />
            {HL.map(c => <B key={c} n={`Highlight ${c}`} on={st.hl === c} t={<i className={`h-6 w-6 rounded-full border border-control hlc-${c}`} />} go={() => run(paint(st.hl === c ? '' : c))} />)}
          </div>
        </div>}
        <div role="toolbar" aria-label="Writing tools" className="mx-auto flex max-w-170 items-center justify-between px-2 py-1">
          <B n="Text format" t={<span className="font-serif text-[1.125rem] font-semibold">Aa</span>} on={panel} go={() => setPanel(!panel)} />
          <B n="Checklist" ic="tick" on={st?.list === 'chk'} go={() => run(list('chk'))} /><B n="Bulleted list" ic="bullets" on={st?.list === 'ul'} go={() => run(list('ul'))} /><B n="Numbered list" ic="numbers" on={st?.list === 'ol'} go={() => run(list('ol'))} />
          <B n="Undo" ic="undo" off={!st?.undo} go={() => run(ed.current!.undo)} /><B n="Redo" ic="redo" off={!st?.redo} go={() => run(ed.current!.redo)} />
          {kb ? <button type="button" className="btn border border-control px-4!" onMouseDown={e => e.preventDefault()} onClick={() => { (document.activeElement as HTMLElement)?.blur(); setPanel(false) }}>Done</button> : <button type="button" className="btn bg-primary px-4! text-on-primary" onClick={leave}>Close</button>}
        </div>
      </div>
      {ask && <Sheet title="Delete this note?" onClose={() => setAsk(false)}><div className="flex flex-col gap-3 text-[.9375rem]"><p>It’s deleted from the trial only. The note in the real Verbo stays.</p><button type="button" className="btn bg-primary text-on-primary" onClick={async () => { gone.current = true; dirty.current = false; await chain.current; if (was.current) { const id = cur.current.id; await bin(id, Date.now()); toast('Note deleted', { label: 'Undo', go: () => void bin(id, undefined) }) } close() }}>Delete note</button></div></Sheet>}
    </div>
  )
}
