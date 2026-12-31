import { Component, type ReactNode } from 'react'
import { setView } from './view'

// A part of the reader that comes later and can't be loaded (no internet, or an update took its file away) must never take the page down with it.
// quiet: a part that isn't needed to read is simply left out. Without it the page says so, with a way out: the browser doesn't ask twice for a file that failed, so Try again opens Verbo again
export class Safe extends Component<{ children: ReactNode; quiet?: boolean }, { bad: boolean }> {
  state = { bad: false }
  static getDerivedStateFromError() { return { bad: true } }
  render() {
    if (!this.state.bad) return this.props.children
    if (this.props.quiet) return null
    return (
      <div role="alert" className="card mx-auto mt-[90px] max-w-120 p-5 max-lg:mx-5">
        <p>This view couldn’t be loaded. Check your internet, then try again.</p>
        <div className="mt-3 flex flex-wrap gap-2"><button type="button" className="btn bg-primary text-on-primary" onClick={() => location.reload()}>Try again</button><button type="button" className="btn bg-chip" onClick={() => { setView({ layout: 'single', col2: false }); this.setState({ bad: false }) }}>One pane</button></div>
      </div>
    )
  }
}
