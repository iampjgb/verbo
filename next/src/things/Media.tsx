import type { PageProps } from '../library/more'

// Media: library/media
export default function Media({ path, back }: PageProps) {
  return <div className="p-6"><p>Media isn’t part of this trial yet. {path}</p><button type="button" className="btn mt-3 bg-chip" onClick={back}>Back to Library</button></div>
}
