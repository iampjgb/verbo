import { peek, peekClose, push, type At } from '../lib/nav'
import { failed, zRef, useFile } from './data'
import { Arrow, Foot, Lbl, Main } from './kit'
import { Body, Head, Msg, VerseLine, Wait, useKept } from './parts'
import { IX, bigOf, fileOf, useThemes, type Theme } from './themes'

// A topic of the Dictionary of Bible Themes in the drawer: from a verse, the part that holds the verse with that heading first; from a list, its first headings
export default function ThemeDrawer({ at }: { at: Extract<At, { kind: 'theme' }> }) {
  const i = +at.id, I = useThemes(), f = fileOf(I, i), e = useFile<Record<string, Theme>>(f)?.[at.id], [here] = useKept<number[] | null>('here', null), p = I?.p[i]
  if (!I || !p) return <><Head title="Topic" /><Body>{I ? <Msg>Verbo has no such topic.</Msg> : <Wait f={failed(IX) ? IX : null} what="The topics" />}</Body></>
  const S = at.s != null ? e?.s[at.s] : undefined, lead = e ? S?.[1] || e.d : p[1]
  return (
    <>
      <Head title={S?.[0] || p[0]} name={p[0]} sub={`Topic · ${I.g[bigOf(I, i)]}`} />
      <Body>
        {lead && <p className="text-[1.0625rem] leading-[1.5]">{lead}</p>}
        {!e ? <Wait f={f && failed(f) ? f : null} what="This topic" /> : S ? <Part S={S} r={at.r} here={here} /> : <First id={at.id} e={e} />}
        <p className="mt-[10px] text-[.8125rem] leading-[1.5] text-muted">From the Dictionary of Bible Themes (CC BY-SA 4.0).</p>
      </Body>
      <Foot><Main go={() => { peekClose(true); push(`library/theme/${at.id}${at.s != null ? '/' + at.s : ''}`) }}>Open full topic</Main></Foot>
    </>
  )
}
function Part({ S, r, here }: { S: Theme['s'][number]; r?: number; here: number[] | null }) {
  const [b, c, v] = here ?? [-1, 0, 0], at = (x: number[]) => x[0] === b && x[1] === c && (!v || (v >= x[2] && v <= x[3])), hit = S[2].filter((x, i) => i === r || x[2].some(at)).sort((a, z) => +(S[2].indexOf(z) === r) - +(S[2].indexOf(a) === r)), rest = S[2].filter(x => !hit.includes(x))
  let n = 0
  return <>{[...hit, ...rest].map((x, i) => {
    if (n >= 14 && i >= hit.length) return null
    const on = hit.includes(x), l = x[2].map((z, k) => [z, x[3]?.[k]] as const).filter(z => !on || !v || !at(z[0]) || z[1]).slice(0, on ? 6 : 3); n += l.length
    return <section key={i}><Lbl className="mt-[16px] mb-[2px]">{x[1] === 'Key verses' && x[0] ? x[0] : x[1]}</Lbl>{l.map(([z, why], k) => <VerseLine key={k} r={z} note={why || undefined} />)}</section>
  })}</>
}
function First({ id, e }: { id: string; e: Theme }) {
  const L: { h: string; rows: { t: string; f: string; s: number; r: number }[] }[] = []; let n = 0, was: string | null = null
  e.s.forEach((g, s) => g[2].forEach((x, r) => { if (n++ >= 6) return; const h = x[0] || g[0] || '', row = { t: x[1], f: `${zRef(x[2][0])}${x[2].length > 1 ? ` + ${x[2].length - 1} more` : ''}`, s, r }; if (was === h && L.length) L[L.length - 1].rows.push(row); else L.push({ h: h || 'In this topic', rows: [row] }); was = h }))
  return <>{L.map((g, i) => <section key={i}><Lbl className="mt-[16px] mb-[2px]">{g.h}</Lbl>{g.rows.map(x => <button key={x.s + '.' + x.r} type="button" onClick={() => peek({ kind: 'theme', id, s: x.s, r: x.r })} className="flex min-h-[52px] w-full items-center gap-[8px] py-[9px]"><span className="min-w-0 flex-1"><b className="block text-[.9375rem] font-semibold">{x.t}</b><span className="mt-[2px] block text-[.84375rem] font-medium text-ref">{x.f}</span></span><Arrow /></button>)}</section>)}</>
}
