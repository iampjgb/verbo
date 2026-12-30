import type { Go } from '../App'

// Memorize: #memorize, #memorize/practice, #memorize/repeat, #memorize/quiz
export default function Memorize({ back }: { path: string; go: Go; back: () => void }) {
  return <div className="p-6"><p>Memorize isn’t part of this trial yet.</p><button type="button" className="btn mt-3 bg-chip" onClick={back}>Back</button></div>
}
