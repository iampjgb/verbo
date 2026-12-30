import { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react'
import { LANG, VERSIONS, bookName, textFile, type Text } from '../lib/bible'
import { isBad, retry, useData } from '../lib/data'
import { useStore } from '../lib/store'
import { Icon } from '../ui/Icon'
import { Sheet } from '../ui/Sheet'
import { Toast } from '../ui/toast'
import { add, at, dueToday, find, inDays, name, spanName, useVerses, when, type Span } from './core'
import { Glyph } from './parts'
import { COUNTS, KNOWN, inText, index, prepare, suggest } from './refs'
import { practice } from './session'

const HELP = 'No verse found yet. Try John 3:16, or a few words of the verse.'
export function AddSheet({ onClose }: { onClose: () => void }) {
  const l = useVerses(), [ver, setVer] = useState(useStore('prefs').ver), [q, setQ] = useState(''), dq = useDeferredValue(q), [err, setErr] = useState(''), [busy, setBusy] = useState(''), [tick, setTick] = useState(0), box = useRef<HTMLInputElement>(null), C = useData(COUNTS)
  const G = useMemo(() => suggest(dq, w => inText(ver, w)), [dq, ver, tick, C]), typed = !!q.trim(), I = index(ver)
  // the words of the whole Bible are only read when words are looked for
  useEffect(() => { if (!G.words || (G.books.length && !G.words.includes(' ')) || G.words.length < 3 || I.done) return; let on = true; void prepare(ver, () => { if (on) setTick(t => t + 1) }); return () => { on = false } }, [G.words, ver])
  const due = dueToday(l), mineL = [...l].sort((a, b) => +due.includes(b) - +due.includes(a) || (b.at || 0) - (a.at || 0)), sugg = typed ? G.list : l.length ? [] : KNOWN.slice(0, 5).map(([b, c, v]) => ({ b, c, v, v2: v }))
  const pick = async (g: Span) => { if (busy) return; setBusy(spanName(g, ver)); setErr(''); const ok = await add(g, ver); setBusy(''); if (ok) { setQ(''); box.current?.closest('dialog')?.querySelector('.overflow-y-auto')?.scrollTo(0, 0) } }
  const enter = () => { const g = suggest(q, w => inText(ver, w)); if (g.list.length) void pick(g.list[0]); else setErr(g.err || (q.trim() ? HELP : 'Type a verse, or a few words of it.')) }
  const say = typed && q === dq && !sugg.length && !G.books.length ? G.err || (G.words.length >= 3 && !I.done ? I.bad && !I.run ? 'bad' : 'Looking through the Bible…' : HELP) : ''
  return (
    <Sheet title="Memory verses" onClose={onClose} pin={
      <form className="flex items-stretch gap-2 pt-1" onSubmit={e => { e.preventDefault(); enter() }}>
        <input ref={box} type="text" value={q} onChange={e => { setQ(e.target.value); setErr('') }} maxLength={80} aria-label="Add a verse" placeholder="Add: John 3:16, or its words" autoComplete="off" autoCorrect="off" spellCheck={false} enterKeyHint="done" className="h-12.5 min-w-0 flex-1 rounded-[14px] border border-control bg-surface px-3.5 text-[max(16px,1rem)] placeholder:text-muted" />
        <label className="relative flex flex-none items-center gap-1.5 rounded-[14px] bg-chip px-3.5 text-[.9375rem] font-semibold has-focus-visible:outline-3 has-focus-visible:outline-accent"><span aria-hidden="true">{ver}</span><Glyph n="down" size={14} w={2.2} /><select aria-label="Bible" value={ver} onChange={e => setVer(e.target.value)} className="absolute inset-0 h-full w-full cursor-pointer text-[16px] opacity-0">{VERSIONS.map(([k, n]) => <option key={k} value={k}>{n}</option>)}</select></label>
      </form>}>
      {/* the height stays the same while typing */}
      <div className="min-h-[60dvh]">
        {err && <p role="alert" className="mt-2 text-[.875rem] text-(--danger)">{err}</p>}
        {typed && G.books.length > 0 && <div className="mt-1 flex flex-wrap gap-2">{G.books.map(b => <button key={b} type="button" className="btn border border-control bg-surface px-4! font-medium!" onClick={() => { setQ(bookName(at(b), ver) + ' '); setErr(''); box.current?.focus({ preventScroll: true }) }}>{bookName(at(b), ver)}</button>)}</div>}
        {say === 'bad' ? <div role="alert" className="card my-3 p-4 text-[.9375rem]"><p>Some books couldn’t be loaded. Check your internet, then try again.</p><button type="button" className="btn mt-3 bg-primary text-on-primary" onClick={() => { for (let b = 0; b < 66; b++) if (isBad(textFile(ver, b))) retry(textFile(ver, b)); void prepare(ver, () => setTick(t => t + 1)) }}>Try again</button></div> : say && !err && <p role="status" className="my-3.5 text-[.9375rem] text-muted">{say}</p>}
        {sugg.length > 0 && <section><h3 className={head}>{typed ? 'Tap to add' : 'Good ones to start with'}</h3><ul>{sugg.map(g => <Found key={spanName(g, 'BSB')} g={g} ver={ver} words={G.words} have={!!find(l, g, ver)} busy={busy === spanName(g, ver)} pick={() => void pick(g)} />)}</ul></section>}
        {l.length > 0 && <section><h3 className={head}>Your memory verses · {l.length}</h3><ul>{mineL.slice(0, 60).map(x => <li key={x.id}><button type="button" aria-label={`Practise ${name(x)}`} className={row} onClick={() => { onClose(); practice([x.id], true) }}><Words t={name(x) + (x.ver !== 'BSB' ? ` · ${x.ver}` : '')} lang={LANG[x.ver]}>{x.tx}</Words><span className={side}>{when(inDays(x.due))}</span></button></li>)}</ul></section>}
      </div>
      <Toast />{/* the page's own message would stay behind this drawer */}
    </Sheet>
  )
}
const head = 'mt-4 mb-1 text-[.875rem] font-semibold text-muted', row = 'flex min-h-13 w-full items-center gap-3 py-2', side = 'flex-none text-[.8125rem] font-medium text-muted'
const Words = ({ t, lang, children }: { t: string; lang?: string; children: React.ReactNode }) => <span className="min-w-0 flex-1"><b className="block text-[.96875rem] leading-snug font-semibold">{t}</b><span lang={lang ?? 'en'} className="mt-0.5 line-clamp-2 font-serif text-[.875rem] leading-snug text-muted">{children}</span></span>
function Found({ g, ver, words, have, busy, pick }: { g: Span; ver: string; words: string; have: boolean; busy: boolean; pick: () => void }) {
  const f = textFile(ver, at(g.b)), T = useData<Text>(f)?.[g.c]?.slice(g.v - 1, g.v2).filter(Boolean).join(' '), t = spanName(g, ver)
  // the words that were typed, with a little before them
  const k = words && T ? T.toLowerCase().replace(/’/g, "'").indexOf(words) : -1, from = k > 60 ? T!.lastIndexOf(' ', k - 24) + 1 : 0
  return <li><button type="button" aria-label={(have ? 'Already added, ' : 'Add ') + t} aria-disabled={have || busy || undefined} className={row} onClick={() => { if (!have) pick() }}><Words t={t} lang={LANG[ver]}>{T === undefined ? isBad(f) ? 'Couldn’t be loaded' : 'Loading…' : k < 0 ? T : <>{from ? '…' : ''}{T.slice(from, k)}<mark className="bg-transparent font-semibold text-ink">{T.slice(k, k + words.length)}</mark>{T.slice(k + words.length)}</>}</Words>{have ? <span className={side}>Added</span> : <Icon n="plus" w={2.2} />}</button></li>
}
