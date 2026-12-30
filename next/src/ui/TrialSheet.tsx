import { useState } from 'react'
import { V3 } from '../lib/data'
import { eraseTrial } from '../lib/store'
import { Sheet } from './Sheet'

export function TrialSheet({ onClose }: { onClose: () => void }) {
  const [ask, setAsk] = useState(false)
  return (
    <Sheet title="About this trial" onClose={onClose}>
      <div className="flex flex-col gap-3 text-[.9375rem] leading-relaxed">
        <p>This is a test of a rebuilt Verbo. Home, the Bible reader, Study, the Library, Search, notes, maps, Bible audio, Memorize and your own books work here. The study pages of the Library are here too. The Margin Bible and Noah’s ark in 3D are not in it yet.</p>
        <p><b className="font-semibold">Your notes are safe.</b> The trial keeps its own notes, highlights and settings, and can’t see or change anything in the Verbo you use every day.</p>
        <p>Please don’t keep anything important here: the trial can be taken down at any time.</p>
        <a className="btn bg-primary text-on-primary" href={V3}>Open the real Verbo</a>
        {ask
          ? <button type="button" className="btn border border-control bg-surface" onClick={async () => { await eraseTrial(); location.replace(location.pathname) }}>Yes, erase the trial’s notes, highlights and settings</button>
          : <button type="button" className="btn border border-control bg-surface" onClick={() => setAsk(true)}>Erase the trial from this device</button>}
      </div>
    </Sheet>
  )
}
