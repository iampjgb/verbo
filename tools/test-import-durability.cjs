'use strict';
// UX #45: storage failures must not create unreadable library entries or
// replace existing translations in memory. Test actual source and bundle.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');
function between(s,a,b){const i=s.indexOf(a),j=s.indexOf(b,i+a.length);assert(i>=0&&j>i,a);return s.slice(i,j)}
function getMethods(s,min){
  return (min?[
    ['fPut(a,t,','fUrl(a){'],['async impAdd(a){','impOpen(a){'],['bibleMetaSlots() {','async bibDel('],['async epubParse(a){','async installEphesiansPilot()']
  ]:[
    ['fPut(id, blob,','fUrl(id) {'],['async impAdd(f) {','impOpen(id) {'],['bibleMetaSlots() {','async bibDel('],['async epubParse(file) {','async installEphesiansPilot()']
  ]).map(([a,b])=>between(s,a,b)).join('\n');
}
async function exercise(s,min){
  const methods=getMethods(s,min);
  const app=vm.runInNewContext('new (class { '+methods+' })()', {Blob,File,DOMParser:class {},setTimeout:()=>0});
  const old=new Blob(['old']), replacement=new Blob(['new']);
  const state={imports:[{id:'prior'}],myBibles:[{id:'amp',abbr:'OLD'}],bi:{vid:'amp',file:'new.epub',found:56,expected:56}};
  app._fmem={'bible:amp':old};app._furl={'bible:amp':'old-url'};
  app.P={amp:{b:['prior']}};app._bres={b:['replacement']};
  app.st=()=>state;app.setState=p=>Object.assign(state,p);app.registerImport=async rec=>{app.setState({imports:[rec].concat(state.imports)});return true};app.versionsList=()=>[{id:'amp',abbr:'OLD'}];
  app.say=m=>{app.message=m};app.switchVer=()=>{app.switched=true};app.cixRun=()=>{};
  let outcome='abort', staged=[];
  app.fdb=async()=>({transaction(){
      const tx={objectStore:()=>({put(blob,id){staged.push([id,blob]);if(outcome==='throw')throw Error('quota');
        queueMicrotask(()=>outcome==='success'?tx.oncomplete():tx.onabort());}})};
      return tx;
  }});
  // No replacement may be visible in memory or metadata before commit.
  let pending=app.fPut('bible:amp',replacement,true);
  assert.equal(app._fmem['bible:amp'],old);assert.equal(await pending,false);
  assert.equal(app._fmem['bible:amp'],old);assert.equal(app._furl['bible:amp'],'old-url');
  await app.bibSave();assert.equal(state.myBibles[0].abbr,'OLD');assert.equal(app.P.amp.b[0],'prior');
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
  pending=app.fPut('bible:amp',replacement,true);assert.equal(app._fmem['bible:amp'],old);
  assert.equal(await pending,true);assert.equal(app._fmem['bible:amp'],replacement);
  assert.ok(!app._furl['bible:amp']);await app.bibSave();assert.equal(app.P.amp.b[0],'replacement');
  assert.ok(app.switched);
  // Registration metadata and text are one committed JSON payload, readable
  // by old loadPack implementations. Simulate a lost pen write at startup.
  const meta=state.myBibles[0], committed=app._fmem['bible:amp'];
  const payload=JSON.parse(await committed.text());assert.equal(payload.meta.id,'amp');assert.equal(payload.meta.file,'new.epub');assert.equal(payload.b[0],'replacement');
  app.fGet=async id=>id==='bible:amp'?committed:null;
  state.myBibles=[];state.bibMetaSeen={};await app.bibMetaLoad();
  assert.equal(state.myBibles[0].id,'amp');assert.equal(state.myBibles[0].file,'new.epub');
  const ack=app.bibleMetaAck({myBibles:[meta]},[]);
  // Explicit removal (including replace-backup metadata) must not resurrect
  // an acknowledged file, even if an old payload was retained on disk.
  state.myBibles=[];state.bibMetaSeen=ack;await app.bibMetaLoad();assert.equal(state.myBibles.length,0);
  // A pre-upgrade registration with a legacy unheaded payload is preserved.
  state.myBibles=[{id:'amp',abbr:'OLD',t:1}];state.bibMetaSeen={};
  app.fGet=async id=>id==='bible:amp'?new Blob([JSON.stringify({b:['prior']})]):null;
  await app.bibMetaLoad();assert.equal(state.myBibles[0].abbr,'OLD');
  // Custom structured editions use the same bounded envelope and removal
  // acknowledgement. Legacy unheaded custom registrations stay readable.
  const id='local:fixture012345', legacy='local:legacy012345', orphan='local:orphan012345';
  const sm={id,abbr:'LOCAL',name:'Fixture',file:'test.osis',t:app.bibleMetaTime(id),found:2,expected:2,structured:true,format:'OSIS'};
  const structured=app.bibleMetaBlob(sm,{b:['structured'],structured:true,format:'OSIS'});
  assert.equal(JSON.parse(await structured.text()).b[0],'structured');
  assert.throws(()=>app.bibleMetaBlob({...sm,name:'😀'.repeat(3000)},{b:[]}),/metadata is too large/);
  const legacyBlob=new Blob([JSON.stringify({b:['legacy']})]);
  app.bibleMetaIds=async()=>app.bibleMetaSlots().concat([id,legacy,orphan]);
  app.fGet=async key=>key==='bible:'+id?structured:key==='bible:'+legacy||key==='bible:'+orphan?legacyBlob:null;
  state.myBibles=[{id:legacy,abbr:'LEGACY',t:1}];state.bibMetaSeen={};
  await app.bibMetaLoad();assert.equal(state.myBibles.length,2);assert.ok(state.myBibles.some(x=>x.id===id));
  assert.ok(state.myBibles.some(x=>x.id===legacy));assert.ok(!state.myBibles.some(x=>x.id===orphan));
  const customAck=app.bibleMetaAck({myBibles:state.myBibles,bibMetaSeen:state.bibMetaSeen},state.myBibles.filter(x=>x.id!==id));
  state.myBibles=state.myBibles.filter(x=>x.id!==id);state.bibMetaSeen=customAck;await app.bibMetaLoad();
  assert.equal(state.myBibles.map(x=>x.id).join(','),legacy);
  // Non-import attachment behavior still provides session-only fallback.
  outcome='abort';assert.equal(await app.fPut('attachment',old),false);assert.equal(app._fmem.attachment,old);
  console.log((min?'bundle':'source')+': abort/throw, existing translation preservation, PDF and EPUB registration, committed cache and attachment fallback passed');
}
async function metadata(s,min){
  const methods=between(s,'marksSnapshot(n, imports','lsPut(k,js)');
  let lsFail=false,idbFail=false,local=null,idb=null,gate=null,tail=Promise.resolve();
  const window={localStorage:{setItem(k,v){assert.equal(k,'verbo2.marks.v1');if(lsFail)throw Error('quota');local=JSON.parse(v)}}};
  const app=vm.runInNewContext('new (class extends (class { setState(p){Object.assign(this.st(),p)} }) { '+methods+' })()', {window});
  const state={nl:[{id:'note',text:'prior note'}],hl:{old:'yellow'},bm:{old:true},imports:[{id:'prior'}]};
  app.st=()=>state;app.keepData=()=>{};app.bkDirty=()=>{};app.saveWarn=()=>{app.warned=true};
  app.dPut=(key,value)=>{
    assert.equal(key,'marks');const fail=idbFail,wait=gate;gate=null;
    const write=tail.then(async()=>{if(wait)await wait;if(fail)throw Error('quota');idb=JSON.parse(value.js);return true});
    tail=write.catch(()=>{});return write;
  };
  const ids=()=>state.imports.map(r=>r.id).join(',');
  const durableIds=x=>x.imports.map(r=>r.id).join(',');
  await app.marksSave(app.marksSnapshot(state));await tail;
  // Both stores reject: no UI registration, no prior metadata changed.
  lsFail=idbFail=true;assert.equal(await app.registerImport({id:'rejected'}),false);
  assert.equal(ids(),'prior');assert.equal(durableIds(local),'prior');assert.equal(durableIds(idb),'prior');assert.ok(app.warned);
  // localStorage-only is durable, then IDB-only is durable.
  lsFail=false;assert.equal(await app.registerImport({id:'local'}),true);await tail;
  assert.equal(ids(),'local,prior');assert.equal(durableIds(local),'local,prior');
  lsFail=true;idbFail=false;assert.equal(await app.registerImport({id:'db'}),true);
  assert.equal(ids(),'db,local,prior');assert.equal(durableIds(idb),'db,local,prior');
  // While IDB-only registration is pending, ordinary newer note edits must
  // not be replaced by the earlier snapshot, and the new entry is not visible.
  let release;gate=new Promise(r=>release=r);
  const pending=app.registerImport({id:'parallelA'});
  for(let i=0;gate&&i<20;i++)await new Promise(r=>setImmediate(r));assert.equal(gate,null,'registration reached IDB');
  assert.equal(ids(),'db,local,prior');
  state.nl=[{id:'note',text:'new edit'}];const edit=app.marksSave(app.marksSnapshot(state));
  const second=app.registerImport({id:'parallelB'});
  release();assert.equal(await edit,true);assert.equal(await pending,true);assert.equal(await second,true);
  assert.equal(ids(),'parallelB,parallelA,db,local,prior');assert.equal(durableIds(idb),ids());assert.equal(idb.nl[0].text,'new edit');assert.equal(idb.hl.old,'yellow');assert.equal(idb.bm.old,true);
  assert.ok(idb.savedAt>local.savedAt);
  console.log((min?'bundle':'source')+': dual-store rejection, either-copy fallback, serialized registration and newer concurrent note edit retained');
}
async function preloaded(){
  const build=fs.readFileSync(path.join(root,'tools/build-preloaded-library.cjs'),'utf8');
  let app=fs.readFileSync(path.join(root,'app.js'),'utf8');
  const records=[{id:'verbo-fixture-pilot-v1',last:0,builtin:true},{id:'verbo-other-pilot-v2',last:0,builtin:true}];
  const helpers=vm.runInNewContext(between(build,'const helpers=','\n replace(')+';helpers',{records,assets:{}});
  const hooks=build.split('\n').filter(line=>line.includes("replace('imports:m.imports||[]")||line.includes("replace('const imports=[rec]"));
  assert.equal(hooks.length,2);
  vm.runInNewContext(hooks.join('\n'),{replace(a,b){assert.equal(app.split(a).length-1,1,a);app=app.replace(a,b)}});
  let stored=null;
  const state={};const window={localStorage:{setItem(k,v){stored=JSON.parse(v)}}};
  const methods=between(app,'marksApply(m){','ddb(){')+'\n'+between(app,'marksSnapshot(n, imports','lsPut(k,js)');
  const model=vm.runInNewContext(helpers+';new (class extends (class {setState(p){Object.assign(this.st(),p)}}) {'+methods+'})()', {window});
  Object.assign(model,{st:()=>state,noteFromLegacy:x=>x,noteIsBlank:()=>false,tpMigrate:()=>({}),keepData:()=>{},bkDirty:()=>{},dPut:()=>Promise.resolve(true),saveWarn:()=>{}});
  model.marksApply({imports:[{id:'verbo-fixture-pilot-v1',last:7},{id:'old-user',last:3}],nl:[{id:'prior-note'}]});
  assert.equal(state.imports.length,3);assert.equal(state.imports[0].last,7);assert.equal(state.imports[2].id,'old-user');
  assert.equal(await model.registerImport({id:'new-user',last:1}),true);
  assert.equal(state.imports.map(x=>x.id).join(','),'verbo-fixture-pilot-v1,verbo-other-pilot-v2,new-user,old-user');
  assert.equal(stored.imports.length,4);assert.equal(stored.imports[0].last,7);assert.equal(stored.imports[3].last,3);assert.equal(stored.nl[0].id,'prior-note');
  console.log('preloaded generator: hydration and committed registration retain catalog and user positions');
}
async function generated(){
  const source=fs.readFileSync(path.join(root,'tools/build-research-ui.cjs'),'utf8');
  // Publication overlays must still match both changed methods exactly once.
  // Keep the structured Scripture import and null-selection drawer guards.
  let appBundle=fs.readFileSync(path.join(root,'app.js'),'utf8');
  // Apply the earlier preloaded stage FIRST, just as Pages does. A raw-only
  // seam test missed the #161 release failure.
  const preload=fs.readFileSync(path.join(root,'tools/build-preloaded-library.cjs'),'utf8');
  const first=preload.split('\n').filter(line=>line.includes("replace('setState(a){"));
  assert.equal(first.length,1);
  const replace=(a,b)=>{assert.equal(appBundle.split(a).length-1,1,a);appBundle=appBundle.replace(a,()=>b);};
  vm.runInNewContext(first.join('\n'),{replace});
  const seams=source.split('\n').filter(line=>line.startsWith('once("async bibSave() {')||line.startsWith("once('let t=this.st();if(a&&"));
  assert.equal(seams.length,2);
  vm.runInNewContext(seams.join('\n'),{once:replace});
  assert.ok(appBundle.includes('if(this._bres?.structured)return verboSaveStructuredBible(this)'));
  assert.ok(appBundle.includes('sheet:null,detail:null};if(a&&"myBibles"'));
  assert.ok(appBundle.includes('setState(a){if(a&&Object.prototype.hasOwnProperty.call(a,"imports"))'));
  assert.ok(appBundle.includes('bibMetaSeen:this.bibleMetaAck(t,a.myBibles)'));
  new vm.Script(appBundle);

  const encoded=between(source,'const runtime=',';\nconst f=path.join(dir,\'app.js\')').slice('const runtime='.length);
  const runtime=JSON.parse(encoded);
  const func=between(runtime,'async function verboScriptureImport','const verboStructuredFile');
  const run=vm.runInNewContext(func+';verboScriptureImport',{Blob,verboImportScripture:()=>({title:'Local fixture',format:'USFM',chapters:[{sourceRows:[]}],verseCount:1,warnings:[]})});
  const items=[{id:'old'}],app={say(m){this.message=m},st:()=>({imports:items}),registerImport(rec){if(!this.metaOk)return Promise.resolve(false);this.result={imports:[rec].concat(items)};return Promise.resolve(true)},fPut(...args){assert.equal(args[2],true);return Promise.resolve(this.ok)}};
  const file=new File(['fixture'],'local.usfm',{type:'text/plain'});await run(app,file);
  assert.equal(app.result,undefined);assert.match(app.message,/Nothing was registered/);
  app.ok=true;await run(app,file);assert.equal(app.result,undefined);assert.match(app.message,/Could not confirm library registration/);
  app.metaOk=true;await run(app,file);assert.equal(app.result.imports.length,2);
  assert.match(runtime,/app\.fPut\("bible:"\+id,app\.bibleMetaBlob\(record,payload\),true\)/);
  console.log('generated scripture import: failure leaves existing items unchanged; committed write registers one item');
}
// #61 manual restore: failure must not mutate metadata, replace a committed
// attachment, advance the preview, or populate the volatile file cache.
async function backupRestore(s,min){
  const methods=between(s,'backupFileId(id) {',min?'inkPng(a){':'inkPng(pg) {')+between(s,'async bkCollect(sync = false) {','syName()');
  const app=vm.runInNewContext('new (class { '+methods+' })()', {Blob,atob,verboBuiltinRecords:[{id:'verbo-actual-preload-v1'}]});
  let outcome='success', commits=0, beforeWrite=null;
  const old=new Blob(['prior'],{type:'text/plain'}), oldId='f-prior';
  const db=new Map([[oldId,old]]), state={nl:[{id:'prior',updated:1}],imports:[{id:'prior-book'}],bkRestore:{notes:1}};
  const input=(id,data)=>({id,type:'text/plain',data:Buffer.from(data).toString('base64')});
  const snap=()=>JSON.stringify(state);
  app._bibReady=Promise.resolve();app._fmem={[oldId]:old};app._furl={[oldId]:'old-url'};
  app.say=m=>app.message=m;app.setState=p=>Object.assign(state,p);app.st=()=>state;
  app.bkKeys=()=>['nl','imports','trash'];
  app.fdb=async()=>({transaction(store,mode){
    assert.equal(store,'f');
    let aborted=false,scheduled=false;const pending=new Map();
    const tx={error:null,abort(){aborted=true;tx.error=Error('aborted');queueMicrotask(()=>tx.onabort?.());},
      objectStore(){return {
        get(id){const rq={};queueMicrotask(()=>{rq.result=db.get(id);rq.onsuccess()});return rq},
        add(blob,id){
          if(outcome==='throw')throw Error('quota');
          if(!scheduled){scheduled=true;queueMicrotask(()=>{
            if(aborted)return;
            if(beforeWrite){const fn=beforeWrite;beforeWrite=null;fn();}
            if(outcome==='abort'||[...pending.keys()].some(k=>db.has(k))){tx.error=Error('aborted');tx.onabort();return;}
            for(const [k,v] of pending)db.set(k,v);
            commits++;tx.oncomplete();
          });}
          pending.set(id,blob);return {};
        }
      }}
    };return tx;
  }});
  const restore=(files,mode='merge',data={nl:[{id:'incoming',updated:2}]})=>{
    const j={data,files};
    app._bkIn=j;return {j,promise:app.backupApply(mode)};
  };
  const rejectRestore=async(files,mode='merge',data)=>{
    const before=snap(),cache=Object.keys(app._fmem).sort().join(',');
    const {j,promise}=restore(files,mode,data);await promise;
    assert.equal(snap(),before);assert.equal(app._bkIn,j);assert.equal(Object.keys(app._fmem).sort().join(','),cache);
    assert.match(app.message,/Backup not applied/);assert.equal(await db.get(oldId).text(),'prior');assert.equal(app._bkRestoring,false);
  };
  await rejectRestore([input('new','new'),{id:'bad',type:'text/plain',data:'*bad*'}]);
  await rejectRestore([input('__bkdir','invalid')]);
  await rejectRestore([input('duplicate','one'),input('duplicate','different')]);
  await rejectRestore([input(oldId,'replacement')],'replace');
  assert.equal(commits,0);assert.equal(db.size,1);assert.equal(app._furl[oldId],'old-url');
  app._fmem['volatile']=new Blob(['unsaved'],{type:'text/plain'});
  await rejectRestore([input('volatile','different')]);assert.equal(db.size,1);
  outcome='throw';await rejectRestore([input('one','one'),input('two','two')]);
  outcome='abort';await rejectRestore([input('one','one'),input('two','two')]);assert.equal(db.size,1);
  outcome='success';beforeWrite=()=>db.set('race',new Blob(['racing file'],{type:'text/plain'}));
  await rejectRestore([input('race','incoming'),input('other','other')]);assert.equal(await db.get('race').text(),'racing file');assert.ok(!db.has('other'));
  // Missing user-owned files cannot be silently registered, even with
  // legacy metadata-only backups or a claimed builtin flag.
  for(const data of [
    {nl:[{id:'incoming',html:'<img data-file="missing-image">'}]},
    {nl:[{id:'incoming',files:[{id:'missing-hand'}]}]},
    {trash:[{id:'trash-note',kind:'note',note:{id:'deleted',html:"<img data-file='missing-trash'>"}}]},
    {imports:[{id:'missing-ebook',builtin:true}]},
    {imports:[{id:'f-prior',imgs:['missing-illustration']}]},
    {myBibles:[{id:'missing-local-translation'}]}
  ]){
    await rejectRestore([input('unrelated','not committed')],'merge',data);
    assert.match(app.message,/Referenced files are missing/);
    assert.ok(!db.has('unrelated'),'validation must precede staging');
  }
  app._fmem['volatile-only']=new Blob(['session only']);
  await rejectRestore([],'replace',{nl:[{id:'incoming',files:[{id:'volatile-only'}]}]});
  assert.match(app.message,/Referenced files are missing/);
  await rejectRestore([],'replace',{nl:[{id:'incoming'}],tab:'read'});
  // Retry valid identical files, including historical duplicate IDs; merge must
  // incorporate a newer local note saved while the write is in flight.
  beforeWrite=()=>state.nl.push({id:'concurrent',updated:3});
  const retry=restore([input(oldId,'prior'),input('one','one'),input('one','one'),input('two','two')]);
  await retry.promise;
  assert.equal(commits,1);assert.equal(app._bkIn,null);assert.equal(state.bkRestore,null);
  assert.equal(state.nl.map(x=>x.id).sort().join(','),'concurrent,incoming,prior');
  assert.equal(await db.get('one').text(),'one');assert.equal(await app._fmem.two.text(),'two');
  assert.equal(await db.get(oldId).text(),'prior');assert.match(app.message,/Backup added/);
  // A file omitted from the archive may reuse a committed original on this
  // device, and actual generated preloads do not require user-IDB payloads.
  const omitted=restore([],'merge',{nl:[{id:'omitted',files:[{id:oldId}]}],imports:[{id:'verbo-actual-preload-v1',imgs:['release-image']}]});
  await omitted.promise;assert.equal(app._bkIn,null);assert.ok(state.nl.some(n=>n.id==='omitted'));assert.match(app.message,/Backup added/);
  // Backup collection uses real committed dependencies, including trash;
  // recoverable indexes are optional, and builtin metadata is retained.
  const savedState=app.st;
  const backupState={nl:[{id:'active',files:[{id:oldId}]}],trash:[{id:'trash-note',kind:'note',note:{id:'deleted',files:[{id:'one'}]}}],imports:[{id:'two',imgs:['f-prior']},{id:'verbo-actual-preload-v1',imgs:['release-image']}],myBibles:[],bkBooks:true,bkFiles:true};
  app.bkKeys=()=>['nl','trash'];app.st=()=>backupState;app.b64=async b=>Buffer.from(await b.arrayBuffer()).toString('base64');
  const collected=await app.bkCollect();assert.equal(collected.files.map(x=>x.id).sort().join(','),'f-prior,one,two');assert.equal(collected.data.imports.length,2);
  backupState.trash[0].note.files=[{id:'volatile-only'}];
  await assert.rejects(app.bkCollect(),/missing backup file/);
  backupState.bkFiles=false;backupState.bkBooks=false;
  const metadataOnly=await app.bkCollect();assert.equal(metadataOnly.files.length,0);assert.equal(metadataOnly.data.trash.length,1);
  backupState.trash[0].note.files=[{id:'one'}];
  const syncArchive=await app.bkCollect(true);assert.equal(syncArchive.files.map(f=>f.id).sort().join(','),'f-prior,one');
  app.st=savedState;app.bkKeys=()=>['nl','imports'];
  // A text-only legacy backup remains compatible without opening a file DB.
  app.fdb=async()=>{throw Error('no database')};
  const textOnly=restore(undefined);await textOnly.promise;assert.equal(app._bkIn,null);assert.match(app.message,/Backup added/);
  console.log((min?'bundle':'source')+': manual backup validates files, atomic add abort, missing dependency checks, collection of committed trash files, retry, identical reuse and concurrent local note retention passed');
}

