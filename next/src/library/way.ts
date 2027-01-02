// another page in the place of this one, so Back still leads to the list
export function swap(path: string) { history.replaceState(history.state?.in ? { in: 1 } : null, '', '#' + path); dispatchEvent(new PopStateEvent('popstate')) }
