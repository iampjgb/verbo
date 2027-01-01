import { Swipe } from '../../menu/frame'
import { push } from '../../lib/nav'
import { takeOut } from '../../margin/out'
import { where } from '../../margin/pins'
import { kinds, name, verses } from '../../margin/sum'
import { toast } from '../../ui/toast'
import { bin, isDev, type Folder } from '../db'
import { G } from './bits'
import { metaOf, moved, rowWords, short, stamp, type Line } from './view'

// The Journal's list: one line for each note, devotion or chapter of the Margin Bible, or a card for each. A row slid to the left is deleted, with Undo
const DRAFT = 'flex-none rounded-[8px] bg-chip px-[7px] py-[2px] text-[max(11px,.75rem)] font-semibold text-ink'
export const binNote = (id: string) => void bin(id, Date.now()).then(() => toast('Moved to Recently deleted', { label: 'Undo', go: () => void bin(id, undefined) }), () => toast('Not deleted. Try again.'))

type Shown = { title: string; snip: string; meta: string; kind: string; tone: string; ic: 'dv' | 'nt' | 'pen'; draft?: boolean; changed?: string; say: string; go: () => void; drop: () => void; mb?: string }
function shown({ x }: Line, folders: Folder[], ver: string, open: (id: string) => void): Shown {
  if (x.g) {
    const g = x.g, vs = verses(g.mb), kd = kinds(g.mb.k)
    return { title: g.title, snip: [vs, kd].filter(Boolean).join(' · '), meta: name(g.id), kind: 'Margin', tone: 'text-ok', ic: 'pen', say: `${g.title}, margin, ${vs}, ${kd}`, go: () => push(where(g.id, g.mb.top)), drop: () => takeOut(g.id, ver), mb: g.id }
  }
  const n = x.r!.n, dev = isDev(n), w = rowWords(n), draft = dev && !n.completedAt, title = w.title || 'Untitled'
  return { title, snip: w.body.slice(0, 120), meta: metaOf(n, w.title, folders), kind: dev ? 'Devotion' : 'Note', tone: dev ? 'text-primary' : 'text-link', ic: dev ? 'dv' : 'nt', draft, changed: moved(n) ? `Date changed · written ${short(n.createdAt!).replace(',', '')}` : undefined,
    say: [title, dev ? 'devotion' : 'note', draft ? 'draft' : '', n.method !== 'Blank' ? n.method : '', n.ref, x.t ? new Date(x.t).toDateString() : ''].filter(Boolean).join(', '), go: () => open(x.r!.id), drop: () => binNote(x.r!.id) }
}

export function List({ lines, cards, byDate, folders, ver, now, open }: { lines: Line[]; cards: boolean; byDate: boolean; folders: Folder[]; ver: string; now: string | null; open: (id: string) => void }) {
  const S = lines.map(l => shown(l, folders, ver, open))
  if (!cards) return <div className="flex flex-col">{lines.map((l, i) => {
    const s = S[i], round = l.first && l.last ? 'rounded-[16px]' : l.first ? 'rounded-t-[16px]' : l.last ? 'rounded-b-[16px]' : 'rounded-none', on = !!now && l.x.r?.id === now
    return <div key={l.id} className="contents">
      {l.head !== undefined && <h2 className={`mx-[4px] mb-[7px] flex text-[.875rem] font-semibold text-muted ${i ? 'mt-[16px]' : 'mt-[4px]'}`}><span className="flex-1">{l.head}</span>{l.n}</h2>}
      <Swipe name="Delete" go={s.drop} round={round}>
        <button type="button" data-mb={s.mb} aria-current={on || undefined} onClick={s.go} className={`flex min-h-[52px] w-full items-center gap-[10px] px-[14px] py-[6px] text-left focus-visible:-outline-offset-3 active:opacity-70 ${round} ${on ? 'bg-tint' : 'bg-surface'}`}><span className="sr-only">{s.say}</span>
          <G n={s.ic} size={18} className="text-muted" /><b aria-hidden="true" className="min-w-0 flex-1 truncate text-[.96875rem] leading-[1.3] font-semibold">{s.title}</b>
          {s.draft && <span aria-hidden="true" className={DRAFT}>Draft</span>}{s.meta && <small aria-hidden="true" className="max-w-[38%] flex-none truncate text-[.8125rem] text-muted">{s.meta}</small>}
          <small aria-hidden="true" className="max-w-[38%] min-w-[46px] flex-none truncate text-right text-[.8125rem] text-muted">{stamp(l.x)}</small>
        </button>
      </Swipe></div> })}</div>
  return <div className="-mt-[8px] flex flex-col">{lines.map((l, i) => {
    const s = S[i], d = l.x.t ? new Date(l.x.t) : null, was = i && lines[i - 1].x.t ? new Date(lines[i - 1].x.t) : null, day = l.head !== undefined || !i || !d || !was || d.toDateString() !== was.toDateString()
    return <div key={l.id} className="contents">
      {l.head !== undefined && !byDate && <h2 className="mt-[18px] mb-[2px] flex text-[.875rem] font-semibold text-muted"><span className="flex-1">{l.head}</span>{l.n}</h2>}
      <Swipe name="Delete" go={s.drop} flat>
        <button type="button" data-mb={s.mb} aria-current={!!now && l.x.r?.id === now || undefined} onClick={s.go} className="flex min-h-[84px] w-full items-center gap-[14px] bg-bg py-[14px] text-left focus-visible:-outline-offset-2 active:opacity-70 aria-[current]:bg-tint"><span className="sr-only">{s.say}</span>
          <span aria-hidden="true" className="flex w-[44px] flex-none flex-col items-center self-start">{day && <><b className="font-serif text-[calc(22px*var(--tb))] leading-[1.2] font-bold">{d ? d.getDate() : '•'}</b><small className="text-[max(11px,.75rem)] font-semibold text-muted">{d ? d.toLocaleDateString('en-US', { month: 'short' }) : ''}</small></>}</span>
          <span aria-hidden="true" className="flex min-w-0 flex-1 flex-col gap-[3px]">
            <span className="flex items-center gap-[8px]"><span className="min-w-0 text-[1rem] font-semibold [overflow-wrap:anywhere]">{s.title}</span>{s.draft && <span className={DRAFT}>Draft</span>}</span>
            <span className="line-clamp-2 text-[.8125rem] leading-[1.45] text-muted">{s.snip}</span>
            <span className={`mt-[3px] flex min-w-0 items-center gap-[6px] text-[.8125rem] ${s.tone}`}><G n={s.ic} size={18} /><b className="font-semibold">{s.kind}</b>{s.meta && <span className="ml-[4px] min-w-0 truncate font-medium text-muted">{s.meta}</span>}</span>
            {s.changed && <span className="mt-[2px] block text-[max(11px,.78125rem)] text-muted">{s.changed}</span>}
          </span>
        </button>
      </Swipe></div> })}</div>
}