async function backupFolderGuard(s,min){
  const methods=between(s,'async syFolderRead(quiet) {',min?'bkDirty(){':'bkDirty() {')+
    between(s,'async bkFolderWrite(loud) {',min?'b64(a){':'b64(blob) {');
  const A=vm.runInNewContext('new (class { '+methods+' })()',{Blob,TextEncoder,crypto:require('node:crypto').webcrypto,window:{localStorage:{setItem(){}}}});
  const valid=JSON.stringify({app:'Verbo',kind:'backup-enc',ct:'old encrypted bytes'}), replacement={app:'Verbo',kind:'backup-enc',ct:'new encrypted bytes'};
  const key={},data={nl:[]},ls=new Map();let body=valid,modified=100,exists=true,permission=true,deny=false,wrong=false,failedApply=false,changeDuringCollect=false,changeDuringOpen=false,failAfterClose=false,writes=0,aborts=0,saves=0;
  const f=()=>({lastModified:modified,size:Buffer.byteLength(body),text:async()=>body});
  const fh={getFile:async()=>f(),createWritable:async()=>{
    let candidate;
    if(changeDuringOpen){body='changed by another writer';modified++;}
    return {write:async b=>{candidate=await b.text();},close:async()=>{writes++;body=failAfterClose?'changed after close':candidate;modified++;},abort:async()=>{aborts++;}};
  }};
  const h={name:'Disposable mock folder',queryPermission:async()=>permission?'granted':'denied',getFileHandle:async(name,opts)=>{
    if(deny)throw Object.assign(Error('denied'),{name:'NotAllowedError'});
    if(!exists){if(opts?.create){exists=true;body='';modified++;}else throw Object.assign(Error('missing'),{name:'NotFoundError'});}
    return fh;
  }};
  Object.assign(A,{_bkDir:h,bkKey:()=>key,syName:()=>'backup.verbo',syLS:(k,v)=>v===undefined?ls.get(k):ls.set(k,v),syOpenKey:async()=>wrong?null:{data},syApply:async()=>failedApply?null:{added:0,changed:0,removed:0,ahead:false},bkDirty(){},say(m){this.message=m},setState(){},bkCollect:async()=>{if(changeDuringCollect){body='changed during collection';modified++;}return{data}},bkSealFile:async()=>replacement,sySaved:()=>{saves++;return true}});
  const blocked=async()=>{const previous=body,before=writes,prior=saves;await A.bkFolderWrite(true);assert.equal(writes,before);assert.equal(saves,prior);assert.equal(body,previous);assert.match(A.message,/not overwritten/);};
  wrong=true;await blocked();wrong=false;
  body='not a backup';await blocked();body=valid;
  deny=true;await blocked();deny=false;
  failedApply=true;await blocked();failedApply=false;
  permission=false;await A.bkFolderWrite(true);assert.equal(writes,0);permission=true;
  changeDuringCollect=true;await A.bkFolderWrite(true);assert.equal(writes,0);assert.equal(body,'changed during collection');assert.match(A.message,/not overwritten/);changeDuringCollect=false;body=valid;modified++;
  changeDuringOpen=true;await A.bkFolderWrite(true);assert.equal(writes,0);assert.equal(aborts,1);assert.equal(body,'changed by another writer');changeDuringOpen=false;body=valid;modified++;
  await A.bkFolderWrite(true);assert.equal(writes,1);assert.equal(saves,1);assert.deepEqual(JSON.parse(body),replacement);
  exists=false;await A.bkFolderWrite(true);assert.equal(writes,2);assert.equal(saves,2);assert.deepEqual(JSON.parse(body),replacement);
  failAfterClose=true;await A.bkFolderWrite(true);assert.equal(writes,3);assert.equal(saves,2);assert.match(A.message,/Couldn’t confirm/);
  // Guard against replacing the only archived original when folder sync
  // omits books, local translations, or removed note payloads.
  const original={id:'original',type:'application/pdf',data:'YWJj'},remoteBook={id:'book',kind:'pdf'},remoteBib={id:'local:fixture',abbr:'LOCAL'};
  const proof={missing:false,obj:{data:{imports:[remoteBook],myBibles:[remoteBib],shelf:['prior']},files:[original]}};
  assert.equal(A.bkFolderRetains(proof,{data:{},files:[original]}),false);
  assert.equal(A.bkFolderRetains(proof,{data:{imports:[remoteBook],myBibles:[remoteBib]},files:[]}),false);
  assert.equal(A.bkFolderRetains(proof,{data:{imports:[remoteBook],myBibles:[remoteBib]},files:[{...original,data:'ZGVm'}]}),false);
  const retained={data:{imports:[remoteBook],myBibles:[remoteBib],shelf:['current']},files:[original]};
  assert.equal(A.bkFolderRetains(proof,retained),true);assert.equal(retained.data.shelf[0],'prior');
  console.log((min?'bundle':'source')+': folder unreadable/wrong-key/failed-apply guard, changed while preparing/writer-open, explicit absence and committed-byte confirmation passed');
}

