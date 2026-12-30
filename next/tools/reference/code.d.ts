import type { Component } from 'react'
// The live app's own code, written by next/tools/menu.mjs; it has no types
/* eslint-disable @typescript-eslint/no-explicit-any */
export type Vals = Record<string, any>
export function make(Main: unknown, env: Record<string, unknown>): { Live: new (p: { root: ShadowRoot }) => Component<{ root: ShadowRoot }>; FONTS: Record<string, string>; THEMES: Record<string, Record<string, string>>; start: () => Vals }
