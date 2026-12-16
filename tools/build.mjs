// Builds the installable Verbo app (PWA) from the prototype's source.
// Usage: node build.mjs <prototype Main.dc.html> <out dir>
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { execFileSync } from 'child_process';
import * as esbuild from 'esbuild';
import { compile } from './compile.mjs';

const SRC = process.argv[2] || '/home/claude/proto/root/project/Main.dc.html';
const OUT = process.argv[3] || '/home/claude/pwa/out';
const HERE = path.dirname(new URL(import.meta.url).pathname);
const BLOBMAP = JSON.parse(fs.readFileSync(path.join(HERE, 'blobmap.json'), 'utf8'));
const html = fs.readFileSync(SRC, 'utf8');

// 1. Split the prototype file
const xs = html.indexOf('<x-dc>') + 6, xe = html.indexOf('</x-dc>');
let markup = html.slice(xs, xe);
const helmet = markup.slice(markup.indexOf('<helmet>') + 8, markup.indexOf('</helmet>'));
markup = markup.slice(0, markup.indexOf('<helmet>')) + markup.slice(markup.indexOf('</helmet>') + 9);
const st = html.indexOf('<script type="text/x-dc"');
const props = JSON.parse(html.slice(st).match(/data-props='([^']*)'/)[1].replace(/&#39;/g, "'").replace(/&amp;/g, '&'));
let logic = html.slice(html.indexOf('>', st) + 1, html.lastIndexOf('</script>'));

// 2. The app fills the screen instead of a 390x844 phone frame
const ROOT = '<div style="width:390px;height:844px;position:relative;overflow:hidden;';
if (!markup.includes(ROOT)) throw new Error('root frame not found');
markup = markup.replace(ROOT, '<div id="vroot" style="width:100%;height:100%;position:relative;overflow:hidden;');

// 3. Files: every hosted id becomes a file in b/
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(path.join(OUT, 'b'), { recursive: true });
const used = new Set([...html.matchAll(/(?<![0-9a-f])([0-9a-f]{32})(?![0-9a-f])/g)].map((m) => m[1]));
const FILES = {};
let bytes = 0;
for (const id of used) {
  const src = BLOBMAP[id];
  if (!src) continue;
  const ext = path.extname(src) || '.json';
  const name = 'b/' + id + ext;
  fs.copyFileSync(src, path.join(OUT, name));
  FILES[id] = name; bytes += fs.statSync(src).size;
}
// Everything "Make everything work offline" saves: each data file with its size, and the PDF reader.
const OFFLINE = Object.values(FILES).map((n) => [n, fs.statSync(path.join(OUT, n)).size])
  .concat(['pdf.min.js', 'pdf.worker.min.js'].map((f) => ['vendor/pdfjs/' + f, fs.statSync(path.join(HERE, 'node_modules/pdfjs-dist/build', f)).size]));
