import type { Go } from '../App'

// The full player: #player
export default function Player({ back }: { go: Go; back: () => void }) {
  return <div className="p-6"><p>Bible audio isn’t part of this trial yet.</p><button type="button" className="btn mt-3 bg-chip" onClick={back}>Back</button></div>
}
