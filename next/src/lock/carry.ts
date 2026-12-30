import { keepSeal, readSeal, sealText, type Seal } from '../backup/seal'
import { small } from '../lib/store'
import { bio, isOn } from '.'

// The live app's locks, on this same device, come into the trial when a person brings their things over, so a person who locked Verbo stays locked.
// Only read there: the app lock (localStorage vblock-app, the id of a passkey), the mark that backups are locked (vblock-on) and the backup lock
// itself (bkLock in verbo-lib's meta) stay as they are. Both apps share one web address, so the same passkey opens both with Face ID or a fingerprint,
// and the same passphrase or recovery key opens the backup lock. Nothing secret is written out: the lock's key can't be read out of a database,
// it is only handed from one database to the other as the browser allows, and the passphrase and the recovery key are never kept anywhere.
// A choice made in the trial stays: a lock set up here is kept, and an app lock the person turned off here after a carry isn't turned on again.
const LAST = 'lockcarried' // vnext-lockcarried: the passkey id the last carry turned on
export type LockCarried = { seal: boolean; app: boolean; off: boolean }

const obj = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object' && !Array.isArray(v)
const wrap = (w: unknown) => obj(w) && typeof w.s === 'string' && typeof w.i === 'string' && typeof w.c === 'string' && typeof w.n === 'number'
// the live app's backup lock, in its own shape: { v: 1, pass, rec, key }, with a key that locks and opens
function isSeal(l: unknown): l is Seal {
  if (!obj(l) || l.v !== 1 || !wrap(l.pass) || !wrap(l.rec) || typeof CryptoKey === 'undefined' || !(l.key instanceof CryptoKey)) return false
  const k = l.key; return k.algorithm.name === 'AES-GCM' && k.usages.includes('encrypt') && k.usages.includes('decrypt')
}
const id64 = (t: unknown) => { if (typeof t !== 'string' || !t || t.length > 2048) return false; try { return atob(t).length > 0 } catch { return false } }

// liveSeal: reads the backup lock from the live app's database, or null when there is none
export async function carryLock(liveSeal: () => Promise<unknown>): Promise<LockCarried> {
  const out: LockCarried = { seal: false, app: false, off: false }
  let have = !!await readSeal().catch(() => null)
  if (!have) {
    let l: unknown = null; try { l = await liveSeal() } catch { /* unreadable: the backups here stay unlocked */ }
    if (isSeal(l)) {
      // kept, read back and tried, as the live app does when a lock is set up; a lock that doesn't work here isn't kept
      try { await keepSeal(l); const back = await readSeal(); if (!back) throw 0; await sealText(back, 'check'); small('locked', '1'); have = out.seal = true }
      catch { await keepSeal(null).catch(() => {}); small('locked', '') }
    }
  }
  let t: string | null = null; try { t = localStorage.getItem('vblock-app') } catch { /* no lock to read */ }
  if (t !== null) {
    let id: unknown; try { const j: unknown = JSON.parse(t); id = obj(j) ? j.id : undefined } catch { id = undefined }
    const key = id64(id) ? id as string : ''
    if (isOn()) { /* the trial's own lock stays */ }
    else if (small(LAST) === key) out.off = true // turned off here after the last carry
    else if (have) { small('lock', JSON.stringify(key ? { id: key } : {})); small(LAST, key); out.app = true } // the live app's own reading: a lock it can't read still locks, and opens with the passphrase
  }
  return out
}

export const lockSaid = (r: LockCarried | undefined) => !r ? [] : [
  r.seal ? 'Your backup lock came over. Your passphrase and recovery key work here too.' : '',
  r.app ? `Your app lock came over. Verbo asks for ${bio} or your passphrase when it opens.` : '',
].filter(Boolean)
