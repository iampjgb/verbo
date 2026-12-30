import { BOOKS, CHAPTERS, LANG, VERSIONS, bookName, chapterAt, gap, label, quote, textFile, type Text } from '../lib/bible'
import { isBad, retry, useData } from '../lib/data'
import { peek, type At } from '../lib/nav'
import { useStore } from '../lib/store'
import { Icon } from '../ui/Icon'
import { copy } from '../ui/toast'
import { Body, Chip, Fail, Head, Msg, useGo, useKept, useNote } from './parts'

const OWN = ['CEB', 'ILO', 'HIL'] // these three show only when they are the reading version, as in the live app
export default function Verse({ at }: { at: Extract<At, { kind: 'verse' }> }) {
  const prefs = useStore('prefs'), [ver, setVer] = useKept('ver', prefs.ver), [p, setP] = useKept('p', { b: at.b, c: at.c, v: at.v, z: Math.max(at.v, at.z ?? at.v) }), go = useGo(), note = useNote()
  const { b, c, v } = p, f = textFile(ver, b), T = useData<Text>(f), A = T?.[c], z = Math.min(p.z, A?.length ?? p.z), ref = `${bookName(b, ver)} ${c}:${v}${z > v ? `–${z}` : ''}`, span = `${v}${z > v ? `–${z}` : ''}`
  const EN = useData<Text>(LANG[ver] ? textFile('BSB', b) : null)?.[c], en = EN?.slice(v - 1, z).filter(Boolean).join(' '), i = chapterAt(b, c)
  const N = useData<number[][]>('conc/vmap.json') // how many verses each chapter has
  const a0 = Math.max(1, v - 2), z0 = Math.min(A?.length ?? v, Math.min(z, v + 30) + 2), has = A && v <= A.length
  const step = (d: number) => { // the next verse, also over the end of a chapter
    const n = d > 0 ? z + 1 : v - 1
    if (n >= 1 && A && n <= A.length) return setP({ b, c, v: n, z: n })
    const q = CHAPTERS[i + d]; if (!q) return
    const last = d < 0 ? (q.b === b && T?.[q.c]?.length) || N?.[q.b]?.[q.c - 1] || 1 : 1
    setP({ ...q, v: last, z: last })
  }
  return (
    <>
      <Head title={ref} sub={VERSIONS.find(x => x[0] === ver)?.[1]}>
        <button type="button" className="icb disabled:opacity-35" aria-label="Previous verse" disabled={i === 0 && v === 1} onClick={() => step(-1)}><Icon n="back" /></button>
        <button type="button" className="icb disabled:opacity-35" aria-label="Next verse" disabled={!A || (i === CHAPTERS.length - 1 && z >= A.length)} onClick={() => step(1)}><Icon n="next" /></button>
      </Head>
      <div role="group" aria-label="Bible version" className="flex flex-none gap-2 overflow-x-auto overflow-y-hidden px-5 pb-3 [scrollbar-width:none]">{VERSIONS.filter(x => !OWN.includes(x[0]) || x[0] === ver || x[0] === prefs.ver).map(([k, n]) => <Chip key={k} on={k === ver} label={`${k}, ${n}`} go={() => setVer(k)}>{k}</Chip>)}</div>
      <Body k={`${ver}${b}.${c}.${v}`}>
        {has ? <div lang={LANG[ver] ?? 'en'} className="font-serif text-[1.0625rem] leading-[1.65]">{A.slice(a0 - 1, z0).map((t, k) => { const n = a0 + k, on = n >= v && n <= z; return <p key={n} data-on={on || undefined} className={on ? `-mx-3 bg-chip px-3 py-1.5 ${n === v ? 'rounded-t-xl pt-2.5' : ''} ${n === z ? 'rounded-b-xl pb-2.5' : ''}` : 'py-1.5 text-muted'}><b className="mr-1.5 font-sans text-[.75rem] font-semibold text-muted">{t ? label(ver, A, n - 1) : n}</b>{t || <span className="text-[.9em] italic">{gap(ver, A, n - 1)}</span>}</p> })}</div>
          : isBad(f) ? <Fail what={`${bookName(b, ver)}`} go={() => retry(f)} /> : A ? <Msg>{bookName(b, ver)} {c} has {A.length} verses in this Bible.</Msg> : <Msg>Loading…</Msg>}
        {en && <p className="mt-3 rounded-xl bg-chip p-3 text-[.9375rem] leading-relaxed"><b className="block text-[.8125rem] font-semibold text-muted">BSB · {BOOKS[b][0]} {c}:{span}</b>{en}</p>}
      </Body>
      <footer className="flex flex-none flex-wrap gap-2 px-5 pt-2 pb-[calc(14px+env(safe-area-inset-bottom))]">
        <button type="button" className="btn flex-1 basis-32 bg-primary text-on-primary" onClick={() => go(b, c, v)}>Open chapter</button>
        <button type="button" className="btn border border-control bg-surface" onClick={() => peek({ kind: 'study', b, c, v })}>Study</button>
        <button type="button" className="icb border border-control bg-surface" aria-label="Copy" onClick={() => copy(`${quote(A?.slice(v - 1, z).filter(Boolean).join(' ') ?? '')}\n${ref} (${ver})`)}><Icon n="copy" /></button>
        <button type="button" className="icb border border-control bg-surface" aria-label="Write a note" onClick={() => note(b, c, span)}><Icon n="note" /></button>
      </footer>
    </>
  )
}
