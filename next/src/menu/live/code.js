// Made by next/tools/menu.mjs from the live app. Do not change this file: change the live app, then run the tool again.
// Main: the host's own class. The names after it come from the host too: the trial's storage, database and page, never the live app's
export function make(Main, { VDB, WD, D, xdGet, xdFail, need, verseText, VERS, dlScan, DL, CUR, BUILD, mbKeys, mbCount, bkKeys, bkTwins, keepStorage, quo, parseRef, BASE, localStorage, sessionStorage, document, window, caches, fetch }) {
const L = { kjv: {}, web: {}, asd: {}, adb: {}, mh: {}, heads: {}, eph: { status: '', ov: {}, n: [] }, deut: { status: '', ov: {}, n: [] } };
const HD_OWN = { ASD: 'asd', ADB: 'asd', CEB: 'ceb', HIL: 'hil' };
function hdFile(ver){ return HD_OWN[ver] ? 'data/heads-' + HD_OWN[ver] + '.json' : 'data/heads.json'; }
function hdAll(ver){ const f = hdFile(ver); return xdGet(f) || (f === 'data/heads.json' ? L.heads : null) || null; }
function hdGone(ver){ return !!HD_OWN[ver] && !hdAll(ver) && xdFail(hdFile(ver)); }
function hdCh(ver, b, c){ if (ver === 'ILO') return []; const H = hdAll(hdGone(ver) ? 'BSB' : ver); return H && H[b] ? H[b][String(c)] || [] : []; }
function hdMain(ver, b, c){ const own = hdCh(ver, b, c).filter(h => !h[2]); return own.length || hdFile(ver) === 'data/heads.json' && ver !== 'ILO' ? own : HD_OWN[ver] && !hdAll(ver) && !xdFail(hdFile(ver)) ? [] : hdCh('BSB', b, c).filter(h => !h[2]); }
const CM_R = (a, b) => { const o = []; for (let i = a; i <= b; i++) o.push(i); return o; };
const COMMS = [
  // Plain notes: SIL's Open Translator's Notes for readers (tools/comm/otn.py). <h4>phrase</h4><p class="pnw">plain wording</p>notes; an entry with a title is a passage summary. mx: the last chapter there are notes on
  { id: 'otn', dir: 'otn2', g: 'Plain English', name: 'Plain notes', short: 'Plain notes', by: 'SIL International', full: 'Plain notes, from the Open Translator\u2019s Notes', sub: 'What each phrase means, 36 books', bk: [5, 7, 16, 19, 21, 26, 27, 31, 32, 38, 39, 40, 41, 42].concat(CM_R(44, 65)), mx: { 39: 20, 57: 6 }, only: 'most of the New Testament and ten Old Testament books' },
  { id: 'mhc', dir: 'mhc2', g: 'Whole Bible', name: 'Matthew Henry Complete', short: 'Matthew Henry', by: 'Matthew Henry', full: 'Matthew Henry\u2019s Complete Commentary', sub: 'Devotional and full, 1706\u20131714', src: 'Matthew Henry\u2019s Commentary on the Whole Bible', bk: CM_R(0, 65) },
  { id: 'mh', g: 'Whole Bible', name: 'Matthew Henry Concise', short: 'MH Concise', by: 'Matthew Henry', full: 'Matthew Henry\u2019s Concise Commentary', sub: 'The short version, every chapter', bk: CM_R(0, 65) },
  { id: 'jfb', dir: 'jfb2', g: 'Whole Bible', name: 'Jamieson, Fausset and Brown', short: 'JFB', by: 'Jamieson, Fausset and Brown', full: 'Commentary Critical and Explanatory', sub: 'Short, verse by verse, 1871', bk: CM_R(0, 65) },
  { id: 'cla', dir: 'cla2', g: 'Whole Bible', name: 'Adam Clarke', short: 'Clarke', by: 'Adam Clarke', full: 'Adam Clarke\u2019s Commentary', sub: 'Methodist, with language notes', bk: CM_R(0, 65) },
  { id: 'cal', dir: 'cal2', g: 'Whole Bible', name: 'John Calvin', short: 'Calvin', by: 'John Calvin', full: 'Calvin\u2019s Commentaries', sub: 'Reformer, 48 books', bk: CM_R(0, 5).concat(18, CM_R(22, 61), 64) },
  { id: 'kd', dir: 'kd2', g: 'Old Testament', name: 'Keil and Delitzsch', short: 'Keil and Delitzsch', by: 'C. F. Keil and F. Delitzsch', full: 'Biblical Commentary on the Old Testament', sub: 'Scholarly, close to the Hebrew', bk: CM_R(0, 38), only: 'the Old Testament' },
  { id: 'tdv', dir: 'tdv', g: 'Old Testament', name: 'Treasury of David', short: 'Spurgeon', by: 'C. H. Spurgeon', full: 'Spurgeon\u2019s Treasury of David', sub: 'Every psalm', bk: [18], only: 'the Psalms' },
  { id: 'bar', dir: 'bar', g: 'New Testament', name: 'Albert Barnes', short: 'Barnes', by: 'Albert Barnes', full: 'Barnes\u2019 Notes on the New Testament', sub: 'Clear notes on every verse', bk: CM_R(39, 65), only: 'the New Testament' },
  { id: 'cat', dir: 'cat', g: 'Gospels', name: 'Catena Aurea', short: 'Church fathers', by: 'Church fathers, gathered by Thomas Aquinas', full: 'Catena Aurea, the Golden Chain', sub: 'Church fathers, gathered by Aquinas', bk: CM_R(39, 42), only: 'the Gospels' },
  { id: 'sco', g: 'Short notes', name: 'Scofield', short: 'Scofield', by: 'C. I. Scofield', full: 'Scofield Reference Notes (1917)', sub: 'Key verses, 1917', bk: CM_R(0, 65) }
];
function cmOf(id){ return COMMS.find(x => x.id === id); }
const SH_L = {sh1:'0 1px 2px rgba(0,0,0,.05),0 4px 14px rgba(0,0,0,.07)', sh2:'0 2px 4px rgba(0,0,0,.06),0 10px 28px rgba(0,0,0,.12)', sh3:'0 -4px 16px rgba(0,0,0,.08),0 -14px 40px rgba(0,0,0,.12)', shp:'0 4px 12px rgba(210,60,94,.28)'};
const SH_D = {sh1:'0 0 0 1px rgba(255,255,255,.06),0 4px 14px rgba(0,0,0,.45)', sh2:'0 0 0 1px rgba(255,255,255,.07),0 10px 30px rgba(0,0,0,.6)', sh3:'0 -1px 0 rgba(255,255,255,.08),0 -14px 40px rgba(0,0,0,.6)', shp:'0 4px 14px rgba(0,0,0,.5)'};
const THEMES = {
  paper: Object.assign({redhl:'#8A1D38',flash:'rgba(34,34,34,.07)',link:'#1D4E89',ref:'#1D4E89',ent:'#1F6B5A',word:'#55257A',danger:'#B3261E',bg:'#FFFBF7',surface:'#FFFFFF',ink:'#222222',ink2:'#3D3A37',muted:'#6A625B',line:'#EFE8E1',control:'#8A8179','danger-tint':'#FDECE9','on-danger':'#FFFFFF',chip:'#F7F1EB',primary:'#C93458','on-primary':'#FFFFFF',accent:'#C93458',tint:'#FCEEF1',ok:'#1E7A46','ok-tint':'#EAF6EF',red:'#C93458',bar:'#222222','on-bar':'#FFFFFF',sea:'#D7E7F2',land:'#F6EFE4',paper:'#FFFFFF',warn:'#B54708',hero:'#B42D4E','on-hero':'#FFFFFF','hero-btn':'#FFFFFF','hero-btn-ink':'#C93458',raised:'#FFFFFF'}, SH_L),
  white: Object.assign({redhl:'#8A1D38',flash:'rgba(34,34,34,.07)',link:'#1D4E89',ref:'#1D4E89',ent:'#1F6B5A',word:'#55257A',danger:'#B3261E',bg:'#FFFFFF',surface:'#FFFFFF',ink:'#222222',ink2:'#3D3D3D',muted:'#6A6A6A',line:'#EBEBEB',control:'#818181','danger-tint':'#FDECE9','on-danger':'#FFFFFF',chip:'#F7F7F7',primary:'#C2304F','on-primary':'#FFFFFF',accent:'#D23C5E',tint:'#FFF0F3',ok:'#1E7A46','ok-tint':'#EAF6EF',red:'#C2304F',bar:'#222222','on-bar':'#FFFFFF',sea:'#D7E7F2',land:'#F6F3EE',paper:'#FFFFFF',warn:'#B54708',hero:'#C2304F','on-hero':'#FFFFFF','hero-btn':'#FFFFFF','hero-btn-ink':'#C2304F',raised:'#FFFFFF'}, SH_L),
  eink: Object.assign({redhl:'#262823',uhl:'#B9BBB3',flash:'rgba(38,40,35,.10)',link:'#262823',ref:'#262823',ent:'#262823',word:'#262823',danger:'#262823',bg:'#DCDDD8',surface:'#EFF1EA',ink:'#1C1D1A',ink2:'#2B2D28',muted:'#51534D',line:'#B4B6B0',control:'#6E706A','danger-tint':'#CDCECA','on-danger':'#F0F1EB',chip:'#CACCC6',primary:'#262823','on-primary':'#F0F1EB',accent:'#262823',tint:'#CDCECA',ok:'#2B2D28','ok-tint':'#DADCD5',red:'#1C1D1A',bar:'#262823','on-bar':'#F0F1EB',sea:'#C3C5BF',land:'#E0E1DB',paper:'#E6E8E1',warn:'#2B2D28',hero:'#E6E8E1','on-hero':'#1C1D1A','hero-btn':'#262823','hero-btn-ink':'#F0F1EB',raised:'#E6E8E1'}, SH_L, {sh1:'0 0 0 1px rgba(38,40,35,.14),0 3px 8px rgba(38,40,35,.10)',shp:'0 3px 10px rgba(38,40,35,.22)'}),
  dark: Object.assign({redhl:'#FFB0BE',uhl:'#6E5D2E',flash:'rgba(255,255,255,.14)',link:'#8DB7F5',ref:'#8DB7F5',ent:'#6FCBB5',word:'#D6B8FF',danger:'#FF8A80',bg:'#121212',surface:'#1E1E1E',ink:'#F2F2F2',ink2:'#DADADA',muted:'#B0B0B0',line:'#3A3A3A',control:'#767676','danger-tint':'#342120','on-danger':'#121212',chip:'#262626',primary:'#FF7A90','on-primary':'#121212',accent:'#FF7A90',tint:'#3A1D24',ok:'#7DD3A0','ok-tint':'#15291D',red:'#FF7A90',bar:'#2C2C2C','on-bar':'#F2F2F2',sea:'#16232E',land:'#26231F',paper:'#1A1A1A',warn:'#F5A35C',hero:'#4A1F2B','on-hero':'#F2F2F2','hero-btn':'#FF7A90','hero-btn-ink':'#121212',raised:'#3A3A3A'}, SH_D)
};
const FONTS = {Literata:'Literata,Georgia,serif', Lora:'Lora,Georgia,serif', 'Source Serif':"'Source Serif 4',Georgia,serif", Garamond:"'EB Garamond',Georgia,serif", Merriweather:'Merriweather,Georgia,serif', Gentium:"'Gentium Book Plus',Georgia,serif", Atkinson:"'Atkinson Hyperlegible',Inter,sans-serif", Dyslexic:"OpenDyslexic,'Atkinson Hyperlegible',sans-serif", Classic:"'STIX Two Text','Times New Roman',serif", Narrow:"'Verbo Narrow',Georgia,serif"};
const LIB = [
  {id:'bsb',init:'BSB',title:'Berean Standard Bible',type:'Bibles',sub:'Bible · English',desc:'The main reading text in Verbo. Free to use and fully offline.'},
  {id:'kjv',init:'KJV',title:'King James Version',type:'Bibles',sub:'Bible · English',desc:'A classic English translation. Open it to read the same chapter in the King James wording.'},
  {id:'web',init:'WEB',title:'World English Bible',type:'Bibles',sub:'Bible \u00B7 modern English',desc:'A modern English Bible that anyone may copy and share. In the Old Testament it uses God\u2019s name, Yahweh, where other Bibles say \u201Cthe LORD\u201D.',kw:'yahweh'},
  {id:'adb',init:'ADB',title:'Ang Dating Biblia',type:'Bibles',sub:'Bible \u00B7 Tagalog',desc:'The classic Tagalog Bible of 1905.',kw:'tagalog filipino'},
  {id:'asd',init:'ASD',title:'Ang Salita ng Diyos',type:'Bibles',sub:'Bible \u00B7 Tagalog',desc:'A Bible in today\u2019s Tagalog, from Biblica.',kw:'tagalog filipino'},
  {id:'ceb',init:'CEB',title:'Ang Pulong sa Dios',type:'Bibles',sub:'Bible \u00B7 Cebuano',desc:'A Bible in today\u2019s Cebuano (Bisaya), from Biblica.',kw:'cebuano bisaya binisaya visayan'},
  {id:'ilo',init:'ILO',title:'Ti Biblia',type:'Bibles',sub:'Bible \u00B7 Ilocano',desc:'An Ilocano Bible that stays close to the wording of the original. From Door43 World Missions Community.',kw:'ilocano ilokano iluko'},
  {id:'hil',init:'HIL',title:'Ang Pulong sang Dios',type:'Bibles',sub:'Bible \u00B7 Hiligaynon',desc:'A Bible in today\u2019s Hiligaynon (Ilonggo), from Biblica.',kw:'hiligaynon ilonggo visayan'},
  {id:'eph',init:'Eph',title:'Ephesians exegesis',type:'Research',sub:'Research edition',desc:'Verse-by-verse research notes on Ephesians.'},
  {id:'deut',init:'Dt',title:'Deuteronomy research draft',type:'Research',sub:'Research edition',desc:'A draft research edition on Deuteronomy.'},
  {id:'otn',init:'PN',title:'Plain notes',type:'Commentaries',sub:'Commentary \u00B7 36 books',desc:'What each phrase means, in simple modern English, with the customs behind it. Adapted from the Open Translator\u2019s Notes by SIL International (2024), CC BY-SA 4.0. Most of the New Testament and ten Old Testament books.',kw:'sil translator plain simple phrase meaning'},
  {id:'mhc',init:'MH',title:'Matthew Henry’s Complete Commentary',cv:'Matthew Henry Complete',type:'Commentaries',sub:'Commentary · whole Bible',desc:'The full six volumes: devotional, warm and practical, on every chapter.'},
  {id:'mh',init:'MH',title:'Matthew Henry’s Concise Commentary',cv:'Matthew Henry Concise',type:'Commentaries',sub:'Commentary · whole Bible',desc:'The short version, on every chapter.'},
  {id:'jfb',init:'JFB',title:'Jamieson, Fausset and Brown',type:'Commentaries',sub:'Commentary · whole Bible',desc:'Commentary Critical and Explanatory on the Whole Bible (1871). Brief notes, verse by verse.'},
  {id:'cla',init:'AC',cv:'Adam Clarke',title:'Adam Clarke’s Commentary',type:'Commentaries',sub:'Commentary · whole Bible',desc:'Notes by the Methodist scholar Adam Clarke, with much on words, customs and history.'},
  {id:'cal',init:'JC',title:'Calvin’s Commentaries',type:'Commentaries',sub:'Commentary · 48 books',desc:'John Calvin on 48 books of the Bible, with his Latin text in tables and the editors’ footnotes.'},
  {id:'kd',init:'KD',title:'Keil and Delitzsch',type:'Commentaries',sub:'Commentary · Old Testament',desc:'Biblical Commentary on the Old Testament. Scholarly, close to the Hebrew.',kw:'delitzsch hebrew'},
  {id:'bar',init:'AB',title:'Barnes’ Notes',type:'Commentaries',sub:'Commentary · New Testament',desc:'Albert Barnes on every verse of the New Testament. Clear and practical.'},
  {id:'cat',init:'CA',title:'Catena Aurea',type:'Commentaries',sub:'Church fathers · Gospels',desc:'The Golden Chain: Augustine, Chrysostom, Bede and other church fathers on the four Gospels, gathered by Thomas Aquinas.',kw:'church fathers augustine chrysostom aquinas'},
  {id:'sco',init:'Sc',title:'Scofield Reference Notes',type:'Commentaries',sub:'Notes · 1917 edition',desc:'Short notes on key verses and words, book by book.'},
  {id:'tdv',init:'TD',title:'Spurgeon’s Treasury of David',type:'Commentaries',sub:'Commentary · Psalms',desc:'Spurgeon on every psalm, with notes from many older writers.'},
  {id:'strongs',init:'Gk',title:'Strong’s Greek and Hebrew Dictionary',type:'Dictionaries',sub:'Dictionary · Greek and Hebrew',desc:'Every Greek and Hebrew word: its meaning, where it comes from, how the KJV translates it and every use.',kw:'dictionary lexicon strongs strong’s greek hebrew aramaic words meanings'},
  {id:'easton',init:'E',title:'Easton’s Bible Dictionary',type:'Dictionaries',sub:'Dictionary · Bible words',desc:'People, places and events of the Bible, A to Z, from Easton’s Bible Dictionary (1897), with tappable verses.',kw:'dictionary lexicon easton eastons bible words people places events'},
  {id:'tynd',init:'T',title:'Tyndale Open Bible Dictionary',type:'Dictionaries',sub:'Dictionary \u00B7 6,000 articles',desc:'A modern Bible dictionary with 6,000 articles on people, places, books and words, by Tyndale House Publishers (2023). It opens first in the Bible dictionary and on people and places.',kw:'tyndale modern dictionary bible words'},
  {id:'isbe',init:'I',title:'International Standard Bible Encyclopedia',type:'Dictionaries',sub:'In depth \u00B7 9,300 articles',desc:'A large encyclopedia from 1915, edited by James Orr. Its long articles, by many authors, go deep on places, history, customs and teaching. Save it, and it opens as \u201CIn depth\u201D beside the other dictionaries. It is over 100 years old, so its dates and archaeology are often out of date.',kw:'isbe orr encyclopedia in depth'},
  {id:'smith',init:'S',title:'Smith\u2019s Bible Dictionary',type:'Dictionaries',sub:'Dictionary \u00B7 Bible words',desc:'More than 4,600 articles on people, places and life in Bible times, by William Smith (1884). Many are longer than Easton\u2019s. It\u2019s an older work, so some of its views are dated.',kw:'william encyclopedia'},
  {id:'dbt',init:'BT',title:'Dictionary of Bible Themes',type:'Dictionaries',sub:'Dictionary \u00B7 Topics',desc:'What the Bible says on each topic, from God and Jesus to daily life and the last things, with the verses for each part. Edited by Martin H. Manser.',kw:'manser topics themes topical subjects'},
];
function bkSecs(a, by){ return a.map(x => { const sc = Object.assign({}, x); if (Array.isArray(sc.parts)) sc.parts = sc.parts.map(p => typeof p === 'string' ? (by || wkHtml)(p) : ''); if (typeof sc.title !== 'string') sc.title = ''; if (typeof sc.txt !== 'string') sc.txt = ''; return sc; }); }
function bkForms(a){ return [JSON.stringify(a), JSON.stringify(bkSecs(a)), JSON.stringify(bkSecs(a, nedClean))]; }
const BIG_BK = 536870000;
const BK_ZIP = 25 * 1048576;
const BK_BIT = 4 * 1048576;
const tooBig = () => Object.assign(new Error('Too big'), { big: true });
const badFile = (why, n, of) => Object.assign(new Error('Damaged file: ' + why), { bad: { why: why, n: n || 0, of: of || 0 } });
let _crcT = null;
function crc32(u8, was){ if (!_crcT) { _crcT = new Uint32Array(256); for (let i = 0; i < 256; i++) { let c = i; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; _crcT[i] = c >>> 0; } } const T = _crcT; let c = was === undefined ? 0xFFFFFFFF : (was ^ 0xFFFFFFFF); for (let i = 0; i < u8.length; i++) c = T[(c ^ u8[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
const SLICE_BAD = /Apple/.test(navigator.vendor || '');
async function blobOwn(b){ const out = []; for (let p = 0; p < b.size; p += BK_BIT) out.push(new Blob([await b.slice(p, p + BK_BIT).arrayBuffer()])); return new Blob(out, { type: b.type }); }
async function bkWhole(b){ if (!(b instanceof Blob) || /zip/.test(b.type) || /\.zip$/i.test(b.name || '')) return false; try { const a = new Uint8Array(await b.slice(0, 41).arrayBuffer()); return a[0] === 80 && a[1] === 75 && a[2] === 3 && a[3] === 4 && new TextDecoder().decode(a.subarray(30)) === 'backup.json'; } catch (e) { return false; } }
async function crcBlob(b){ let c; for (let p = 0; p < b.size; p += BK_BIT) c = crc32(new Uint8Array(await b.slice(p, p + BK_BIT).arrayBuffer()), c); return c === undefined ? 0 : c; }
function zipJoin(L){ const enc = new TextEncoder(), out = [], end = []; let at = 0, cs = 0; if (L.length > 65000) throw tooBig(); const d = new Date(), tm = d.getHours() << 11 | d.getMinutes() << 5 | d.getSeconds() >> 1, dt = Math.max(0, d.getFullYear() - 1980) << 9 | (d.getMonth() + 1) << 5 | d.getDate();
  for (const x of L) { const n = enc.encode(x.n), sz = x.b.size, h = new DataView(new ArrayBuffer(30)), c = new DataView(new ArrayBuffer(46));
    h.setUint32(0, 0x04034b50, true); c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true);
    [[h, 4], [c, 6]].forEach(([v, o]) => { v.setUint16(o, 20, true); v.setUint16(o + 2, 0x800, true); v.setUint16(o + 6, tm, true); v.setUint16(o + 8, dt, true); v.setUint32(o + 10, x.crc, true); v.setUint32(o + 14, sz, true); v.setUint32(o + 18, sz, true); v.setUint16(o + 22, n.length, true); });
    c.setUint32(42, at, true); out.push(h.buffer, n, x.b); end.push(c.buffer, n); at += 30 + n.length + sz; cs += 46 + n.length; if (at + cs > 4290000000) throw tooBig(); }
  const e = new DataView(new ArrayBuffer(22)); e.setUint32(0, 0x06054b50, true); e.setUint16(8, L.length, true); e.setUint16(10, L.length, true); e.setUint32(12, cs, true); e.setUint32(16, at, true);
  return new Blob(out.concat(end, [e.buffer]), { type: 'application/zip' }); }
async function zipLazy(f){ const cut = () => badFile('cut'), rd = async (a, b) => new DataView(await f.slice(a, b).arrayBuffer()), from = Math.max(0, f.size - 66000), tail = await rd(from, f.size); let e = -1; for (let i = tail.byteLength - 22; i >= 0; i--) if (tail.getUint32(i, true) === 0x06054b50) { e = i; break; } if (e < 0) throw cut();
  const n = tail.getUint16(e + 10, true), cs = tail.getUint32(e + 12, true), co = tail.getUint32(e + 16, true); if (co + cs > f.size) throw cut(); const cd = await rd(co, co + cs), all = Object.create(null); let p = 0; if (co + cs + 22 > f.size) throw cut();
  for (let i = 0; i < n; i++) { if (p + 46 > cs || cd.getUint32(p, true) !== 0x02014b50) throw cut(); const nl = cd.getUint16(p + 28, true); if (p + 46 + nl > cs || cd.getUint16(p + 8, true) & 1) throw cut(); /* one name, one part: with two, nobody could say which is the right one */ const nm = new TextDecoder().decode(new Uint8Array(cd.buffer, p + 46, nl)); if (nm in all) throw cut(); all[nm] = { nm: nm, m: cd.getUint16(p + 10, true), crc: cd.getUint32(p + 16, true), cs: cd.getUint32(p + 20, true), us: cd.getUint32(p + 24, true), at: cd.getUint32(p + 42, true) }; p += 46 + nl + cd.getUint16(p + 30, true) + cd.getUint16(p + 32, true); }
  const top = Object.keys(all).filter(x => !/__MACOSX/.test(x) && /(^|\/)(backup|lock)\.json$/.test(x)).sort((a, b) => a.length - b.length)[0]; if (!top) return null; const dir = top.replace(/[^/]*$/, '');
  return { has: x => !!all[dir + x], sum: x => { const t = all[dir + x]; return t ? t.crc : null; }, len: x => { const t = all[dir + x]; return t ? t.us : 0; }, async get(x, type){ const t = all[dir + x]; if (!t) throw cut(); const lh = await rd(t.at, t.at + 30); if (lh.byteLength < 30 || lh.getUint32(0, true) !== 0x04034b50) throw cut(); const ln = lh.getUint16(26, true), st = t.at + 30 + ln + lh.getUint16(28, true); if (lh.getUint16(6, true) & 1 || lh.getUint16(8, true) !== t.m || st + t.cs > f.size || new TextDecoder().decode(await f.slice(t.at + 30, t.at + 30 + ln).arrayBuffer()) !== t.nm || (/\.json$|(^|\/)index$/.test(t.nm) && t.us > BIG_TXT)) throw cut(); let b = f.slice(st, st + t.cs, type || '');
    if (t.m === 8) { const r = b.stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader(), bits = []; let len = 0; for (;;) { const q = await r.read(); if (q.done) break; len += q.value.length; if (len > t.us) { r.cancel().catch(() => {}); throw cut(); } bits.push(new Blob([q.value])); } b = new Blob(bits, { type: type || '' }); } else if (t.m !== 0) throw cut();
    if (b.size !== t.us || await crcBlob(b) !== t.crc) throw cut(); return b; } }; }
const BIG_TXT = 5e8;
const PRELOAD = [
  { id: 'pre-pilgrims-progress', file: 'pilgrims-progress.epub', title: 'The Pilgrim’s Progress', author: 'John Bunyan', desc: 'Added with the app. Standard Ebooks edition. The text is believed to be in the public domain in the United States, and the edition’s own work is dedicated under CC0.' },
  { id: 'pre-confessions', file: 'confessions.epub', title: 'The Confessions of St. Augustine', author: 'Augustine of Hippo', desc: 'Added with the app. Translated by E. B. Pusey. Project Gutenberg edition, ebook 3296. Public domain in the USA.' },
  { id: 'pre-morning-and-evening', dl: true, mb: .8, file: 'morning-and-evening.epub', title: 'Morning and Evening', author: 'C. H. Spurgeon', desc: 'A short reading for the morning and the evening of every day of the year. Written in the 1860s, so some of its views are dated. Public domain, from the Christian Classics Ethereal Library.' },
  { id: 'pre-antiquities', dl: true, mb: 1.3, file: 'antiquities-of-the-jews.epub', title: 'Antiquities of the Jews', author: 'Flavius Josephus', desc: 'The history of the Jewish people, written by a Jewish historian in the first century. Translated by William Whiston. Project Gutenberg edition, ebook 2848. Public domain in the USA.' },
  { id: 'pre-wars', dl: true, po: true, mb: .6, file: 'wars-of-the-jews.epub', title: 'Wars of the Jews', author: 'Flavius Josephus', desc: 'How Rome took Jerusalem and burned the temple in AD 70, by a Jewish historian who was there. All 7 books, with 195 notes by the translator, William Whiston (1737). His notes show the views of his time, and some are harsh about the Jewish people. From the Perseus Digital Library, CC BY-SA 4.0.' }
];
const stIosTab = () => { try { return (/iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) && navigator.standalone !== true && !(window.matchMedia && matchMedia('(display-mode: standalone)').matches); } catch (e) { return false; } };
const WK_TAG = /^(?:a|abbr|b|bdi|bdo|big|blockquote|br|button|caption|center|cite|code|col|colgroup|dd|del|dfn|div|dl|dt|em|figcaption|figure|font|h[1-6]|hr|i|img|ins|kbd|li|mark|nav|ol|p|pre|q|rb|rp|rt|rtc|ruby|s|samp|section|small|span|strike|strong|sub|sup|table|tbody|td|tfoot|th|thead|time|tr|tt|u|ul|var|wbr|math|semantics|mrow|mi|mn|mo|ms|mtext|mspace|mfrac|msqrt|mroot|mstyle|merror|mpadded|mphantom|menclose|mfenced|msub|msup|msubsup|munder|mover|munderover|mmultiscripts|mprescripts|none|mtable|mtr|mtd|mlabeledtr)$/;
const WK_AT = /^(?:id|class|lang|dir|title|alt|width|height|start|value|reversed|type|colspan|rowspan|scope|datetime|cite|role|target|rel|href|src|display|mathvariant|stretchy|open|close|separators|linethickness|columnalign|columnspan|accent|displaystyle|notation|(?:aria|data)-[\w-]+)$/;
const wkAt = (n, v) => WK_AT.test(n) && (n !== 'href' || /^(?:https?:\/\/|mailto:|#|$)/i.test(v)) && (n !== 'src' || /^data:image\/[a-z+.-]+[;,]/i.test(v)) && (n !== 'type' || /^(?:button|[1aAiI])$/.test(v));
function wkPlain(s){
  const A = /<(\/?)([a-z][a-z0-9]*)/y, B = /\s+([a-z][\w-]*)(=")?/y, C = /\s*\/?>/y; let i = 0;
  for (;;) { i = s.indexOf('<', i); if (i < 0) return true; A.lastIndex = i; const m = A.exec(s); if (!m || !WK_TAG.test(m[2])) return false; i = A.lastIndex;
    if (!m[1]) for (;;) { B.lastIndex = i; const a = B.exec(s); if (!a) break; i = B.lastIndex; let v = ''; if (a[2]) { const e = s.indexOf('"', i); if (e < 0) return false; v = s.slice(i, e); i = e + 1; } if (!wkAt(a[1], v)) return false; }
    C.lastIndex = i; if (!C.test(s)) return false; i = C.lastIndex; }
}
function wkHtml(h){
  if (typeof h !== 'string') return ''; if (wkPlain(h)) return h;
  try { const d = new DOMParser().parseFromString('<body>' + h + '</body>', 'text/html'), NS = /xhtml$|MathML$/;
    d.body.querySelectorAll('script,style,iframe,object,embed,link,meta,base,form,input,textarea,select,option,frame,frameset,noscript,noembed,noframes,template,title,xmp,plaintext,listing,audio,video,source,track,canvas,svg,annotation,annotation-xml,mglyph,malignmark').forEach(x => x.remove());
    Array.from(d.body.querySelectorAll('*')).forEach(x => { if (!NS.test(x.namespaceURI)) { x.remove(); return; } if (!WK_TAG.test(x.localName)) { x.replaceWith(...Array.from(x.childNodes)); return; }
      Array.from(x.attributes).forEach(a => { if (!wkAt(a.name, a.value)) x.removeAttribute(a.name); }); if (x.localName === 'img' && !x.getAttribute('src')) x.remove(); });
    const out = d.body.innerHTML; return wkPlain(out) ? out : uEsc(d.body.textContent); } catch (e) { return ''; }
}
function uEsc(t){ return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
const PLANS = [
  {id:'john21',t:'Gospel of John in 21 days',d:'One chapter a day.',first:['John',1]},
  {id:'ps30',t:'Psalms in 30 days',d:'Five psalms a day.',first:['Psalms',23]},
  {id:'nt',t:'New Testament in a year',d:'About one chapter a day.',first:['Matthew',5]}
];
function licLinks(l){ return (String(l).match(/CC BY(?:-SA)? [\d.]+|CC0|ODbL|Apache 2\.0/g) || []).map(t => ({ t: t + ' licence', u: t === 'ODbL' ? 'https://opendatacommons.org/licenses/odbl/1-0/' : /^Apache/.test(t) ? 'https://www.apache.org/licenses/LICENSE-2.0' : ccUrl(t), a: 'Read the ' + t + ' licence, opens the web' })); }
function ccUrl(l){ if (l === 'Free Art License') return 'https://artlibre.org/licence/lal/en/'; if (/^Open Gov/.test(l)) return 'https://www.nationalarchives.gov.uk/doc/open-government-licence/version/1/'; const m = /^CC (BY(?:-SA)?) ([\d.]+)( fr)?/.exec(l); return m ? 'https://creativecommons.org/licenses/' + m[1].toLowerCase() + '/' + m[2] + '/' + (m[3] ? 'fr/' : '') : l === 'CC0' ? 'https://creativecommons.org/publicdomain/zero/1.0/' : 'https://creativecommons.org/publicdomain/mark/1.0/'; }
const OFFS = [
  {g:'Bibles', id:'bsb', name:'Berean Standard Bible', dir:'bsb', n:66, mb:3.9, keep:true},
  {g:'Bibles', id:'kjv', name:'King James Version', dir:'kjv', n:66, mb:4.2},
  {g:'Bibles', id:'web', name:'World English Bible', dir:'web', n:66, mb:4.1},
  {g:'Bibles', id:'adb', name:'Ang Dating Biblia', dir:'adb', n:66, mb:4.9, plus:['data/heads-asd.json']},
  {g:'Bibles', id:'asd', name:'Ang Salita ng Diyos', dir:'asd', n:66, mb:4.5, plus:['data/heads-asd.json']},
  {g:'Bibles', id:'ceb', name:'Ang Pulong sa Dios (Cebuano)', dir:'ceb', n:66, mb:4.7, plus:['data/heads-ceb.json']},
  {g:'Bibles', id:'ilo', name:'Ti Biblia (Ilocano)', dir:'ilo', n:66, mb:4.9},
  {g:'Bibles', id:'hil', name:'Ang Pulong sang Dios (Hiligaynon)', dir:'hil', n:66, mb:4.8, plus:['data/heads-hil.json']},
  {g:'Commentaries', id:'otn', name:'Plain notes', dir:'cm/otn2', ext:'.gz', bk:true, mb:4.1},
  {g:'Commentaries', id:'mhc', name:'Matthew Henry Complete', dir:'cm/mhc2', ext:'.gz', bk:true, mb:14.5},
  {g:'Commentaries', id:'mh', name:'Matthew Henry Concise', dir:'mh', n:66, mb:3.9},
  {g:'Commentaries', id:'jfb', name:'Jamieson, Fausset and Brown', dir:'cm/jfb2', ext:'.gz', bk:true, mb:4.9},
  {g:'Commentaries', id:'cla', name:'Adam Clarke', dir:'cm/cla2', ext:'.gz', bk:true, mb:7.8},
  {g:'Commentaries', id:'cal', name:'John Calvin', dir:'cm/cal2', ext:'.gz', bk:true, mb:18.1},
  {g:'Commentaries', id:'kd', name:'Keil and Delitzsch', dir:'cm/kd2', ext:'.gz', bk:true, mb:10.8},
  {g:'Commentaries', id:'bar', name:'Barnes\u2019 Notes', dir:'cm/bar', ext:'.gz', bk:true, mb:5.5},
  {g:'Commentaries', id:'cat', name:'Catena Aurea', dir:'cm/cat', ext:'.gz', bk:true, mb:2},
  {g:'Commentaries', id:'sco', name:'Scofield Reference Notes', dir:'scofield', n:66, mb:1},
  {g:'Commentaries', id:'tdv', name:'Spurgeon\u2019s Treasury of David', dir:'cm/tdv', ext:'.gz', bk:true, mb:4.6},
  {g:'Tools', id:'xref', name:'Cross-references', dir:'xref', n:66, mb:3.2},
  {g:'Tools', id:'ilx', name:'Word by word Greek and Hebrew', dir:'ilx', n:66, mb:26},
  {g:'Dictionaries', id:'lex', name:'Strong\u2019s Greek and Hebrew Dictionary', files:['data/lex/G.json','data/lex/H.json','data/lex/GF.json'], mb:6.2}
];
const MISS_N = { bsb: 'the Berean Standard Bible', mh: 'Matthew Henry', scofield: 'Scofield', xref: 'the cross-references', core: 'some study files', fonts: 'some fonts', app: 'some of Verbo\u2019s own files' };
function missCount(m){ return Object.keys(m || {}).reduce((a, k) => a + (+m[k] || 0), 0); }
function missList(m){ const a = Object.keys(m || {}).filter(k => +m[k] > 0).map(k => MISS_N[k] || k); return a.length < 2 ? (a[0] || '') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1]; }
const cap1 = t => t ? t.charAt(0).toUpperCase() + t.slice(1) : t;
async function bkSha(b){ try { if (!(crypto && crypto.subtle)) return null; const h = await crypto.subtle.digest('SHA-256', await b.arrayBuffer()); return [...new Uint8Array(h)].map(x => x.toString(16).padStart(2, '0')).join(''); } catch (e) { return null; } }
async function bkSame(a, b){ if (!a || !b || a.size !== b.size) return false; try { for (let p = 0; p < a.size; p += BK_BIT) { const [x, y] = await Promise.all([a, b].map(q => q.slice(p, p + BK_BIT).arrayBuffer().then(z => new Uint8Array(z)))); if (x.length !== y.length) return false; for (let i = 0; i < x.length; i++) if (x[i] !== y[i]) return false; } return true; } catch (e) { return false; } }
function bkLocal(store){ const was = []; return {
  put(k, v){ const old = store.getItem(k); store.setItem(k, v); was.push([k, old, String(v)]); },
  kept(){ return was.map(x => [x[0], x[2]]); },
  undo(){ let left = was.splice(0).reverse(); for (let i = 0; i < 3 && left.length; i++) left = left.filter(([k, old, now]) => { try { if (store.getItem(k) !== now) return false; if (old == null) store.removeItem(k); else store.setItem(k, old); return store.getItem(k) !== old; } catch (e) { return true; } }); was.push(...left.slice().reverse()); return left; } }; }
const lsSum = v => v == null ? 0 : crc32(new TextEncoder().encode(String(v)));
async function bkOwe(id, left, db){ const was = {}, now = {}; left.forEach(([k, old, v]) => { was[k] = old; now[k] = lsSum(v); });
  if (!db) { try { localStorage.setItem('vb-rjp', JSON.stringify({ id: id, was: was, now: now })); return true; } catch (e) {} }
  try { await VDB.put('meta', 'bkWas', { id: id, was: was, now: now }); localStorage.setItem('vb-rjp', JSON.stringify({ id: id, db: 1 })); return true; } catch (e) { return false; } }
function bkJoinMeta(cur, inc){ const tOf = x => (x && (x.updatedAt || x.createdAt)) || 0;
  if (Array.isArray(inc) && Array.isArray(cur)) { const out = cur.slice(), at = {}; out.forEach((x, i) => { if (x && x.id != null) at[x.id] = i; }); inc.forEach(x => { if (!x || x.id == null) { out.push(x); return; } if (at[x.id] == null) { at[x.id] = out.length; out.push(x); } else if (tOf(x) > tOf(out[at[x.id]])) out[at[x.id]] = x; }); return out; }
  if (cur === undefined || cur === null) return inc; if (inc && cur && typeof inc === 'object' && typeof cur === 'object' && !Array.isArray(inc) && !Array.isArray(cur)) return Object.assign({}, inc, cur); return undefined; }
const bkFull = e => !!(e && (e.name === 'QuotaExceededError' || /quota|space/i.test(String(e.message || ''))));
function bkJoin(a){ const t = a.slice(0, 5); const more = a.length - t.length; const s = t.length < 2 ? (t[0] || '') : t.slice(0, -1).join(', ') + ' and ' + t[t.length - 1]; return cap1(s) + (more > 0 ? ' and ' + more + ' more' : ''); }
const OFFX = [{id:'ark3d', g:'Tools', mb:7.7, name:'Noah\u2019s ark in 3D', files:['ark5.js', 'film1.mp3', 'box1.gz', 'ship1.gz', 'box1-more.gz', 'ship1-more.gz', 'life1.gz', 'folk1.gz', 'marks1.gz', 'box1-ground.webp', 'ship1-ground.webp', 'card1.webp', 'link1.webp'].concat(['planks', 'planks_n', 'beam', 'beam_n', 'straw', 'straw_n', 'misc', 'misc_n', 'ground', 'ground_n', 'sky'].map(t => 'tex/' + t + '.webp')).map(f => 'data/ark/' + f)}, {id:'dbt', g:'Dictionaries', mb:3.1, name:'Dictionary of Bible Themes', files:['data/dbt/ix1.gz'].concat(Array.from({ length: 17 }, (x, i) => 'data/dbt/p' + i + '-1.gz'), Array.from({ length: 66 }, (x, i) => 'data/dbt/v/' + i + '-1.gz'))}, {id:'tynd', g:'Dictionaries', mb:1.9, keep:true, name:'Tyndale Open Bible Dictionary', files:['data/tyn/ix1.gz', 'data/tyn/map1.json'].concat(Array.from({ length: 41 }, (x, i) => 'data/tyn/c' + i + '-1.gz'))}, {id:'isbe', plus:['data/isbe/au1.json'], g:'Dictionaries', mb:9.5, name:'International Standard Bible Encyclopedia', files:['data/isbe/ix1.gz', 'data/isbe/map1.json'].concat(Array.from({ length: 63 }, (x, i) => 'data/isbe/c' + i + '-1.gz'))}, {id:'smith', g:'Dictionaries', mb:1.1, keep:true, name:'Smith\u2019s Bible Dictionary', files:['data/smith.gz', 'data/smith-map1.json']}, {id:'easton', g:'Dictionaries', mb:.6, keep:true, name:'Easton\u2019s Bible Dictionary', files:['data/eas.json']}, {id:'eph', name:'Ephesians exegesis', files:['data/embed.json']}, {id:'deut', name:'Deuteronomy research draft', files:['data/embed.json']}];
const libAt = o => { const i = LIB.findIndex(l => l.id === (o.id === 'lex' ? 'strongs' : o.id)); return i < 0 ? 999 : i; };
function offOf(id){ const k = id === 'strongs' ? 'lex' : id; return OFFS.find(o => o.id === k) || OFFX.find(o => o.id === k); }
function offPlus(o){ return offUrls(o).concat((o.plus || []).map(u => new URL(u, BASE).href)); }
const OFF_U = new WeakMap();
function offUrls(o){ let u = OFF_U.get(o); if (!u) OFF_U.set(o, u = offUrls0(o)); return u; }
function offUrls0(o){ if (o.files) return o.files.map(u => new URL(u, BASE).href); if (o.bk) return cmOf(o.id).bk.map(i => new URL('data/' + o.dir + '/' + i + (o.ext || '.json'), BASE).href); const out = [], a = o.from || 0; for (let i = a; i < a + o.n; i++) out.push(new URL('data/' + o.dir + '/' + i + '.json', BASE).href); return out; }
const SRCS = [
  ['Berean Standard Bible', 'Bible text and section headings', 'Public domain', 'b'],
  ['BSB audio recording', 'Bible audio in focus mode, from openbible.com. Chapters saved for offline come from the same files on the Internet Archive.', 'Public domain', 'b'],
  ['3D ark', 'Models, wood and other textures were made for Verbo. Drawn with three.js and meshoptimizer ', 'MIT', 't', '', 'data/ark/licences.txt'],
  ['bsb-align', 'Word times used to follow the verse being read (BSB-publishing on GitHub)', 'MIT', 'b', '', 'licences.txt#bsb-align'],
  ['King James Version', 'Bible text. In the United Kingdom the rights in it belong to the Crown; everywhere else it is in the public domain.', 'Public domain outside the UK', 'b'],
  ['World English Bible', 'Bible text, unchanged. Its notes and psalm titles are left out, and Romans 14:24\u201326 is shown as Romans 16:25\u201327. World English Bible is a trademark of eBible.org', 'Public domain', 'b'],
  ['Ang Dating Biblia (1905)', 'Bible text in Tagalog', 'Public domain', 'b'],
  ['Biblica\u00AE Open Ang Salita ng Diyos', 'Bible text, section titles and book names in Tagalog. The titles and names are also used for Ang Dating Biblia. Adapted: its notes are left out. Biblica is a registered trademark of Biblica, Inc. The original work by Biblica, Inc. is available for free at www.biblica.com and open.bible.', 'CC BY-SA 4.0', 'b', '\u00A9 2009, 2011, 2014, 2025 by Biblica, Inc.'],
  ['Biblica\u00AE Open Ang Pulong sa Dios\u2122', 'Bible text and section titles in Cebuano. Adapted: its notes are left out. Biblica is a registered trademark of Biblica, Inc. The original work by Biblica, Inc. is available for free at www.biblica.com and open.bible.', 'CC BY-SA 4.0', 'b', '\u00A9 2009, 2010, 2014, 2024 by Biblica, Inc. From eBible.org'],
  ['Ti Biblia, Unlocked Literal Bible in Ilocano', 'Bible text in Ilocano. Its notes are left out.', 'CC BY-SA 4.0', 'b', '\u00A9 2019 Door43 World Missions Community. From eBible.org'],
  ['Biblica\u00AE Libre Ang Pulong Sang Dios\u2122', 'Bible text and section titles in Hiligaynon. Adapted: its notes are left out. Biblica is a registered trademark of Biblica, Inc. The original work by Biblica, Inc. is available for free at www.biblica.com and open.bible.', 'CC BY-SA 4.0', 'b', '\u00A9 1996, 2006, 2011, 2022 by Biblica, Inc. From eBible.org'],
  ['Emoji names', 'Names and search words for the emoji list: Unicode, through unicode-emoji-json by Mu-An Chiou, and Emojibase by Miles Johnson. The pictures are the ones on your own phone or computer.', 'MIT', 't', '', 'licences.txt#Emoji names'],
  ['International Standard Bible Encyclopedia, 1915', 'The \u201CIn depth\u201D dictionary, edited by James Orr. From the CrossWire Bible Society. Names in capitals are set in ordinary letters, book names are written out, and lists of contents are left out.', 'Public domain', 't'],
  ['Strong\u2019s Greek and Hebrew dictionaries', 'Meanings and roots (James Strong, 1890). Pronunciation guides are approximate and not from Strong\u2019s.', 'Public domain', 't'],
  ['STEPBible.org, Tyndale House Cambridge', 'Word by word Greek and Hebrew, word forms and English glosses', 'CC BY 4.0', 't'],
  ['Easton\u2019s Bible Dictionary (1897)', 'Descriptions of people, places and events. It\u2019s an older work, so some of its views are dated.', 'Public domain', 't'],
  ['SCOWL and Hunspell word lists, wordfreq, codespell', 'The words behind Check spelling. SCOWL by Kevin Atkinson. How often words are used: wordfreq by Robyn Speer, CC BY-SA 4.0. Common mistakes: codespell, CC BY-SA 3.0. Adapted: joined and shortened', 'CC BY-SA 4.0 and CC BY-SA 3.0', 't', '', 'licences.txt#Spelling lists'],
  ['unfoldingWord\u00AE Translation Questions', 'Bible trivia. Many of the questions are adapted from it, and others were written for Verbo. The original work by unfoldingWord is available from unfoldingword.org/utq. The questions here are shared under the same licence.', 'CC BY-SA 4.0', 't'],
  ['Hebrew word index, Open Scriptures', 'Word families: the roots of Hebrew words, after Brown, Driver and Briggs. From openscriptures.org', 'CC BY 4.0', 't'],
  ['Hitchcock\u2019s Bible Names (1874)', 'What some names mean, where the dictionaries don\u2019t say', 'Public domain', 't'],
  ['Dictionary of Bible Themes', 'What each topic means, and why a verse belongs to it. By Martin H. Manser and an evangelical team. Adapted: titles are reordered and notes about NIV footnotes are left out. From github.com/BibleAquifer', 'CC BY-SA 4.0', 't', '\u00A9 1999 by Martin Manser.'],
  ['Tyndale Open Bible Dictionary (2023)', 'Articles on people, places and words. Adapted: book names are written out, and pictures, maps and charts are left out. Free at tyndaleopenresources.com', 'CC BY-SA 4.0', 't', '\u00A9 2023 by Tyndale House Publishers.'],
  ['Tyndale Open Study Notes (2022)', 'The introduction to each book of the Bible. Adapted: book names are written out. Free at tyndaleopenresources.com', 'CC BY-SA 4.0', 't', '\u00A9 2022 by Tyndale House Publishers.'],
  ['Smith\u2019s Bible Dictionary (1884)', 'Dictionary articles, from the CrossWire Bible Society. An older work, so some of its views are dated', 'Public domain', 't'],
  ['Morning and Evening, C. H. Spurgeon', 'Daily readings. Scanned by Ernie Stefanik and the Bible Foundation, from the Christian Classics Ethereal Library, ccel.org', 'Public domain', 't'],
  ['The Pilgrim\u2019s Progress, John Bunyan', 'In the Library. Standard Ebooks edition, standardebooks.org. The edition\u2019s own work is given away under CC0', 'Public domain in the USA, CC0', 't'],
  ['The Confessions of St. Augustine', 'In the Library. Translated by E. B. Pusey. Project Gutenberg edition, ebook 3296', 'Public domain in the USA', 't'],
  ['Antiquities of the Jews, Josephus', 'Translated by William Whiston. Project Gutenberg edition, ebook 2848', 'Public domain in the USA', 't'],
  ['Wars of the Jews, Josephus', 'Translated by William Whiston, from the edition of 1856. Perseus Digital Library, Tufts University, perseus.tufts.edu and github.com/PerseusDL/canonical-greekLit. Headings are set in ordinary letters, and slips of the scan are tidied', 'CC BY-SA 4.0', 't'],
  ['Theographic Bible Metadata, Robert Rouse', 'People, places, events and dates. Years follow Floyd Nolen Jones\u2019s chronology, which builds on Ussher\u2019s. Many scholars date these events differently.', 'CC BY-SA 4.0', 't'],
  ['Sweet Publishing Bible illustrations, Jim Padgett', 'Pictures of people, from unfoldingWord Open Bible Stories and St-Takla.org, resized or cropped. \u00A9 Sweet Publishing, sweetpublishing.com', 'CC BY-SA 3.0', 't'],
  ['Wikimedia Commons', 'Paintings, icons, prints and sculpture of people. The artist, licence and source are under each picture. Resized or cropped', 'Public domain and CC', 't'],
  ['Photos of places', 'Chosen from OpenBible.info\u2019s list of place photos (CC BY 4.0). Taken by many people, on Wikimedia Commons. Cropped and resized. Each photo names who took it and its licence', 'Open licences, shown with each photo', 't'],
  ['James Tissot\u2019s Old Testament, 1904', 'Paintings of Old Testament scenes by James Tissot and, after his death, his assistants. Scans by Phillip Medhurst on Wikimedia Commons. Resized or cropped', 'CC BY-SA 4.0 and public domain', 't'],
  ['Open Bible Images', 'Scenes of people and events, mostly watercolours. Made with AI and checked by people. The licence and source are under each picture', 'CC0, CC BY and CC BY-SA', 't'],
  ['OpenBible.info', 'Cross-references, ranked by reader votes, and place data', 'CC BY 4.0', 't'],
  ['Natural Earth', 'Coastlines, large rivers and today\u2019s borders on the maps', 'Public domain', 't'],
  ['OpenStreetMap contributors', 'The Dead Sea, the Sea of Galilee and small rivers on the maps, through OpenBible.info. openstreetmap.org/copyright', 'ODbL', 't'],
  ['Ancient World Mapping Center', 'Roman roads and ancient region names on the maps', 'ODbL', 't'],
  ['Mapzen Terrain Tiles', 'Hill shading on the maps, worked out for Verbo from SRTM and GMTED2010, courtesy of the U.S. Geological Survey, and ETOPO1, from the U.S. National Oceanic and Atmospheric Administration', 'Public domain', 't'],
  ['United Bible Societies handbooks', 'Things: Animals in the Bible (Edward R. Hope), Plants and Trees in the Bible (Robert Koops), Human-made Things in the Bible (Ray Pritz), shortened. Each picture carries its own credit.', 'CC BY-SA 4.0', 't'],
  ['Bible Routes, Dr. Leen Ritmeyer, United Bible Societies', 'The journeys in Maps and journeys, put in order and joined to Verbo\u2019s places', 'CC BY-SA 4.0', 't'],
  ['UBS Dictionary of Biblical Hebrew and UBS Greek New Testament Dictionary, United Bible Societies', 'Who or what a person or place is, in one line, reworded', 'CC BY-SA 4.0', 't'],
  ['ACAI, Mission Mutual', 'One-line summaries and key verses for things; one-line answers for some people and places', 'CC BY-SA 4.0', 't'],
  ['Nave\u2019s Topical Bible', 'People, places and more topics. The list of topics and verses is from Brady Stephenson\u2019s Bible data on GitHub (CC BY 4.0), reworked', 'Public domain', 't'],
  ['Open Translator\u2019s Notes, \u00A9 2024 SIL International', 'Plain notes. Adapted: advice for translators and wording from other Bible versions are left out. The original is free at opentn.bible', 'CC BY-SA 4.0', 'c'],
  ['Matthew Henry\u2019s Complete and Concise Commentaries', 'From the CrossWire SWORD modules. In the Concise, John uses the lyteword Markdown edition, CC0.', 'Public domain', 'c'],
  ['Jamieson, Fausset and Brown (1871); Adam Clarke; Albert Barnes, New Testament', 'From the CrossWire SWORD modules', 'Public domain', 'c'],
  ['Calvin\u2019s Commentaries; Keil and Delitzsch on the Old Testament', 'From the CrossWire SWORD modules. Calvin\u2019s text is from the Christian Classics Ethereal Library; its pictures of old title pages are left out.', 'Public domain', 'c'],
  ['Catena Aurea', 'The church fathers on the Gospels, gathered by Thomas Aquinas, in English. From the CrossWire SWORD module; text from github.com/lemtom/catena.', 'Public domain', 'c'],
  ['Scofield Reference Notes (1917)', 'From the CrossWire SWORD module', 'Public domain', 'c'],
  ['Spurgeon\u2019s Treasury of David', 'Psalms, from the CrossWire SWORD module', 'Public domain', 'c'],
  ['Words of Jesus in red', 'John 3 only for now, from the CrossWire KJV module', 'Public domain', 'c'],
  ['pdf.js by Mozilla', 'Draws PDF pages and reads their words, on your phone', 'Apache 2.0', 't'],
  ['Inter, Literata, Lora, Atkinson Hyperlegible, EB Garamond, Merriweather, Source Serif 4, Gentium Book Plus, OpenDyslexic, STIX Two Text and Noto Serif', 'Fonts used in the app. STIX Two Text is called Classic here, and Noto Serif, in its narrow width, Narrow', 'OFL', 'f', '', 'licences.txt#Fonts']
];
const APP_URL = 'https://iampjgb.github.io/verbo/v3/';
const TOUR = [
  {t:'Tap any verse',d:'You get highlight colors, notes, tags and a Study button for that verse.'},
  {t:'One study drawer',d:'Study opens on the verse. Switch to Whole chapter for the outline, background, people and places.'},
  {t:'Search reads references',d:'Type jn 3:16 or a word like love. Verbo jumps to the verse or groups the word’s forms.'}
];
function nedClean(html, paste){
  try { const d = new DOMParser().parseFromString('<body>' + (html || '') + '</body>', 'text/html');
    d.querySelectorAll('script,style,iframe,object,embed,link,meta,base,form,input,textarea,select,frame,frameset,noscript,template,animate,set,animateMotion,animateTransform,foreignObject,math' + (paste ? ',svg' : '')).forEach(x => x.remove());
    d.querySelectorAll('*').forEach(x => { [].slice.call(x.attributes).forEach(a => { const n = a.name.toLowerCase(), v = (a.value || '').toLowerCase().replace(/[\u0000-\u0020]/g, '');
      if (n.indexOf('on') === 0 || n === 'srcdoc' || n === 'srcset' || ((n === 'href' || n === 'src' || n === 'xlink:href' || n === 'action' || n === 'formaction') && /^(javascript|vbscript|data:(?!image\/(png|jpe?g|gif|webp)))/.test(v)) || (paste && (n === 'style' || n === 'class' || n === 'id' || n.indexOf('data-') === 0))) x.removeAttribute(a.name); });
      if (x.tagName === 'IMG' && /^(https?:|\/\/)/i.test((x.getAttribute('src') || '').trim())) x.remove(); });
    return d.body.innerHTML; } catch (e) { return ''; } }
const MB_CW = 180;
const MB_GAP = 12;
const MB_X = 'verbo-mbx';
function mbShift(rec, m){ const old = rec.m, d = m - old, edge = MB_CW + MB_GAP * 1.5 + old; return Object.assign({}, rec, { m: m, ink: rec.ink.map((P, i) => rec.bl && rec.bl[i] ? P : P.map(s => { const b = mbBox(s); if ((b[0] + b[2]) / 2 < edge) return s; const n = Object.assign({}, s, { p: s.p.slice() }), k = s.q ? 3 : 2; delete n._b; for (let j = 0; j < n.p.length; j += k) n.p[j] = +(n.p[j] + d).toFixed(2); return n; })) }); }
const mbStep = s => s.q ? 3 : 2;
const MB_PP = ['plain', 'lines', 'dots'];
const MB_SH = ['line', 'arrow', 'box', 'circle', 'brack', 'dbl', 'tri'];
const mbRot = (x, y, a) => { const t = a * Math.PI / 180, c = Math.cos(t), n = Math.sin(t); return [x * c - y * n, x * n + y * c]; };
const mbDeg = a => { a = ((Math.round(a * 10) / 10) % 360 + 540) % 360 - 180; return a === -180 ? 180 : a; };
function mbSegs(s){ if (!s.a) return mbSegs0(s); const x = (s.p[0] + s.p[2]) / 2, y = (s.p[1] + s.p[3]) / 2; return mbSegs0(s).map(q => { const o = []; for (let i = 0; i < q.length; i += 2) { const z = mbRot(q[i] - x, q[i + 1] - y, s.a); o.push(+(x + z[0]).toFixed(2), +(y + z[1]).toFixed(2)); } return o; }); }
const mbWH = s => [s.u, s.t === 'tx' ? mbTxH(s) : s.h + mbCapH(s)];
const mbPts = s => { if (s.t === 'tx' || s.t === 'md') { const w = mbWH(s); return [[0, 0], [w[0], 0], [w[0], w[1]], [0, w[1]]].map(q => { const z = mbRot(q[0], q[1], s.a || 0); return [s.p[0] + z[0], s.p[1] + z[1]]; }); } const k = s.k ? 2 : mbStep(s), p = s.k ? [].concat.apply([], mbSegs(s)) : s.p, o = []; for (let i = 0; i < p.length; i += k) o.push([p[i], p[i + 1]]); return o; };
function mbSegs0(s){ const [a, b, c, d] = s.p; if (s.k === 'line') return [[a, b, c, d]]; if (s.k === 'arrow') { const L = Math.hypot(c - a, d - b) || 1, h = Math.min(6 + s.w * 2.2, L * .6), t = Math.atan2(d - b, c - a), q = z => [c - h * Math.cos(t + z), d - h * Math.sin(t + z)]; return [[a, b, c, d], [].concat(q(.52), [c, d], q(-.52))]; } if (s.k === 'dbl') { const x = mbSegs0({ k: 'arrow', w: s.w, p: [a, b, c, d] }), y = mbSegs0({ k: 'arrow', w: s.w, p: [c, d, a, b] }); return [x[0], x[1], y[1]]; } if (s.k === 'tri') return [[(a + c) / 2, b, c, d, a, d, (a + c) / 2, b]]; if (s.k === 'box') return [[a, b, c, b, c, d, a, d, a, b]]; if (s.k === 'brack') return [[a, b, c, b, c, d, a, d]];
  const o = [], x = (a + c) / 2, y = (b + d) / 2, rx = Math.abs(c - a) / 2, ry = Math.abs(d - b) / 2; for (let i = 0; i <= 48; i++) { const t = i / 24 * Math.PI; o.push(+(x + rx * Math.cos(t)).toFixed(2), +(y + ry * Math.sin(t)).toFixed(2)); } return [o]; }
const MB_FID = /^mbf[\w-]{1,80}$/;
const mbCapH = s => s.cp ? s._h || Math.ceil(s.cp.length * 11.5 * .54 / s.u) * 15.4 + 4 : 0;
const mbTxH = s => s._h || Math.ceil(String(s.m || ' ').split('\n').reduce((n, l) => n + Math.max(1, Math.ceil(l.length * s.w * .54 / s.u)), 0) * s.w * 1.34);
function mbBox(s){ if (s.a && (s.t === 'md' || s.t === 'tx')) { const q = mbPts(s), X = q.map(z => z[0]), Y = q.map(z => z[1]); return [Math.min(...X), Math.min(...Y), Math.max(...X), Math.max(...Y)]; } if (s.t === 'md') return [s.p[0], s.p[1], s.p[0] + s.u, s.p[1] + s.h + mbCapH(s)]; if (s.t === 'tx') return [s.p[0], s.p[1], s.p[0] + s.u, s.p[1] + mbTxH(s)]; if (s._b) return s._b; const k = mbStep(s), p = s.k ? [].concat.apply([], mbSegs(s)) : s.p; let a = 1e9, b = 1e9, c = -1e9, d = -1e9; for (let i = 0; i < p.length; i += k) { if (p[i] < a) a = p[i]; if (p[i] > c) c = p[i]; if (p[i + 1] < b) b = p[i + 1]; if (p[i + 1] > d) d = p[i + 1]; } const w = s.w / 2 + 1; Object.defineProperty(s, '_b', { value: [a - w, b - w, c + w, d + w], enumerable: false }); return s._b; }
const MB_KR = /^mb\/[A-Z]{3}\/c?(?:[sml]|f\d-\d\d-\d{3})\/\d{1,2}\/\d{1,3}$/;
function mbCheck(r){ if (!r || !Array.isArray(r.lines) || !Array.isArray(r.ink)) return null; const num = v => typeof v === 'number' && isFinite(v) && Math.abs(v) < 5000, str = v => typeof v === 'string'; if (!r.lines.every(P => Array.isArray(P) && P.every(l => l && str(l.s) && num(l.y) && num(l.h) && /^[thv]$/.test(l.k)))) return null; const bl = r.lines.map((P, i) => { if (P.length) return 0; const z = Array.isArray(r.bl) && r.bl[i], ok = z && typeof z === 'object' && str(z.i) && z.i; return { i: ok ? z.i.slice(0, 40) : 'b' + i, p: ok && MB_PP.indexOf(z.p) >= 0 ? z.p : 'plain' }; }); return { v: 1, ...(str(r.wd) && r.wd.trim() && r.ink.some(P => Array.isArray(P) && P.some(s => s && s.t === 'pen')) ? { wd: r.wd.slice(0, 2000) } : {}), ...(r.sd && /^(left|right|both|mid)$/.test(r.sd.s) && num(r.sd.l) && num(r.sd.r) ? { sd: { s: r.sd.s, l: Math.max(60, Math.min(330, r.sd.l)), r: Math.max(60, Math.min(330, r.sd.r)) } } : {}), ...(num(r.m) && r.m >= 30 && r.m <= 260 ? { m: r.m } : r.lines.some(P => P.some(l => l.r)) ? { m: 96 } : {}), bl: bl, lines: r.lines.map(P => P.map(l => { const o = { k: l.k, s: l.s, y: l.y, h: l.h }; if (num(l.v)) o.v = l.v; if (num(l.n)) o.n = l.n; if (l.r) o.r = 1; return o; })), ink: r.lines.map((P, i) => (Array.isArray(r.ink[i]) ? r.ink[i] : []).filter(s => s && str(s.i) && /^(pen|hl|ul|tx|md)$/.test(s.t) && str(s.c) && num(s.w) && s.w > 0 && Array.isArray(s.p) && s.p.length >= 2 && s.p.length % (s.q ? 3 : 2) === 0 && s.p.every(num) && (s.k == null || (s.t === 'pen' && MB_SH.indexOf(s.k) >= 0 && s.p.length === 4 && !s.q)) && (s.t !== 'md' || (/^(img|aud|doc)$/.test(s.d) && str(s.f) && MB_FID.test(s.f) && num(s.u) && s.u >= 20 && num(s.h) && s.h >= 1 && s.p.length === 2)) && (s.t !== 'tx' || (str(s.m) && s.m.trim() && num(s.u) && s.u >= 20 && s.w <= 40 && s.p.length === 2))).map(s => { const o = { i: s.i.slice(0, 40), t: s.t, c: s.c.slice(0, 12), w: s.w, p: s.p }; ['q', 'b', 's', 'j', 'o', 'g', 'e'].forEach(k => { if (s[k]) o[k] = 1; }); if (s.k) o.k = s.k; if (typeof s.a === 'number' && isFinite(s.a) && s.a && (s.k || s.t === 'tx' || s.t === 'md')) o.a = mbDeg(s.a); if (s.t === 'md') { o.d = s.d; o.f = s.f; o.u = s.u; o.h = s.h; o.m = str(s.m) ? s.m.slice(0, 200) : ''; if (str(s.cp) && s.cp) o.cp = s.cp.slice(0, 500); if (num(s.l)) o.l = s.l; if (typeof s.z === 'number' && isFinite(s.z)) o.z = s.z; if (str(s.lv) && /^\d{1,12}$/.test(s.lv)) o.lv = s.lv; } if (s.t === 'tx') { o.m = s.m.slice(0, 4000); o.u = s.u; } return o; })), gone: r.gone && typeof r.gone === 'object' ? Object.keys(r.gone).slice(-4000).reduce((o, k) => { o[k] = 1; return o; }, {}) : {}, at: num(r.at) ? r.at : +r.at || Date.now() }; }
function mbJoin(a, b){ if (!a) return b; if (a.m && b.m && a.m !== b.m) { const m = Math.max(a.m, b.m); a = mbShift(a, m); b = mbShift(b, m); } const has = {}, mine = {}, A = a.bl || [], B = b.bl || [], bib = [], byId = {}, extra = {}; a.ink.forEach(P => P.forEach(s => { has[s.i] = 1; })); A.forEach(z => { if (z) mine[z.i] = 1; }); b.lines.forEach((_, i) => { if (B[i]) { byId[B[i].i] = i; (extra[bib.length] = extra[bib.length] || []).push(i); } else bib.push(i); });
  const out = { lines: [], ink: [], bl: [] }, pick = i => (i == null ? [] : b.ink[i] || []).filter(s => !has[s.i] && !a.gone[s.i]), more = n => (extra[n] || []).forEach(i => { if (mine[B[i].i] || a.gone[B[i].i]) return; out.lines.push([]); out.ink.push(pick(i)); out.bl.push(B[i]); }); let n = 0;
  a.lines.forEach((L, i) => { if (!A[i]) { more(n); out.lines.push(L); out.ink.push(a.ink[i].concat(pick(bib[n]))); out.bl.push(0); n++; } else { out.lines.push(L); out.ink.push(a.ink[i].concat(pick(byId[A[i].i]))); out.bl.push(A[i]); } }); more(n); /* words come along with writing that is new here, or from a newer copy; words erased here stay erased */ const nw = b.ink.some(P => P.some(s => s.t === 'pen' && !has[s.i] && !a.gone[s.i])) || (b.at || 0) > (a.at || 0), pen = out.ink.some(P => P.some(s => s.t === 'pen')), w = pen ? [a.wd, nw ? b.wd : ''].filter(Boolean) : [], W = w.length > 1 && w[0].indexOf(w[1]) < 0 ? w[1].indexOf(w[0]) < 0 ? w.join(' ') : w[1] : w[0]; const J = Object.assign({}, a, out, { at: Math.max(a.at || 0, b.at || 0) }); if (W) J.wd = W; else delete J.wd; return J; }
const mbMarks = r => r.ink.reduce((a, P) => a + (P || []).length, 0) + (Array.isArray(r.bl) ? r.bl.filter(Boolean).length : 0);
const mbIdx = () => { try { const o = JSON.parse(localStorage.getItem(MB_X) || '{}'); return o && typeof o === 'object' && !Array.isArray(o) ? o : {}; } catch (e) { return {}; } };
const BK_ITER = 600000;
const bkB64 = buf => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(String(r.result).split(',')[1] || ''); r.onerror = () => rej(r.error); r.readAsDataURL(new Blob([buf])); });
const bkUn = async s => (await fetch('data:application/octet-stream;base64,' + s)).arrayBuffer();
const bkRand = n => crypto.getRandomValues(new Uint8Array(n));
const bkPhrase = s => String(s || '').normalize('NFC').trim();
const bkRecNorm = s => String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
function bkRecNew(){ const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; return Array.from(bkRand(24), x => A[x & 31]).join('').match(/.{4}/g).join('-'); }
async function bkKek(secret, salt, n){ const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret), 'PBKDF2', false, ['deriveKey']); return crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: salt, iterations: n }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']); }
async function bkWrap(secret, raw){ const s = bkRand(16), i = bkRand(12), k = await bkKek(secret, s, BK_ITER); return { s: await bkB64(s), i: await bkB64(i), n: BK_ITER, c: await bkB64(await crypto.subtle.encrypt({ name: 'AES-GCM', iv: i }, k, raw)) }; }
async function bkUnwrap(secret, w){ const n = +(w && w.n); if (!(n >= 100000 && n <= 2000000)) throw new Error('damaged'); const k = await bkKek(secret, await bkUn(w.s), n); return crypto.subtle.decrypt({ name: 'AES-GCM', iv: await bkUn(w.i) }, k, await bkUn(w.c)); }
const bkKeyFrom = raw => crypto.subtle.importKey('raw', raw, { name: 'AES-GCM' }, false, ['encrypt', 'decrypt']);
async function bkLockNew(phrase, rec){ const raw = bkRand(32); const lock = { v: 1, pass: await bkWrap(bkPhrase(phrase), raw), rec: await bkWrap(bkRecNorm(rec), raw), key: await bkKeyFrom(raw) }; raw.fill(0); return lock; }
async function bkSeal(lock, text){ const i = bkRand(12), data = await bkB64(await crypto.subtle.encrypt({ name: 'AES-GCM', iv: i }, lock.key, new TextEncoder().encode(text))); const head = JSON.stringify({ app: 'verbo', kind: 'backup-locked', v: 1, at: new Date().toISOString(), lock: { pass: lock.pass, rec: lock.rec }, iv: await bkB64(i) }); return new Blob([head.slice(0, -1), ',"data":"', data, '"}'], { type: 'application/json' }); }
const bkTie = (bid, name, i, last) => new TextEncoder().encode(['verbo2', bid, name, i, last ? 1 : 0].join('|'));
function bkIv(pre, i){ const v = new Uint8Array(12); v.set(pre); new DataView(v.buffer).setUint32(8, i); return v; }
async function bkSealBlob(key, bid, name, b){ const pre = bkRand(8), out = [pre], n = Math.max(1, Math.ceil(b.size / BK_BIT)); let c = crc32(pre); for (let i = 0; i < n; i++) { const e = await crypto.subtle.encrypt({ name: 'AES-GCM', iv: bkIv(pre, i), additionalData: bkTie(bid, name, i, i === n - 1) }, key, await b.slice(i * BK_BIT, (i + 1) * BK_BIT).arrayBuffer()); c = crc32(new Uint8Array(e), c); out.push(new Blob([e])); } return { b: new Blob(out), crc: c }; }
async function bkSameSealed(key, bid, name, b, have){ try { const pre = new Uint8Array(await b.slice(0, 8).arrayBuffer()), W = BK_BIT + 16, n = Math.ceil((b.size - 8) / W); if (n < 1) return null; let at = 0;
  for (let i = 0; i < n; i++) { const d = new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: bkIv(pre, i), additionalData: bkTie(bid, name, i, i === n - 1) }, key, await b.slice(8 + i * W, 8 + (i + 1) * W).arrayBuffer())), x = new Uint8Array(await have.slice(at, at + d.length).arrayBuffer()); if (x.length !== d.length) return false; for (let q = 0; q < d.length; q++) if (d[q] !== x[q]) return false; at += d.length; } return at === have.size; } catch (e) { return null; } }
