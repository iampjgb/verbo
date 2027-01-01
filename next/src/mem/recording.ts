import { S, el, hush as quiet, set, url } from '../audio/start'
import { BOOKS } from '../lib/bible'
import { peek, want } from '../lib/data'
import type { Verse } from './core'

// Hays' recording of one memory verse (mmPlay, lrPlay and auReach in the live app). It is started inside the tap, silent until the verse is reached, and every way it can fail ends in on.lost(): the phone's voice reads it then.
export type On = { start: () => void; end: (seconds: number) => void }
export type Playing = { stop: () => void; rate: (r: number) => void }
export const RECORDED: boolean = true
type Times = Record<string, number[]>
const bad = new Set<string>(); let A: HTMLAudioElement | undefined, saved = new Set<string>(), run = 0, iv = 0
// what can play without internet has to be known before the tap
export const look = () => { if (!('caches' in window)) return; void (async () => { try { if (await caches.has('vnext-audio')) saved = new Set((await (await caches.open('vnext-audio')).keys()).map(q => new URL(q.url).pathname.split('~audio')[1])) } catch { /* nothing saved */ } })() }
look()

export function recording(x: Verse, rate: number, on: On & { lost: () => void }): Playing | null {
  const b = BOOKS.findIndex(q => q[0] === x.b); if (b < 0 || x.ver !== 'BSB') return null
  const u = url(b, x.c, 'H'), off = navigator.onLine === false; if (bad.has(u) || (off && !saved.has(new URL(u).pathname))) return null
  const a = A ??= new Audio(), k = ++run, live = () => k === run, src = off ? u : u + '?n=1' // ?n=1: straight from its site, because iPhones can't jump inside a sound that comes through a service worker
  clearInterval(iv); a.preload = 'auto'; a.muted = true
  const over = () => { clearInterval(iv); a.onerror = null }, lost = () => { if (!live()) return; run++; over(); try { a.pause() } catch { /* not playing */ } on.lost() }
  a.onerror = () => { if (navigator.onLine !== false) bad.add(u); lost() }
  if (a.src !== src || a.error) a.src = src // the next verse of the same chapter goes on with the sound that is there
  a.defaultPlaybackRate = a.playbackRate = rate
  a.play().catch((e: Error) => { if (e.name === 'NotAllowedError') lost() })
  const f = `audio/h${b}.json`, old = `audio/${b || '0b'}.json`
  const ready = a.readyState >= 1 ? 0 : new Promise(r => a.addEventListener('loadedmetadata', r, { once: true }))
  void Promise.all([want(f).then(() => { if (!peek(f)) return want(old) }), ready]).then(() => {
    if (!live()) return
    const T = (peek<Times>(f) ?? peek<Times>(old))?.[x.c]; if (T?.[x.v - 1] == null) return lost()
    const st = T[x.v - 1] / 10, en = () => T[x.v2] != null ? T[x.v2] / 10 : a.duration || 1e9
    // iPhones ignore a jump made too early, or play on from the old place: silent until the place has moved on inside the verse
    let at = 0, was = -1, t0 = 0, up = 0, back = 0
    const hop = () => { at = Date.now(); was = -1; a.muted = true; try { a.currentTime = Math.max(0, st - (back ? 1.2 : .2)) } catch { /* tried again below */ } if (a.paused) a.play().catch(() => {}) }
    const aim = () => { up = 0; t0 = Date.now(); hop() }
    aim()
    iv = window.setInterval(() => {
      if (!live()) return
      const t = a.currentTime, now = Date.now()
      if (!up) {
        const pre = back ? 1.2 : .2, w = now - at
        if (!a.seeking && t >= st - pre - .15 && t < en()) {
          if (was < 0 || t < was) was = t
          else if (back ? t >= st - .1 && w > 800 : t - was > .1 && w > 120) { a.muted = false; up = now; if (a.paused) a.play().catch(() => {}); on.start(); return }
          if (w < 4000) return
        } else was = -1
        if (w > (a.seeking ? 5000 : 500) && a.readyState >= 1) hop()
        if (now - t0 > 9000) lost()
        return
      }
      if (t < st - 1 || now - up > (en() - st) / (a.playbackRate || 1) * 1500 + 6000) { a.muted = true; if (++back > 2) lost(); else aim(); return } // the phone fell back before the verse
      if (t >= en() - .06 || a.ended) { over(); run++; a.muted = true; on.end((en() - st) / (a.playbackRate || 1)); return } // it plays on without a sound, or iPhones stop it in the quiet time
      if (now - up > 250 && a.paused) a.play().catch(lost)
    }, 50)
  }, lost)
  return { stop: () => { if (live()) { run++; over() } a.muted = true; try { a.pause() } catch { /* not playing */ } }, rate: r => { a.defaultPlaybackRate = a.playbackRate = r } }
}
// everything has ended
export function silence() { run++; clearInterval(iv); if (A) { A.onerror = null; A.muted = true; A.pause() } look() }
// before Memorize makes a sound, the Bible player pauses
export function hush() { if (!S.on || !S.playing) return; quiet(); el().pause(); set({ playing: false, load: false }) }
