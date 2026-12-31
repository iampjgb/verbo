import { useMemo } from 'react'
import { back as home, peek, push } from '../lib/nav'
import { zRef } from '../study/data'
import { tellNext } from '../study/parts'
import { IX, bigOf, fileOf, useThemes, type Rows, type Theme } from '../study/themes'
import { label, short, topicFile, type Index, type Names, type Sub } from '../study/topics'
import { Icon } from '../ui/Icon'
import { useFile } from './files'
import { Credit, Find, Page, Wait, useKept } from './parts'
import { THEMES, TopicRow } from './Topics'

// library/themes/<big theme>: its topics, in groups
export function Themes({ g }: { g: number }) {
  const I = useThemes(), [all, setAll] = useKept<Record<number, boolean>>('thg:' + g, {}), up = () => home('library/topics')
  const L = useMemo(() => { const m = new Map<number, number[]>(); I?.p.forEach((p, i) => { if (I.u[p[2]][0] !== g) return; const l = m.get(p[2]); if (l) l.push(i); else m.set(p[2], [i]) }); return [...m] }, [I, g])
  return <Page id={'themes:' + g} title={I?.g[g] ?? 'Topics'} back={up}>
    {!I ? <Wait files={[IX]} what="The topics" /> : L.map(([k, l]) => { const h = I.u[k][1], open = L.length < 3 || all[k] || l.length <= 9; return <section key={k} className="mb-[18px]">{h && h !== I.g[g] && <h2 className="mt-[6px] mb-[4px] font-serif text-[1.0625rem] leading-[1.3] font-semibold">{h}</h2>}{(open ? l : l.slice(0, 7)).map(i => <TopicRow key={i} t={I.p[i][0]} s={I.p[i][1]} go={() => peek({ kind: 'theme', id: String(i) })} />)}{!open && <button type="button" className="min-h-[44px] text-[.875rem] font-semibold text-primary" onClick={() => setAll({ ...all, [k]: true })}>Show all {l.length}</button>}</section> })}
    <Credit>{THEMES}</Credit>
  </Page>
}

