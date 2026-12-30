import { useRef } from 'react'
import { BOOKS, bookName, LANG } from '../lib/bible'
import { back, peek, push } from '../lib/nav'
import type { PageProps } from '../library/more'
import { Credit, Page, Wait, useKept } from '../library/parts'
import { useVerse } from '../study/parts'
import { parse } from '../study/text'
import { finish, fresh, save } from '../notes/db'
import { Icon } from '../ui/Icon'
import { toast } from '../ui/toast'
import { FILE, useThings, type Thing } from './data'
import list from './food.json'
import { Bar, H2, ThingRow } from './parts'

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
    <Page id={`food:${v}`} title="Food in the Bible" back={up} pin={<Bar name="View" list={[['m', 'Meals'], ['f', 'Foods'], ['k', 'Did you know?']]} now={v} on={setV} />}>
      {v === 'm' && <ul className="flex flex-col gap-2.5 pt-1">{MEALS.map(m => <li key={m.id}><button type="button" onClick={() => push(`library/food/${m.id}`)} className="card flex min-h-15.5 w-full items-center gap-3 px-4 py-2.5"><span className="min-w-0 flex-1"><span className="block text-[1rem] leading-snug font-semibold">{m.t}</span><span className="mt-0.5 block text-[.8125rem] text-muted">{dash(m.r)}</span></span>{m.c && <span className="flex-none rounded-full bg-chip px-2.5 py-1 text-[.78rem] font-semibold text-ink2">Recipe</span>}<span className="flex-none text-muted"><Icon n="next" size={18} /></span></button></li>)}</ul>}
      {v === 'f' && (T ? list.groups.map(g => <section key={g[0] as string} aria-label={g[0] as string}><H2>{g[0]}</H2><Foods T={T} l={g[1] as string[]} /></section>) : <Wait files={[FILE]} what="The foods" />)}
      {v === 'k' && <ul>{list.facts.map(([t, r]) => <li key={r}><button type="button" onClick={() => read(r)} className="-mx-2 block min-h-13 w-[calc(100%+16px)] rounded-2xl px-2 py-2.5"><span className="block text-[.9375rem] leading-[1.6]">{t}</span><span className="block text-[.84375rem] font-semibold text-ref">{r}</span></button></li>)}</ul>}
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
    <Page id={`meal:${m.id}`} title={m.t} back={() => back('library/food')}>
      <button type="button" onClick={() => read(m.r)} className="card block w-full px-4 py-3.5"><span className="mb-1 block text-[.84375rem] font-semibold text-ref">{bookName(at.b, ver)} {at.c}:{at.v}{at.z ? `–${at.z}` : ''}</span><span lang={LANG[ver] ?? 'en'} className="block font-serif text-[1rem] leading-[1.55]">{t ?? 'Loading…'}</span></button>
      <dl className="mt-4 text-[.96875rem] leading-snug">{[['The Bible says', m.a], ['It doesn’t say', m.n]].map(([a, b]) => <div key={a} className="flex flex-wrap gap-x-3.5 py-2"><dt className="w-28 flex-none text-[.84375rem] leading-[1.6] font-semibold text-muted">{a}</dt><dd className="flex-1 basis-40 [overflow-wrap:anywhere]">{b}.</dd></div>)}</dl>
      <H2>Did you know?</H2><p className="text-[.9375rem] leading-[1.6]">{m.k}</p>
      {C && <section aria-label="Recipe" className="card mt-5 p-4 text-[.96875rem] leading-normal">
        <h2 className="font-serif text-[1.125rem] font-semibold">{C.t}</h2><p className="mt-0.5 text-[.875rem] text-muted">{C.n} · {C.m}</p>
        <h3 className="mt-4 mb-1.5 text-[.875rem] font-semibold text-muted">You need</h3><ul className="list-disc pl-5.5">{C.i.map(x => <li key={x} className="mb-1.5">{x}</li>)}</ul>
        <h3 className="mt-4 mb-1.5 text-[.875rem] font-semibold text-muted">What to do</h3><ol className="list-decimal pl-5.5">{C.s.map(x => <li key={x} className="mb-1.5">{x}</li>)}</ol>
        <p className="mt-3.5 text-[.90625rem]"><b className="font-semibold">Before you cook:</b> {C.w}</p>
        <p className="mt-2.5 mb-3.5 text-[.8125rem] leading-snug text-muted">A home recipe using foods of that time and place. It is not a recipe from the Bible, and we have not kitchen-tested it.</p>
        <button type="button" className="btn bg-chip" onClick={() => void keep()}>Save as a note</button>
      </section>}
      {!T ? <Wait files={[FILE]} what="The foods in this meal" /> : some && <><H2>Foods in this meal</H2><Foods T={T} l={m.f} /></>}
      {some && <Credit>Foods: handbooks of the United Bible Societies (CC BY-SA 4.0), shortened.</Credit>}
    </Page>
  )
}
