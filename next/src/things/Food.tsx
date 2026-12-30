import type { PageProps } from '../library/more'

// Food in the Bible: library/food
export default function Food({ path, back }: PageProps) {
  return <div className="p-6"><p>Food in the Bible isn’t part of this trial yet. {path}</p><button type="button" className="btn mt-3 bg-chip" onClick={back}>Back to Library</button></div>
}
