// Erasing Verbo in one window: every other open window of it stops saving at once (vnext-gone), as the live app's windows do (its vb-gone).
// Without this, a window left open could save its notes back after they were erased. The window that erases doesn't hear its own mark.
let on = false
export const gone = () => on
function stop() {
  if (on) return
  on = true
  try {
    const m = document.createElement('main'), t = document.createElement('h1'), a = document.createElement('p')
    m.className = 'fixed inset-0 z-[2147483647] flex flex-col items-center justify-center gap-[10px] bg-bg px-[24px] text-center text-ink leading-[normal]'; m.setAttribute('role', 'alert')
    t.className = 'text-[1.5rem] font-bold'; t.textContent = 'Verbo was erased'; a.className = 'max-w-[420px] text-[1rem] text-muted'; a.textContent = 'It was erased in another window, so nothing is saved here any more. Close this window.'
    m.append(t, a); document.body.inert = true; document.documentElement.append(m)
  } catch { /* saving has stopped either way */ }
}
addEventListener('storage', e => { if (e.key === 'vnext-gone' && e.newValue) stop() })
