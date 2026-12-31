import { V3 } from '../lib/data'
import { peekClose, push } from '../lib/nav'
import { Arrow } from './kit'

// Noah's ark in 3D: the row that opens it (akLink, V3D). In Study for Genesis 6:5 to 9:17 it opens at the stop that holds the verse
export const arkHere = (b: number, c: number, v: number) => b === 0 && c > 5 && c < 10 && !(v && ((c === 6 && v < 5) || (c === 9 && v > 17)))
export function ArkRow({ b, c, v, any }: { b?: number; c?: number; v?: number; any?: boolean }) {
  if (!any && !arkHere(b!, c!, v!)) return null
  const at = any ? null : `${c}/${v || (c === 6 ? 5 : 1)}`
  return <button type="button" onClick={() => { peekClose(true); push('library/ark' + (at ? '/' + at : '')) }} className="mt-[8px] mb-[10px] flex w-full items-center gap-[14px] rounded-[18px] border border-line bg-chip py-[8px] pr-[12px] pl-[8px]"><img src={`${V3}data/ark/link1.webp`} width="52" height="52" alt="" loading="lazy" decoding="async" className="pic h-[52px] w-[52px] flex-none rounded-[12px] object-cover" /><span className="flex min-w-0 flex-1 flex-col gap-[2px]"><b className="text-[1rem] leading-[1.3] font-semibold">See the ark in 3D</b><small className="text-[.875rem] leading-[1.35] text-muted">{at ? `Opens at Genesis ${at.replace('/', ':')}` : 'As a box or as a ship'}</small></span><Arrow /></button>
}
