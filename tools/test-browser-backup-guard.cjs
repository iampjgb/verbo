'use strict';
// #61: run the exact restore/file-stage methods from the checked-out app
// against Chromium's real IndexedDB, using a disposable origin and profile.
// No production data, no storage reset, no user file or account.
const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),assert=require('node:assert/strict');
const {chromium}=require('playwright');
const app=fs.readFileSync(path.join(__dirname,'..','app.js'),'utf8');
const start=app.indexOf('backupFileId(id) {'),end=app.indexOf('inkPng(a){',start);
assert.ok(start>=0&&end>start);
function extract(a,b){const i=app.indexOf(a),j=app.indexOf(b,i+a.length);assert.ok(i>=0&&j>i,a);return app.slice(i,j);}
const methods=app.slice(start,end)+'\n'+extract('syName(){','async syOpenKey(a){')+'\n'+extract('async backupConfirmMetadata(keys)','syGet(){')+'\n'+extract('ddb(){','mkCounts(')+'\n'+extract('marksSnapshot(n, imports','lsPut(k,js)');
const root=path.resolve(__dirname,'..');
const mime={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.woff2':'font/woff2','.png':'image/png','.webmanifest':'application/manifest+json'};
const server=http.createServer((req,res)=>{
  const u=new URL(req.url,'http://localhost');
  if(u.pathname==='/seam')return res.writeHead(200,{'Content-Type':'text/html'}).end('<!doctype html><title>Disposable backup guard</title>');
  const file=path.resolve(root,u.pathname==='/'?'index.html':decodeURIComponent(u.pathname.slice(1)));
  if(!file.startsWith(root+path.sep))return res.writeHead(404).end();
  fs.stat(file,(err,stat)=>{if(err||!stat.isFile())return res.writeHead(404).end();res.setHeader('Cache-Control','no-store');res.setHeader('Content-Type',mime[path.extname(file)]||'application/octet-stream');fs.createReadStream(file).pipe(res);});
});


async function restoreUI(browser,base,width,height){
  const context=await browser.newContext({viewport:{width,height},isMobile:width<600,hasTouch:width<600,serviceWorkers:'block'});
  const page=await context.newPage(),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.addInitScript(()=>{
    const add=IDBObjectStore.prototype.add;
    IDBObjectStore.prototype.add=function(value,key){
      const req=add.apply(this,arguments);
      if(this.transaction.db.name==='verbo2-files'&&key==='abort-restore-file'&&window.__abortRestore){
        window.__restoreAborted=true;this.transaction.abort();
      }
      return req;
    };
  });
  const {pdf}=require('./test-browser-import.cjs'),bytes=Buffer.from(pdf());
  const title='Disposable pre-restore note',incomingTitle='Disposable restored note';
  const nav=name=>page.getByRole('navigation',{name:'Main'}).getByRole('button',{name,exact:true});
  const editor=page.getByRole('textbox',{name:'Note',exact:true});
  const dialog=page.getByRole('dialog',{name:'Backup and export'});
  const preview=dialog.getByText('Restore this backup?',{exact:true});
  const noteRows=()=>page.evaluate(()=>(JSON.parse(localStorage.getItem('verbo2.marks.v1')||'{}').nl||[]));
  const readFile=async id=>page.evaluate(async id=>{
    const db=await new Promise((resolve,reject)=>{const r=indexedDB.open('verbo2-files',1);r.onupgradeneeded=()=>{r.transaction.abort();reject(Error('Expected committed attachment DB'));};r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);});
    try{const value=await new Promise((resolve,reject)=>{const r=db.transaction('f').objectStore('f').get(id);r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);});return value?Array.from(new Uint8Array(await value.arrayBuffer())):null;}finally{db.close();}
  },id);
  const choose=async backup=>{
    const chooser=page.waitForEvent('filechooser');
    await dialog.getByRole('button',{name:'Restore…',exact:true}).click();
    await (await chooser).setFiles({name:'disposable.verbo',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(backup))});
    await preview.waitFor();
  };
  const merge=()=>dialog.getByRole('button',{name:"Add to what's here",exact:true}).click();
  const fail=page.getByText(/Backup not applied\. A file is unreadable/);
  const file=(id,buffer)=>({id,type:'application/pdf',data:buffer.toString('base64')});
  try{
    await page.goto(base+'/');await nav('Notes').click({timeout:30000});
    await page.getByRole('button',{name:'New study',exact:true}).click();
    await page.getByRole('button',{name:/Use a study method like SOAP/}).click();
    await page.getByRole('button',{name:/^SOAP/}).click();
    await page.locator('#edtitle').fill(title);
    await editor.click();await editor.press('Control+End');await editor.press('Enter');await page.keyboard.insertText('Keep this prior study and original file.');
    await page.getByRole('button',{name:'Add a photo, video, voice note, file or drawing',exact:true}).click();
    const chooser=page.waitForEvent('filechooser');
    await page.getByRole('button',{name:'Attach a file',exact:true}).click();
    await (await chooser).setFiles({name:'prior.pdf',mimeType:'application/pdf',buffer:bytes});
    const figure=editor.locator('figure[data-name="prior.pdf"]');await figure.waitFor();
    const oldId=await figure.getAttribute('data-file');assert.ok(oldId);
    await page.getByRole('button',{name:'Done',exact:true}).click();await editor.waitFor({state:'hidden'});
    const prior=(await noteRows()).find(n=>n.title===title);assert.ok(prior?.html.includes(oldId));
    assert.deepEqual(Buffer.from(await readFile(oldId)),bytes);
    const incoming=Object.assign({},prior,{id:'disposable-restored-note',title:incomingTitle,html:prior.html.replaceAll(oldId,'restore-file').replaceAll('prior.pdf','incoming.pdf'),updated:Date.now()+1000});
    const backup=files=>({app:'Verbo',kind:'backup',v:1,at:new Date().toISOString(),data:{nl:[incoming]},files});
    const checkOld=async()=>{
      const all=await noteRows();
      assert.deepEqual(all.find(n=>n.id===prior.id),prior,'prior note unchanged');
      assert.ok(!all.some(n=>n.id===incoming.id),'incoming note not yet applied');
      assert.deepEqual(Buffer.from(await readFile(oldId)),bytes,'previous file unchanged');
      assert.equal(await readFile('restore-file'),null,'no partial staged file');
      assert.equal(await readFile('abort-restore-file'),null,'no partial aborted file');
      assert.ok(await preview.isVisible(),'restore remains selected for retry or cancel');
    };
    await nav('Home').click();
    await page.getByRole('button',{name:'Menu',exact:true}).click();
    await page.getByRole('navigation',{name:'More'}).getByRole('button',{name:/^Settings/}).click();
    await page.getByRole('button',{name:/^Backup & sync/}).click();await dialog.waitFor();
    await choose(backup([file('restore-file',bytes),file(oldId,Buffer.from('conflicting synthetic bytes'))]));
    await merge();await fail.waitFor();await checkOld();
    await dialog.getByRole('button',{name:'Cancel',exact:true}).click();await preview.waitFor({state:'hidden'});
    await fail.waitFor({state:'hidden',timeout:15000});
    await choose(backup([file('abort-restore-file',bytes)])); // referenced restore-file is omitted
    await merge();const missing=page.getByText(/Backup not applied\. Referenced files are missing/);
    await missing.waitFor();await checkOld();
    await dialog.getByRole('button',{name:'Cancel',exact:true}).click();await preview.waitFor({state:'hidden'});
    await missing.waitFor({state:'hidden',timeout:15000});
    const valid=backup([file(oldId,bytes),file('restore-file',bytes),file('abort-restore-file',bytes)]);
    await choose(valid);await page.evaluate(()=>{window.__abortRestore=true;});
    await merge();await fail.waitFor();assert.equal(await page.evaluate(()=>window.__restoreAborted),true);
    await checkOld();await fail.waitFor({state:'hidden',timeout:15000});
    await page.evaluate(()=>{window.__abortRestore=false;});
    await merge();await preview.waitFor({state:'hidden'});await page.getByText('Backup added to what was here',{exact:true}).waitFor();
    const restored=await noteRows();assert.deepEqual(restored.find(n=>n.id===prior.id),prior);
    assert.ok(restored.some(n=>n.id===incoming.id&&n.html.includes('restore-file')));
    assert.deepEqual(Buffer.from(await readFile(oldId)),bytes);assert.deepEqual(Buffer.from(await readFile('restore-file')),bytes);assert.deepEqual(Buffer.from(await readFile('abort-restore-file')),bytes);
    await page.reload();await nav('Notes').click({timeout:30000});
    await page.getByText(incomingTitle,{exact:true}).click();await editor.waitFor();
    await editor.locator('figure[data-name="incoming.pdf"][data-file="restore-file"]').waitFor();
    assert.deepEqual(Buffer.from(await readFile('restore-file')),bytes);
    assert.deepEqual(errors,[]);
    console.log(width+'x'+height+': actual manual restore picker, missing reference and conflicting ID rejected, atomic write abort preserved prior note and bytes, real retry, incoming note/attachment reopened after reload');
  }finally{await context.close();}
}

