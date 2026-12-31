// The start picture of trial.html: its theme before anything is drawn, words when the start takes too long, and its end. It is a file of its own because the page's rules allow no script in the page
(function () {
  var d = document.documentElement, t = 'eink', done = false, t0 = Date.now(), TH = ['eink', 'paper', 'white', 'dark'], get = function (k) { try { return JSON.parse(localStorage.getItem('vnext-' + k) || 'null') } catch (e) { return null } }
  var p = get('prefs'), q = get('disp'); if (p && TH.indexOf(p.theme) >= 0) t = p.theme
  // the first start at /v3/, before the live app's things came over: its theme is only there yet (src/switch)
  if (!p && location.pathname.indexOf('/next/') < 0) try { var o = localStorage.getItem('verbo-theme'); if (TH.indexOf(o) >= 0) t = o } catch (e) {}
  if (q && q.auto) {
    var mm = function (v) { v = String(v).split(':'); return +v[0] * 60 + +v[1] }, n = new Date(), x = n.getHours() * 60 + n.getMinutes(), a = mm(q.from || '18:00'), z = mm(q.to || '06:00')
    var night = q.by === 'phone' ? matchMedia('(prefers-color-scheme: dark)').matches : a === z ? false : a < z ? x >= a && x < z : x >= a || x < z, g = night ? q.night || 'dark' : q.day; if (TH.indexOf(g) >= 0) t = g
  }
  d.setAttribute('data-theme', t)
  // where the phone's launch picture puts the logo, counted from the bottom of the screen
  try { var S = window.screen, W = Math.min(S.width, S.height), H = Math.max(S.width, S.height); if (navigator.standalone === true && W <= 500 && window.innerWidth <= W) { var bx = Math.round(W / 2 - 48), ty = Math.round(H / 2 - 69); d.style.setProperty('--bx', bx + 'px'); d.style.setProperty('--by', H - ty - 134 + 'px'); d.style.setProperty('--bc', H / 2 + 'px'); d.style.setProperty('--bn', W / 2 - 48 - bx + 'px') } } catch (e) {}
  // installed iPhones keep the first colour they get behind the clock
  document.querySelector('meta[name="theme-color"]').setAttribute('content', { eink: '#D3D4CF', white: '#FFFFFF', dark: '#121212' }[t] || '#FFFBF7')
  function show(s, b) { var m = document.getElementById('boot-msg'), r = document.getElementById('boot-again'); if (m) { m.textContent = s; m.hidden = false } if (r) { r.hidden = !b; r.onclick = function () { location.reload() } } }
  var T = setTimeout(function () { if (!done) show('Still loading\u2026', false) }, 8000)
  addEventListener('error', function (e) { if (!done) show(e.target && e.target.tagName === 'SCRIPT' ? 'Verbo couldn\u2019t load. Check your internet.' : 'Something went wrong while opening Verbo.', true) }, true)
  addEventListener('trial-up', function () {
    if (done) return; done = true; clearTimeout(T); var e = document.getElementById('boot'); if (!e) return
    setTimeout(function () { e.className = 'out'; setTimeout(function () { e.remove() }, 480) }, Math.max(0, 650 - performance.now(), 560 - (Date.now() - t0)))
  })
})()
