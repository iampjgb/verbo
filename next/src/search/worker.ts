import { BOOKS, LANG, VERSIONS, bookName, headFile, refKey, verName, type Heads } from '../lib/bible'
import type { Atlas } from '../maps/atlas'
import { X, again, failed, missed, start } from './files'
import lists from './lists.json'
import { TOPICS, ent, ents, profs, span, tagOf, topicIx, topicKind, topicOf, whoOf, year, type Ent } from './people'
import { hebBook, readRefs } from './refs'
import { cap, edit, line, num, segs, yearOf } from './text'
import type { Aka, Answer, Ask, Best, Group, MyBook, MyMedia, MyNote, Row, Said, Scope, Sug, Verse } from './types'
import FACTS from './facts.json'
import GEN from '../library/gen.json'
import { toolHits } from './tools'
import { refBest, refRow, refs } from './ref'
import type { Seg } from './text'
import { bridge, first3, scan, textOf as text, tick, want, type Hit } from './verses'
import { dict, dictAgain, dictBad, original, place, usesText, type Found } from './words'

// The whole search, away from the page, so typing never waits for it. The same rules as xRunQ, xSearch and xSearchMore in the live app
const say = (m: unknown) => (self as unknown as { postMessage(m: unknown): void }).postMessage(m)
let mine: { notes: (MyNote & { low: string; says: string[] })[]; hl: Record<string, string>; bm: string[]; tags: Record<string, string[]>; names: Record<string, string>; list: string[]; media: MyMedia[]; books: MyBook[] } = { notes: [], hl: {}, bm: [], tags: {}, names: {}, list: [], media: [], books: [] }
let cur: Ask | null = null, extra = new Set<string>(), timer = 0, last = 0

const bsb = (b: number, c: number, v: number) => text('BSB', b, c, v)
const s = (n: number, w: string, many = w + 's') => `${num(n)} ${n === 1 ? w : many}`
const idTopic = (i: number): Row['at'] => ({ kind: 'topic', id: String(i) }), atOf = (f: Ent): Row['at'] => ({ kind: f.k === 'p' ? 'person' : f.k === 'l' ? 'place' : 'event', id: f.id })
const KIND = { p: 'Person', l: 'Place', e: 'Event' }
type Topic = [string, number, number]

