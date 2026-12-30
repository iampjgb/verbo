import { lazy, Suspense } from 'react'
import { useAudio } from './start'

// The small player above the bottom bar, shown while something is being read aloud. It is part of the start: keep it tiny
const Bar = lazy(() => import('./Bar'))
export function Mini() { return useAudio(s => s.on) ? <Suspense><Bar /></Suspense> : null }