async function syncGuard(s,min){
  const methods=between(s,min?'syName(){':'syName() {',min?'async syOpenKey(a){':'async syOpenKey(f)')+
    between(s,'async backupConfirmMetadata(keys)',min?'syGet(){':'syGet() {')+
    between(s,'backupFileId(id) {','async backupApply(mode)')+
    between(s,'marksSnapshot(n, imports','lsPut(k,js)');
  const values=new Map(), files=new Map(),state={nl:[{id:'local',updated:1}],bm:{kept:true},plans:[{id:'local-plan'}]};
  const key={dk:'old-key'},nextKey={dk:'new-key'};
  let failFiles=false,failLS=false,failIDB=false,failPen=false,waitFile=null,idb=null;
  const localStorage={
    getItem:k=>values.get(k)??null,
    setItem(k,v){if((failLS&&k==='verbo2.marks.v1')||(failPen&&k==='verbo.pen.v1'))throw Error('quota');values.set(k,String(v));},
    removeItem:k=>values.delete(k)
  };
  const A=vm.runInNewContext('new (class { '+methods+' })()',{window:{localStorage},Blob,atob});
  const markKeys=['nl','bm'];
  Object.assign(A,{_bkKey:key,bkKey:()=>A._bkKey,st:()=>state,bkKeys:()=>['nl','bm','plans'],say(m){A.message=m},
    setState(p){Object.assign(state,p);if(markKeys.some(k=>k in p))A.marksSave(A.marksSnapshot(state));if('plans' in p)try{localStorage.setItem('verbo.pen.v1',JSON.stringify({plans:state.plans}))}catch(e){}},
    keepData(){},saveWarn(){},dGet:async()=>idb,dPut:async(k,v)=>{if(failIDB)throw Error('aborted');idb=v;return true;},
    fdb:async()=>({transaction(store){let staged=new Map(),queued=false,aborted=false;const tx={abort(){aborted=true;queueMicrotask(()=>tx.onabort?.());},objectStore(){return {
      get(id){const req={};queueMicrotask(()=>{req.result=files.get(id);req.onsuccess();});return req;},
      add(blob,id){staged.set(id,blob);if(!queued){queued=true;queueMicrotask(async()=>{if(waitFile)await waitFile;if(aborted)return;if(failFiles||[...staged.keys()].some(k=>files.has(k))){tx.onabort();return;}for(const [k,v] of staged)files.set(k,v);tx.oncomplete();});}}
    };}};return tx;}})
  });
  const input=(id,text)=>({id,type:'text/plain',data:Buffer.from(text).toString('base64')});
  const remote={data:{nl:[{id:'remote',updated:2,files:[{id:'attachment'}]}]},files:[input('attachment','fixture')]};
  await A.marksSave(A.marksSnapshot(state));
  const priorBase=A.syBaseOf({nl:state.nl,bm:state.bm,plans:state.plans});assert.ok(A.syBaseSet(priorBase));
  A.syMarker('verbo2.sylast',10);A.syMarker('verbo2.sydirty',11);
  const markers=()=>[values.get('verbo2.sybase.v1'),values.get('verbo2.sylast'),values.get('verbo2.sydirty'),values.get('verbo2.bkkey.v1')];
  const before=markers(),old=JSON.stringify(state);
  assert.equal(await A.syApply({...remote,files:[]},false,()=>true,nextKey),null);
  assert.equal(JSON.stringify(state),old);assert.deepEqual(markers(),before);assert.equal(A._bkKey,key);
  failFiles=true;
  assert.equal(await A.syApply(remote,false,()=>true,nextKey),null);
  assert.equal(JSON.stringify(state),old);assert.deepEqual(markers(),before);assert.equal(A._bkKey,key);assert.equal(files.size,0);
  failFiles=false;
  // Wait for file stage, then add a new local note. The post-stage merge must
  // keep it and leave the local-only bookmark/plan (omitted remote fields).
  let resume;waitFile=new Promise(r=>resume=r);
  const syncing=A.syApply(remote,false,()=>true,nextKey);
  await new Promise(r=>setImmediate(r));
  assert.equal(await A.syApply(remote),null,'overlapping read must be refused');
  state.nl.push({id:'concurrent',updated:3});failLS=failIDB=true;resume();await syncing;
  waitFile=null;
  assert.equal(A._bkKey,key);assert.deepEqual(markers(),before);assert.equal(await files.get('attachment').text(),'fixture');
  assert.ok(A._syUnconfirmedKeys.has('nl'));assert.match(A.message,/Could not confirm sync/);
  assert.equal(state.nl.map(x=>x.id).sort().join(','),'concurrent,local,remote');
  // Retry with the IDB copy as the only durable marks store; re-save fields
  // even if the failed attempt left matching data visible in memory.
  failIDB=false;
  const success=await A.syApply(remote,false,()=>true,nextKey);
  assert.ok(success&&success.ahead);assert.equal(A._bkKey,nextKey);assert.equal(JSON.parse(idb.js).nl.map(n=>n.id).sort().join(','),'concurrent,local,remote');
  assert.ok(state.bm.kept);assert.equal(state.plans[0].id,'local-plan');assert.ok(A._syUnconfirmedKeys===null);
  failLS=false;
  // Non-IDB metadata store failure must not be mistaken for an all-store
  // success; keep the previous baseline and retry the exact merged state.
  const saved=markers();failPen=true;
  const plans={data:{plans:[{id:'remote-plan'}]},files:[]};
  assert.equal(await A.syApply(plans),null);assert.deepEqual(markers(),saved);
  failPen=false;assert.ok(await A.syApply(plans));assert.ok(JSON.parse(values.get('verbo.pen.v1')).plans.some(p=>p.id==='remote-plan'));
  // A cancelled selection after hydration may not stage or replace anything.
  const preCancel=markers(),snapshot=JSON.stringify(state);let release;A._bibReady=new Promise(r=>release=r);
  let active=true;const cancelled=A.syApply({data:{nl:[{id:'cancel',files:[{id:'cancelled-file'}]}]},files:[input('cancelled-file','cancel')]},true,()=>active);
  active=false;release();assert.equal(await cancelled,null);assert.equal(JSON.stringify(state),snapshot);assert.deepEqual(markers(),preCancel);assert.ok(!files.has('cancelled-file'));
  console.log((min?'bundle':'source')+': sync missing/aborted files, overlapping selection, concurrent local edit, dual-store failure, IDB-only retry, pen-store failure, unchanged baseline/key and cancellation passed');
}

