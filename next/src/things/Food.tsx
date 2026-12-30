import { useRef } from 'react'
import { BOOKS, bookName, LANG } from '../lib/bible'
import { back, peek, push } from '../lib/nav'
import type { PageProps } from '../library/more'
import { Credit, Lab, Page, Seg, Wait, useKept } from '../library/parts'
import { useVerse } from '../study/parts'
import { parse } from '../study/text'
import { finish, fresh, save } from '../notes/db'
import { Pill } from '../menu/frame'
import { toast } from '../ui/toast'
import { FILE, useThings, type Thing } from './data'
import list from './food.json'
import { ThingRow } from './parts'

// Food in the Bible: library/food, and library/food/<id> for a meal. food.json is made from app.js by food.mjs
type Meal = { id: string; t: string; r: string; a: string; n: string; f: string[]; c: string; k: string }
type Recipe = { t: string; n: string; m: string; i: string[]; s: string[]; w: string }
const MEALS = list.meals as Meal[], RECIPES = list.recipes as Record<string, Recipe>, dash = (r: string) => r.replace('-', '–')
const read = (r: string) => { const a = parse(r); if (a) peek(a) }
export default function Food({ path, back: up }: PageProps) { const m = MEALS.find(x => x.id === path); return m ? <One key={m.id} m={m} /> : <List up={up} /> }

type View = 'm' | 'f' | 'k'
function List({ up }: { up: () => void }) {
  const [v, setV] = useKept<View>('fd', 'm'), T = useThings()
  const say = { m: 'The Bible describes many meals but gives almost no recipes. Each page shows what the verse says and what it leaves out.', f: 'Each food opens what Things has about it, with pictures and every verse. From the handbooks of the United Bible Societies (CC BY-SA 4.0), shortened.', k: 'Every fact comes from the verse shown with it. Tap to read it.' }[v]
  return (
    <Page id={`food:${v}`} title="Food in the Bible" back={up} gap="gap-[16px]">
      <Seg plain name="View" list={[['m', 'Meals'], ['f', 'Foods'], ['k', 'Did you know?']]} now={v} on={setV} />
      {v === 'm' && <ul className="flex flex-col gap-[16px]">{MEALS.map(m => <li key={m.id}><button type="button" onClick={() => push(`library/food/${m.id}`)} className="flex min-h-[62px] w-full items-center gap-[12px] rounded-[16px] border border-line bg-surface px-[14px] py-[10px] active:opacity-70"><span className="min-w-0 flex-1"><b className="block text-[1rem] leading-[1.3] font-semibold">{m.t}</b><small className="mt-[2px] block text-[.8125rem] leading-[1.35] text-muted">{dash(m.r)}</small></span>{m.c && <span className="flex-none rounded-full bg-chip px-[10px] py-[5px] text-[max(11px,.78125rem)] font-semibold text-ink2">Recipe</span>}</button></li>)}</ul>}
      {v === 'f' && (T ? list.groups.map(g => <section key={g[0] as string} aria-label={g[0] as string}><Lab className="mt-[8px] pb-[9px]">{g[0]}</Lab><Foods T={T} l={g[1] as string[]} /></section>) : <Wait files={[FILE]} what="The foods" />)}
      {v === 'k' && <ul>{list.facts.map(([t, r]) => <li key={r}><button type="button" onClick={() => read(r)} className="flex w-full flex-col gap-[2px] px-[4px] pt-[11px] pb-[10px] text-[.9375rem] leading-[1.6] line-t active:opacity-70"><span>{t}</span><span>{r}</span></button></li>)}</ul>}
      <Credit>{say}</Credit>
    </Page>
  )
}
const Foods = ({ T, l }: { T: Thing[]; l: string[] }) => <ul>{l.flatMap(n => T.find(x => x.t === n) ?? []).map(x => <li key={x.key}><ThingRow x={x} /></li>)}</ul>

