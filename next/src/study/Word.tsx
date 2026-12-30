import { useEffect, useMemo, useRef, useState } from 'react'
import { BOOKS, bookName, type Text } from '../lib/bible'
import { useData } from '../lib/data'
import { isBad } from '../lib/files'
import { peek, type At } from '../lib/nav'
import { form, gloss, isOT, wordFile, type Words } from '../read/ilx'
import { refBook } from '../search/refs'
import { Icon } from '../ui/Icon'
import { counter, undelta, useFile } from './data'
import { wsRows } from './grammar'
import { GROW, Lbl, LinkBtn, Rail, Small, Strong, Tab } from './kit'
import { Body, Head, Msg, Paras, Segs, Wait, useKept } from './parts'
import { family, findIn, fits, related, word, type Fam, type Lexes, type Roots } from './roots'
import { say, canSay } from './say'
import { setCounts } from './text'
import { entryOf, kind, lemma, letters, meaning, num, parts, statFile, useCount, type Lex, type Meaning } from './words'
import { rxOf } from './topics'

type Stat = Record<string, [number[], [string, number][], number]>
type Tb = 'verse' | 'mean' | 'family' | 'stats' | 'uses'
type Own = [lemma: string, tr: string, say: string, def: string, kjv: string, der: string]
type Uses = { by: Map<number, number[][]>; n: number; uses: number; kjv: [string, number][] }
const N = (n: number) => n.toLocaleString('en-US'), cap = (t: string) => t.replace(/^[a-z]/, c => c.toUpperCase()), many = (n: number, a: string, b = a + 's') => `${N(n)} ${n === 1 ? a : b}`
const NOTE: Record<string, string> = { 'H6718 Genesis 10:9': '“Mighty hunter” here is gibbor tsayid, “mighty in hunting”. The Hebrew word for a hunter, tsayyad, is in Jeremiah 16:16.' }

// the 165 words of John 3 open Strong's own entry, as in the live app
let strong: Record<string, Own> | null = null, asked: Promise<void> | null = null
function useStrong(id: string): { own?: Own; wait: boolean } {
  const [, set] = useState(0)
  useEffect(() => { if (strong) return; let on = true; asked ??= import('./strong.json').then(m => { strong = m.default as unknown as Record<string, Own> }, () => { strong = {} }); void asked.then(() => { if (on) set(1) }); return () => { on = false } }, [])
  return { own: strong?.[id], wait: !strong }
}
function byStrong(o: Own): Meaning { const sen = o[3].split(' · ').map(x => x.trim()).filter(Boolean); return { head: sen[0] ?? '', senses: sen.slice(1).map((x, i) => ({ n: String(i + 1), title: [{ t: cap(x) }], subs: [] })), paras: [], notes: [] } }