async function bkOpenBlob(key, bid, name, b, type){ const pre = new Uint8Array(await b.slice(0, 8).arrayBuffer()), W = BK_BIT + 16, n = Math.ceil((b.size - 8) / W), out = []; if (n < 1) throw badFile('cut'); for (let i = 0; i < n; i++) { let d; try { d = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: bkIv(pre, i), additionalData: bkTie(bid, name, i, i === n - 1) }, key, await b.slice(8 + i * W, 8 + (i + 1) * W).arrayBuffer()); } catch (e) { throw badFile('cut'); } out.push(new Blob([d])); } return new Blob(out, { type: type || '' }); }
async function bkKeyOf(j, secret, useRec){ let raw; try { raw = await bkUnwrap(useRec ? bkRecNorm(secret) : bkPhrase(secret), j.lock && j.lock[useRec ? 'rec' : 'pass']); } catch (e) { throw new Error(e && e.message === 'damaged' ? 'damaged' : 'wrong'); } return bkKeyFrom(raw); }
async function bkOpen(j, secret, useRec){ let raw; try { raw = await bkUnwrap(useRec ? bkRecNorm(secret) : bkPhrase(secret), j.lock && j.lock[useRec ? 'rec' : 'pass']); } catch (e) { throw new Error(e && e.message === 'damaged' ? 'damaged' : 'wrong'); }
  try { return new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: await bkUn(j.iv) }, await bkKeyFrom(raw), await bkUn(j.data))); } catch (e) { throw new Error('damaged'); } }
