import { Component, Fragment, createElement as h, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { all as ownBooks } from '../books/db'
import app from '../gen/app.json'
import { BOOKS, VERSIONS, readRef, verses } from '../lib/bible'
import { V3, isBad, peek as held, want } from '../lib/data'
import { peek, popped } from '../lib/nav'
import { get, put, subscribe, type Prefs } from '../lib/store'
import { load as loadNotes, watch as watchNotes } from '../notes/db'
import { BUILD } from '../updates'
import { dress } from '../lib/dress'
import gen from '../library/gen.json'
import { LS, SAME, SS, VDB, bkKeys, bkTwins, mbKeys, notesNow, readFolders, readState } from './db'
import { make, type Vals } from './live/code'
import { lock } from './live/lock'
import { icons, page } from './live/page'
import styles from './live/styles'
import { go, setDot, setHost, setShown, type Page } from './open'

// The live app's menu, its pages and its update notice, drawn by the live app's own code (live/, written by next/tools/menu.mjs) inside a shadow root, so its styles and the trial's don't touch.
// What that code asks of the rest of the app is answered here: the trial's reader, storage, saved files and address.
/* eslint-disable @typescript-eslint/no-explicit-any */
type St = Vals
const cam = (k: string) => k.startsWith('--') ? k : k.replace(/^-ms-/, 'ms-').replace(/-([a-z])/g, (_, c: string) => c.toUpperCase())
const seen = new Map<string, Record<string, string>>()
const S = (t: unknown) => { // a style="…" as React wants it
  const k = String(t ?? ''); let o = seen.get(k); if (o) return o
  o = {}; let d = 0, c = ''; const add = () => { const i = c.indexOf(':'); if (i > 0) o![cam(c.slice(0, i).trim())] = c.slice(i + 1).replace(/!important\s*$/, '').trim(); c = '' }
  for (const x of k) { if (x === '(') d++; if (x === ')') d--; if (x === ';' && !d) add(); else c += x } add()
  if (seen.size > 2000) seen.clear(); seen.set(k, o); return o
}
const T = (v: unknown) => v === null || v === undefined || typeof v === 'boolean' ? '' : String(v)
const I = (v: unknown): ReactNode => v === null || v === undefined || typeof v === 'boolean' ? null : h('span', { className: 'sc-interp' }, String(v))
const L = (l: unknown, f: (x: unknown, i: number) => ReactNode) => Array.isArray(l) ? l.map(f) : null

// ---------- the wide layouts of the live app: a rail on the left, or a wide middle
const WD = {
  m: '', ls: false, box: null as HTMLElement | null,
  put() { const x = [['l', '(min-width:1000px) and (min-height:560px)'], ['m', '(min-width:640px) and (min-height:760px)']].find(q => matchMedia(q[1]).matches); this.m = x ? x[0] : ''; this.ls = !this.m && matchMedia('(min-width:560px) and (max-height:559.98px)').matches; const b = this.box; if (b) { b.toggleAttribute('data-ls', this.ls); if (this.m) b.setAttribute('data-wd', this.m); else b.removeAttribute('data-wd') } return this.m },
}
const calm = () => document.hidden || matchMedia('(prefers-reduced-motion: reduce)').matches

// ---------- the trial's copy of the data files, under the live app's names for it
const DATA = 'vnext-data-1', at = new URL('./', location.href).href, inner = (u: string) => at + '~data' + new URL(u, V3).pathname.replace(new URL(V3).pathname, '/')
const CA = {
  keys: async () => (await caches.keys()).includes(DATA) ? ['verbo-v3-data-v5'] : [],
  async open() { const c = await caches.open(DATA); return { match: (u: string) => c.match(inner(u)), put: (u: string, r: Response) => c.put(inner(u), r), delete: (u: string) => c.delete(inner(u)), keys: async () => (await c.keys()).map(r => ({ url: V3 + r.url.split('~data/')[1] })) } },
  match: async (u: string) => (await caches.open(DATA)).match(inner(u)),
}
const bytes = (u: string) => { const i = u.indexOf(','), type = /^data:([^;,]*)/.exec(u)![1], s = atob(u.slice(i + 1)), b = new Uint8Array(s.length); for (let k = 0; k < s.length; k++) b[k] = s.charCodeAt(k); return new Response(new Blob([b], { type })) }
const FETCH = async (u: string, o?: RequestInit) => u.startsWith('data:') ? bytes(u) : fetch(/^\.\/(?!trial)/.test(u) ? new URL(u, V3).href : u, o) // what the trial has no file of comes from the live app's folder

const xd = (r: string) => r.replace(/^data\//, '')
const xdGet = (r: string) => { const v = held(xd(r)); if (v === undefined && !isBad(xd(r))) void want(xd(r)); return v ?? null }
const quo = (t: string) => { t = String(t || '').trim(); let d = 0, need = 0; for (const c of t) if (c === '\u201C') d++; else if (c === '\u201D') { if (d) d--; else need++ } return '\u201C'.repeat(need) + t + '\u201D'.repeat(d) }
const bookIx = (n: string) => BOOKS.findIndex(x => x[0] === n)
const parseRef = (q: string) => { const r = readRef(q); return r ? { book: BOOKS[r.b][0], ch: r.c, v: r.v } : null }
const verseText = (b: string, c: number, v: number) => verses(get('prefs').ver, bookIx(b), c)?.[v - 1] ?? ''

function build(root: ShadowRoot) {
  const box = document.createElement('div')
  const D = {
    get hidden() { return document.hidden }, get visibilityState() { return document.visibilityState }, head: document.head, fonts: document.fonts, title: '',
    get documentElement() { return root.querySelector<HTMLElement>('.vhtml') ?? box }, get body() { return root.querySelector<HTMLElement>('.vbody') ?? box },
    get activeElement() { return root.activeElement ?? document.activeElement },
    querySelector: (s: string) => root.querySelector(s), querySelectorAll: (s: string) => root.querySelectorAll(s), getElementById: (i: string) => root.getElementById(i), elementFromPoint: (x: number, y: number) => root.elementFromPoint(x, y),
    createElement: (t: string) => document.createElement(t), createTextNode: (t: string) => document.createTextNode(t), createElementNS: (n: string, t: string) => document.createElementNS(n, t),
    addEventListener: (t: string, f: EventListener, o?: boolean) => (t === 'visibilitychange' ? document : root).addEventListener(t, f, o), removeEventListener: (t: string, f: EventListener, o?: boolean) => (t === 'visibilitychange' ? document : root).removeEventListener(t, f, o),
  }
  // a click is looked at inside the shadow root: from outside, every one of them seems to come from the host element
  const over: Record<string, unknown> = { addEventListener: (t: string, f: EventListener, o?: boolean) => (t === 'click' ? root : window).addEventListener(t, f, o), removeEventListener: (t: string, f: EventListener, o?: boolean) => (t === 'click' ? root : window).removeEventListener(t, f, o) }
  const W = new Proxy(over, { get: (o, k: string) => k in o ? o[k] : (window as any)[k] === window ? W : ((v: unknown) => typeof v === 'function' && /^[a-z]/.test(k) ? (v as () => void).bind(window) : v)((window as any)[k]), has: (o, k) => k in o || k in window, set: (o, k: string, v) => { o[k] = v; return true } }) as unknown as Window & Record<string, any>
  let me: any = null

  class Main extends Component<{ root: ShadowRoot }, St> {
    [k: string]: any
    _hd = 0; _off: (() => void)[] = []; _then: (() => void) | null = null; _go = 0
    constructor(p: { root: ShadowRoot }) {
      super(p); me = this
      const { b, c, v } = get('place'), p0 = get('prefs')
      this.state = { tab: 'home', stack: [], rets: {}, overlay: null, book: BOOKS[b][0], ch: c, sel: null, ver: p0.ver, ver2: p0.ver === 'KJV' ? 'BSB' : 'KJV', theme: p0.theme, ...readState(), hl: get('hl'), marks: {}, vtags: {}, notes: [], hls: [], bms: [], libUser: [], tabs: [{ book: BOOKS[b][0], ch: c }], layout: 'single', col2: false, toast: null, tour: 0, studyTab: 'words', chapTab: 'outline', studyV: v,
        hap: LS.getItem('verbo-hap') !== '0', urProg: LS.getItem('verbo-urprog') || 'page', offReady: false, offPct: null, offStuck: false, ...start() }
      this._rdKey = BOOKS[b][0] + c; this._rdV = v
    }
    // a change of what the reader shows goes to the trial's own settings too
    setState(u: any, cb?: () => void) {
      const up = typeof u === 'function' ? u(this.state) : u, p: Record<string, unknown> = {}, was = get('prefs') as Record<string, unknown>
      if (up) { for (const [a, b] of Object.entries(SAME)) if (a in up && up[a] !== was[b]) p[b] = up[a]; for (const k of ['theme', 'ver']) if (k in up && up[k] !== was[k]) p[k] = up[k] }
      const N = up?.stack
      if (N && N.length !== this.state.stack.length && !this._navOff) this.slide(N.length > this.state.stack.length ? 1 : -1, !this.state.stack.length || !N.length)
      super.setState(up, cb)
      if (Object.keys(p).length) put('prefs', { ...get('prefs'), ...p } as Prefs)
    }
    // the page the trial shows moves with the pages of the menu: a little to the left under the new one, and back
    slide(dir: number, edge: boolean) {
      this.slideNav(dir); const r = document.getElementById('root'); if (!edge || !r || calm() || this._noMv || WD.m === 'l') return
      const far = { transform: 'translateX(-28%)' }, no = { transform: 'none' }; r.animate(dir > 0 ? [no, far] : [far, no], { duration: 320, easing: 'cubic-bezier(.32,.72,0,1)' })
    }
    push(name: string, extra?: any) {
      if (name === 'offline') this.offCheck(3000)
      const s = this.state, d = s.stack.length + 1, rets = { ...s.rets }, was = this._navS && Date.now() - this._navS.at < 4000 ? this._navS : null, ov = s.overlay ?? was?.s.overlay
      if (ov === 'menu' || ov === 'settings') rets[d] = { overlay: ov, ovFrom: (s.overlay ? s : was!.s).ovFrom || null }; else delete rets[d]
      if (was && was.top > 4) rets[d] = { ...rets[d], pt: was.top }
      this.setState({ stack: s.stack.concat([name]), overlay: null, rets, ...extra })
    }
    back() {
      const s = this.state, d = s.stack.length, rets = { ...s.rets }, e = rets[d] || {}; delete rets[d]; const { pt, ...more } = e
      this.setState({ stack: s.stack.slice(0, -1), rets, ...more })
      if (pt) [0, 80, 250].forEach(t => setTimeout(() => { const b = D.querySelector('.page .pbody'); if (b) b.scrollTop = pt }, t))
    }
    // the phone's Back, one step at a time (hardBack in the live app)
    hardBack() {
      const s = this.state
      if (s.overlay === 'erase' && s.erLast) return this.setState({ erLast: false, erT: '' })
      if (s.tour) return this.setState({ tour: s.tour > 1 ? s.tour - 1 : null })
      if (s.encStep) return this.encClose()
      if (s.overlay === 'stedit') { if (s.stEd === 'cm') return this.setState({ stEd: 'v' }); this.stxFirst(); return this.setState({ overlay: s.stFrom === 'settings' ? 'settings' : null }) }
      if (s.ovFrom && ['settings', 'me', 'remind'].includes(s.overlay)) return this.ovBack()
      if (!s.overlay && s.planRem) return this.setState({ planRem: null })
      if (!s.overlay && s.planDr) return this.pdClose()
      if (s.overlay) return this.setState({ overlay: null })
      if (s.stack.length) this.back()
    }
    depth() { const s = this.state; return (s.tour || 0) + s.stack.length + (s.encStep ? 1 : 0) + (s.overlay ? 1 : 0) + ((s.planDr || s.planRem) && !s.overlay && s.stack.at(-1) === 'plans' ? 1 : 0) + (s.ovFrom && s.overlay ? 1 : 0) + (s.overlay === 'stedit' ? 1 : 0) }
    syncHistory() { const d = this.depth(); if (d > this._hd) while (this._hd < d) { history.pushState({ in: 1, vb: 1 }, ''); this._hd++ } else if (d < this._hd) { const n = this._hd - d; this._hd = d; this._go++; history.go(-n) } }
    onPop = () => {
      if (this._go > 0) { this._go--; if (!this._go && this._then) { const f = this._then; this._then = null; f() } return }
      if (this._hd <= 0) return
      if (popped()) { history.pushState({ in: 1, vb: 1 }, ''); return } // a drawer of the trial was open on top: Back closed that one
      this._hd--; this._noMv = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Mac/.test(navigator.platform)); try { this.hardBack() } finally { this._noMv = false }
    }
    // everything of the menu closes, and then() runs when the steps it had in the phone's Back are gone
    leave(then: () => void) {
      const s = this.state; if (!this.depth() && !this._go) return then()
      this._navOff = 1; if (s.stack.length) this.slide(-1, true); this._then = then; this.setState({ stack: [], rets: {}, overlay: null, ovFrom: null, tour: 0, planDr: null, planRem: null, encStep: null, lk: null }, () => { this._navOff = 0; if (!this._go && this._then) { this._then = null; then() } })
    }
    openPassage(b: string, c: number, v?: number) { const i = bookIx(b); if (i >= 0) this.leave(() => go({ b: i, c, v: v || 1 }, !!v)) }
    lkOpen(_k: string, id: string) { const r = readRef(id); if (r) peek({ kind: 'verse', b: r.b, c: r.c, v: r.v || 1 }) }
    // around an update: the page of the menu that was open comes back, with a word that it worked. The rest of the trial keeps its own place
    saveWhere() { const { stack, rets, overlay, ovFrom } = this.state; try { SS.setItem('vb-restore', JSON.stringify({ t: Date.now(), st: { stack, rets, overlay, ovFrom }, top: D.querySelector('.page .pbody')?.scrollTop ?? 0 })) } catch { /* it opens at the start then */ } }
    restoreWhere() {
      let d: any = null; try { d = JSON.parse(SS.getItem('vb-restore') || 'null'); SS.removeItem('vb-restore') } catch { /* unreadable */ } if (!d || Date.now() - d.t > 120000) return
      this._navOff = 1; this.setState(d.st, () => { this._navOff = 0 }); setTimeout(() => { const b = D.querySelector('.page .pbody'); if (b) b.scrollTop = d.top; this.toastAct('Updated. You are back where you were.', 'What\u2019s new', () => this.push('about')) }, 700)
    }
    homeRead(f: () => void) { f() }
    rdHold(f: () => void) { f() }
    c2Set() {} dvVals() {} chipOff() {}
    extraDev(R: St) { return R }
    async offOld() {}
    // the colour behind the clock, a little darker with Brightness. The drawers of the trial are above everything else, so they darken by themselves
    stripSet() { const h = document.documentElement, o = this._dmO || 0; dress(); h.toggleAttribute('data-dim', o > 0); h.style.setProperty('--vdim', String(1 - o)); const m = document.querySelector('meta[name=theme-color]'), c = m?.getAttribute('content') ?? ''; if (o && /^#[\da-f]{6}$/i.test(c)) m!.setAttribute('content', `rgb(${[1, 3, 5].map(i => Math.round(parseInt(c.slice(i, i + 2), 16) * (1 - o))).join(',')})`) }
    // a day counts as read when a Bible chapter or a book was open for 20 seconds (rcWatch in the live app)
    dayOn() { return !document.hidden && !this.depth() && /^#(read$|library\/(own|bk)\/.)/.test(location.hash) }
    days() {
      const on = this.dayOn(), k = this.rcKey(new Date()); if (!on) { clearTimeout(this._rcT); this._rcT = 0; return } if (this._rcOk === k || this._rcT) return
      this._rcT = setTimeout(() => { this._rcT = 0; if (document.hidden) return; const k2 = this.rcKey(new Date()), a = this.rcDays(); this._rcOk = k2; if (!a.includes(k2)) { a.push(k2); LS.setItem('verbo-days', JSON.stringify(a.slice(-1500))) } }, 20000)
    }
    // what Study shows goes to the trial's own Study, and the dot of today's devotion to the row of tabs
    tellTrial() {
      const p = { v: this.stxOn('v'), c: this.stxOn('c'), cm: this.stxOn('cm') }, t = this.stxRaw(), own = t.t !== 'pro' || Object.keys(t.pro).some(k => k !== 'rd'), want = own ? p : { v: [], c: [], cm: [] }
      if (JSON.stringify(want) !== JSON.stringify(get('study'))) put('study', want)
      const d = new Date().toDateString(), was = LS.getItem('verbo-jnseen') === d, here = /^#(journal|note-)/.test(location.hash); if (here && !was) LS.setItem('verbo-jnseen', d)
      setDot(!!this._nr && !here && !was && !this.jnOff() && !this.state.notes.some((n: St) => { if (!(n.kind === 'dev' || (!n.kind && !n.work && !n.ref))) return false; const t = n.date || n.createdAt || n.updatedAt; return !!t && new Date(t).toDateString() === d }))
    }
    async storeState(ask: boolean) { let kept: boolean | null = null, use = 0; try { if (ask) await navigator.storage.persist(); kept = await navigator.storage.persisted(); use = (await navigator.storage.estimate()).usage || 0 } catch { /* not known here */ } this.setState({ stKeep: kept, stUse: use }); return kept }
    async storeKeepTap() { if (await this.storeState(true)) this.toast('Your photos and videos are kept safe on this phone'); else this.toastAct(/iPhone|iPad|iPod/.test(navigator.userAgent) && (navigator as any).standalone !== true ? 'Safari said no for now. Add Verbo to your Home Screen, or save a backup to keep a copy.' : 'Your phone said no for now. Save a backup to keep a copy.', 'Save a backup', () => this.bkSave()) }
    swDo(key: string) {
      const i = key.indexOf(':'), k = key.slice(0, i), id = key.slice(i + 1)
      if (k === 'o') void this.offRemove(id)
      else if (k === 'p') { const was = this.state.rPlans; if (this.planWrite(was.filter((p: St) => p.id !== id))) this.toastAct('Plan deleted', 'Undo', () => this.planWrite(was)) }
    }
    // a classic is one file; the Library of the trial opens it from the saved copy
    async clsGet(id: string, then?: () => void) {
      const b = classics.find(x => x.id === id); if (!b) return; if (this.state.libUser.some((x: St) => x.id === id)) { then?.(); return } if (this.state.clsG) { this.toast('Still saving a book. Try again when it\u2019s done.'); return }
      if (!navigator.onLine) { this.toast('You\u2019re offline. Connect to the internet to get this book.'); return }
      this.setState({ clsG: id }); let ok = false, full = false
      try { const u = V3 + 'data/books/' + b.file, r = await fetch(u, { cache: 'no-cache' }); if (r.ok) { await (await CA.open()).put(u, r); ok = true } } catch (e) { full = (e as Error)?.name === 'QuotaExceededError' }
      this.setState({ clsG: null }); await this.libRead_()
      if (!ok) { this.toast(full ? 'This phone is out of space. Free some space, then try again.' : 'Verbo couldn\u2019t get this book just now. Try again in a minute.'); return }
      if (then) then(); else this.toast(b.title + ' is saved on this phone')
    }
    async libRead_() {
      const l: St[] = []; for (const b of classics) { try { if (await CA.match(V3 + 'data/books/' + b.file)) l.push({ id: b.id, pre: true, title: b.title }) } catch { /* no saved files here */ } }
      try { for (const b of await ownBooks()) l.push({ id: b.id, user: true, work: true, file: true, title: b.title, fname: b.fname }) } catch { /* the books can't be opened now */ }
      this.setState({ libUser: l })
    }
    erRun() { void import('./erase').then(m => m.erase()) }

    // ---------- what the page asks for and the live app takes from other parts of itself
    hostVals(R: St, top: string | null) {
      const s = this.state, tabs = () => this.toast('Tabs aren\u2019t part of this trial yet.')
      Object.assign(R, { ptN: '1', ptAria: 'Tabs, 1 open', tbTap: tabs, tbDown() {}, tbUp() {}, tbCtx: (e: Event) => e.preventDefault(), goBack: () => this.back(), fbOn: false, sbCan: false, sbOpen() {}, onURead: false, notURead: true, onPlans: top === 'plans', plansHasMine: s.rPlans.length > 0,
        ovSay: s.overlay === 'say' && !!s.say, sayT: s.say?.t ?? '', sayL: (s.say?.l ?? []).map((t: string) => ({ t })), hasToastAct: !!s.toastAct, toastActLabel: s.toastAct ? s.toastAct.label : '', toastActGo: () => { const a = this.state.toastAct; clearTimeout(this._toastT); this.setState({ toast: null, toastAct: null }); a?.fn?.() } })
    }
    hostAfter(_R: St, _top: string | null) {}

    componentDidMount() {
      WD.box = D.documentElement; WD.put(); D.documentElement.setAttribute('data-vbt', this.state.theme)
      const on = (o: EventTarget, t: string, f: EventListener, c?: boolean) => { o.addEventListener(t, f, c); this._off.push(() => o.removeEventListener(t, f, c)) }
      on(window, 'popstate', this.onPop)
      on(window, 'resize', () => { const a = WD.m + WD.ls; WD.put(); if (a !== WD.m + WD.ls) this.setState({ _wd: WD.m }) })
      on(window, 'keydown', (e => { const k = e as KeyboardEvent, t = k.composedPath()[0] as HTMLElement; if (k.key !== 'Escape' || k.defaultPrevented || !this.depth() || document.querySelector('dialog[open]') || (t.matches?.('input,textarea') && !t.closest('.sheet'))) return; k.preventDefault(); this.hardBack() }) as EventListener)
      // what was on screen when the finger came down
      on(root, 'click', () => { const b = [...D.querySelectorAll('.page')].pop()?.querySelector('.pbody'); this._navS = { s: this.state, at: Date.now(), top: b ? b.scrollTop : 0 } }, true)
      this._off.push(subscribe(() => this.fromTrial()), watchNotes(() => this.setState({ notes: notesNow() })))
      const tick = () => { if (!document.hidden) { this.dsTick(); this.tsTick() } }
      if (LS.getItem('verbo-disp') === null && get('prefs').ts !== 1) this.dsSet({ ts: get('prefs').ts })
      this.dsTick(); this.tsTick(); const iv = setInterval(tick, 30000), dy = () => { this.days(); this.tellTrial() }; for (const t of ['popstate', 'click', 'visibilitychange']) on(t === 'visibilitychange' ? document : window, t, () => setTimeout(dy, 60)); setTimeout(dy, 60); this._off.push(() => clearInterval(iv)); on(document, 'visibilitychange', tick)
      this.initSheets(); this.swWire(); this.offWire(); this.initUpdates()
      void loadNotes().then(async () => { this._nr = 1; this.setState({ notes: notesNow() }); await readFolders(); await this.bkMend(); setTimeout(() => this.bkResShow(), 700) })
      void VDB.get('meta', 'bkLock').then(l => this.setState({ encOn: !!l }), () => {})
      void W.VLOCK.can().then((ok: boolean) => this.setState({ alCan: ok || W.VLOCK.on(), alOn: W.VLOCK.on() }))
      void this.libRead_()
      setHost({ menu: () => this.setState({ overlay: 'menu' }), page: (p: Page) => this.push(p), settings: () => this.setState({ overlay: 'display' }), leave: f => this.leave(f) })
      this.restoreWhere(); this.componentDidUpdate()
    }
    componentWillUnmount() { setHost(null); this._off.forEach(f => f()) }
    componentDidUpdate() {
      const s = this.state, d = D.documentElement; if (d.getAttribute('data-vbt') !== s.theme) d.setAttribute('data-vbt', s.theme)
      { const ts = this.tsNow(); if (get('prefs').ts !== ts) put('prefs', { ...get('prefs'), ts }) } // the size of the app's text is one for all pages
      this.bkAskEnd(); if (s.ovFrom && !['settings', 'me', 'remind'].includes(s.overlay)) this.setState({ ovFrom: null })
      this.tellTrial(); this.syncHistory(); const open = this.depth() > 0; setShown(open); if (open && !this._was) void this.libRead_(); this._was = open
    }
    // the trial's reader or another window changed something
    fromTrial() {
      const p = get('prefs') as Record<string, unknown>, s = this.state, up: St = {}
      for (const [a, b] of Object.entries(SAME)) if (s[a] !== p[b]) up[a] = p[b]
      for (const k of ['theme', 'ver']) if (s[k] !== p[k]) up[k] = p[k]
      if (s.hl !== get('hl')) up.hl = get('hl'); const l = get('plans').list; if (JSON.stringify(l) !== JSON.stringify(s.rPlans)) up.rPlans = l
      const { b, c, v } = get('place'); if (BOOKS[b][0] !== s.book || c !== s.ch) { up.book = BOOKS[b][0]; up.ch = c } this._rdKey = BOOKS[b][0] + c; this._rdV = v; up.mm = null
      if (Object.keys(up).length > 1 || s.mm) super.setState(up)
      if (up.theme && this.dsGet().auto) this.dsTheme(up.theme)
      if (p.ts !== this.tsNow()) this.dsSet({ ts: p.ts, tsPh: false })
    }
    render(): ReactNode {
      const R = this.vals()
      return h('div', { className: 'vhtml' }, h('div', { className: 'vbody' }, h('div', { className: 'vb', style: S('width:100%;max-width:540px;margin:0 auto;height:100dvh;min-height:560px;position:relative;overflow:hidden;box-sizing:border-box') },
        h('svg', { width: 0, height: 0, style: { position: 'absolute' }, 'aria-hidden': true, focusable: 'false', dangerouslySetInnerHTML: { __html: icons } }), ...page(h, Fragment, R, S, T, I, L))))
    }
  }
  const VERS = Object.fromEntries(VERSIONS.map(([k, n]) => [k, { ab: k, name: n }]))
  const { Live, start } = make(Main, {
    VDB, WD, D: { books: app.books }, xdGet, xdFail: (r: string) => isBad(xd(r)), need: (v: string, b: string) => void want(`${v.toLowerCase()}/${bookIx(b)}.json`), verseText, VERS, DL: { ok: {} }, CUR: 'BSB', BUILD, mbKeys, mbCount() {}, dlScan() {}, bkKeys, bkTwins, keepStorage: () => navigator.storage?.persist?.().catch(() => false) ?? Promise.resolve(false), quo, parseRef, BASE: V3,
    localStorage: LS, sessionStorage: SS, document: D, window: W, caches: CA, fetch: FETCH,
  })
  lock({ window: W, localStorage: LS })
  return { Live, me: () => me }
}
const classics = gen.pre as { id: string; file: string; title: string }[]

const el = document.createElement('div'); el.id = 'menu'; el.style.cssText = 'all:initial;position:fixed;inset:0;z-index:60;pointer-events:none;display:block'
const root = el.attachShadow({ mode: 'open' }), css = document.createElement('style'), room = document.createElement('div')
css.textContent = styles + '\n.vhtml{background:none!important}  .vb{pointer-events:none;background:none!important}.vb>*,.vbody>*:not(.vb){pointer-events:auto}.vb>svg,.navcopy,.srgh{pointer-events:none}'
root.append(css, room); document.body.append(el)
const made = build(root)
export default function Menu() { return createPortal(h(made.Live, { root }), room) }
