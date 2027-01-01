import { bare, type Ent, type Ents, type Vix } from '../study/data'
import type { At } from '../lib/nav'

// The people and places a commentary names, linked by the live app's rules (bkScan, bkPick and nmChap in app.js): every time a name comes, and only where it is clear who is meant
const set = (s: string) => new Set(s.split(','))
const COMMON = set('There,Put,River,Rock,South,Place,Destruction,East,West,North,Skull,Field,Salt,Tower,Ben,Baal,Beer,Mark,Sin,Aven,Dor,Ford,Gate,Holy Place,Most Holy Place,On,Hen,Simon')
const PLAIN = set('Angle,Cherub,Ephah,Ephod,Forest,Highway,Judgment,Melech,Mortar,Pavement,Pillars,Plain,Pool,Ram,Rocks,Selah,So,Throne,Willows,Media,Ash,Nun,Nod,Sur,Ain,Ether,Tidal,Mash,Rosh,City,House,Valley,Mount,Sea,Well,Hill,Son,Lord,King,Queen,Israelites,Spirit,Father,Mother,Wisdom,Folly,Love,Hope,Faith,Grace,Joy,Peace,Word,Church,Temple,Adam Clarke,The')
const USUAL: Record<string, string> = { Antioch: 'l67', Moab: 'l826', Canaan: 'l276', Midian: 'l806', Amalek: 'l52', Shechem: 'l1090', Dan: 'p651', Gad: 'p933', Naphtali: 'p2134', Asher: 'p336', Zebulun: 'p2954', Issachar: 'p1320', Ishmael: 'p1306', Judah: 'l668' }
// other names of a person in the English Bibles: the person's number, then the names
const OTHER: Record<string, string[]> = Object.fromEntries('36 Abijam;57 Abram;58 Abishalom;60 Achar;102 Adoram,Hadoram;117 Xerxes;178 Aiah;311 Arodi;324 Asaiah;475 Bazlith;557 Bilgai;590 Kenan;629 Cleopas;654 Belteshazzar;701 Tabitha;705 Obal;712 Abiasaph,Asaph;758 Beeliada;822 Eliphelet;844 Elzaphan;865 Eliphelet;873 Enosh;887 Ephrath;976 Gershom;985 Jerubbaal;1012 Hadad;1013 Hadadezer;1147 Heled;1163 Hanoch;1173 Herod;1174 Herod;1186 Hezro;1200 Huram;1210 Hodaviah;1218 Hemam;1243 Hupham;1272 Imlah;1332 Ithai;1335 Zeri;1346 Aziel;1378 Jahziel;1446 Jehieli;1466 Jeconiah,Coniah;1477 Joram;1479 Jehosheba;1509 Nemuel;1528 Jerimoth;1538 Jeremoth;1560 Asarelah;1583 Reuel;1591 Jaazaniah;1618 Jehoash;1661 John;1662 John;1666 Jehoiarib;1672 Jehonadab;1689 Jehoram;1695 Jehozadak,Jozadak;1711 Jeshua;1712 Hoshea;1733 Jehucal;1744 Judas;1801 Thaddaeus;1856 Amashai;1921 Mark,John;1929 Magdalene;1970 Meunim;1975 Melchizedek;1983 Merib-baal;1990 Meraioth;1997 Mishael;1999 Shelemiah;2003 Meshillemoth;2055 Micah;2070 Mijamin;2089 Maaziah,Maadiah;2149 Nebaioth;2239 Araunah;2274 Saul;2302 Peruda;2304 Peter,Cephas;2322 Neco;2323 Perez;2325 Paseah;2330 Philip;2333 Philip;2340 Put;2342 Pilate;2352 Festus;2355 Prisca;2364 queen of Sheba;2399 Nehum;2440 Shelah;2445 Sallai;2456 Sarai;2484 Sheth;2493 Hananiah;2515 Shomer;2522 Shammoth;2523 Shimeah;2594 Shelomith;2660 Shallum;2702 Shophach;2713 Shebuel;2714 Shebuel;2716 Shephuphan;2721 Siaha;2722 Sibbecai;2724 Silvanus;2745 Jedidiah;2753 Sosipater;2774 Tarea;2819 Timothy;2858 Uriah;2859 Uriah;2924 Zechariah;2938 Zaavan;2996 Ziphion;3033 Sidon'.split(';').map(x => { const i = x.indexOf(' '); return [x.slice(0, i), x.slice(i + 1).split(',')] }))
const JESUS = 'fp1575', SPIRIT = '2365' // Christ is not a name of its own in the list; for the Holy Spirit it has only a topic

