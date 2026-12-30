import type { PageProps } from '../library/more'

// People and places: library/people
export default function People({ path, back }: PageProps) {
  return <div className="p-6"><p>People and places isn’t part of this trial yet. {path}</p><button type="button" className="btn mt-3 bg-chip" onClick={back}>Back to Library</button></div>
}
