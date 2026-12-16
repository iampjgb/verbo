// Verbo universal Lexicon research extension; applied after validated family builder.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),vm=require('node:vm');
function verboStudyForms(pack,id,cache){
  if(!pack||!pack.f)return [];
  let by=cache.get(pack);
  if(!by){
    by=new Map();
    for(const list of Object.values(pack.f)){
      if(!Array.isArray(list))continue;
      for(const row of list){
        if(!Array.isArray(row)||typeof row[1]!=="string"||!Array.isArray(row[4]))continue;
        let group=by.get(row[1]);if(!group){group=new Map();by.set(row[1],group);}
        const key=JSON.stringify([row[0],row[2],row[5],row[7],row[8]]);
        if(!group.has(key)||Number(row[3])>Number(group.get(key)[3]))group.set(key,row);
      }
    }
    cache.set(pack,by);
  }
  return Array.from((by.get(id)||new Map()).values()).sort((a,b)=>Number(b[3])-Number(a[3])||String(a[0]).localeCompare(String(b[0])));
}
function verboStudyDistribution(cc){
  if(!cc||!Array.isArray(cc.rows))return [];
  const bins=new Map(),seen=new Set();
  for(const row of cc.rows){const k=[row.b,row.c,row.v].join(".");if(seen.has(k))continue;seen.add(k);bins.set(row.b,(bins.get(row.b)||0)+1);}
  return Array.from(bins).sort((a,b)=>b[1]-a[1]||a[0]-b[0]);
}
function verboStudyResearch(id){
  if(id!=="G26")return null;
  return {grammar:"Feminine noun · first declension · genitive ἀγάπης · article ἡ",
    senses:[
      ["Love shown by God","Romans 5:8","Christ’s death demonstrates God's love for sinners."],
      ["Love for God","1 John 5:3","Love for God is expressed in keeping his commandments."],
      ["Love toward others","John 13:35","Mutual love identifies Jesus’ disciples."],
      ["Love described in action","1 Corinthians 13:4–7","Paul characterizes love by patience, kindness and endurance."],
      ["Love in relation to the world","1 John 2:15","The noun occurs in the contrast between love for the world and love of the Father."],
      ["Communal meals","Jude 12","The plural refers to Christian love feasts."]
    ],
    history:[
      ["Earlier Greek","The noun is rare in surviving Greek before the Septuagint. A theological contrast with other love words cannot simply be assumed.","Barr"],
      ["Septuagint","The noun renders Hebrew love language in the Song of Songs (2:4–7) and is used of Amnon’s love in 2 Samuel 13:15.","Thayer; Rahlfs"],
      ["New Testament","Paul and John use the noun prominently, with meaning determined by the object and literary context.","Thayer; biblical references above"],
      ["Early Christian usage","The plural denotes communal love feasts in Jude 12; lexicons also document this sense in later Christian usage.","LSJ; Thayer"]
    ],
    contrast:[["G25","ἀγαπάω","to love"],["G27","ἀγαπητός","beloved"],["G5368","φιλέω","to love or have affection"],["G5373","φιλία","friendship"]],
    caution:"Do not define ἀγάπη as invariably divine, unconditional or sacrificial. Those qualities arise from particular contexts, not the noun alone. Greek words for love overlap in meaning.",
    sources:[
      ["Thayer, Greek-English Lexicon, entry ἀγάπη (public-domain work)","https://www.blueletterbible.org/lexicon/g26/csb/mgnt/"],
      ["Abbott-Smith and LSJ, entry ἀγάπη","https://adfonteslibrary.org/lexicon?w=%E1%BC%80%CE%B3%CE%AC%CF%80%CE%B7"],
      ["Rahlfs Septuagint indexed forms","https://thekoinebible.com/text/lexicon/rahlfs/%CE%B1%CE%B3%CE%B1%CF%80%CE%B7.html"],
      ["James Barr, Words for Love in Biblical Greek (1987), abstract","https://doi.org/10.1093/acprof:oso/9780198263265.003.0001"]
    ]};
}
function verboStudyModel(id,pack,cc,lex,names,cache,callbacks){
  const forms=verboStudyForms(pack,id,cache);
  const dist=verboStudyDistribution(cc).map(([b,n])=>({name:names[b]||String(b),n,go:()=>callbacks.book(b)}));
  const research=verboStudyResearch(id);
  return {id,forms:forms.map(row=>({word:row[0],tr:row[5],code:row[2],n:row[3],refs:row[4].length,morph:callbacks.morph(row),go:()=>callbacks.form(row)})),dist,total:dist.reduce((a,b)=>a+b.n,0),gloss:cc&&Array.isArray(cc.gl)?cc.gl:[],research,related:research?research.contrast.filter(x=>lex[x[0]]).map(x=>({id:x[0],word:x[1],gloss:x[2],go:()=>callbacks.word(x[0])})):[],refs:cc&&cc.rows?cc.rows.slice(0,5).map(r=>({label:(names[r.b]||"")+" "+r.c+":"+r.v,go:()=>callbacks.verse(r)})):[],hasCC:!!cc,goAll:callbacks.all};
}
function verboStudyView(model,th,accent,part){
  if(!model)return null;
  const small=(s)=>o("p",{style:"font-size:12px;line-height:1.5;color:"+th.muted+";margin:5px 0 9px"},s);
  const txt=(s)=>o("div",{style:"font-size:14px;line-height:1.55;overflow-wrap:anywhere"},s);
  const section=(title,children,open=false)=>o("details",{key:model.id+title,open:open||undefined,style:"border-top:1px solid "+th.line+";padding:13px 0"},o("summary",{style:"cursor:pointer;font-size:15px;font-weight:700;color:"+th.ink+";padding:2px 0"},title),children);
  const btn=(label,go)=>o("button",{type:"button",class:"vb",onClick:go,style:"text-align:left;width:100%;padding:9px 10px;margin:4px 0;border-radius:9px;background:"+th.sub+";color:"+th.ink},label);
  const link=(label,href)=>o("a",{href,target:"_blank",rel:"noopener noreferrer",style:"font-size:12px;color:"+accent+";text-decoration:underline;margin-right:12px;line-height:1.8"},label);
  const r=model.research;
  if(part==="early"){
    return o("div",{key:model.id+"early"},
      r?section("Semantic range & grammar",[small(r.grammar),r.senses.map(([name,ref,note])=>o("div",{key:ref,style:"margin:9px 0"},o("strong",null,name),small(ref),txt(note)))],true):null,
      model.forms.length?section("Morphology & attested forms ("+model.forms.length+")",[small("Indexed forms from the original-language tagging dataset. Select a form to see its grammar and verse references. Form counts are as recorded in the source index."),
        model.forms.slice(0,8).map(x=>btn([o("strong",null,x.word)," · "+x.tr,o("div",{style:"font-size:12px;color:"+th.muted},x.morph+" · "+x.code+" · "+x.n+" indexed")],x.go)),
        model.forms.length>8?o("details",null,o("summary",{style:"font-size:13px;color:"+accent+";padding:8px 0"},"Show "+(model.forms.length-8)+" more"),model.forms.slice(8).map(x=>btn([o("strong",null,x.word)," · "+x.tr,o("div",{style:"font-size:12px;color:"+th.muted},x.morph+" · "+x.code+" · "+x.n+" indexed")],x.go))):null]):null);
  }
  return o("div",{key:model.id+"late"},
    model.gloss.length?section("Translation & gloss comparison",[small("Original-language interlinear glosses from Verbo’s concordance; these are not NASB or ESV translation frequency counts."),model.gloss.slice(0,12).map(([g,n])=>o("div",{key:g,style:"display:flex;justify-content:space-between;padding:4px 0;font-size:13px"},o("span",null,g),o("span",null,n+" verses"))),small("Compare the complete verse in authorized external Bible editions:"),model.refs.map(x=>o("div",{key:x.label,style:"padding:5px 0"},txt(x.label),link("NASB 1995","https://www.biblegateway.com/passage/?search="+encodeURIComponent(x.label)+"&version=NASB1995"),link("ESV","https://www.biblegateway.com/passage/?search="+encodeURIComponent(x.label)+"&version=ESV")))]):null,
    model.dist.length?section("Frequency & distribution · "+model.total+" verses",[small("Unique verses containing the selected Strong’s number in the indexed original-language corpus, not token counts. Select a book to filter the concordance."),model.dist.map(x=>o("button",{key:x.name,class:"vb",type:"button",onClick:x.go,style:"width:100%;display:flex;align-items:center;gap:8px;padding:7px 0;text-align:left;color:"+th.ink},o("span",{style:"flex:0 0 98px;font-size:12px"},x.name),o("span",{style:"flex:1;background:"+th.sub+";border-radius:4px;height:7px;overflow:hidden"},o("span",{style:"display:block;background:"+accent+";height:100%;width:"+(100*x.n/model.dist[0].n)+"%"})),o("span",{style:"min-width:24px;text-align:right;font-size:12px"},x.n))),btn("Open full concordance",model.goAll)]):null,
    r&&model.related.length?section("Related and contrasting words",[small("Related vocabulary is not necessarily synonymous. The word family above shows derivations separately."),model.related.map(x=>btn(x.word+" · "+x.id+" · "+x.gloss,x.go))]):null,
    r?section("Historical linguistic development",r.history.map(([period,note,src])=>o("div",{key:period,style:"margin:10px 0"},o("strong",null,period),txt(note),small("Source: "+src)))):null,
    r?section("Exegetical and theological insight",[txt("Romans 5:8 connects love with Christ’s death for sinners; 1 Corinthians 13:4–7 explains love through conduct. These are contextual theological readings, distinct from a dictionary gloss."),o("strong",null,"Interpretive caution"),txt(r.caution)]):null,
    r?section("Research sources",r.sources.map(([label,url])=>o("div",{key:url,style:"margin:7px 0"},link(label,url)))):null,
    !model.hasCC?small("Concordance data is not loaded yet or is unavailable offline."):null);
}
const dir=process.argv[2]; assert(dir);
const cache=new WeakMap();
const greek=JSON.parse(fs.readFileSync(path.join(dir,'b/d8c92f49bb2013d9b4187199c0660a47.json'),'utf8'));
const heb=JSON.parse(fs.readFileSync(path.join(dir,'b/ddc40b8808bf5a23d727545998128c7c.json'),'utf8'));
assert(verboStudyForms(greek,'G26',cache).length>1);
assert(verboStudyForms(heb,'H1697',cache).length>0);
assert.deepEqual(verboStudyDistribution({rows:[{b:1,c:1,v:1},{b:1,c:1,v:1},{b:2,c:1,v:1}]}),[[1,1],[2,1]]);
assert(verboStudyResearch('G26').sources.length===4);assert.equal(verboStudyResearch('G25'),null);
const cp=JSON.parse(fs.readFileSync(path.join(dir,'b/10b202fbf96f6b09fbb16db7ad1ef9cd.json'),'utf8'));
const flat=[];cp.n.forEach((cs,b)=>cs.forEach((nv,c)=>{for(let v=1;v<=nv;v++)flat.push({b,c:c+1,v});}));
const [count,gl,encoded]=cp.w.G26;let ordinal=0;const rows=encoded.split(',').map(s=>{ordinal+=parseInt(s.split('.')[0],16);return flat[ordinal];});
assert(rows.every(Boolean));assert.equal(verboStudyDistribution({rows}).reduce((a,b)=>a+b[1],0),count);
const lx=JSON.parse(fs.readFileSync(path.join(dir,'b/c9e9cca4e2ec4b03f769c9c2d7024296.json'),'utf8'));
let selection=null;const cb={morph:r=>r[2],form:r=>selection=r,book:b=>selection=b,word:id=>selection=id,verse:r=>selection=r,all:()=>{}};
const study=verboStudyModel('G26',greek,{rows,gl},lx,Array.from({length:66},(_,i)=>String(i)),cache,cb);
assert.equal(study.total,count);study.forms[0].go();assert(selection[1]==='G26');study.dist[0].go();assert(Number.isInteger(selection));
const view=vm.runInNewContext('('+verboStudyView.toString()+')',{o:(type,props,...children)=>({type,props,children})});
assert.equal(view(study,{ink:'#111',muted:'#555',line:'#ccc',sub:'#eee'},'#246','early').type,'div');
assert.equal(view(study,{ink:'#111',muted:'#555',line:'#ccc',sub:'#eee'},'#246','late').type,'div');
const file=path.join(dir,'app.js');let app=fs.readFileSync(file,'utf8');
const once=(a,b)=>{assert.equal(app.split(a).length,2,'Integration marker '+a.slice(0,90));app=app.replace(a,()=>b);};
const family='verboFamilyView(e(i,["lx","family"]),e(i,["th"]),e(i,["acc"]))';
const ui=part=>'verboStudyView(e(i,["lx","study"]),e(i,["th"]),e(i,["acc"]),'+JSON.stringify(part)+')';
once(family,ui('early')+','+family+','+ui('late'));
const model='family:verboFamilyModel(so,t.lexId';
once(model,'study:verboStudyModel(t.lexId,m,this.ccGet(t.lexId),so,G,verboStudyCache,{morph:row=>g?this.morph(row[2]):this.morphHeb(row[2],row[7]),form:row=>this.setState({sheet:"lex",lexId:t.lexId,lexForm:{id:t.lexId,heb:!g,gk:row[0],tr:row[5],m:row[2],n:row[3],refs:row[4],pr:row[6],lang:row[7],gloss:row[8]},expand:{}}),book:b=>{this.ccOpen(t.lexId);this.setState({cc:{id:t.lexId,g:null,b,lim:30}})},word:id=>this.setState({sheet:"lex",lexId:id,lexForm:null,expand:{}}),verse:row=>this.setState({peek:{r:[row.b,row.c,row.v,row.v],back:"Lexicon"}}),all:()=>this.ccOpen(t.lexId)}),'+model);
const loader='this.loadPack(g?"forms":"hforms");let y=m&&m.l[t.lexId]';
once(loader,'this.loadPack(g?"forms":"hforms");if(!this.CC)this.ccLoad();let y=m&&m.l[t.lexId]');
const head='(()=>{const verboFamilyCache=new WeakMap();';
once(head,head+'const verboStudyCache=new WeakMap();'+[verboStudyForms,verboStudyDistribution,verboStudyResearch,verboStudyModel,verboStudyView].map(f=>f.toString()).join('\n')+'\n');
new vm.Script(app);fs.writeFileSync(file,app);
const vp=path.join(dir,'version.json'),ver=JSON.parse(fs.readFileSync(vp,'utf8')),old=ver.v,next=old+'-study2';
for(const name of ['index.html','sw.js']){const f=path.join(dir,name),s=fs.readFileSync(f,'utf8');assert(s.includes(old));fs.writeFileSync(f,s.split(old).join(next));}
ver.v=next;ver.note=(ver.note||'')+' · Lexicon morphology, concordance distribution and cited agape research pilot.';fs.writeFileSync(vp,JSON.stringify(ver)+'\n');
console.log('Lexicon study validated: G26',study.forms.length,'forms,',count,'unique verses;',next);
