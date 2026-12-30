import { BOOKS } from '../lib/bible'

// The Greek, Hebrew and Aramaic words of the Bible (data/ilx, from STEPBible.org): { "3:16": [[word, in our letters, meaning, Strong's number, grammar code], …] }
export type Word = [string, string, string, string, string]
export type Words = Record<string, Word[]>
export const wordFile = (b: number) => `ilx/${b}.json`
export const isOT = (b: number) => BOOKS[b][2] === 'ot'
// Hebrew without its chant marks: the vowels stay
export const form = (w: Word, ot: boolean) => ot ? w[0].replace(/[\u0591-\u05AF\u05BD]/g, '') : w[0]
export const gloss = (w: Word) => (w[2] ?? '').replace(/<([^>]*)>/g, '($1)').trim()

// Aramaic words have a grammar code that starts with A, Hebrew ones with H
export function mixed(ws: Word[] | undefined): string {
  const L = (ws ?? []).filter(w => w[0]).map(w => (w[4] ?? '')[0]).filter(c => c === 'A' || c === 'H'), first = L[0], last = L[L.length - 1]
  if (!L.includes('A')) return ''
  if (!L.includes('H')) return 'Aramaic'
  return first === last ? 'Hebrew and Aramaic' : first === 'H' ? 'Hebrew, then Aramaic' : 'Aramaic, then Hebrew'
}
const known = new WeakMap<Words, Map<number, string>>()
export function language(b: number, c: number, W: Words | undefined): string {
  if (!isOT(b)) return 'Greek'
  if (!W) return 'Hebrew'
  let m = known.get(W); if (!m) known.set(W, m = new Map())
  let r = m.get(c)
  if (!r) {
    const all = Object.keys(W).filter(k => k.startsWith(c + ':')).map(k => mixed(W[k]))
    r = !all.some(Boolean) ? 'Hebrew' : all.every(x => x === 'Aramaic') ? 'Aramaic' : 'Hebrew and Aramaic'
    m.set(c, r)
  }
  return r
}

// ---------- grammar codes as short tags: "aor act ind 3s", "noun nsm", "qal perf 3ms"
type Dict = Record<string, string>
const list = (t: string): Dict => Object.fromEntries(t.split(',').map(x => x.split('=')))
const TENSE = list('P=pres,I=impf,F=fut,A=aor,R=perf,L=plpf'), VOICE = list('A=act,M=mid,P=pass,E=m/p,D=mid,O=pass,N=m/p,Q=pass,X='), MOOD = list('I=ind,S=subj,O=opt,M=imv,N=inf,P=ptc,R=ptc')
const WORD = list('PREP=prep,CONJ=conj,ADV=adv,PRT=particle,COND=if,INJ=interj,HEB=Hebrew,ARAM=Aramaic'), PART = list('N=noun,A=adj,T=art,D=dem,R=rel,P=pron,F=refl,C=recip,I=interr,X=indef,Q=corr,K=corr,S=poss')
const some = (...x: (string | undefined | false)[]) => x.filter(Boolean).join(' ')
const ending = (t: string) => { const [c, n, g] = t; return ('NGDAV'.includes(c ?? '-') ? c.toLowerCase() : '') + ('SP'.includes(n ?? '-') ? n.toLowerCase() : '') + ('MFN'.includes(g ?? '-') ? g.toLowerCase() : '') }

function greek(code: string): string {
  if (code.indexOf('+') > 0) return code.split('+').map(x => x.trim().replace(/^G\d+[A-Z]?=/, '')).filter(x => x && !/^G\d/.test(x)).map(greek).join(' + ')
  const [h, a = '', z = ''] = code.split('-')
  if (WORD[h]) return a === 'N' ? 'neg' : a === 'I' ? 'interr' : h === 'ADV' && a === 'C' ? 'adv comp' : WORD[h]
  if (h === 'V') {
    const m = /^2?([PIFARL])([AMPEDONQX])([ISOMNPR])$/.exec(a)
    return m ? some(TENSE[m[1]], VOICE[m[2]], MOOD[m[3]], /^[123][SP]$/.test(z) ? z.toLowerCase() : /^[NGDAV][SP][MFN]?$/.test(z) && ending(z)) : 'verb'
  }
  if (!PART[h]) return code.toLowerCase()
  if (/I$/.test(a)) { if (h === 'N') return a === 'PRI' ? 'name' : a === 'LI' ? 'letter' : 'noun'; if (h === 'A') return 'num' }
  const p = h === 'S' ? /^([123])[SP](.*)$/.exec(a) : /^([123])(.*)$/.exec(a), kind = h === 'N' ? { P: 'name', L: 'place', T: 'title' }[z] : ''
  return some(kind || PART[h], p?.[1], ending(p ? p[2] : a))
}

const STEM = list('q=qal,N=niph,p=piel,P=pual,h=hiph,H=hoph,t=hith,o=polel,O=polal,r=hithpolel,m=poel,M=poal,k=palel,K=pulal,Q=qal pass,l=pilpel,L=polpal,f=hithpalpel,D=nithpael,j=pealal,i=pilel,u=hothpaal,c=tiphil,v=hishtaphel,w=nithpalel,y=nithpoel,z=hithpoel')
const ASTEM = list('q=peal,Q=peil,u=hithpeel,p=pael,P=ithpaal,M=hithpaal,a=aphel,h=haphel,s=saphel,e=shaphel,H=hoph,i=ithpeel,t=hishtaphel,v=ishtaphel,w=hithaphel,o=polel,z=ithpoel,r=hithpolel,f=hithpalpel,b=hephal,c=tiphel,m=poel,l=palpel,L=ithpalpel,O=ithpolel,G=ittaphal')
const TYPE = list('p=perf,q=weqatal,i=impf,w=wayyiqtol,h=coh,j=juss,v=imv,r=ptc,s=pass ptc,a=inf abs,c=inf cs')
const SORT: Record<string, Dict> = { N: list('c=noun,g=people,p=name,x=noun,-=noun'), A: list('a=adj,c=num,g=people,o=ord,-=adj'), P: list('d=dem,f=indef,i=interr,p=pron,r=rel,-=pron'), T: list('a=affirm,d=the,e=exhort,i=interr,j=interj,m=dem,n=neg,o=obj,r=rel,-=particle') }
const person = (t: string) => { const m = /^([123]?[mfbc]?[spd]?)([acd]?)$/.exec(t); return m ? some(m[1], m[2] === 'c' && 'cstr') : '' }

function hebrew(x: string, aramaic: boolean): string {
  const [c, t = '-'] = x, rest = x.slice(2)
  switch (c) {
    case 'V': return some((aramaic ? ASTEM : STEM)[t] || 'verb', TYPE[x[2]], person(x.slice(3)))
    case 'N': case 'A': case 'P': return c === 'N' && t === 'p' ? x[2] === 'l' ? 'place' : 'name' : some(SORT[c][t] ?? SORT[c]['-'], person(rest))
    case 'T': return SORT.T[t] ?? SORT.T['-']
    case 'R': return t === 'd' ? 'prep + the' : 'prep'
    case 'C': case 'c': return 'conj'
    case 'D': return 'adv'
    case 'S': return t === 'p' ? 'suf ' + person(rest) : 'suf'
  }
  return x
}
export function grammar(code: string, ot: boolean): string {
  code = (code ?? '').trim()
  return !code ? '' : ot ? code.replace(/^[HA]/, '').split('/').filter(Boolean).map(x => hebrew(x, code[0] === 'A')).join(' + ') : greek(code)
}
