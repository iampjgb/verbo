import type { PageProps } from '../library/more'

// Most used words: library/used
export default function Used({ path, back }: PageProps) {
  return <div className="p-6"><p>Most used words isn’t part of this trial yet. {path}</p><button type="button" className="btn mt-3 bg-chip" onClick={back}>Back to Library</button></div>
}
