import { V3, isBad, useData } from '../lib/data'
import { licence } from '../study/data'
import { Low } from './low'

// The large view of a picture beside a heading, with its maker and licence
type Pic = [by: string, licence: string, page: string, w: number, h: number, kind?: string, about?: string]
export default function Picture({ id, name, about, onClose }: { id: string; name: string; about: string; onClose: () => void }) {
  const x = useData<{ s: Record<string, Pic> }>('scene/scenes5.json')?.s[id]
  return (
    <Low name={name} sub={about} max={92} body="px-[20px] pb-[24px]" onClose={onClose}>
      {x ? <figure className="mt-[2px] mb-[12px]">
        <img src={`${V3}data/scene/${id}.webp`} alt={x[6] || `${name}, as pictured by ${x[0]}`} style={{ aspectRatio: `${x[3]}/${x[4]}` }} className="pic block max-h-[66vh] w-full rounded-[14px] bg-chip object-contain" />
        <figcaption className="mt-[4px] text-[max(11px,.6875rem)] text-muted">{x[0]} · <a className="underline" href={licence(x[1])} target="_blank" rel="noopener">{x[1]}</a> · <a className="underline" href={x[2]} target="_blank" rel="noopener">{x[5] === 'ai' || x[5] === 'sw' ? 'Source' : 'Wikimedia Commons'}</a> · resized{x[5] === 'ai' ? ' · made with AI' : ''}</figcaption>
      </figure> : <p role="status" className="py-4 text-muted">{isBad('scene/scenes5.json') ? 'This picture couldn’t be loaded.' : 'Loading…'}</p>}
    </Low>
  )
}
