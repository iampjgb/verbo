import type { PageProps } from '../library/more'

// Things: library/things
export default function Things({ path, back }: PageProps) {
  return <div className="p-6"><p>Things isn’t part of this trial yet. {path}</p><button type="button" className="btn mt-3 bg-chip" onClick={back}>Back to Library</button></div>
}
