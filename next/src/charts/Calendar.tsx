import type { PageProps } from '../library/more'

// Hebrew calendar: library/hcal
export default function Calendar({ path, back }: PageProps) {
  return <div className="p-6"><p>Hebrew calendar isn’t part of this trial yet. {path}</p><button type="button" className="btn mt-3 bg-chip" onClick={back}>Back to Library</button></div>
}