function One({ m }: { m: Meal }) {
  const T = useThings(), at = parse(m.r) as { b: number; c: number; v: number; z?: number }, { t, ver } = useVerse(at.b, at.c, at.v, at.z ?? at.v), C = RECIPES[m.c], busy = useRef(false), some = T && m.f.some(n => T.some(x => x.t === n))
  const keep = async () => { // the live app writes the same note
    if (busy.current || !C) return; busy.current = true
    const e = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'), li = (a: string[]) => a.map(x => `<li>${e(x)}</li>`).join('')
    const n = finish(fresh({ ref: m.r, book: BOOKS[at.b][0] }), C.t, `<p>${e(`${C.n}, ${C.m}`)}</p><h2>You need</h2><ul>${li(C.i)}</ul><h2>What to do</h2><ol>${li(C.s)}</ol><p>${e(C.w)}</p>`)
    try { push('note-' + await save(n)); toast('Saved in your Journal') } catch { toast('This note couldn’t be saved. There may be no space left on this device.') } finally { busy.current = false }
  }
  return (
    <Page id={`meal:${m.id}`} title={m.t} back={() => back('library/food')} gap="gap-[16px]">
      <button type="button" onClick={() => read(m.r)} className="card block w-full px-[16px] py-[14px] text-[1.125rem] leading-[1.55] active:opacity-70"><small className="mb-[4px] block text-[1em] font-semibold text-muted">{bookName(at.b, ver)} {at.c}:{at.v}{at.z ? `–${at.z}` : ''}</small><span lang={LANG[ver] ?? 'en'} className="block font-serif">{t ?? 'Loading…'}</span></button>
      <dl>{[['The Bible says', m.a], ['It doesn’t say', m.n]].map(([a, b]) => <div key={a} className="flex min-h-[52px] items-center gap-[14px] px-[4px] pt-[9px] pb-[8px] text-[.96875rem] leading-[1.4] line-t"><dt className="w-[112px] flex-none text-[.84375rem] leading-[normal] font-semibold text-muted">{a}</dt><dd>{b}.</dd></div>)}</dl>
      <Lab>Did you know?</Lab><p className="mx-[4px] -mt-[4px] text-[.9375rem] leading-[1.6]">{m.k}</p>
      {C && <section aria-label="Recipe" className="rounded-[20px] border border-line bg-surface p-[16px] [&_h3]:mt-[16px] [&_h3]:mb-[6px] [&_h3]:text-[.875rem] [&_h3]:font-semibold [&_h3]:text-muted [&_li]:mb-[6px] [&_:is(ul,ol)]:pl-[22px] [&_:is(ul,ol)]:text-[.96875rem] [&_:is(ul,ol)]:leading-[1.5]">
        <h2 className="font-serif text-[1.125rem] leading-[1.3] font-semibold">{C.t}</h2><p className="mt-[3px] text-[.875rem] leading-[1.45] text-muted">{`${C.n} · ${C.m}`}</p>
        <h3>You need</h3><ul className="list-disc">{C.i.map(x => <li key={x}>{x}</li>)}</ul>
        <h3>What to do</h3><ol className="list-decimal">{C.s.map(x => <li key={x}>{x}</li>)}</ol>
        <p className="mt-[14px] text-[.90625rem] leading-[1.5]"><b>Before you cook:</b> {C.w}</p>
        <p className="mt-[10px] mb-[14px] text-[.875rem] leading-[1.45] text-muted">A home recipe using foods of that time and place. It is not a recipe from the Bible, and we have not kitchen-tested it.</p>
        <Pill go={() => void keep()}>Save as a note</Pill>
      </section>}
      {!T ? <Wait files={[FILE]} what="The foods in this meal" /> : some && <section aria-label="Foods in this meal"><Lab className="mt-[8px] pb-[9px]">Foods in this meal</Lab><Foods T={T} l={m.f} /></section>}
    </Page>
  )
}
