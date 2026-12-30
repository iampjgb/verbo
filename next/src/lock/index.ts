import { small } from '../lib/store'

// App lock: hides Verbo until Face ID or a fingerprint (a passkey on this phone), the backup passphrase or the recovery key. It hides the screen only; what is saved is not locked.
// It is drawn outside React and before it, so nothing shows for a moment at the start.
const AWAY = 300000, ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
export const bio = ios ? 'Face ID' : 'fingerprint or face'
const read = (): { id?: string } | null => { const t = small('lock'); if (!t) return null; try { return JSON.parse(t) } catch { return {} } }
export const isOn = () => !!read()
export const can = async () => { try { return !!(await window.PublicKeyCredential?.isUserVerifyingPlatformAuthenticatorAvailable()) } catch { return false } }
const rand = (n: number) => crypto.getRandomValues(new Uint8Array(n)), un = (t: string) => Uint8Array.from(atob(t), c => c.charCodeAt(0))
export async function turnOn() {
  const c = await navigator.credentials.create({ publicKey: { rp: { name: 'Verbo' }, user: { id: rand(16), name: 'Verbo app lock', displayName: 'Verbo app lock' }, challenge: rand(32), pubKeyCredParams: [{ type: 'public-key', alg: -7 }, { type: 'public-key', alg: -257 }], authenticatorSelection: { authenticatorAttachment: 'platform', userVerification: 'required', residentKey: 'preferred' }, attestation: 'none', timeout: 60000 } }) as PublicKeyCredential
  small('lock', JSON.stringify({ id: btoa(String.fromCharCode(...new Uint8Array(c.rawId))) }))
}
export const turnOff = () => { small('lock', '') }

let box: HTMLElement | null = null, since = 0
const hide = () => { box?.remove(); box = null; since = 0; document.body.inert = false }
const el = <K extends keyof HTMLElementTagNameMap>(t: K, cls: string, text = '') => { const e = document.createElement(t); e.className = cls; e.textContent = text; return e }
const BIG = 'box-border min-h-[50px] cursor-pointer rounded-full bg-lock-acc px-[30px] text-center text-[1rem] leading-[50px] font-semibold text-lock-on', SMALL = 'box-border min-h-[44px] cursor-pointer px-[16px] text-[.9375rem] leading-[44px] font-semibold text-lock-acc'
function show() {
  if (box) return
  const me = box = el('div', 'fixed inset-0 z-[2147483647] flex flex-col items-center gap-[12px] overflow-auto bg-lock-bg px-[28px] leading-[normal] [color-scheme:normal] [&_:focus-visible]:[outline:revert] [&_:focus-visible]:[outline-offset:revert] pt-[18vh] pb-[28px] text-center text-lock-ink')
  me.setAttribute('role', 'dialog'); me.setAttribute('aria-modal', 'true'); me.setAttribute('aria-label', 'Verbo is locked'); me.style.fontFamily = '-apple-system,BlinkMacSystemFont,Inter,system-ui,sans-serif'
  const pic = el('div', 'text-lock-acc'); pic.innerHTML = '<svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><rect x="4" y="10" width="16" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>'
  const go = el('button', `${BIG} mt-[18px]`, `Unlock with ${bio}`), alt = el('button', SMALL, 'Use passphrase instead'), form = el('form', 'hidden w-full max-w-[320px] flex-col gap-[10px]'), inp = el('input', 'secret-type box-border [font-family:revert] placeholder:[color:revert] min-h-[48px] w-full rounded-[12px] border border-lock-edge bg-transparent px-[14px] text-[max(16px,1rem)]'), seeL = el('label', 'flex min-h-[44px] items-center justify-center gap-[8px] text-[.875rem]'), see = el('input', '[margin:revert]'), ok = el('button', BIG, 'Unlock'), err = el('div', 'min-h-[20px] text-[.875rem] text-lock-acc')
  inp.type = 'text'; inp.placeholder = 'Passphrase or recovery key'; inp.setAttribute('aria-label', inp.placeholder); inp.autocomplete = 'off'; inp.autocapitalize = 'off'; inp.spellcheck = false; see.type = 'checkbox'; see.onchange = () => mask(inp, !see.checked); seeL.append(see, 'Show what I type'); ok.type = 'submit'; go.type = alt.type = 'button'; err.setAttribute('role', 'alert'); form.append(inp, seeL, ok); mask(inp, true)
  let busy = false
  go.onclick = async () => {
    const c = read(); if (busy) return; busy = true; err.textContent = ''
    try { const a = await navigator.credentials.get({ publicKey: { challenge: rand(32), allowCredentials: [{ type: 'public-key', id: un(c?.id ?? '') }], userVerification: 'required', timeout: 60000 } }) as PublicKeyCredential; if (!(new Uint8Array((a.response as AuthenticatorAssertionResponse).authenticatorData)[32] & 4)) throw 0; if (box === me) hide() } catch { err.textContent = 'Not unlocked. Try again, or use your passphrase.' }
    busy = false
  }
  alt.onclick = () => { form.classList.replace('hidden', 'flex'); alt.hidden = true; err.textContent = ''; inp.focus() }
  form.onsubmit = async e => {
    e.preventDefault(); if (busy || !inp.value) return; busy = true; err.textContent = ''; ok.textContent = 'Checking…'
    try { const S = await import('../backup/seal'), l = await S.readSeal(); if (l && await S.opens(l, inp.value)) { if (box === me) hide() } else err.textContent = 'That passphrase or key doesn’t match.' } catch { err.textContent = `Couldn’t check it on this phone. Try ${bio}.` }
    busy = false; ok.textContent = 'Unlock'
  }
  me.append(pic, el('div', 'text-[calc(26px*var(--tb))] font-bold', 'Verbo is locked'), el('div', 'text-[.9375rem] opacity-70', 'Your notes are hidden until you unlock.'), go, alt, form, err)
  try { (document.activeElement as HTMLElement | null)?.blur() } catch { /* nothing had it */ }
  document.body.inert = true; document.documentElement.append(me)
}
// a browser that can't hide what is typed in a text box gets a real password box instead
const css = CSS.supports('-webkit-text-security', 'disc')
export function mask(e: HTMLInputElement, on: boolean) { e.classList.toggle('secret-type', on); e.type = on && !css ? 'password' : 'text' }
export function startLock() {
  if (isOn()) show()
  document.addEventListener('visibilitychange', () => { if (document.hidden) { if (!box) since = Date.now() } else if (since && Date.now() - since >= AWAY && isOn()) show(); else since = 0 })
}
