import { step } from '../notes/db'
import { crc, key as openKey, tie, unwrap64, type Lock, type Wrap } from '../notes/backup'

// Locks backup files, in the live app's own format: AES-GCM under a key that is itself locked twice, with the passphrase and with the recovery key.
// The key stays in this phone's database, where nothing can read it out; the passphrase and the recovery key are never kept.
export type Seal = { v: 1; pass: Wrap; rec: Wrap; key: CryptoKey }
const TIMES = 600000, BIT = 4 * 1048576
export const phrase = (t: string) => t.normalize('NFC').trim(), bare = (t: string) => t.toUpperCase().replace(/[^A-Z0-9]/g, '')
const rand = (n: number) => crypto.getRandomValues(new Uint8Array(n))
export const b64 = (b: BlobPart) => new Promise<string>((ok, no) => { const r = new FileReader(); r.onload = () => ok(String(r.result).split(',')[1] ?? ''); r.onerror = () => no(r.error); r.readAsDataURL(new Blob([b])) })
async function wrap(secret: string, raw: Uint8Array<ArrayBuffer>): Promise<Wrap> {
  const s = rand(16), i = rand(12), base = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret), 'PBKDF2', false, ['deriveKey'])
  const k = await crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: s, iterations: TIMES }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt'])
  return { s: await b64(s), i: await b64(i), n: TIMES, c: await b64(await crypto.subtle.encrypt({ name: 'AES-GCM', iv: i }, k, raw)) }
}
export const newRecovery = () => { const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; return Array.from(rand(24), x => A[x & 31]).join('').match(/.{4}/g)!.join('-') }
export async function makeSeal(pass: string, rec: string): Promise<Seal> {
  const raw = rand(32), l: Seal = { v: 1, pass: await wrap(phrase(pass), raw), rec: await wrap(bare(rec), raw), key: await crypto.subtle.importKey('raw', raw, { name: 'AES-GCM' }, false, ['encrypt', 'decrypt']) }
  raw.fill(0); return l
}
export const readSeal = () => step<Seal | null>('readonly', (t, give) => { t.objectStore('meta').get('bkLock').onsuccess = e => give((e.target as IDBRequest<Seal | undefined>).result ?? null) })
export const keepSeal = (l: Seal | null) => step<void>('readwrite', t => { if (l) t.objectStore('meta').put(l, 'bkLock'); else t.objectStore('meta').delete('bkLock') })
// is this the passphrase, or the recovery key, of the lock on this phone? (the app lock asks)
export async function opens(l: Seal, t: string) { for (const rec of [false, true]) try { await openKey({ lock: { pass: l.pass, rec: l.rec } } as Lock, { v: t, rec }); return true } catch { /* the other one */ } return false }

export async function sealText(l: Seal, text: string): Promise<Blob> {
  const i = rand(12), data = await b64(await crypto.subtle.encrypt({ name: 'AES-GCM', iv: i }, l.key, new TextEncoder().encode(text)))
  const head = JSON.stringify({ app: 'verbo', kind: 'backup-locked', v: 1, at: new Date().toISOString(), lock: { pass: l.pass, rec: l.rec }, iv: await b64(i) })
  return new Blob([head.slice(0, -1), ',"data":"', data, '"}'], { type: 'application/json' })
}
// a part of a big backup, in pieces of 4 MB, each tied to its backup, its part and its place
export async function sealPart(l: Seal, id: string, name: string, b: Blob): Promise<{ b: Blob; crc: number }> {
  const pre = rand(8), out: BlobPart[] = [pre], n = Math.max(1, Math.ceil(b.size / BIT)); let c = crc(pre)
  for (let i = 0; i < n; i++) { const iv = new Uint8Array(12); iv.set(pre); new DataView(iv.buffer).setUint32(8, i); const e = await crypto.subtle.encrypt({ name: 'AES-GCM', iv, additionalData: tie(id, name, i, i === n - 1) }, l.key, await b.slice(i * BIT, (i + 1) * BIT).arrayBuffer()); c = crc(new Uint8Array(e), c); out.push(new Blob([e])) }
  return { b: new Blob(out), crc: c }
}
export const newId = () => b64(rand(12))
export { unwrap64 }