export type Name = { i: number; t: string; to: At }
type Index = { by: Record<string, string[]>; of: Record<string, string[]>; first: Record<string, string[]> }
const made = new WeakMap<Ents, Index>()
const tag = (f: Ent) => f.id.slice(1), clean = (n: string) => bare(n)
function index(E: Ents): Index {
  const had = made.get(E); if (had) return had
  const by: Index['by'] = Object.create(null), of: Index['of'] = Object.create(null), first: Index['first'] = Object.create(null)
  for (const f of E.list) {
    const k = tag(f); if (f.kind === 'event' || k === 'p995' || k === 'p1217') continue
    of[k] = [...new Set([f.name, f.alt, ...(f.kind === 'person' ? OTHER[f.n] ?? [] : [])].map(clean))].filter(n => n.length > 2 && (/^[A-ZÀ-Þ]/.test(n) || n === 'queen of Sheba'))
    for (const n of of[k]) (by[n] ??= []).push(k)
  }
  for (const n of Object.keys(by)) if (!COMMON.has(n) && !PLAIN.has(n)) (first[/^[^\s-]+/.exec(n)![0]] ??= []).push(n)
  for (const k of Object.keys(first)) first[k].sort((a, b) => b.length - a.length)
  const x = { by, of, first }; made.set(E, x); return x
}
const only = (s?: Set<string>) => !s ? undefined : s.size === 1 ? [...s][0] : null

// gives the function that finds the names of a text of this chapter; b -1: a book that isn't about one chapter
export function namer(E: Ents, V: Vix, b: number, c: number): (t: string) => Name[] {
  const X = index(E), near = (chapters: number[]) => { const m = new Map<string, Set<string>>(); for (const q of chapters) for (const l of Object.values(V.v[`${b}.${q}`] ?? {})) for (const k of l.split(' ')) for (const n of X.of[k] ?? []) { const s = m.get(n); if (s) s.add(k); else m.set(n, new Set([k])) } return m }
  const here = near([c]); let book: Map<string, Set<string>> | null = null
  const inBook = (n: string) => { if (!book) { const l: number[] = []; for (let q = 1; V.v[`${b}.${q}`]; q++) l.push(q); book = near(l) } return only(book.get(n)) }
  const count = (k: string) => E.get('f' + k)?.count ?? 0, known = new Map<string, string>()
  const who = (n: string): string => {
    const had = known.get(n); if (had !== undefined) return had
    let r = b < 0 ? null : only(here.get(n))
    if (b < 0) { /* only what the name nearly always means */ }
    else if (/^Judah?$/.test(n) && !r) r = 'l668'
    else if (r === undefined) { const pl = X.by[n].filter(k => k[0] === 'l'); r = pl.length ? pl.length === 1 ? pl[0] : inBook(n) : inBook(n); if (r === undefined && !pl.length) r = X.by[n].length === 1 ? X.by[n][0] : null }
    if (!r) { const l = [...X.by[n]].sort((p, q) => count(q) - count(p)); r = USUAL[n] ?? (l.length === 1 || (count(l[0]) >= 5 && count(l[0]) >= 4 * count(l[1])) ? l[0] : '') }
    known.set(n, r); return r
  }
  return t => {
    const out: Name[] = [], rx = /[A-ZÀ-Þ][A-Za-zÀ-ɏ]*/g; let m: RegExpExecArray | null
    while ((m = rx.exec(t))) {
      const i = m.index
      if (/^Holy (?:Spirit|Ghost)\b/.test(t.slice(i, i + 12))) { out.push({ i, t: t.slice(i, i + (t[i + 5] === 'S' ? 11 : 10)), to: { kind: 'topic', id: SPIRIT } }); rx.lastIndex = i + 10; continue }
      if (m[0] === 'Christ' && !/[A-Za-zÀ-ɏ]/.test(t[i - 1] ?? ' ')) { out.push({ i, t: 'Christ', to: { kind: 'person', id: JESUS } }); continue }
      const l = X.first[m[0]]
      if (!l || (i && /[A-Za-zÀ-ɏ-]/.test(t[i - 1]))) continue
      const n = l.find(q => t.startsWith(q, i) && !/^(?:[A-Za-zÀ-ɏ]|-[A-Za-z])/.test(t.slice(i + q.length, i + q.length + 2)))
      if (!n || /(?:\b[A-Z]\.|\b(?:Mr|Mrs|Dr|Rev|Prof|Sir|Bp|Pastor|Bishop|Archbishop|Father|Pope)\.?|\b[1-3]|\b(?:First|Second|Third))\s$/.test(t.slice(Math.max(0, i - 12), i))) continue
      const k = who(n), after = t.slice(i + n.length, i + n.length + 24), next = /^\s([A-Z][a-z]{2,})/.exec(after)
      if (!k || (k[0] === 'p' && next && !X.first[/^\s([A-Za-z]+)/.exec(after)![1]]) || (n === 'Lot' && /^s?\sof\b/.test(after))) continue // "Adam Clarke" is not Adam
      const f = E.get('f' + k); if (f) out.push({ i, t: n, to: { kind: f.kind, id: f.id } as At })
      rx.lastIndex = i + n.length
    }
    return out
  }
}