const rewrite = (s) => s.replace(/\/_blob\/([0-9a-f]{32})/g, (m, id) => (FILES[id] ? FILES[id] : m));
markup = rewrite(markup);
logic = rewrite(logic)
  .replace(/'https:\/\/cdnjs\.cloudflare\.com\/ajax\/libs\/pdf\.js\/2\.16\.105\/'/, "'vendor/pdfjs/'")
  // keep this app's saved data apart from the older Verbo on the same site
  .replace(/'verbo\.(home|map|marks|pen|practice|tabs|tpls)\.v1'/g, "'verbo2.$1.v1'")
  .replace(/indexedDB\.open\('verbo-files'/g, "indexedDB.open('verbo2-files'");

// 4. Render function + app entry
const tpl = compile(markup);
const entry = `
import { h, Component as PC, render } from 'preact';
import 'preact/compat';
const FILES = ${JSON.stringify(FILES)};
window.VB_FILES = ${JSON.stringify(OFFLINE)};
window.VERBO_APP = true;
const of = window.fetch.bind(window);
window.fetch = (u, o) => { if (typeof u === 'string' && u.indexOf('/_blob/') === 0) { const id = u.slice(7); if (FILES[id]) u = FILES[id]; } return of(u, o); };
const L = (s, p) => { let v = s[p[0]]; for (let i = 1; i < p.length; i++) { if (v == null) return undefined; v = v[p[i]]; } return v; };
const S = (v) => (v == null || v === false ? '' : String(v));
const C = (v) => (v == null || typeof v === 'boolean' ? null : typeof v === 'object' ? v : String(v));
const A = (v) => (Array.isArray(v) ? v : v == null ? [] : Array.from(v));
${tpl}
// Like the prototype's runtime, setState changes this.state at once (the code reads it straight after) and re-renders soon after.
class DCLogic extends PC {
  setState(p, cb) { const cur = this._dc || this.state || {}; const upd = typeof p === 'function' ? p(cur, this.props) : p; if (upd == null) return; this._dc = Object.assign({}, cur, upd); this.state = this._dc; PC.prototype.setState.call(this, upd, cb); }
  render() { if (this._dc) this.state = this._dc; const v = this.renderVals(); return h('div', { style: 'display:contents' }, TPL(v)); }
}
${logic}
const PROPS = ${JSON.stringify(Object.fromEntries(Object.entries(props).filter(([k]) => !k.startsWith('$')).map(([k, v]) => [k, v.default])))};
render(h(Component, PROPS), document.getElementById('app'));
`;
fs.writeFileSync(path.join(HERE, 'entry.gen.js'), entry);
const res = await esbuild.build({ entryPoints: [path.join(HERE, 'entry.gen.js')], bundle: true, minify: true, format: 'iife', target: ['es2020', 'safari15'], write: false, legalComments: 'none', charset: 'utf8', logLevel: 'error' });
const appJs = res.outputFiles[0].text;
const appHash = crypto.createHash('sha256').update(appJs).update(fs.readFileSync(path.join(HERE, 'static/index.html'))).update(fs.readFileSync(path.join(HERE, 'static/sw.js'))).update(fs.readFileSync(path.join(HERE, 'static/whatsnew.json'))).digest('hex').slice(0, 10);
fs.writeFileSync(path.join(OUT, 'app.js'), appJs);

// 5. Fonts (self-hosted so the app works offline)
const FS = path.join(HERE, 'node_modules/@fontsource');
fs.mkdirSync(path.join(OUT, 'fonts'), { recursive: true });
const FONTS = [['inter', 'Inter', [400, 500, 600, 700]], ['literata', 'Literata', [400, 600]], ['lora', 'Lora', [400, 600]], ['atkinson-hyperlegible', 'Atkinson Hyperlegible', [400, 700]], ['caveat', 'Caveat', [500, 600]], ['noto-serif-hebrew', 'Noto Serif Hebrew', [400, 600]]];
let fontCss = '';
const fontFiles = [];
for (const [pkg, fam, ws] of FONTS) {
  for (const w of ws) {
    for (const sub of pkg === 'noto-serif-hebrew' ? ['hebrew', 'latin'] : ['latin', 'latin-ext']) {
      const f = `${pkg}-${sub}-${w}-normal.woff2`, p = path.join(FS, pkg, 'files', f);
      if (!fs.existsSync(p)) continue;
      fs.copyFileSync(p, path.join(OUT, 'fonts', f)); fontFiles.push('fonts/' + f);
      const range = sub === 'latin' ? 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD' : sub === 'hebrew' ? 'U+0307-0308,U+0590-05FF,U+200C-2010,U+20AA,U+25CC,U+FB1D-FB4F' : 'U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF';
      fontCss += `@font-face{font-family:'${fam}';font-style:normal;font-weight:${w};font-display:swap;src:url(fonts/${f}) format('woff2');unicode-range:${range}}\n`;
    }
  }
}
// 6. PDF reader
fs.mkdirSync(path.join(OUT, 'vendor/pdfjs'), { recursive: true });
for (const f of ['pdf.min.js', 'pdf.worker.min.js']) fs.copyFileSync(path.join(HERE, 'node_modules/pdfjs-dist/build', f), path.join(OUT, 'vendor/pdfjs', f));
fs.copyFileSync(path.join(HERE, 'node_modules/pdfjs-dist/LICENSE'), path.join(OUT, 'vendor/pdfjs/LICENSE'));

// 7. Page, icons, manifest, offline worker
const style = helmet.replace(/<link[^>]*fonts\.googleapis[^>]*>/, '').trim();
fs.cpSync(path.join(HERE, 'static'), OUT, { recursive: true });
// Native research pilot data is copied into the published static tree.
const resources = path.join(HERE, '..', 'resources');
if (fs.existsSync(resources)) fs.cpSync(resources, path.join(OUT, 'resources'), { recursive: true });
const idx = fs.readFileSync(path.join(HERE, 'static/index.html'), 'utf8')
  .replace('<!--HEAD-->', '<style>' + fontCss + '</style>\n' + style)
  .replace('app.js', 'app.js?v=' + appHash)
  .replace('__VER__', appHash);
fs.writeFileSync(path.join(OUT, 'index.html'), idx);
const WN = JSON.parse(fs.readFileSync(path.join(HERE, 'static/whatsnew.json'), 'utf8'));
fs.writeFileSync(path.join(OUT, 'version.json'), JSON.stringify({ v: appHash, note: WN.note || '', built: new Date().toISOString() }));
fs.rmSync(path.join(OUT, 'whatsnew.json'), { force: true });
const shell = ['./', 'index.html', 'app.js?v=' + appHash, 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png', ...fontFiles];
const sw = fs.readFileSync(path.join(HERE, 'static/sw.js'), 'utf8').replace('__VERSION__', appHash).replace('__SHELL__', JSON.stringify(shell));
fs.writeFileSync(path.join(OUT, 'sw.js'), sw);
console.log(JSON.stringify({ app: appJs.length, data: bytes, files: Object.keys(FILES).length, used: used.size, version: appHash }));