async function outgoingSyncGuard(s,min){
  const methods=between(s,'bkSnapshot() {',min?'syName(){':'syName() {')+
    between(s,min?'syName(){':'syName() {',min?'async syOpenKey(a){':'async syOpenKey(f)')+
    between(s,'syReadyValid(R) {','async syFolderRead(quiet) {')+
    between(s,'syMarker(k,v) {','// Bring in another');
  const stored=new Map(),state={nl:[{id:'first',updated:1}],bkBooks:false},key={dk:'one'};
  const window={localStorage:{getItem:k=>stored.get(k)??null,setItem:(k,v)=>stored.set(k,String(v)),removeItem:k=>stored.delete(k)}};
  let shared=0,downloads=0,hold=null,collectFlag=null;
  const navigator={canShare:()=>true,share:async()=>{shared++;}};
  const A=vm.runInNewContext('new (class { '+methods+' })()',{window,navigator,File});
  Object.assign(A,{_bkKey:key,bkKey:()=>A._bkKey,st:()=>state,bkKeys:()=>['nl'],setState:p=>Object.assign(state,p),say(m){A.message=m;},
    bkCollect:async flag=>{collectFlag=flag;return {data:A.bkSnapshot(),files:[]};},
    bkSealFile:async obj=>{if(hold)await hold;return {data:obj.data};},fileOut(){downloads++;},bkDirty(){A.dirtyScheduled=true;}});
  let release;hold=new Promise(r=>release=r);const pending=A.syPrepare();await new Promise(r=>setImmediate(r));
  state.nl.push({id:'new-while-preparing'});release();await pending;hold=null;
  assert.equal(A._syReady,null);assert.equal(collectFlag,true);
  await A.syPrepare();assert.ok(A.syReadyValid(A._syReady));
  const original=A._syReady.data;A.syMarker('verbo2.sydirty',17);
  state.nl.push({id:'latest'});
  assert.equal(A.syReadyValid(A._syReady),false);
  A.sySave();assert.equal(shared,0);assert.equal(downloads,0);assert.equal(stored.get('verbo2.sydirty'),'17');
  await new Promise(r=>setImmediate(r));assert.ok(A.syReadyValid(A._syReady));
  A.sySave();await new Promise(r=>setImmediate(r));assert.equal(shared,1);assert.equal(stored.get('verbo2.sydirty'),'17');assert.equal(stored.has('verbo2.sybase.v1'),false);
  A._syReady.share=false;A.sySave();assert.equal(downloads,1);assert.equal(stored.get('verbo2.sydirty'),'17');
  assert.ok(A.sySaved(original));assert.ok(Number(stored.get('verbo2.sydirty'))>Number(stored.get('verbo2.sylast')));assert.ok(A.dirtyScheduled);
  const newest=A.bkSnapshot();assert.ok(A.sySaved(newest));assert.equal(stored.has('verbo2.sydirty'),false);
  await A.syPrepare();assert.ok(A.syReadyValid(A._syReady));A._bkKey={dk:'different'};assert.equal(A.syReadyValid(A._syReady),false);
  console.log((min?'bundle':'source')+': outbound stale preparation/key, no unconfirmed share/download acknowledgement, and newer edits remain dirty after confirmed older snapshot passed');
}

