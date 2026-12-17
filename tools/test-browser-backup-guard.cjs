'use strict';
// #61: run the exact restore/file-stage methods from the checked-out app
// against Chromium's real IndexedDB, using a disposable origin and profile.
// No production data, no storage reset, no user file or account.
const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),assert=require('node:assert/strict');
const {chromium}=require('playwright');
const app=fs.readFileSync(path.join(__dirname,'..','app.js'),'utf8');
const start=app.indexOf('async backupStageFiles(files) {'),end=app.indexOf('inkPng(a){',start);
assert.ok(start>=0&&end>start);
const methods=app.slice(start,end);
const server=http.createServer((req,res)=>res.writeHead(200,{'Content-Type':'text/html'}).end('<!doctype html><title>Disposable backup guard</title>'));
(async()=>{
  await new Promise(r=>server.listen(0,'127.0.0.1',r));
  let browser;
  try{
    browser=await chromium.launch({headless:true});
    const context=await browser.newContext(),page=await context.newPage();
    await page.goto('http://127.0.0.1:'+server.address().port+'/');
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
      const select=files=>A._bkIn={data:{nl:[{id:'incoming',updated:2}],imports:[{id:'new-library'}]},files};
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
      select([file('old','prior bytes'),file('one','one'),file('one','one'),file('two','two')]);
      await A.backupApply('merge');
      check(A._bkIn===null&&state.bkRestore===null&&A.message.includes('Backup added'),'valid retry did not apply');
      check(state.nl.map(n=>n.id).sort().join(',')==='incoming,prior','retained prior note');
      check(await read('one')==='one'&&await read('two')==='two'&&await read('old')==='prior bytes','committed bytes mismatch');
      db.close();
      return {abortRolledBack:true,conflictPreserved:true,validRetryCommitted:true};
    },methods);
    assert.deepEqual(result,{abortRolledBack:true,conflictPreserved:true,validRetryCommitted:true});
    console.log('Real Chromium IndexedDB: manual backup conflicting/corrupt file rejection, transaction abort rollback, unchanged prior note/bytes and valid retry passed');
    await context.close();
  }finally{if(browser)await browser.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
