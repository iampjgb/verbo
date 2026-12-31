import { bookName } from '../lib/bible'
import { V3 } from '../lib/data'
import { peekClose } from '../lib/nav'
import { get, useStore } from '../lib/store'
import { ArkRow } from './ArkRow'
import { useFile } from './data'
import { Foot, Lbl, Main, Small } from './kit'
import { openThing } from '../things/open'
import { usePages } from './pages'
import { Body, Head, Img, Msg, VerseLine, Wait, useKept } from './parts'
import { THINGS, refsOf, type Thing } from './Tabs2'

// An animal, a plant or an object, short enough for the drawer
export default function ThingDrawer({ id }: { id: string }) {
  const [from] = useKept<{ b: number; c: number; v: number } | null>('from', null), T = useFile<{ l: Thing[] }>(THINGS)?.l, x = T?.find(t => t.key === id), has = usePages(), { ver } = useStore('prefs')
  if (!x) return <><Head title={T ? 'Not found' : 'Opening…'} /><Body>{T ? <Msg>Verbo has no page for this.</Msg> : <Wait f={THINGS} what="Things" />}</Body></>
  const at = from ?? { ...get('place'), v: 0 }, p = x.p[0], first = (x.d ?? x.u ?? x.m ?? x.s ?? [''])[0].replace(/\bPsalm(?= \d)/g, 'Psalms'), key = x.q.map(r => r.split('.').map(Number)).filter(r => !(r[0] === at.b && r[1] === at.c)), here = refsOf(x).filter(r => r[0] === at.b && r[1] === at.c && !(at.v && r[2] === at.v)).slice(0, 6)
  return (
    <>
      <Head title={x.t} sub={`${x.c} · ${x.n.toLocaleString('en-US')} ${x.n === 1 ? 'verse' : 'verses'}`} />
      <Body>
        {p && <figure className="mt-[2px] mb-[12px]"><Img src={`${V3}data/things/${p[0]}.webp`} alt={p[1] || x.t} className="block max-h-[200px] w-full rounded-[16px] bg-white object-contain" /><figcaption className="mt-[6px] text-[max(11px,.71875rem)] leading-[1.4] text-muted">{p[1] ? p[1] + ' · ' : ''}{p[2]} · resized</figcaption></figure>}
        {x.t === 'Ark, ship' && <ArkRow any />}
        <p className="text-[1.0625rem] leading-[1.5]">{x.l || (first.length > 320 ? first.slice(0, 320).replace(/\s+\S*$/, '') + '…' : first)}</p>
        {here.length > 0 && <><Lbl className="mt-[16px] mb-[2px]">{at.v ? 'Also in' : 'In'} {bookName(at.b, ver)} {at.c}</Lbl>{here.map(r => <VerseLine key={r.join()} r={r} />)}</>}
        {key.length > 0 && <><Lbl className="mt-[16px] mb-[2px]">Key verses</Lbl>{key.map(r => <VerseLine key={r.join()} r={r} />)}</>}
        <Small className="mt-[14px]">{x.e ? 'Description: Easton’s Bible Dictionary (1897, public domain). Verses' : 'Text'}: {{ o: 'Human-made Things in the Bible, Ray Pritz', a: 'Animals in the Bible, Edward R. Hope', p: 'Plants and Trees in the Bible, Robert Koops' }[x.k]}, © United Bible Societies, CC BY-SA 4.0{x.e ? '' : ', shortened. Summary and key verses: ACAI, © Mission Mutual, CC BY-SA 4.0'}.</Small>
      </Body>
      {has('things') && <Foot><Main go={() => { peekClose(true); openThing(x.key) }}>Open full page</Main></Foot>}
    </>
  )
}
