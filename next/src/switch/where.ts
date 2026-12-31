// Whether this build takes the place of the live app at /v3/ (VERBO_SWITCH=1 in vite.config.ts), or is the trial at /next/
declare const __SWITCH__: boolean
export const SWITCHED = __SWITCH__
// Words that name the two apps. In the trial, the live app is "the real Verbo" and this one "the trial"; after the switch, the live app's copy
// that stays on the phone is "the earlier Verbo" and this one is simply Verbo
export const REAL = SWITCHED ? 'earlier Verbo' : 'real Verbo'
export const HERE = SWITCHED ? 'Verbo' : 'the trial'
export const NOTYET = SWITCHED ? 'in this version yet' : 'in this trial yet'