export default function Word({ at }: { at: Extract<At, { kind: 'word' }> }) {
  const { id } = at, p = parts(id), lf = p ? `lex/${p.L}.json` : null, X = useFile<Lex>(lf), hit = useMemo(() => X ? entryOf(X, id) : null, [X, id]), e = hit?.e, sid = num(id), { own, wait } = useStrong(sid)
  const sf = statFile(id), S = useFile<Stat>(sf), VM = useFile<number[][]>('conc/vmap.json'); setCounts(VM)
  // the word as it stands in the verse it was tapped in
  const w = at.at, wf = w ? wordFile(w[0]) : null, W = useData<Words>(wf), tapped = w && W?.[`${w[1]}:${w[2]}`]?.[w[3]], here = w && tapped?.[4] ? { ref: `${BOOKS[w[0]][0]} ${w[1]}:${w[2]}`, ot: isOT(w[0]), w: tapped } : null
  const R = useFile<Roots>('words/roots1.json'), cross = !!(p && R?.h[sid]), O = useFile<Lex>(cross ? 'lex/H.json' : null), LX = useMemo<Lexes>(() => p?.L === 'H' ? { H: X } : { G: X, H: O }, [X, O, id])
  const fam = useMemo(() => R && X ? family(R, LX, sid) : null, [R, X, LX, sid]), rel = useMemo(() => X && e ? related(LX, own ? sid : hit!.k, own ? '' : e[3], own?.[5] ?? '') : [], [X, LX, own])
  const [want, setWant] = useKept<Tb | ''>('tab', (at.tab as Tb) ?? ''), [book, setBook] = useKept<number | null>('book', null)
  const nth = counter(VM), st = p ? S?.[p.n] : undefined, G = useMemo<Uses | null>(() => { if (!st || !nth) return null; const by = new Map<number, number[][]>(), all = undelta(st[0]).map(nth); for (const r of all) { const l = by.get(r[0]); if (l) l.push(r); else by.set(r[0], [r]) } return { by, n: all.length, uses: st[2], kjv: st[1] } }, [st, !!nth])
  const M = useMemo(() => own ? byStrong(own) : e && p ? meaning(e, p.L) : null, [own, e, id])
  if (!p) return <><Head title="Word" /><Body><Msg>Verbo has no such word.</Msg></Body></>
  const he = p.L === 'H', lang = { lang: he ? 'he' : 'el', dir: he ? 'rtl' : 'ltr' } as const, lem = own?.[0] ?? (e ? lemma(e[0]) : ''), tr = own?.[1] ?? (e ? letters(e[1]) : '')
  const list: [Tb, string][] = [...(here ? [['verse', 'This verse'] as [Tb, string]] : []), ['mean', 'Meaning'], ...(!R || fam?.any || rel.length ? [['family', 'Word family'] as [Tb, string]] : []), ['stats', 'Stats'], ['uses', 'Verses']], tab = list.some(x => x[0] === want) ? want as Tb : list[0][0], go = (k: Tb) => setWant(k)
  const noStat = S && !st ? <Msg>Verbo has no list of verses for this word.</Msg> : <Wait f={sf} what="The verses" />
  return (
    <>
      <Head name={[lem || tr || sid, list.find(x => x[0] === tab)![1]].join(' · ')} big={<>{lem ? <span {...lang} className="font-['Literata','Gentium_Plus','SBL_Greek','Times_New_Roman',serif] text-[1.75rem] leading-[1.3] font-normal text-[var(--word)]">{lem}</span> : tr || sid}{lem && tr && <span className="font-sans text-[1.125rem] font-semibold">{tr}</span>}{lem && canSay && <button type="button" aria-label={`Hear ${tr}`} onClick={() => say(lem, he)} className="group -my-[8px] inline-flex h-[44px] w-[44px] flex-none items-center justify-center self-center"><i className="flex h-[35px] w-[35px] items-center justify-center rounded-full bg-chip group-active:bg-tint"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4 4 0 0 1 0 6M18 6.500a7.500 7.500 0 0 1 0 11" /></svg></i></button>}</>}
        title={lem || tr || sid} sub={e ? [e[3].split(':')[0].trim(), kind(e[2], p.L), `Strong’s ${sid}`].filter(Boolean).join(' · ') : undefined} />
      <Rail name="Word sections" now={tab} className="mt-[4px]">{list.map(([k, t]) => <Tab key={k} on={k === tab} go={() => go(k)}>{t}</Tab>)}</Rail>
      <Body k={tab}>
        {tab === 'verse' && here && <Here {...here} lem={lem} tr={tr} sid={sid} fam={fam} R={R} LX={LX} M={M} go={go} />}
        {tab === 'mean' && (!X || wait ? <Wait f={lf} what="The dictionary" /> : !e || !M ? <Msg>This number isn’t in the dictionary.</Msg> : <>
          {own?.[2] && <p className="mt-[2px] mb-[10px] text-[.9375rem] text-muted">Say it: {own[2]}</p>}
          <div className="mt-[2px] mb-[12px] flex gap-[8px]">{[[N(G?.uses ?? useCount(id, e)), (G?.uses ?? useCount(id, e)) === 1 ? 'use' : 'uses'], ...(G ? [[N(G.n), G.n === 1 ? 'verse' : 'verses']] : []), ...(G?.kjv.some(x => x[0] !== 'o') ? [[G.kjv.find(x => x[0] !== 'o')![0], 'KJV, most often']] : [])].map(([a, b]) => <Tile key={b} a={a} b={b} />)}</div>
          {M.head && <p className="mb-[4px] font-serif text-[1.125rem] leading-[1.45] font-semibold">{M.head}</p>}
          {M.senses.length > 0 && <><Lbl>{own ? 'More senses' : he ? 'Meanings' : 'How it is used'}</Lbl><ol className="mt-[4px] flex flex-col gap-[12px] text-[.9375rem] leading-[1.6]">{M.senses.map((s, i) => <li key={i} className={s.n ? 'relative pl-6' : ''}>{s.n && <b className="absolute left-0 font-semibold text-muted">{s.n}</b>}<span className="font-semibold"><Segs l={s.title} /></span>{s.subs.length > 0 && <ul className="mt-1">{s.subs.map((u, j) => <li key={j} className={u.tag ? 'mt-1' : `relative pl-4 before:absolute before:left-0 before:text-muted before:content-['•'] ${u.deep ? 'ml-4' : ''}`}>{u.tag && <span className="mr-1.5 rounded-md bg-chip px-1.5 py-0.5 text-[.8125rem] text-muted">{u.tag}</span>}<Segs l={u.segs} /></li>)}</ul>}</li>)}</ol></>}
          {M.paras.length > 0 && <div className="mt-3"><Paras l={M.paras.map(segs => ({ k: 'p', segs }))} /></div>}
          {M.notes.length > 0 && <Notes l={M.notes} />}
          {own?.[4] && <><Lbl>KJV renderings</Lbl><p className="text-[.9375rem] leading-[1.5]">{own[4]}</p></>}
          {own?.[5] && <><Lbl>Where it comes from</Lbl><p className="mb-[6px] text-[.9375rem] leading-[1.5]">{own[5]}</p></>}
        </>)}
        {tab === 'family' && (!R || !X || (cross && !O && !isBad('lex/H.json')) ? <Wait f={isBad('words/roots1.json') ? 'words/roots1.json' : lf} what="The word families" /> : fam && <Family fam={fam} rel={rel} R={R} LX={LX} sid={sid} />)}
        {tab === 'stats' && (G ? <Stats G={G} show={b => { setBook(b); go('uses') }} /> : noStat)}
        {tab === 'uses' && (G ? <Verses G={G} open={book} setOpen={setBook} /> : noStat)}
        {e && <Small className="mt-[14px]">{own ? `Meaning and roots: Strong’s ${he ? 'Hebrew and Chaldee' : 'Greek'} Dictionary (James Strong, 1890, public domain).` : `Meaning: STEP Bible (STEPBible.org), Tyndale House, CC BY 4.0.${he ? '' : ' Greek entries draw on Abbott-Smith.'}`}</Small>}
      </Body>
    </>
  )
}
const Tile = ({ a, b }: { a: string; b: string }) => <div className="min-w-0 flex-1 rounded-[12px] border border-line px-[10px] py-[8px]"><b className="block text-[max(11px,.8125rem)] font-bold wrap-anywhere">{a}</b><span className="mt-[2px] block text-[max(11px,.78125rem)] text-muted">{b}</span></div>
function Notes({ l }: { l: Meaning['notes'] }) {
  const [on, setOn] = useKept('notes', false)
  return <><button type="button" aria-expanded={on} onClick={() => setOn(!on)} className="mt-[14px] flex min-h-[46px] w-full items-center justify-between rounded-[12px] bg-chip px-[14px] text-[.90625rem] font-semibold"><span>Scholar notes</span><span className="text-[.8125rem] font-medium text-muted">{on ? 'Hide' : 'Show'}</span></button>{on && <p className="mt-[10px] text-[.9375rem] leading-[1.6]"><Segs l={l} /></p>}</>
}

// ---------- the word in the verse: its form in plain words, its root and its meaning
function Here({ ref: rf, ot, w, lem, tr, sid, fam, R, LX, M, go }: { ref: string; ot: boolean; w: Words[string][number]; lem: string; tr: string; sid: string; fam: Fam | null; R?: Roots; LX: Lexes; M: Meaning | null; go: (k: Tb) => void }) {
  const [code, setCode] = useKept('code', false), rt = fam?.root ? word(R, LX, fam.root) : null, hb = fam?.heb ? word(R, LX, fam.heb) : null
  const rows: { k: string; v: string; na?: boolean; go?: () => void }[] = [{ k: 'Dictionary form', v: `${[lem, tr].filter(Boolean).join(' ')}, ${sid}` }, ...wsRows(w[4], ot).filter(r => r.k !== 'Language')]
  rows.push(rt ? { k: 'Root', v: `${[rt.lemma, rt.tr].filter(Boolean).join(' ')}, ${rt.gl}`, go: () => peek({ kind: 'word', id: rt.id }) } : { k: 'Root', v: fam?.self ? 'This word is itself a root' : fam?.text ? `${fam.text}, the root letters` : hb ? `From Hebrew ${hb.lemma} ${hb.tr}` : fam ? 'Not known' : 'Loading…', na: !fam?.any })
  const why = NOTE[`${sid} ${rf}`] ?? (fam && fam.all > 1 ? `${fam.all} words share this root.` : ''), V = M ? M.senses.length ? M.senses.slice(0, 3).map(x => ({ n: M.senses.length > 1 ? x.n : '', segs: x.title })) : M.paras.slice(0, 1).map(segs => ({ n: '', segs })) : []
  return <>
    <div className="rounded-[14px] border border-line px-[14px] py-[12px]">
      <div className="flex flex-wrap items-baseline justify-between gap-x-[10px]"><div className="min-w-0"><Lbl className="">In {rf}</Lbl><p className="mt-[2px] text-[.9375rem] text-ink2">{[w[1], gloss(w)].filter(Boolean).join(' · ')}</p></div><span lang={ot ? 'he' : 'el'} dir={ot ? 'rtl' : 'ltr'} className="font-serif text-[1.625rem] leading-[1.3] text-[var(--word)]">{form(w, ot)}</span></div>
      <dl className="mt-[8px] text-[.90625rem] leading-[1.2] wrap-anywhere">{rows.map(r => <div key={r.k} className="flex gap-[8px] py-[6px]"><dt className="w-[38%] flex-none text-muted">{r.k}</dt><dd className={`min-w-0 flex-1 ${r.na ? 'text-muted italic' : ''}`}>{r.go ? <button type="button" onClick={r.go} className={`font-semibold ${GROW}`}>{r.v} ›</button> : r.v}</dd></div>)}</dl>
      <LinkBtn go={() => setCode(!code)} open={code}>{code ? `Grammar code: ${w[4]}` : 'Show the grammar code'}</LinkBtn>
    </div>
    {why && <div className="mt-[12px] rounded-[16px] bg-chip px-[16px] py-[12px]"><p className="text-[.9375rem] leading-[1.6]">{why}</p><Strong go={() => go('family')}>See the word family ›</Strong></div>}
    {M && <><Lbl>Meaning</Lbl>{M.head && <p className="mb-[4px] font-serif text-[1.125rem] leading-[1.45] font-semibold">{M.head}</p>}{V.map((x, i) => <p key={i} className="mb-[11px] text-[.9375rem] leading-[1.6]">{x.n && <b className="mr-[8px] font-semibold">{x.n}</b>}<Segs l={x.segs} /></p>)}<Strong go={() => go('mean')}>See the full meaning ›</Strong></>}
  </>
}

// ---------- the words that share its root
type Rw = { lemma: string; he: boolean; tr: string; gl: string; s: string; me?: boolean; dash?: boolean; go?: () => void }
function Family({ fam, rel, R, LX, sid }: { fam: Fam; rel: ReturnType<typeof related>; R: Roots; LX: Lexes; sid: string }) {
  const secs: [string, Rw[]][] = [], seen = new Set<string>(), put = (h: string, l: Rw[]) => { if (l.length) secs.push([h, l]) }
  const row = (k: string): Rw | null => { const x = word(R, LX, k); return x && { lemma: x.lemma, he: k[0] === 'H', tr: x.tr, gl: x.gl, me: k === sid, s: `${k === sid ? 'You are here' : x.pos} · ${x.n === 1 && x.one ? `1 time, ${x.one}` : x.n ? `${N(x.n)} times` : 'not counted'} · ${k}`, go: () => peek({ kind: 'word', id: x.id }) } }, rows = (l: string[]) => l.map(row).filter((x): x is Rw => !!x)
  fam.list.forEach((f, i) => {
    for (const x of [...f.words, ...f.names, f.root]) if (x) seen.add(x)
    const h = i ? 'A second root, spelled alike' : 'Root'
    put(h, f.root ? rows([f.root]) : [{ lemma: f.text, he: true, tr: '', gl: 'The letters these words share', s: 'Not used as a word by itself, or not certain', me: true, dash: true }]); put('Words from this root', rows(f.words)); put('Names from this root', rows(f.names))
  })
  if (fam.par.length > 1) put('Built from', rows(fam.par))
  if (fam.heb) put('From Hebrew', rows([fam.heb]))
  put('Other connected words', rel.filter(x => !seen.has(num(x.id)) || /sense/.test(x.why)).map(x => ({ lemma: x.lemma, he: x.id[0] === 'H', tr: x.tr, gl: x.gl, s: `${x.why} · ${num(x.id)}`, go: () => peek({ kind: 'word', id: x.id }) })))
  return <>{secs.map(([h, l], i) => <Sec key={h + i} h={h} l={l} k={'f' + i} />)}{!secs.length && <Msg>No related words are known.</Msg>}<Small className="mt-[14px]">Hebrew roots follow the Brown-Driver-Briggs word index (Open Scriptures, CC BY 4.0). Greek roots follow Strong’s dictionary (1890), with doubtful links left out.</Small></>
}
const wide = (t: string) => { const n = t.normalize('NFD').replace(/[̀-֑ͯ-ׇ]/g, '').length; return n > 10 ? 'text-[.875rem]' : n > 7 ? 'text-[1.03125rem]' : 'text-[1.25rem]' }
function Sec({ h, l, k }: { h: string; l: Rw[]; k: string }) {
  const [all, setAll] = useKept(k, false)
  return <section><Lbl className="mt-[12px] mb-[6px] first:mt-[2px]">{h}</Lbl>{(all ? l : l.slice(0, 12)).map((x, i) => {
    const c = `mb-[8px] flex min-h-[62px] w-full items-center gap-[12px] rounded-[14px] bg-surface px-[12px] py-[9px] text-[.9375rem] leading-[1.35] ${x.me ? 'border-2 border-primary' : 'border border-line'} ${x.dash ? 'border-dashed' : ''}`, b = <><bdi lang={x.he ? 'he' : 'el'} className={`w-[96px] flex-none text-center font-serif leading-[1.25] wrap-anywhere ${wide(x.lemma)}`}>{x.lemma}</bdi><span className="min-w-0 flex-1"><b className="font-semibold">{x.tr}</b> {x.gl}<small className="mt-[2px] block text-[max(11px,.78125rem)] text-muted">{x.s}</small></span></>
    return x.go && !x.me ? <button key={i} type="button" onClick={x.go} className={c}>{b}</button> : <div key={i} className={c}>{b}</div>
  })}{l.length > 12 && !all && <LinkBtn go={() => setAll(true)}>Show all {l.length}</LinkBtn>}</section>
}

// ---------- how often, where, and how the King James Version says it
function Stats({ G, show }: { G: Uses; show: (b: number) => void }) {
  const [all, setAll] = useKept('bars', false), L = [...G.by].sort((a, b) => b[1].length - a[1].length || a[0] - b[0]), top = L[0][1].length, got = G.kjv.reduce((a, x) => a + x[1], 0), four = G.kjv.filter(x => x[0] !== 'o').slice(0, 4), rest = got - four.reduce((a, x) => a + x[1], 0)
  return <>
    <div className="flex gap-[8px]"><Tile a={N(G.uses)} b={G.uses === 1 ? 'time' : 'times'} /><Tile a={N(G.n)} b={G.n === 1 ? 'verse' : 'verses'} /><Tile a={N(L.length)} b={L.length === 1 ? 'book' : 'books'} /></div>
    <Lbl>Verses per book</Lbl>
    <div className="flex flex-col gap-[2px]">{(all ? L : L.slice(0, 6)).map(([b, l]) => <button key={b} type="button" onClick={() => show(b)} className="flex min-h-[30px] items-center gap-[8px] text-[.84375rem] text-ink2"><span className="w-[34%] flex-none truncate">{BOOKS[b][0]}</span><span className="min-w-0 flex-1"><i className="block h-[12px] rounded-[6px] bg-primary" style={{ width: `${Math.max(4, Math.round(100 * l.length / top))}%` }} /></span><span className="w-[44px] flex-none text-right font-semibold">{N(l.length)}<span className="sr-only"> {l.length === 1 ? 'verse' : 'verses'}. Show them</span></span></button>)}</div>
    {L.length > 6 && <LinkBtn go={() => setAll(!all)} open={all}>{all ? 'Show the top 6' : `Show all ${L.length} books`}</LinkBtn>}
    {G.kjv.length > 0 && <><Lbl>How the KJV translates it</Lbl><div className="flex flex-wrap gap-[8px]">{four.map(([w, n]) => <span key={w} className="inline-flex min-h-[44px] items-center rounded-full border border-line bg-surface px-[16px] text-[.875rem] font-medium text-ink2">{w} · {N(n)}</span>)}{rest > 0 && <span className="inline-flex min-h-[44px] items-center rounded-full border border-line bg-surface px-[16px] text-[.875rem] font-medium text-ink2">other words · {N(rest)}</span>}</div>
      <Small>{got > G.uses ? `These add up to ${N(got)} for ${many(G.uses, 'use')}, because one use can be more than one KJV word. The counts are close but not exact.` : `The app matched ${N(got)} of ${many(G.uses, 'use')} to a KJV word, so these counts are close but not exact.`} The BSB isn’t tagged word by word in the app’s data, so BSB counts can’t be shown.</Small></>}
  </>
}

// ---------- every verse, by book. A short list is all open; a long one opens a book at a time, with a box to find one
const NAMES = BOOKS.map(b => b[0])
function Verses({ G, open, setOpen }: { G: Uses; open: number | null; setOpen: (b: number | null) => void }) {
  const few = G.n <= 10, [q, setQ] = useKept('uq', ''), [picked, setPicked] = useKept('upk', false), [shut, setShut] = useKept<Record<number, boolean>>('ucl', {}), box = useRef<HTMLInputElement>(null)
  const F = useMemo(() => findIn(few ? '' : q, G.by, NAMES, t => refBook(t, true)), [q, G, few]), L = F.on ? F.bs : [...G.by.keys()].sort((a, b) => a - b), now = open === -1 ? -1 : open != null && L.includes(open) ? open : L[0] ?? -1, words = G.kjv.map(x => x[0]).filter(x => x !== 'o')
  const pick = (x: { a: string; b: number }) => { setQ(x.a); setPicked(true); setOpen(x.b); box.current?.blur() }, sug = picked ? [] : F.sug
  return <>
    {!few && <><div className="relative mb-[6px]"><input ref={box} type="text" inputMode="search" enterKeyHint="search" autoComplete="off" autoCorrect="off" autoCapitalize="off" spellCheck={false} aria-label="Find a book or verse" placeholder="Find a book or verse, like Gen 1" value={q} onChange={e => { setQ(e.target.value); setPicked(false); setOpen(null) }} onKeyDown={e => { if (e.key !== 'Enter') return; if (sug.length) pick(sug[0]); else e.currentTarget.blur() }} className="min-h-[44px] w-full rounded-[12px] border border-control bg-bg pr-[44px] pl-[12px] text-[max(16px,1rem)] outline-none placeholder:text-muted focus-visible:border-primary focus-visible:shadow-[0_0_0_1px_var(--primary)]" />{q && <button type="button" aria-label="Clear" onPointerDown={e => e.preventDefault()} onClick={() => { setQ(''); setPicked(false); setOpen(null); box.current?.focus() }} className="absolute top-0 right-0 flex h-[44px] w-[44px] items-center justify-center text-muted"><Icon n="close" size={18} /></button>}</div>
      {sug.length > 0 && <div role="group" aria-label="Suggestions" className="mb-[10px] overflow-hidden rounded-[14px] border border-line bg-surface">{sug.map(x => <button key={x.a} type="button" onClick={() => pick(x)} className="flex min-h-[46px] w-full items-center gap-[12px] px-[14px] text-[.9375rem]"><b className="min-w-0 flex-1 font-medium">{x.a}</b><small className="text-[.8125rem] text-muted">{many(x.n, 'verse')}</small></button>)}</div>}</>}
    {!L.length && <p role="status" className="py-[6px] text-[.875rem] text-muted">{F.no || 'Type a book or verse, like Genesis or Gen 1:1.'}</p>}
    {L.map(b => { const on = few ? !shut[b] : b === now, l = F.on ? G.by.get(b)!.filter(x => fits(F, x)) : G.by.get(b)!; return <section key={b}>
      <button type="button" aria-expanded={on} onClick={() => few ? setShut({ ...shut, [b]: on }) : setOpen(on ? -1 : b)} className="flex min-h-[44px] w-full items-center justify-between px-[2px] py-[10px] text-[.9375rem]"><b className="font-semibold">{BOOKS[b][0]}</b><span className="text-[.875rem] text-muted">{many(l.length, 'verse')} <span aria-hidden="true">{on ? '▾' : '▸'}</span></span></button>
      {on && <Lines l={l} words={words} />}
    </section> })}
    <Small className="mt-[10px]">Verse text: King James Version. Tap a verse to read it here; Back brings you to this list.</Small>
  </>
}
function Lines({ l, words }: { l: number[][]; words: string[] }) {
  const [n, setN] = useKept('m' + l[0]?.[0], 40), T = useData<Text>(l[0] ? `kjv/${l[0][0]}.json` : null)
  return <>{l.slice(0, n).map(([b, c, v]) => {
    const t = T?.[c]?.[v - 1], w = t ? words.find(x => rxOf(x).test(t)) : undefined, m = w ? rxOf(w).exec(t!) : null
    return <button key={c + ':' + v} type="button" onClick={() => peek({ kind: 'verse', b, c, v })} className="flex min-h-[44px] w-full flex-col items-start gap-[2px] pt-[8px] pr-[2px] pb-[10px] pl-[12px]"><span className="text-[.8125rem] font-semibold text-ref">{bookName(b)} {c}:{v}</span><span className="font-serif text-[.9375rem] leading-[1.5]">{!t ? 'Loading…' : m ? <>{t.slice(0, m.index)}<b className="font-bold">{m[0]}</b>{t.slice(m.index + m[0].length)}</> : t}</span></button>
  })}{l.length > n && <LinkBtn go={() => setN(n + 100)}>Show more ({l.length - n} left)</LinkBtn>}</>
}
