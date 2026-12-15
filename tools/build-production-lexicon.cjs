// Verbo pilot: conservative Strong's source-attributed word relationships.
// Run with Node at build time. The runtime functions below are also exercised against the real lexical pack.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const vm = require('node:vm');

function verboFamilyIndex(lex) {
  const parents = Object.create(null), children = Object.create(null), correspond = Object.create(null);
  const normalize = s => s[0] + String(Number(s.slice(1)));
  const entries = Object.entries(lex);
  const link = (map, a, b, evidence, owner) => (map[a] || (map[a] = [])).push({id:b,evidence,owner});
  for (const [id, entry] of entries) {
    if (!/^[GH]\d+$/.test(id) || !Array.isArray(entry)) continue;
    const raw = String(entry[5] || '').trim();
    // Only exact, unqualified, single-source statements. No resemblance, comparison,
    // probable origin, compound, reconstructed root, or indirect-reference inference.
    const m = /^from\s+([GH]\d+)(?:\s+\([^()]*\))?;?$/i.exec(raw);
    const c = /^(?:\(Aramaic\)\s+)?corresponding to\s+([GH]\d+)(?:\s+\([^()]*\))?;?$/i.exec(raw);
    if (!m && !c) continue;
    const target = normalize((m || c)[1].toUpperCase());
    if (target === id || !Array.isArray(lex[target])) continue;
    if (m && entry[6] === lex[target][6]) {
      link(parents,id,target,raw,id);
      link(children,target,id,raw,id);
    } else if (c) {
      link(correspond,id,target,raw,id);
      link(correspond,target,id,raw,id);
    }
  }
  return {parents,children,correspond};
}
function verboFamilyModel(lex, id, open, cache) {
  if (!lex || !lex[id]) return null;
  let index = cache.get(lex);
  if (!index) { index = verboFamilyIndex(lex); cache.set(lex,index); }
  const convert = x => ({...x,lemma:lex[x.id][0],tr:lex[x.id][1],lang:lex[x.id][6],go:()=>open(x.id)});
  const parents = index.parents[id] || [];
  const siblings = [...new Map(parents.flatMap(p=>(index.children[p.id]||[]).filter(x=>x.id!==id).map(x=>({...x,via:p.id}))).map(x=>[x.id,x])).values()];
  const current = lex[id];
  return {id,lemma:current[0],tr:current[1],lang:current[6],
    root:/^a primitive root;?$/i.test(String(current[5]||'').trim()),
    origin:String(current[5]||''),
    groups:[
      {title:"Source lemma",description:"Strong’s explicitly says this entry derives from the following lemma.",rows:parents.map(convert)},
      {title:"Derived entries",description:"These entries explicitly cite the selected lemma as their source.",rows:(index.children[id]||[]).map(convert)},
      {title:"Other entries from the same source",description:"A shared cited source, not proof of a shared meaning.",rows:siblings.map(convert)},
      {title:"Language correspondences",description:"Explicit correspondence, not a claim of derivation.",rows:(index.correspond[id]||[]).map(convert)}
    ].filter(g=>g.rows.length)};
}
function verboFamilyView(model, th, accent) {
  if (!model) return null;
  const muted = th.muted, ink = th.ink, sub = th.sub, line = th.line;
  const note = (str)=>o("p",{style:"font-size:12px;line-height:1.5;color:"+muted+";margin:5px 0 9px"},str);
  const word = (x)=>o("button",{key:x.id,class:"vb",type:"button",onClick:x.go,"aria-label":"Explore "+x.id+" "+x.lemma,style:"width:100%;text-align:left;display:block;padding:10px 12px;margin:6px 0;border-radius:12px;background:"+sub+";color:"+ink+";overflow-wrap:anywhere"},
    o("div",{style:"display:flex;align-items:baseline;gap:8px;flex-wrap:wrap"},o("span",{dir:x.lang==="Greek"?"ltr":"rtl",lang:x.lang==="Greek"?"grc":x.lang==="Aramaic"?"arc":"he",style:"font-family:Literata,Georgia,serif;font-size:20px;font-weight:600"},x.lemma),o("span",{style:"font-size:13px;color:"+muted},x.tr),o("span",{style:"margin-left:auto;color:"+accent+";font-size:12px;font-weight:600"},x.id+" ›")),
    o("div",{style:"font-size:11px;line-height:1.45;color:"+muted},(x.via?"Via "+x.via+" · ":"")+x.owner+": "+x.evidence));
  const group = (g)=>o("section",{key:g.title,style:"margin:15px 0"},
    o("h4",{style:"font-size:13px;font-weight:700;margin:0;color:"+ink},g.title+" ("+g.rows.length+")"),
    note(g.description),
    g.rows.slice(0,8).map(word),
    g.rows.length>8?o("details",{style:"margin-top:8px"},o("summary",{style:"font-size:13px;color:"+accent+";padding:8px 0;cursor:pointer"},"Show "+(g.rows.length-8)+" more"),g.rows.slice(8).map(word)):null);
  return o("section",{style:"border-top:1px solid "+line+";padding-top:14px;margin:18px 0", "aria-label":"Word family explorer"},
    o("h3",{style:"font-size:16px;font-weight:700;margin:0;color:"+ink},"Word family & root explorer"),
    note("Tap a lemma to explore its documented relationships. Source: Strong’s (1890), Open Scriptures edition."),
    o("div",{style:"padding:12px;border:1px solid "+line+";border-radius:12px;text-align:center"},
      o("div",{style:"font-size:11px;color:"+muted},"SELECTED LEMMA"),
      o("div",{dir:model.lang==="Greek"?"ltr":"rtl",style:"font-family:Literata,Georgia,serif;font-size:26px;font-weight:600"},model.lemma),
      o("div",{style:"font-size:12px;color:"+muted},model.id+" · "+model.tr),
      model.root?note("Listed as a primitive root by Strong’s. This does not establish its prehistoric origin."):null),
    model.groups.length?model.groups.map(group):note("No unqualified direct relationships were found in the loaded dictionary. This does not mean the word has no linguistic relatives."),
    note("Only explicit single-source derivations and correspondences are included in this release. Speculative origins, compound derivations, semantic similarity and inflections are not treated as root evidence."),
    o("a",{href:"https://github.com/openscriptures/strongs",target:"_blank",rel:"noopener noreferrer",style:"font-size:12px;color:"+accent},"View lexical data source"));
}
const dir = process.argv[2];
assert(dir, "Usage: node tools/build-word-family.cjs <pilot directory>");
const pack = JSON.parse(fs.readFileSync(path.join(dir,"b/c9e9cca4e2ec4b03f769c9c2d7024296.json"),"utf8"));
const cache = new WeakMap();
const model = id => verboFamilyModel(pack,id,()=>{},cache);
const rows = (id,title) => (model(id).groups.find(g=>g.title===title)||{rows:[]}).rows.map(r=>r.id);
assert(rows("G26","Source lemma").includes("G25"));
assert(rows("G25","Derived entries").includes("G26"));
assert(rows("G26","Other entries from the same source").includes("G27"));
assert(!rows("G25","Source lemma").includes("G5689"));
assert(rows("H1697","Source lemma").includes("H1696"));
assert(model("H1696").root);
assert(rows("H2","Language correspondences").includes("H1"));
assert(!rows("H1256","Source lemma").includes("H1254")); // compound excluded
const index=verboFamilyIndex(pack);
for(const [id,es] of Object.entries(index.parents)) for(const e of es){
  assert(pack[id][6]===pack[e.id][6]);
  assert(index.children[e.id].some(x=>x.id===id&&x.evidence===e.evidence));
}
let clicked=null;
const go = verboFamilyModel(pack,"G26",id=>clicked=id,cache).groups[0].rows[0].go;
go(); assert.equal(clicked,"G25");
// Exercise the rendering tree with a lightweight stand-in for Preact.
const renderSource = "("+verboFamilyView.toString()+")";
const render = vm.runInNewContext(renderSource,{o:(type,props,...children)=>({type,props,children})});
assert.equal(render(model("G26"),{muted:"#555",ink:"#111",sub:"#eee",line:"#ccc"},"#245").type,"section");
const appPath=path.join(dir,"app.js");
let app=fs.readFileSync(appPath,"utf8");
const replaceOnce=(s,a,b)=>{assert.equal(s.split(a).length-1,1,"Unique integration marker: "+a.slice(0,100));return s.replace(a,()=>b)};
// Port only the reviewed Lexicon drawer, selected form model and resource tab.
app=replaceOnce(app,"e(i,[\"sheetLex\"])?[o(\"div\",{class:\"scroll\",style:\"flex:1;min-height:0;overflow-y:auto;padding:12px 16px 32px\"},o(\"button\",{class:\"vb\",onClick:e(i,[\"lxTab\"]),style:\"display:inline-flex;align-items:center;gap:6px;height:34px;margin:0 0 12px;padding:0 12px;border-radius:17px;border:1px solid \"+r(e(i,[\"th\",\"line\"]))+\";font-size:13px;font-weight:600;color:\"+r(e(i,[\"acc\"]))},o(\"svg\",{width:\"13\",height:\"13\",viewBox:\"0 0 24 24\",fill:\"none\",stroke:\"currentColor\",\"stroke-width\":\"2.2\",\"stroke-linecap\":\"round\",\"stroke-linejoin\":\"round\",\"aria-hidden\":\"true\",style:\"flex:none\"},o(\"path\",{d:\"M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z\"}),o(\"path\",{d:\"M14 3v6h6\"}),o(\"path\",{d:\"M8 13h8M8 17h5\"})),\"Open in tab\"),o(\"div\",{style:\"font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:\"+r(e(i,[\"th\",\"muted\"]))},f(e(i,[\"lx\",\"lang\"])),\" · Strong's \",f(e(i,[\"lx\",\"id\"]))),o(\"div\",{lang:e(i,[\"lx\",\"langCode\"]),dir:e(i,[\"lx\",\"dir\"]),style:\"margin-top:6px;font-family:Literata,Georgia,serif;font-size:36px;font-weight:600;text-align:left\"},f(e(i,[\"lx\",\"lemma\"]))),o(\"div\",{style:\"display:flex;align-items:center;gap:10px;margin-top:6px\"},o(\"div\",{style:\"flex:1;min-width:0\"},o(\"div\",{style:\"font-size:18px;font-weight:700;letter-spacing:.02em\"},f(e(i,[\"lx\",\"pr\"]))),o(\"div\",{style:\"margin-top:1px;font-size:13px;color:\"+r(e(i,[\"th\",\"muted\"]))},o(\"i\",null,f(e(i,[\"lx\",\"tr\"]))),\" · how to say it\")),o(\"button\",{class:\"vb\",onClick:e(i,[\"lx\",\"say\"]),\"aria-label\":\"Play pronunciation\",style:\"display:flex;align-items:center;justify-content:center;gap:6px;height:40px;padding:0 14px;border-radius:20px;background:\"+r(e(i,[\"th\",\"sub\"]))+\";color:\"+r(e(i,[\"acc\"]))+\";font-size:13px;font-weight:700\"},o(\"svg\",{width:\"16\",height:\"16\",viewBox:\"0 0 24 24\",fill:\"none\",stroke:\"currentColor\",\"stroke-width\":\"2.2\",\"stroke-linecap\":\"round\",\"stroke-linejoin\":\"round\",\"aria-hidden\":\"true\"},o(\"path\",{d:\"M11 5 6 9H2v6h4l5 4V5z\"}),o(\"path\",{d:\"M15.5 8.5a5 5 0 0 1 0 7\"}),o(\"path\",{d:\"M19 5a10 10 0 0 1 0 14\"})),\"Listen\")),e(i,[\"lx\",\"hasForm\"])?[o(\"div\",{style:\"margin-top:14px;padding:12px;border-radius:12px;background:\"+r(e(i,[\"th\",\"sub\"]))},o(\"div\",{style:\"font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:\"+r(e(i,[\"th\",\"muted\"]))},\"The form you searched · \",f(e(i,[\"lx\",\"fcount\"]))),o(\"div\",{style:\"display:flex;align-items:center;gap:8px;margin-top:4px\"},o(\"div\",{style:\"flex:1;min-width:0;font-size:15px\"},o(\"span\",{lang:e(i,[\"lx\",\"fLang\"]),dir:e(i,[\"lx\",\"fDir\"]),style:\"font-family:Literata,Georgia,serif;font-size:20px\"},f(e(i,[\"lx\",\"fgk\"]))),\" · \",o(\"i\",null,f(e(i,[\"lx\",\"ftr\"]))),o(\"b\",null,f(e(i,[\"lx\",\"fpr\"])))),o(\"button\",{class:\"vb\",onClick:e(i,[\"lx\",\"sayForm\"]),\"aria-label\":\"Play this form\",style:\"display:flex;align-items:center;justify-content:center;width:40px;height:40px;border-radius:20px;background:\"+r(e(i,[\"th\",\"surf\"]))+\";color:\"+r(e(i,[\"acc\"]))},o(\"svg\",{width:\"16\",height:\"16\",viewBox:\"0 0 24 24\",fill:\"none\",stroke:\"currentColor\",\"stroke-width\":\"2.2\",\"stroke-linecap\":\"round\",\"stroke-linejoin\":\"round\",\"aria-hidden\":\"true\"},o(\"path\",{d:\"M11 5 6 9H2v6h4l5 4V5z\"}),o(\"path\",{d:\"M15.5 8.5a5 5 0 0 1 0 7\"}),o(\"path\",{d:\"M19 5a10 10 0 0 1 0 14\"})))),o(\"div\",{style:\"margin-top:3px;font-size:13px;color:\"+r(e(i,[\"th\",\"muted\"]))},f(e(i,[\"lx\",\"fm\"]))),o(\"div\",{style:\"display:flex;flex-wrap:wrap;gap:6px;margin-top:10px\"},N(e(i,[\"lx\",\"frefs\"])).map((a,t)=>{let s=Object.create(i);return s.a=a,s.$index=t,(n=>[o(\"button\",{class:\"vb\",onClick:e(n,[\"a\",\"go\"]),style:\"display:flex;align-items:center;height:34px;padding:0 12px;border-radius:17px;background:\"+r(e(n,[\"th\",\"surf\"]))+\";font-size:13px;font-weight:600;color:\"+r(e(n,[\"acc\"]))},f(e(n,[\"a\",\"ref\"])))])(s)}),e(i,[\"lx\",\"fHasMore\"])?[o(\"button\",{class:\"vb\",onClick:e(i,[\"lx\",\"fToggle\"]),style:\"display:flex;align-items:center;height:34px;padding:0 12px;border-radius:17px;border:1px solid \"+r(e(i,[\"th\",\"line\"]))+\";font-size:13px;font-weight:600\"},f(e(i,[\"lx\",\"fMoreLabel\"])))]:null))]:null,o(\"div\",{style:\"height:1px;margin:16px 0;background:\"+r(e(i,[\"th\",\"line\"]))}),o(\"div\",{style:\"font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:\"+r(e(i,[\"th\",\"muted\"]))},\"Definition\"),o(\"p\",{style:\"margin:4px 0 14px;font-size:15.5px;line-height:1.6\"},f(e(i,[\"lx\",\"def\"]))),o(\"div\",{style:\"font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:\"+r(e(i,[\"th\",\"muted\"]))},\"How the King James Version translates it\"),o(\"p\",{style:\"margin:4px 0 14px;font-size:15px;line-height:1.55\"},f(e(i,[\"lx\",\"kjv\"]))),o(\"div\",{style:\"font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:\"+r(e(i,[\"th\",\"muted\"]))},\"Word origin\"),o(\"p\",{style:\"margin:4px 0 14px;font-size:15px;line-height:1.55\"},f(e(i,[\"lx\",\"der\"]))),","e(i,[\"sheetLex\"])?[o(\"div\",{class:\"scroll\",style:\"flex:1;min-height:0;overflow-y:auto;padding:12px 16px 32px\"},o(\"button\",{class:\"vb\",onClick:e(i,[\"lxTab\"]),style:\"display:inline-flex;align-items:center;gap:6px;height:34px;margin:0 0 12px;padding:0 12px;border-radius:17px;border:1px solid \"+r(e(i,[\"th\",\"line\"]))+\";font-size:13px;font-weight:600;color:\"+r(e(i,[\"acc\"]))},o(\"svg\",{width:\"13\",height:\"13\",viewBox:\"0 0 24 24\",fill:\"none\",stroke:\"currentColor\",\"stroke-width\":\"2.2\",\"stroke-linecap\":\"round\",\"stroke-linejoin\":\"round\",\"aria-hidden\":\"true\",style:\"flex:none\"},o(\"path\",{d:\"M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z\"}),o(\"path\",{d:\"M14 3v6h6\"}),o(\"path\",{d:\"M8 13h8M8 17h5\"})),\"Open in tab\"),o(\"div\",{style:\"font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:\"+r(e(i,[\"th\",\"muted\"]))},f(e(i,[\"lx\",\"lang\"])),\" · Strong's \",f(e(i,[\"lx\",\"id\"]))),o(\"div\",{lang:e(i,[\"lx\",\"langCode\"]),dir:e(i,[\"lx\",\"dir\"]),style:\"margin-top:6px;font-family:Literata,Georgia,serif;font-size:32px;font-weight:600;text-align:left;margin-bottom:10px\"},f(e(i,[\"lx\",\"lemma\"]))),o(\"div\",{style:\"font-size:15px;font-weight:700;letter-spacing:0;color:\"+r(e(i,[\"th\",\"ink\"]))},\"Definition\"),o(\"p\",{style:\"margin:5px 0 14px;font-size:16px;line-height:1.6\"},f(e(i,[\"lx\",\"def\"]))),o(\"h3\",{style:\"margin:16px 0 6px;font-size:15px;font-weight:700\"},\"Lexical information\"),o(\"div\",{style:\"font-size:13px;line-height:1.5;color:\"+r(e(i,[\"th\",\"muted\"]))},\"Lemma: \",f(e(i,[\"lx\",\"lemma\"])),\" · \",f(e(i,[\"lx\",\"id\"]))),o(\"div\",{style:\"display:flex;align-items:center;gap:10px;margin-top:6px\"},o(\"div\",{style:\"flex:1;min-width:0\"},o(\"div\",{style:\"font-size:15px;font-weight:600;letter-spacing:0\"},f(e(i,[\"lx\",\"pr\"]))),o(\"div\",{style:\"margin-top:1px;font-size:13px;color:\"+r(e(i,[\"th\",\"muted\"]))},o(\"i\",null,f(e(i,[\"lx\",\"tr\"]))),\" · transliteration\")),o(\"button\",{class:\"vb\",onClick:e(i,[\"lx\",\"say\"]),\"aria-label\":\"Play pronunciation\",style:\"display:flex;align-items:center;justify-content:center;gap:6px;height:40px;padding:0 14px;border-radius:20px;background:\"+r(e(i,[\"th\",\"sub\"]))+\";color:\"+r(e(i,[\"acc\"]))+\";font-size:13px;font-weight:700\"},o(\"svg\",{width:\"16\",height:\"16\",viewBox:\"0 0 24 24\",fill:\"none\",stroke:\"currentColor\",\"stroke-width\":\"2.2\",\"stroke-linecap\":\"round\",\"stroke-linejoin\":\"round\",\"aria-hidden\":\"true\"},o(\"path\",{d:\"M11 5 6 9H2v6h4l5 4V5z\"}),o(\"path\",{d:\"M15.5 8.5a5 5 0 0 1 0 7\"}),o(\"path\",{d:\"M19 5a10 10 0 0 1 0 14\"})),\"Listen\")),e(i,[\"lx\",\"hasForm\"])?[o(\"div\",{style:\"margin-top:14px;padding:12px;border-radius:12px;background:\"+r(e(i,[\"th\",\"sub\"]))},o(\"div\",{style:\"font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:\"+r(e(i,[\"th\",\"muted\"]))},\"Selected word form · \",f(e(i,[\"lx\",\"fcount\"]))),o(\"div\",{style:\"display:flex;align-items:center;gap:8px;margin-top:4px\"},o(\"div\",{style:\"flex:1;min-width:0;font-size:15px\"},o(\"span\",{lang:e(i,[\"lx\",\"fLang\"]),dir:e(i,[\"lx\",\"fDir\"]),style:\"font-family:Literata,Georgia,serif;font-size:20px\"},f(e(i,[\"lx\",\"fgk\"]))),\" · \",o(\"i\",null,f(e(i,[\"lx\",\"ftr\"]))),o(\"b\",null,f(e(i,[\"lx\",\"fpr\"])))),o(\"button\",{class:\"vb\",onClick:e(i,[\"lx\",\"sayForm\"]),\"aria-label\":\"Play this form\",style:\"display:flex;align-items:center;justify-content:center;width:40px;height:40px;border-radius:20px;background:\"+r(e(i,[\"th\",\"surf\"]))+\";color:\"+r(e(i,[\"acc\"]))},o(\"svg\",{width:\"16\",height:\"16\",viewBox:\"0 0 24 24\",fill:\"none\",stroke:\"currentColor\",\"stroke-width\":\"2.2\",\"stroke-linecap\":\"round\",\"stroke-linejoin\":\"round\",\"aria-hidden\":\"true\"},o(\"path\",{d:\"M11 5 6 9H2v6h4l5 4V5z\"}),o(\"path\",{d:\"M15.5 8.5a5 5 0 0 1 0 7\"}),o(\"path\",{d:\"M19 5a10 10 0 0 1 0 14\"})))),o(\"div\",{style:\"margin-top:3px;font-size:13px;color:\"+r(e(i,[\"th\",\"muted\"]))},\"Morphology: \",f(e(i,[\"lx\",\"fm\"]))),e(i,[\"lx\",\"fCode\"])?o(\"div\",{style:\"margin-top:3px;font-size:12px;overflow-wrap:anywhere;color:\"+r(e(i,[\"th\",\"muted\"]))},\"Morphology code: \",f(e(i,[\"lx\",\"fCode\"]))):null,o(\"div\",{style:\"display:flex;flex-wrap:wrap;gap:6px;margin-top:10px\"},N(e(i,[\"lx\",\"frefs\"])).map((a,t)=>{let s=Object.create(i);return s.a=a,s.$index=t,(n=>[o(\"button\",{class:\"vb\",onClick:e(n,[\"a\",\"go\"]),style:\"display:flex;align-items:center;height:34px;padding:0 12px;border-radius:17px;background:\"+r(e(n,[\"th\",\"surf\"]))+\";font-size:13px;font-weight:600;color:\"+r(e(n,[\"acc\"]))},f(e(n,[\"a\",\"ref\"])))])(s)}),e(i,[\"lx\",\"fHasMore\"])?[o(\"button\",{class:\"vb\",onClick:e(i,[\"lx\",\"fToggle\"]),style:\"display:flex;align-items:center;height:34px;padding:0 12px;border-radius:17px;border:1px solid \"+r(e(i,[\"th\",\"line\"]))+\";font-size:13px;font-weight:600\"},f(e(i,[\"lx\",\"fMoreLabel\"])))]:null))]:null,o(\"div\",{style:\"height:1px;margin:16px 0;background:\"+r(e(i,[\"th\",\"line\"]))}),o(\"div\",{style:\"font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:\"+r(e(i,[\"th\",\"muted\"]))},\"How the King James Version translates it\"),o(\"p\",{style:\"margin:4px 0 14px;font-size:15px;line-height:1.55\"},f(e(i,[\"lx\",\"kjv\"]))),o(\"div\",{style:\"font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:\"+r(e(i,[\"th\",\"muted\"]))},\"Word origin and derivation\"),o(\"p\",{style:\"margin:4px 0 14px;font-size:15px;line-height:1.55\"},f(e(i,[\"lx\",\"der\"]))),");
app=replaceOnce(app,"lxTab:()=>{let l=(this.P||{}).lex;if(!t.lexId||!l)return;let g=l[t.lexId];this.openResTab({key:\"lex:\"+t.lexId,kindLabel:\"Lexicon · \"+g[6]+\" · \"+t.lexId,title:g[0]+\" · \"+g[1],short:g[1]||t.lexId,meta:\"Say it: \"+(g[2]||g[1]),paras:[\"Definition: \"+(g[3]||\"—\"),\"KJV translates it as: \"+(g[4]||\"—\"),\"Derivation: \"+(g[5]||\"—\")],serif:!1,source:\"Strong's Dictionary (1890), Open Scriptures edition\"})},","lxTab:()=>{let l=(this.P||{}).lex;if(!t.lexId||!l)return;let g=l[t.lexId];this.openResTab({key:\"lex:\"+t.lexId,kindLabel:\"Lexicon · \"+g[6]+\" · \"+t.lexId,title:g[0]+\" · \"+g[1],short:g[1]||t.lexId,meta:\"Say it: \"+(g[2]||g[1]),paras:[\"Definition: \"+(g[3]||\"—\"),\"Lemma: \"+g[0],\"Transliteration: \"+(g[1]||\"—\"),\"Pronunciation: \"+(g[2]||g[1]||\"—\"),\"Strong’s number: \"+t.lexId].concat(da.hasForm?[\"Selected form: \"+da.fgk,\"Morphology: \"+da.fm].concat(da.fCode?[\"Morphology code: \"+da.fCode]:[]):[],[\"Word origin and derivation: \"+(g[5]||\"—\"),\"KJV translates it as: \"+(g[4]||\"—\")]),serif:!1,source:\"Strong's Dictionary (1890), Open Scriptures edition\"})},");
app=replaceOnce(app,"hasForm:!!T,fgk:T?T.gk:","hasForm:!!T,fCode:T?String(T.m||\"\"):\"\",fgk:T?T.gk:");
assert(app.indexOf('"Definition"',app.indexOf('e(i,["sheetLex"])?[')) < app.indexOf('"Lexical information"',app.indexOf('e(i,["sheetLex"])?[')));
const view='o("p",{style:"margin:4px 0 14px;font-size:15px;line-height:1.55"},f(e(i,["lx","der"])))';
const data='der:l[5]||"—",say:()=>this.speak(l[0],g?"el-GR":"he-IL")';
app=replaceOnce(app,view,view+',verboFamilyView(e(i,["lx","family"]),e(i,["th"]),e(i,["acc"]))');
app=replaceOnce(app,data,'family:verboFamilyModel(so,t.lexId,id=>this.setState({sheet:"lex",lexId:id,lexForm:null,expand:{}}),verboFamilyCache),'+data);
app=replaceOnce(app,'(()=>{var Gn,','(()=>{const verboFamilyCache=new WeakMap();'+verboFamilyIndex.toString()+'\n'+verboFamilyModel.toString()+'\n'+verboFamilyView.toString()+'\nvar Gn,');
new vm.Script(app);
fs.writeFileSync(appPath,app);
const vp=path.join(dir,"version.json");
const version=JSON.parse(fs.readFileSync(vp,"utf8"));
const old=version.v;
const next=old+"-lexwf1";
for(const name of ["index.html","sw.js"]){
  const f=path.join(dir,name);const s=fs.readFileSync(f,"utf8");assert(s.includes(old));fs.writeFileSync(f,s.split(old).join(next));
}
version.v=next;
version.note=(version.note||"")+" · Definition-first Lexicon and source-backed word family explorer.";
fs.writeFileSync(vp,JSON.stringify(version)+"\n");
console.log("Word family validation passed:",Object.keys(pack).length,"entries;",Object.values(index.parents).flat().length,"direct derivation links;",Object.values(index.correspond).flat().length/2,"correspondence records;",next);