(async()=>{
  await new Promise(r=>server.listen(0,'127.0.0.1',r));
  let browser;
  try{
    browser=await chromium.launch({headless:true});
    const context=await browser.newContext(),page=await context.newPage();
    await page.goto('http://127.0.0.1:'+server.address().port+'/seam');
    const result=await page.evaluate(async methods=>{
      const A=new Function('return new (class { '+methods+' })()')();
      const check=(ok,why)=>{if(!ok)throw Error(why)};
      const db=await new Promise((resolve,reject)=>{
        const r=indexedDB.open('disposable-verbo-backup-guard',1);
        r.onupgradeneeded=()=>r.result.createObjectStore('f');
        r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);
      });
      const read=async id=>{
        const b=await new Promise((resolve,reject)=>{
          const req=db.transaction('f').objectStore('f').get(id);
          req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);
        });
        return b?await b.text():null;
      };
      const put=(id,b)=>new Promise((resolve,reject)=>{
        const tx=db.transaction('f','readwrite');tx.objectStore('f').add(b,id);
        tx.oncomplete=resolve;tx.onabort=tx.onerror=()=>reject(tx.error);
      });
      const file=(id,text)=>({id,type:'text/plain',data:btoa(text)});
      const prior=new Blob(['prior bytes'],{type:'text/plain'});
      await put('old',prior);
      const state={nl:[{id:'prior',updated:1}],imports:[{id:'prior-library'}],bkRestore:{notes:1}};
      A._bibReady=Promise.resolve();A._fmem={old:prior};A.st=()=>state;A.setState=p=>Object.assign(state,p);A.say=m=>A.message=m;A.bkKeys=()=>['nl','imports'];A.fdb=async()=>db;
      const select=files=>A._bkIn={data:{nl:[{id:'incoming',updated:2}]},files};
      const reject=async files=>{
        const before=JSON.stringify(state),backup=select(files);
        await A.backupApply('merge');
        check(A._bkIn===backup&&JSON.stringify(state)===before&&A.message.includes('Backup not applied'),'failed restore changed records or showed success');
        check(await read('old')==='prior bytes','existing bytes changed');
      };
      await reject([file('old','wrong'),file('new','new')]);
      await reject([file('first','first'),{id:'bad',type:'text/plain',data:'*'}]);
      check(await read('first')===null&&await read('new')===null,'file staged on invalid/conflict');
      // Force a real transaction abort after one queued addition; browser must
      // roll back the preceding add. Restore the method immediately afterwards.
      const orig=IDBObjectStore.prototype.add;
      IDBObjectStore.prototype.add=function(value,key){const req=orig.call(this,value,key);if(key==='abort')this.transaction.abort();return req};
      try{await reject([file('one','one'),file('abort','abort')]);}finally{IDBObjectStore.prototype.add=orig;}
      check(await read('one')===null&&await read('abort')===null,'atomic rollback failed');
      check(!A._fmem.one&&!A._fmem.abort,'failed payload visible in memory');
      // Omitted reference is not satisfied by a volatile cache. A second
      // unrelated attachment must not commit before this check.
      A._fmem['not-durable']=new Blob(['session']);
      const bad=A._bkIn={data:{nl:[{id:'incoming',files:[{id:'not-durable'}]}]},files:[file('unrelated','not staged')]};
      await A.backupApply('merge');
      check(A._bkIn===bad&&A.message.includes('Referenced files are missing')&&state.nl.length===1,'missing reference accepted');
      check(await read('unrelated')===null,'unrelated payload staged before reference check');
      // A stale apply click must not apply another selected backup after hydration.
      let resume;A._bibReady=new Promise(r=>{resume=r});
      select([file('not-started','cancelled')]);const stale=A.backupApply('replace');
      const next=select([file('next','newly selected')]);resume();await stale;
      check(await read('not-started')===null&&await read('next')===null&&state.nl.length===1,'selected backup changed during hydration');
      // Simulate Close/Cancel after staging began but before metadata replacement.
      const stage=A.backupStageFiles.bind(A);let continueStage,entered;
      const started=new Promise(r=>{entered=r});A.backupStageFiles=async()=>{entered();await new Promise(r=>{continueStage=r})};
      select([file('cancelled','ignored')]);const cancelled=A.backupApply('replace');await started;
      A._bkIn=null;continueStage();await cancelled;A.backupStageFiles=stage;
      check(state.nl.length===1&&state.nl[0].id==='prior','cancelled restore replaced prior records');
      select([file('old','prior bytes'),file('one','one'),file('one','one'),file('two','two')]);
      await A.backupApply('merge');
      check(A._bkIn===null&&state.bkRestore===null&&A.message.includes('Backup added'),'valid retry did not apply');
      check(state.nl.map(n=>n.id).sort().join(',')==='incoming,prior','retained prior note');
      check(await read('one')==='one'&&await read('two')==='two'&&await read('old')==='prior bytes','committed bytes mismatch');
      // Exercise the real sync method and marks IDB transactions on this
      // disposable origin, including a failed dual-store metadata write.
      A._mkIdb=true;A.keepData=()=>{};A.saveWarn=()=>{};A._bkKey={dk:'disposable-old'};
      A.bkKey=()=>A._bkKey;A.bkKeys=()=>['nl','bm'];state.bm={prior:true};
      A.setState=p=>{Object.assign(state,p);if('nl'in p||'bm'in p)A.marksSave(A.marksSnapshot(state));};
      await A.marksSave(A.marksSnapshot(state));await A.dGet('marks');
      A.syBaseSet(A.syBaseOf(A.syLocal()));A.syMarker('verbo2.sylast',100);A.syMarker('verbo2.sydirty',101);
      const markers=()=>['verbo2.sybase.v1','verbo2.sylast','verbo2.sydirty','verbo2.bkkey.v1'].map(k=>localStorage.getItem(k)).join('|');
      const saved=markers(), priorKey=A.bkKey(), nextKey={dk:'disposable-new'};
      const incoming={data:{nl:[{id:'sync-incoming',updated:3,files:[{id:'sync-file'}]}]},files:[file('sync-file','sync attachment')]};
      const before=JSON.stringify(state);
      check(await A.syApply({...incoming,files:[]},true,()=>true,nextKey)===null,'missing sync dependency accepted');
      check(JSON.stringify(state)===before&&markers()===saved&&A.bkKey()===priorKey,'missing sync dependency changed state/base/key');
      IDBObjectStore.prototype.add=function(value,key){const req=orig.call(this,value,key);if(key==='sync-file')this.transaction.abort();return req;};
      try{check(await A.syApply(incoming,true,()=>true,nextKey)===null,'aborted sync file accepted');}finally{IDBObjectStore.prototype.add=orig;}
      check(JSON.stringify(state)===before&&markers()===saved&&await read('sync-file')===null,'aborted sync changed state/base');
      const oldSet=Storage.prototype.setItem,oldPut=IDBObjectStore.prototype.put;
      Storage.prototype.setItem=function(k,v){if(k==='verbo2.marks.v1')throw new DOMException('Disposable quota','QuotaExceededError');return oldSet.call(this,k,v);};
      IDBObjectStore.prototype.put=function(value,key){const req=oldPut.call(this,value,key);if(this.name==='kv'&&key==='marks')this.transaction.abort();return req;};
      try{
        check(await A.syApply(incoming,false,()=>true,nextKey)===null,'dual-store metadata abort marked synced');
        check(markers()===saved&&A.bkKey()===priorKey&&await read('sync-file')==='sync attachment','metadata abort advanced sync markers/key or lost committed bytes');
        check(!JSON.parse((await A.dGet('marks')).js).nl.some(n=>n.id==='sync-incoming'),'metadata unexpectedly committed');
        IDBObjectStore.prototype.put=oldPut;
        const retried=await A.syApply(incoming,false,()=>true,nextKey);
        check(!!retried&&A.bkKey()===nextKey,'IDB-only retry failed');
        const stored=JSON.parse((await A.dGet('marks')).js);
        check(stored.nl.some(n=>n.id==='sync-incoming')&&stored.nl.some(n=>n.id==='prior')&&stored.bm.prior,'retry lost existing note/bookmark');
        check(await read('sync-file')==='sync attachment','retry changed bytes');
      }finally{Storage.prototype.setItem=oldSet;IDBObjectStore.prototype.put=oldPut;}
      db.close();
      return {abortRolledBack:true,conflictPreserved:true,validRetryCommitted:true,syncConfirmed:true};
    },methods);
    assert.deepEqual(result,{abortRolledBack:true,conflictPreserved:true,validRetryCommitted:true,syncConfirmed:true});
    console.log('Real Chromium IndexedDB: manual backup and sync missing/conflicting file rejection, transaction abort rollback, dual-store sync metadata failure, unchanged base/key, IDB-only retry and committed bytes passed');
    await context.close();
    const base='http://127.0.0.1:'+server.address().port;
    await restoreUI(browser,base,1363,936);await restoreUI(browser,base,390,844);
  }finally{if(browser)await browser.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
