import { Icon } from '../ui/Icon'
import { Low } from '../ui/Low'
import { useChoices } from './split-content'

// What to show below the Bible text: every commentary, the chapter guide, your notes, and every Bible
export function BelowSheet({ b, c, now, pick, onClose }: { b: number; c: number; now: string; pick: (res: string) => void; onClose: () => void }) {
  const list = useChoices(b, c)
  return (
    <Low name="Show below the Bible text" title="Show below" max={80} tall onClose={onClose}>{close => <>
        {list.map(x => <div key={x.res}>
          {x.group && <h3 className="mx-[20px] mt-[14px] mb-[2px] text-[.8125rem] font-semibold text-ink2">{x.group}</h3>}
          <button type="button" aria-pressed={x.res === now} onClick={() => { pick(x.res); close() }} className="flex min-h-[52px] w-full items-center gap-[14px] px-[20px] py-[10px]">
            <span className="flex min-w-0 flex-1 flex-col"><span className="text-[1rem] font-semibold">{x.name}</span><span className="text-[.8125rem] text-muted">{x.sub}</span></span>
            {x.res === now && <span className="text-primary"><Icon n="check" size={20} /></span>}
          </button>
        </div>)}
        <p className="mx-[20px] mt-[14px] mb-[24px] text-[.8125rem] leading-[1.45] text-muted">With the panes linked, scrolling either one keeps the other on the same verse.</p>
    </>}</Low>
  )
}
