// Made from app.js by extract.mjs. Don't change it here
const ilCap = t => t ? t.charAt(0).toUpperCase() + t.slice(1) : t;
const IL_CASE = { N:['n','nominative'], G:['g','genitive'], D:['d','dative'], A:['a','accusative'], V:['v','vocative'] };
const IL_NUM = { S:['s','singular'], P:['p','plural'] }, IL_GEN = { M:['m','masculine'], F:['f','feminine'], N:['n','neuter'] };
const IL_PER = { 1:'1st person', 2:'2nd person', 3:'3rd person' };
function ilCng(r, full){
  const c = IL_CASE[r[0]], n = IL_NUM[r[1]], g = IL_GEN[r[2]];
  if (!full) return [c && c[0], n && n[0], g && g[0]].filter(Boolean).join('');
  return [c && c[1], n && n[1], g && g[1]].filter(Boolean).join(' · ');
}
const IL_GT = { P:['pres','present'], I:['impf','imperfect'], F:['fut','future'], A:['aor','aorist'], R:['perf','perfect'], L:['plpf','pluperfect'] };
const IL_GV = { A:['act','active'], M:['mid','middle'], P:['pass','passive'], E:['m/p','middle or passive'], D:['mid','middle'], O:['pass','passive'], N:['m/p','middle or passive'], Q:['pass','passive'], X:['',''] };
const IL_GM = { I:['ind','indicative'], S:['subj','subjunctive'], O:['opt','optative'], M:['imv','imperative'], N:['inf','infinitive'], P:['ptc','participle'], R:['ptc','participle'] };
const IL_GP = { N:['noun','noun'], A:['adj','adjective'], T:['art','article'], D:['dem','demonstrative pronoun'], R:['rel','relative pronoun'], P:['pron','personal pronoun'], F:['refl','reflexive pronoun'], C:['recip','reciprocal pronoun'], I:['interr','interrogative pronoun'], X:['indef','indefinite pronoun'], Q:['corr','correlative pronoun'], K:['corr','correlative pronoun'], S:['poss','possessive pronoun'] };
const IL_GW = { PREP:['prep','preposition'], CONJ:['conj','conjunction'], ADV:['adv','adverb'], PRT:['particle','particle'], COND:['if','conditional'], INJ:['interj','interjection'], HEB:['Hebrew','Hebrew word'], ARAM:['Aramaic','Aramaic word'] };
function gkParse(code, full){
  code = String(code || '').trim(); if (!code) return '';
  if (code.indexOf('+') > 0) { const a = code.split('+').map(x => x.trim().replace(/^G\d+[A-Z]?=/, '')).filter(x => x && !/^G\d/.test(x)).map(x => gkParse(x, full)); return a.join(' + ') + (full ? ' (two words joined)' : ''); }
  const p = code.split('-'), h = p[0];
  if (IL_GW[h]) {
    if (p[1] === 'N') return full ? 'Negative ' + IL_GW[h][1] : 'neg';
    if (p[1] === 'I') return full ? 'Interrogative ' + IL_GW[h][1] : 'interr';
    if (h === 'ADV' && p[1] === 'C') return full ? 'Comparative adverb' : 'adv comp';
    return full ? ilCap(IL_GW[h][1]) : IL_GW[h][0];
  }
  if (h === 'V') {
    const m = (p[1] || '').match(/^(2?)([PIFARL])([AMPEDONQX])([ISOMNPR])$/); if (!m) return full ? 'Verb' : 'verb';
    const t = IL_GT[m[2]], v = IL_GV[m[3]], md = IL_GM[m[4]], r = p[2] || '';
    const out = full ? [(m[1] ? 'second ' : '') + t[1], v[1], md[1]] : [t[0], v[0], md[0]];
    if (/^[123][SP]$/.test(r)) out.push(full ? IL_PER[r[0]] + ' · ' + IL_NUM[r[1]][1] : r[0] + IL_NUM[r[1]][0]);
    else if (/^[NGDAV][SP][MFN]?$/.test(r)) out.push(ilCng(r, full));
    return full ? ilCap(out.filter(Boolean).join(' · ')) : out.filter(Boolean).join(' ');
  }
  const pos = IL_GP[h]; if (!pos) return full ? code : code.toLowerCase();
  let r = p[1] || '', per = '', name = pos;
  if (h === 'N' && /I$/.test(r)) { const k = { PRI:['name','name (does not change form)'], LI:['letter','letter'], OI:['noun','noun (does not change form)'] }[r] || ['noun','noun']; return full ? ilCap(k[1]) : k[0]; }
  if (h === 'A' && /I$/.test(r)) return full ? 'Number' : 'num';
  if (h === 'N' && p[2] === 'P') name = ['name', 'proper name'];
  if (h === 'N' && p[2] === 'L') name = ['place', 'place name'];
  if (h === 'N' && p[2] === 'T') name = ['title', 'title'];
  if (h === 'S') { const m2 = r.match(/^([123])([SP])(.*)$/); if (m2) { per = m2[1]; r = m2[3]; } }
  else if (/^[123]/.test(r)) { per = r[0]; r = r.slice(1); }
  if (full) { const parts = [ilCap(name[1])]; if (per) parts.push(IL_PER[per]); if (r) parts.push(ilCng(r, true)); return parts.filter(Boolean).join(' · '); }
  return [name[0], per, r ? ilCng(r, false) : ''].filter(Boolean).join(' ');
}
const IL_HS = { q:'qal', N:'niphal', p:'piel', P:'pual', h:'hiphil', H:'hophal', t:'hithpael', o:'polel', O:'polal', r:'hithpolel', m:'poel', M:'poal', k:'palel', K:'pulal', Q:'qal passive', l:'pilpel', L:'polpal', f:'hithpalpel', D:'nithpael', j:'pealal', i:'pilel', u:'hothpaal', c:'tiphil', v:'hishtaphel', w:'nithpalel', y:'nithpoel', z:'hithpoel' };
const IL_AS = { q:'peal', Q:'peil', u:'hithpeel', p:'pael', P:'ithpaal', M:'hithpaal', a:'aphel', h:'haphel', s:'saphel', e:'shaphel', H:'hophal', i:'ithpeel', t:'hishtaphel', v:'ishtaphel', w:'hithaphel', o:'polel', z:'ithpoel', r:'hithpolel', f:'hithpalpel', b:'hephal', c:'tiphel', m:'poel', l:'palpel', L:'ithpalpel', O:'ithpolel', G:'ittaphal' };
const IL_HSS = { niphal:'niph', hiphil:'hiph', hophal:'hoph', hithpael:'hith', 'qal passive':'qal pass' };
const IL_HT = { p:['perf','perfect'], q:['weqatal','perfect with and'], i:['impf','imperfect'], w:['wayyiqtol','imperfect with and'], h:['coh','cohortative'], j:['juss','jussive'], v:['imv','imperative'], r:['ptc','participle'], s:['pass ptc','passive participle'], a:['inf abs','infinitive absolute'], c:['inf cs','infinitive construct'] };
const IL_HG = { m:'masculine', f:'feminine', b:'both genders', c:'common' }, IL_HN = { s:'singular', p:'plural', d:'dual' }, IL_HST = { a:'', c:'construct', d:'determined' };
function hbPgn(r, full){
  const m = String(r || '').match(/^([123])?([mfbc])?([spd])?([acd])?$/); if (!m) return '';
  if (!full) return [(m[1] || '') + (m[2] || '') + (m[3] || ''), m[4] === 'c' ? 'cstr' : ''].filter(Boolean).join(' ');
  return [m[1] && IL_PER[m[1]], m[2] && IL_HG[m[2]], m[3] && IL_HN[m[3]], m[4] && IL_HST[m[4]]].filter(Boolean).join(' · ');
}
function hbPart(x, aram, full){
  const c = x.charAt(0), t = x.charAt(1), rest = x.slice(2);
  const W = (a, b) => full ? b : a;
  if (c === 'V') { const st = (aram ? IL_AS : IL_HS)[t] || 'verb', ty = IL_HT[x.charAt(2)] || ['', ''], pg = hbPgn(x.slice(3), full);
    return full ? [ilCap(st), ty[1], pg].filter(Boolean).join(' · ') : [IL_HSS[st] || st, ty[0], pg].filter(Boolean).join(' '); }
  if (c === 'N') { const k = { c:['noun','noun'], g:['people','people name'], p:['name','proper name'], x:['noun','noun'] }[t] || ['noun','noun'];
    if (t === 'p') { const g = { m:'person', f:'person', l:'place', t:'title' }[x.charAt(2)]; return W(g === 'place' ? 'place' : 'name', ilCap(g === 'place' ? 'place name' : (g === 'title' ? 'title' : 'proper name'))); }
    const pg = hbPgn(rest, full); return full ? [ilCap(k[1]), pg].filter(Boolean).join(' · ') : [k[0], pg].filter(Boolean).join(' '); }
  if (c === 'A') { const k = { a:['adj','adjective'], c:['num','number'], g:['people','people name'], o:['ord','ordinal number'] }[t] || ['adj','adjective'], pg = hbPgn(rest, full);
    return full ? [ilCap(k[1]), pg].filter(Boolean).join(' · ') : [k[0], pg].filter(Boolean).join(' '); }
  if (c === 'P') { const k = { d:['dem','demonstrative pronoun'], f:['indef','indefinite pronoun'], i:['interr','interrogative pronoun'], p:['pron','personal pronoun'], r:['rel','relative pronoun'] }[t] || ['pron','pronoun'], pg = hbPgn(rest, full);
    return full ? [ilCap(k[1]), pg].filter(Boolean).join(' · ') : [k[0], pg].filter(Boolean).join(' '); }
  if (c === 'T') { const k = { a:['affirm','affirming word'], d:['the','article “the”'], e:['exhort','word of urging'], i:['interr','question word'], j:['interj','interjection'], m:['dem','pointing word'], n:['neg','negative'], o:['obj','object marker'], r:['rel','relative word'] }[t] || ['particle','particle']; return W(k[0], ilCap(k[1])); }
  if (c === 'R') return t === 'd' ? W('prep + the', 'Preposition with “the”') : W('prep', 'Preposition');
  if (c === 'C') return W('conj', 'Conjunction');
  if (c === 'c') return W('conj', 'Conjunction');
  if (c === 'D') return W('adv', 'Adverb');
  if (c === 'S') { if (t === 'p') { const pg = hbPgn(rest, full); return full ? 'Attached pronoun · ' + pg : 'suf ' + pg; } return W('suf', { d:'Direction ending', h:'Added ending', n:'Added ending' }[t] || 'Ending'); }
  return x;
}
// one Word study sheet: the exact sense of a word, and its grammar as rows of plain words
const WS_PRO = { '1cs':'my, me', '2ms':'your, you', '2fs':'your, you', '3ms':'his, him', '3fs':'her', '1cp':'our, us', '2mp':'your, you', '2fp':'your, you', '3mp':'their, them', '3fp':'their, them', '1bs':'my, me', '1bp':'our, us' };
function wsRows(code, ot){
  code = String(code || '').trim(); const R = []; if (!code) return R; const add = (k, v) => { if (v) R.push({ k: k, v: v }); };
  if (ot) {
    const aram = code.charAt(0) === 'A', parts = (/^[HA]/.test(code) ? code.slice(1) : code).split('/').filter(Boolean);
    let mi = parts.findIndex(x => /^[VNAP]/.test(x)); if (mi < 0) mi = parts.length - 1;
    const main = parts[mi] || '', c = main.charAt(0), t = main.charAt(1);
    add('Language', aram ? 'Aramaic' : 'Hebrew');
    const pg = r => { const m = String(r || '').match(/^([123])?([mfbc])?([spd])?([acd])?$/) || []; return { p: m[1] ? IL_PER[m[1]] : '', g: m[2] ? ilCap(IL_HG[m[2]]) : '', n: m[3] ? ilCap(IL_HN[m[3]]) : '', s: m[4] === 'c' ? 'Construct (joined to the next word, like “of”)' : m[4] === 'a' ? 'Absolute (stands alone)' : m[4] === 'd' ? 'Determined (“the”)' : '' }; };
    if (c === 'V') { const x = pg(main.slice(3)); add('Part of speech', 'Verb'); add('Stem', ilCap((aram ? IL_AS : IL_HS)[t] || '')); add('Form', ilCap((IL_HT[main.charAt(2)] || ['', ''])[1])); add('Person', x.p); add('Gender', x.g); add('Number', x.n); add('State', x.s); }
    else if (c === 'N' || c === 'A' || c === 'P') { const x = pg(main.slice(2)); add('Part of speech', ilCap(hbPart(main.slice(0, 2), aram, true).split(' · ')[0])); add('Person', x.p); add('Gender', x.g); add('Number', x.n); add('State', x.s); }
    else add('Part of speech', hbPart(main, aram, true));
    const pre = parts.slice(0, mi).map(x => { if (/^[cC]/.test(x)) return '“and”'; if (x === 'Td') return '“the”'; if (x === 'Rd') return 'preposition with “the” (in, to, for the)'; if (x.charAt(0) === 'R') return 'preposition (in, to, for, from)'; if (x === 'Ti') return 'question marker'; return hbPart(x, aram, true).toLowerCase(); });
    add('Prefix', pre.length ? ilCap(pre.join(' + ')) : 'None');
    const suf = parts.slice(mi + 1).map(x => { if (aram && x === 'Ta') return 'Ending “-a”, meaning “the”'; if (x.charAt(0) === 'S' && x.charAt(1) === 'p') { const k = x.slice(2), w = WS_PRO[k]; return 'Attached pronoun: ' + (w ? '“' + w + '”, ' : '') + hbPgn(k, true).toLowerCase(); } return hbPart(x, aram, true); });
    add('Suffix', suf.length ? suf.join(' + ') : 'None');
    return R;
  }
  add('Language', 'Greek');
  const p = code.split('-'), h = p[0];
  if (code.indexOf('+') > 0) { add('Part of speech', gkParse(code, true)); return R; }
  if (h === 'V') { const m = (p[1] || '').match(/^(2?)([PIFARL])([AMPEDONQX])([ISOMNPR])$/), r = p[2] || ''; add('Part of speech', 'Verb'); if (m) { add('Tense', ilCap((m[1] ? 'second ' : '') + IL_GT[m[2]][1])); add('Voice', ilCap(IL_GV[m[3]][1])); add('Mood', ilCap(IL_GM[m[4]][1])); }
    if (/^[123][SP]$/.test(r)) { add('Person', IL_PER[r[0]]); add('Number', ilCap(IL_NUM[r[1]][1])); }
    else if (/^[NGDAV][SP][MFN]?$/.test(r)) { add('Case', ilCap((IL_CASE[r[0]] || ['', ''])[1])); add('Number', ilCap((IL_NUM[r[1]] || ['', ''])[1])); add('Gender', r[2] ? ilCap(IL_GEN[r[2]][1]) : ''); }
    return R; }
  const full = gkParse(code, true).split(' · '); add('Part of speech', full[0]);
  let r = p[1] || ''; if (/^[123]/.test(r)) { add('Person', IL_PER[r[0]]); r = r.slice(1); } else if (h === 'S') { const m2 = r.match(/^([123])([SP])(.*)$/); if (m2) { add('Person', IL_PER[m2[1]]); r = m2[3]; } }
  if (/^[NGDAV][SP][MFN]?$/.test(r)) { add('Case', ilCap(IL_CASE[r[0]][1])); add('Number', ilCap(IL_NUM[r[1]][1])); add('Gender', r[2] ? ilCap(IL_GEN[r[2]][1]) : ''); }
  return R;
}
export { wsRows }
