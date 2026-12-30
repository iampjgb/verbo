import type { Go } from '../App'

// Maps: library/maps (the Atlas), library/maps/<id>[/<step>], library/map[/<place>]
export default function Maps({ path, back }: { path: string; go: Go; back: (to: string) => void }) {
  return <div className="p-6"><p>{path} isn’t part of this trial yet.</p><button type="button" className="btn mt-3 bg-chip" onClick={() => back('library')}>Back to Library</button></div>
}
