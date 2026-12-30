import { Page } from './frame'
import type { On } from './Menu'
export default function Offline() { return <Page title="Offline and backup"><p>Being rebuilt.</p></Page> }
export function OfflineLow(p: On) { return p.rest.length ? null : null }
