import type { PageProps } from '../library/more'

// Bible trivia: library/trivia
export default function Trivia({ path, back }: PageProps) {
  return <div className="p-6"><p>Bible trivia isn’t part of this trial yet. {path}</p><button type="button" className="btn mt-3 bg-chip" onClick={back}>Back to Library</button></div>
}