// how a name reads in another Bible of the app: Josue is Joshua, Santiago is James
let anyName: Record<string, string> | null = null
function local(terms: string[], ver: string, whole = false): string[] | null {
  const J = X<Record<string, Record<string, string>>>('names-tl1.json'); if (!J || !terms.length || terms.length > 3) return null
  anyName ??= Object.assign({}, ...['HIL', 'ILO', 'CEB', 'ADB', 'ASD'].map(v => J[v]))
  const A = anyName!, own = J[ver] ?? A, at = (o: Record<string, string>, k: string) => Object.hasOwn(o, k) ? o[k] : undefined
  let any = false
  const o = terms.map(t => {
    t = t.replace(/[\u2018\u2019\u02BC']/g, '’')
    let e = (J[ver] && at(J[ver], t)) || at(A, t)
    if (!e && !whole && terms.length === 1 && t.length > 3) { const k = Object.keys(own).find(k => k.startsWith(t)); if (k) e = own[k] }
    if (e) any = true
    return (e || t).toLowerCase()
  })
  return any ? o : null
}

type Res = { groups: Map<Scope, Group>; ow: Found; vBy: Record<string, number>; hits: Record<string, Hit[]>; alias: Set<string>; ents: Ent[]; year: { label: string; exact: boolean } | null; top?: Row[] }
const none = (): Found => ({ words: [], cut: new Set(), verses: [], exact: false })

async function run(q: string, whole: boolean, exact: boolean, a: Ask, vers: string[], old: () => boolean): Promise<Res | null> {
  const G = new Map<Scope, Group>(), put = (k: Scope, name: string, rows: Row[], n = rows.length, x: Partial<Group> = {}) => { G.set(k, { k, name, n, rows: rows.slice(0, 60), ...x }) }
  const R: Res = { groups: G, ow: none(), vBy: {}, hits: {}, alias: new Set(), ents: [], year: null }
  if (q.length < 2) return R
  const dq = yearOf(q); if (dq) { R.year = { label: dq.label, exact: false }; timeline(dq.y, R, put); return R }
  for (const v of vers) { const h = await scan(v, q, exact, whole, old); if (!h) return null; R.hits[v] = h; R.vBy[v] = h.length }
  await tick(); if (old()) return null
  const total = Object.values(R.vBy).reduce((x, y) => x + y, 0), terms = q.split(/\s+/).filter(Boolean)

  // section headings: the reader's own Bible first, then the BSB, once for each place
  const heads: Row[] = [], at = new Set<string>(), ownH = headFile(a.ver), hs = exact ? [q] : terms
  for (const f of new Set([ownH && ownH !== 'heads.json' ? ownH : 'heads.json', 'heads.json'])) {
    const H = X<Heads>(f); if (!H) continue
    BOOKS.forEach((bk, b) => { for (const c in H[bk[0]] ?? {}) for (const h of H[bk[0]][c]) { if (h[2] === 'qa') continue; const t = h[1].toLowerCase(), k = `${b}.${c}.${h[0]}`; if (at.has(k) || !hs.every(w => t.includes(w))) continue; at.add(k); heads.push({ id: 'h' + k, name: h[1], tag: '', sub: `${bk[0]} ${c}:${h[0]}`, ic: 'h', go: { b, c: +c, v: h[0] } }) } })
  }
  put('heads', 'Headings', heads)

  // Greek and Hebrew words
  R.ow = original(q, whole, exact, g => { const p = place(g); return refKey(p.b, p.c, p.v) })
  if (total > 0 && !R.ow.exact) R.ow.words = R.ow.words.filter(w => !['close', 'sound', 'start', 'prefix'].includes(w.how))
  put('ow', 'Original words', R.ow.words.map((w, i) => ({ id: 'w' + i + w.id, name: w.name, tag: w.num, sub: w.sub, ic: 'w', ...(w.at1 != null ? { go: place(w.at1) } : { at: { kind: 'word', id: w.id } }) })), R.ow.words.length, { plus: R.ow.words.some(w => R.ow.cut.has(w.how || 'form')) })

  // people, places and events: by name, then by what is said of them
  const F = ents(), tied = new Set<number>()
  if (F && !exact) {
    let nm: Ent[] = [], ds: Ent[] = []
    for (const f of F) { if ((f.alt ? f.low + '|' + f.alt.toLowerCase() : f.low).includes(q)) nm.push(f); else if (f.desc && q.length >= 3) { const d = f.desc.toLowerCase(); if (terms.every(w => d.includes(w))) ds.push(f) } }
    const lw = local(terms, a.ver), ln = lw ? F.filter(f => { if (f.k === 'e') return false; const w = (f.name.replace(/\s*\(.*/, '') + '|' + f.alt).toLowerCase().split(/[^a-z\u2019'-]+/); return lw.every(t => w.includes(t)) }) : [], ls = new Set(ln)
    if (ln.length) { ln.sort((x, y) => y.count - x.count); nm = nm.filter(f => !ls.has(f)); ds = ds.filter(f => !ls.has(f)) }
    const is = (f: Ent) => f.low === q || f.alt.toLowerCase() === q ? 0 : 1
    nm.sort((x, y) => is(x) - is(y) || y.count - x.count); ds.sort((x, y) => y.count - x.count)
    const every = [...ln, ...nm, ...ds], names = new Set([...ln, ...nm]), n = { p: 0, l: 0, e: 0 }, L: Record<'p' | 'l' | 'e', Row[]> = { p: [], l: [], e: [] }, seen = new Set<string>()
    R.ents = every; R.alias = new Set(ln.map(f => f.id))
    every.forEach((f, i) => {
      let sub = ''
      if (i < 60) { // the live app makes rows of the first 60 only
        if (names.has(f)) sub = f.k === 'p' ? tagOf(f, true, bsb) || whoOf(f, bsb) : whoOf(f, bsb)
        else { const p = f.desc.toLowerCase().indexOf(terms[0]), x = Math.max(0, p - 40); sub = (x > 0 ? '…' : '') + f.desc.slice(x, x + 110).replace(/\s+\S*$/, '') + '…' }
        const ti = topicOf(f), T = X<Topic[]>(TOPICS)
        if (ti != null && T) { tied.add(ti); sub += `${sub ? ' · ' : ''}Topic: ${T[ti][1]} subtopics` }
        if (ls.has(f)) sub = `“${cap(q)}”${sub ? ' · ' + sub : ''}`
      }
      if (f.k === 'l') { const k = f.name + '|' + (every.length <= 60 ? sub || 'Place' : f.who || f.desc); if (seen.has(k)) return; seen.add(k) }
      n[f.k]++
      if (i < 60) L[f.k].push({ id: f.id, name: f.name + (f.alt && f.alt !== f.name ? ` (${f.alt})` : ''), tag: KIND[f.k], sub: sub || KIND[f.k], ic: f.k, at: atOf(f) })
    })
    put('people', 'People', L.p, n.p); put('places', 'Places', L.l, n.l); put('events', 'Events', L.e, n.e)
  }

  // maps and journeys of the Atlas: by title or reference, then by a stop
  const AT = !exact && q.length >= 3 ? X<Atlas>('map/atlas2.json') : null
  if (AT) {
    const l: [number, Row][] = [], add = (id: string, name: string, tag: string, r: string, more: string, stops: () => string) => { const t = `${name} ${r}`.toLowerCase().includes(q); if (t || stops().toLowerCase().includes(q)) l.push([t ? 0 : 1, { id: 'm' + id, name, tag, sub: `${r} · ${more}`, ic: 'm', at: { kind: 'map', id } }]) }
    for (const m of AT.maps) add(m.id, m.t, 'Map', m.r, m.y + (m.nonum ? '' : ` · ${m.stops.length} stops`), () => m.stops.map(x => x.n || (x.k != null ? ent('fl' + x.k)?.name : '') || '').join(' | '))
    for (const j of AT.jy) add(j.id, j.t, 'Journey', j.r, s(j.steps.length, 'step'), () => `${AT.jg.find(x => x[0] === j.j)?.[1] ?? ''} ${j.a} ${j.steps.map(x => x.b).join(' ')}`)
    put('maps', 'Maps and journeys', l.sort((x, y) => x[0] - y[0]).map(x => x[1]))
  }

  // Nave's topics. An empty entry like "Anxiety, see Care" shows the topic it points to
  const T = X<Topic[]>(TOPICS)
  if (T) {
    const I = topicIx(T), seen = new Set<number>(), out: [number, Row][] = []
    const add = (i: number, alias: string, pre: number) => { if (seen.has(i)) return; seen.add(i); if (tied.has(i)) return; const t = T[i]; out.push([pre, { id: 't' + i, name: t[0], tag: '', sub: `${alias ? `For “${alias}” · ` : ''}${s(t[1], 'entry', 'entries')} · ${s(t[2], 'reference')}`, ic: topicKind(i) === 't' ? 't' : topicKind(i), at: idTopic(i) }]) }
    T.forEach((t, i) => {
      const p = t[0].toLowerCase().indexOf(q); if (p < 0) return
      if (t[1]) return add(i, '', p === 0 ? 0 : 1)
      const e = X<Record<string, [string][]>>(`topics/${t[0][0].toUpperCase()}.json`)?.[String(i)], see = e?.[0] && /^See\s+([A-Z][A-Z' -]*[A-Z])/.exec(String(e[0][0])); if (!see) return
      const j = I.at.get(see[1].trim().toLowerCase()); if (j != null && T[j][1]) add(j, t[0], p === 0 ? 0 : 1)
    })
    put('topics', 'Topics', out.sort((x, y) => x[0] - y[0]).map(x => x[1]))
  }

  // what the person made here
  const notes: Row[] = []
  for (const n of mine.notes) {
    if (n.mb) { if (n.low.includes(q)) notes.push({ id: 'mb:' + n.id, name: n.title, tag: '', sub: 'Margin Bible', say: n.text.trim().slice(0, 140), ic: 'n', mb: n.mb }); continue } // words typed in the Margin Bible, after the notes
    const hw = n.says.find(x => x.toLowerCase().includes(q)); if (!hw && !n.low.includes(q)) continue; notes.push({ id: n.id, name: n.title || (n.dev ? 'Devotion' : 'Untitled note'), tag: '', sub: hw ? 'Handwriting: ' + hw.slice(0, 140) : (n.dev ? 'Devotion' : 'Note') + (n.ref ? ' · ' + n.ref : ''), ic: n.dev ? 'dv' : 'n', note: n.id, ...(hw ? { hw } : {}) }) }
  put('notes', 'Notes', notes)
  // highlights and bookmarks: by reference, by the words of the verse, by color, or by a tag
  const names: Record<string, string> = Object.fromEntries([...mine.list.map(t => ['t:' + t.toLowerCase(), t]), ...Object.entries(mine.names).map(([c, n]) => ['c:' + c, n])])
  const tagged = (r: string) => (mine.names[mine.hl[r]] ?? '').toLowerCase() === q || !!mine.tags[r]?.some(x => names[x]?.toLowerCase() === q)
  const verse = (r: string, label: string, ic: string, extra = ''): Row[] => {
    const m = /^(.*\S)\s+(\d+):(\d+)$/.exec(r), b = m ? BOOKS.findIndex(x => x[0] === m[1]) : -1; if (!m || b < 0) return []
    const t = text(a.ver, b, +m[2], +m[3]); if (!r.toLowerCase().includes(q) && !t.toLowerCase().includes(q) && !(extra && extra.toLowerCase() === q) && !tagged(r)) return []
    return [{ id: r, name: r + (label && ` · ${label}`), tag: '', sub: t.length > 120 ? t.slice(0, 118).replace(/\s+\S*$/, '') + '…' : t, ic, go: { b, c: +m[2], v: +m[3] } }]
  }
  put('hls', 'Highlights', Object.entries(mine.hl).flatMap(([r, k]) => { const c = (lists.colors as Record<string, string>)[k] ?? '', n = mine.names[k]; return verse(r, `${n ? n + ' · ' : ''}${c} highlight`, 'c:' + k, c) }))
  put('marks', 'Bookmarks', mine.bm.flatMap(r => verse(r, '', 'bm')))
  more(q, exact, put)
  if (!exact) put('things', 'Things', things(q))
  if (!exact) put('triv', 'Trivia', trivia(q))
  // the feasts, months, letters, money and measures, food and dictionaries: at the top when one has the very name
  lastRef = exact ? [] : refs(q); { const seen = new Set<string>(); put('ref', 'Reference', lastRef.map(refRow).filter(r => !seen.has(r.id) && !!seen.add(r.id)), undefined, { lead: lastRef.some(e => e.sc === 0) || undefined }) }
  const bk = await books(q); if (old()) return null
  const cat = CAT.filter(l => l.title.toLowerCase().includes(q)).map((l): Row => ({ id: 'c:' + l.id, name: l.title, tag: '', sub: l.sub, ic: 'bk', lib: l.id, cat: true }))
  put('books', 'Your books', [...bk.rows, ...cat], bk.rows.length + cat.length, { plus: bk.cut })
  put('media', 'Media', mine.media.filter(m => m.name.toLowerCase().includes(q) || m.low.includes(q)).map((m, i): Row => ({ id: 'md' + i + m.id, name: m.name, tag: '', sub: m.sub, ic: 'md', note: m.note })))
  return R
}

// the titles of the catalog that this app has (as the Library's shelf lists them)
const HAS = new Set(['eph', 'deut', 'dbt', 'strongs', 'easton', 'tynd', 'smith', 'isbe', ...VERSIONS.map(v => v[0].toLowerCase()), ...GEN.comms.map(c => c.id)])
const CAT = GEN.lib.filter(l => HAS.has(l.id))

// KJV words, Matthew Henry on John, and the menus and tools of the app (xRunQ in the live app)
function more(q: string, exact: boolean, put: (k: Scope, name: string, rows: Row[], n?: number, x?: Partial<Group>) => void) {
  if (!exact) put('tools', 'Menus and tools', toolHits(q).map((t, i): Row => ({ id: 'x' + i, name: t[0], tag: '', sub: (t[4] ? t[4] + ' · ' : '') + t[1], ic: 'x', act: t[3] })))
  const W = !exact ? X<Kjv>(KJV) : null
  if (W) { const one = q.split(/\s+/)[0]; put('words', 'KJV words', W.filter(w => w[0] === one || (one.length >= 4 && w[0].startsWith(one))).sort((a, b) => +(b[0] === one) - +(a[0] === one) || b[1] - a[1]).map((w): Row => ({ id: 'k' + w[0], name: cap(w[0]), tag: `{${num(w[1])}}`, sub: 'KJV concordance', ic: 'kw', path: 'library/conc/' + w[0] }))) }
  const E = X<{ L: { mh: Record<string, [number, number, string[]][]> } }>('embed.json'), MH = E?.L.mh, jn = BOOKS.findIndex(x => x[0] === 'John'), out: Row[] = []
  if (MH) for (const ch of Object.keys(MH)) for (const [a, z, ps] of MH[ch] ?? []) {
    const t = (ps ?? []).join(' '), p = t.toLowerCase().indexOf(q); if (p < 0) continue
    out.push({ id: `mh${ch}.${a}`, name: `John ${ch}:${a}${z !== a ? '\u2013' + z : ''}`, tag: '', sub: '', ic: 'cm', seg: [[(p > 50 ? '…' : '') + t.slice(Math.max(0, p - 50), p), 0], [t.slice(p, p + q.length), 1], [t.slice(p + q.length, p + q.length + 70) + '…', 0]], go: { b: jn, c: +ch, v: a }, res: 'comm' })
  }
  put('comm', 'Commentary', out)
}

// things: by name first, then by their one-line summary
type Th = { key: string; t: string; c: string; l: string; n: number; g?: number }
function things(q: string): Row[] {
  const T = q.length >= 3 ? X<{ l: Th[] }>('things.json') : null; if (!T) return []
  const w = new RegExp('(^|[^a-z])' + q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i'), l: [number, Row][] = []
  for (const x of T.l) { const a = w.test(x.t) ? x.t.toLowerCase().split(/[,(]/)[0].trim() === q ? 0 : 1 : w.test(x.l) ? 2 : 9; if (a < 9) l.push([a, { id: 'th' + x.key, name: x.t.split(/[,(]/)[0].trim(), tag: '', sub: `${x.c} · ${s(x.n, 'verse')}`, ic: 'th', thing: x.key, g: x.g ?? -1 }]) }
  return l.sort((x, y) => x[0] - y[0]).map(x => x[1])
}

// trivia facts that have all the words: the few the app always has, then those of every chapter
let facts: [string, string, string][] | null = null
function trivia(q: string): Row[] {
  const T = q.toLowerCase().split(/\s+/).filter(w => w.length > 2); if (!T.length || q.length < 3) return []
  if (!facts) {
    const d = X<(string | number)[][][]>('triv-facts3.json'), L: [string, string, string][] = [], seen = new Set<string>(), add = (t: string, r: string) => { if (seen.has(t)) return; seen.add(t); L.push([t, r, ' ' + `${t} ${r}`.toLowerCase().replace(/[^a-z0-9]+/g, ' ')]) }
    for (const f of FACTS as [string, string][]) add(f[0], f[1])
    d?.forEach((b, i) => b.forEach(x => { if (x[2] === 'd' && x[1]) add(String(x[3]), `${BOOKS[i][0]} ${x[0]}:${x[1]}`) }))
    if (!d) return L.filter(f => T.every(w => f[2].includes(' ' + w))).map(row)
    facts = L
  }
  return facts.filter(f => T.every(w => f[2].includes(' ' + w))).map(row)
}
function row(f: [string, string, string], i: number): Row {
  const m = /^(.*\S)\s+(\d+):(\d+)$/.exec(f[1]), b = m ? BOOKS.findIndex(x => x[0] === m[1]) : -1
  return { id: 'f' + i, name: f[0], tag: '', sub: f[1], ic: 'tv', ...(b >= 0 ? { at: { kind: 'verse' as const, b, c: +m![2], v: +m![3] } } : {}) }
}

// the words of the person's own books, kept in this phone's database: four places at most in a book, twenty in all
const shelf = new Map<string, { at: number; secs: { t: string; txt: string }[] }>()
const plain = (h: string) => h.replace(/<(script|style)[\s\S]*?<\/\1>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'").replace(/\s+/g, ' ').trim()
function texts(ids: string[]): Promise<Map<string, { t: string; html: string | null }[]>> {
  return new Promise(ok => {
    const out = new Map<string, { t: string; html: string | null }[]>(); if (!ids.length) return ok(out)
    let r: IDBOpenDBRequest; try { r = indexedDB.open('vnext-books', 1) } catch { return ok(out) }
    r.onupgradeneeded = () => { r.transaction?.abort() } // no books here yet: nothing is made by Search
    r.onerror = () => ok(out)
    r.onsuccess = () => { const d = r.result; try { const t = d.transaction('text', 'readonly'), st = t.objectStore('text'); for (const id of ids) { const g = st.get(id); g.onsuccess = () => { if (g.result) out.set(id, g.result.secs) } } t.oncomplete = () => { d.close(); ok(out) }; t.onerror = () => { d.close(); ok(out) } } catch { d.close(); ok(out) } }
  })
}
async function books(q: string): Promise<{ rows: Row[]; cut: boolean }> {
  const need = mine.books.filter(b => shelf.get(b.id)?.at !== b.at).map(b => b.id)
  if (need.length) { const T = await texts(need); for (const b of mine.books) { const x = T.get(b.id); if (x) shelf.set(b.id, { at: b.at, secs: x.map(s => ({ t: s.t, txt: s.html ? plain(s.html) : '' })) }) } }
  const rows: Row[] = []; let cut = false
  for (const b of mine.books) {
    const w = shelf.get(b.id); if (!w) continue; let k = 0, mo = false
    for (let i = 0; i < w.secs.length && !mo; i++) {
      const t = w.secs[i].txt, tl = t.toLowerCase(); let p = tl.indexOf(q), nn = 0
      while (p >= 0) {
        if (k >= 4 || rows.length >= 20) { mo = cut = true; break }
        const seg: Seg[] = [[(p > 40 ? '…' : '') + t.slice(Math.max(0, p - 40), p), 0], [t.slice(p, p + q.length), 1], [t.slice(p + q.length, p + q.length + 60) + '…', 0]]
        rows.push({ id: `bk${b.id}.${i}.${p}`, name: `${b.title} · ${w.secs[i].t}`, tag: '', sub: '', ic: 'bk', seg, path: `library/own/${b.id}/${i}`, hit: [t.slice(p, p + q.length), nn] }); k++; nn++; p = tl.indexOf(q, p + q.length)
      }
    }
    if (mo) break
  }
  return { rows, cut }
}

// at the top: the menus and tools whose name has every word, and the parallel stories that do
type Harm = { n: string; g: Record<string, string> }
type OtPar = { n: string; a: [string, number[][]][] }
const GOS = ['Matthew', 'Mark', 'Luke', 'John']
function topOf(q: string): Row[] {
  const tm = q.split(/\s+/).filter(Boolean), hit = (n: string) => { const w = String(n).toLowerCase().replace(/[\u2019']s\b/g, '').split(/[^a-z0-9]+/); return tm.every(t => w.some(x => x.startsWith(t))) }, top: Row[] = []
  toolHits(q).filter(t => hit(t[0])).sort((a, b) => +!a[0].toLowerCase().startsWith(q) - +!b[0].toLowerCase().startsWith(q)).slice(0, 3).forEach((t, i) => top.push({ id: 'tx' + i, name: t[0], tag: '', sub: t[1], ic: 'x', act: t[3] }))
  if (tm.length > 1) {
    const st: Row[] = []
    X<Harm[]>('harmony.json')?.forEach((e, i) => { if (Object.keys(e.g).length > 1 && hit(e.n)) st.push({ id: 'h' + i, name: e.n, tag: '', sub: 'Parallel story · ' + GOS.filter(g => e.g[g]).map(g => g + ' ' + e.g[g].split(/[,\u2013]/)[0]).join(', '), ic: 'x', path: 'library/charts/event/' + i }) })
    X<OtPar[]>('ot-parallels.json')?.forEach((e, i) => { if (hit(e.n)) st.push({ id: 'o' + i, name: e.n, tag: '', sub: 'Parallel story · ' + e.a.map(a => a[0] + ' ' + a[1][0][0]).join(', '), ic: 'x', path: 'library/charts/event/o' + i }) })
    top.push(...st.slice(0, 3))
  }
  return top.slice(0, 5)
}

// a year such as 30 BC: events and people of that time
function timeline(Y: number, R: Res, put: (k: Scope, name: string, rows: Row[], n?: number, x?: Partial<Group>) => void) {
  const P = profs(), F = ents(); if (!P || !F) return
  const far = (y: number) => { const d = y - Y; return d === 0 ? 'that year' : `${Math.abs(d)} ${Math.abs(d) === 1 ? 'year' : 'years'} ${d > 0 ? 'later' : 'earlier'}` }
  const evs = P.ev.flatMap((e, i) => { const f = ent('fe' + i); return e && e.y != null && f ? [{ y: +e.y, f }] : [] }), by = (a: { y: number }, b: { y: number }) => Math.abs(a.y - Y) - Math.abs(b.y - Y) || a.y - b.y
  let near = evs.filter(e => Math.abs(e.y - Y) <= 200).sort(by)
  if (!near.length) near = evs.sort((a, b) => Math.abs(a.y - Y) - Math.abs(b.y - Y)).slice(0, 6)
  const all = P.p.flatMap((p, i) => { const f = ent('fp' + i); return p && f ? [{ b: p.b, d: p.d, f }] : [] })
  const then = all.filter(p => p.b != null && p.d != null && p.b <= Y && Y <= p.d).sort((x, y) => (y.d! - y.b!) - (x.d! - x.b!)), edge = all.filter(p => (p.b != null && p.d == null && Math.abs(p.b - Y) <= 20) || (p.d != null && p.b == null && Math.abs(p.d - Y) <= 20))
  const pp: Row[] = [...then, ...edge].map(p => ({ id: p.f.id, name: p.f.name, tag: 'Person', sub: (p.b != null && p.d != null ? 'Alive then · lived ' : '') + span(p.b, p.d), ic: 'p', at: atOf(p.f) })), ev = (l: typeof near): Row[] => l.map(e => ({ id: e.f.id, name: e.f.name, tag: 'Event', sub: `About ${year(e.y)} · ${far(e.y)}`, ic: 'e', at: atOf(e.f) }))
  const same = near.filter(e => e.y === Y); R.year!.exact = same.length > 0
  const rows = [...ev(same), ...pp, ...ev(near.filter(e => e.y !== Y))]
  put('tl', 'Timeline · ' + R.year!.label, rows, rows.length, { note: !same.length && rows.length ? `Nothing is dated exactly ${R.year!.label}. These are the closest.` : '' })
}

const GREEK: Record<string, string> = { elias: 'Elijah', esaias: 'Isaiah', eliseus: 'Elisha', jeremias: 'Jeremiah', osee: 'Hosea', noe: 'Noah', sara: 'Sarah', agar: 'Hagar', rachab: 'Rahab', booz: 'Boaz', ozias: 'Uzziah', ezekias: 'Hezekiah', josias: 'Josiah', achaz: 'Ahaz', manasses: 'Manasseh', roboam: 'Rehoboam', gedeon: 'Gideon', jephthae: 'Jephthah', melchisedec: 'Melchizedek', thara: 'Terah', phares: 'Perez', esrom: 'Hezron', naasson: 'Nahshon', messias: 'Messiah' }
const KJV = 'conc/en-index.json'
type Kjv = [string, number][]

// a spelling fix, when nothing was found: a word of the KJV or a name, one letter off (two in a long word)
function fix(q: string): string {
  if (!/^[a-z]{5,}$/.test(q)) return ''
  const near = (C: [string, number][]) => {
    let b: [string, number, number] | null = null
    for (const [w, n] of C) { if (w[0] !== q[0] || w.length < q.length - 1) continue; const d = edit(q, w); if (d <= (q.length >= 8 ? 2 : 1) && (!b || d < b[1] || (d === b[1] && n > b[2]))) b = [w, d, n] }
    if (!b) for (const [w, n] of C) if (w[0] !== q[0] && w.length === q.length && n >= 10 && w.slice(1) === q.slice(1) && (!b || n > b[2])) b = [w, 1, n]
    return b?.[0] ?? ''
  }
  return near([...(X<Kjv>(KJV) ?? []).map(w => [w[0], w[1]] as [string, number]), ...lists.facts.map(n => [n, 99999] as [string, number])]) || near((ents() ?? []).filter(f => f.k !== 'e').map(f => [f.base, f.count + 10]))
}

function bestOf(ql: string, a: Ask, R: Res): Best | null {
  const F = ents(), P = profs(); let B: (Best & { n: number }) | null = null
  if (F && (a.scope === 'all' || a.scope === 'people')) {
    // John is not first of all Jonas, who is also called John
    const big = (l: Ent[]) => l.length && !l.some(f => f.low === ql) && F.some(x => !l.includes(x) && x.count > l[0].count && (x.base === ql || x.low.startsWith(ql + ' '))) ? [] : l
    const full = big(F.filter(f => f.low === ql || f.alt.toLowerCase() === ql)), aka = full.length ? [] : F.filter(f => f.k === 'p' && (P?.p[+f.id.slice(2)]?.a ?? []).some(x => x.toLowerCase() === ql)), part = full.length || aka.length ? [] : F.filter(f => f.base === ql)
    const same = full.length ? full : aka.length === 1 && big(aka).length ? aka : part.length === 1 && !F.some(x => x !== part[0] && x.low.startsWith(ql + ' ')) ? part : []
    if (same.length) {
      const f0 = same.slice().sort((x, y) => +(x.k === 'e') - +(y.k === 'e') || y.count - x.count)[0], alt = f0.k === 'p' ? F.filter(x => x.k === 'p' && x.low.startsWith(ql + ' ')).sort((x, y) => y.count - x.count)[0] : null
      const f = alt && alt.count >= 100 && alt.count >= 20 * (f0.count || 1) ? alt : f0, i = +f.id.slice(2), pp = f.k === 'p' ? P?.p[i] : null, pl = f.k === 'l' ? P?.pl[i] : null, pe = f.k === 'e' ? P?.ev[i] : null
      const facts: [string, string][] = [], sp = span(pp?.b, pp?.d), plain = f.name.replace(/\s*\(.*\)\s*$/, '')
      if (sp) facts.push(['Lived', sp]); else if (pe?.y != null) facts.push(['When', 'about ' + year(+pe.y)])
      facts.push(['In the Bible', s(f.count, 'verse')])
      const twins = F.filter(x => x.k === f.k && x.base === f.base).length, a2 = (pl?.a ?? pe?.a ?? []).filter(x => x.toLowerCase() !== f.base)
      let sub = f.k === 'p' ? 'Person' : f.k === 'l' ? f.who || pl?.t || 'Place' : 'Event'
      if (f.k === 'p') { const t = tagOf(f, true, bsb); if (t) sub += ' · ' + t }
      if (twins > 1) sub += ` · one of ${twins} named ${plain}`; else if (f.k !== 'p' && a2.length) sub += ' · also called ' + a2[0]
      B = { id: f.id, kind: 'ent', n: f.count, name: f.name, sub, ic: f.k, facts, at: atOf(f) }
    }
  }
  if (a.scope === 'all' || a.scope === 'ow') {
    const w = R.ow.words.filter(w => w.how === 'exact' || w.how === 'loose' || w.how === 'prefix').sort((x, y) => +(x.how !== 'exact') - +(y.how !== 'exact') || y.n - x.n)[0]
    if (w?.e && (!B || B.n < w.n)) B = { id: w.id, kind: 'word', n: w.n, name: w.name, sub: [w.lab, String(w.e[0]).split(',')[0], w.e[3]].filter(Boolean).join(' · '), ic: 'w', facts: [['In the Bible', usesText(w.n) || 'Not counted'], ['Strong’s', w.num]], at: { kind: 'word', id: w.id } }
  }
  return B
}

function akaOf(ql: string): Aka | null {
  const to = Object.hasOwn(GREEK, ql) ? GREEK[ql] : '', w = to ? X<Kjv>(KJV)?.find(x => x[0] === ql) : null; if (!w) return null
  const f = ents()?.filter(f => f.k === 'p' && f.base === to.toLowerCase()).sort((x, y) => y.count - x.count)[0], from = cap(ql)
  return { from, to, text: `${from} is the Greek spelling of ${to}. The KJV New Testament uses it ${s(w[1], 'time')}. The BSB spells it ${to}.`, at: f && atOf(f) }
}

// the list under the box while someone types
function suggest(ql: string, q: string, a: Ask, R: Res, A: Answer): Sug[] {
  const F = ents(), any = a.scope === 'all', want = (k: Scope) => any || a.scope === k, k1 = ({ people: 'p', places: 'l', events: 'e' } as Record<string, string>)[a.scope], cp = (n: number) => any ? n : 6, G = (k: Scope) => R.groups.get(k)
  const at = (n: string) => { const l = n.toLowerCase(); if (l.startsWith(ql)) return 0; const m = l.indexOf(' ' + ql); return m >= 0 ? m + 1 : -1 }
  const cut = (n: string, p: number): [string, 0 | 1][] => p < 0 || p >= n.length ? [[n, 0]] : [[n.slice(0, p), 0], [n.slice(p, p + ql.length), 1], [n.slice(p + ql.length), 0]]
  type R1 = Extract<Sug, { t: 'row' }>
  const ppl: (R1 & { k: 'p' | 'l' | 'e' })[] = [], out: Sug[] = [], T = X<Topic[]>(TOPICS), tied = new Set<number>()
  if (F) {
    const l = F.map(f => { const x = at(f.name); return [f, x < 0 && f.alt.toLowerCase().startsWith(ql) ? f.name.length + 2 : x] as const }).filter(x => x[1] >= 0).sort((x, y) => +(x[1] > 0) - +(y[1] > 0) || +(x[0].k === 'e') - +(y[0].k === 'e') || y[0].count - x[0].count), seen = new Set<string>()
    for (const [f] of l.slice(0, 8)) { const j = topicOf(f); if (j != null) tied.add(j) }
    for (const [f, x] of l) {
      if (ppl.length >= cp(4)) break
      const key = f.k + f.base; if (seen.has(key) || (!any && f.k !== k1)) continue
      seen.add(key)
      const ti = topicOf(f), t = f.k === 'l' ? profs()?.pl[+f.id.slice(2)]?.t : ''
      ppl.push({ t: 'row', k: f.k, seg: cut(f.name + (f.alt && f.alt !== f.name ? ` (${f.alt})` : ''), x), sub: f.k === 'p' ? ['Person', tagOf(f, false, bsb), ti != null && T ? `Topic: ${T[ti][1]} subtopics` : ''].filter(Boolean).join(' · ') : f.k === 'l' ? 'Place' + (t && t !== 'Place' ? ' · ' + t : '') : 'Event', ic: f.k, at: atOf(f) })
    }
    if (!any && !k1) ppl.length = 0
  }
  const tps: Sug[] = [], heads: Sug[] = [], ow: Sug[] = []
  if (T && want('topics')) for (let i = 0; i < T.length && tps.length < cp(1); i++) { const t = T[i], x = t[1] && !tied.has(i) ? at(t[0]) : -1; if (any ? x === 0 : x >= 0) tps.push({ t: 'row', seg: cut(t[0], x), sub: `Topic · ${s(t[1], 'subtopic')} · ${s(t[2], 'reference')}`, ic: 't', at: idTopic(i) }) }
  if (want('heads')) for (const h of G('heads')?.rows ?? []) { const x = at(h.name); if (x >= 0 && heads.length < cp(1)) heads.push({ t: 'row', seg: cut(h.name, x), sub: 'Section heading · ' + h.sub.replace(/:\d+$/, ''), ic: 'h', go: h.go }) }
  if (want('ow')) for (const w of R.ow.words.filter(w => w.how && w.how !== 'meaning' && w.e).slice(0, cp(2))) { const n = w.how === 'exact' ? w.name.length : w.name.toLowerCase().startsWith(ql) ? ql.length : 0; ow.push({ t: 'row', seg: [[w.name.slice(0, n), 1], [w.name.slice(n), 0]], sub: [w.lab, String(w.e![0]).split(',')[0], w.e![3], w.num, usesText(w.n)].filter(Boolean).join(' · '), ic: 'w', at: { kind: 'word', id: w.id } }) }
  if (R.year && want('tl') && G('tl')?.n) { const l = G('tl')!.rows, ne = l.filter(x => x.ic === 'e').length, np = l.length - ne; out.push({ t: 'row', seg: [[R.year.label, 1], [' on the timeline', 0]], sub: 'Timeline · ' + [ne ? s(ne, 'event') : '', np ? s(np, 'person', 'people') : ''].filter(Boolean).join(' and '), ic: 'd', scope: 'tl' }) }
  const c = (k: Scope) => G(k)?.n ?? 0, pls = (k: Scope) => num(c(k)) + (G(k)?.plus ? '+' : '')
  if (any) {
    const phrase = (v: Verse) => ql.includes(' ') && v.seg.some(g => g[1] && g[0].replace(/\W+/g, ' ').toLowerCase().startsWith(ql.replace(/\W+/g, ' '))) ? 0 : 1
    const vs = A.verses.filter(v => v.seg.some(g => g[1])).map((v, i) => [v, i, phrase(v)] as const).sort((x, y) => x[2] - y[2] || x[1] - y[1]).slice(0, ppl.length || tps.length ? 2 : 3)
    if (vs.length) { out.push({ t: 'head', k: 'bible', name: 'Bible · ' + A.sv, n: num(c('bible')) }); for (const [v] of vs) out.push({ t: 'row', verse: true, seg: line(v.seg), sub: v.ref, ic: 'b', at: { kind: 'verse', b: v.b, c: v.c, v: v.v } }) }
    if (A.bridge.length) out.push({ t: 'chips', label: cap(ql) + ' in the BSB', list: A.bridge })
    if (ppl.length) { const NM = { p: ['people', 'People'], l: ['places', 'Places'], e: ['events', 'Events'] } as const, k = ppl[0].k, one = ppl.every(x => x.k === k); out.push({ t: 'head', k: one ? NM[k][0] : 'people', name: one ? NM[k][1] : 'People and places', n: num(one ? c(NM[k][0]) : c('people') + c('places') + c('events')) }, ...ppl.slice(0, vs.length ? 2 : 4)) }
    if (tps.length) out.push({ t: 'head', k: 'topics', name: 'Topics', n: num(c('topics') || 1) }, ...tps)
    if (ow.length) out.push({ t: 'head', k: 'ow', name: 'Original words', n: pls('ow') }, ...ow)
    if (heads.length) out.push({ t: 'head', k: 'heads', name: 'Headings', n: num(c('heads')) }, ...heads)
    const n = G('notes')?.rows[0]; if (n) out.push({ t: 'head', k: 'notes', name: 'Notes', n: num(c('notes')) }, { t: 'row', seg: [[n.name, 1]], sub: n.sub, ic: n.ic, note: n.note, mb: n.mb })
  } else { if (R.ow.exact) out.push(...ow); if (ppl[0]) out.push(ppl[0]); out.push(...tps, ...ppl.slice(1)); if (!R.ow.exact) out.push(...ow); out.push(...heads) }
  if (!out.length) return out
  const nm = ({ people: 'people', places: 'places', events: 'events', topics: 'topics', heads: 'headings', ow: 'original words', tl: 'timeline' } as Record<string, string>)[a.scope] ?? 'results'
  const what = [['Bible', c('bible')], ['People and places', c('people') + c('places') + c('events')], ['Topics', c('topics')], ['Original words', c('ow'), G('ow')?.plus], ['Notes', c('notes')]].filter(x => x[1]).map(x => `${x[0]} ${num(x[1] as number)}${x[2] ? '+' : ''}`).join(' · ')
  return [...out.slice(0, any ? 18 : 6), { t: 'row', seg: [[any ? `See all results for “${q.trim()}”` : `See all ${nm} for “${q.trim()}”`, 0]], sub: any ? what || 'Verses, words, notes and more' : `Showing ${nm} only · tap All to see everything`, ic: 's' }]
}

const LAB: [RegExp, string][] = [[/money\.json|measure\.json|tyn\/|smith/, 'Reference'], [/en-index|names-tl/, ''], [/things\.json/, 'Things'], [/triv-facts/, 'Trivia'], [/embed\.json|harmony|ot-parallels/, ''], [/topics/, 'Topics'], [/atlas/, 'Maps'], [/prof\.json/, 'The timeline'], [/heads/, 'Headings'], [/fact|who|people2|places/, 'People and places'], [/conc|lex/, 'Original words']]
let lastRef: ReturnType<typeof refs> = []
const ORDER: Scope[] = ['tl', 'bible', 'people', 'places', 'maps', 'things', 'events', 'ref', 'topics', 'ow', 'triv', 'heads', 'words', 'comm', 'books', 'tools', 'notes', 'hls', 'marks', 'media']

async function go(a: Ask) {
  const old = () => cur !== a, q0 = a.q.toLowerCase(), m = q0.match(/^["\u201C\u201D](.+?)["\u201C\u201D]?$/), exact = !!m, ql = m ? m[1].trim() : q0.trim()
  const strong = /^[gh]\s?0*\d{1,4}$/i.test(a.q.trim()), ref = !strong && !yearOf(a.q) && readRefs(a.q, X<number[][]>('conc/vmap.json') ?? undefined).refs.length > 0, heb = !ref && /^[a-z' ]{3,}$/i.test(a.q.trim()) && hebBook(a.q.trim().toLowerCase().replace(/[^a-z]/g, '')) >= 0
  if (a.sv) extra.add(a.sv)
  missed.clear()
  const vers = [...new Set([a.ver, ...first3(a.ver), ...extra])], short = ref || ql.length < 3 || !!yearOf(ql), w0 = ref ? null : want(vers), W = short || !w0 ? { have: 1, of: 1, bad: false } : w0
  bibles = !short && !W.bad && W.have < W.of
  let R: Res | null = ref ? { groups: new Map(), ow: none(), vBy: {}, hits: {}, alias: new Set(), ents: [], year: null } : await run(ql, false, exact, a, vers, old), fixed = '', used = ql
  if (!R || old()) return
  const count = (r: Res) => [...r.groups.values()].reduce((x, g) => x + g.n, 0) + Object.values(r.vBy).reduce((x, y) => x + y, 0) + r.ow.verses.length
  if (!ref && !exact && !count(R)) {
    await new Promise(r => setTimeout(r, 120)); if (old()) return // typing may go on: a fix comes only after a short rest
    const w = fix(ql); if (w) { const r = await run(w, true, false, a, vers, old); if (!r) return; R = r; fixed = cap(w); used = w }
  }
  const { vBy } = R, best0 = VERSIONS.map(v => v[0]).filter(v => vBy[v]).sort((x, y) => vBy[y] - vBy[x])[0]
  let sv = a.sv && vBy[a.sv] ? a.sv : vBy[a.ver] || !best0 ? a.ver : best0, hits = R.hits[sv] ?? []
  const orig = !hits.length && !best0 && R.ow.verses.length > 0, tag = new Map<Hit, string>()
  if (orig) { sv = a.ver; hits = R.ow.verses.map(([g, w]) => { const p = place(g), h: Hit = [0, p.b, p.c, p.v]; tag.set(h, w); return h }); vBy[sv] = hits.length }
  const by = new Map<number, number>(); for (const h of hits) by.set(h[1], (by.get(h[1]) ?? 0) + 1)
  const br = LANG[sv] && !vBy.BSB ? bridge(sv, hits) : []
  let list = hits, range = 'all'
  if (a.scope === 'bible' && a.range !== 'all') { const g = (lists.groups as [string, string, number, number][]).find(x => x[0] === a.range), b = /^b\d+$/.test(a.range) ? +a.range.slice(1) : -1, f = hits.filter(h => g ? h[1] >= g[2] && h[1] <= g[3] : a.range === 'ot' ? h[1] < 39 : a.range === 'nt' ? h[1] >= 39 : h[1] === b); if (f.length || bibles) { list = f; range = a.range } }
  if (a.sort !== 'order') list = list.map((h, i) => [h, i] as const).sort((x, y) => y[0][0] - x[0][0] || x[1] - y[1]).map(x => x[0])
  const terms = exact ? [used] : used.split(/\s+/).filter(Boolean)
  const verses: Verse[] = list.slice(0, a.scope === 'bible' ? 200 : 5).map(h => { const [, b, c, v] = h, t = text(sv, b, c, v), w = tag.get(h), en = LANG[sv] && !w ? bsb(b, c, v) : ''; return { b, c, v, ref: `${bookName(b, sv)} ${c}:${v}${w ? ' · ' + w : orig ? '' : ' · ' + sv}`, seg: w ? [[t || 'Getting this verse…', 0]] : segs(t, terms, !fixed), ...(en ? { en, enRef: `BSB · ${refKey(b, c, v)}` } : {}) } })
  R.groups.set('bible', { k: 'bible', name: 'Bible', n: hits.length, rows: [] })
  if (ref) R.groups.clear()
  const groups = (R.groups.get('ref')?.lead ? ['tl', 'ref', ...ORDER.filter(k => k !== 'tl' && k !== 'ref')] as Scope[] : ORDER).flatMap(k => { const g = R!.groups.get(k); return g && (g.n || a.scope === k) ? [g] : [] }), n = (k: Scope) => R!.groups.get(k)?.n ?? 0, total = groups.reduce((x, g) => x + g.n, 0)

  // the start of a name (Josh): people come first, unless the letters are a word of the Bible by themselves
  const begins = a.scope === 'all' && !ref && ql.length >= 2 && !!R.groups.get('people')?.rows.some(r => r.name.toLowerCase().startsWith(ql)) && !R.ow.words.some(w => w.how === 'exact' || w.how === 'loose') && !X<Kjv>(KJV)?.some(w => w[0] === ql)
  // what is still on its way, and what couldn't be had
  const names = new Set<string>(); let load = false
  if (!ref && ql.length >= 2) {
    if (!exact && !yearOf(ql) && !dict()) load = true
    if (W.bad) names.add('Some Bible books')
    if (!W.bad && W.have < W.of) load = true
    for (const f of missed) { if (/^(bsb|kjv|web|adb|asd|ceb|ilo|hil)\//.test(f)) continue; if (failed(f)) { const l = LAB.find(x => x[0].test(f)); if (l?.[1]) names.add(l[1]) } else load = true }
    if (dictBad()) names.add('Original words')
  }
  const off = !navigator.onLine, l = [...names]
  const A: Answer = {
    n: a.n, q: a.q, ql, exact, fixed, total, plus: groups.some(g => g.plus), vBy, sv, books: [...by].sort((x, y) => x[0] - y[0]), shown: list.length, range, verses, phrase: a.sort !== 'order' && !fixed && terms.length > 1 && list[0]?.[0] >= 100,
    vNote: orig || vBy[a.ver] || sv === a.ver || !vBy[sv] ? '' : LANG[sv] && !LANG[a.ver] ? `${{ tl: 'Tagalog', ceb: 'Cebuano', ilo: 'Ilocano', hil: 'Hiligaynon' }[LANG[sv]]} words, found in ${verName(sv).replace(/\s*\(\d+\)$/, '')}. The BSB wording is under each verse.` : `No results in ${a.ver}. ${num(vBy[sv])} in ${verName(sv).replace(/\s*\(\d+\)$/, '')}.`,
    bridge: br, orig, terms, walk: orig ? [] : list.slice(0, 200).map(h => [h[1], h[2], h[3]]), groups, top: a.scope === 'all' && !ref && !exact && ql.length >= 3 && !R.year ? topOf(ql) : [], begins, best: null, aka: null, sug: [], miss: [], load, bibleLoad: !short && W.have < W.of && !W.bad, pct: Math.floor(W.have / W.of * 100), off,
    names: l.length > 3 ? 'Some parts of Search' : l.map((x, i) => i ? x.replace(/^The /, 'the ') : x).join(', ').replace(/, ([^,]*)$/, ' and $1'),
  }
  if (!ref && !exact && ql.length >= 2 && !R.year) {
    const lw = local(used.split(/\s+/), a.ver, true), nm = lw && !(ents() ?? []).some(f => f.base === used) ? lw.join(' ') : used
    if (a.scope === 'all') A.aka = akaOf(nm)
    if (!A.aka) A.best = bestOf(nm, a, R)
    // a feast, month, letter, coin or measure of this very name; a person or a place of that name comes first
    const e = a.scope === 'all' || a.scope === 'ref' ? lastRef.find(x => x.sc === 0 && x.f.length) : null, B = A.best
    if (e && ql.length >= 3 && !(B && B.kind === 'ent' && B.id.charAt(1) !== 'e')) A.best = refBest(e)
    if (a.sug) A.sug = suggest(nm, a.q, a, R, A)
  } else if (R.year && a.sug) A.sug = suggest(ql, a.q, a, R, A)
  if (a.scope === 'all' && !ref && ql.length >= 3 && total && !R.year) {
    if (!hits.length) A.miss.push('Bible'); else for (const v of vers) if (vBy[v] === 0) A.miss.push(v)
    for (const [k, x] of [['people', 'People'], ['places', 'Places'], ['topics', 'Topics'], ['ow', 'Original words'], ['heads', 'Headings'], ['notes', 'Notes']] as [Scope, string][]) if (!n(k)) A.miss.push(x)
  }
  if (heb) A.best = null
  if (!old()) say({ t: 'got', A })
}

// ideas for the empty page: the people and places named most in the chapter being read, and its headings
let where: { b: number; c: number; ver: string } | null = null
function ideas() {
  if (!where) return
  const { b, c, ver } = where, F = ents(), V = X<{ v: Record<string, Record<string, string>> }>('vix.json'), hf = headFile(ver), own = hf ? X<Heads>(hf) : null, std = X<Heads>('heads.json')
  if (!F || !V || !std || (hf && !own && !failed(hf))) return
  const n = new Map<string, number>(); for (const t of Object.values(V.v[`${b}.${c}`] ?? {})) for (const x of t.split(' ')) if (/^[pl]\d+$/.test(x)) n.set(x, (n.get(x) ?? 0) + 1)
  const l = new Set<string>(); for (const [k] of [...n].sort((x, y) => y[1] - x[1])) { const f = ent('f' + k); if (f && l.size < 5) l.add(f.name.replace(/\s*\(.*\)\s*$/, '')) }
  const h = (H: Heads | null) => (H?.[BOOKS[b][0]]?.[c] ?? []).filter(x => !x[2]).map(x => x[1]), hs = h(own).length ? h(own) : h(std)
  where = null; say({ t: 'from', k: `${b}.${c}.${ver}`, l: [...l, ...hs.slice(0, 2)] })
}

function ask() { timer = 0; last = performance.now(); ideas(); if (cur) { cur = { ...cur }; void go(cur) } }
// files that come in run the search again: soon after the first, then now and then while whole Bibles arrive
let bibles = false
const later = () => { if (!timer) timer = self.setTimeout(ask, Math.max(30, last + (bibles ? 1000 : 120) - performance.now())) }

self.addEventListener('message', e => {
  const m = (e as MessageEvent<Said>).data
  if (m.t === 'init') start(m.v3, later)
  else if (m.t === 'mine') { mine = { hl: m.hl, bm: m.bm, tags: m.tags, names: m.names, list: m.list, media: m.media, books: m.books, notes: m.notes.map(n => ({ ...n, low: n.text.toLowerCase(), says: words(n.html) })) }; if (cur) later() }
  else if (m.t === 'from') { where = { b: m.b, c: m.c, ver: m.ver }; ideas() }
  else if (m.t === 'ask') { cur = m.ask; void go(cur) }
  else { again(); dictAgain(); ask() }
})
// words a person added to their handwriting
function words(h: string): string[] {
  if (!h.includes('data-say="')) return []
  return [...h.matchAll(/<figure\b[^>]*\bdata-say="([^"]*)"[^>]*>/g)].map(m => m[1].replace(/&nbsp;/g, ' ').replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim()).filter(Boolean)
}
