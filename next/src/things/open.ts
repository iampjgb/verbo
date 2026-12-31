import { push } from '../lib/nav'

// what the page of a thing remembers until the app is closed; opened from a drawer or a picture it starts anew
export type Tab = 'about' | 'verses' | 'words'
export const kept = new Map<string, { tab: Tab; more: Record<string, boolean> }>()
export function openThing(key: string) { kept.delete(key); push('library/things/' + key) }
