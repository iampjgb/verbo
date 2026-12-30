import type { PageProps } from '../library/more'

// Concordance: library/conc
export default function Concordance({ path, back }: PageProps) {
  return <div className="p-6"><p>Concordance isn’t part of this trial yet. {path}</p><button type="button" className="btn mt-3 bg-chip" onClick={back}>Back to Library</button></div>
}
