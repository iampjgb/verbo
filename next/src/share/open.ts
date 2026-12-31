// Opening the share designer from anywhere (the live app's overlay 'share'): the verse of the day, a Lock Screen picture, verses in the reader.
// Small on purpose: the designer itself (Share.tsx) loads when it is first opened.
import { useSyncExternalStore } from 'react'

// b, c, v1, v2: the verses, so + Verse and − Verse can change them; without b it is a quote with no version after its reference.
// bg: the background to start with (the verse of the day's own), shape: a shape to start with (9:16 for the Lock Screen)
export type ShareReq = { ref: string; text: string; b?: number; c?: number; v1?: number; v2?: number; ver?: string; noVer?: boolean; bg?: string; shape?: '1:1' | '4:5' | '9:16'; n: number }

let req: ShareReq | null = null, n = 0
const subs = new Set<() => void>()
const tell = () => subs.forEach(f => f())
export function openShare(r: Omit<ShareReq, 'n'>) { req = { ...r, n: ++n }; tell() }
export function closeShare() { req = null; tell() }
export const useShareReq = () => useSyncExternalStore(f => { subs.add(f); return () => { subs.delete(f) } }, () => req)
