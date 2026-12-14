// Turns the prototype's markup (<x-dc> with {{holes}}, <sc-if>, <sc-for>) into a Preact render function.
import { parseDocument } from 'htmlparser2';

const BOOL = new Set(['disabled', 'checked', 'hidden', 'autofocus', 'multiple', 'readonly', 'required', 'selected', 'open', 'playsinline', 'muted', 'controls', 'autoplay', 'loop', 'novalidate', 'inert', 'default', 'reversed', 'async', 'defer']);
const HOLE = /\{\{\s*([^}]*?)\s*\}\}/g;

function lookup(path) {
  if (path === 'true' || path === 'false' || path === 'null') return path;
  if (/^-?\d+(\.\d+)?$/.test(path)) return path;
  if (/^'[^']*'$|^"[^"]*"$/.test(path)) return JSON.stringify(path.slice(1, -1));
  if (!/^[\w$]+(\.[\w$]+)*$/.test(path)) throw new Error('Bad hole: ' + path);
  return 'L(s,' + JSON.stringify(path.split('.')) + ')';
}
function parts(str) {
  const out = []; let last = 0; HOLE.lastIndex = 0; let m;
  while ((m = HOLE.exec(str))) { if (m.index > last) out.push({ lit: str.slice(last, m.index) }); out.push({ hole: m[1] }); last = m.index + m[0].length; }
  if (last < str.length) out.push({ lit: str.slice(last) });
  return out;
}
function attrExpr(name, val) {
  const p = parts(val);
  if (p.length === 1 && p[0].hole != null) return lookup(p[0].hole);
  if (!p.some((x) => x.hole != null)) { if (val === '' && BOOL.has(name.toLowerCase())) return 'true'; return JSON.stringify(val); }
  return p.map((x) => (x.hole != null ? 'S(' + lookup(x.hole) + ')' : JSON.stringify(x.lit))).join('+');
}
function kids(nodes, ind) {
  const out = [];
  for (const n of nodes) { const e = node(n, ind); if (e) out.push(e); }
  return out;
}
function node(n, ind) {
  if (n.type === 'text') {
    const t = n.data;
    if (!t.trim()) return /\n/.test(t) ? null : JSON.stringify(t);
    return parts(t).map((x) => (x.hole != null ? 'C(' + lookup(x.hole) + ')' : JSON.stringify(x.lit))).join(',');
  }
  if (n.type === 'comment' || n.type === 'directive') return null;
  if (n.type !== 'tag' && n.type !== 'script' && n.type !== 'style') return null;
  const tag = n.name, a = n.attribs || {};
  if (tag === 'helmet') return null;
  if (tag === 'sc-if') {
    const c = kids(n.children, ind);
    return '(' + lookup(parts(a.value)[0].hole) + ' ? [' + c.join(',') + '] : null)';
  }
  if (tag === 'sc-for') {
    const as = a.as || 'item', c = kids(n.children, ind);
    return 'A(' + lookup(parts(a.list)[0].hole) + ').map((it, i) => { const s2 = Object.create(s); s2[' + JSON.stringify(as) + '] = it; s2.$index = i; return ((s) => [' + c.join(',') + '])(s2); })';
  }
  const props = [];
  for (const [k, v] of Object.entries(a)) {
    if (k.startsWith('hint-')) continue;
    props.push(JSON.stringify(k) + ':' + attrExpr(k, v));
  }
  let ch = kids(n.children, ind);
  if (tag === 'style' || tag === 'script') ch = n.children.map((c) => JSON.stringify(c.data || ''));
  return 'h(' + JSON.stringify(tag) + ',' + (props.length ? '{' + props.join(',') + '}' : 'null') + (ch.length ? ',' + ch.join(',') : '') + ')';
}
export function compile(markup) {
  const doc = parseDocument(markup, { lowerCaseAttributeNames: false, lowerCaseTags: true, recognizeSelfClosing: true, decodeEntities: true });
  const roots = kids(doc.children, 0);
  return 'function TPL(s) { return [' + roots.join(',') + ']; }';
}
