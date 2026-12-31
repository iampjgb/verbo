import app from '../gen/app.json'
import { quote, readRef, textFile, type Text } from '../lib/bible'
import { useData } from '../lib/data'
import { peek, push } from '../lib/nav'
import { get, put, useStore } from '../lib/store'
import { drop } from '../search/recent'
import { mem } from '../search/client'
import { Swipe } from '../menu/frame'
import { bin, isDev, useNotes, type Note } from '../notes/db'
import { setMarks } from '../read/marks'
import { toast } from '../ui/toast'
import { Ic, Square, Title, type Ico, type Tone } from './bits'

const day = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime()
const ago = (n: Note) => { const t = n.updatedAt || n.createdAt; if (!t) return ''; const d = new Date(t), k = Math.round((day(new Date()) - day(d)) / 864e5); return k <= 0 ? 'Today' : k === 1 ? 'Yesterday' : k < 7 ? d.toLocaleDateString('en-US', { weekday: 'short' }) : d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) }
const short = (t: string) => t.length > 96 ? t.slice(0, 94).replace(/\s+\S*$/, '') + '…' : t
type R = { k: string; ic?: Ico; tone?: Tone; dot?: string; t: string; d: string; verse?: boolean; when?: string; go: () => void; word: string; gone: () => void }

// What was used last: two notes, a highlight, a bookmark and a search. dev: today's devotion has a row of its own in Today
export default function Recent({ dev: shown }: { dev: boolean }) {
  const { rows } = useNotes(), hl = useStore('hl'), marks = useStore('marks'), { list } = useStore('search'), { ver } = useStore('prefs'), today = new Date().toDateString()
  const live = (rows ?? []).filter(r => !r.gone).map(r => r.n), mine = live.filter(n => isDev(n) && new Date(n.createdAt || n.updatedAt || 0).toDateString() === today), dev = shown ? mine.find(x => !x.completedAt) ?? mine[0] : undefined
  const hk = Object.keys(hl), h = hk[hk.length - 1], at = h ? readRef(h) : null, T = useData<Text>(at?.v ? textFile(ver, at.b) : null), words = at?.v ? T?.[at.c]?.[at.v - 1] : '', q = list.find(x => !x.pin) ?? list[0]
  const L: (R | false | undefined)[] = live.filter(n => n !== dev).sort((a, b) => (b.updatedAt || b.createdAt || 0) - (a.updatedAt || a.createdAt || 0)).slice(0, 2).map(n => ({ k: 'n' + n.id, ic: isDev(n) ? 'dv' as const : 'nt' as const, tone: isDev(n) ? 'rose' as const : 'blue' as const, t: n.title || n.ref || 'Untitled', d: (isDev(n) ? 'Devotion' : 'Note') + (n.ref ? ` · ${n.ref}` : ''), when: ago(n), go: () => push('note-' + n.id), word: 'Delete', gone: () => void bin(n.id, Date.now()).then(() => toast('Moved to Recently deleted', { label: 'Undo', go: () => void bin(n.id, undefined) })) }))
  const H: R | false = !!h && { k: 'h' + h, tone: 'none', dot: (app.dots as Record<string, string>)[hl[h]] ?? '#E3C14B', t: `${h} · Highlight`, d: words ? quote(short(words)) : 'Open the verse', verse: !!words, go: () => { if (at?.v) peek({ kind: 'verse', b: at.b, c: at.c, v: at.v }) }, word: 'Remove', gone: () => { const c = hl[h], x = { ...get('hl') }; delete x[h]; put('hl', x); toast(`Highlight removed from ${h}`, { label: 'Undo', go: () => put('hl', { ...get('hl'), [h]: c }) }) } }
  const Q: R | false | undefined = q && { k: 'q' + q.q, ic: 'find', tone: 'blue', t: q.q, d: 'Search again', go: () => { mem.q = q.q; mem.scope = 'all'; push('search') }, word: 'Remove', gone: () => { const was = get('search'); drop(q.q); toast(`Removed “${q.q}”`, { label: 'Undo', go: () => put('search', was) }) } }
  const bk = Object.keys(marks.bm), m = bk[bk.length - 1], bp = m ? readRef(m) : null, BT = useData<Text>(bp?.v ? textFile(ver, bp.b) : null), said = bp?.v ? BT?.[bp.c]?.[bp.v - 1] : ''
  const B: R | false = !!m && { k: 'b' + m, ic: 'bm', tone: 'rose', t: `${m} · Bookmark`, d: said ? quote(short(said)) : 'Open the verse', verse: !!said, go: () => { if (bp?.v) peek({ kind: 'verse', b: bp.b, c: bp.c, v: bp.v }) }, word: 'Remove', gone: () => { const bm = { ...get('marks').bm }; delete bm[m]; setMarks({ bm }); toast(`Bookmark removed from ${m}`, { label: 'Undo', go: () => setMarks({ bm: { ...get('marks').bm, [m]: true } }) }) } }
  const all = [L[0], H, Q, L[1], B].filter((x): x is R => !!x).slice(0, 4)
  return (
    <div className="flex flex-col gap-[8px]">
      <Title more={<button type="button" onClick={() => push('journal')} aria-label="See all your notes and marks" className="min-h-[44px] min-w-[44px] px-[4px] text-[.8125rem] font-semibold text-primary active:opacity-70">See all</button>}>Recent</Title>
      <section aria-label="Recent" className="card flex flex-col overflow-hidden py-[6px] leading-[normal]">
        {all.map(r => <Swipe key={r.k} flat name={r.word} go={r.gone}>
          <button type="button" onClick={r.go} className="flex min-h-[68px] w-full items-center gap-[12px] bg-surface px-[16px] py-[9px] active:opacity-70">
            <Square n={r.ic} tone={r.tone ?? 'blue'} dot={r.dot} />
            <span className="min-w-0 flex-1"><span className="block truncate text-[.875rem] font-semibold">{r.t}</span><span className={`mt-[1px] text-[max(11px,.75rem)] text-muted ${r.verse ? 'line-clamp-2 font-serif leading-[1.4]' : 'block truncate'}`}>{r.d}</span></span>
            {r.when && <span className="flex-none text-[.8125rem] text-muted">{r.when}</span>}<Ic n="next" w={2} className="text-muted" />
          </button></Swipe>)}
        {!all.length && <p className="px-[16px] py-[10px] text-[.875rem] text-muted">Your notes, highlights and searches show here.</p>}
      </section>
    </div>
  )
}
