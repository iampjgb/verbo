import type { PageProps } from '../library/more'

// Hebrew and Greek letters: library/letters
export default function Letters({ path, back }: PageProps) {
  return <div className="p-6"><p>Hebrew and Greek letters isn’t part of this trial yet. {path}</p><button type="button" className="btn mt-3 bg-chip" onClick={back}>Back to Library</button></div>
}
