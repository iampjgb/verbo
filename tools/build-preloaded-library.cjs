// Compile the native exegesis installers into immutable, preloaded library assets.
// Runs after the consolidated preview validation, using exactly the shipped editions.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const dir=process.argv[2],read=f=>fs.readFileSync(path.join(dir,f),'utf8');
let app=read('app.js'), sw=read('sw.js');
const catalog=JSON.parse(app.match(/const books=(\[[^\n]*?\]),imp=e\(i,\["imp"\]\)/)[1]);
const records=[],assets={},out='resources/preloaded';
fs.mkdirSync(path.join(dir,out),{recursive:true});
const put=(from,to)=>{assert.equal(from.split(to).length-1,1,'Unique marker: '+to.slice(0,80));};
const replace=(a,b)=>{put(app,a);app=app.replace(a,()=>b);};
const build=async()=>{
 for(const row of catalog){
  const binding=app.match(new RegExp('\\b'+row.key+':\\(\\)=>this\\.(install\\w+Pilot)\\(\\)'));
  assert(binding,row.key+' missing installer');
  const name=binding[1],start=app.indexOf('async '+name+'()');
  const end=Math.min(...[app.indexOf('\n  async install',start+10),app.indexOf('\n  exegesisIs',start+10)].filter(x=>x>start));
  assert(start>=0&&Number.isFinite(end),name);
  const saved=new Map(),state={imports:[]},messages=[];
  const ctx={Blob,Uint8Array,console,fetch:async url=>{
    const file=String(url).split('?')[0];
    const data=fs.readFileSync(path.join(dir,file));
    return {ok:true,status:200,json:async()=>JSON.parse(data.toString()),blob:async()=>new Blob([data],{type:'image/jpeg'})};
  }};
  const Installer=vm.runInNewContext('(class {'+app.slice(start,end)+'})',ctx);
  const instance=new Installer();
  Object.assign(instance,{st:()=>state,say:s=>messages.push(s),setState:p=>Object.assign(state,p),fUrl:async()=>null,fPut:async(k,v)=>{saved.set(k,v);return true;},impOpen:id=>{instance.opened=id;}});
  await instance[name]();
  assert.equal(state.imports.length,1,row.name+': '+messages.join(' | '));
  const rec=state.imports[0];assert.equal(instance.opened,rec.id);
  assert(saved.has(rec.id)&&saved.has('cx:'+rec.id));
  const doc=JSON.parse(await saved.get(rec.id).text()),ix=JSON.parse(await saved.get('cx:'+rec.id).text());
  assert.equal(doc.chapters.length,rec.n);
  assert.equal(Object.values(ix.sec).reduce((n,a)=>n+a.length,0),rec.ix.s);
  records.push({...rec,added:0,builtin:true});
  for(const [key,blob] of saved){
    const bytes=Buffer.from(await blob.arrayBuffer());
    const hash=crypto.createHash('sha256').update(bytes).digest('hex').slice(0,20);
    const file=out+'/'+hash+(blob.type==='image/jpeg'?'.jpg':'.json');
    fs.writeFileSync(path.join(dir,file),bytes);assets[key]=file;
  }
 }
 assert.equal(records.length,catalog.length);
 const helpers='const verboBuiltinRecords='+JSON.stringify(records)+',verboBuiltinAssets='+JSON.stringify(assets)+';\n'+
 'function verboBuiltinMerge(old){const rows=old||[], ids=new Set(verboBuiltinRecords.map(r=>r.id));return verboBuiltinRecords.map(r=>Object.assign({},r,{last:(rows.find(x=>x.id===r.id)||{}).last||0})).concat(rows.filter(r=>!ids.has(r.id)&&!verboBuiltinRecords.some(b=>b.id.replace(/v\\d+$/,"")===String(r.id).replace(/v\\d+$/,""))));}\n';
 replace('(()=>{const verboFamilyCache=', '(()=>{'+helpers+'const verboFamilyCache=');
 replace('this.restoreTabs();','super.setState({imports:verboBuiltinMerge(this.st().imports)});this.restoreTabs();');
 // Hydration and confirmed registration deliberately bypass the normal setState wrapper.
 replace('imports:m.imports||[],...this.tpMigrate(m)','imports:verboBuiltinMerge(m.imports),...this.tpMigrate(m)');
 replace('const imports=[rec].concat(current);','const imports=verboBuiltinMerge([rec].concat(current));');
 // Anchor on the unique method entry, not the shape of its first declaration.
 replace('setState(a){','setState(a){if(a&&Object.prototype.hasOwnProperty.call(a,"imports"))a=Object.assign({},a,{imports:verboBuiltinMerge(a.imports)});');
 replace('fUrl(a){if(this._furl=','fUrl(a){if(verboBuiltinAssets[a])return Promise.resolve(new URL(verboBuiltinAssets[a],document.baseURI).href);if(this._furl=');
 replace('impDel(a){let t=this.st(),','impDel(a){if(verboBuiltinRecords.some(r=>r.id===a))return;let t=this.st(),');
 replace('componentDidMount(){{','componentDidMount(){const checkBuiltin=()=>{if(!window.caches)return;Promise.all(Object.values(verboBuiltinAssets).map(p=>caches.match(new URL(p,document.baseURI).href))).then(h=>this.setState({builtinOffline:h.every(Boolean)})).catch(()=>{});};checkBuiltin();if(navigator.serviceWorker){navigator.serviceWorker.ready.then(checkBuiltin).catch(()=>{});navigator.serviceWorker.addEventListener("controllerchange",checkBuiltin);} {');
 replace('return{genesis:()=>this.installGenesisPilot()','return{builtinOffline:!!t.builtinOffline,genesis:()=>this.installGenesisPilot()');
 replace('ready=b=>status(b)==="Read offline"','ready=b=>status(b)==="Read offline"&&imp.builtinOffline');
 replace('books.filter(ready).length+" available offline"','books.length+" included · "+books.filter(ready).length+" available offline"');
 replace('hasAction:!installed,actLabel:update?"Update":"Download",hasBadge:installed,badge:"Offline"','hasAction:false,actLabel:"",hasBadge:true,badge:installed?"Offline":"Included"');
 replace('},\"Exegesis\"),o(\"span\",{style:\"color:\"+th.muted','},"My Library · Exegesis"),o("span",{style:"color:"+th.muted');
 replace('rows:(t.imports||[]).map(m=>({title:m.title,tag:','rows:(t.imports||[]).filter(m=>!verboBuiltinRecords.some(r=>r.id===m.id)).map(m=>({title:m.title,tag:');
 const marker='c.addAll(SHELL_FILES)';
 assert.equal(sw.split(marker).length-1,1);
 sw=sw.replace(marker,'c.addAll(SHELL_FILES.concat('+JSON.stringify([...new Set(Object.values(assets))])+'))');
 const version=JSON.parse(read('version.json')),old=version.v,next=old+'-preload1';
 let html=read('index.html');assert(html.includes(old)&&sw.includes(old));
 html=html.split(old).join(next);sw=sw.split(old).join(next);
 new vm.Script(app);new vm.Script(sw);
 fs.writeFileSync(path.join(dir,'app.js'),app);fs.writeFileSync(path.join(dir,'sw.js'),sw);fs.writeFileSync(path.join(dir,'index.html'),html);
 version.v=next;version.note=(version.note||'')+' · Exegesis included in My Library and automatically cached offline.';
 fs.writeFileSync(path.join(dir,'version.json'),JSON.stringify(version)+'\n');
 fs.writeFileSync(path.join(dir,out,'manifest.json'),JSON.stringify({records,assets}));
 console.log('Preloaded',records.length,'books,',Object.keys(assets).length,'assets and',records.reduce((n,r)=>n+r.ix.s,0),'verse entries.');
};
build().catch(e=>{console.error(e);process.exitCode=1;});
