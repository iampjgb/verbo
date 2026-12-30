import type { Go } from '../App'

// Your own books: library/own (adding and managing them), library/own/<id>[/<section>]
export default function Own({ path, back }: { path: string; go: Go; back: (to: string) => void }) {
  return <div className="p-6"><p>{path} isn’t part of this trial yet.</p><button type="button" className="btn mt-3 bg-chip" onClick={() => back('library')}>Back to Library</button></div>
}