(async()=>{await exercise(fs.readFileSync(path.join(root,'src/Verbo.dc.html'),'utf8'),false);await exercise(fs.readFileSync(path.join(root,'app.js'),'utf8'),true);await metadata(fs.readFileSync(path.join(root,'src/Verbo.dc.html'),'utf8'),false);await metadata(fs.readFileSync(path.join(root,'app.js'),'utf8'),true);await generated();await preloaded();await backupRestore(fs.readFileSync(path.join(root,'src/Verbo.dc.html'),'utf8'),false);await backupRestore(fs.readFileSync(path.join(root,'app.js'),'utf8'),true);await backupFolderGuard(fs.readFileSync(path.join(root,'src/Verbo.dc.html'),'utf8'),false);await backupFolderGuard(fs.readFileSync(path.join(root,'app.js'),'utf8'),true);await syncGuard(fs.readFileSync(path.join(root,'src/Verbo.dc.html'),'utf8'),false);await syncGuard(fs.readFileSync(path.join(root,'app.js'),'utf8'),true);await outgoingSyncGuard(fs.readFileSync(path.join(root,'src/Verbo.dc.html'),'utf8'),false);await outgoingSyncGuard(fs.readFileSync(path.join(root,'app.js'),'utf8'),true)})().catch(e=>{console.error(e);process.exitCode=1});
