import { useState } from 'react'
import type { Go } from '../App'
import { textFile, type Text } from '../lib/bible'
import { useData } from '../lib/data'
import { push } from '../lib/nav'
import { useStore } from '../lib/store'
import { Page, Seg } from '../library/parts'
import X from './facts.json'

// Explore John 3 (the live app's explore page): the people and the places of the chapter, each with its page (the live app's old profile)
type Fact = { id: string; kind: 'Person' | 'Place'; name: string; paras: string[] }
const FACTS = X.facts as Fact[], BY_V = X.fbv as Record<string, string[]>

export default function Explore({ path, go, back }: { path: string; go: Go; back: (to: string) => void }) {
  const m = /^profile\/(.+)$/.exec(path)
  if (m) return <Profile id={decodeURIComponent(m[1])} go={go} back={() => back('explore')} />
  const [kind, setKind] = useState<'Person' | 'Place'>(path === 'explore/place' ? 'Place' : 'Person')
  return (
    <Page id="explore" title="Explore John 3" back={() => back('')} gap="gap-[12px]">
      <Seg name="People or places" list={[['Person', 'People'], ['Place', 'Places']]} now={kind} on={setKind} />
      {FACTS.filter(f => f.kind === kind).map(f => (
        <button key={f.id} type="button" onClick={() => push('profile/' + f.id)} className="card flex w-full flex-col gap-[4px] px-[16px] py-[14px] text-left active:opacity-70">
          <span className="text-[1rem] font-semibold text-ink">{f.name}</span>
          <span className="line-clamp-2 text-[.875rem] leading-[1.45] text-muted">{(f.paras[0] || '').slice(0, 110)}…</span>
        </button>))}
    </Page>
  )
}

function Profile({ id, go, back }: { id: string; go: Go; back: () => void }) {
  const f = FACTS.find(x => x.id === id), { ver } = useStore('prefs'), T = useData<Text>(textFile(ver, 42))?.[3]
  const vs = Object.keys(BY_V).filter(k => BY_V[k].includes(id)).map(k => +k.split(':')[1])
  return (
    <Page id={'profile-' + id} title={f?.name ?? ''} back={back} gap="gap-[12px]">
      {f && <>
        <span className="self-start rounded-[10px] bg-tint px-[10px] py-[4px] text-[max(11px,.75rem)] font-semibold text-primary">{f.kind}</span>
        {f.paras.map((p, i) => <p key={i} className="m-0 text-[1rem] leading-[1.6] text-ink2">{p}</p>)}
        {vs.length > 0 && <section className="flex flex-col gap-[6px]" aria-label="In John 3">
          <h3 className="text-[.8125rem] font-semibold text-muted">In John 3</h3>
          <div className="card overflow-hidden">
            {vs.map(v => <button key={v} type="button" onClick={() => go({ b: 42, c: 3, v }, true)} className="flex w-full flex-col items-start gap-[3px] px-[16px] py-[12px] text-left active:bg-chip">
              <span className="text-[.875rem] font-semibold text-primary">John 3:{v}</span>
              <span className="line-clamp-2 font-serif text-[.9375rem] leading-[1.5] text-ink">{T?.[v - 1] ?? ''}</span>
            </button>)}
          </div>
        </section>}
      </>}
    </Page>
  )
}
