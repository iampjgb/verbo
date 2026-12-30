import type { PageProps } from '../library/more'

// Events: library/events
export default function Events({ path, back }: PageProps) {
  return <div className="p-6"><p>Events isn’t part of this trial yet. {path}</p><button type="button" className="btn mt-3 bg-chip" onClick={back}>Back to Library</button></div>
}