function bkStrokes(a){ const num = x => typeof x === 'number' && isFinite(x); if (!Array.isArray(a)) return null;
  const ok = a.every(t => t && ['pen','marker','eraser'].indexOf(t.t) >= 0 && typeof t.c === 'string' && /^[a-z0-9-]{1,16}$/i.test(t.c) && num(t.w) && Array.isArray(t.p) && t.p.length && t.p.every(q => Array.isArray(q) && q.every(num)));
  return ok ? a.map(t => ({ t: t.t, c: t.c, w: t.w, p: t.p })) : null; }
const ntFig = n => String((n && n.html) || '').match(/<figure[\s\S]*?<\/figure>/g) || [];
const NT_F = { b: 'b', strong: 'b', i: 'i', em: 'i', u: 'u', s: 's', strike: 's', del: 's', mark: 'm', h1: 'h1', h2: 'h2', h3: 'h3', h4: 'h4', blockquote: 'q', ul: 'ul', ol: 'ol', li: 'li', sup: 'sup', sub: 'sub' };
const NT_SP = /&(?:nbsp|ensp|emsp|thinsp|#0*(?:32|160|819[2-9]|820[0-2]|8239|12288)|#x0*(?:20|a0|200[0-9a]|202f|3000));/gi;
const NT_NO = /&(?:zwj|zwnj|lrm|rlm|shy|#0*(?:173|820[3-7]|8288|65279)|#x0*(?:ad|200[b-f]|2060|feff));|[\u00ad\u200b-\u200f\u2060\ufeff]/gi;
function ntPos(n){ const out = [], st = []; let p = '', t = '', from = 0; const bare = x => x.replace(NT_SP, '').replace(/&[a-z0-9#]+;/gi, '\u0002').replace(NT_NO, '').replace(/\s+/g, ''); String((n && n.html) || '').replace(/<figure[\s\S]*?<\/figure>/g, '').replace(/<(\/?)([a-z0-9-]+)([^>]*)>|([^<]+)/gi, (m, end, tag, at, tx) => { if (tx) { t += bare(tx); if (st.length) p += tx; return ''; } const k = NT_F[String(tag).toLowerCase()]; if (!k) return '';
    if (!end) { if (!st.length) from = t.length; st.push(k); p += '<' + k + (/\bdata-done="1"/.test(at) ? ' done' : '') + (k === 'm' ? ' ' + ((/\b(?:class|style|data-c)="([^"]*)"/.exec(at) || [])[1] || '') : '') + '>'; }
    else { const q = st.lastIndexOf(k); if (q < 0) return ''; st.length = q; p += '</>'; if (!st.length) { p = p.replace(NT_NO, '').replace(NT_SP, ' ').replace(/\s+/g, ' '); if (p.replace(/<[^>]*>/g, '').trim()) out.push({ at: from, p: p }); p = ''; } } return ''; }); return { t: t, f: out }; }
function ntIn(a, b){ if (String(b.body || '').indexOf(String(a.body || '')) < 0 || !ntFig(a).every(f => String(b.html || '').indexOf(f) >= 0)) return false; const A = ntPos(a), B = ntPos(b); if (!A.f.length) return true; const F = new Set(B.f.map(x => x.at + '|' + x.p)), first = A.f[0];
  // only the places where the first piece of a stands in b are looked at, so this always ends
  return B.f.some(y => { const i = y.at - first.at; return y.p === first.p && i >= 0 && A.f.every(x => F.has((x.at + i) + '|' + x.p)) && B.t.startsWith(A.t, i); }); }
function ntCopies(out, copies){
  // every version gets a name of its own. An older copy nobody touched only gives way when all of it is in the new one or in the note itself
  copies.forEach(c => { const old = out.filter(x => x && x.cpAt != null && String(x.id).indexOf(c.id + '-c') === 0); if (old.some(x => ntIn(c, x) && ntIn(x, c))) return; const main = out.find(x => x && x.id === c.id), gone = old.filter(x => x.cpAt === x.updatedAt && (ntIn(x, c) || (main && ntIn(x, main)))); out = out.filter(x => gone.indexOf(x) < 0);
    const at = c.updatedAt || 0; let id = c.id + '-c' + at.toString(36); while (out.some(x => x && x.id === id) || gone.some(x => x.id === id)) id += 'x'; out = out.concat(Object.assign({}, c, { id: id, title: (c.title || 'Untitled note') + ' (other copy)', autoTitle: false, updatedAt: at, cpAt: at })); });
  return out;
}
function bkJoinNotes(cur, inc, seen){
  const tOf = x => (x && (x.updatedAt || x.createdAt)) || 0, out = bkJoinMeta(cur, inc), copies = [], older = [], titles = []; if (!Array.isArray(cur) || !Array.isArray(inc)) return { out: out, copies: copies, older: older, titles: titles };
  const by = new Map(); cur.forEach(x => { if (x && x.id != null) by.set(x.id, x); });
  inc.forEach(x => { const c = x && by.get(x.id); if (!c) return; if (tOf(x) > tOf(c)) { if ((seen || {})[x.id] !== tOf(c) && !ntIn(c, x)) copies.push(c); } else if (tOf(x) < tOf(c)) { if (!ntIn(x, c)) older.push(x); } else { const i = out.indexOf(c), sub = ntIn(x, c); if (i < 0) return; if (!sub && !ntIn(c, x)) { copies.push(x); return; }
      const top = sub ? c : x, low = sub ? x : c, T = Array.isArray(top.tags) ? top.tags : [], L = (Array.isArray(low.tags) ? low.tags : []).filter(t => T.indexOf(t) < 0), nm = q => q.autoTitle ? '' : String(q.title || '').trim(); out[i] = L.length || (!top.fold && low.fold) ? Object.assign({}, top, L.length ? { tags: T.concat(L) } : {}, !top.fold && low.fold ? { fold: low.fold } : {}) : top;
      if (nm(x) && nm(c) && nm(x) !== nm(c)) titles.push({ on: nm(top), off: nm(low) }); } });
  return { out: ntCopies(out, copies), copies: copies, older: older, titles: titles }; }
function bkSeenJoin(seen, inc, out){ const o = Object.assign({}, seen && typeof seen === 'object' ? seen : {}), tOf = x => (x && (x.updatedAt || x.createdAt)) || 0, by = new Map(); (Array.isArray(out) ? out : []).forEach(x => { if (x && x.id != null) by.set(x.id, x); });
  (Array.isArray(inc) ? inc : []).forEach(x => { const c = x && x.id != null && by.get(x.id); if (!c || tOf(c) !== tOf(x)) return; if (c === x || (ntIn(c, x) && ntIn(x, c))) o[x.id] = tOf(x); else delete o[x.id]; }); return o; }
function libClean(a){ return (Array.isArray(a) ? a : []).filter(x => x && typeof x === 'object' && !Array.isArray(x) && (typeof x.id === 'string' || typeof x.id === 'number')).map(x => { const o = Object.assign({}, x); if (typeof o.title !== 'string' || !o.title.trim()) o.title = typeof o.fname === 'string' && o.fname ? o.fname.replace(/\.[^.]+$/, '') : 'Untitled'; if (typeof o.type !== 'string' || !o.type) o.type = 'Books'; ['sub', 'tag', 'init', 'size', 'desc', 'fname'].forEach(k => { if (k in o && typeof o[k] !== 'string') o[k] = ''; }); if (o.cover && typeof o.cover !== 'string') o.cover = null; return o; }); }
function bkClean(m){
  const out = {}, obj = x => !!x && typeof x === 'object' && !Array.isArray(x), str = v => typeof v === 'string' ? v : '';
  Object.keys(obj(m) ? m : {}).forEach(k => { const v = m[k];
    if (k === 'notes' || k === 'ntrash' || k === 'wnotes') { if (Array.isArray(v)) out[k] = v.filter(n => obj(n) && (typeof n.id === 'string' || typeof n.id === 'number')).map(n => { const c = Object.assign({}, n, { title: str(n.title), body: str(n.body) }); if ('tags' in c) c.tags = Array.isArray(c.tags) ? c.tags.filter(t => typeof t === 'string') : []; if ('html' in c) c.html = nedClean(str(c.html)); if ('mg' in c) { const g = {}; if (obj(c.mg)) Object.keys(c.mg).forEach(q => { let m = null; try { m = MB_KR.test(q) ? mbCheck(c.mg[q]) : null; } catch (e) {} if (m) g[q] = m; }); c.mg = g; } return c; }); }
    else if (k === 'libUser') { if (Array.isArray(v)) out[k] = libClean(v); }
    else if (k === 'ntpls') { if (Array.isArray(v)) out[k] = v.filter(obj); }
    else if (k === 'hls' || k === 'bms') { if (Array.isArray(v)) out[k] = v.filter(obj); else if (obj(v)) out[k] = v; }
    else if ((k === 'hls' || k === 'bms' || k === 'ntplPrefs') && v && typeof v === 'object') out[k] = v;
  });
  return out;
}
const TL_VERS = { ADB: 'tl', ASD: 'tl', CEB: 'ceb', ILO: 'ilo', HIL: 'hil' };
const BKN = (() => { const S = { CEB: 'Genesis|Gen;Exodo|Exo;Levitico|Lev;Numeros|Num;Deuteronomio|Deut;Josue|Jos;Mga Maghuhukom|Mag;Ruth;1 Samuel|1 Sam;2 Samuel|2 Sam;1 Mga Hari|1 Hari;2 Mga Hari|2 Hari;1 Cronicas|1 Cron;2 Cronicas|2 Cron;Ezra;Nehemias|Neh;Ester|Est;Job;Mga Salmo|Sal;Mga Panultihon|Pan;Ecclesiastes|Ecc;Awit sa mga Awit|Awit;Isaias|Isa;Jeremias|Jer;Pagbangotan|Pag;Ezekiel|Ezek;Daniel|Dan;Oseas|Ose;Joel;Amos;Obadias|Obd;Jonas|Jon;Mikeas|Mik;Nahum|Nah;Habakuk|Hab;Sofonias|Sof;Haggai|Hag;Zacarias|Zac;Malakias|Mal;Mateo|Mat;Marcos|Mar;Lucas|Luc;Juan;Mga Buhat|Buh;Mga Taga-Roma|Roma;1 Mga Taga-Corinto|1 Cor;2 Mga Taga-Corinto|2 Cor;Mga Taga-Galacia|Gal;Mga Taga-Efeso|Ef;Mga Taga-Filipos|Fil;Mga Taga-Colosas|Col;1 Mga Taga-Tesalonica|1 Tes;2 Mga Taga-Tesalonica|2 Tes;1 Timoteo|1 Tim;2 Timoteo|2 Tim;Tito;Filemon|Flm;Mga Hebreohanon|Heb;Santiago|San;1 Pedro|1 Ped;2 Pedro|2 Ped;1 Juan;2 Juan;3 Juan;Judas|Jud;Gipadayag|Gip',
  ILO: 'Genesis|Gene;Exodo;Levitico|Levi;Numero;Deuteronomio|Deut;Josue;Uk-ukom|Uk-u;Ruth;1 Samuel;2 Samuel;1 Ar-ari;2 Ar-ari;1 Cronicas|1 Cron;2 Cronicas|2 Cron;Ezra;Nehemias|Nehe;Ester;Job;Dagiti Salmo|Salmo;Dagiti Proverbio|Prov;Eclesiastes|Ecle;Kanta ni Solomon|Kant;Isaias;Jeremias|Jere;Un-unnoy|Un-u;Ezekiel|Ezek;Daniel;Oseas;Joel;Amos;Obidias|Obid;Jonas;Mikias;Nahum;Habakkuk|Haba;Sofonias|Sofo;Haggeo;Zacarias|Zaca;Malakias|Mala;Mateo;Marcos;Lucas;Juan;Dagiti Aramid|Aramid;Roma;1 Taga-Corinto|1 Cori;2 Taga-Corinto|2 Cori;Taga-Galacia|Gala;Taga-Efeso|Efeso;Pilipos|Pili;Dagiti Taga-Colosas|Colo;1 Taga-Tesalonica|1 Tesa;2 Taga-Tesalonica|2 Tesa;1 Timoteo|1 Timo;2 Timoteo|2 Timo;Tito;Filemon|File;Hebreo;Santiago|Sant;1 Pedro;2 Pedro;1 Juan;2 Juan;3 Juan;Judas;Paltiing|Palt',
  HIL: 'Genesis|Gen;Exodus|Exo;Leviticus|Lev;Numero|Num;Deuteronomio|Deu;Josue|Jos;Hukom|Huk;Ruth|Rut;1 Samuel|1 Sam;2 Samuel|2 Sam;1 Hari|1 Har;2 Hari|2 Har;1 Cronica|1 Cro;2 Cronica|2 Cro;Ezra|Ezr;Nehemias|Neh;Ester|Est;Job;Salmo|Sal;Hulubaton|Hul;Manugwali|Man;Kanta|Kan;Isaias|Isa;Jeremias|Jer;Panalambiton|Pan;Ezekiel|Eze;Daniel|Dan;Hoseas|Hos;Joel|Jol;Amos|Amo;Obadias|Oba;Jonas|Jon;Micas|Mic;Nahum|Nah;Habakuk|Hab;Zefanias|Zef;Haggai|Hag;Zacarias|Zac;Malakias|Mal;Mateo|Mat;Marcos|Mar;Lucas|Luc;Juan;Binuhatan|Bin;Roma|Rom;1 Corinto|1 Cor;2 Corinto|2 Cor;Galacia|Gal;Efeso|Efe;Filipos|Fil;Colosas|Col;1 Tesalonica|1 Tes;2 Tesalonica|2 Tes;1 Timoteo|1 Tim;2 Timoteo|2 Tim;Tito|Tit;Filemon|Flm;Hebreo|Heb;Santiago|San;1 Pedro|1 Ped;2 Pedro|2 Ped;1 Juan;2 Juan;3 Juan;Judas|Jud;Pahayag|Pah' }, o = {}; Object.keys(S).forEach(v => { o[v] = {}; S[v].split(';').forEach((x, i) => { const a = x.split('|'); o[v][D.books[i][0]] = [a[0], a[1] || a[0]]; }); }); return o; })();
function pDayKey(d){ const x = d || new Date(); return x.getFullYear() + '-' + String(x.getMonth()+1).padStart(2,'0') + '-' + String(x.getDate()).padStart(2,'0'); }
function pDayDiff(a, b){ const p = (s) => { const [y,m,d] = s.split('-').map(Number); return Date.UTC(y, m-1, d); }; return Math.round((p(b) - p(a)) / 864e5); }
function pAgo(n){ const d = new Date(); d.setDate(d.getDate() - n); return pDayKey(d); }
let _planDefs = null;
function planDef(pl){ if (!pl) return null; if (!pl.own) return planDefs().find(x => x.id === pl.id) || null; const o = pl.own; return { id: pl.id, name: o.n, desc: '', own: 1, days: (o.days || []).map(d => d.map(q => [D.books[q[0]][0], q[1]])) }; }
const plOff = pl => pl && pl.own && pl.own.off && pl.own.off.length && pl.own.off.length < 7 ? pl.own.off : null;
function plDateOf(pl, d){ const f = plOff(pl), t = plDate(pl.start, 0); if (!f) return plDate(pl.start, d); while (f.indexOf(t.getDay()) >= 0) t.setDate(t.getDate() + 1); for (let i = 0; i < d; i++) do t.setDate(t.getDate() + 1); while (f.indexOf(t.getDay()) >= 0); return t; }
function plIdx(pl, key){ const f = plOff(pl), n = pDayDiff(pl.start, key); if (!f) return n; let k = -1; const t = plDate(pl.start, 0); for (let i = 0; i <= n && i < 4000; i++) { if (f.indexOf(t.getDay()) < 0) k++; t.setDate(t.getDate() + 1); } return Math.max(0, k); }
function plBack(off, k){ const f = off && off.length && off.length < 7 ? off : null, t = new Date(); t.setHours(12, 0, 0, 0); if (!f) return pAgo(k); while (f.indexOf(t.getDay()) >= 0) t.setDate(t.getDate() + 1); for (let i = 0; i < k; i++) do t.setDate(t.getDate() - 1); while (f.indexOf(t.getDay()) >= 0); return pDayKey(t); }
function plChunk(L, p){ const o = []; for (let i = 0; i < L.length; i += p) o.push(L.slice(i, i + p)); return o; }
function plSpread(L, n){ n = Math.max(1, Math.min(n, L.length)); const o = []; for (let i = 0; i < n; i++) o.push(L.slice(Math.floor(i * L.length / n), Math.floor((i + 1) * L.length / n))); return o; }
function planDefs(){
  if (_planDefs) return _planDefs;
  const B = D.books, R = (a, b) => { const out = []; for (let i = a; i <= b; i++) for (let c = 1; c <= B[i][1]; c++) out.push([B[i][0], c]); return out; };
  const split = (chs, n) => { const d = []; for (let i = 0; i < n; i++) d.push(chs.slice(Math.floor(i * chs.length / n), Math.floor((i+1) * chs.length / n))); return d; };
  const ps = R(18,18), pv = R(19,19), pp = []; for (let i = 0; i < 31; i++) pp.push(ps.slice(Math.floor(i*150/31), Math.floor((i+1)*150/31)).concat([pv[i]]));
  _planDefs = [
    {id:'john21', name:'John in 21 days', desc:'One chapter a day through the Gospel of John', days:split(R(42,42),21)},
    {id:'gos30', name:'The Gospels in 30 days', desc:'Matthew, Mark, Luke and John, about 3 chapters a day', days:split(R(39,42),30)},
    {id:'pp31', name:'Psalms and Proverbs in a month', desc:'About 5 psalms and one chapter of Proverbs a day', days:pp},
    {id:'rom16', name:'Romans in 16 days', desc:'One chapter a day through Romans', days:split(R(44,44),16)},
    {id:'nt90', name:'New Testament in 90 days', desc:'About 3 chapters a day', days:split(R(39,65),90)},
    {id:'year', name:'The Bible in a year', desc:'About 3 to 4 chapters a day, Genesis to Revelation', days:split(R(0,65),365)}
  ];
  return _planDefs;
}
const PLAN_STORE = 'verbo-reading-plans';
function planSavedValid(a){ return Array.isArray(a) && a.every(p => p && (!p.own || (typeof p.own.n === 'string' && Array.isArray(p.own.days) && p.own.days.length && p.own.days.every(d => Array.isArray(d) && d.length && d.every(q => D.books[q[0]] && q[1] >= 1 && q[1] <= D.books[q[0]][1])))) && typeof p.id === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(p.start) && p.read && typeof p.read === 'object' && !Array.isArray(p.read)); }
function PLANS_START(){ let rPlans = [], rPlanStoreError = false;
  try { const raw = localStorage.getItem(PLAN_STORE); if (raw !== null) { const saved = JSON.parse(raw); if (planSavedValid(saved)) rPlans=saved; else rPlanStoreError=true; } } catch(e) { rPlanStoreError=true; }
  return {rPlans, rPlanStoreError, planId:null, planN:14, remindSeen:null, planDr:null, planDrN:6, planRem:null, pdRem:{on:true, time:'07:00'}}; }
const PL_PACE = { john21:'One chapter a day', gos30:'Matthew to John · about 3 chapters a day', pp31:'5 psalms and 1 chapter of Proverbs a day', rom16:'One chapter a day', nt90:'About 3 chapters a day', year:'Genesis to Revelation · 3 to 4 chapters a day' };
const PL_FACT = { john21:['1','chapter a day'], gos30:['3','chapters a day'], pp31:['6','chapters a day'], rom16:['1','chapter a day'], nt90:['3','chapters a day'], year:['3–4','chapters a day'] };
const PL_LEAD = { john21:'One chapter a day through the Gospel of John.', gos30:'Matthew, Mark, Luke and John, about 3 chapters a day.', pp31:'About 5 psalms and one chapter of Proverbs a day.', rom16:'One chapter a day through Paul’s letter to the church in Rome.', nt90:'The whole New Testament, about 3 chapters a day.', year:'The whole Bible, Genesis to Revelation, 3 to 4 chapters a day.' };
const PL_WD = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const PL_MON = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const PL_MONL = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const PL_WDL = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
function plDate(start, d){ const [y,m,dd] = start.split('-').map(Number); return new Date(y, m-1, dd + d); }
function plGrpLabel(list){ const out = []; list.forEach(([b, c]) => { const g = out[out.length-1]; if (g && g.b === b && g.z === c - 1) g.z = c; else out.push({b, a:c, z:c}); }); return out.map(g => g.b + ' ' + g.a + (g.z > g.a ? '–' + g.z : '')).join(', '); }
function rfEnd(r){ return !r || !r.v ? 0 : r.ch2 && r.ch2 !== r.ch ? { z: r.v + 199, c2: r.ch2, z2: r.v2 || 999 } : r.v2 || r.v; }
function plHead(b, c){ const hs = hdMain(CUR, b, c); return hs.length ? hs[0][1] : ''; }
function plVerses(b, c){ const vm = xdGet('data/conc/vmap.json'), bi = D.books.findIndex(x => x[0] === b); return vm && bi >= 0 && vm[bi] ? vm[bi][c-1] || 0 : 0; }
function plHeadSub(list){ return list.length === 1 ? plHead(list[0][0], list[0][1]) : list.length + ' chapters'; }
function plSub(list){ if (list.length === 1) { const [b, c] = list[0], h = plHead(b, c), n = plVerses(b, c); return [h, n ? n + ' verses' : ''].filter(Boolean).join(' · '); } return list.length + ' chapters'; }
function plTime12(t){ const [h, m] = (t || '07:00').split(':').map(Number); return ((h % 12) || 12) + ':' + String(m).padStart(2,'0') + (h < 12 ? ' AM' : ' PM'); }
window.vbLockCheck = async secret => { const l = await VDB.get('meta', 'bkLock'); if (!l) throw new Error('missing');
  for (const [w, v] of [[l.pass, bkPhrase(secret)], [l.rec, bkRecNorm(secret)]]) { try { await bkUnwrap(v, w); return true; } catch (e) {} } return false; };
class Live extends Main {
  offWire(){ let was = false; try { was = localStorage.getItem('verbo-offready') === '1'; } catch (e) {} if (was) this.setState({ offReady: true });
    if (!('serviceWorker' in navigator)) return; navigator.serviceWorker.addEventListener('message', e => { const d = e.data; if (!d || d.type !== 'warm' || !d.total) return; if (d.end && this.state.offHave) this.offScan();
      const ready = d.done >= d.total, pct = Math.min(99, Math.floor(d.done * 100 / d.total));
      if (ready) { let seen = false; try { seen = localStorage.getItem('verbo-offready') === '1'; localStorage.setItem('verbo-offready', '1'); } catch (e) {} this.setState({ offReady: true, offPct: 100, offStuck: false, offMiss: null }); if (!seen) this.toast('Ready to use offline. The Bible and commentaries are saved on this phone.'); }
      else if (d.end) { // the download finished with files missing: never say ready, and say what is missing
        try { localStorage.removeItem('verbo-offready'); } catch (e) {} const miss = d.miss && missCount(d.miss) ? d.miss : null;
        this.setState({ offReady: false, offPct: pct, offStuck: true, offMiss: miss });
        if (miss && navigator.onLine !== false && !this._missTold) { this._missTold = true; this.toast((miss.bsb || miss.app ? '' : 'Saved for offline: the Bible. ') + cap1(missList(miss)) + ' couldn\u2019t be saved. Try again in Offline and backup.'); } }
      else if (!this.state.offReady) this.setState(this.state.offStuck ? { offPct: pct } : { offPct: pct, offStuck: false }); });
    // files can go missing while Verbo stays open, and a download that lost its signal has to go on: look again when the internet is back and when the person comes back to Verbo (and on opening Offline and backup, in push)
    addEventListener('online', () => this.offCheck(this.state.offReady ? 60000 : 0)); document.addEventListener('visibilitychange', () => { if (!document.hidden) this.offCheck(this.state.offReady ? 600000 : 30000); }); this._offAt = Date.now(); }
  offCheck(gap){ if (Date.now() - (this._offAt || 0) < gap) return; this._offAt = Date.now(); this.offAsk(); }
  offAsk(){ try { const sw = navigator.serviceWorker; if (!sw) return; if (sw.controller) sw.controller.postMessage({ type: 'warm' }); else sw.ready.then(r => r.active && r.active.postMessage({ type: 'warm' })).catch(() => {}); } catch (e) {} }
  async bkSave(){
    let lock = null, flag = false; try { flag = localStorage.getItem('vblock-on') === '1'; } catch (e) {}
    try { lock = await VDB.get('meta', 'bkLock'); } catch (e) { this.toast('Couldn\u2019t read your backup lock. Nothing was saved. Try again.'); return; }
    if (!lock && flag) { this.setState({ encOn: false }); this.toast('Your backup lock is missing. Set it up again, then save.'); this.encOpen(); return; }
    const at = new Date().toISOString(), out = { app:'verbo', kind:'backup', v:1, at: at, meta:{}, local:{} }, miss = [], LBL = { notes:'your notes', hls:'your highlights', bms:'your bookmarks', wnotes:'your book notes', ntpls:'your templates', ntplPrefs:'template settings', ntrash:'recently deleted notes', libUser:'your library list' };
    for (const k of ['notes','hls','bms','wnotes','ntpls','ntplPrefs','ntrash','libUser']) { let v, bad = false; try { v = await VDB.get('meta', k); } catch (e) { bad = true; } if (v !== undefined) out.meta[k] = v; else if (this.state[k] !== undefined) out.meta[k] = this.state[k]; else if (bad) miss.push(LBL[k]); }
    { const PRE = PRELOAD.map(x => x.id); if (Array.isArray(out.meta.libUser)) out.meta.libUser = out.meta.libUser.filter(x => !(x && PRE.indexOf(x.id) >= 0)); }
    try { Object.keys(localStorage).filter(k => k.indexOf('verbo-') === 0).forEach(k => { out.local[k] = localStorage.getItem(k); }); } catch (e) {}
    out.files = {}; out.works = {}; out.draws = {}; const fids = {};
    (out.meta.libUser || []).forEach(x => { if (x && x.user && x.file) fids[x.id] = '\u201C' + (x.fname || x.title || 'a file') + '\u201D'; });
    for (const x of (out.meta.libUser || [])) { if (x && x.user && x.work) { const nm = '\u201C' + (x.title || 'a book') + '\u201D'; try { const w = await VDB.get('works', x.id); if (w) out.works[x.id] = w; else miss.push(nm); } catch (e) { miss.push(nm); } } }
    this.vpAll().forEach(p => { fids[p.id] = 'your verse of the day picture'; });
    const big = []; this.vdGet().forEach(v => { if (v.k !== 'file') return; if (v.sz > 100 * 1048576) big.push(v.t); else fids[v.id] = 'the video \u201C' + v.t + '\u201D'; });
    const noteOf = {}, gone = [], bigT = big.length === 1 ? 'The video \u201C' + big[0] + '\u201D is left out' : big.length + ' videos are left out';
    [[out.meta.notes, false], [out.meta.ntrash, true]].forEach(([list, trash]) => (list || []).forEach(n => { ((n.html || '').match(/data-file="([^"]+)"/g) || []).forEach(m => { const id = m.slice(11, -1); if (fids[id]) return; const d = new Date(n.createdAt || n.updatedAt || NaN);
      fids[id] = 'a file in ' + (trash ? 'a recently deleted note ' : 'your note ') + '\u201C' + (n.title || 'Untitled') + '\u201D' + (isNaN(d) ? '' : ' (' + d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) + ')'); noteOf[id] = { id: n.id, trash: trash }; }); }));
    (out.meta.ntrash || []).forEach(n => { if (n && n.mg) (JSON.stringify(n.mg).match(/mbf[\w-]+/g) || []).forEach(f => { if (MB_FID.test(f)) fids[f] = 'a file in a removed margin'; }); });
    out.mb = {}; let mk = []; try { mk = await mbKeys(); } catch (e) { miss.push('your Margin Bible marks'); } for (const k of mk) { try { const m = await VDB.get('meta', k); if (!m) { miss.push('some Margin Bible marks'); continue; } out.mb[k] = m; const q = k.split('/'), bn = D.books[+q[3]]; (m.ink || []).forEach(P => (P || []).forEach(s => { if (s && s.t === 'md' && MB_FID.test(s.f)) fids[s.f] = (s.d === 'img' ? 'a picture' : s.d === 'aud' ? 'a voice note' : 'a file') + ' in your Margin Bible' + (bn ? ' (' + bn[0] + ' ' + q[4] + ')' : ''); })); } catch (e) { miss.push('some Margin Bible marks'); } }
    // a lot of photos and videos: a zip, with one part at a time read, so the phone doesn't run out of memory
    let heavy = 0; for (const id of Object.keys(fids)) { try { const b = await VDB.get('files', id); if (b instanceof Blob) heavy += b.size; } catch (e) {} }
    const zipIt = heavy > BK_ZIP, parts = [], bid = zipIt ? await bkB64(bkRand(12)) : ''; let nPart = 0;
    const part = async (path, b) => { if (!lock) return { n: path, b: b, crc: await crcBlob(b) }; const n = path === 'backup.json' ? 'index' : 'part-' + (++nPart), x = await bkSealBlob(lock.key, bid, n, b); return { n: n, b: x.b, crc: x.crc, real: path }; };
    if (zipIt) this.toast('Making your backup. Keep Verbo open.');
    for (const id of Object.keys(fids)) { try { const b = await VDB.get('files', id); if (b && !(b instanceof Blob) && Array.isArray(b.strokes)) { out.draws[id] = b.strokes; continue; } if (b && zipIt) { const path = 'files/' + id + '-' + ((b.name || '').replace(/[^\w.-]+/g, '_').slice(-60) || 'file' + (/^[a-z]+\/([a-z0-9]{2,5})$/.test(b.type) ? '.' + b.type.split('/')[1].replace('jpeg', 'jpg') : '')); parts.push(await part(path, b)); out.files[id] = { type: b.type || '', name: b.name || '', size: b.size, path: path }; continue; }
      const data = b ? await new Promise(res => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = () => res(null); r.readAsDataURL(b); }) : null; if (b && data) out.files[id] = { type: b.type || '', name: b.name || '', size: b.size, sha: await bkSha(b), data: data }; else { miss.push(fids[id]); if (!b && noteOf[id]) gone.push(noteOf[id]); } } catch (e) { miss.push(fids[id]); } }
    // a list of what is inside, so a restore can check that nothing went missing or got damaged
    out.manifest = { v: 1, notes: (out.meta.notes || []).length, highlights: Array.isArray(out.meta.hls) ? out.meta.hls.length : 0, library: (out.meta.libUser || []).length, books: Object.keys(out.works).length, files: Object.keys(out.files).length, drawings: Object.keys(out.draws).length, margins: Object.keys(out.mb).length, missing: miss.slice(0, 50) };
    keepStorage(); const name = 'verbo-backup-' + (lock ? 'locked-' : '') + new Date().toLocaleDateString('en-CA') + (zipIt ? '.zip' : '.json');
    let file; try {
      if (zipIt) { out.v = 2; for (const id of Object.keys(out.works)) { const w = out.works[id], path = 'books/' + id + '.json'; parts.push(await part(path, new Blob([JSON.stringify(w)], { type: 'application/json' }))); out.works[id] = { title: w.title || '', path: path }; }
        if (lock) { const at2 = {}; parts.forEach(x => { at2[x.real] = x.n; }); [out.files, out.works].forEach(o => Object.keys(o).forEach(id => { o[id].path = at2[o[id].path]; })); }
        parts.unshift(await part('backup.json', new Blob([JSON.stringify(out)], { type: 'application/json' })));
        if (lock) { const b = new Blob([JSON.stringify({ app: 'verbo', kind: 'backup-locked', v: 2, at: at, id: bid, lock: { pass: lock.pass, rec: lock.rec } })]); parts.unshift({ n: 'lock.json', b: b, crc: await crcBlob(b) }); }
        file = zipJoin(parts); }
      else file = lock ? await bkSeal(lock, JSON.stringify(out)) : new Blob([JSON.stringify(out)], { type:'application/json' });
    } catch (e) { this.toast(e && e.big ? 'This backup would be over 4 GB. Nothing was saved. Remove some videos, then try again.' : (lock ? 'Couldn\u2019t lock the backup.' : 'Couldn\u2019t make the backup.') + ' Nothing was saved.'); return; }
    const nn = (out.meta.notes || []).length, nb = Object.keys(out.works).length + (out.meta.libUser || []).filter(x => x && x.file && !out.works[x.id] && out.files[x.id]).length, what = nn + (nn === 1 ? ' note' : ' notes') + (nb ? ', ' + nb + (nb === 1 ? ' book' : ' books') : '');
    const download = () => { const u = URL.createObjectURL(file), a = document.createElement('a'); a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000); };
    // why something is missing, and the note to open for it
    const uniq = Array.from(new Set(miss)), one = miss.length === 1;
    const open = miss.length && gone.length === miss.length ? gone.find(g => !g.trash) : null;
    const whyText = lds => { const lastS = lds ? 'Your last full backup is still from ' + lds + '.' : 'You don\u2019t have a full backup yet.', list = bkJoin(uniq);
      return open ? list.charAt(0).toUpperCase() + list.slice(1) + (one ? ' isn\u2019t' : ' aren\u2019t') + ' on this phone, so ' + (one ? 'it isn\u2019t' : 'they aren\u2019t') + ' in this backup. Open the note to remove ' + (one ? 'it' : 'them') + ' or add ' + (one ? 'it' : 'them') + ' again.' + (lds ? ' ' + lastS : '')
        : list + (one ? ' isn\u2019t' : ' aren\u2019t') + ' in this backup. ' + lastS; };
    const lastFull = () => { let last = ''; try { last = localStorage.getItem('verbo-lastbackup') || ''; } catch (e) {} const ld = last ? new Date(last) : null; return ld && !isNaN(ld) ? ld.toLocaleDateString('en-US', { month: 'long', day: 'numeric' }) : ''; };
    const missT = miss.length + (miss.length === 1 ? ' item' : ' items');
    // only now, once the file has left the app, record the backup and say what happened
    const done = shared => {
    try { localStorage.setItem('verbo-bkfiles', JSON.stringify(Object.keys(out.files).concat(Object.keys(out.draws)))); } catch (e) {}
    if (!miss.length) { try { localStorage.setItem('verbo-lastbackup', at); localStorage.removeItem('verbo-lastbackup-part'); } catch (e) {}
      if (!shared) { this.toast('Saved ' + name + ' (' + what + ')' + (big.length ? '. ' + bigT + ': over 100 MB' : '')); this.setState({ _bk: at }); return; }
      this.setState({ overlay: 'bkres', _bk: at, bkRes: { title: 'Backup sent', rows: [ { k: 'ok', t: 'Saved or shared', s: 'Check that it is where you chose, for example in Files.' } ], pri: 'Done', sec: 'Save another copy', secGo: 'share' } }); return; }
    // something could not be read: keep the last full backup date, and say what is missing
    try { localStorage.setItem('verbo-lastbackup-part', at); } catch (x) {}
    this.setState({ overlay: 'bkres', _bk: at, bkRes: { title: 'Backup is missing ' + missT, rows: [
      { k: 'ok', t: (shared ? 'Sent: ' : 'Saved: ') + what, s: (shared ? '' : 'In ') + name + '.' },
      { k: 'bad', t: 'Couldn\u2019t read ' + missT, s: whyText(lastFull()) } ],
      pri: open ? 'Open note' : 'Try again', priGo: open ? 'note' : 'save', noteId: open && open.id, sec: 'Keep as partial' } });
    };
    // on iPhone and iPad a download only opens a preview, so offer the share sheet instead. It needs its own tap, because building the file takes a while
    const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    let f = null; try { if (ios && navigator.share && navigator.canShare) { const x = new File([file], name, { type: file.type }); if (navigator.canShare({ files: [x] })) f = x; } } catch (e) {}
    if (!f) { download(); done(false); return; }
    const ready = () => this.setState({ overlay: 'bkres', bkRes: { title: 'Your backup is ready', rows: [ { k: 'ok', t: what + (lock ? ' \u00b7 locked' : ''), s: name + '. It is not saved yet.' } ].concat(big.length ? [ { k: 'keep', t: bigT, s: 'Backups leave out videos over 100 MB. Keep the original.' } ] : [], miss.length ? [ { k: 'bad', t: 'Couldn\u2019t read ' + missT, s: whyText(lastFull()) } ] : []), pri: 'Save or share', priGo: 'share', sec: 'Cancel' } });
    this._bkShare = () => navigator.share({ files: [f] }).then(() => done(true), err => {
      if (err && err.name === 'AbortError') { this.setState({ overlay: 'bkres', bkRes: { title: 'Not saved yet', rows: [ { k: 'bad', t: 'You closed the share menu', s: 'Your notes are unchanged. Try again when ready.' } ], pri: 'Save or share', priGo: 'share', sec: 'Close' } }); return; }
      download(); done(false); });
    ready();
  }
  async bkAsk(j, Z, cur0){ let hF, hW; try { hF = await bkKeys('files'); hW = await bkKeys('works'); } catch (e) { return null; }
    const cnt = { photo: 0, video: 0, 'voice note': 0, drawing: 0, book: 0, file: 0 }, bk = new Set((j.meta.libUser || []).filter(x => x && x.file).map(x => x.id)); let size = 0, need = 0, more = 0;
    const add = (k, n, has) => { cnt[k]++; size += n; if (!has) { need += n; more++; } }, bytes = x => x.size || Math.round(String(x.data || '').length * .75);
    for (const id of Object.keys(j.files || {})) { const x = j.files[id]; if (!x) continue; const t = x.type || ''; let has = hF.has(id); if (has) try { const h = await VDB.get('files', id); if (h instanceof Blob && x.size != null && h.size !== x.size) has = false; } catch (e) {} add(bk.has(id) ? 'book' : /^image/.test(t) ? 'photo' : /^video/.test(t) ? 'video' : /^audio/.test(t) ? 'voice note' : 'file', bytes(x), has); }
    for (const id of Object.keys(j.works || {})) { const w = j.works[id]; if (w && !(j.files || {})[id]) add('book', Z ? Z.len(w.path) : JSON.stringify(w).length, hW.has(id)); }
    for (const id of Object.keys(j.draws || {})) add('drawing', JSON.stringify(j.draws[id]).length, hF.has(id));
    if (!more) return null;
    const list = bkJoin(Object.keys(cnt).filter(k => cnt[k]).map(k => cnt[k] + ' ' + k + (cnt[k] === 1 ? '' : 's'))), many = Object.keys(cnt).reduce((a, k) => a + cnt[k], 0) > 1, mb = n => n < 1048576 ? 'Less than 1 MB' : Math.round(n / 1048576).toLocaleString('en-US') + ' MB';
    const have = {}; (Array.isArray(cur0.notes) ? cur0.notes : (this.state.notes || [])).forEach(x => { if (x && x.id != null) have[x.id] = x; }); const nt = (j.meta.notes || []).filter(x => x && x.id != null), at = x => x.updatedAt || x.createdAt || 0, nNew = nt.filter(x => !have[x.id]).length, nUp = nt.filter(x => have[x.id] && at(x) > at(have[x.id])).length;
    let free = null; try { const e = await navigator.storage.estimate(); if (e && e.quota) free = Math.max(0, e.quota - (e.usage || 0)); } catch (e) {} const low = free != null && free < need * 1.1;
    const d = new Date(j.at || NaN), when = isNaN(d) ? '' : 'Backup from ' + d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) + '. ';
    const rows = [{ k: 'in', t: nt.length ? nt.length.toLocaleString('en-US') + (nt.length === 1 ? ' note' : ' notes') : 'Highlights, bookmarks and settings', s: when + (nt.length ? (nNew ? (nNew === nt.length ? (nNew === 1 ? 'It is' : 'All are') : nNew.toLocaleString('en-US') + (nNew === 1 ? ' is' : ' are')) + ' new here' + (nUp ? ', ' + nUp + ' newer than yours' : '') : nUp ? nUp + (nUp === 1 ? ' is' : ' are') + ' newer than yours' : (nt.length === 1 ? 'It is' : 'All are') + ' already here') + '. With highlights, bookmarks and settings.' : '') },
      { k: 'in', t: list, s: mb(size) + (need < size && need ? ', ' + mb(need).replace(/^L/, 'l') + ' not on this phone yet' : '') }];
    if (low) rows.push({ k: 'bad', t: 'This phone may not have room for everything', s: 'About ' + mb(free).replace(/^L/, 'l') + ' is free.' });
    rows.push({ k: 'keep', t: 'Notes only leaves ' + (many ? 'these' : 'this') + ' out', s: 'You can add ' + (many ? 'them' : 'it') + ' later from the same backup, so keep the file. Nothing on this phone is removed.' });
    const all = ['Restore everything', 'ask:all'], few = ['Notes only', 'ask:light'], P = low ? few : all, S = low ? all : few;
    return new Promise(res => this.setState({ overlay: 'bkres', bkRes: { title: 'Restore this backup?', rows: rows, pri: P[0], priGo: P[1], sec: S[0], secGo: S[1] } }, () => { this._bkAsk = res; })); }
  bkAskEnd(a){ const f = this._bkAsk; if (!f || (a === undefined && this.state.overlay === 'bkres')) return; this._bkAsk = null; f(a || ''); if (a) { this.setState({ overlay: null }); this.toast('Restoring. Keep Verbo open.'); } }
  async bkRestore(ev, light, key){ const inp = ev.target, f = inp.files && inp.files[0]; if (!f) return; let stage = 0;
    let Z = null, take = null, sealed = null; try { const h = new Uint8Array(await f.slice(0, 4).arrayBuffer()); if (h[0] === 80 && h[1] === 75) { try { Z = await zipLazy(f); } catch (e) { this.toast('This backup is damaged, or it didn\u2019t finish downloading. Nothing was changed.'); inp.value = ''; return; } if (!Z) { this.toast('This file isn\u2019t a Verbo backup. Nothing was changed.'); inp.value = ''; return; } } } catch (e) {}
    if (!Z && f.size > BIG_BK) { this.toast('This file is over 512 MB, too big to open. Nothing was changed.'); inp.value = ''; return; }
    try {
      let txt = null, j = null; try { if (Z && Z.has('lock.json')) { const lk = JSON.parse(await (await Z.get('lock.json')).text()); if (key) { take = async (n, type) => bkOpenBlob(key, lk.id, n, await Z.get(n), type); sealed = async (n, have) => bkSameSealed(key, lk.id, n, await Z.get(n), have); txt = await (await take('index')).text(); } else j = Object.assign(lk, { _f: f }); } else if (Z) { take = (n, type) => Z.get(n, type); txt = await (await take('backup.json')).text(); } else txt = await f.text(); } catch (e) { this.toast(Z ? 'This backup is damaged, or it didn\u2019t finish downloading. Nothing was changed.' : 'Couldn\u2019t read this file. Nothing was changed.'); inp.value = ''; return; }
      if (!j) try { j = JSON.parse(txt); } catch (e) {} txt = null;
      if (j && j.app === 'verbo' && j.kind === 'backup-locked') { inp.value = '';
        if (+j.v > 2) { this.toast('This backup is from a newer Verbo. Update Verbo, then try again. Nothing was changed.'); return; }
        this._bkLocked = j; this.setState({ encStep: 'unlock', encRec: false, encErr: '', encBusy: false, encFile: f.name || 'This backup', overlay: null }); return; }
      if (j && j.app === 'Verbo' && j.kind === 'backup' && j.data) { this.toast('This backup is from the older Verbo. It can\u2019t be restored here yet. Nothing was changed.'); inp.value = ''; return; }
      if (!j || j.app !== 'verbo' || j.kind !== 'backup' || !j.meta || typeof j.meta !== 'object' || Array.isArray(j.meta)) throw new Error('bad');
      if (+j.v > (Z ? 2 : 1)) { this.toast('This backup is from a newer Verbo. Update Verbo, then try again. Nothing was changed.'); inp.value = ''; return; }
      stage = 1; j.meta = bkClean(j.meta);
      const res = { added: [], kept: [], bad: [] }, tOf = x => (x && (x.updatedAt || x.createdAt)) || 0, cur0 = {}; for (const k of Object.keys(j.meta)) { try { cur0[k] = await VDB.get('meta', k); } catch (e) {} }
      let asked = false; if (!light) { const a = await this.bkAsk(j, Z, cur0); if (a === '') { inp.value = ''; return; } if (a) { asked = true; light = a === 'light'; } }
      // read and check every file first; a file with the same id but different bytes never replaces the one on this phone
      const inF = {}, idMap = {}, vOk = {};
      // the new id for the backup's copy is the same each time this backup is restored, so a note that came first, without its files, finds its file when the rest comes later. Taken already (a drawing changed here since)? Then another one, so nothing is replaced
      const newId = async id => { const n = id + '-b' + crc32(new TextEncoder().encode((j.at || f.size) + '|' + id)).toString(36); let q = 1; try { q = await VDB.get('files', n); } catch (e) {} return q ? id + '-b' + Date.now().toString(36) + Object.keys(idMap).length : n; };
      // without the files: is this the one in the backup? By size and checksum. A locked backup has no checksum to compare, so there the two are read side by side. If the backup's copy can't be read, it can never be restored, so the note keeps the file it has
      const same = async (have, fx) => { if (!(have instanceof Blob) || (fx.size != null && fx.size !== have.size)) return false; if (!Z.has('lock.json')) return await crcBlob(have) === Z.sum(fx.path); try { return await sealed(fx.path, have) !== false; } catch (e) { return true; } };
      for (const id of Object.keys(j.files || {})) { const fx = j.files[id]; if (!fx || !(take ? typeof fx.path === 'string' && /^[\w-]{1,80}$/.test(id) : /^data:/.test(fx.data || ''))) continue; const nm = fx.name || 'a file';
        // without photos and books, a big backup is not read further than its list
        if (take && light) { let q = null; try { q = await VDB.get('files', id); } catch (e) {} let to = id; if (q && await bkWhole(q) && !await same(q, fx)) q = null;
          if (q && await same(q, fx)) { vOk[id] = 1; continue; } if (q) { let tw = null; for (const k of await bkTwins(id)) { try { if (await same(await VDB.get('files', k), fx)) { tw = k; break; } } catch (e) {} } if (tw) { idMap[id] = tw; vOk[id] = 1; continue; } to = idMap[id] = await newId(id); }
          inF[to] = { bl: { type: fx.type || '' }, nm: nm, fx: fx }; continue; }
        let bl = null; try { bl = take ? await take(fx.path, fx.type) : await (await fetch(fx.data)).blob(); } catch (e) {} if (!bl) { res.bad.push({ n: nm, why: 'damaged' }); continue; }
        const sh = !take && fx.sha ? await bkSha(bl) : null; if (fx.sha && sh && fx.sha !== sh) { res.bad.push({ n: nm, why: 'damaged' }); continue; }
        let have = null; try { have = await VDB.get('files', id); } catch (e) {}
        if (have && take && !await bkSame(have, bl) && await bkWhole(have)) have = null;
        if (have) { if (await bkSame(have, bl)) { vOk[id] = 1; continue; } let tw = null; for (const k of await bkTwins(id)) { try { if (await bkSame(await VDB.get('files', k), bl)) { tw = k; break; } } catch (e) {} } if (tw) { idMap[id] = tw; vOk[id] = 1; continue; } idMap[id] = await newId(id); const li = (j.meta.libUser || []).find(x => x && x.id === id); res.kept.push({ n: nm, t: li ? (li.title || nm) : '' }); }
        inF[idMap[id] || id] = { bl: bl, nm: nm, fx: fx }; }
      const inW = {};
      for (const id of Object.keys(j.works || {})) { let w = j.works[id]; if (take) { if (!w || typeof w.path !== 'string') continue; const nm = w.title || 'a book'; if (light) { let q = null; try { q = await VDB.get('works', id); } catch (e) {} if (!q) inW[id] = w; continue; } try { w = JSON.parse(await (await take(w.path)).text()); } catch (e) { res.bad.push({ n: nm, why: 'damaged' }); continue; } }
        if (!w || !Array.isArray(w.secs) || !/^[\w-]{1,64}$/.test(id)) continue; let have = null; try { have = await VDB.get('works', id); } catch (e) {}
        if (have) { const forms = bkForms(w.secs), sameSecs = q => forms.indexOf(JSON.stringify(q || [])) >= 0; if (have.title === w.title && sameSecs(have.secs)) continue; let twin = null; for (const x of (this.state.libUser || [])) { if (!x || String(x.id).indexOf(id + '-b') !== 0) continue; try { const t2 = await VDB.get('works', x.id); if (t2 && sameSecs(t2.secs)) twin = x.id; } catch (e) {} } if (twin) { idMap[id] = twin; continue; } // this version came in with an earlier restore
        idMap[id] = id + '-b' + Date.now().toString(36) + Object.keys(idMap).length; res.kept.push({ n: w.title || 'a book', t: w.title || 'a book' }); }
        inW[idMap[id] || id] = w; }
      // drawings: a different drawing with the same id gets a new id, so neither one replaces the other
      const inD = {};
      for (const id of Object.keys(j.draws || {})) { const st = bkStrokes(j.draws[id]); if (!/^[\w-]{1,64}$/.test(id)) continue; if (!st) { res.bad.push({ n: 'a drawing', why: 'damaged' }); continue; }
        let have = null; try { have = await VDB.get('files', id); } catch (e) {}
        if (have) { if (JSON.stringify(have.strokes) === JSON.stringify(st)) continue; let tw = null; for (const k of await bkTwins(id)) { try { const t2 = await VDB.get('files', k); if (t2 && JSON.stringify(t2.strokes) === JSON.stringify(st)) { tw = k; break; } } catch (e) {} } if (tw) { idMap[id] = tw; continue; } idMap[id] = await newId(id); }
        inD[idMap[id] || id] = st; }
      // point the backup's library list and note links at the new ids
      if (Object.keys(idMap).length) { if (Array.isArray(j.meta.libUser)) j.meta.libUser = j.meta.libUser.map(x => x && idMap[x.id] ? Object.assign({}, x, { id: idMap[x.id], title: (x.title || 'Untitled') + ' (from backup)' }) : x);
        ['notes', 'ntrash'].forEach(k => { if (Array.isArray(j.meta[k])) j.meta[k] = j.meta[k].map(n => n && n.mg ? JSON.parse(JSON.stringify(n).replace(/mbf[\w-]+/g, id => idMap[id] || id)) : n && n.html ? Object.assign({}, n, { html: n.html.replace(/data-file="([^"]+)"/g, (m, id) => idMap[id] ? 'data-file="' + idMap[id] + '"' : m) }) : n); }); }
      const pn = {}; (Array.isArray(cur0.notes) ? cur0.notes : (this.state.notes || [])).forEach(x => { if (x && x.id != null) pn[x.id] = x; }); let nNew = 0, nUpd = 0; (j.meta.notes || []).forEach(x => { if (!x || x.id == null) return; const o = pn[x.id]; if (!o) nNew++; else if (tOf(x) > tOf(o)) nUpd++; });
      const parts = []; if (nNew) parts.push(nNew + (nNew === 1 ? ' new note' : ' new notes')); if (nUpd) parts.push(nUpd + (nUpd === 1 ? ' newer copy of a note' : ' newer copies of notes'));
      const kn = res.kept.length, ask = (parts.length ? 'Add ' + parts.join(' and ') + ' from this backup, with any highlights, bookmarks and settings this phone doesn\u2019t have?' : 'The notes in this backup are already on this phone. Add any highlights, bookmarks and settings this phone doesn\u2019t have?') + (kn ? ' ' + kn + (kn === 1 ? ' file in the backup is different from the one' : ' files in the backup are different from the ones') + ' on this phone: yours ' + (kn === 1 ? 'is' : 'are') + ' kept and the backup\u2019s ' + (kn === 1 ? 'copy is' : 'copies are') + ' added too.' : '') + ' Nothing on this phone is removed. Verbo will reload.';
      // what a light restore leaves out, in words. The same backup adds it later: notes keep their links to the files
      const books = new Set(Object.keys(inW)), cnt = { photo: 0, video: 0, 'voice note': 0, drawing: Object.keys(inD).length, book: 0, file: 0 }; (j.meta.libUser || []).forEach(x => { if (x && inF[x.id]) books.add(x.id); }); cnt.book = books.size;
      Object.keys(inF).forEach(id => { if (books.has(id)) return; const t = inF[id].fx.type || inF[id].bl.type || ''; cnt[/^image/.test(t) ? 'photo' : /^video/.test(t) ? 'video' : /^audio/.test(t) ? 'voice note' : 'file']++; });
      const left = bkJoin(Object.keys(cnt).filter(k => cnt[k]).map(k => cnt[k] + ' ' + k + (cnt[k] === 1 ? '' : 's')));
      if (light) { if (Array.isArray(j.meta.libUser)) j.meta.libUser = j.meta.libUser.filter(x => !(x && books.has(x.id))); [inF, inD, inW].forEach(o => Object.keys(o).forEach(k => { delete o[k]; })); res.kept = []; res.bad = []; }
      else if (!asked && !window.confirm(ask)) { inp.value = ''; return; }
      // get every write ready, then do them as one step (VDB.all): if one can't be saved, or Verbo closes partway, the phone keeps what it had
      const W = [];
      for (const id of Object.keys(inF)) { const x = inF[id]; if (SLICE_BAD && take && !sealed) x.bl = await blobOwn(x.bl); W.push({ st: 'files', k: id, v: x.fx.name ? new File([x.bl], x.fx.name, { type: x.fx.type || x.bl.type }) : x.bl }); }
      for (const id of Object.keys(inD)) W.push({ st: 'files', k: id, v: { strokes: inD[id] } });
      for (const id of Object.keys(inW)) { const w = inW[id]; w.secs = bkSecs(w.secs); if (w.cover && !/^data:image\/[a-z+.-]+;base64,[A-Za-z0-9+\/=]+$/.test(w.cover)) w.cover = null; W.push({ st: 'works', k: id, v: w }); }
      let mbN = {}; for (const k of Object.keys(j.mb && typeof j.mb === 'object' ? j.mb : {})) { if (!MB_KR.test(k)) continue; let inc = null; try { inc = mbCheck(j.mb[k]); } catch (e) {} if (!inc) { res.bad.push({ n: 'a Margin Bible page', why: 'damaged' }); continue; }
        inc.ink.forEach(P => P.forEach(s => { if (s.t === 'md' && idMap[s.f]) s.f = idMap[s.f]; })); W.push({ st: 'meta', k: k, fn: cur => { try { const a = cur ? mbCheck(cur) : null, m = mbJoin(a, inc), n = mbMarks(m), same = !!a && n === mbMarks(a) && (m.wd || '') === (a.wd || ''); mbN[k] = { n: n, same: same }; return same ? undefined : m; } catch (e) { mbN[k] = { bad: 1 }; return undefined; } } }); }
      let seen = {}, nj = { copies: [], older: [], titles: [] }; if (Array.isArray(j.meta.notes)) W.push({ st: 'meta', k: 'bkSeen', fn: cur => { seen = cur && typeof cur === 'object' ? cur : {}; return undefined; } });
      for (const k of Object.keys(j.meta)) W.push({ st: 'meta', k: k, fn: cur => k === 'notes' ? (nj = bkJoinNotes(cur, j.meta[k], seen)).out : bkJoinMeta(cur, j.meta[k]) });
      // after the notes: only what is now the same as in the backup counts as seen
      if (Array.isArray(j.meta.notes)) W.push({ st: 'meta', k: 'bkSeen', fn: () => bkSeenJoin(seen, j.meta.notes, nj.out) });
      const wasLS = () => { const w = {}; Object.keys(j.local || {}).forEach(k => { if (k.indexOf('verbo-') === 0) w[k] = localStorage.getItem(k); }); return w; }; let spare = false, rid = '';
      let noSet = false; const LS = bkLocal(localStorage), local = t => { noSet = false; /* what was here before, written first: if Verbo is closed before the notes are kept, bkMend puts it back. When there is no room for it here, it went into the database (spare). Without either, the restore stops before anything changes */ if (spare) localStorage.setItem('vb-rjp', JSON.stringify({ id: rid, db: 1 })); else localStorage.setItem('vb-rjp', JSON.stringify({ id: rid, was: wasLS() })); const own = ['verbo-read', 'verbo-folders', 'verbo-mem', 'verbo-votdpics', 'verbo-videos'], ks = Object.keys(j.local || {}); own.filter(k => ks.indexOf(k) >= 0).concat(ks.filter(k => own.indexOf(k) < 0)).forEach(k => { if (k.indexOf('verbo-') !== 0 || typeof j.local[k] !== 'string' || k === MB_X) return; let have = null; try { have = localStorage.getItem(k); } catch (e) {}
        if (k === 'verbo-read' && have) { try { const a = JSON.parse(have) || {}, b = JSON.parse(j.local[k]) || {}, DEF = { fs: 18, font: 'Literata', spacing: 'comfortable', vnums: true, red: true, xrMarks: true, pics: true, mbPen: true, nmLk: true, parLk: true };
          a.hl = Object.assign({}, b.hl || {}, a.hl || {}); a.marks = Object.assign({}, b.marks || {}, a.marks || {}); a.hlNames = Object.assign({}, b.hlNames || {}, a.hlNames || {}); a.vtags = Object.assign({}, b.vtags || {}, a.vtags || {}); a.tagList = (Array.isArray(a.tagList) ? a.tagList : []).concat((Array.isArray(b.tagList) ? b.tagList : []).filter(t => !(a.tagList || []).some(x => String(x).toLowerCase() === String(t).toLowerCase()))); if (!Array.isArray(a.hlFav) && Array.isArray(b.hlFav)) a.hlFav = b.hlFav;
          Object.keys(DEF).forEach(f => { if ((a[f] === undefined || a[f] === DEF[f]) && b[f] !== undefined) a[f] = b[f]; });
          if ((!a.book || (a.book === 'John' && +a.ch === 3)) && b.book) { a.book = b.book; a.ch = b.ch; a.v = b.v; }
          LS.put(k, JSON.stringify(a)); } catch (e) { if (bkFull(e)) throw e; } return; }
        if (k === 'verbo-folders' && have) { try { const a = JSON.parse(have) || [], b = JSON.parse(j.local[k]) || []; LS.put(k, JSON.stringify(a.map(x => { const y = x && b.find(f => f && f.id === x.id); return y ? Object.assign({}, y.cv ? { cv: y.cv } : {}, y.bp ? { bp: y.bp } : {}, x) : x; }).concat(b.filter(f => f && f.id && !a.some(x => x.id === f.id))))); } catch (e) { if (bkFull(e)) throw e; } return; }
        if (k === 'verbo-mem' && have) { try { const a = JSON.parse(have) || [], b = JSON.parse(j.local[k]) || []; const m = {}; a.concat(b).forEach(x => { if (x && x.id && (!m[x.id] || (x.up || 0) > (m[x.id].up || 0))) m[x.id] = x; }); LS.put(k, JSON.stringify(Object.values(m))); } catch (e) { if (bkFull(e)) throw e; } return; }
        if (k === 'verbo-votdpics') { try { const a = JSON.parse(have || '[]') || [], b = (JSON.parse(j.local[k]) || []).filter(p => p && p.id && !a.some(x => x.id === p.id) && (inF[idMap[p.id] || p.id] || vOk[p.id])).map(p => idMap[p.id] ? Object.assign({}, p, { id: idMap[p.id] }) : p); LS.put(k, JSON.stringify(a.concat(b).slice(0, 7))); } catch (e) { if (bkFull(e)) throw e; } return; }
        if (k === 'verbo-videos') { try { const a = JSON.parse(have || '[]') || [], b = (JSON.parse(j.local[k]) || []).filter(v => v && v.id && !a.some(x => x.id === v.id)); const ok = b.filter(v => v.k !== 'file' || (inF[idMap[v.id] || v.id] || vOk[v.id])).map(v => idMap[v.id] ? Object.assign({}, v, { id: idMap[v.id] }) : v); LS.put(k, JSON.stringify(a.concat(ok))); } catch (e) { if (bkFull(e)) throw e; } return; }
        if (have == null) { try { LS.put(k, j.local[k]); } catch (e) { if (own.indexOf(k) >= 0) throw e; noSet = true; } } });
        // localStorage reaches the disk later than IndexedDB, up to a minute in Chrome. A second copy goes in with the notes, so a phone that dies meanwhile gets the highlights back (bkMend). The mark is written last: when it is there, the rest is too
        const kept = LS.kept(), id = rid; if (kept.length) { LS.put('vb-rj', id); t.objectStore('meta').put({ id: id, at: Date.now(), kept: kept }, 'bkLs'); } };
      // the whole restore, a second try included, holds the lock: another window can't take away the safety copy meanwhile. Each try makes its own safety copy, with its own name (rid), before anything changes, and it only goes once the notes are kept or everything is put back
      const noP = async () => { try { localStorage.removeItem('vb-rjp'); } catch (e) {} if (spare) await VDB.del('meta', 'bkWas').catch(() => {}); };
      const once = async () => { rid = Date.now().toString(36) + Math.random().toString(36).slice(2, 8); spare = false; const was = wasLS(); try { localStorage.setItem('vb-rjp', JSON.stringify({ id: 'try-' + rid, was: was })); localStorage.removeItem('vb-rjp'); } catch (e) { try { localStorage.removeItem('vb-rjp'); } catch (x) {} await VDB.put('meta', 'bkWas', { id: rid, was: was }); spare = true; }
        try { await VDB.all(W, local); } catch (e) { const left = LS.undo(); if (left.length) { await bkOwe(rid, left, spare); const x = new Error('not put back'); x.owe = left.length; x.full = bkFull(e); throw x; } await noP(); throw e; } await noP(); };
      const go = async () => { try { await once(); } catch (e) { if (e.owe || bkFull(e) || !W.some(w => w.v instanceof Blob)) throw e;
          // some phones cannot store a file as a Blob: try once more with its bytes
          for (const w of W) if (w.v instanceof Blob) w.v = { buf: await w.v.arrayBuffer(), type: w.v.type || '' }; mbN = {}; await once(); } };
      try { await (navigator.locks ? navigator.locks.request('vnext-notes', go) : go()); }
      catch (e) { inp.value = ''; const full = bkFull(e) || !!e.full;
        const o = { overlay: 'bkres', bkRes: { title: 'Backup not restored', rows: [ { k: 'ok', t: 'Nothing was changed', s: 'Your notes, highlights and books are as they were.' }, { k: 'bad', t: full ? 'This phone is out of space' : 'The phone wouldn\u2019t save it', s: full ? 'Free up some space, then restore this backup again.' : 'Close Verbo, open it again, then restore this backup again.' } ], sec: 'Done' } };
        if (e.owe) o.bkRes.rows[0] = { k: 'bad', t: 'Some settings still have to be put back', s: 'Your notes and books are as they were. Verbo puts the rest back the next time it opens.' };
        if (full && left && !light && !e.owe) { this._bkLight = () => this.bkRestore({ target: { files: [f], value: '' } }, true, key); o.bkRes.rows.push({ k: 'keep', t: 'Restore without photos, videos and books', s: 'Your notes, highlights and bookmarks come back now. Add the rest later from the same backup.' }); o.bkRes.pri = 'Restore without them'; o.bkRes.priGo = 'light'; }
        this.setState(o); return; }
      if (noSet) res.bad.push({ n: 'Some settings', why: 'room' });
      let nMb = 0; Object.keys(mbN).forEach(k => { if (mbN[k].bad) { res.bad.push({ n: 'a Margin Bible page', why: 'damaged' }); return; } mbCount(k, mbN[k].n); if (!mbN[k].same) nMb++; });
      // the result is shown after the reload, so the app starts from what is really saved
      const rows = [], bad = res.bad, nf = bad.length;
      rows.push({ k: 'ok', t: parts.length ? 'Added ' + parts.join(' and ') : 'Added what this phone didn\u2019t have', s: 'Nothing on this phone was removed.' });
      { nj.titles.slice(0, 5).forEach(x => rows.push({ k: 'keep', t: 'Kept the title \u201C' + x.on + '\u201D', s: 'The other version of this note was called \u201C' + x.off + '\u201D. The writing is the same.' })); const c = nj.copies.length, q = nj.older.length, t = c && (nj.copies[0].title || 'Untitled note'); if (c) rows.push({ k: 'keep', t: 'Kept both versions of ' + (c === 1 ? '\u201C' + t + '\u201D' : c + ' notes'), s: (c === 1 ? 'It was' : 'They were') + ' changed on both devices. Nothing was lost: one version is in the note, and the other is beside it, marked \u201C(other copy)\u201D.' });
        if (q) rows.push({ k: 'keep', t: 'Kept your newer version of ' + (q === 1 ? '\u201C' + (nj.older[0].title || 'Untitled note') + '\u201D' : q + ' notes'), s: 'The backup has ' + (q === 1 ? 'an older one, so it wasn' : 'older ones, so they weren') + '\u2019t added.' }); }
      if (nMb) rows.push({ k: 'ok', t: 'Added marks to ' + nMb + (nMb === 1 ? ' chapter' : ' chapters') + ' in your Margin Bible', s: 'Marks already here were kept.' });
      if (light && left) rows.push({ k: 'keep', t: 'Left out: ' + left, s: 'Keep this backup file. When your phone has space, restore it again to add ' + (/^1 [a-z ]+$/.test(left) ? 'it.' : 'them.') });
      res.kept.forEach(x => rows.push({ k: 'keep', t: 'Kept your copy of \u201C' + x.n + '\u201D', s: 'The backup has a different file with the same name. ' + (x.t ? 'It was added to your library as \u201C' + x.t + ' (from backup)\u201D' : 'The backup\u2019s copy was kept separately') + ', so you have both.' }));
      bad.forEach(b => rows.push({ k: 'bad', t: b.why === 'room' ? b.n + ' weren\u2019t restored' : '\u201C' + b.n + '\u201D wasn\u2019t restored', s: b.why === 'room' ? 'There was no room for them. Your notes, highlights and books are saved.' : 'This part of the backup file is damaged.' }));
      try { sessionStorage.setItem('vb-bkres', JSON.stringify({ title: nf ? 'Restore finished with ' + nf + (nf === 1 ? ' problem' : ' problems') : 'Backup restored', rows: rows, sec: 'Done' })); } catch (e) {}
      this.toast(nf ? 'Restore finished with ' + nf + (nf === 1 ? ' problem' : ' problems') + '. Reloading' : 'Backup restored. Reloading'); setTimeout(() => location.reload(), 900);
    } catch (e) { this.toast(stage ? 'Couldn\u2019t read this backup. Nothing was changed.' : 'This is not a Verbo backup file'); } inp.value = ''; }
  async alTap(){
    const L = window.VLOCK; if (!L || this._alBusy) return;
    if (L.on()) { if (!window.confirm('Turn off the app lock? Verbo will open without asking.')) return; try { L.disable(); } catch (e) { this.toast('Couldn\u2019t turn it off. Try again.'); return; } this.setState({ alOn: false }); this.toast('App lock is off'); return; }
    if (!this.state.encOn) { this.toast('Set a passphrase first, as your way back in. Then tap Turn on again.'); this.encOpen(); return; }
    this._alBusy = true;
    try { await L.enable(); this.setState({ alOn: true }); this.toast('App lock is on'); }
    catch (e) { this.toast('App lock was not turned on.'); }
    this._alBusy = false;
  }
  encOpen(){ this._encNew = null; this.setState({ encStep: 'set', encErr: '', encBusy: false }); }
  encClose(){ this._encNew = null; this._bkLocked = null; this.setState({ encStep: null, encErr: '', encBusy: false, encRecKey: '' }); }
  async encNext(){
    if (this.state.encBusy) return;
    const val = id => bkPhrase((document.getElementById(id) || {}).value), a = val('vb-enc-1'), b = val('vb-enc-2');
    if (a.length < 12) { this.setState({ encErr: 'Use at least 12 characters. Three or four words work well.' }); return; }
    if (a !== b) { this.setState({ encErr: 'The two passphrases don\u2019t match.' }); return; }
    if (!(window.crypto && crypto.subtle)) { this.setState({ encErr: 'This browser can\u2019t lock files.' }); return; }
    this.setState({ encBusy: true, encErr: '' });
    try { const rec = bkRecNew(), lock = await bkLockNew(a, rec); if (this.state.encStep !== 'set') return; this._encNew = lock; this.setState({ encStep: 'key', encRecKey: rec, encSaved: false, encBusy: false }); }
    catch (e) { this.setState({ encBusy: false, encErr: 'Couldn\u2019t set up the lock. Try again.' }); }
  }
  async encFinish(){
    const lock = this._encNew; if (!lock || !this.state.encSaved) return;
    try { await VDB.put('meta', 'bkLock', lock); const back = await VDB.get('meta', 'bkLock'); await bkSeal(back, 'check'); localStorage.setItem('vblock-on', '1'); }
    catch (e) { this.setState({ encErr: 'This phone couldn\u2019t keep the lock. Backups are not locked.' }); try { await VDB.put('meta', 'bkLock', null); localStorage.removeItem('vblock-on'); } catch (x) {} this.setState({ encOn: false }); return; }
    this.encClose(); this.setState({ encOn: true }); this.toast('Backups are now locked');
  }
  async encOff(){
    if (!window.confirm('Stop locking new backups? Files you already saved stay locked.' + (window.VLOCK && window.VLOCK.on() ? ' This also turns off the app lock.' : ''))) return;
    try { await VDB.put('meta', 'bkLock', null); localStorage.removeItem('vblock-on'); } catch (e) { this.setState({ encErr: 'Couldn\u2019t turn it off. Try again.' }); return; }
    try { if (window.VLOCK) window.VLOCK.disable(); } catch (e) {}
    this.encClose(); this.setState({ encOn: false, alOn: false }); this.toast('New backups won\u2019t be locked');
  }
  async encUnlockGo(){
    const j = this._bkLocked, useRec = !!this.state.encRec, v = (document.getElementById('vb-enc-open') || {}).value; if (!j || this.state.encBusy) return;
    if (!bkPhrase(v)) { this.setState({ encErr: useRec ? 'Type your recovery key.' : 'Type your passphrase.' }); return; }
    this.setState({ encBusy: true, encErr: '' });
    let text, key; try { if (j._f) key = await bkKeyOf(j, v, useRec); else text = await bkOpen(j, v, useRec); }
    catch (e) { this.setState({ encBusy: false, encErr: (e.message === 'damaged' ? 'This backup is damaged.' : useRec ? 'That recovery key doesn\u2019t open this backup.' : 'That passphrase doesn\u2019t open this backup.') + ' Nothing was changed.' }); return; }
    if (this._bkLocked !== j) return;
    this.encClose(); await this.bkRestore({ target: { files: [key ? j._f : new Blob([text])], value: '' } }, false, key);
  }
  async bkMend(){ if (await this.bkUnmend()) return; try { const c = await VDB.get('meta', 'bkLs'); if (!c || !Array.isArray(c.kept)) return; let on = null; try { on = localStorage.getItem('vb-rj'); } catch (e) { return; }
      if (on === c.id) { setTimeout(() => { VDB.get('meta', 'bkLs').then(x => { if (x && x.id === c.id) return VDB.del('meta', 'bkLs'); }).catch(() => {}); }, Math.max(5000, Math.min(600000, c.at + 600000 - Date.now()))); return; }
      this._rdHold = true; const LS = bkLocal(localStorage); try { for (const [k, v] of c.kept) if (/^verbo-/.test(k)) LS.put(k, v); LS.put('vb-rj', c.id); if (localStorage.getItem('vb-rj') !== c.id) throw new Error('not kept'); } catch (e) { LS.undo(); this._rdHold = false; return; }
      location.reload(); } catch (e) {} }
  async bkUnmend(){ let P = null; try { if (!localStorage.getItem('vb-rjp')) return false; } catch (e) { return false; }
    const go = async () => { try { P = JSON.parse(localStorage.getItem('vb-rjp') || 'null'); } catch (e) {} let c = null; const db = !!(P && P.db); if (db) { try { const w = await VDB.get('meta', 'bkWas'); /* kept with the name of its restore; before v358 it had none */ P.was = w && w.was && w.id ? (w.id === P.id ? w.was : null) : w || null; if (P.was && w.now) P.now = w.now; } catch (e) { return false; } } if (P) { try { c = await VDB.get('meta', 'bkLs'); } catch (e) { return false; } } if (P && !P.was && !(c && c.id === P.id)) { /* the safety copy is gone, so nothing can be put back: say so, never pass over it */ localStorage.removeItem('vb-rjp'); this.setState({ overlay: 'bkres', bkRes: { title: 'A restore didn\u2019t finish', rows: [{ k: 'ok', t: 'Your notes are as they were', s: 'Verbo closed before the backup was restored.' }, { k: 'bad', t: 'Some settings may have changed', s: 'A few settings or highlights from the backup may be here already. Restore the backup again to finish.' }], sec: 'Done' } }); return false; }
      if (!P || !P.was || (c && c.id === P.id)) { localStorage.removeItem('vb-rjp'); if (db) VDB.del('meta', 'bkWas').catch(() => {}); return false; }
      let n = 0, owe = []; this._rdHold = true; for (const k of Object.keys(P.was)) { if (k.indexOf('verbo-') !== 0) continue; const v = P.was[k], h = localStorage.getItem(k); if (h === v || (P.now && lsSum(h) !== P.now[k])) continue; try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); n++; } catch (e) { owe.push([k, v, h]); } }
      if (owe.length) { await bkOwe(P.id, owe, db); if (n) location.reload(); else this._rdHold = false; return n > 0; }
      localStorage.removeItem('vb-rjp'); if (db) await VDB.del('meta', 'bkWas').catch(() => {}); if (n) location.reload(); else this._rdHold = false; return n > 0; };
    try { return await (navigator.locks ? navigator.locks.request('vnext-notes', go) : go()); } catch (e) { this._rdHold = false; return false; } }
  bkResShow(){ try { const raw = sessionStorage.getItem('vb-bkres'); if (!raw) return; sessionStorage.removeItem('vb-bkres'); const r = JSON.parse(raw); if (r && r.rows) this.setState({ overlay: 'bkres', bkRes: r }); } catch (e) {} }
  offRetry(){ this._missTold = false; this.setState({ offStuck: false, offMiss: null }); this._offAt = Date.now(); this.offAsk(); }
  initSheets(){ document.addEventListener('focusin', e => { const t = e.target; if (t && t.matches && t.matches('[contenteditable="true"],textarea,.ned-title') && !t.hasAttribute('spellcheck')) t.setAttribute('spellcheck', 'true'); }, true); this.shWire(); this.chipWire(); let d = null;
    const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ease = 'transform .32s cubic-bezier(.32,.72,0,1),height .32s cubic-bezier(.32,.72,0,1)';
    const paint = () => { if (!d) return; d.raf = 0; const h = d.h0 - d.dy;
      d.el.style.height = Math.max(d.min, Math.min(d.max, h)) + 'px';
      d.el.style.transform = h < d.min ? `translateY(${d.min - h}px)` : h > d.max ? `translateY(${-Math.sqrt(h - d.max)}px)` : 'none'; };
    document.addEventListener('pointerdown', e => { const el = e.target.closest('.sheet'); if (!el || el.classList.contains('stfp') || e.target.closest('input,textarea')) return;
      const r = el.getBoundingClientRect(), z = r.height / el.offsetHeight || 1; if ((e.clientY - r.top) / z > 96) return;
      const P = el.parentElement.clientHeight, h0 = el.offsetHeight;
      el.dataset.base = el.dataset.base || h0;
      d = {el, z, h0, y0:e.clientY, x0:e.clientX, dy:0, ly:e.clientY, t:e.timeStamp, v:0, on:false, raf:0, max:P*0.96, min:Math.min(+el.dataset.base, P*0.5)}; });
    document.addEventListener('pointermove', e => { if (!d) return; const dy = (e.clientY - d.y0) / d.z;
      if (!d.on) { const dx = Math.abs(e.clientX - d.x0) / d.z; if (dx > 8 && dx > Math.abs(dy)) { d = null; return; } if (Math.abs(dy) < 6) return;
        d.on = true; Object.assign(d.el.style, {transition:'none', maxHeight:'96%', height:d.h0+'px'}); }
      d.v = (e.clientY - d.ly) / d.z / Math.max(1, e.timeStamp - d.t); d.ly = e.clientY; d.t = e.timeStamp; d.dy = dy;
      if (!d.raf) d.raf = requestAnimationFrame(paint); });
    document.addEventListener('touchmove', e => { if (d && e.cancelable) e.preventDefault(); }, {passive:false});
    const end = () => { const m = d; d = null; if (!m || !m.on) return; cancelAnimationFrame(m.raf);
      const eat = ev => { ev.stopPropagation(); ev.preventDefault(); }; window.addEventListener('click', eat, true); setTimeout(() => window.removeEventListener('click', eat, true), 60);
      const aim = m.h0 - m.dy - Math.max(-3, Math.min(3, m.v)) * 180, snaps = [0, m.min, +m.el.dataset.base, m.max];
      const to = snaps.reduce((a, b) => Math.abs(b - aim) < Math.abs(a - aim) ? b : a);
      m.el.style.transition = calm() ? 'none' : ease;
      if (to === 0) { m.el.style.transform = 'translateY(100%)'; setTimeout(() => { this.setState({overlay:null}); if (this.state.encStep) this.encClose(); setTimeout(() => { if (m.el.isConnected && !m.el.closest('.srgh')) { const b = m.el.querySelector('.sh-head [aria-label="Close"]'); if (b) b.click(); } }, 30); }, calm() ? 0 : 280); }
      else { m.el.style.height = to + 'px'; m.el.style.transform = 'none'; } };
    document.addEventListener('pointerup', end); document.addEventListener('pointercancel', end);
  }
  toastMs(m){ return Math.max(2400, Math.min(8000, 1000 + String(m || '').length * 65)); }
  toastHap(m){ m = String(m || ''); const bad = /^(Could ?n.t|Could not|Not (enough|deleted)|That file (is not|could not)|Saved reading plans could)|couldn.t be saved|out of space|did(n.t| not) (finish|start|save|play|load)|was not (added|turned)|stopped partway/i.test(m), ok = !bad && /^(Saved|Added|Bookmarked|Highlighted|Tagged|Copied|Moved|Updated|Backup restored|Marked as read|Note restored|Recovery key copied|Coordinates copied|Today.s reading is done|App lock is on|Backups are now locked|Everything is saved)\b|(is saved|was added|were added)\b/.test(m); if (bad) this.hap('err'); else if (ok && Date.now() - (this._hapT || 0) > 350) this.hap('done'); }
  toast(msg){ clearTimeout(this._toastT); this.setState({toast:msg, toastAct:null}); if (msg) this.toastHap(msg); this._toastT = setTimeout(() => this.setState({toast:null}), this.toastMs(msg)); }
  shWire(){ const Q = '.sheet,.drawer', is = n => n.nodeType === 1 && n.classList.contains('srgh') === false && n.matches(Q);
    document.addEventListener('scroll', e => { const t = e.target, S = t.closest && t.closest(Q); if (S) { t._st = [t.scrollTop, t.scrollLeft]; (S._sc = S._sc || new Set()).add(t); } }, { capture: true, passive: true });
    // typing starts at once in some drawers: the drawer is then put in place first, so the phone doesn't scroll to find the cursor
    document.addEventListener('focusin', e => { const S = e.target.closest && e.target.matches('input,textarea,[contenteditable]') && e.target.closest(Q); if (S && S.getAnimations) S.getAnimations().forEach(a => { if (a.animationName) a.finish(); }); }, true);
    new MutationObserver(L => { let out = null, add = null; for (const m of L) { for (const n of m.removedNodes) if (is(n) && !n._gone) out = { n: n, at: m.target }; for (const n of m.addedNodes) if (is(n) && n.isConnected && !n._gone) add = n; } if (!out || out.n.isConnected || !out.at.isConnected) return;
      const now = Date.now(); if (this.mvCalm() || out.n._dk || now - (this._nvAt || 0) < 120 || now - (this._srSk || 0) < 400) return; const n = out.n, off = /translate[XY]\(-?100%\)/.test(n.style.transform); if (off) return;
      n._gone = 1; const C = document.createElement('div'), sc = document.createElement('div'), T = { duration: 240, easing: 'cubic-bezier(.32,.72,0,1)', fill: 'both' }; C.className = 'srgh'; C.inert = true; C.setAttribute('aria-hidden', 'true'); C.style.cssText = 'position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:' + (add ? 58 : 74);
      n.querySelectorAll('iframe').forEach(x => x.remove()); [n].concat(Array.from(n.querySelectorAll('[id],[role],[aria-label],[data-v],[data-sw]'))).forEach(y => ['id', 'role', 'aria-label', 'aria-modal', 'data-v', 'data-sw'].forEach(z => y.removeAttribute(z))); n.style.animation = 'none'; n.style.transition = 'none';
      if (!add && !document.querySelector('.vb .scrim')) { sc.style.cssText = 'position:absolute;inset:0;background:rgba(0,0,0,.42)'; C.appendChild(sc); } C.appendChild(n); out.at.appendChild(C); (n._sc || []).forEach(x => { x.scrollTop = x._st[0]; x.scrollLeft = x._st[1]; });
      if (add) { if (!add.style.animation) add.style.animation = 'vbfade .16s ease-out'; n.animate([{ opacity: 1 }, { opacity: 1, offset: .6 }, { opacity: 0 }], T); }
      else { const t0 = n.style.transform || 'none'; n.animate([{ transform: t0 }, { transform: n.matches('.drawer') ? 'translateX(-104%)' : 'translateY(104%)' }], T); sc.animate([{ opacity: 1 }, { opacity: 0 }], T); }
      setTimeout(() => C.remove(), 250); }).observe(document.querySelector('.vb') || document.body, { childList: true, subtree: true }); }
  slideNav(dir){ this._nvAt = Date.now(); if (this._nv) { this._nv.dir = dir; return; } const up = !!this._navUp; this._navUp = 0; if (this.mvCalm()) return; const vb = document.querySelector('.vb'); if (!vb) return; if (this._nvEnd) this._nvEnd();
    const kids = () => { const all = Array.from(vb.children).filter(e => e.offsetHeight && !(WD.m === 'l' && e.matches('.rnav')) && !e.matches('style,svg,script,.updbar,[role="status"],.navcopy,.srtop.off,.srgh,.vrad,.vsel')), pg = all.filter(e => e.matches('.page')).pop(); return pg ? all.filter(e => e === pg || e.matches('.scrim,.sheet,.drawer')) : all; };
    const old = kids(), S = '.scroll,.pbody,.rscroll,.sbody,.tabbar,.chips,.cmpsc,.sptop,.spbot,.uhtml', C = document.createElement('div'); C.className = 'navcopy'; C.setAttribute('aria-hidden', 'true'); C.inert = true; const tops = [];
    if (old.reduce((n, e) => n + e.getElementsByTagName('*').length, 0) < 7000) old.forEach(e => { const c = e.cloneNode(true); this.cpThin(e, c); const a = [e].concat(Array.from(e.querySelectorAll(S))), b = [c].concat(Array.from(c.querySelectorAll(S))); a.forEach((x, i) => { if (x.scrollTop || x.scrollLeft) tops.push([b[i], x.scrollTop, x.scrollLeft]); });
      const q = c.querySelectorAll('canvas'); e.querySelectorAll('canvas').forEach((x, i) => { try { q[i].getContext('2d').drawImage(x, 0, 0); } catch (z) {} }); c.querySelectorAll('iframe,video').forEach(y => y.remove()); [c].concat(Array.from(c.querySelectorAll('[data-v],[data-bk],[role="dialog"],[aria-label]'))).forEach(y => ['data-v', 'data-bk', 'role', 'aria-label'].forEach(z => y.removeAttribute(z))); c.style.animation = 'none'; C.appendChild(c); });
    const nv = this._nv = { dir: dir }, bg = getComputedStyle(vb).getPropertyValue('--bg').trim();
    requestAnimationFrame(() => { this._nv = null; if (!vb.isConnected) return; const now = kids(), page = now.some(e => e.matches('.page')), fwd = nv.dir > 0; if (!page) now.splice(0, now.length, ...now.filter(e => !e.matches('.rnav')));
      const nc = C.querySelector(':scope>.rnav'); if (nc && !(fwd && page)) nc.remove(); vb.style.isolation = 'isolate'; C.style.zIndex = fwd ? (page ? 39 : -1) : 70; C.style.background = C.querySelector(':scope>.page') ? bg : 'none'; if (!fwd && !C.querySelector(':scope>.page')) C.style.bottom = (e => e && WD.m !== 'l' ? e.offsetHeight : 0)(vb.querySelector(':scope>.rnav')) + 'px'; vb.appendChild(C); tops.forEach(t => { t[0].scrollTop = t[1]; t[0].scrollLeft = t[2]; });
      const T = { duration: 320, easing: 'cubic-bezier(.32,.72,0,1)', fill: 'both' }, big = e => e.offsetHeight > vb.clientHeight * .5 && !e.matches('.scrim,.sheet,.drawer'), A = []; const W = vb.clientWidth, f = (x, e) => Object.assign({ transform: 'translateX(' + x + 'px)' }, e ? Object.assign({ opacity: 1 }, big(e) ? { backgroundColor: bg } : {}) : {});
      const V = vb.clientHeight, g = (y, e) => Object.assign(f(0, e), { transform: 'translateY(' + y + 'px)' });
      if (up && fwd && page) now.forEach(e => A.push(e.animate([g(V, e), g(0, e)], T))); else if (up && !fwd) A.push(C.animate([g(0), g(V)], T));
      else { now.forEach(e => A.push(e.animate(fwd ? [f(W, e), f(0, e)] : [f(-.28 * W, e), f(0, e)], T))); A.push(C.animate(fwd ? [f(0), f(-.28 * W)] : [f(0), f(W)], T)); }
      const end = () => { if (this._nvEnd !== end) return; this._nvEnd = null; A.forEach(a => { try { a.cancel(); } catch (z) {} }); C.remove(); vb.style.isolation = ''; now.forEach(e => { if (e.matches('.page')) e.style.animation = 'none'; }); }; this._nvEnd = end; setTimeout(end, 330); }); }
  ovGo(run){ if (this.state.overlay !== 'menu') { run(); return; } this.stMove(1, () => { run(); this.setState({ ovFrom: 'menu' }); }, true); }
  ovBack(){ this.stMove(-1, () => this.setState({ overlay: 'menu', ovFrom: null }), true); }
  tsSteps(){ return [.92, 1, 1.15, 1.3, 1.5, 1.75, 2]; }
  tsCan(){ try { return navigator.maxTouchPoints > 1 && CSS.supports('font', '-apple-system-body'); } catch (e) { return false; } }
  tsPhone(){ const e = document.createElement('i'); e.style.cssText = 'position:absolute;visibility:hidden;font:-apple-system-body'; document.body.appendChild(e); const x = parseFloat(getComputedStyle(e).fontSize) || 17; e.remove(); return Math.max(.85, Math.min(2, x / 17)); }
  tsNow(){ const d = this.dsGet(); return d.tsPh && this.tsCan() ? this.tsPhone() : Math.max(.85, Math.min(2, +d.ts || 1)); }
  tsTick(){ const v = this.tsNow(); if (v === this._tsV) return; const was = this._tsV; this._tsV = v; const h = document.documentElement; if (v === 1) { h.style.removeProperty('--ts0'); h.style.removeProperty('--tb0'); h.removeAttribute('data-ts'); } else { h.style.setProperty('--ts0', v); h.style.setProperty('--tb0', 1 + (v - 1) / 2); h.setAttribute('data-ts', v >= 1.45 ? 'xl' : v >= 1.25 ? 'l' : v > 1 ? 'm' : 's'); } if (was !== undefined) this.setState({ dsAt: Date.now() }); }
  dsGet(){ if (this._ds) return this._ds; const d = Object.assign({ auto: false, day: '', night: 'dark', from: '18:00', to: '06:00', b: 100, dim: false }, this.lsGet('verbo-disp') || {}), t = this.state.theme; if (!THEMES[d.day]) d.day = t === 'dark' ? 'eink' : t; if (!THEMES[d.night]) d.night = 'dark'; if (!(d.b >= 30 && d.b <= 100)) d.b = 100; if (!(d.ts >= .85 && d.ts <= 2)) d.ts = 1; return this._ds = d; }
  dsSet(x){ this._ds = Object.assign({}, this.dsGet(), x); try { localStorage.setItem('verbo-disp', JSON.stringify(this._ds)); } catch (e) {} this.setState({ dsAt: Date.now() }); this.dsTick(); this.tsTick(); }
  dsPhone(){ if (this._dsMq === undefined) { this._dsMq = null; try { const q = this._dsMq = window.matchMedia('(prefers-color-scheme: dark)'), f = () => { this.dsTick(); this.setState({ dsAt: Date.now() }); }; if (q.addEventListener) q.addEventListener('change', f); else if (q.addListener) q.addListener(f); } catch (e) {} } return !!(this._dsMq && this._dsMq.matches); }
  dsNightNow(){ return this.dsGet().by === 'phone' ? this.dsPhone() : this.dsClock(); }
  dsClock(){ const d = this.dsGet(), m = t => { const p = String(t).split(':'); return +p[0] * 60 + +p[1]; }, n = new Date(), x = n.getHours() * 60 + n.getMinutes(), a = m(d.from), b = m(d.to); return a === b ? false : a < b ? x >= a && x < b : x >= a || x < b; }
  dsTheme(t){ try { localStorage.setItem('verbo-theme', t); } catch (e) {} const d = this.dsGet(); this.setState({ theme: t }); if (d.auto) this.dsSet(this.dsNightNow() ? { night: t } : { day: t }); else if (t !== 'dark') this.dsSet({ day: t }); }
  dsTick(){ const d = this.dsGet(), nt = this.dsNightNow(), want = nt ? d.night : d.day; if (d.auto && THEMES[want] && this.state.theme !== want) { try { localStorage.setItem('verbo-theme', want); } catch (e) {} this.setState({ theme: want }); }
    const b = d.b / 100 * (d.dim && this.dsClock() ? .8 : 1), o = Math.min(.7, 1 - b); let e = document.getElementById('vb-dim'); if (!e && o > .001) { e = document.createElement('div'); e.id = 'vb-dim'; e.setAttribute('aria-hidden', 'true'); document.body.appendChild(e); } if (e) e.style.opacity = String(o); o_: { const v = o > .001 ? o : 0; if (this._dmO === v) break o_; this._dmO = v; this.stripSet(); } }
  mvCalm(){ return this._noMv || document.hidden || matchMedia('(prefers-reduced-motion: reduce)').matches; }
  chipSee(list, soft){ const q = Array.from(list.querySelectorAll('button')).find(b => b.getAttribute('aria-pressed') === 'true' || b.getAttribute('aria-selected') === 'true'); if (!q || list.scrollWidth <= list.clientWidth + 2) return; const l = list.getBoundingClientRect(), b = q.getBoundingClientRect(), z = l.width / list.offsetWidth || 1, x = Math.max(0, Math.min(list.scrollWidth - list.clientWidth, list.scrollLeft + (b.left - l.left) / z - (list.clientWidth - q.offsetWidth) / 2)); if (Math.abs(x - list.scrollLeft) < 3) return; if (soft) list.scrollTo({ left: x, behavior: 'smooth' }); else { list.style.scrollBehavior = 'auto'; list.scrollLeft = x; list.style.scrollBehavior = ''; } }
  chipWire(){ const seen = new WeakMap(), look = () => document.querySelectorAll('.vb .chips').forEach(l => { if (l.closest('.srgh,.navcopy') || !l.offsetWidth) return; const q = l.querySelector('[aria-pressed="true"],[aria-selected="true"]'), k = q ? q.textContent : ''; if (seen.get(l) === k) return; seen.set(l, k); if (Date.now() - (l._tap || 0) > 500) this.chipSee(l); }); let t = 0; new MutationObserver(L => { if (!t && L.some(m => m.addedNodes.length)) t = requestAnimationFrame(() => { t = 0; look(); }); }).observe(document.querySelector('.vb') || document.body, { childList: true, subtree: true }); look(); document.addEventListener('click', e => { const l = e.target.closest && e.target.closest('.chips'); if (l) l._tap = Date.now(); if (l) setTimeout(() => { if (l.isConnected) this.chipSee(l, !this.mvCalm()); }, 40); }); }
  licOpen(t, f){ const q = String(f).split('#'); fetch('./' + q[0]).then(r => r.ok ? r.text() : Promise.reject(r.status)).then(x => { if (q[1]) x = (x.split(/^=== /m).find(p => p.indexOf(q[1] + '\n') === 0) || '').slice(q[1].length); this.sayBox(q[1] || t, x.split(/\n\s*\n/).map(p => p.replace(/\s*\n\s*/g, ' ').trim()).filter(Boolean)); }).catch(() => this.toast('Couldn\u2019t open the licence. Try again with internet.')); }
  sayBox(t, l){ this.setState({ overlay: 'say', say: { t: t, l: l } }); }
  cpThin(e, c){ const A = e.querySelectorAll('.rinf .verse'), Q = c.querySelectorAll('.verse'); if (!A.length || A.length !== Q.length) return; const lim = innerHeight + 60; Array.from(A).map(x => x.getBoundingClientRect()).forEach((r, i) => { if (r.bottom > -60 && r.top < lim || !r.height || getComputedStyle(A[i]).display !== 'block') return; const q = Q[i]; q.replaceChildren(); q.style.boxSizing = 'border-box'; q.style.height = r.height + 'px'; }); }
  stMove(dir, run, menu){ const vis = () => Array.from(document.querySelectorAll(menu ? '.sheet[role="dialog"],.drawer' : '.sheet[role="dialog"]')).filter(e => e.offsetHeight).pop(), old = vis(), sb = e => e && e.querySelector('.sbody'), inStudy = this.state.overlay === 'study';
    if (dir > 0 && !menu) { const t = sb(old) ? sb(old).scrollTop : 0; if (inStudy) { this._stTop = t; this._lkTops = []; } else (this._lkTops = this._lkTops || []).push(t); }
    if (this._stEnd) this._stEnd(); let c = null; const calm = this.mvCalm() || !old || old.getElementsByTagName('*').length > 2600;
    if (!calm) { c = old.cloneNode(true); ['role', 'aria-label'].forEach(k => c.removeAttribute(k)); c.setAttribute('aria-hidden', 'true'); c.inert = true; [c].concat(Array.from(c.querySelectorAll('[id],[data-v],[data-bk]'))).forEach(y => { y.removeAttribute('id'); y.removeAttribute('data-v'); y.removeAttribute('data-bk'); });
      const b = c.querySelectorAll('canvas'); old.querySelectorAll('canvas').forEach((q, i) => { try { b[i].getContext('2d').drawImage(q, 0, 0); } catch (e) {} }); Object.assign(c.style, { animation: 'none', transform: 'none', transition: 'none', height: old.offsetHeight + 'px', pointerEvents: 'none', zIndex: dir > 0 ? 59 : 61 }); }
    const S = '.sbody,.tabbar,.wstabs,.vtxt span', tops = calm ? [] : Array.from(old.querySelectorAll(S)).map(x => [x.scrollTop, x.scrollLeft]), host = old && old.parentElement;
    run(); const back = dir < 0 && !menu && (this._lkTops || []).length ? this._lkTops.pop() : 0;
    requestAnimationFrame(() => { const now = vis(); if (!now) return; if (now.getAttribute('aria-label') !== 'Study' && sb(now)) sb(now).scrollTop = back; now.style.animation = 'none'; if (calm || !host.isConnected) return;
      host.appendChild(c); c.querySelectorAll(S).forEach((x, i) => { if (tops[i]) { x.scrollTop = tops[i][0]; x.scrollLeft = tops[i][1]; } });
      const T = { duration: 320, easing: 'cubic-bezier(.32,.72,0,1)', fill: 'both' }, under = menu ? [{ transform: 'none' }, { transform: 'translateX(-100%)' }] : [{ transform: 'none', filter: 'none' }, { transform: 'translateX(-28%)', filter: 'brightness(.9)' }], over = [{ transform: 'translateX(100%)' }, { transform: 'none' }], A = dir > 0 ? [c.animate(under, T), now.animate(over, T)] : [c.animate(over.slice().reverse(), T), now.animate(under.slice().reverse(), T)];
      const end = () => { if (this._stEnd !== end) return; this._stEnd = null; A.forEach(a => { try { a.cancel(); } catch (e) {} }); c.remove(); }; this._stEnd = end; setTimeout(end, 330); }); }
  hap(kind){
    try {
      if (this.state.hap === false || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      this._hapT = Date.now(); const two = kind === 'jump' || kind === 'err', pat = kind === 'done' ? [10, 60, 18] : kind === 'err' ? [22, 50, 22, 50, 22] : kind === 'jump' ? [18, 40, 18] : kind === 'snap' ? 14 : kind === 'soft' ? 8 : 10;
      if (navigator.vibrate) { navigator.vibrate(pat); return; }
      // on iPhones the tap is felt through a hidden switch, and tapping it takes the cursor (and the keyboard) away from what is being typed in
      { const f = document.activeElement; if (f && (f.isContentEditable || f.nodeName === 'TEXTAREA' || (f.nodeName === 'INPUT' && !/^(checkbox|radio|range|button|file|color)$/.test(f.type)))) return; }
      let l = this._hapEl;
      if (!l) { l = this._hapEl = document.createElement('label'); l.setAttribute('aria-hidden', 'true'); l.style.cssText = 'position:fixed;left:-99px;top:-99px;width:1px;height:1px;opacity:0;pointer-events:none'; const i = document.createElement('input'); i.type = 'checkbox'; i.setAttribute('switch', ''); i.tabIndex = -1; l.appendChild(i); document.body.appendChild(l); }
      l.click(); if (two) setTimeout(() => { try { l.click(); } catch (e) {} }, kind === 'err' ? 110 : 60);
    } catch (e) {}
  }
  vpAll(){ const a = this.lsGet('verbo-votdpics'); return Array.isArray(a) ? a.filter(p => p && /^[\w-]{1,64}$/.test(p.id || '')) : []; }
  copyText(t, msg){
    const ok = () => this.toast(msg || 'Copied');
    const fb = () => { try { const ta = document.createElement('textarea'); ta.value = t; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0'; document.body.appendChild(ta); ta.select(); const r = document.execCommand('copy'); document.body.removeChild(ta); if (r) ok(); else this.toast('Could not copy. Select the text and copy it yourself.'); } catch (e) { this.toast('Could not copy'); } };
    try { if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(t).then(ok, fb); return; } } catch (e) {}
    fb();
  }
  offScan(){
    if ('caches' in window && !this._offOld) { this._offOld = 1; this.offOld().then(() => this.offScan()); }
    if (!('caches' in window)) { if (!this.state.offHave) this.setState({ offHave: {} }); return Promise.resolve(); }
    const out = {}; setTimeout(() => { if (!this.state.offHave) this.setState({ offHave: {} }); }, 10000);
    return caches.keys().then(ks => Promise.all(ks.filter(k => k.indexOf('verbo-v3-') === 0).map(k => caches.open(k).then(c => c.keys())))).then(a => { const got = new Set(); a.forEach(l => l.forEach(r => got.add(r.url.split('?')[0]))); OFFS.concat(OFFX).forEach(o => { if (!o.builtin) out[o.id] = offUrls(o).filter(u => got.has(u)).length; }); })
      .then(() => { this.setState({ offHave: out }); })
      .then(() => (navigator.storage && navigator.storage.estimate ? navigator.storage.estimate().then(e => this.setState({ offUse: e && e.usage ? e.usage : 0 })) : 0)).catch(() => {}).then(() => { if (!this.state.offHave) this.setState({ offHave: {} }); });
  }
  async offCache(){ try { const k = (await caches.keys()).filter(x => x.indexOf('verbo-v3-data-') === 0).sort().pop(); return caches.open(k || 'verbo-v3-data-v5'); } catch (e) { return null; } }
  async offSaveAll(ids, cls){ const no = []; if (cls.length && navigator.onLine === false) { this.toast('You\u2019re offline. Connect to the internet, then try again.'); return; } for (const id of cls) { let ok = false; await this.clsGet(id, () => { ok = true; }); if (!ok) no.push((PRELOAD.find(b => b.id === id) || {}).title); } await this.offSave(ids, no); }
  async offSave(ids, no){
    if (this.state.offGet) { this.toast('Still saving ' + ((offOf(this.state.offGet.ids[0]) || {}).name || 'something else') + '. Try again when it\u2019s done.'); return; } if (!('caches' in window)) { this.toast('This browser can\u2019t keep files for offline'); return; }
    const c = await this.offCache(); if (!c) { this.toast('Could not open the offline copy'); return; }
    const sets = OFFS.concat(OFFX).filter(o => ids.indexOf(o.id) >= 0 && !o.builtin); let urls = [];
    for (const o of sets) for (const u of offPlus(o)) { if (!(await caches.match(u))) urls.push(u); }
    const total = urls.length; let done = 0, bad = 0, full = false; keepStorage(); this.setState({ offGet: { ids: ids, done: 0, total: total } });
    const one = async u => { try { const r = await fetch(u, { cache: 'no-cache' }); if (r.ok && !r.redirected) await c.put(u, r); else bad++; } catch (e) { bad++; if (bkFull(e)) full = true; } done++; if (done % 4 === 0 || done === total) this.setState({ offGet: { ids: ids, done: done, total: total } }); };
    let i = 0; const lane = async () => { while (i < urls.length) { const u = urls[i++]; if (full || navigator.onLine === false) { bad++; done++; continue; } await one(u); } };
    await Promise.all([lane(), lane(), lane(), lane()]);
    ids.forEach(id => { const v = String(id).toUpperCase(); if (TL_VERS[v]) { try { xdGet(BKN[v] ? 'data/names2.json' : 'data/names1.json'); } catch (e) {} } }); // the names to tap, for reading offline
    this.setState({ offGet: null }); await this.offScan();
    if (bad) this.toast(full ? 'This phone is out of space. Free some space, then tap Save again.' : navigator.onLine === false ? 'You\u2019re offline. Connect to finish saving.' : bad === total ? 'Verbo couldn\u2019t reach its files just now. Try again in a minute.' : 'Some files didn\u2019t save. Tap Save to try again.');
    else if (no && no.length) this.toast(bkJoin(no) + ' couldn\u2019t be saved. Tap Save to try again.');
    else this.toast(sets.length === 1 && !no ? sets[0].name + ' is saved on this phone' : 'Everything is saved on this phone');
  }
  async offRemove(id){
    const o = OFFS.concat(OFFX.filter(x => x.g)).find(x => x.id === id); if (!o || o.keep || o.builtin) return;
    try { const ks = (await caches.keys()).filter(x => x.indexOf('verbo-v3-data-') === 0); for (const k of ks) { const c = await caches.open(k); for (const u of offPlus(o)) await c.delete(u); } } catch (e) {}
    if (o.dir) { try { const v = o.dir.toUpperCase(); D.books.forEach(b => { delete DL.ok[v + '|' + b[0]]; }); } catch (e) {} }
    await this.offScan(); this.toast('Removed ' + o.name + ' from this phone');
  }
  extraOff(R){
    const s = this.state, t0 = s.stack.length ? s.stack[s.stack.length - 1] : null, top = t0 && typeof t0 === 'object' ? t0.page : t0;
    if (top === 'offline') { if (!this._offScanned) { this._offScanned = true; setTimeout(() => { this.offScan(); this.storeState(false); }, 0); } } else this._offScanned = false;
    const chk = !s.offHave, have = s.offHave || {}, G = s.offGet, mbf = x => x >= 10 ? Math.round(x) + ' MB' : (Math.round(x * 10) / 10) + ' MB';
    const row = o => {
      if (o.builtin) return { name: o.name, sub: o.builtin, notFailed: true, saved: false, canSave: false, busy: false, canRm: false, inapp: true, pctW: '0%' };
      const n = offUrls(o).length, h = have[o.id] || 0, full = h >= n, busy = !!(G && G.ids.indexOf(o.id) >= 0), part = h > 0 && !full;
      return { name: o.name, sub: chk ? 'Checking\u2026' : busy ? 'Saving\u2026 ' + (G.total ? Math.round(G.done / G.total * 100) : 0) + '%' : full ? (o.keep ? 'Saved \u00B7 always kept so Verbo opens offline' : 'Saved \u00B7 ' + mbf(o.mb)) : (s.offMiss && s.offMiss[o.dir] && !s.offReady) ? h + ' of ' + n + ' saved \u00B7 couldn\u2019t download' : part ? (o.files ? 'Partly saved' : h + ' of ' + n + ' saved') + ' \u00B7 ' + mbf(o.mb) : mbf(o.mb),
        failed: !!(s.offMiss && s.offMiss[o.dir] && !s.offReady && !busy), notFailed: !(s.offMiss && s.offMiss[o.dir] && !s.offReady && !busy), saveLbl: (s.offMiss && s.offMiss[o.dir] && !s.offReady) ? 'Try again' : 'Save',
        saved: full && !busy, canSave: !chk && !full && !busy && !G, busy: busy, canRm: full && !o.keep && !busy && !G, inapp: false, pctW: busy && G.total ? Math.round(G.done / G.total * 100) + '%' : '0%',
        saveA: 'Save ' + o.name, rmA: 'Remove ' + o.name + ' from this phone', save: () => this.offSave([o.id]), rm: () => this.offRemove(o.id) };
    };
    const ALL = OFFS.concat(OFFX.filter(o => o.g)), cHas = b => (s.libUser || []).some(x => x.id === b.id), cRow = b => { const on = cHas(b), busy = s.clsG === b.id, pc = busy && s.libImp && s.libImp.total ? Math.round(s.libImp.done * 100 / s.libImp.total) : 0; return { wait: false, name: b.title, sub: 'Saving\u2026' + (pc ? ' ' + pc + '%' : ''), sw: '', tick: on, notick: !on, warn: false, note: busy, busy: busy, pctW: pc + '%', sz: busy || !b.mb ? '' : mbf(b.mb), canRm2: false, rmA: '', rm: null, canSave: !on && !s.clsG && !G, saveLbl: 'Save', saveA: 'Save ' + b.title, save: () => this.clsGet(b.id) }; }, CL = PRELOAD.filter(b => b.dl || cHas(b));
    R.offGroups = ['Bibles', 'Commentaries', 'Dictionaries', 'Tools'].map(g => ({ name: g, rows: ALL.filter(o => o.g === g).sort((a, b) => libAt(a) - libAt(b)).map(o => { const x = row(o), fail = x.failed, half = !chk && !x.saved && !x.busy && !x.inapp && (have[o.id] || 0) > 0; return Object.assign(x, { sw: x.canRm ? 'o:' + o.id : '', tick: x.saved || x.inapp, notick: !x.saved && !x.inapp && !chk, wait: chk && !x.inapp, warn: fail, note: !fail && (x.busy || half), sub: half && !fail ? x.sub.replace(/ · [0-9.]+ MB$/, '') : x.sub, sz: chk && !x.inapp ? '' : x.inapp ? 'In the app' : x.busy || (s.offM && x.canRm) ? '' : mbf(o.mb), canRm2: x.canRm && !!s.offM }); }) })).concat([{ name: 'Classics', rows: CL.map(cRow) }]).map(g => Object.assign(g, { cnt: chk ? '' : g.rows.filter(x => x.tick).length + ' of ' + g.rows.length + ' saved' })); R.offMgOn = !chk && !G && R.offGroups.some(g => g.rows.some(x => x.canRm)); R.offMgL = s.offM ? 'Done' : 'Manage'; R.offMgP = s.offM ? 'true' : 'false'; R.offMgGo = () => this.setState({ offM: !this.state.offM });
    const left = ALL.filter(o => !o.builtin && (have[o.id] || 0) < offUrls(o).length), leftC = CL.filter(b => !cHas(b)), leftMb = left.concat(leftC).reduce((a, o) => a + (o.mb || 0), 0);
    R.offAll = !chk && left.length + leftC.length > 0 && !G && !s.clsG; R.offAllLbl = 'Save everything \u00B7 about ' + Math.max(1, Math.round(leftMb)) + ' MB'; R.offAllGo = () => this.offSaveAll(left.map(o => o.id), leftC.map(b => b.id));
    R.offBusy = !!G; R.offBusyTxt = G ? 'Saving\u2026 ' + (G.total ? Math.round(G.done / G.total * 100) : 0) + '%' : '';
    const part = !s.offReady && !!s.offStuck && missCount(s.offMiss) > 0, mn = missCount(s.offMiss);
    R.offSumT = s.offReady ? 'Ready offline' : part ? 'Partly ready offline' : 'Getting ready for offline';
    R.offSumS = (s.offReady ? '' : part ? (s.offMiss.bsb || s.offMiss.app ? '' : 'The Bible opens and reads without internet. ') + mn + (mn === 1 ? ' file' : ' files') + ' couldn\u2019t be downloaded: ' + missList(s.offMiss) + '.' : 'Keep Verbo open with internet for a minute to finish.') + (s.offUse ? (s.offReady ? '' : ' Using ') + mbf(s.offUse / 1048576) + ' on this phone' + (s.offReady ? '. Greek and Hebrew words are kept for the books you read.' : '.') : s.offReady ? 'Verbo opens and reads without internet' : '');
    R.offSumIc = s.offReady ? '#i-check' : '#i-i13'; R.offPart = part; R.offStSt = part ? 'color:var(--warn)' : ''; R.offSiSt = part ? 'background:var(--chip);color:var(--warn)' : '';
    R.offRetryLbl = 'Try the ' + mn + ' missing ' + (mn === 1 ? 'file' : 'files') + ' again'; R.offRetry = () => this.offRetry();
    if (part) R.offAll = false;
    const nn = (s.notes || []).length, nh = Object.keys(s.hl || {}).length, nb = Object.keys(s.marks || {}).length, pl = (n, w) => n + ' ' + w + (n === 1 ? '' : 's');
    // photos, videos and voice notes kept in notes and devotions (the backup saves them too)
    const mvOld = this._mvC && this._mvC.k === s.notes ? this._mvC.v : null, mv = mvOld || { img: 0, vid: 0, aud: 0, size: 0, notes: 0, ids: [] }; if (!mvOld) this._mvC = { k: s.notes, v: mv };
    if (!mvOld) (s.notes || []).forEach(n => { let any = false; String(n.html || '').replace(/<figure\b[^>]*>/g, t => { const k = (/data-kind="(img|vid|aud)"/.exec(t) || [])[1], id = (/data-file="([^"]+)"/.exec(t) || [])[1]; if (!k || !id) return t; mv[k]++; any = true; mv.size += +((/data-size="(\d+)"/.exec(t) || [])[1] || 0); mv.ids.push(id); return t; }); if (any) mv.notes++; });
    const mvN = mv.img + mv.vid + mv.aud; let inBk = []; try { inBk = JSON.parse(localStorage.getItem('verbo-bkfiles') || '[]'); } catch (e) {} const bkSet = new Set(Array.isArray(inBk) ? inBk : []), unbk = mv.ids.filter(id => !bkSet.has(id)).length;
    R.mvHas = mvN > 0; R.mvCount = [mv.img ? pl(mv.img, 'photo') : '', mv.vid ? pl(mv.vid, 'video') : '', mv.aud ? pl(mv.aud, 'voice note') : ''].filter(Boolean).join(', ');
    R.mvSize = (mv.size >= 1048576 ? (mv.size / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(mv.size / 1024)) + ' KB') + ' in ' + pl(mv.notes, 'note');
    R.stkOk = s.stKeep === true; R.mvIos = s.stKeep !== true && stIosTab(); R.mvNo = s.stKeep === false && !R.mvIos; R.stkTap = () => this.storeKeepTap();
    R.mvHowOn = !!s.mvHow; R.mvHowOff = !s.mvHow; R.mvHowGo = () => this.setState({ mvHow: true });
    R.mvUnbk = unbk > 0; R.mvUnbkT = unbk === mvN ? (mvN === 1 ? 'It isn\u2019t in a backup yet' : 'None of them are in a backup yet') : unbk + ' of them ' + (unbk === 1 ? 'isn\u2019t' : 'aren\u2019t') + ' in a backup yet';
    R.bkCounts = pl(nn, 'note') + ' \u00B7 ' + pl(nh, 'highlight') + ' \u00B7 ' + pl(nb, 'bookmark') + (mvN ? ' \u00B7 ' + mvN + (mvN === 1 ? ' photo or video' : ' photos and videos') : '');
    let lb = ''; try { lb = localStorage.getItem('verbo-lastbackup') || ''; } catch (e) {}
    let lp = ''; try { lp = localStorage.getItem('verbo-lastbackup-part') || ''; } catch (e) {} const lbd = lb ? new Date(lb) : null, lpd = lp ? new Date(lp) : null, fmtD = d => d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) + ' at ' + d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
    R.bkLast = (lbd && !isNaN(lbd) ? 'Last full backup: ' + fmtD(lbd) + '.' : 'No full backup yet. Save one now and then, so you can move them to a new phone.') + (lpd && !isNaN(lpd) && (!lbd || lpd > lbd) ? ' A partial backup was saved ' + fmtD(lpd) + '.' : '');
    Object.assign(R, this.erVals(pl, nn, nh + nb, mvN, lbd && !isNaN(lbd) ? lbd : null, fmtD));
    // About and All updates
    const wnAll = Array.isArray(s.wn) ? s.wn : [], run = s.rv || BUILD, num = (/(\d+)/.exec(String(run).replace(/^v3/, '')) || [])[1] || '';
    const dt = d => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(d || ''); return m ? ['January','February','March','April','May','June','July','August','September','October','November','December'][+m[2] - 1] + ' ' + (+m[3]) + ', ' + m[1] : ''; };
    const me = wnAll.find(w => w.v === run);
    R.abVer = (num ? 'Version ' + num : String(run)) + (me && me.date ? ' \u00B7 ' + dt(me.date) : '');
    R.abLatest = !s.updOn;
    const vn = v => { const m = /(\d+)/.exec(String(v).replace(/^v3/, '')); return m ? 'Version ' + m[1] : String(v); };
    const w0 = wnAll[0] || null; R.abHasWn = !!w0;
    R.abWnTitle = w0 ? w0.title : ''; R.abWnMeta = w0 ? [vn(w0.v), dt(w0.date)].filter(Boolean).join(' \u00B7 ') : ''; R.abWnItems = w0 ? w0.items.map(t => ({ t: String(t) })) : [];
    R.abAll = () => this.push('updates');
    R.abGroups = [['b', 'Bible text and audio'], ['t', 'Study tools'], ['c', 'Commentaries'], ['f', 'Fonts']].map(g => ({ t: g[1], rows: SRCS.filter(x => x[3] === g[0]).map(x => ({ name: x[0], what: x[1], lic: x[2], note: x[4] || '', links: licLinks(x[2]), hasTx: !!x[5], hasL: !!x[5] || licLinks(x[2]).length > 0, tx: () => this.licOpen(x[0], x[5]) })) }));
    R.onUpdates = top === 'updates';
    R.onShareApp = top === 'shareapp';
    R.saUrl = APP_URL.replace(/^https:\/\//, '').replace(/\/$/, '');
    R.saCopy = () => this.copyText(APP_URL, 'Link copied');
    R.saShare = () => { const t = 'Verbo, a free Bible study app that works offline. Open this link and add it to your Home Screen:'; try { if (navigator.share) { navigator.share({ title: 'Verbo', text: t, url: APP_URL }).catch(() => {}); return; } } catch (e) {} this.copyText(t + ' ' + APP_URL, 'Link copied'); };
    const op = s.upOpen || {};
    R.upList = wnAll.map((w, i) => { const all = (w.items || []).map(t => ({ t: String(t) })), open = !!op[w.v] || all.length <= 2; return { title: w.title, meta: [vn(w.v), dt(w.date)].filter(Boolean).join(' \u00B7 '), cur: w.v === run, items: open ? all : all.slice(0, 2), more: !open, moreLbl: 'Show ' + (all.length - 2) + ' more', moreA: 'Show ' + (all.length - 2) + ' more changes in ' + vn(w.v), moreGo: () => this.setState({ upOpen: Object.assign({}, this.state.upOpen || {}, { [w.v]: true }) }) }; });
    return this.extraDev(R);
  }
  mmGet(){ return this.state.mm || (this.state.mm = (() => { try { const a = JSON.parse(localStorage.getItem('verbo-mem') || '[]'); return Array.isArray(a) ? a.filter(x => x && x.id && x.b && x.c && x.v && typeof x.tx === 'string' && x.tx) : []; } catch (e) { return []; } })()); }
  vdGet(){ return this.state.vids || (this.state.vids = (() => { try { const a = JSON.parse(localStorage.getItem('verbo-videos') || '[]'); return Array.isArray(a) ? a.filter(v => v && /^[\w-]{1,64}$/.test(v.id || '') && (v.k === 'file' || (v.k === 'yt' && /^[\w-]{11}$/.test(v.yt || '')) || (v.k === 'url' && /^https:\/\//i.test(v.url || '')))) : []; } catch (e) { return []; } })()); }
  jnOff(){ try { return localStorage.getItem('verbo-jndot') === '0'; } catch (e) { return false; } }
  lsGet(k){ try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }
  lsSet(k, v){ try { if (v) localStorage.setItem(k, JSON.stringify(v)); else localStorage.removeItem(k); return true; } catch (e) { this.toast('Could not save. Try again.'); return false; } }
  meOpen(){ const m = this.lsGet('verbo-me') || {}; this.setState({ overlay: 'me', meD: { name: m.name || '', verse: m.verse || '', ver: m.ver || this.state.ver || 'BSB' } }); }
  rmOpen(){ const r = this.lsGet('verbo-remind'); this.setState({ overlay: 'remind', rmD: r ? { time: r.time, read: !!r.read, dev: !!r.dev, mem: !!r.mem } : { time: '06:00', read: true, dev: true, mem: false } }); }
  rmIcs(r){
    const z = n => (n < 10 ? '0' : '') + n, d = new Date(), t = r.time.split(':'), day = d.getFullYear() + z(d.getMonth() + 1) + z(d.getDate());
    const wl = [r.read ? 'reading' : '', r.dev ? 'devotion' : '', r.mem ? 'memory verses' : ''].filter(Boolean), what = wl.length > 2 ? wl[0] + ', ' + wl[1] + ' and ' + wl[2] : wl.join(' and '), url = location.href.split(/[?#]/)[0];
    return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Verbo//Daily reminder//EN', 'BEGIN:VEVENT', 'UID:verbo-daily-reminder@verbo', 'DTSTAMP:' + d.toISOString().replace(/[-:]|\.\d+/g, ''), 'DTSTART:' + day + 'T' + z(+t[0]) + z(+t[1]) + '00', 'DURATION:PT15M', 'RRULE:FREQ=DAILY', 'SUMMARY:Verbo: ' + what, 'URL:' + url, 'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:Time for your ' + what, 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR', ''].join('\r\n');
  }
  extraMe(R){
    const s = this.state, m = this.lsGet('verbo-me') || {}, D0 = s.meD || { name: '', verse: '', ver: s.ver || 'BSB' }, put = o => this.setState({ meD: Object.assign({}, D0, o) });
    R.meHas = !!m.name; R.meFirst = m.name || ''; R.meName = m.name ? ', ' + m.name : ''; R.meIni = m.name ? m.name.charAt(0).toUpperCase() : '';
    R.meAsk = !m.name && !m.verse && !m.skip; R.meOpen = () => this.meOpen(); R.ovMe = s.overlay === 'me';
    const p = m.verse ? parseRef(m.verse) : null, tx = p && p.v ? verseText(p.book, p.ch, p.v) : '';
    R.meHasVerse = !!(p && p.v); R.meVerse = p && p.v ? (tx ? quo(tx) + ' ' : '') + p.book + ' ' + p.ch + ':' + p.v : '';
    R.meVerseGo = () => { if (p) this.homeRead(() => this.openPassage(p.book, p.ch, p.v, rfEnd(p))); };
    R.meDName = D0.name; R.meDVer = D0.ver; R.meDVerse = D0.verse; R.meVers = Object.keys(VERS).map(k => ({ k: k, n: VERS[k].name, sel: k === D0.ver }));
    R.meSetName = e => put({ name: e.target.value }); R.meSetVer = e => put({ ver: e.target.value }); R.meSetVerse = e => put({ verse: e.target.value });
    // Getting started: under Continue until each row is done or the card is hidden. verbo-gs remembers the rows; verbo-welcomed ends the last two
    { const G = this.lsGet('verbo-gs') || {}, mark = k => { const g = Object.assign({}, this.lsGet('verbo-gs') || {}, { [k]: 1 }); try { localStorage.setItem('verbo-gs', JSON.stringify(g)); if (g.tier && g.tour) localStorage.setItem('verbo-welcomed', '1'); } catch (e) {} return g.tier && g.tour ? { welcome: false } : {}; };
      const hsT = this.lsGet('verbo-addhs') || 0; R.startRows = [stIosTab() && Date.now() - hsT > 12096e5 && { ic: '#i-plus', t: 'Add Verbo to your Home Screen', d: 'Safari can clear notes kept in a tab', go: () => this.setState({ overlay: 'addhs' }) }, R.meAsk && { ic: '#i-w-user', t: 'Make Home yours', d: 'Your name, Bible and life verse', go: () => this.meOpen() }, s.welcome && !G.tier && { ic: '#i-w-grid', t: 'Basic or Pro', d: 'How much you want to see', go: () => this.setState({ overlay: 'tier' }) }, s.welcome && !G.tour && { ic: '#i-w-map', t: 'Take the tour', d: 'A short look around Verbo', go: () => this.setState(Object.assign(mark('tour'), { tour: 1, overlay: null })) }].filter(Boolean);
      R.startOn = R.startRows.length > 0; R.ovHs = s.overlay === 'addhs'; R.hsHas = R.ovHs && ((s.notes || []).length > 0 || Object.keys(s.hl || {}).length > 0); R.hsBk = () => { this.setState({ overlay: null }); this.push('offline'); };
      R.startHide = () => { if (stIosTab()) this.lsSet('verbo-addhs', Date.now()); if (R.meAsk && !this.lsSet('verbo-me', { skip: 1 })) return; try { localStorage.setItem('verbo-welcomed', '1'); } catch (e) {} this.setState({ welcome: false, meD: null }); this.toast('Hidden. It\u2019s all in the menu and Settings.'); };
      R.ovTier = s.overlay === 'tier'; R.gtTierDone = () => this.setState(Object.assign(mark('tier'), { overlay: null })); }
    R.meSkip = () => { if (this.lsSet('verbo-me', { skip: 1 })) this.setState({ meD: null }); };
    R.meSave = () => {
      const name = D0.name.trim(), verse = D0.verse.trim(), q = verse ? parseRef(verse) : null;
      if (verse && !(q && q.v)) { this.toast('Type the verse like John 3:16'); return; }
      if (!this.lsSet('verbo-me', { name: name, verse: verse, ver: D0.ver, skip: 1 })) return;
      const next = { overlay: null, meD: null }; if (VERS[D0.ver] && D0.ver !== s.ver) { next.ver = D0.ver; next.ver2 = s.ver2 === D0.ver ? s.ver : s.ver2; }
      this.setState(next); this.toast('Saved');
    };
    const r = s.rmD || { time: '06:00', read: true, dev: true }, rput = o => this.setState({ rmD: Object.assign({}, r, o) });
    R.ovRemind = s.overlay === 'remind'; R.rmTime = r.time; R.rmRead = r.read ? 'true' : 'false'; R.rmDev = r.dev ? 'true' : 'false'; R.rmReadCls = r.read ? 'on' : ''; R.rmDevCls = r.dev ? 'on' : '';
    R.rmMem = r.mem ? 'true' : 'false'; R.rmMemCls = r.mem ? 'on' : ''; R.rmTogMem = () => rput({ mem: !r.mem }); R.rmTogRead = () => rput({ read: !r.read }); R.rmTogDev = () => rput({ dev: !r.dev }); R.rmSetTime = e => rput({ time: e.target.value }); R.rmOn = !!this.lsGet('verbo-remind');
    R.rmOff = () => { if (this.lsSet('verbo-remind', null)) { this.setState({ overlay: null }); this.toast('Removed from Home. Delete the calendar event too.'); } };
    R.rmAdd = () => {
      if (!r.read && !r.dev && !r.mem) { this.toast('Pick at least one'); return; } if (!/^\d\d:\d\d/.test(r.time)) { this.toast('Pick a time'); return; }
      if (!this.lsSet('verbo-remind', r)) return;
      const u = URL.createObjectURL(new Blob([this.rmIcs(r)], { type: 'text/calendar' })), a = document.createElement('a'); a.href = u; a.download = 'verbo-reminder.ics'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000);
      this.setState({ overlay: null }); this.toast('Open the file and choose Add to Calendar');
    };
    return R;
  }
  stxAll(k){ return k === 'v' ? [['words', 'Words', 'Greek and Hebrew, word by word'], ['refs', 'Cross-refs', 'Verses that say the same'], ['trivia', 'Trivia', 'Short facts you may not know'], ['comm', 'Commentary', ''], ['notes', 'Notes', 'What you wrote'], ['people', 'People', 'Who is named here'], ['places', 'Map', 'Where it happened'], ['things', 'Things', 'Animals, plants and objects'], ['events', 'Events', 'What happened, and when'], ['topics', 'Topics', 'What it teaches, by theme'], ['media', 'Media', 'Pictures, video and sound'], ['lib', 'Library', 'Your books that cite it']] : k === 'c' ? [['outline', 'Outline', 'The parts of the chapter'], ['trivia', 'Trivia', 'Short facts you may not know'], ['parallels', 'Parallels', 'The same story elsewhere'], ['notes', 'Notes', 'What you wrote'], ['people', 'People', 'Who is named here'], ['places', 'Map', 'Where it happened'], ['things', 'Things', 'Animals, plants and objects'], ['events', 'Events', 'What happened, and when'], ['topics', 'Topics', 'What it teaches, by theme'], ['background', 'Background', 'Customs and history'], ['media', 'Media', 'Pictures, video and sound']] : COMMS.map(C => [C.id, C.name, C.sub]); }
  stxPre(t, k){ const A = this.stxAll(k).map(x => x[0]); if (t === 'pro') return { o: A, off: {} }; const B = { v: ['comm', 'refs', 'words', 'notes', 'trivia'], c: ['outline', 'parallels', 'notes', 'trivia'], cm: ['otn', 'mh'] }[k], off = {}; A.forEach(x => { if (B.indexOf(x) < 0) off[x] = 1; }); return { o: B.concat(A.filter(x => B.indexOf(x) < 0)), off: off }; }
  stxRaw(){ if (this._stx) return this._stx; let c = null; try { c = JSON.parse(localStorage.getItem('verbo-stx') || 'null'); } catch (e) {} c = c && typeof c === 'object' && !Array.isArray(c) ? c : {}; return this._stx = { t: c.t === 'basic' ? 'basic' : 'pro', basic: c.basic && typeof c.basic === 'object' ? c.basic : {}, pro: c.pro && typeof c.pro === 'object' ? c.pro : {} }; }
  stxGet(k){ const c = this.stxRaw(), p = this.stxPre(c.t, k), u = c[c.t][k]; if (!u || !Array.isArray(u.o)) return p; const o = u.o.filter((x, i, a) => p.o.indexOf(x) >= 0 && a.indexOf(x) === i); p.o.forEach((x, i) => { if (o.indexOf(x) < 0) { const a = i ? o.indexOf(p.o[i - 1]) : -1; o.splice(a < 0 ? (i ? o.length : 0) : a + 1, 0, x); } }); const off = {}; o.forEach(x => { if (u.off && u.off[x]) off[x] = 1; else if ((!u.o || u.o.indexOf(x) < 0) && p.off[x]) off[x] = 1; }); return o.some(x => !off[x]) ? { o: o, off: off } : p; }
  stxOn(k){ const g = this.stxGet(k); return g.o.filter(x => !g.off[x]); }
  stxSave(c){ try { localStorage.setItem('verbo-stx', JSON.stringify(c)); } catch (e) { this.toast('Could not save this. Try again.'); return false; } this._stx = null; this.setState({ stxN: (this.state.stxN || 0) + 1 }); return true; }
  stxPut(k, g){ const c = this.stxRaw(), p = this.stxPre(c.t, k), same = String(p.o.filter(x => !p.off[x])) === String(g.o.filter(x => !g.off[x])), n = Object.assign({}, c[c.t]); if (same) delete n[k]; else n[k] = { o: g.o, off: g.off }; return this.stxSave(Object.assign({}, c, { [c.t]: n })); }
  stxTog(k, id){ const g = this.stxGet(k), off = Object.assign({}, g.off); if (off[id]) delete off[id]; else { if (g.o.filter(x => !off[x]).length < 2) { this.toast(k === 'cm' ? 'Keep at least one commentary, or switch off the Commentary tab' : 'Keep at least one tab'); return; } off[id] = 1; } this.stxPut(k, { o: g.o, off: off }); }
  stxMove(k, i, to, kb){ const g = this.stxGet(k), o = g.o.slice(), x = o.splice(i, 1)[0]; o.splice(to, 0, x); if (!this.stxPut(k, { o: o, off: g.off })) return; if (kb) setTimeout(() => { const b = document.querySelector('.stxsh .hqedr[data-hqi="' + to + '"] .hqgrip'); if (b) b.focus(); }, 30); }
  stxRd(){ const s = this.state; return { nmLk: s.nmLk !== false, xrMarks: !!s.xrMarks, pics: !!s.pics, parLk: s.parLk !== false }; }
  stxTier(t){ const c = this.stxRaw(); if (c.t === t) return; const n = Object.assign({}, c, { t: t, [c.t]: Object.assign({}, c[c.t], { rd: this.stxRd() }) }), all = t === 'pro', d = Object.assign({ nmLk: all, xrMarks: all, pics: all, parLk: all }, c[t].rd || {}); if (!this.stxSave(n)) return; this.setState({ nmLk: !!d.nmLk, xrMarks: !!d.xrMarks, pics: !!d.pics, parLk: !!d.parLk }); this.stxFirst(); }
  stxFirst(){ const s = this.state, v = this.stxOn('v'), c = this.stxOn('c'); this.setState(Object.assign({}, v.indexOf(s.studyTab) < 0 ? { studyTab: v[0] } : {}, c.indexOf(s.chapTab) < 0 ? { chapTab: c[0] } : {})); }
  stxMine(){ const c = this.stxRaw(), u = c[c.t], d = this.stxRd(), all = c.t === 'pro'; return !!(u.v || u.c || u.cm) || Object.keys(d).some(k => d[k] !== all); }
  stxReset(){ const c = this.stxRaw(), all = c.t === 'pro'; if (!this.stxSave(Object.assign({}, c, { [c.t]: {} }))) return; this.setState({ nmLk: all, xrMarks: all, pics: all, parLk: all }); this.stxFirst(); this.toast((all ? 'Pro' : 'Basic') + ' is reset'); }
  stxVals(R){ const s = this.state, c = this.stxRaw(), nm = c.t === 'pro' ? 'Pro' : 'Basic', mine = this.stxMine(); R.stxLab = nm + (mine ? ', customized' : ''); R.stxT = [['basic', 'Basic'], ['pro', 'Pro']].map(t => ({ n: t[1], on: c.t === t[0] ? 'true' : 'false', cls: c.t === t[0] ? 'on' : '', d: t[0] === 'basic' ? 'Clean page. One short commentary, cross-references, words and notes.' : 'Everything: all commentaries, people, maps, topics, pictures and more.', go: () => this.stxTier(t[0]) }));
    R.stxOpen = () => this.setState({ overlay: 'stedit', stEd: s.studyScope === 'chapter' ? 'c' : 'v', stFrom: 'study' }); R.stxFromSet = () => this.setState({ overlay: 'stedit', stEd: 'v', stFrom: 'settings' }); R.ovStEdit = s.overlay === 'stedit'; if (!R.ovStEdit) return;
    const k = s.stEd || 'v', g = this.stxGet(k), A = this.stxAll(k), sub = k === 'cm', names = this.stxOn('cm').map(id => (COMMS.find(C => C.id === id) || {}).short).filter(Boolean); R.stxSub = sub; R.stxTop = !sub; R.stxTitle = sub ? 'Commentary' : 'Edit Study'; R.stxHelp = sub ? 'The first one that covers the chapter opens first.' : 'Drag to reorder. Switch off what you don\u2019t need.'; R.stxBack = () => this.setState({ stEd: 'v' }); R.stxDone = () => { const f = this.state.stFrom; this.stxFirst(); this.setState({ overlay: f === 'study' ? 'study' : f === 'settings' ? 'settings' : null }); };
    R.stxScope = [['v', 'This verse'], ['c', 'Whole chapter']].map(t => ({ n: t[1], on: k === t[0] ? 'true' : 'false', go: () => this.setState({ stEd: t[0] }) }));
    R.stxRows = g.o.map((id, i) => { const x = A.find(q => q[0] === id), on = !g.off[id], more = k === 'v' && id === 'comm'; return { i: String(i), t: x[1], d: more ? (names.length > 3 ? names.length + ' commentaries' : names.join(', ')) : x[2], on: on ? 'true' : 'false', cls: on ? '' : 'off', more: more, plain: !more, go: () => this.setState({ stEd: 'cm' }), goA: 'Choose commentaries. ' + names.join(', '), mvA: 'Move ' + x[1] + '. Use the up and down arrow keys.', tog: () => this.stxTog(k, id), grab: e => this.hmGrab(e, i, (a, b) => this.stxMove(k, a, b)), key: e => { if (e.key === 'ArrowUp' && i > 0) { e.preventDefault(); this.stxMove(k, i, i - 1, true); } else if (e.key === 'ArrowDown' && i < g.o.length - 1) { e.preventDefault(); this.stxMove(k, i, i + 1, true); } } }; });
    const d = this.stxRd(); R.stxRdL = [['nmLk', 'Name links', 'People and places you can tap'], ['xrMarks', 'Cross-reference markers', 'Small letters after a verse'], ['pics', 'Pictures', 'Beside the headings'], ['parLk', 'Parallel passages', 'Also in Mark and Luke']].map(x => ({ t: x[1], d: x[2], on: d[x[0]] ? 'true' : 'false', cls: d[x[0]] ? '' : 'off', tog: () => this.setState({ [x[0]]: !d[x[0]] }) })); R.stxResetOn = mine && !sub; R.stxResetL = 'Reset ' + nm; R.stxReset = () => this.stxReset(); }
  hmCfg(){ if (this._hm) return this._hm; const D0 = { order: ['cont', 'today', 'widgets', 'recent', 'chap'], off: {}, today: ['votd', 'dev', 'mem', 'triv'] }; let c = null; try { c = JSON.parse(localStorage.getItem('verbo-home') || 'null'); } catch (e) {}
    const ok = c && Array.isArray(c.order) ? c : {}; if (!ok.v && String(ok.order) === 'cont,today,recent,chap,widgets') ok.order = D0.order.slice(); const order = (ok.order || []).filter(k => D0.order.indexOf(k) >= 0).filter((k, i, a) => a.indexOf(k) === i); D0.order.forEach(k => { if (order.indexOf(k) < 0) order.push(k); });
    this._hm = { order: order, off: ok.off && typeof ok.off === 'object' ? ok.off : {}, today: Array.isArray(ok.today) ? ok.today.filter(k => ['votd', 'dev', 'mem', 'plan', 'triv', 'spg'].indexOf(k) >= 0).concat(ok.v >= 3 || ok.today.indexOf('triv') >= 0 ? [] : ['triv']) : D0.today }; return this._hm; }
  hmSave(c){ try { if (c) localStorage.setItem('verbo-home', JSON.stringify(Object.assign({}, c, { v: 3 }))); else localStorage.removeItem('verbo-home'); } catch (e) { this.toast('Could not save Home settings. Try again.'); return false; } this._hm = null; this.hmCfg(); this.setState({ _hmv: (this.state._hmv || 0) + 1 }); return true; }
  hmMove(i, to, kb){ const c = this.hmCfg(), o = c.order.slice(), x = o.splice(i, 1)[0]; o.splice(to, 0, x); if (!this.hmSave(Object.assign({}, c, { order: o }))) return; if (kb) setTimeout(() => { const b = document.querySelector('.hqedr[data-hqi="' + to + '"] .hqgrip'); if (b) b.focus(); }, 30); }
  hmGrab(e, i, fn){ const row = e.currentTarget.closest('.hqedr'), list = row && row.parentNode; if (!list || (e.button != null && e.button > 0)) return; e.preventDefault(); e.stopPropagation();
    const rows = Array.prototype.slice.call(list.children), R0 = rows.map(r => r.getBoundingClientRect()), y0 = e.clientY, gap = rows.length > 1 ? R0[1].top - R0[0].bottom : 8, hh = R0[i].height + gap; let to = i;
    row.classList.add('lift');
    const mv = ev => { const dy = ev.clientY - y0, c = R0[i].top + R0[i].height / 2 + dy; row.style.transform = 'translateY(' + dy + 'px)'; to = R0.findIndex(r => c < r.bottom + gap / 2); if (to < 0) to = R0.length - 1;
      rows.forEach((r, j) => { if (j === i) return; const sh = j > i && j <= to ? -hh : j < i && j >= to ? hh : 0; r.style.transform = sh ? 'translateY(' + sh + 'px)' : ''; }); };
    const up = () => { window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up); rows.forEach(r => { r.style.transform = ''; r.classList.remove('lift'); }); if (to !== i) { if (fn) fn(i, to); else this.hmMove(i, to); } };
    window.addEventListener('pointermove', mv); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up); }
  initUpdates(){
    this.wnLoad();
    try { if (window.top !== window || !('serviceWorker' in navigator)) return; } catch (e) { return; }
    const watch = r => { if (r.waiting && navigator.serviceWorker.controller) this.setUpd(true);
      r.addEventListener('updatefound', () => { const w = r.installing; if (w) w.addEventListener('statechange', () => { if (w.state === 'installed' && navigator.serviceWorker.controller) this.setUpd(true); }); }); };
    navigator.serviceWorker.ready.then(r => { this._reg = r; watch(r); this.verGet(); this.checkUpdate(false); }).catch(() => {}); try { navigator.serviceWorker.addEventListener('controllerchange', () => this.verGet()); } catch (e) {}
    document.addEventListener('visibilitychange', () => { if (!document.hidden) this.checkUpdate(false); });
    this._updT = setInterval(() => this.checkUpdate(false), 3600000);
  }
  setUpd(on){ document.body.toggleAttribute('data-upd', !!on); if (!!on !== !!this.state.updOn) { this.setState({updOn: !!on}); if (on) this.wnLoad(); } }
  verGet(){ try { const c = navigator.serviceWorker && navigator.serviceWorker.controller; if (!c || typeof MessageChannel === 'undefined') return; const ch = new MessageChannel(); ch.port1.onmessage = e => { const v = e.data && e.data.version; if (v && v !== this.state.rv) this.setState({ rv: v }); }; c.postMessage({ type: 'version' }, [ch.port2]); } catch (e) {} }
  wnLoad(){ try { fetch('whatsnew.json', { cache: 'no-store' }).then(r => r.ok ? r.json() : null).then(j => { if (j && Array.isArray(j.versions)) this.setState({ wn: j.versions.filter(x => x && x.v && x.title && Array.isArray(x.items)).slice(0, 30) }); }).catch(() => {}); } catch (e) {} }
  checkUpdate(manual){
    const say = m => { if (manual) this.toast(m); };
    if (manual && this.state.updBusy) return Promise.resolve(false);
    if (navigator.onLine === false) { say('You are offline. Try again when you are connected.'); return Promise.resolve(false); }
    if (manual) { this.setState({ updBusy: true, updHide: false }); this.wnLoad(); }
    const done = ok => { if (manual) this.setState({ updBusy: false }); return ok; };
    const getReg = this._reg ? Promise.resolve(this._reg) : ((navigator.serviceWorker && navigator.serviceWorker.getRegistration) ? navigator.serviceWorker.getRegistration().catch(() => null) : Promise.resolve(null));
    return getReg.then(r => { if (!r) { say('You are up to date'); return false; } this._reg = r; return this._chk(r, say); }).then(done, () => done(false));
  }
  _chk(r, say){
    return r.update().catch(() => {}).then(() => new Promise(res => {
      if (r.waiting) return res(true); const w = r.installing; if (!w) return res(false);
      const t = setTimeout(() => res(!!r.waiting), 8000);
      w.addEventListener('statechange', () => { if (w.state === 'installed') { clearTimeout(t); res(true); } else if (w.state === 'redundant') { clearTimeout(t); res(false); } });
    })).then(ok => { if (ok) { this.setUpd(true); say('A new version is ready.'); } else say('You are up to date'); return ok; });
  }
  rcKey(d){ return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  rcDays(){ try { const a = JSON.parse(localStorage.getItem('verbo-days') || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; } }
  rcVals(){ const s = this.state, now = new Date(), off = s.rcOff || 0, m = new Date(now.getFullYear(), now.getMonth() + off, 1), n = new Date(m.getFullYear(), m.getMonth() + 1, 0).getDate(), got = new Set(this.rcDays()), tk = this.rcKey(now), cells = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].map(t => ({ t: t[0], cls: 'rch', a: t })); let c = 0;
    for (let i = 0; i < m.getDay(); i++) cells.push({ t: '', cls: '', a: '' }); for (let d = 1; d <= n; d++) { const k = this.rcKey(new Date(m.getFullYear(), m.getMonth(), d)), r = got.has(k); if (r) c++; cells.push({ t: d, cls: 'rcd' + (r ? ' rd' : '') + (k === tk ? ' td' : ''), a: d + (k === tk ? ', today' : '') + (r ? ', read' : '') }); }
    const v = this._rdKey === s.book + s.ch ? this._rdV || 1 : 1; return { rcMonth: m.toLocaleDateString('en-US', { month: 'long', year: 'numeric' }), rcCells: cells.map(c => Object.assign(c, { ro: c.a ? 'img' : 'presentation' })), rcNote: c ? 'You read on ' + c + (c === 1 ? ' day' : ' days') + ' this month. Those days are filled in; today has a ring.' : 'Days you read are filled in; today has a ring.', rcPrev: () => this.setState({ rcOff: off - 1 }), rcNext: () => this.setState({ rcOff: off + 1 }), rcKeep: 'Keep reading ' + s.book + ' ' + s.ch + (v > 1 ? ' from verse ' + v : '') }; }
  applyUpdate(){ if (this._updGo) return; this._updGo = 1; this.saveWhere(); this.setState({ updWorking: true });
    let done = false; const go = () => { if (done) return; done = true; location.reload(); };
    const fresh = () => { if (done) return; const r = this._reg; done = true; const up = () => fetch('./trial.html', { method: 'HEAD', cache: 'no-store' }).then(x => x.ok).catch(() => false); try { up().then(ok => (r && ok ? r.unregister() : null)).catch(() => {}).then(() => location.reload()); } catch (e) { location.reload(); } setTimeout(() => location.reload(), 6000); };
    try { navigator.serviceWorker.addEventListener('controllerchange', go); } catch (e) {}
    const skip = w => { try { w.postMessage('skipWaiting'); } catch (e) {} setTimeout(fresh, 3500); };
    const r = this._reg;
    try {
      if (r && r.waiting) skip(r.waiting);
      else if (r && r.installing) { const w = r.installing; w.addEventListener('statechange', () => { if (w.state === 'installed') skip(w); else if (w.state === 'redundant') go(); }); setTimeout(fresh, 12000); }
      else go();
    } catch (e) { fresh(); } }
  shTop(){ return this.state.overlay || this.state.nedRec ? null : Array.from(document.querySelectorAll('button.scrim,button.ned-mscr')).filter(e => e.offsetHeight && !e.closest('[inert],[aria-hidden="true"]')).pop() || null; }
  erVals(pl, notes, marks, media, last, fmtD){ const s = this.state, on = s.overlay === 'erase', o = { ovErase: on, er1: on && !s.erLast, er2: on && !!s.erLast, erGo: () => this.setState({ overlay: 'erase', erLast: false, erT: '' }) }; if (!on) return o;
    const mb = new Set(Object.keys(mbIdx()).map(k => { const x = k.split('/'); return x[1] + '/' + x[3] + '/' + x[4]; })).size, own = (s.libUser || []).filter(x => !PRELOAD.some(b => b.id === x.id)).length, vids = this.vdGet().length, mem = (this.mmGet ? this.mmGet() : []).length, late = last ? (s.notes || []).filter(n => (n.updatedAt || 0) > +last).length : 0;
    o.erL = [['Notes and devotions', notes], ['Highlights and bookmarks', marks], ['Margin Bible chapters', mb], ['Photos, videos and voice notes', media + vids], ['Your own books', own], ['Memory verses', mem]].filter(x => x[1]).map(x => ({ n: x[0], c: String(x[1]) }));
    o.erAny = o.erL.length > 0; o.erNone = !o.erAny; o.erBk = last ? 'Last full backup: ' + fmtD(last) + '.' + (late ? ' ' + pl(late, 'note') + ' changed since then.' : '') : 'You have no full backup yet.';
    o.erBack = () => { this.setState({ overlay: null }); this.bkSave(); }; o.erNext = () => this.setState({ erLast: true, erT: '' }); o.erNo = () => this.setState({ overlay: null, erLast: false, erT: '' });
    o.erT = s.erT || ''; o.erType = e => this.setState({ erT: e.target.value }); const ok = String(s.erT || '').trim().toLowerCase() === 'erase'; o.erOff = !ok; o.erWhat = (notes ? pl(notes, 'note') + ' and everything else in Verbo will be erased from this phone.' : 'Everything in Verbo will be erased from this phone.') + ' Backup files you saved elsewhere stay.' + (navigator.onLine === false ? ' You are offline: you can only start again when you have internet.' : '');
    o.erDo = () => { if (ok) this.erRun(); }; o.erKey = e => { if (e.key === 'Enter') { e.preventDefault(); o.erDo(); } }; return o; }
  swWire(){ const W = 110, SEL = '[data-sw]:not([data-sw=""])', slow = () => matchMedia('(prefers-reduced-motion: reduce)').matches, one = k => 'fgx'.indexOf(k[0]) >= 0; let g = null, op = null, eat = 0;
    const on = (e, key) => { if (!e.hasAttribute('data-swo')) { e.style.setProperty('--swr', getComputedStyle(e).borderRadius || '0px'); e.setAttribute('data-swo', key[0] === 'T' ? 'Close' : 'oqHB'.indexOf(key[0]) >= 0 ? 'Remove' : 'Delete'); } }, at = (e, x, an) => { e.toggleAttribute('data-swa', !!an && !slow()); if (an) void e.offsetWidth; e.style.setProperty('--sw', x + 'px'); }, off = e => { ['data-swo', 'data-swa', 'data-swl'].forEach(a => e.removeAttribute(a)); e.style.removeProperty('--sw'); e.style.removeProperty('--swr'); }, shut = o => { if (!o) return; if (op === o) op = null; at(o.e, 0, 1); clearTimeout(o.t); o.t = setTimeout(() => { if ((!op || op.e !== o.e) && (!g || g.e !== o.e)) off(o.e); }, slow() ? 0 : 260); };
    const go = o => { op = null; const w = o.e.offsetWidth; at(o.e, w, 1); this.hap && this.hap('soft'); setTimeout(() => { const k = o.e.getAttribute('data-sw'); off(o.e); if (k === o.k) this.swDo(o.k); }, slow() ? 0 : 230); };
    document.addEventListener('pointerdown', e => { const r = e.target.closest && e.target.closest(SEL); if (op && (!op.e.isConnected || op.e.getAttribute('data-sw') !== op.k)) { off(op.e); op = null; } if (op && (!r || r !== op.e)) { shut(op); eat = Date.now(); g = null; return; } g = null; if (!r || !e.isPrimary || e.pointerType === 'mouse' || e.clientX < 28 || (this._swNo && this._swNo())) return; g = { e: r, k: r.getAttribute('data-sw'), id: e.pointerId, x: e.clientX, y: e.clientY, b: op ? W : 0, w: r.offsetWidth, d: 0, v: 0 }; }, true);
    document.addEventListener('pointermove', e => { if (!g || e.pointerId !== g.id) return; const dx = e.clientX - g.x, dy = e.clientY - g.y; if (!g.d) { if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx) * .7) { g = null; return; } if (Math.abs(dx) < 11 || Math.abs(dx) < Math.abs(dy) * 1.6) return; if (dx > 0 && !g.b) { g = null; return; } g.d = 1; g.x += dx < 0 ? -11 : 11; on(g.e, g.k); try { g.e.setPointerCapture(e.pointerId); } catch (x) {} try { getSelection().removeAllRanges(); } catch (x) {} }
      e.stopPropagation(); if (e.cancelable) e.preventDefault(); let x = Math.max(0, g.b - (e.clientX - g.x)); if (one(g.k)) { if (x > W) x = W + (x - W) * .2; } else { x = Math.min(g.w, x); const l = x > g.w * .56; if (l !== !!g.l) { g.l = l; g.e.toggleAttribute('data-swl', l); if (l && this.hap) this.hap('soft'); } } g.v = x; at(g.e, x); }, true);
    const up = e => { if (!g || e.pointerId !== g.id) return; const o = g; g = null; if (!o.d) return; e.stopPropagation(); eat = Date.now(); this._swipedAt = Date.now(); if (e.type === 'pointerup' && o.l) go(o); else if (e.type === 'pointerup' && o.v > W * .5) { op = o; at(o.e, W, 1); } else shut(o); }; document.addEventListener('pointerup', up, true); document.addEventListener('pointercancel', up, true);
    window.addEventListener('click', e => { if (Date.now() - eat < 380) { eat = 0; e.preventDefault(); e.stopPropagation(); return; } if (!op) return; const r = e.target.closest && e.target.closest(SEL); if (r !== op.e) return; e.preventDefault(); e.stopPropagation(); if (e.clientX >= op.e.getBoundingClientRect().right) go(op); else shut(op); }, true);
    document.addEventListener('scroll', () => { if (op) shut(op); }, { capture: true, passive: true });
    document.addEventListener('keydown', e => { if (e.key !== 'Delete' && !(e.key === 'Backspace' && e.metaKey)) return; const a = document.activeElement; if (a && a.matches && a.matches(SEL) && a.tagName === 'BUTTON') { e.preventDefault(); this.swDo(a.getAttribute('data-sw')); } });
    // shows once that rows slide
    if (!this.lsGet('verbo-swtip')) { const iv = setInterval(() => { if (this.lsGet('verbo-swtip')) { clearInterval(iv); return; } if (document.hidden || g || op || this.state.overlay || this.state.toast) return; const e = [...document.querySelectorAll(SEL)].find(x => { if (x.getAttribute('data-sw')[0] === 'o') return false; const b = x.getBoundingClientRect(); return b.height && b.top > 60 && b.bottom < innerHeight - 100 && x.contains(document.elementFromPoint(b.left + 40, b.top + b.height / 2)); }); if (!e) return; clearInterval(iv); this.lsSet('verbo-swtip', 1); if (slow()) return; on(e, e.getAttribute('data-sw')); at(e, 0); at(e, 58, 1); setTimeout(() => { if (g && g.e === e || op && op.e === e) return; shut({ e: e }); }, 620); }, 2500); } }
  toastAct(msg, label, fn){ clearTimeout(this._toastT); this.setState({ toast: msg, toastAct: { label: label, fn: fn } }); this._toastT = setTimeout(() => this.setState({ toast: null, toastAct: null }), Math.max(8000, this.toastMs(msg) + 3000)); }
  pdOpen(id){ this.setState({ planDr: id, planDrN: 6, pdRem: { on: true, time: '07:00' } }); }
  pdClose(){ const done = () => this.setState({ planDr: null }); const el = document.querySelector('.rpl-dr'), sc = document.querySelector('.rpl-scrim');
    let rm = false; try { rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
    if (!el || rm) return done();
    el.style.animation = 'none'; el.style.transition = 'transform .26s cubic-bezier(.4,0,1,1)'; el.style.transform = 'translateX(104%)'; if (sc) { sc.style.animation = 'none'; sc.style.opacity = '0'; }
    clearTimeout(this._pdT); this._pdT = setTimeout(done, 250); }
  pdDown(e){ const el = e.currentTarget; if (e.pointerType === 'mouse' && e.button !== 0) return; this._pd = { x: e.clientX, y: e.clientY, t: Date.now(), on: false, el, w: el.offsetWidth, id: e.pointerId }; this._pdMoved = false; }
  pdMove(e){ const p = this._pd; if (!p || p.id !== e.pointerId) return; const dx = e.clientX - p.x, dy = e.clientY - p.y;
    if (!p.on) { if (Math.abs(dy) > 12 && Math.abs(dy) > Math.abs(dx)) { this._pd = null; return; } if (dx > 12 && dx > Math.abs(dy) * 1.4) { p.on = true; try { p.el.setPointerCapture(e.pointerId); } catch (err) {} p.el.style.animation = 'none'; p.el.style.transition = 'none'; } else return; }
    this._pdMoved = true; const x = Math.max(0, dx); p.el.style.transform = 'translateX(' + x + 'px)'; const sc = document.querySelector('.rpl-scrim'); if (sc) { sc.style.animation = 'none'; sc.style.opacity = String(Math.max(0, 1 - x / p.w)); } }
  pdUp(e){ const p = this._pd; this._pd = null; if (!p || !p.on) return; const dx = Math.max(0, e.clientX - p.x), v = dx / Math.max(1, Date.now() - p.t);
    if (dx > p.w * 0.35 || (v > 0.6 && dx > 40)) this.pdClose();
    else { p.el.style.transition = 'transform .22s cubic-bezier(.32,.72,0,1)'; p.el.style.transform = 'translateX(0)'; const sc = document.querySelector('.rpl-scrim'); if (sc) { sc.style.transition = 'opacity .22s'; sc.style.opacity = '1'; } } }
  pdClickCap(e){ if (this._pdMoved) { this._pdMoved = false; e.stopPropagation(); e.preventDefault(); } }
  plReadFirst(pl, list){ const t = list.find(([b, ch]) => !(pl.read || {})[b + '.' + ch]) || list[0]; return t; }
  extraPlans(R){
    const s = this.state, plans = s.rPlans || [], today = pDayKey();
    const statusOf = (st) => st.finished ? ['Plan complete', 'var(--ok)'] : st.behind ? [st.behind + (st.behind === 1 ? ' day behind' : ' days behind'), 'var(--warn)'] : st.rest && st.todayDone ? ['Rest day', 'var(--muted)'] : st.todayDone ? ['Done for today', 'var(--ok)'] : ['On track', 'var(--ok)'];
    const markDay = (pl, list, on) => () => this.planUpd(pl.id, p => { const read = Object.assign({}, p.read); list.forEach(([b, ch]) => { if (on) read[b + '.' + ch] = today; else delete read[b + '.' + ch]; }); return Object.assign({}, p, {read}); });
    const remVals = (id, rem, set) => ({ remOn: rem.on ? 'true' : 'false', remTrack: rem.on ? 'var(--primary)' : 'var(--control, var(--line))', remKnob: rem.on ? '22px' : '2px', time: rem.time || '07:00',
      toggleRem: () => set(Object.assign({}, rem, {on: !rem.on})), onTime: (e) => set(Object.assign({}, rem, {time: e.target.value || '07:00'})),
      ics: () => this.toast('In the app this saves a calendar file with a daily reminder') });
    const remSet = (id) => (rem) => this.planUpd(id, p => Object.assign({}, p, {remind: rem}));
    const todayVals = (pl, st) => { const t = this.plReadFirst(pl, st.today), done = st.todayDone; return { hasToday: !st.finished && !(st.rest && done), todayK: done ? 'Today’s reading · done' : 'Today’s reading', ref: plGrpLabel(st.today), refSub: plSub(st.today),
      readLbl: 'Read ' + t[0] + ' ' + t[1], read: () => this.planOpenCh(t[0], t[1]), markLbl: done ? 'Done for today' : 'Mark read', markPressed: done ? 'true' : 'false', markC: done ? 'var(--ok)' : 'var(--ink)',
      mark: () => { if (markDay(pl, st.today, !done)() && !done) this.toast('Today’s reading is done'); } }; };
    R.plansMineT = plans.length > 1 ? 'Your plans' : 'Your plan';
    R.plansMine = plans.map(pl => { const st = this.planState(pl); if (!st) return null; const [stx, stc] = statusOf(st), n = st.def.days.length, rem = pl.remind || {};
      const from = Math.max(0, Math.min(st.idx - 2, n - 7)), dots = [];
      for (let d = from; d < Math.min(n, from + 7); d++) { const dt = plDateOf(pl, d), dn = st.done(d), isT = d === st.idx && !st.rest, missed = d < st.idx && !dn;
        dots.push({ n: String(d + 1), lbl: isT ? 'Today' : PL_WD[dt.getDay()], done: dn, notDone: !dn, cls: 'rpl-dot' + (dn ? ' d' : '') + (isT ? ' t' : '') + (missed ? ' m' : ''), aria: (isT ? 'Today, ' : PL_WDL[dt.getDay()] + ', ') + 'day ' + (d + 1) + (dn ? ', read' : missed ? ', not read' : '') }); }
      return Object.assign({ aria: st.def.name + ', ' + 'day ' + (st.idx + 1) + ' of ' + n + ', open plan', name: st.def.name, len: String(n), dayLabel: 'Day ' + (st.idx + 1) + ' of ' + n, status: stx, statusC: stc, pctLabel: st.pct + '%', pctW: st.pct + '%', dots,
        canCatch: st.behind > 0, catchUp: () => this.planCatchUp(pl.id), open: () => this.pdOpen(pl.id), menu: () => this.setState({ overlay: 'plMenu', plM: pl.id, toast: null }), sw: 'p:' + pl.id, menuA: 'Edit or delete ' + st.def.name, remTxt: rem.on ? 'Reminder at ' + plTime12(rem.time) : 'Reminder off', remOpen: () => this.setState({ planRem: pl.id }) }, todayVals(pl, st)); }).filter(Boolean);
    const grp = [['Under a month', d => d < 28], ['About a month', d => d >= 28 && d <= 35], ['Longer', d => d > 35]];
    const avail = planDefs().filter(d => !plans.some(p => p.id === d.id));
    R.plansGrp = grp.map(([name, f]) => ({ name, rows: avail.filter(d => f(d.days.length)).map(d => ({ name: d.name, len: String(d.days.length), pace: PL_PACE[d.id] || d.desc, aria: d.name + ', ' + d.days.length + ' days, ' + (PL_PACE[d.id] || d.desc || '') + ', preview', go: () => this.pdOpen(d.id) })) })).filter(g => g.rows.length);
    R.plansGrpOn = R.plansGrp.length > 0; R.plansAllOn = !R.plansGrpOn;
    // drawer
    const cur = s.planDr ? plans.find(p => p.id === s.planDr) || null : null, def = cur ? planDef(cur) : s.planDr ? planDefs().find(x => x.id === s.planDr) || null : null, cst = cur ? this.planState(cur) : null;
    R.pdOn = !!def && R.onPlans;
    let pd = { name:'', isNew:false, isMine:false, days:[], hasMore:false, footRead:false };
    if (def && !cur) { const n = def.days.length, lim = s.planDrN || 6, end = plDate(today, n - 1), now = new Date(), f = PL_FACT[def.id] || ['', ''];
      pd = Object.assign({ name: def.name, isNew: true, isMine: false, len: String(n), desc: PL_LEAD[def.id] || def.desc, paceN: f[0], paceU: f[1], endS: end.getDate() + ' ' + PL_MON[end.getMonth()],
        startNote: 'Day 1 is today, ' + PL_WDL[now.getDay()] + ' ' + now.getDate() + ' ' + PL_MONL[now.getMonth()],
        days: def.days.slice(0, lim).map((dl, d) => ({ cls: 'rpl-day', label: 'Day ' + (d + 1), ref: plGrpLabel(dl), sub: plHeadSub(dl), aria: 'Day ' + (d + 1) + ', ' + plGrpLabel(dl) + ', preview', open: () => this.lkOpen('ref', dl[0][0] + ' ' + dl[0][1]) })),
        hasMore: lim < n, moreLbl: 'Show all ' + n + ' days', more: () => this.setState({ planDrN: n }),
        start: () => { if (this.state.rPlans.some(p => p.id === def.id)) return; const plans2 = this.state.rPlans.concat([{ id: def.id, start: pDayKey(), read: {}, remind: Object.assign({}, this.state.pdRem) }]);
          if (this.planWrite(plans2, { planDrN: 6 })) this.toast('Plan started. Today’s reading is on Home'); }, footRead: false },
        remVals(def.id, s.pdRem || {on:true, time:'07:00'}, (rem) => this.setState({ pdRem: rem }))); }
    else if (def && cur && cst) { const [stx, stc] = statusOf(cst), n = cst.def.days.length, lim = s.planDrN || 6, from = Math.max(0, Math.min(cst.idx - 2, n - lim)), all = lim >= n, a = all ? 0 : from, z = all ? n : from + lim;
      pd = Object.assign({ name: def.name, isNew: false, isMine: true, dayLabel: 'Day ' + (cst.idx + 1) + ' of ' + n, status: stx, statusC: stc, pctW: cst.pct + '%', pctLabel: cst.pct + '% read', canCatch: cst.behind > 0, catchUp: () => this.planCatchUp(cur.id),
        days: cst.def.days.slice(a, z).map((dl, k) => { const d = a + k, isT = d === cst.idx, dn = cst.done(d), t = this.plReadFirst(cur, dl); return { cls: 'rpl-day' + (dn ? ' d' : '') + (isT ? ' t' : ''), label: isT ? 'Today' : 'Day ' + (d + 1), ref: plGrpLabel(dl), sub: plHeadSub(dl), aria: (isT ? 'Today' : 'Day ' + (d + 1)) + ', ' + plGrpLabel(dl) + ', preview',
          open: () => this.lkOpen('ref', t[0] + ' ' + t[1]), pressed: dn ? 'true' : 'false', markAll: markDay(cur, dl, !dn), markLabel: dn ? 'Mark day ' + (d + 1) + ' as not read' : 'Mark day ' + (d + 1) + ' as read' }; }),
        hasMore: !all, moreLbl: 'Show all ' + n + ' days', more: () => this.setState({ planDrN: n }),
        menu: () => this.setState({ overlay: 'plMenu', plM: cur.id, toast: null }) },
        remVals(cur.id, cur.remind || {}, remSet(cur.id)), (() => { const tv = todayVals(cur, cst); return Object.assign(tv, { footRead: tv.hasToday }); })()); }
    R.pd = pd;
    R.pdClose = () => this.pdClose(); R.pdDown = (e) => this.pdDown(e); R.pdMove = (e) => this.pdMove(e); R.pdUp = (e) => this.pdUp(e); R.pdClickCap = (e) => this.pdClickCap(e);
    // reminder sheet
    const rp = s.planRem ? plans.find(p => p.id === s.planRem) : null, rst = rp ? this.planState(rp) : null;
    R.prOn = !!rp && !!rst && R.onPlans && !R.pdOn;
    R.pr = rp && rst ? Object.assign({ name: rst.def.name }, remVals(rp.id, rp.remind || {}, remSet(rp.id))) : { name:'', remOn:'false', remTrack:'', remKnob:'2px', time:'07:00', toggleRem(){}, onTime(){}, ics(){} };
    R.prClose = () => this.setState({ planRem: null });
    R.plNew = () => this.plEdit(null); this.plVals(R); this.dvVals(R);
    return R;
  }
  planState(pl){
    const def = planDef(pl); if (!def) return null;
    const today = pDayKey(), idx = Math.max(0, Math.min(def.days.length - 1, plIdx(pl, today))), off = plOff(pl), rest = !!off && off.indexOf(new Date().getDay()) >= 0, read = pl.read || {};
    const done = (d) => def.days[d].every(([b, c]) => read[b + '.' + c]);
    let behind = 0; for (let d = 0; d < idx; d++) if (!done(d)) behind++;
    const firstOpen = def.days.findIndex((_, d) => !done(d)), total = def.days.reduce((m, d) => m + d.length, 0), nRead = def.own ? def.days.reduce((m, d) => m + d.filter(([b, c]) => read[b + '.' + c]).length, 0) : Object.keys(read).length;
    return { def, idx, today: def.days[idx], todayDone: done(idx), rest, behind, firstOpen, finished: firstOpen < 0, pct: Math.round(100 * Math.min(nRead, total) / total), done };
  }
  planWrite(plans, extra){ if (this.state.rPlanStoreError) { this.toast('Saved reading plans could not be read. No changes were made.'); return false; }
    try { localStorage.setItem(PLAN_STORE, JSON.stringify(plans)); } catch(e) { this.toast('Could not save the reading plan. Try again.'); return false; }
    this.setState(Object.assign({rPlans:plans},extra||{})); return true; }
  planUpd(id, fn){ return this.planWrite(this.state.rPlans.map(p => p.id === id ? fn(p) : p)); }
  plEdit(id){ const pl = id ? this.state.rPlans.find(p => p.id === id) : null; if (!pl) { const d = this.state.plB; this.setState({ overlay: 'plnew', plB: d && !d.id && d.b.length ? Object.assign({}, d, { v: 'form', err: '' }) : { id: null, n: '', b: [], p: 1, end: null, off: [], v: 'form', q: '', all: false, err: '' } }); return; }
    const def = planDef(pl), o = pl.own; let b, p = 1, end = null, off = [];
    if (o) { b = o.b.map(x => x.slice()); p = o.p; end = o.end; off = o.off.slice(); } else { b = []; const at = {}; def.days.forEach(d => d.forEach(([n, c]) => { const i = D.books.findIndex(x => x[0] === n); if (at[i] === undefined) { at[i] = b.length; b.push([i, c, c]); } else { const g = b[at[i]]; g[1] = Math.min(g[1], c); g[2] = Math.max(g[2], c); } })); const L = def.days.map(d => d.length); p = L.every((x, i) => x === L[0] || (i === L.length - 1 && x < L[0])) && L[0] <= 5 && L[0] !== 4 ? L[0] : 0; }
    if (!p) { const e = plDateOf(pl, def.days.length - 1), t = new Date(); end = pDayKey(e > t ? e : t); }
    this.setState({ overlay: 'plnew', plB: { id: pl.id, n: def.name, b: b, p: p, end: end, off: off, v: 'form', q: '', all: false, err: '', same: JSON.stringify([b, p, end]), off0: off.join() } }); }
  plChs(B){ const o = []; B.b.forEach(g => { for (let c = g[1]; c <= g[2]; c++) o.push([g[0], c]); }); return o; }
  plMake(B){ const cur = B.id ? this.state.rPlans.find(p => p.id === B.id) : null, read = cur ? cur.read || {} : {}, k = q => D.books[q[0]][0] + '.' + q[1], keep = cur && B.same === JSON.stringify([B.b, B.p, B.end]);
    if (keep) { const all = planDef(cur).days.map(d => d.map(q => [D.books.findIndex(x => x[0] === q[0]), q[1]])), op = all.findIndex(d => !d.every(q => read[k(q)])); return { days: all, from: op < 0 ? all.length : op, start: B.off0 === B.off.join() ? cur.start : plBack(B.off, op < 0 ? all.length - 1 : op) }; }
    const L = this.plChs(B), was = L.filter(q => read[k(q)]), L2 = L.filter(q => !read[k(q)]); let next; if (B.p || !B.end) next = plChunk(L2, B.p || 1); else { let n = 0; const t = new Date(); t.setHours(12, 0, 0, 0); const e = plDate(B.end, 0); e.setHours(13, 0, 0, 0); for (let i = 0; i < 4000 && t <= e; i++) { if (B.off.indexOf(t.getDay()) < 0) n++; t.setDate(t.getDate() + 1); } next = L2.length ? plSpread(L2, n) : []; }
    const size = Math.max(1, B.p || (next[0] ? next[0].length : 1)), past = plChunk(was, size), days = past.concat(next); return { days: days, from: past.length, start: plBack(B.off, next.length ? past.length : Math.max(0, past.length - 1)) }; }
  plName(B){ if (B.n.trim()) return B.n.trim().slice(0, 60); const L = B.b.map(g => D.books[g[0]][0]); return !L.length ? 'My plan' : L.length === 1 ? L[0] : L.length === 2 ? L[0] + ' and ' + L[1] : L[0] + ' to ' + L[L.length - 1]; }
  plSave(){ const B = this.state.plB; if (!B) return; if (!B.b.length) { this.setState({ plB: Object.assign({}, B, { err: 'Add at least one book first.' }) }); return; } const M = this.plMake(B); if (!M.days.length) return; const was = this.state.rPlans, own = { n: this.plName(B), b: B.b, p: B.p, end: B.p ? null : B.end, off: B.off, days: M.days };
    let next, id; if (B.id) { const cur = was.find(p => p.id === B.id); if (!cur) return; const all = {}; M.days.forEach(d => d.forEach(q => { all[D.books[q[0]][0] + '.' + q[1]] = 1; })); const read = {}; Object.keys(cur.read || {}).forEach(k => { if (all[k]) read[k] = cur.read[k]; }); id = cur.own ? cur.id : 'u' + Date.now().toString(36); next = was.map(p => p === cur ? Object.assign({}, cur, { id: id, own: own, start: M.start, read: read }) : p); }
    else { id = 'u' + Date.now().toString(36); next = was.concat([{ id: id, own: own, start: M.start, read: {}, remind: { on: true, time: '07:00' } }]); }
    if (!this.planWrite(next, this.state.planDr ? { planDr: id } : {})) return; this.setState({ overlay: null, plB: null }); if (B.id) this.toastAct('Plan changed', 'Undo', () => this.planWrite(was, this.state.planDr ? { planDr: B.id } : {})); else this.toast('Plan started. Today\u2019s reading is on Home'); }
  plVals(R){ const s = this.state, B = s.overlay === 'plnew' ? s.plB : null, put = x => this.setState({ plB: Object.assign({}, this.state.plB, { err: '' }, x) }), short = i => D.books[i][0].replace(/^Psalms$/, 'Psalms');
    const m = s.overlay === 'plMenu' ? (s.rPlans || []).find(p => p.id === s.plM) : null; R.ovPlM = !!m; R.plMT = m ? planDef(m).name : ''; R.plMEdit = () => this.plEdit(m.id);
    R.plMAgain = () => { const was = this.state.rPlans; if (this.planWrite(was.map(p => p.id === m.id ? Object.assign({}, p, { read: {}, start: plBack(plOff(p), 0) }) : p))) { this.setState({ overlay: null }); this.toastAct('Plan starts again today', 'Undo', () => this.planWrite(was)); } };
    R.plMDel = () => { const was = this.state.rPlans, dr = this.state.planDr; if (this.planWrite(was.filter(p => p.id !== m.id))) { this.setState({ overlay: null }); if (dr) this.pdClose(); this.toastAct('Plan deleted', 'Undo', () => this.planWrite(was)); } };
    R.ovPl = !!B; R.plForm = !!B && B.v === 'form'; R.plBooks = !!B && B.v === 'books'; R.plCh = !!B && B.v === 'ch'; R.plSub = R.plBooks || R.plCh; R.plToForm = () => put({ v: 'form', q: '', cA: null }); if (!B) return;
    R.plT = R.plForm ? (B.id ? 'Edit plan' : 'New reading plan') : R.plBooks ? 'Books to read' : short(B.b[B.ci][0]); R.plN = B.n; R.plNSet = e => put({ n: e.target.value }); R.plNPh = B.b.length ? this.plName(Object.assign({}, B, { n: '' })) : 'Like Letters of John'; R.plErr = B.err || ''; R.plHasErr = !!B.err;
    if (R.plForm) { R.plSel = B.b.map((g, i) => { const n = D.books[g[0]][1], one = g[1] === g[2], t = short(g[0]) + (g[1] === 1 && g[2] === n ? '' : ' ' + g[1] + (one ? '' : '\u2013' + g[2])); return { t: t, a: t + ', choose chapters', x: 'Remove ' + t, go: () => n > 1 ? put({ v: 'ch', ci: i, cA: null }) : 0, rm: () => put({ b: this.state.plB.b.filter((_, k) => k !== i) }) }; }); R.plAddL = B.b.length ? '+ Add books' : '+ Choose books'; R.plAdd = () => put({ v: 'books', q: '' });
      R.plPace = [1, 2, 3, 5].map(n => ({ t: n === 1 ? '1 chapter a day' : n + ' a day', on: B.p === n ? 'true' : 'false', go: () => put({ p: n }) })).concat([{ t: 'Finish by a date', on: B.p ? 'false' : 'true', go: () => { const d = new Date(); d.setDate(d.getDate() + 29); put({ p: 0, end: this.state.plB.end && this.state.plB.end >= pDayKey() ? this.state.plB.end : pDayKey(d), mon: null }); } }]);
      R.plByD = !B.p; if (!B.p) { const e = plDate(B.end, 0), M = B.mon ? plDate(B.mon, 0) : new Date(e.getFullYear(), e.getMonth(), 1), Y = M.getFullYear(), Q = M.getMonth(), n = new Date(Y, Q + 1, 0).getDate(), td = pDayKey(), mv = k => () => put({ mon: pDayKey(new Date(Y, Q + k, 1)) }), nw = new Date(); R.plMon = PL_MONL[Q] + ' ' + Y; R.plMonP = mv(-1); R.plMonN = mv(1); R.plMonNo = Y * 12 + Q <= nw.getFullYear() * 12 + nw.getMonth(); R.plWd = ['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(t => ({ t: t })); R.plCal = []; for (let i = 0; i < M.getDay(); i++) R.plCal.push({ sp: true, day: false }); for (let d = 1; d <= n; d++) { const k = pDayKey(new Date(Y, Q, d)); R.plCal.push({ sp: false, day: true, t: String(d), a: d + ' ' + PL_MONL[Q], on: k === B.end ? 'true' : 'false', no: k < td, go: () => put({ end: k }) }); } }
      R.plOffL = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((t, i) => ({ t: t, a: PL_WDL[i], on: B.off.indexOf(i) >= 0 ? 'true' : 'false', go: () => { const o = this.state.plB.off, h = o.indexOf(i) >= 0; if (!h && o.length >= 6) { this.toast('Keep at least one day for reading'); return; } put({ off: h ? o.filter(x => x !== i) : o.concat([i]).sort() }); } }));
      R.plRd = B.id ? [] : planDefs().filter(d => !(s.rPlans || []).some(p => p.id === d.id)).map(d => ({ n: String(d.days.length), t: d.name.replace(/ in (?:\d+ days|a month|a year)$/, ''), a: d.name + ', preview', go: () => { this.setState({ overlay: null, plB: null }); if (this.state.stack.slice(-1)[0] !== 'plans') this.push('plans'); this.pdOpen(d.id); } })); R.plRdOn = R.plRd.length > 0; R.plHas = B.b.length > 0; R.plDays = []; R.plMore = false; if (R.plHas) { const M = this.plMake(B), left = M.days.length - M.from, F = { start: M.start, own: { off: B.off } }, end = plDateOf(F, Math.max(0, M.days.length - 1)), lim = B.all ? M.days.length : M.from + 4, y = end.getFullYear() !== new Date().getFullYear() ? ' ' + end.getFullYear() : ''; R.plSum = left ? left + (left === 1 ? ' reading' : ' readings') + ', last one on ' + end.getDate() + ' ' + PL_MONL[end.getMonth()] + y : 'You have read all of it';
        R.plDays = M.days.slice(M.from, lim).map((d, i) => { const t = plDateOf(F, M.from + i); return { d: PL_WD[t.getDay()] + ' ' + t.getDate() + ' ' + PL_MON[t.getMonth()], r: plGrpLabel(d.map(q => [D.books[q[0]][0], q[1]])) }; }); R.plMore = lim < M.days.length; R.plMoreL = 'Show all ' + left + ' days'; R.plMoreGo = () => put({ all: true }); }
      R.plGoL = B.id ? 'Save changes' : 'Start plan'; R.plGo = () => this.plSave(); }
    if (R.plBooks) { const has = i => B.b.some(g => g[0] === i), q = B.q.trim().toLowerCase(), add = L => { const b = this.state.plB.b.slice(); L.forEach(i => { if (!b.some(g => g[0] === i)) b.push([i, 1, D.books[i][1]]); }); return b; }, rg = (a, z) => { const o = []; for (let i = a; i <= z; i++) o.push(i); return o; }; R.plQ = B.q; R.plQSet = e => put({ q: e.target.value });
      R.plSets = q ? [] : [['Old Testament', 0, 38], ['New Testament', 39, 65], ['Gospels', 39, 42], ['Paul\u2019s letters', 44, 56], ['Wisdom', 17, 21], ['Law', 0, 4]].map(x => { const L = rg(x[1], x[2]), on = L.every(has); return { t: x[0], on: on ? 'true' : 'false', go: () => put({ b: on ? this.state.plB.b.filter(g => L.indexOf(g[0]) < 0) : add(L) }) }; }); R.plSetsOn = !q;
      R.plBk = D.books.map((x, i) => ({ i: i, t: x[0], c: x[1] })).filter(x => !q || x.t.toLowerCase().indexOf(q) >= 0).map(x => ({ t: x.t, c: x.c + (x.c === 1 ? ' chapter' : ' chapters'), on: has(x.i) ? 'true' : 'false', go: () => put({ b: has(x.i) ? this.state.plB.b.filter(g => g[0] !== x.i) : add([x.i]) }) })); R.plNoBk = !R.plBk.length; R.plOk = R.plToForm; R.plOkL = B.b.length ? 'Done \u00B7 ' + B.b.length + (B.b.length === 1 ? ' book' : ' books') : 'Done'; }
    if (R.plCh) { const g = B.b[B.ci], n = D.books[g[0]][1], set = (a, z, cA) => put({ b: this.state.plB.b.map((x, k) => k === B.ci ? [x[0], a, z] : x), cA: cA }); R.plChT = B.cA ? 'Now tap the last chapter' : 'Tap the first chapter, then the last'; R.plChL = []; for (let c = 1; c <= n; c++) R.plChL.push({ t: String(c), a: 'Chapter ' + c, on: c >= g[1] && c <= g[2] ? 'true' : 'false', go: () => B.cA ? set(Math.min(B.cA, c), Math.max(B.cA, c), null) : set(c, c, c) }); R.plAllCh = () => set(1, n, null); R.plOk = R.plToForm; R.plOkL = 'Done'; } }
  planCatchUp(id){ if (this.planUpd(id, p => { const st = this.planState(p); if (!st || st.firstOpen < 0) return p; return Object.assign({}, p, {start: plBack(plOff(p), st.firstOpen)}); })) this.toast('Plan moved: you continue from where you left off, starting today'); }
  planOpenCh(b, c){ this.openPassage(b, c); }
  vals() {
    const s = this.state;
    const top = s.stack.length ? s.stack[s.stack.length-1] : null;
    const pg = (name) => top === name;
    const wnAll = Array.isArray(s.wn) ? s.wn : [];
    const wnRun = s.rv || BUILD;
    const wnNext = s.updOn && wnAll[0] && wnAll[0].v !== wnRun ? wnAll[0] : null;
    const lay = s.layout;
    const planObj = s.plan ? PLANS.find(p => p.id === s.plan) : null;
    const themeBtns = [['eink','Paper','#D3D4CF','#1C1D1A'],['paper','Cream','#FFFBF7','#222222'],['white','White','#FFFFFF','#222222'],['dark','Dark','#121212','#F2F2F2']].map(t => ({ name:t[1], swatch:t[2], ink:t[3], pressed: s.theme === t[0] ? 'true':'false', pick: () => this.dsTheme(t[0]) }));
    const DS = this.dsGet();
    const dsSw = on => ({ on: on ? 'true' : 'false', knob: on ? '22px' : '2px', track: on ? 'var(--primary)' : 'var(--line)' });
    const dsN = { eink: 'Paper', paper: 'Cream', white: 'White', dark: 'Dark' };
    const dsVals = { dsAuto: dsSw(DS.auto), dsAutoOn: !!DS.auto, dsPh: DS.by === 'phone', dsClk: DS.by !== 'phone', dsPhP: DS.by === 'phone' ? 'true' : 'false', dsClkP: DS.by === 'phone' ? 'false' : 'true', dsPhS: 'background:' + (DS.by === 'phone' ? 'var(--raised)' : 'transparent') + ';color:' + (DS.by === 'phone' ? 'var(--ink)' : 'var(--muted)'), dsClkS: 'background:' + (DS.by === 'phone' ? 'transparent' : 'var(--raised)') + ';color:' + (DS.by === 'phone' ? 'var(--muted)' : 'var(--ink)'), dsPhGo: () => this.dsSet({ by: 'phone' }), dsClkGo: () => this.dsSet({ by: 'clock' }), dsAutoGo: () => this.dsSet({ auto: !this.dsGet().auto, by: this.dsGet().by || 'phone', day: this.dsGet().day || (s.theme === 'dark' ? 'eink' : s.theme) }), dsAutoT: DS.auto && DS.by === 'phone' ? dsN[DS.day] + ' when your phone is light, ' + dsN[DS.night] + ' when it\u2019s dark' : DS.auto ? dsN[DS.day] + ' by day, ' + dsN[DS.night] + ' from ' + plTime12(DS.from) : 'Follows your phone\u2019s light or dark setting, or the time', dsDay: DS.day, dsNight: DS.night, dsDaySet: e => this.dsSet({ day: e.target.value }), dsNightSet: e => this.dsSet({ night: e.target.value }), dsFrom: DS.from, dsTo: DS.to, dsFromSet: e => { if (e.target.value) this.dsSet({ from: e.target.value }); }, dsToSet: e => { if (e.target.value) this.dsSet({ to: e.target.value }); },
      dsB: DS.b, dsBP: Math.round((DS.b - 30) / 70 * 100), dsBSet: e => { const v = parseInt(e.target.value, 10); if (v >= 30 && v <= 100 && v !== this.dsGet().b) this.dsSet({ b: v }); }, dsDim: dsSw(DS.dim), dsDimGo: () => this.dsSet({ dim: !this.dsGet().dim }), dsDimT: 'From ' + plTime12(DS.from) + ' to ' + plTime12(DS.to) };
    const tcOn = lay === 'single' && !!s.col2 && s.tab === 'read' && !s.stack.length;
    const rFont = tcOn ? s.c2font : s.font;
    const rFs = tcOn ? s.c2fs : s.fs;
    const fsLo = tcOn ? 11 : 14;
    const fsHi = tcOn ? 24 : 28;
    const fsDf = tcOn ? 15 : 18;
    const rFsTo = n => { n = Math.max(fsLo, Math.min(fsHi, n)); if (n === rFs) return; if (tcOn) this.c2Set({ fs: n }); else this.rdHold(() => this.setState({ fs: n })); };
    const fontBtns = Object.keys(FONTS).map(f => ({ name: f, family:FONTS[f], cls: rFont === f ? 'dsf on' : 'dsf', pressed: rFont === f ? 'true':'false', pick: () => { if (tcOn) this.c2Set({ font: f }); else this.rdHold(() => this.setState({font:f}), FONTS[f]); } }));
    const origBtns = [['original','Original'],['translit','Transliteration'],['both','Both']].map(t => ({ name:t[1], pressed: s.orig === t[0] ? 'true':'false', bg: s.orig === t[0] ? 'var(--raised)' : 'transparent', fg: s.orig === t[0] ? 'var(--ink)' : 'var(--muted)', pick: () => this.setState({orig:t[0]}) }));
    const spacingBtns = [['compact','Compact'],['comfortable','Comfortable'],['airy','Airy']].map(t => ({ name:t[1], cls: s.spacing === t[0] ? 'chip on' : 'chip', pressed: s.spacing === t[0] ? 'true':'false', pick: () => this.rdHold(() => this.setState({spacing:t[0]})) }));
    const sw = (on) => ({ on: on ? 'true':'false', knob: on ? '22px' : '2px', track: on ? 'var(--primary)' : 'var(--line)' });
    const ov = s.overlay;
    const tour = TOUR[s.tour - 1] || TOUR[0];
    const R = {
      ovSub: s.ovFrom === 'menu',
      ovBack: () => this.ovBack(),
      readFont: (FONTS[rFont] || FONTS.Literata),
      fs: rFs,
      ...(() => { const S = this.tsSteps(), d = this.dsGet(), v = this.tsNow(), ph = !!d.tsPh && this.tsCan(); let i = 0; S.forEach((x, k) => { if (Math.abs(x - v) < Math.abs(S[i] - v)) i = k; }); const to = k => { const x = S[Math.max(0, Math.min(S.length - 1, k))]; if (x === this.dsGet().ts && !ph) return; this.dsSet({ ts: x, tsPh: false }); this.hap('tick'); }; return { tsL: Math.round(v * 100) + '%', tsI: String(i), tsP: Math.round(i / (S.length - 1) * 100), tsSet: e => { const k = parseInt(e && e.target && e.target.value, 10); if (k >= 0) to(k); }, tsUp: () => to(i + 1), tsDn: () => to(i - 1), tsRs: () => to(1), tsIsPh: this.tsCan(), tsSw: { on: ph ? 'true' : 'false', knob: ph ? '22px' : '2px', track: ph ? 'var(--primary)' : 'var(--line)' }, tsPhGo: () => this.dsSet({ tsPh: !ph, ts: ph ? S[i] : d.ts }) }; })(),
      fsLab: tcOn ? 'Bible text in two columns' : 'Bible text',
      fsDef: fsDf,
      fsMin: fsLo,
      fsMax: fsHi,
      onOffline: pg('offline'),
      onPlans: pg('plans'),
      onCalendar: pg('calendar'),
      onAbout: pg('about'),
      onPrivacy: pg('privacy'),
      ovMenu: ov === 'menu',
      ovSettings: ov === 'settings',
      ovDisplay: ov === 'display',
      anyScrim: !!ov && ov !== 'verse' && ov !== 'layout' && !((ov === 'study' || ov === 'lk') && this.stPage()),
      closeOverlay: () => ov === 'qnote' && s.qnRet ? this.qnClose(false) : ov === 'stedit' ? (this.stxFirst(), this.setState({ overlay: s.stFrom === 'study' ? 'study' : s.stFrom === 'settings' ? 'settings' : null })) : (ov === 'hlpick' || ov === 'tags') && s.sel ? this.setState({overlay:'verse', hpEdit:false, hpEd:null, tagNew:''}) : this.setState({overlay:null, sel: ov === 'verse' || ov === 'share' || ov === 'study' ? null : s.sel}),
      ...this.rcVals(),
      calToday: 'Today, ' + new Date().getDate() + ' ' + new Date().toLocaleDateString('en-US', { month: 'long' }),
      openContinue: () => this.openPassage(s.book, s.ch, this._rdKey === s.book + s.ch ? (this._rdV || 1) : 1, { quiet: 1 }),
      planTitle: planObj ? planObj.t : 'Start a plan',
      menuPlans: () => this.push('plans'),
      menuCalendar: () => this.push('calendar'),
      menuOffline: () => { this.push('offline'); dlScan('BSB'); dlScan('KJV'); },
      menuSettings: () => this.ovGo(() => this.setState({overlay:'settings'})),
      menuTour: () => this.setState({overlay:null, tour:1}),
      menuAbout: () => this.push('about'),
      menuPriv: () => this.push('privacy'),
      menuShareApp: () => this.push('shareapp'),
      menuMe: () => this.ovGo(() => this.meOpen()),
      menuRemind: () => this.ovGo(() => this.rmOpen()),
      menuFb: () => this.ovGo(() => this.fbOpen()),
      fsPct: Math.round((rFs - fsLo) / (fsHi - fsLo) * 100),
      fsSlide: (e) => { const v = parseInt((e && e.target && e.target.value) || '', 10); if (v) rFsTo(v); },
      fsReset: () => rFsTo(fsDf),
      fsDown: () => rFsTo(rFs - 1),
      fsUp: () => rFsTo(rFs + 1),
      themeBtns: themeBtns,
      ...dsVals,
      fontBtns: fontBtns,
      origBtns: origBtns,
      spacingBtns: spacingBtns,
      vnumSw: sw(s.vnums),
      redSw: sw(s.red),
      xrMarkSw: sw(s.xrMarks),
      picSw: sw(s.pics),
      mbpSw: sw(s.mbPen),
      flipMbp: () => this.rdHold(() => this.setState({mbPen: !this.state.mbPen})),
      flipPics: () => this.rdHold(() => this.setState({pics: !this.state.pics})),
      flipXRMarks: () => this.rdHold(() => this.setState({xrMarks: !this.state.xrMarks})),
      flipVnums: () => this.rdHold(() => this.setState({vnums: !s.vnums})),
      flipRed: () => this.setState({red: !s.red}),
      ovBkRes: ov === 'bkres' && !!s.bkRes,
      bkResT: s.bkRes ? s.bkRes.title : '',
      bkResRows: (s.bkRes && s.bkRes.rows || []).map(r => ({ t: r.t, s: r.s, ic: r.k === 'ok' ? '\u2713' : r.k === 'in' ? '+' : r.k === 'keep' ? '\u21C4' : '!', icSt: 'flex:none;width:30px;height:30px;border-radius:15px;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:calc(15px*var(--ts,1));' + (r.k === 'ok' ? 'background:var(--ok-tint);color:var(--ok)' : r.k === 'keep' || r.k === 'in' ? 'background:var(--chip);color:var(--link)' : 'background:var(--chip);color:var(--warn)') })),
      bkResHasPri: !!(s.bkRes && s.bkRes.pri),
      bkResPriL: s.bkRes && s.bkRes.pri || '',
      bkResPri: () => { const go = s.bkRes && s.bkRes.priGo; if (/^ask:/.test(go || '')) { this.bkAskEnd(go.slice(4)); return; } if (go === 'share') { if (this._bkShare) this._bkShare(); return; } this.setState({ overlay: null }); if (go === 'light') { const L = this._bkLight; this._bkLight = null; if (L) L(); return; } if (go === 'save') setTimeout(() => this.bkSave(), 50); if (go === 'note') { const n = (this.state.notes || []).find(x => x.id === s.bkRes.noteId); if (n) setTimeout(() => this.push('note', { edit: Object.assign({}, n), overlay: null }), 50); else this.toast('That note is no longer here.'); } },
      bkResSecL: s.bkRes && s.bkRes.sec || 'Done',
      bkResSec: () => { if (/^ask:/.test(s.bkRes && s.bkRes.secGo || '')) { this.bkAskEnd(s.bkRes.secGo.slice(4)); return; } if (s.bkRes && s.bkRes.secGo === 'share') { if (this._bkShare) this._bkShare(); return; } this.setState({ overlay: null }); },
      bkResSecSt: s.bkRes && s.bkRes.pri ? 'flex:none' : 'flex:1',
      saveBackup: () => this.bkSave(),
      encOn: !!s.encOn,
      encT: s.encOn ? 'Backups are locked' : 'Backups are not locked',
      encS: s.encOn ? 'Opened with your passphrase or recovery key' : 'Anyone with the file can read your notes',
      encA: s.encOn ? 'Change' : 'Lock them',
      alCan: !!s.alCan,
      alTap: () => this.alTap(),
      alT: 'Unlock with ' + ((window.VLOCK && window.VLOCK.bio) || 'Face ID') + (s.alOn ? ' is on' : ''),
      alA: s.alOn ? 'Turn off' : 'Turn on',
      encSet: s.encStep === 'set',
      encKey: s.encStep === 'key',
      encUnlock: s.encStep === 'unlock',
      encErr: s.encErr || '',
      encHasErr: !!s.encErr,
      encRecKey: s.encRecKey || '',
      encFile: s.encFile || '',
      encNotSaved: s.encSaved ? 'false' : 'true',
      encNextL: s.encBusy ? 'Working\u2026' : 'Continue',
      encGoL: s.encBusy ? 'Opening\u2026' : 'Open backup',
      encOpenL: s.encRec ? 'Recovery key' : 'Passphrase',
      encOpenCls: s.encRec ? '' : 'vb-secret',
      encSwapL: s.encRec ? 'Use passphrase instead' : 'Use recovery key instead',
      encOpen: () => this.encOpen(),
      encClose: () => this.encClose(),
      encNext: () => this.encNext(),
      encFinish: () => this.encFinish(),
      encOff: () => this.encOff(),
      encUnlockGo: () => this.encUnlockGo(),
      encSwap: () => { const el = document.getElementById('vb-enc-open'); if (el) el.value = ''; this.setState({ encRec: !s.encRec, encErr: '' }); },
      encShow: ev => { const on = ev.target.checked; ['vb-enc-1', 'vb-enc-2'].forEach(id => { const el = document.getElementById(id); if (el) window.vbMask(el, on); }); },
      encSavedT: ev => this.setState({ encSaved: !!ev.target.checked }),
      encCopy: () => { const ok = () => this.toast('Recovery key copied'); try { navigator.clipboard.writeText(s.encRecKey).then(ok, () => this.toast('Could not copy')); } catch (e) { this.toast('Could not copy'); } },
      restoreBackup: () => { const e = document.getElementById('vb-in-restore'); if (e) e.click(); },
      onRestoreFile: ev => this.bkRestore(ev),
      updOn: !!s.updOn,
      updBar: !!s.updOn && (!s.updHide || !!s.updWorking) && !(s.stack.length && s.stack[s.stack.length - 1] === 'about'),
      updBarCls: (s.overlay || s.stack.length) ? 'updlow' : '',
      updLater: () => this.setState({ updHide: true }),
      updWorking: !!s.updWorking,
      updWorkingA: s.updWorking ? 'true' : 'false',
      updLabel: s.updWorking ? 'Updating…' : 'Update',
      updNowLabel: s.updWorking ? 'Updating…' : 'Update now',
      updNext: wnNext ? wnNext.title : '',
      updNextHas: !!wnNext,
      updBusy: !!s.updBusy,
      updBusyA: s.updBusy ? 'true' : 'false',
      checkLabel: s.updBusy ? 'Checking…' : 'Check for updates',
      applyUpd: () => this.applyUpdate(),
      checkUpd: () => this.checkUpdate(true),
      tourOn: s.tour > 0,
      tourT: tour.t,
      tourD: tour.d,
      tourStep: 'Step ' + s.tour + ' of ' + TOUR.length,
      tourNextLabel: s.tour >= TOUR.length ? 'Done' : 'Next',
      tourNext: () => this.setState({tour: s.tour >= TOUR.length ? 0 : s.tour + 1}),
      tourSkip: () => this.setState({tour:0}),
      toast: s.toast || '',
      hasToast: !!s.toast,
      urProgName: ({ page: 'Page', pct: 'Percent', left: 'Pages left', off: 'Off' })[s.urProg || 'page'],
      urProgOpen: !!s.urProgOpen,
      urProgOpenA: s.urProgOpen ? 'true' : 'false',
      urProgMenu: () => this.setState({ urProgOpen: !this.state.urProgOpen }),
      hapSw: { on: s.hap !== false ? 'true' : 'false', knob: s.hap !== false ? '22px' : '2px', track: s.hap !== false ? 'var(--primary)' : 'var(--line)' },
      jnSw: { on: this.jnOff() ? 'false' : 'true', knob: this.jnOff() ? '2px' : '22px', track: this.jnOff() ? 'var(--line)' : 'var(--primary)' },
      jnSwGo: () => { try { localStorage.setItem('verbo-jndot', this.jnOff() ? '1' : '0'); } catch (e) {} this.setState({ jnZ: Date.now() }); },
      flipHap: () => { const nv = this.state.hap === false; try { localStorage.setItem('verbo-hap', nv ? '1' : '0'); } catch (e) {} this.setState({ hap: nv }, () => { if (nv) this.hap('tick'); }); },
      hapNote: (function () { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } })(),
      urProgBtns: [['Page', 'page'], ['Percent', 'pct'], ['Pages left', 'left'], ['Off', 'off']].map(m => ({ name: m[0], cls: (s.urProg || 'page') === m[1] ? 'chip on' : 'chip', pressed: (s.urProg || 'page') === m[1] ? 'true' : 'false', pick: () => { this.setState({ urProg: m[1], urProgOpen: false }, () => this.urProg()); try { localStorage.setItem('verbo-urprog', m[1]); } catch (e) {} } }))
    };
    this.hostVals(R, top); this.stxVals(R); this.extraMe(R); this.extraPlans(R); this.extraOff(R); this.hostAfter(R, top);
    return R;
  }
}
return { Live, FONTS, THEMES, start: PLANS_START } }
