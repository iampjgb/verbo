'use strict';
// UX #45: storage failures must not create unreadable library entries or
// replace existing translations in memory. Test actual source and bundle.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');
function between(s,a,b){const i=s.indexOf(a),j=s.indexOf(b,i+a.length);assert(i>=0&&j>i,a);return s.slice(i,j)}
function getMethods(s,min){
  return (min?[
    ['fPut(a,t,','fUrl(a){'],['async impAdd(a){','impOpen(a){'],['async bibSave(){','bibDel(a){'],['async epubParse(a){','async installEphesiansPilot()']
  ]:[
    ['fPut(id, blob,','fUrl(id) {'],['async impAdd(f) {','impOpen(id) {'],['async bibSave() {','bibDel(vid) {'],['async epubParse(file) {','async installEphesiansPilot()']
  ]).map(([a,b])=>between(s,a,b)).join('\n');
}
async function exercise(s,min){
  const methods=getMethods(s,min);
  const app=vm.runInNewContext('new (class { '+methods+' })()', {Blob,File,DOMParser:class {},setTimeout:()=>0});
  const old=new Blob(['old']), replacement=new Blob(['new']);
  const state={imports:[{id:'prior'}],myBibles:[{id:'local',abbr:'OLD'}],bi:{vid:'local',file:'new.epub'}};
  app._fmem={'bible:local':old};app._furl={'bible:local':'old-url'};
  app.P={local:{b:['prior']}};app._bres={b:['replacement']};
  app.st=()=>state;app.setState=p=>Object.assign(state,p);app.versionsList=()=>[{id:'local',abbr:'OLD'}];
  app.say=m=>{app.message=m};app.switchVer=()=>{app.switched=true};app.cixRun=()=>{};
  let outcome='abort', staged=[];
  app.fdb=async()=>({transaction(){
      const tx={objectStore:()=>({put(blob,id){staged.push([id,blob]);if(outcome==='throw')throw Error('quota');
        queueMicrotask(()=>outcome==='success'?tx.oncomplete():tx.onabort());}})};
      return tx;
  }});
  // No replacement may be visible in memory or metadata before commit.
  let pending=app.fPut('bible:local',replacement,true);
  assert.equal(app._fmem['bible:local'],old);assert.equal(await pending,false);
  assert.equal(app._fmem['bible:local'],old);assert.equal(app._furl['bible:local'],'old-url');
  await app.bibSave();assert.equal(state.myBibles[0].abbr,'OLD');assert.equal(app.P.local.b[0],'prior');
  assert.equal(app._bres.b[0],'replacement');assert.ok(!app.switched);assert.match(app.message,/Could not save/);
  const pdf=new File(['fixture'],'disposable.pdf',{type:'application/pdf'});
  await app.impAdd(pdf);assert.equal(state.imports.length,1);assert.match(app.message,/Not added/);
  outcome='throw';await app.impAdd(pdf);assert.equal(state.imports.length,1);assert.match(app.message,/Not added/);
  // EPUB document write failure is distinct from parsing failure.
  app.epubParse=async()=>({title:'Test',chapters:[{t:'Chapter',h:'<p>fixture</p>'}],imgs:[]});
  await app.impAdd(new File(['fixture'],'disposable.epub',{type:'application/epub+zip'}));
  assert.equal(state.imports.length,1);assert.match(app.message,/Not added/);
  // Successful write admits the resource and updates the committed cache.
  outcome='success';await app.impAdd(pdf);assert.equal(state.imports.length,2);
  assert.equal(app._fmem[state.imports[0].id],pdf);assert.match(app.message,/Added disposable/);
  pending=app.fPut('bible:local',replacement,true);assert.equal(app._fmem['bible:local'],old);
  assert.equal(await pending,true);assert.equal(app._fmem['bible:local'],replacement);
  assert.ok(!app._furl['bible:local']);await app.bibSave();assert.equal(app.P.local.b[0],'replacement');
  assert.ok(app.switched);
  // Non-import attachment behavior still provides session-only fallback.
  outcome='abort';assert.equal(await app.fPut('attachment',old),false);assert.equal(app._fmem.attachment,old);
  console.log((min?'bundle':'source')+': abort/throw, existing translation preservation, PDF and EPUB registration, committed cache and attachment fallback passed');
}
async function generated(){
  const source=fs.readFileSync(path.join(root,'tools/build-research-ui.cjs'),'utf8');
  const encoded=between(source,'const runtime=',';\nconst f=path.join(dir,\'app.js\')').slice('const runtime='.length);
  const runtime=JSON.parse(encoded);
  const func=between(runtime,'async function verboScriptureImport','const verboStructuredFile');
  const run=vm.runInNewContext(func+';verboScriptureImport',{Blob,verboImportScripture:()=>({title:'Local fixture',format:'USFM',chapters:[{sourceRows:[]}],verseCount:1,warnings:[]})});
  const items=[{id:'old'}],app={say(m){this.message=m},st:()=>({imports:items}),setState(p){this.result=p},fPut(...args){assert.equal(args[2],true);return Promise.resolve(this.ok)}};
  const file=new File(['fixture'],'local.usfm',{type:'text/plain'});await run(app,file);
  assert.equal(app.result,undefined);assert.match(app.message,/Nothing was registered/);
  app.ok=true;await run(app,file);assert.equal(app.result.imports.length,2);
  assert.match(runtime,/app\.fPut\("bible:"\+id,new Blob\(\[JSON\.stringify\(payload\)\],\{type:"application\/json"\}\),true\)/);
  console.log('generated scripture import: failure leaves existing items unchanged; committed write registers one item');
}
(async()=>{await exercise(fs.readFileSync(path.join(root,'src/Verbo.dc.html'),'utf8'),false);await exercise(fs.readFileSync(path.join(root,'app.js'),'utf8'),true);await generated()})().catch(e=>{console.error(e);process.exitCode=1});