// library/theme/<topic>[/<part>]: a whole topic, its parts closed but the one it was opened at, and Nave's topic of the same name after it
type Part = { k: number; name: string; d: string; rows: Rows; n: number; nave?: true }
export function ThemePage({ i, part }: { i: number; part?: number }) {
  const I = useThemes(), p = I?.p[i], f = fileOf(I, i), e = useFile<Record<string, Theme>>(f)?.[i], id = `theme:${i}`, [q0, setQ] = useKept(id + 'q', ''), q = q0.trim().toLowerCase(), [open, setOpen] = useKept<Record<number, boolean>>(id + 'o:' + (part ?? ''), part == null ? {} : { [part]: true }), [all, setAll] = useKept<Record<number, boolean>>(id + 'a', {})
  const NI = useFile<Index>(p && p[3] >= 0 ? 'topics/index.json' : null), N = useFile<Names>(p && p[3] >= 0 ? 'topics/name.json' : null), nf = NI && p ? topicFile(NI, p[3]) : null, NV = useFile<Record<string, Sub[]>>(nf)?.[p?.[3] ?? -1]
  const P = useMemo<Part[]>(() => {
    if (!e) return []
    const l: Part[] = e.s.map((x, k) => ({ k, name: x[0], d: x[1], rows: x[2], n: x[2].length }))
    if (NV && NI && p) { let h = ''; const rows: Rows = []; for (const x of NV) { if (x[2]) continue; const t = short(label(null, NI, N, x[0], p[3])) || 'Verses'; if (!x[1].length) { h = t; continue } rows.push([h, t, x[1]]) } if (rows.length) l.push({ k: -1, name: 'More from Nave’s Topical Bible', d: '', rows, n: rows.length, nave: true }) }
    return l
  }, [e, NV, NI, N, p])
  if (!I || !p || !e) return <Page id={id} title={p?.[0] ?? 'Topic'} back={() => home('library/topics')}>{I && !p ? <p className="py-6 text-muted">Verbo has no such topic.</p> : <Wait files={[IX, ...(f ? [f] : [])]} what="This topic" />}</Page>
  const total = P.reduce((n, x) => n + x.n, 0), solo = (x: Part) => !x.nave && (!x.name || e.s.length === 1), first = e.s[0]?.[0] ? 0 : -1
  const shown = P.map(x => ({ ...x, rows: !q ? x.rows : x.rows.filter(y => (!x.nave && x.name.toLowerCase().includes(q)) || y[0].toLowerCase().includes(q) || y[1].toLowerCase().includes(q) || y[2].some(z => zRef(z).toLowerCase().includes(q))) })).filter(x => q ? x.rows.length : x.rows.length || x.d)
  return (
    <Page id={id} title={p[0]} back={() => home('library/topics')} pin={total > 14 || q ? <Find q={q0} set={setQ} hint={`Find in ${p[0]}`} /> : undefined}>
      <button type="button" className="relative -mt-[4px] mb-[10px] text-[.8125rem] text-muted underline underline-offset-3 after:absolute after:-inset-[12px] after:content-['']" onClick={() => push('library/themes/' + bigOf(I, i))}>{I.g[bigOf(I, i)]}</button>
      {!q && e.d && <p className="mx-[2px] mb-[14px] text-[.9375rem] leading-[1.6]">{e.d}</p>}
      {shown.map(x => { const on = solo(x) || !!q || (open[x.k] ?? x.k === first), cap = x.nave ? 30 : solo(x) ? 40 : 60, l = all[x.k] ? x.rows : x.rows.slice(0, cap); let was = ''; return <section key={x.k} className="card mb-[12px] px-[16px] pt-[4px] pb-[6px]">
        {!solo(x) && <h2><button type="button" aria-expanded={on} onClick={() => setOpen({ ...open, [x.k]: !on })} className="flex min-h-[50px] w-full items-center gap-[10px] py-[8px]"><span className="min-w-0 flex-1 text-[1.03125rem] leading-[1.3] font-semibold">{x.name}</span><span className="text-[.875rem] text-muted">{x.rows.length || ''}</span><span className={`text-muted transition-transform duration-160 ${on ? '-rotate-90' : 'rotate-90'}`}><Icon n="next" size={16} /></span></button></h2>}
        {on && <>{!q && x.d && <p className="pt-[4px] pb-[8px] text-[.9375rem] leading-[1.6]">{x.d}</p>}
          {l.map((y, j) => { const h = y[0] !== was ? y[0] : ''; was = y[0]; return <div key={j}>{h && <h3 className="mt-[12px] mb-[2px] text-[.84375rem] leading-[1.4] font-medium text-muted">{h}</h3>}<button type="button" onClick={() => peek(tellNext({ kind: 'more', id: 'refs' }, { refs: { t: y[1], l: y[2], why: y[3] } }))} className="flex min-h-[52px] w-full items-center gap-[12px] py-[8px]"><span className="min-w-0 flex-1"><b className="block text-[.96875rem] leading-[1.35] font-medium">{y[1]}</b><span className="mt-[2px] block text-[.84375rem] leading-[1.35] text-muted"><span className="font-medium text-ref">{zRef(y[2][0])}</span>{y[2].length > 1 ? ` + ${y[2].length - 1} more` : ''}</span></span><span className="text-muted"><Icon n="next" size={16} /></span></button></div> })}
          {l.length < x.rows.length && <button type="button" className="min-h-[44px] text-[.875rem] font-semibold text-primary" onClick={() => setAll({ ...all, [x.k]: true })}>Show all {x.rows.length}</button>}</>}
      </section> })}
      {q && !shown.length && <p role="status" className="py-4 text-muted">Nothing in {p[0]} matches “{q0.trim()}”.</p>}
      <Credit>{THEMES}</Credit>
    </Page>
  )
}
