// Takes the menu, the pages it opens and the update notice out of the live app, so the trial shows and does the same: the page text (index.html), the styles it needs and the code behind it (app.js).
// Run after a change of these in the live app:  node --expose-internals next/tools/menu.mjs [-v]
// What the trial does its own way (its own storage, its own reader) is in src/menu/host.tsx; those names are in OURS below.
import { createRequire } from 'node:module'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'
const { parse } = createRequire(import.meta.url)('internal/deps/acorn/acorn/dist/acorn')
const ROOT = new URL('../../', import.meta.url), OUT = new URL('next/src/menu/live/', ROOT), read = f => readFileSync(new URL(f, ROOT), 'utf8')
const html = read('index.html'), app = read('app.js'), say = process.argv.includes('-v')
mkdirSync(OUT, { recursive: true })
const out = (f, t) => { writeFileSync(new URL(f, OUT), t); console.log(f, t.length) }

// ---------- 1. the page text: each part starts at its sc-if and ends where that closes
const PAGES = ['onOffline', 'onPlans', 'onCalendar', 'onPrivacy', 'onAbout', 'onShareApp', 'onUpdates', 'anyScrim', 'ovMenu', 'ovDisplay', 'ovSettings', 'ovStEdit', 'ovMe', 'ovRemind', 'ovErase', 'ovBkRes', 'ovSay', 'ovPlM', 'ovPl', 'encSet', 'encKey', 'encUnlock', 'tourOn', 'updBar', 'hasToast']
const part = k => {
  const i = html.indexOf(`<sc-if value="{{ ${k} }}">`); if (i < 0) throw new Error('not in index.html: ' + k)
  const t = html.slice(i), rx = /<(\/?)sc-if\b/g; let d = 0, m
  while ((m = rx.exec(t))) { d += m[1] ? -1 : 1; if (!d) return t.slice(0, m.index + 8) }
  throw new Error('no end: ' + k)
}
const page = PAGES.map(part).join('\n').replace(/ hint-placeholder-count="\d+"/g, '')
// the icons it uses
const icons = [...new Set([...page.matchAll(/href="#(i-[\w-]+)"/g)].map(m => m[1]))]
const sprite = icons.map(k => { const m = new RegExp(`<symbol id="${k}"[\\s\\S]*?</symbol>`).exec(html); if (!m) throw new Error('no icon ' + k); return m[0] }).join('')
// the values it asks for
const need = new Set()
for (const k of PAGES) { const t = part(k), own = new Set([...t.matchAll(/ as="([^"]+)"/g)].map(m => m[1])); for (const m of t.matchAll(/\{\{\s*([^}]+?)\s*\}\}/g)) { const r = m[1].split('.')[0]; if (!own.has(r)) need.add(r) } }

// ---------- 2. the code
// Methods the host has its own of. Nothing of these is taken over
const OURS = new Set(('setState,push,back,goTab,openPassage,lkOpen,lkBack,extraDev,extraPt,extraAu,extraHome,dvVals,fabOpen,saveWhere,restoreWhere,storeState,storeKeepTap,rdHold,c2Set,qnClose,sbSend,sbTitle,sbWatch,erRun,stPage,hardBack,openWork,'
  + 'stIn,whereSave,loadLib,urProg,fbVals,fbOpen,fbFlush,homeRead,clsGet,dvFinish,ntSoon,ptOpen,noteOpenBook,pgOpen,isOn,offCut,offOld,greekSay,mapTerrain,navRestore,nedSave,rcWatch,stripSet,swDo,jnGo').split(','))
// Names at the top of the live app's code the host gives: its data, its database, its windows
const OURS_TOP = new Set('VDB,SB,WD,SIDE,D,LEX,ILX,XD,xdGet,xdFail,need,needFirst,needAll,ilxNeed,lexLoad,WORKS,shHub,MarginBible,verseText,chapOf,VERS,dataGet,dataFull,dlScan,DL,CUR,SHJ,SHW,BUILD,mbKeys,mbCount,bkKeys,bkTwins,keepStorage,quo,parseRef,SRCS_'.split(','))
// Values of the page the host fills in itself
const HOST = new Set(['ptAria', 'tbTap', 'tbDown', 'tbUp', 'tbCtx', 'ptN', 'goBack', 'fbOn', 'ovSay', 'sayT', 'sayL', 'sbCan', 'sbOpen'])
// Whole functions that fill values: called one after the other
const FILL = ['stxVals', 'extraMe', 'extraPlans', 'extraOff']
// What the host calls: starting up, looking for updates, the finger, the movement between pages
const ROOTS = 'planOpenCh,offWire,bkMend,bkResShow,initUpdates,dsTick,tsTick,initSheets,swWire,slideNav,rcKey,rcDays,meOpen,rmOpen,ovGo,ovBack,encOpen,encClose,pdClose,bkAskEnd,shTop'.split(',')
const ast = parse(app, { ecmaVersion: 'latest', locations: true }), body = ast.body.find(n => n.expression?.right?.type.includes('Function')).expression.right.body.body
const src = n => app.slice(n.start, n.end)
const kids = n => { const l = []; for (const k in n) { const v = n[k]; if (Array.isArray(v)) { for (const x of v) if (x && typeof x.type === 'string') l.push(x) } else if (v && typeof v.type === 'string') l.push(v) } return l }
const walk = (n, f) => { if (f(n) !== false) for (const c of kids(n)) walk(c, f) }
// names read in a piece of code, without the keys of objects and members. A name of its own can be in it too: that takes a little too much, never too little
function names(n, set = new Set()) {
  if (n.type === 'Identifier') { set.add(n.name); return set }
  if (n.type === 'MemberExpression' && !n.computed) return names(n.object, set)
  if (n.type === 'Property' || n.type === 'MethodDefinition' || n.type === 'PropertyDefinition') { if (n.computed) names(n.key, set); if (n.value) names(n.value, set); return set }
  for (const c of kids(n)) names(c, set)
  return set
}
const uses = (n, set = new Set()) => { walk(n, x => { if (x.type === 'MemberExpression' && x.object.type === 'ThisExpression' && !x.computed) set.add(x.property.name) }); return set } // this.x
const patNames = p => { const l = []; walk(p, n => { if (n.type === 'Property') { l.push(...patNames(n.value)); return false } if (n.type === 'AssignmentPattern') { l.push(...patNames(n.left)); return false } if (n.type === 'Identifier') l.push(n.name) }); return l }

const top = new Map(), method = new Map(), order = new Map(); let at = 0, Main = null
const change = new Map() // later changes of a name at the top: X.y = …
for (const n of body) {
  order.set(n, at++)
  if (n.type === 'VariableDeclaration') for (const d of n.declarations) for (const k of patNames(d.id)) top.set(k, { n: d, kind: n.kind, at: at + d.start / 1e9 })
  else if (n.type === 'FunctionDeclaration') top.set(n.id.name, { n, kind: 'function', at })
  else if (n.type === 'ClassDeclaration') { if (n.id.name === 'Component') Main = n; else top.set(n.id.name, { n, kind: 'class', at }) }
  else if (n.type === 'ExpressionStatement' && src(n).startsWith('Object.assign(Component.prototype')) for (const p of n.expression.arguments[1].properties) method.set(p.key.name, { n: p, t: src(p) })
}
for (const m of Main.body.body) if (!method.has(m.key.name)) method.set(m.key.name, { n: m, t: src(m) })

const RV = method.get('renderVals').n.value.body.body, locals = new Map()
let R = null
for (const n of RV) if (n.type === 'VariableDeclaration') for (const d of n.declarations) { if (d.id.name === 'R') R = d.init; for (const k of patNames(d.id)) if (!locals.has(k)) locals.set(k, { d, kind: n.kind }) }
const wantT = new Set(), wantM = new Set(), wantL = new Set(), vals = [], got = new Set(HOST), why = new Map()
const todo = []
const take = (n, from) => {
  for (const k of names(n)) { if (from === 'vals' && locals.has(k) && !PARAM.has(k)) { if (!wantL.has(k)) { wantL.add(k); take(locals.get(k).d, 'vals') } } else if (top.has(k) && !OURS_TOP.has(k) && !wantT.has(k)) { wantT.add(k); why.set(k, from); todo.push([top.get(k).n, k]) } }
  for (const k of uses(n)) if (!OURS.has(k) && method.has(k) && !wantM.has(k)) { wantM.add(k); why.set('.' + k, from); todo.push([method.get(k).n, '.' + k]) }
}
const PARAM = new Set(['e', 'go', 'q', 'h', 'd', 'n']) // names renderVals also uses for the arguments of small functions
const keysIn = n => { const l = []; walk(n, x => { if (x.type === 'Property' && !x.computed) l.push(x.key.name ?? x.key.value) }); return l }
for (const p of R.properties) {
  if (p.type === 'Property') { const k = p.key.name ?? p.key.value; if (need.has(k) && !HOST.has(k)) { vals.push(src(p)); got.add(k); take(p.value, 'vals') } }
  else if (/^\.\.\.(dsVals$|this\.rcVals\(\)$|\(\(\) => \{ const S = this\.tsSteps\(\))/.test(src(p))) { vals.push(src(p)); const a = p.argument; for (const k of a.type === 'Identifier' ? keysIn(locals.get(a.name).d) : keysIn(a)) got.add(k); take(a, 'vals') }
}
// a few more values of the page, from the part of the app that reads books
const UR = ['urProgName', 'urProgOpen', 'urProgOpenA', 'urProgMenu', 'hapSw', 'jnSw', 'jnSwGo', 'flipHap', 'hapNote', 'urProgBtns']
walk(method.get('urVals').n.value.body, n => { if (n.type === 'Property' && UR.includes(n.key.name) && need.has(n.key.name) && !got.has(n.key.name)) { got.add(n.key.name); vals.push(src(n)); take(n.value, 'vals') } })
for (const k of [...FILL, ...ROOTS]) if (method.has(k) && !OURS.has(k)) { wantM.add(k); todo.push([method.get(k).n, '.' + k]) }
for (const k of ['PLANS_START', 'xdRetry_'].filter(k => top.has(k))) { wantT.add(k); todo.push([top.get(k).n, k]) }
// the check of the passphrase the app lock asks for
const CHECK = body.find(n => n.type === 'ExpressionStatement' && src(n).startsWith('window.vbLockCheck')); todo.push([CHECK, 'vbLockCheck'])
while (todo.length) take(...todo.pop())

const lost = [...need].filter(k => !got.has(k) && !FILL.concat('erVals').some(f => new RegExp('(?:\\bR\\.|\\bo\\.|[{,]\\s*)' + k + '\\b').test(method.get(f).t + method.get('plVals').t)))

// ---------- 3. the page text as code: h(tag, attributes, ...what is inside)
const NAMES = { class: 'className', for: 'htmlFor', tabindex: 'tabIndex', maxlength: 'maxLength', autocomplete: 'autoComplete', autocapitalize: 'autoCapitalize', autocorrect: 'autoCorrect', spellcheck: 'spellCheck', enterkeyhint: 'enterKeyHint', 'data-href': 'href' }
const camel = k => NAMES[k] ?? (/^(aria|data)-/.test(k) ? k : k.replace(/-(\w)/g, (_, c) => c.toUpperCase()))
const ent = t => t.replace(/&(amp|lt|gt|quot|nbsp|rsquo|lsquo|hellip|middot|#\d+|#x[\da-f]+);/gi, (m, k) => k[0] === '#' ? String.fromCodePoint(k[1].toLowerCase() === 'x' ? parseInt(k.slice(2), 16) : +k.slice(1)) : { amp: '&', lt: '<', gt: '>', quot: '"', nbsp: '\u00a0', rsquo: '\u2019', lsquo: '\u2018', hellip: '\u2026', middot: '\u00b7' }[k.toLowerCase()] ?? m)
const val = (x, own) => { const [r, ...m] = x.trim().split('.'); return (own.has(r) ? r : 'R.' + r) + m.map(k => '?.' + k).join('') }
const mixed = (t, own) => t.split(/\{\{([\s\S]+?)\}\}/g).map((x, i) => i % 2 ? `T(${val(x, own)})` : x && JSON.stringify(ent(x))).filter(Boolean).join('+')
function build(t) {
  const rx = /<!--[\s\S]*?-->|<(\/?)([a-zA-Z][\w-]*)((?:"[^"]*"|[^">])*?)(\/?)>/g; let at = 0, m
  const root = { kids: [], own: new Set() }, stack = [root]
  const text = s => { const p = stack[stack.length - 1]; if (!s || (!s.trim() && !s.includes(' '))) return; s.split(/\{\{([\s\S]+?)\}\}/g).forEach((x, i) => { if (i % 2) p.kids.push(`I(${val(x, p.own)})`); else if (x) p.kids.push(JSON.stringify(ent(x))) }) }
  const shut = () => {
    const n = stack.pop(), p = stack[stack.length - 1], a = n.at
    if (n.tag === 'sc-if') p.kids.push(`${val(/\{\{(.+?)\}\}/.exec(a.value)[1], p.own)}?h(F,null,${n.kids.join(',')}):null`)
    else if (n.tag === 'sc-for') p.kids.push(`L(${val(/\{\{(.+?)\}\}/.exec(a.list)[1], p.own)},(${a.as},$i)=>h(F,{key:$i},${n.kids.join(',')}))`)
    else {
      const o = Object.entries(a).filter(([k]) => k !== 'hint-placeholder-count').map(([k, v]) => {
        const one = /^\s*\{\{([^{}]+)\}\}\s*$/.exec(v ?? ''), c = camel(k)
        if (c === 'style') return 'style:' + (v.includes('{{') ? `S(${one ? val(one[1], n.own) : mixed(v, n.own)})` : `S(${JSON.stringify(ent(v))})`)
        return JSON.stringify(c) + ':' + (v === null ? 'true' : one ? val(one[1], n.own) : v.includes('{{') ? mixed(v, n.own) : JSON.stringify(ent(v)))
      })
      p.kids.push(`h(${JSON.stringify(n.tag)},{${o.join(',')}}${n.kids.map(x => ',' + x).join('')})`)
    }
  }
  while ((m = rx.exec(t))) {
    text(t.slice(at, m.index)); at = rx.lastIndex
    if (m[0].startsWith('<!--')) continue
    if (m[1]) { if (stack[stack.length - 1].tag !== m[2]) throw new Error('not closed: ' + stack[stack.length - 1].tag + ' at ' + t.slice(m.index - 80, m.index)); shut(); continue }
    const a = {}; for (const x of m[3].matchAll(/([^\s=]+)(?:="([^"]*)")?/g)) a[x[1]] = x[2] ?? null
    const p = stack[stack.length - 1], own = new Set(p.own); if (m[2] === 'sc-for') own.add(a.as)
    stack.push({ tag: m[2], at: a, kids: [], own }); if (m[4] || m[2] === 'input') shut()
  }
  text(t.slice(at)); if (stack.length > 1) throw new Error('left open: ' + stack[stack.length - 1].tag)
  return root.kids
}
const HEAD = '// Made by next/tools/menu.mjs from the live app. Do not change this file: change the live app, then run the tool again.\n'
out('page.js', HEAD + `// h: createElement, F: Fragment, R: the values. S: a style, T: text, I: a value inside the text, L: a list\nexport const icons = ${JSON.stringify(sprite)}\nexport const page = (h, F, R, S, T, I, L) => [\n` + PAGES.map(k => `// ${k}\n` + build(part(k).replace(/ hint-placeholder-count="\d+"/g, '')).join(',\n')).join(',\n') + ']\n')

// ---------- 4. the code
// Places where the trial has another file or name than the live app
const PATCH = [
  [/new URL\(([^()]*(?:\([^()]*\))?[^()]*), location\.href\)/g, 'new URL($1, BASE)', ['offUrls0', 'offPlus']],
  [/'\.\/index\.html'/g, "'./trial.html'", ['applyUpdate']],
  // the box around the menu's pages has no colour of its own here, because the trial's page is under it
  [/getComputedStyle\(vb\)\.backgroundColor/g, "getComputedStyle(vb).getPropertyValue('--bg').trim()", ['slideNav']],
  [/C\.children\.length \? bg/g, "C.querySelector(':scope>.page') ? bg", ['slideNav']],
  [/'verbo-notes'/g, "'vnext-notes'", ['bkRestore', 'bkUnmend']],
]
const patch = (k, t) => { for (const [rx, to, on] of PATCH) if (on.includes(k)) { if (!t.match(rx)) throw new Error('nothing to change in ' + k); t = t.replace(rx, to) } return t }
const seen = new Set(), tops = [...wantT].map(k => [k, top.get(k)]).sort((a, b) => a[1].n.start - b[1].n.start).filter(([, x]) => !seen.has(x.n) && seen.add(x.n))
  .map(([k, x]) => patch(k, x.kind === 'function' || x.kind === 'class' ? src(x.n) : `${x.kind} ${src(x.n)};`))
const meths = [...wantM].map(k => [k, method.get(k)]).sort((a, b) => a[1].n.start - b[1].n.start).map(([k, x]) => { if (x.n.type === 'Property' && !x.n.method) throw new Error('not a method: ' + k); return '  ' + patch(k, x.t) })
const done = new Set(), loc = [...wantL].map(k => locals.get(k)).sort((a, b) => a.d.start - b.d.start).filter(x => !done.has(x.d) && done.add(x.d)).map(x => `    ${x.kind} ${src(x.d)};`)
const free = [...OURS_TOP].filter(k => k !== 'SRCS_')
const used = new Set(); for (const k of wantT) names(top.get(k).n, used); for (const k of wantM) names(method.get(k).n, used); for (const k of wantL) names(locals.get(k).d, used); used.add('BASE'); used.add('dlScan')
const env = [...free.filter(k => used.has(k)), 'BASE', 'localStorage', 'sessionStorage', 'document', 'window', 'caches', 'fetch']
out('code.js', HEAD + `// Main: the host's own class. The names after it come from the host too: the trial's storage, database and page, never the live app's\nexport function make(Main, { ${env.join(', ')} }) {\n${tops.join('\n')}\n${src(CHECK)}\nclass Live extends Main {\n${meths.join('\n')}\n  vals() {\n${loc.join('\n')}\n    const R = {\n${vals.map(x => '      ' + x).join(',\n')}\n    };\n    this.hostVals(R, top); ${FILL.map(k => `this.${k}(R);`).join(' ')} this.hostAfter(R, top);\n    return R;\n  }\n}\nreturn { Live, FONTS, THEMES, start: PLANS_START } }\n`)

// ---------- 5. the styles: every rule of the live app that can match something of these pages. html and body become the two boxes the host puts around them
const all = [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map(m => m[1]).join('\n').replace(/\/\*[\s\S]*?\*\//g, '')
const words = new Set((page + '\n' + tops.join('\n') + '\n' + meths.join('\n') + '\n' + vals.join('\n') + '\n' + loc.join('\n')).match(/[\w-]+/g))
for (const k of ['data-vbt', 'data-wd', 'data-ls', 'data-ts', 'data-upd', 'data-scrim', 'data-swo', 'data-swa', 'data-swl', 'sc-interp', 'vb', 'eink', 'paper', 'white', 'dark', 'xl', 'l', 'm', 's', 'tbrow', 'tabsq', 'ib', 'hqhd']) words.add(k)
const NO = /\.(verse|rnav|npill|mb|ned-page|ccpage|rscroll|rinf|srtop|nbk|atl|vbar|stfp|jnm)(?![\w-])|#vb-boot|x-dc|body:after|::view-transition/
const fits = sel => {
  if (NO.test(sel)) return false
  const t = sel.replace(/:not\((?:[^()]|\([^()]*\))*\)/g, '').replace(/"[^"]*"|'[^']*'/g, m => m.slice(1, -1).replace(/[^\w-]+/g, '-'))
  for (const m of t.matchAll(/[.#]([a-zA-Z][\w-]*)|\[([\w-]+)/g)) if (!words.has(m[1] ?? m[2])) return false
  return true
}
const splitSel = t => { const l = []; let d = 0, c = ''; for (const x of t) { if (x === '(' || x === '[') d++; if (x === ')' || x === ']') d--; if (x === ',' && !d) { l.push(c); c = '' } else c += x } return [...l, c].map(x => x.trim()).filter(Boolean) }
const boxes = t => t.replace(/(^|[\s>+~,(])html(?![\w-])/g, '$1.vhtml').replace(/:root(?![\w-])/g, '.vhtml').replace(/(^|[\s>+~,(])body(?![\w-])/g, '$1.vbody')
const frames = new Map(); let sheet = ''
function rules(t) {
  let o = '', i = 0
  while (i < t.length) {
    const b = t.indexOf('{', i), semi = t.indexOf(';', i); if (semi >= 0 && semi < b && t.slice(i, semi).trim().startsWith('@')) { i = semi + 1; continue }
    if (b < 0) break
    let d = 1, j = b + 1; while (d && j < t.length) { if (t[j] === '{') d++; else if (t[j] === '}') d--; j++ }
    const head = t.slice(i, b).trim(), inn = t.slice(b + 1, j - 1); i = j
    if (/^@(-webkit-)?keyframes/.test(head)) { frames.set(head.split(/\s+/)[1], `${head}{${inn}}`); continue }
    if (/^@font-face|^@page/.test(head)) continue
    if (/^@/.test(head)) { const x = rules(inn); if (x) o += `${head}{${x}}\n`; continue }
    const l = splitSel(head).filter(fits); if (l.length) o += `${l.map(boxes).join(',')}{${inn.trim()}}\n`
  }
  return o
}
sheet = rules(all)
const anim = new Set(sheet.concat(tops.join(), meths.join(), page).match(/[\w-]+/g))
// as text, one rule to a line, so nothing on the way to the page changes it
out('styles.js', HEAD + 'export default [\n' + (sheet + [...frames].filter(([k]) => anim.has(k)).map(x => x[1]).join('\n')).split('\n').filter(Boolean).map(x => JSON.stringify(x)).join(',\n') + '].join("\\n")\n')
if (say) console.log('rem in the styles:', (sheet.match(/[\d.]+rem\b/g) || []).length)

// ---------- 6. what the live app saves by itself for reading without internet
{ const c = {}, w = read('sw.js'); runInNewContext(w.slice(0, w.indexOf('// a copy that went through')) + '\nout = { list: [].concat(BOOKS, WARM, PDFJS), fonts: FONTS }', Object.assign(c, { self: {}, caches: {} })); out('warm.json', JSON.stringify(c.out)) }
// ---------- 7. the app lock (Settings of the phone's face or finger), and the box that hides what is typed
{ const l = /<script>\s*(\/\/ ---- app lock[\s\S]*?)<\/script>/.exec(html)[1]; out('lock.js', HEAD + 'export function lock({ window, localStorage }) {\n' + l.trim() + '\n}\n') }
if (lost.length) console.log('values no one gives yet:', lost.join(' '))
if (say) {
  const size = [...wantM].map(k => [method.get(k).t.length, k]).sort((a, b) => b[0] - a[0]), ts = [...wantT].map(k => [src(top.get(k).n).length, k]).sort((a, b) => b[0] - a[0])
  const trace = k => { const l = [k]; while (why.has(k) && l.length < 14) { k = why.get(k); l.push(k) } return l.join(' < ') }
  console.log('methods', wantM.size, size.reduce((a, x) => a + x[0], 0), '\ntop', wantT.size, ts.reduce((a, x) => a + x[0], 0), '\nlocals', [...wantL].join(' '))
  const arg = process.argv.indexOf('-t'); if (arg > 0) console.log(process.argv.slice(arg + 1).map(trace).join('\n'))
  else { console.log(size.map(x => x.join(' ')).join(', ')); console.log(ts.map(x => x.join(' ')).join(', ')) }
  console.log('from the host:', env.join(' ')); { const own = new Set(); for (const k of wantM) uses(method.get(k).n, own); for (const k of wantL) uses(locals.get(k).d, own); console.log('host methods:', [...own].filter(k => OURS.has(k)).join(' ')) }
}
