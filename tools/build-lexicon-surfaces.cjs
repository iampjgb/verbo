// Share production lexical data and research across the verse Words drawer and resource tabs.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),vm=require('node:vm');
function verboLexResource(id,entry,context){
  if(!entry||!id)return null;
  const suffix=context&&context.refKey?":"+context.refKey:"";
  return {kind:"res",y:0,key:"lex:"+id+suffix,kindLabel:"Lexicon · "+entry[6]+" · "+id,title:entry[0]+" · "+entry[1],short:entry[1]||id,meta:"",paras:["Definition: "+(entry[3]||"—")],serif:false,source:"Strong's Dictionary (1890), Open Scriptures edition",lexContext:context||null};
}
function verboOpenLexResource(app,id,context){
  const entry=(app.P||{}).lex&&app.P.lex[id];
  if(!entry){app.loadPack("lex");return;}
  const resource=verboLexResource(id,entry,context);
  // Capture current passage/study tab before loadTab closes the drawer.
  app.setState({recentStudy:[{t:"res",key:resource.key,title:resource.title,kindLabel:resource.kindLabel,res:resource}].concat((app.st().recentStudy||[]).filter(x=>!(x.t==="res"&&x.key===resource.key))).slice(0,8)});
  app.addTab(resource,"Opened in a tab");
}
function verboLexSurface(app,id,names){
  const lex=(app.P||{}).lex;
  if(!lex){app.loadPack("lex");return null;}
  const entry=lex[id];if(!entry)return null;
  const greek=entry[6]==="Greek",packName=greek?"forms":"hforms",pack=(app.P||{})[packName];
  app.loadPack(packName);if(!app.CC&&!app._ccl)app.ccLoad();
  const word=id=>app.setState({sheet:"lex",lexId:id,lexForm:null,expand:{},sheetFull:false});
  const callbacks={word,morph:row=>greek?app.morph(row[2]):app.morphHeb(row[2],row[7]),form:row=>app.setState({sheet:"lex",lexId:id,lexForm:{id,heb:!greek,gk:row[0],tr:row[5],m:row[2],n:row[3],refs:row[4],pr:row[6],lang:row[7],gloss:row[8]},expand:{},sheetFull:false}),book:b=>{app.ccOpen(id);app.setState({cc:{id,g:null,b,lim:30}})},verse:row=>app.setState({peek:{r:[row.b,row.c,row.v,row.v],back:"Lexicon"}}),all:()=>app.ccOpen(id)};
  return {id,entry,family:verboFamilyModel(lex,id,word,verboFamilyCache),study:verboStudyModel(id,pack,app.ccGet(id),lex,names,verboStudyCache,callbacks),say:()=>app.speak(entry[0],greek?"el-GR":"he-IL"),openAll:callbacks.all};
}
function verboResourceLexView(model,th,accent){
  if(!model)return null;
  if(!model.surface)return o("p",{style:"color:"+th.muted},"Loading lexical data…");
  const a=model.surface,entry=a.entry,context=model.context,greek=entry[6]==="Greek";
  const title=s=>o("h3",{style:"font-size:15px;font-weight:700;margin:18px 0 6px;color:"+th.ink},s);
  const p=s=>o("p",{style:"font-size:15px;line-height:1.6;margin:5px 0 12px;overflow-wrap:anywhere"},s);
  const button=(label,go)=>o("button",{class:"vb",type:"button",onClick:go,style:"display:inline-flex;align-items:center;padding:9px 14px;margin:5px 0;border-radius:18px;background:"+th.sub+";color:"+accent+";font-weight:600;font-size:13px"},label);
  const link=(label,url)=>o("a",{href:url,target:"_blank",rel:"noopener noreferrer",style:"display:block;color:"+accent+";font-size:13px;margin:8px 0"},label);
  return o("article",{key:a.id,style:"padding-bottom:18px"},
    title("Definition"),p(entry[3]||"—"),
    title("Lexical information"),p("Lemma: "+entry[0]),p("Transliteration: "+(entry[1]||"—")),p("Pronunciation: "+(entry[2]||entry[1]||"—")),p("Strong’s number: "+a.id+" · "+entry[6]),button("Listen",a.say),
    context?o("section",{style:"padding:12px;border-radius:12px;background:"+th.sub+";margin:14px 0"},o("strong",null,context.where?"In "+context.where:"Selected word form"),p([context.form,context.tr,context.gloss].filter(Boolean).join(" · ")),context.morph?p("Grammar: "+context.morph):null,context.code?p("Morphology code: "+context.code):null):null,
    verboStudyView(a.study,th,accent,"early"),
    title("How the King James Version translates it"),p(entry[4]||"—"),title("Word origin and derivation"),p(entry[5]||"—"),
    verboFamilyView(a.family,th,accent),verboStudyView(a.study,th,accent,"late"),button("Open full concordance",a.openAll),
    title("Sources"),link("Strong’s Dictionary · Open Scriptures","https://github.com/openscriptures/strongs"),link(greek?"STEPBible Greek data":"STEPBible Hebrew and Aramaic data","https://github.com/STEPBible/STEPBible-Data"));
}
const dir=process.argv[2];assert(dir);
const pack=JSON.parse(fs.readFileSync(path.join(dir,'b/c9e9cca4e2ec4b03f769c9c2d7024296.json'),'utf8'));
assert(pack.G5360&&pack.G5361);
const context={refKey:"57.13.1",where:"Hebrews 13:1",form:"φιλαδελφία",morph:"Noun · nominative singular feminine"};
const tab=verboLexResource("G5360",pack.G5360,context);
assert.equal(tab.key,"lex:G5360:57.13.1");assert.equal(JSON.parse(JSON.stringify(tab)).lexContext.where,"Hebrews 13:1");
const generic=verboLexResource("G26",pack.G26,null);assert.equal(generic.key,"lex:G26");
let called=false;verboOpenLexResource({P:{lex:pack},st:()=>({recentStudy:[]}),setState:s=>assert.equal(s.recentStudy[0].key,tab.key),addTab:r=>{called=true;assert.equal(r.key,tab.key)}},"G5360",context);assert(called);
const file=path.join(dir,'app.js');let app=fs.readFileSync(file,'utf8');
const once=(a,b)=>{assert.equal(app.split(a).length,2,'Integration marker: '+a.slice(0,90));app=app.replace(a,()=>b);};
const head='(()=>{const verboFamilyCache=new WeakMap();';
once(head,head+"function verboLexResource(id,entry,context){\n  if(!entry||!id)return null;\n  const suffix=context&&context.refKey?\":\"+context.refKey:\"\";\n  return {kind:\"res\",y:0,key:\"lex:\"+id+suffix,kindLabel:\"Lexicon · \"+entry[6]+\" · \"+id,title:entry[0]+\" · \"+entry[1],short:entry[1]||id,meta:\"\",paras:[\"Definition: \"+(entry[3]||\"—\")],serif:false,source:\"Strong's Dictionary (1890), Open Scriptures edition\",lexContext:context||null};\n}\nfunction verboOpenLexResource(app,id,context){\n  const entry=(app.P||{}).lex&&app.P.lex[id];\n  if(!entry){app.loadPack(\"lex\");return;}\n  const resource=verboLexResource(id,entry,context);\n  // Capture current passage/study tab before loadTab closes the drawer.\n  app.setState({recentStudy:[{t:\"res\",key:resource.key,title:resource.title,kindLabel:resource.kindLabel,res:resource}].concat((app.st().recentStudy||[]).filter(x=>!(x.t===\"res\"&&x.key===resource.key))).slice(0,8)});\n  app.addTab(resource,\"Opened in a tab\");\n}\nfunction verboLexSurface(app,id,names){\n  const lex=(app.P||{}).lex;\n  if(!lex){app.loadPack(\"lex\");return null;}\n  const entry=lex[id];if(!entry)return null;\n  const greek=entry[6]===\"Greek\",packName=greek?\"forms\":\"hforms\",pack=(app.P||{})[packName];\n  app.loadPack(packName);if(!app.CC&&!app._ccl)app.ccLoad();\n  const word=id=>app.setState({sheet:\"lex\",lexId:id,lexForm:null,expand:{},sheetFull:false});\n  const callbacks={word,morph:row=>greek?app.morph(row[2]):app.morphHeb(row[2],row[7]),form:row=>app.setState({sheet:\"lex\",lexId:id,lexForm:{id,heb:!greek,gk:row[0],tr:row[5],m:row[2],n:row[3],refs:row[4],pr:row[6],lang:row[7],gloss:row[8]},expand:{},sheetFull:false}),book:b=>{app.ccOpen(id);app.setState({cc:{id,g:null,b,lim:30}})},verse:row=>app.setState({peek:{r:[row.b,row.c,row.v,row.v],back:\"Lexicon\"}}),all:()=>app.ccOpen(id)};\n  return {id,entry,family:verboFamilyModel(lex,id,word,verboFamilyCache),study:verboStudyModel(id,pack,app.ccGet(id),lex,names,verboStudyCache,callbacks),say:()=>app.speak(entry[0],greek?\"el-GR\":\"he-IL\"),openAll:callbacks.all};\n}\nfunction verboResourceLexView(model,th,accent){\n  if(!model)return null;\n  if(!model.surface)return o(\"p\",{style:\"color:\"+th.muted},\"Loading lexical data…\");\n  const a=model.surface,entry=a.entry,context=model.context,greek=entry[6]===\"Greek\";\n  const title=s=>o(\"h3\",{style:\"font-size:15px;font-weight:700;margin:18px 0 6px;color:\"+th.ink},s);\n  const p=s=>o(\"p\",{style:\"font-size:15px;line-height:1.6;margin:5px 0 12px;overflow-wrap:anywhere\"},s);\n  const button=(label,go)=>o(\"button\",{class:\"vb\",type:\"button\",onClick:go,style:\"display:inline-flex;align-items:center;padding:9px 14px;margin:5px 0;border-radius:18px;background:\"+th.sub+\";color:\"+accent+\";font-weight:600;font-size:13px\"},label);\n  const link=(label,url)=>o(\"a\",{href:url,target:\"_blank\",rel:\"noopener noreferrer\",style:\"display:block;color:\"+accent+\";font-size:13px;margin:8px 0\"},label);\n  return o(\"article\",{key:a.id,style:\"padding-bottom:18px\"},\n    title(\"Definition\"),p(entry[3]||\"—\"),\n    title(\"Lexical information\"),p(\"Lemma: \"+entry[0]),p(\"Transliteration: \"+(entry[1]||\"—\")),p(\"Pronunciation: \"+(entry[2]||entry[1]||\"—\")),p(\"Strong’s number: \"+a.id+\" · \"+entry[6]),button(\"Listen\",a.say),\n    context?o(\"section\",{style:\"padding:12px;border-radius:12px;background:\"+th.sub+\";margin:14px 0\"},o(\"strong\",null,context.where?\"In \"+context.where:\"Selected word form\"),p([context.form,context.tr,context.gloss].filter(Boolean).join(\" · \")),context.morph?p(\"Grammar: \"+context.morph):null,context.code?p(\"Morphology code: \"+context.code):null):null,\n    verboStudyView(a.study,th,accent,\"early\"),\n    title(\"How the King James Version translates it\"),p(entry[4]||\"—\"),title(\"Word origin and derivation\"),p(entry[5]||\"—\"),\n    verboFamilyView(a.family,th,accent),verboStudyView(a.study,th,accent,\"late\"),button(\"Open full concordance\",a.openAll),\n    title(\"Sources\"),link(\"Strong’s Dictionary · Open Scriptures\",\"https://github.com/openscriptures/strongs\"),link(greek?\"STEPBible Greek data\":\"STEPBible Hebrew and Aramaic data\",\"https://github.com/STEPBible/STEPBible-Data\"));\n}"+'\n');
const meaning="o(\"div\",{style:\"font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:\"+r(e(i,[\"th\",\"muted\"]))},\"Meaning\"),o(\"p\",{style:\"margin:4px 0 14px;font-size:15px;line-height:1.55\"},f(e(i,[\"wd\",\"def\"])))";
once(meaning,'o("button",{class:"vb",type:"button",onClick:e(i,["wd","openLexTab"]),style:"display:inline-flex;align-items:center;padding:8px 14px;margin:0 0 12px;border-radius:18px;background:"+r(e(i,["th","sub"]))+";color:"+r(e(i,["acc"]))+";font-size:13px;font-weight:600"},"Open in tab")');
const lemmaEnd="f(e(i,[\"wd\",\"s\"])))),o(\"div\",{style:\"display:flex;align-items:center;gap:10px;margin-top:6px\"}";
const def=meaning.replace('"Meaning"','"Definition"');
const layoutMarker=',o("div",{style:"display:flex;';
assert(lemmaEnd.includes(layoutMarker));
once(lemmaEnd,lemmaEnd.replace(layoutMarker,','+def+layoutMarker));
const origin="o(\"p\",{style:\"margin:4px 0 14px;font-size:15px;line-height:1.55\"},f(e(i,[\"wd\",\"der\"])))";
const sw='e(i,["wd","surface","study"])',fw='e(i,["wd","surface","family"])',th='e(i,["th"])',ac='e(i,["acc"])';
once(origin,origin+',verboStudyView('+sw+','+th+','+ac+',"early"),verboFamilyView('+fw+','+th+','+ac+'),verboStudyView('+sw+','+th+','+ac+',"late")');
const modelEnd="sources:ri([yt.strongs,yt.step,yt.pron])},T.ctl)}if(Je&&at&&at.t===\"link\"";
once(modelEnd,'sources:ri([yt.strongs,yt.step,yt.pron])},T.ctl);Qo.surface=verboLexSurface(this,l.s,G);Qo.openLexTab=()=>verboOpenLexResource(this,l.s,{refKey:[t.book,t.chap,t.sel].join("."),where:Qo.where,form:Qo.form,tr:Qo.formTr,gloss:Qo.en,morph:Qo.morph,code:String(l.m||"")})}if(Je&&at&&at.t==="link"');
const rvMarker="e(i,[\"rv\",\"isDoc\"])?[N(e(i,[\"rv\",\"paras\"]))";
once(rvMarker,'verboResourceLexView(e(i,["rv","lexRich"]),e(i,["th"]),e(i,["acc"])), '+rvMarker);
const rvModel="isDoc:!0,isLib:!1,L:{}},l.lib)";
once(rvModel,'isDoc:!0,isLib:!1,L:{}},/^lex:[GH]\\d+(?::|$)/.test(String(l.key||""))){let id=String(l.key).split(":")[1],surface=verboLexSurface(this,id,G);ln.lexRich={surface,context:l.lexContext||null};ln.isDoc=false;ln.meta="";}if(l.lib)');
const lxStart='lxTab:()=>{',lxEnd='biTabOpen:()=>{';
const li=app.indexOf(lxStart),lj=app.indexOf(lxEnd,li);assert(li>=0&&lj>li);
const oldLx=app.slice(li,lj);
once(oldLx,'lxTab:()=>{verboOpenLexResource(this,t.lexId,da.hasForm?{form:da.fgk,tr:da.ftr,morph:da.fm,code:da.fCode}:null)},');
const rvLegacy='ln.lexRich={surface,context:l.lexContext||null}';
once(rvLegacy,'ln.lexRich={surface,context:l.lexContext||((l.paras||[]).some(p=>String(p).startsWith("Selected form: "))?{form:String((l.paras||[]).find(p=>String(p).startsWith("Selected form: "))||"").slice(15),morph:String((l.paras||[]).find(p=>String(p).startsWith("Morphology: "))||"").slice(12),code:String((l.paras||[]).find(p=>String(p).startsWith("Morphology code: "))||"").slice(17)}:null)}');
const render=vm.runInNewContext('('+verboResourceLexView.toString()+')',{o:(type,props,...children)=>({type,props,children}),verboFamilyView:()=>null,verboStudyView:()=>null});
const tree=render({surface:{id:"G5360",entry:pack.G5360,say:()=>{},openAll:()=>{}},context},{ink:"#111",muted:"#555",sub:"#eee"},"#245");
assert.equal(tree.type,"article");assert(JSON.stringify(tree).includes("Hebrews 13:1"));
new vm.Script(app);
assert(app.includes('Qo.surface=verboLexSurface(this,l.s,G)'));
assert(app.includes('ln.lexRich={surface,context:l.lexContext||'));
fs.writeFileSync(file,app);
const vp=path.join(dir,'version.json'),ver=JSON.parse(fs.readFileSync(vp,'utf8')),old=ver.v,next=old+'-surfaces3';
for(const name of ['index.html','sw.js']){const f=path.join(dir,name),s=fs.readFileSync(f,'utf8');assert(s.includes(old));fs.writeFileSync(f,s.split(old).join(next));}
ver.v=next;ver.note=(ver.note||'')+' · Shared Lexicon in verse Words drawer and dedicated tabs.';fs.writeFileSync(vp,JSON.stringify(ver)+'\n');
console.log("Lexicon surface validation passed: G5360 contextual tab, G26 generic tab, serialized context, both renderer markers and app syntax.",next);
