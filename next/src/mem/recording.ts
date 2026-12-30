import type { Verse } from './core'

// Where the recorded Bible (src/audio) plugs in. Nothing else in Memorize needs to change:
//  1. RECORDED = true shows "Recorded Bible, Hays" in the Voice drawer and makes it the usual voice of the BSB, as in the live app.
//  2. recording() plays exactly this verse (x.v to x.v2 of x.b x.c, Hays) once, from its start to its end, and answers with a way to stop it and to change its speed.
//     It is called inside the tap, so start the sound before any await, silent until the verse is reached (auReach in the live app). Use one <audio> for all calls and keep it
//     running silently between two verses, or iPhones stop it in the quiet time of Listen and repeat; silence() is called when everything ends.
//     Answer null when this verse has no recording here (not the BSB, or offline and not saved): the phone's voice reads it instead. Call on.lost() for the same after it began.
//  3. hush() is called before Memorize makes any sound: stop the Bible player there.
export type On = { start: () => void; end: (seconds: number) => void }
export type Playing = { stop: () => void; rate: (r: number) => void }
export const RECORDED: boolean = false
export function recording(_x: Verse, _rate: number, _on: On & { lost: () => void }): Playing | null { return null }
export function silence() {}
export function hush() {}
