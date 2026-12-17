'use strict';
// P0 #45: real existing-note edits must not claim Saved on total storage failure.
// Everything here belongs to a fresh disposable Chromium context, never a user.
const assert=require('node:assert/strict');
async function noteSmoke(browser,base,width,height){
  const context=await browser.newContext({viewport:{width,height},isMobile:width<600,hasTouch:width<600,serviceWorkers:'block'});
  const page=await context.newPage(),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.addInitScript(()=>{
    const put=IDBObjectStore.prototype.put,write=Storage.prototype.setItem;
    IDBObjectStore.prototype.put=function(value,key){
      if(this.transaction.db.name==='verbo2-data'&&key==='marks'&&(window.__rejectNoteSave===true||window.__rejectNoteSave?.idb))throw new DOMException('synthetic note quota','QuotaExceededError');
      return put.apply(this,arguments);
    };
    Storage.prototype.setItem=function(key,value){
      if(key==='verbo2.marks.v1'&&(window.__rejectNoteSave===true||window.__rejectNoteSave?.ls))throw new DOMException('synthetic note quota','QuotaExceededError');
      return write.apply(this,arguments);
    };
  });
  const title='Disposable note durability',before='Earlier committed note text.',after='New uncommitted note text.';
  const nav=name=>page.getByRole('navigation',{name:'Main'}).getByRole('button',{name,exact:true});
  const editor=()=>page.getByRole('textbox',{name:'Note',exact:true});
  const persisted=()=>page.evaluate(title=>(JSON.parse(localStorage.getItem('verbo2.marks.v1')||'{}').nl||[]).find(n=>n.title===title),title);
  const append=async text=>{await editor().click();await editor().press('Control+End');await editor().press('Enter');await page.keyboard.insertText(text);};
  try{
    await page.goto(base+'/');
    await nav('Notes').click({timeout:30000});
    await page.getByRole('button',{name:'New study',exact:true}).click();
    await page.getByRole('button',{name:/Use a study method like SOAP/}).click();
    await page.getByRole('button',{name:/^SOAP/}).click();
    await page.locator('#edtitle').fill(title);
    await append(before);
    await page.waitForFunction(([title,before])=>(JSON.parse(localStorage.getItem('verbo2.marks.v1')||'{}').nl||[]).some(n=>n.title===title&&n.html.includes(before)),[title,before]);
    await page.getByRole('button',{name:'Done',exact:true}).click();
    await page.getByText(title,{exact:true}).click();
    await page.getByRole('button',{name:'Edit',exact:true}).click();
    await page.evaluate(()=>window.__rejectNoteSave=true);
    await append(after);
    // Actual save attempt should settle and report failure rather than "Saved".
    await page.getByText(/last change couldn.t be saved/i).waitFor({timeout:15000});
    const status=page.getByRole('status').filter({hasText:/^(Saved|Saving…|Not saved.*)$/});
    console.log(width+'x'+height+': note status after dual-store failure: '+await status.first().innerText());
    assert.ok(!(await persisted()).html.includes(after),'prior durable note must remain unchanged when both writes fail');
    await page.getByText(/^Not saved/).waitFor({timeout:5000});
    await page.getByRole('button',{name:'Done',exact:true}).click();
    await page.waitForTimeout(700);
    assert.ok(await editor().isVisible(),'Done must not dismiss an editor with uncommitted changes');
    assert.ok((await editor().textContent()).includes(after),'uncommitted change remains available for retry');
    // Restore disposable test storage capacity and retry without retyping.
    await page.evaluate(()=>window.__rejectNoteSave=false);
    await page.getByRole('button',{name:'Done',exact:true}).click();
    await page.waitForFunction(([title,after])=>(JSON.parse(localStorage.getItem('verbo2.marks.v1')||'{}').nl||[]).some(n=>n.title===title&&n.html.includes(after)),[title,after]);
    await editor().waitFor({state:'hidden'});
    await page.reload();await nav('Notes').click({timeout:30000});
    await page.getByText(title,{exact:true}).click();
    await editor().waitFor();
    assert.ok((await editor().textContent()).includes(before));assert.ok((await editor().textContent()).includes(after));
    // Verify the Saved state is also truthful when just one durable store works.
    const idbOnly='Only IndexedDB accepted this note edit.',lsOnly='Only localStorage accepted this note edit.';
    await page.getByRole('button',{name:'Edit',exact:true}).click();
    await page.evaluate(()=>window.__rejectNoteSave={ls:true,idb:false});
    await append(idbOnly);
    await page.getByText('Saved',{exact:true}).waitFor({timeout:15000});
    await page.getByRole('button',{name:'Done',exact:true}).click();
    await editor().waitFor({state:'hidden',timeout:15000});
    assert.ok(!(await persisted()).html.includes(idbOnly),'local copy was intentionally rejected');
    await page.reload();await nav('Notes').click({timeout:30000});
    await page.getByText(title,{exact:true}).click();await editor().waitFor();
    // marks hydration can complete asynchronously; reopen if the earlier
    // local copy was initially rendered, without creating or altering data.
    if(!(await editor().textContent()).includes(idbOnly)){
      const panel=editor().locator("xpath=ancestor::div[@aria-hidden='false'][1]");
      await panel.getByRole('button',{name:'Back',exact:true}).click();
      await page.getByText(title,{exact:true}).click();await editor().waitFor();
    }
    assert.ok((await editor().textContent()).includes(idbOnly),'IDB-only note survives reload');
    await page.getByRole('button',{name:'Edit',exact:true}).click();
    await page.evaluate(()=>window.__rejectNoteSave={ls:false,idb:true});
    await append(lsOnly);
    await page.waitForFunction(([title,marker])=>(JSON.parse(localStorage.getItem('verbo2.marks.v1')||'{}').nl||[]).some(n=>n.title===title&&n.html.includes(marker)),[title,lsOnly]);
    await page.getByRole('button',{name:'Done',exact:true}).click();
    await editor().waitFor({state:'hidden',timeout:15000});
    await page.reload();await nav('Notes').click({timeout:30000});
    await page.getByText(title,{exact:true}).click();await editor().waitFor();
    assert.ok((await editor().textContent()).includes(idbOnly));
    assert.ok((await editor().textContent()).includes(lsOnly),'localStorage-only edit survives reload');
    // Exercise real editor history after re-opening a saved note.
    await page.getByRole('button',{name:'Edit',exact:true}).click();
    const undoMarker='Undo redo disposable fixture.';
    await append(undoMarker);
    await page.waitForFunction(([title,marker])=>(JSON.parse(localStorage.getItem('verbo2.marks.v1')||'{}').nl||[]).some(n=>n.title===title&&n.html.includes(marker)),[title,undoMarker]);
    const toolbar=page.getByRole('toolbar',{name:'Formatting'});
    await toolbar.getByRole('button',{name:'Undo',exact:true}).click();
    assert.ok(!(await editor().textContent()).includes(undoMarker),'editor Undo removes added text');
    await toolbar.getByRole('button',{name:'Redo',exact:true}).click();
    assert.ok((await editor().textContent()).includes(undoMarker),'editor Redo restores added text');
    await page.getByRole('button',{name:'Done',exact:true}).click();
    await editor().waitFor({state:'hidden'});
    await nav('Search').click({timeout:30000});
    await page.getByRole('searchbox',{name:'Search Verbo'}).fill('Rom 8:28');
    await page.getByRole('button',{name:'Go to Romans 8:28',exact:true}).click({timeout:30000});
    await page.waitForFunction(()=>{const e=document.querySelector('#v28');return e&&e.getBoundingClientRect().top>=0&&e.getBoundingClientRect().top<innerHeight;});
    await page.goBack();await page.getByRole('searchbox',{name:'Search Verbo'}).waitFor();
    assert.equal(await page.getByRole('searchbox',{name:'Search Verbo'}).inputValue(),'Rom 8:28');
    assert.deepEqual(errors,[]);

    console.log(width+'x'+height+': dual-write failure kept earlier durable note and unsaved editor; retry succeeded, both single-store cases survived reload, real undo/redo and independent navigation checked');
  }finally{await context.close();}
  await mediaFailureSmoke(browser,base,width,height);
}

// Real mixed-batch IDB abort; the failed original must remain recoverable,
// never be referenced by durable note metadata or by the in-memory fallback.
async function mediaFailureSmoke(browser,base,width,height){
  const fs=require('node:fs');
  const path=require('node:path'),vm=require('node:vm');
  // Inspect both the readable and shipped methods for the lock boundary,
  // including callbacks captured before the lock was engaged.
  for(const file of ['app.js','src/Verbo.dc.html']){
    const app=fs.readFileSync(path.join(__dirname,'..',file),'utf8');
    const start=app.indexOf('  mediaRecoveryView() {'),end=app.indexOf('  async fStore(files)',start);
    assert.ok(start>=0&&end>start);
    const A=vm.runInNewContext('new (class { '+app.slice(start,end)+' })()',{Date});
    let locked=false,downloads=0;
    A.lkCfg=()=>({on:true});A.st=()=>({locked});
    A._mediaPending=[{file:{name:'private disposable file'},requested:true}];A.fileOut=()=>downloads++;A.setState=()=>{};
    const prior=A.mediaRecoveryView();assert.equal(prior.on,true);
    locked=true;assert.equal(A.mediaRecoveryView().on,false);
    prior.download();prior.confirm();
    assert.equal(downloads,0);assert.equal(A._mediaPending.length,1);
    locked=false;assert.equal(A.mediaRecoveryView().on,true);
  }
  const {pdf}=require('./test-browser-import.cjs');
  const context=await browser.newContext({viewport:{width,height},isMobile:width<600,hasTouch:width<600,serviceWorkers:'block',acceptDownloads:true});
  const page=await context.newPage(),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.addInitScript(()=>{
    const put=IDBObjectStore.prototype.put;
    window.__rejectMedia=true;
    // Deterministic fake recorder: exercise the real UI and app's capture
    // routing/storage, without requiring any microphone or claiming audio playback.
    Object.defineProperty(navigator.mediaDevices,'getUserMedia',{configurable:true,value:async()=>({getTracks:()=>[{stop:()=>{window.__syntheticMicStopped=true;}}]})});
    window.MediaRecorder=class {
      static isTypeSupported(type){return type==='audio/webm';}
      constructor(stream,options){this.mimeType=options?.mimeType||'audio/webm';}
      start(){}
      stop(){this.ondataavailable?.({data:new Blob(['disposable capture fixture'],{type:this.mimeType})});this.onstop?.();}
    };
    IDBObjectStore.prototype.put=function(value,key){
      if(this.transaction.db.name==='verbo2-files'&&value instanceof Blob&&(value.name==='failed-note.pdf'||(typeof value.name==='string'&&value.name.startsWith('Voice note ')))&&window.__rejectMedia){
        window.__mediaAborted=true;
        this.transaction.abort();
        throw new DOMException('synthetic attachment quota','QuotaExceededError');
      }
      return put.apply(this,arguments);
    };
  });
  const title='Disposable attachment failure test',before='Previously saved note survives failed file transaction.';
  const bytes=Buffer.from(pdf());
  const good={name:'keep-note.pdf',mimeType:'application/pdf',buffer:bytes};
  const bad={name:'failed-note.pdf',mimeType:'application/pdf',buffer:bytes};
  const nav=name=>page.getByRole('navigation',{name:'Main'}).getByRole('button',{name,exact:true});
  const editor=page.getByRole('textbox',{name:'Note',exact:true});
  const figure=name=>editor.locator('figure[data-name="'+name+'"]');
  const recovery=page.getByRole('region',{name:'Unsaved attachments'});
  const persisted=()=>page.evaluate(title=>(JSON.parse(localStorage.getItem('verbo2.marks.v1')||'{}').nl||[]).find(n=>n.title===title),title);
  const choose=async files=>{
    await page.getByRole('button',{name:'Add a photo, video, voice note, file or drawing',exact:true}).click();
    const chooser=page.waitForEvent('filechooser');
    await page.getByRole('button',{name:'Attach a file',exact:true}).click();
    await (await chooser).setFiles(files);
  };
  try{
    await page.goto(base+'/');
    await nav('Notes').click({timeout:30000});
    await page.getByRole('button',{name:'New study',exact:true}).click();
    await page.getByRole('button',{name:/Use a study method like SOAP/}).click();
    await page.getByRole('button',{name:/^SOAP/}).click();
    await page.locator('#edtitle').fill(title);
    await editor.click();await editor.press('Control+End');await editor.press('Enter');await page.keyboard.insertText(before);
    await page.waitForFunction(([title,before])=>(JSON.parse(localStorage.getItem('verbo2.marks.v1')||'{}').nl||[]).some(n=>n.title===title&&n.html.includes(before)),[title,before]);
    await choose([good,bad]);
    await recovery.waitFor({timeout:30000});
    assert.equal(await page.evaluate(()=>window.__mediaAborted),true,'actual file IDB transaction aborted');
    await figure(good.name).waitFor({timeout:30000});
    assert.equal(await figure(bad.name).count(),0,'failed attachment is not presented as added');
    assert.match(await recovery.innerText(),/failed-note\.pdf/);
    assert.equal(await recovery.getByRole('button',{name:'I have saved my copy'}).count(),0,'must request download before dismissal');
    await page.waitForFunction(([title,name])=>(JSON.parse(localStorage.getItem('verbo2.marks.v1')||'{}').nl||[]).some(n=>n.title===title&&n.html.includes(name)),[title,good.name]);
    const note=await persisted();assert.ok(note.html.includes(before));assert.ok(!note.html.includes(bad.name),'no ghost attachment metadata');
    await page.waitForTimeout(5000);assert.ok(await recovery.isVisible(),'recovery is not a transient toast');
    const download=page.waitForEvent('download');
    await recovery.getByRole('button',{name:'Download copy',exact:true}).click();
    const saved=await download;assert.equal(saved.suggestedFilename(),bad.name);assert.deepEqual(fs.readFileSync(await saved.path()),bytes,'original bytes recovered');
    assert.ok(await recovery.isVisible(),'download request alone does not discard the original');
    await recovery.getByRole('button',{name:'I have saved my copy',exact:true}).click();
    await recovery.waitFor({state:'hidden'});
    await page.evaluate(()=>window.__rejectMedia=false);
    await choose(bad);await figure(bad.name).waitFor({timeout:30000});
    await page.getByRole('button',{name:'Done',exact:true}).click();
    await editor.waitFor({state:'hidden',timeout:15000});
    await page.reload();await nav('Notes').click({timeout:30000});
    await page.getByText(title,{exact:true}).click();await editor.waitFor();
    for(const file of [good,bad]){
      await figure(file.name).waitFor();
      const id=await figure(file.name).getAttribute('data-file');
      assert.ok(id);
      const actual=await page.evaluate(async id=>{
        const db=await new Promise((resolve,reject)=>{const r=indexedDB.open('verbo2-files',1);r.onupgradeneeded=()=>{r.transaction.abort();reject(Error('File DB missing'));};r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);});
        try{const blob=await new Promise((resolve,reject)=>{const r=db.transaction('f').objectStore('f').get(id);r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);});return blob?Array.from(new Uint8Array(await blob.arrayBuffer())):null;}finally{db.close();}
      },id);
      assert.deepEqual(Buffer.from(actual),bytes,'committed original survives reload');
    }
    console.log(width+'x'+height+': mixed note attachment transaction abort preserved previous note; no ghost attachment; original download byte-identical, explicit confirmation and retry; both committed payloads survive reload');

    const recoverBytes=async(expected,namePattern)=>{
      await recovery.waitFor({timeout:30000});
      assert.match(await recovery.innerText(),namePattern);
      const d=page.waitForEvent('download');
      await recovery.getByRole('button',{name:'Download copy',exact:true}).click();
      const copy=await d;
      assert.match(copy.suggestedFilename(),namePattern);
      assert.deepEqual(fs.readFileSync(await copy.path()),expected);
      assert.ok(await recovery.isVisible());
      await recovery.getByRole('button',{name:'I have saved my copy',exact:true}).click();
      await recovery.waitFor({state:'hidden'});
    };
    // A recording has no picker-owned original. Test the actual recording
    // dialog and file-abort branch with synthetic media bytes, not personal audio.
    await page.getByRole('button',{name:'Edit',exact:true}).click();
    await page.evaluate(()=>{window.__rejectMedia=true;window.__mediaAborted=false;});
    await page.getByRole('button',{name:'Add a photo, video, voice note, file or drawing',exact:true}).click();
    await page.getByRole('button',{name:'Record a voice note',exact:true}).click();
    await page.getByRole('button',{name:'Stop and add',exact:true}).click();
    await recovery.waitFor();
    assert.equal(await page.evaluate(()=>window.__mediaAborted&&window.__syntheticMicStopped),true);
    assert.equal(await editor.locator('figure.vaud').count(),0,'failed recording must not appear in the note');
    await recoverBytes(Buffer.from('disposable capture fixture'),/Voice note/);
    assert.ok(!(await persisted()).html.includes('Voice note'),'no phantom audio in stored note');
    await page.getByRole('button',{name:'Done',exact:true}).click();
    await editor.waitFor({state:'hidden'});

    // Same durable-write contract on the handwritten editor.
    const handTitle='Disposable handwritten attachment failure';
    await nav('Notes').click({timeout:30000});
    await page.getByRole('button',{name:'New study',exact:true}).click();
    await page.getByRole('button',{name:'Write by hand instead',exact:true}).click();
    const hand=page.getByRole('dialog',{name:'Handwritten note'});
    await hand.waitFor();await hand.locator('#cvtitle').fill(handTitle);
    const hc=page.waitForEvent('filechooser');
    await hand.getByRole('button',{name:'Attach file',exact:true}).click();
    await (await hc).setFiles(bad);
    await recovery.waitFor();
    assert.equal(await hand.getByText(bad.name,{exact:true}).count(),0,'no phantom handwritten attachment');
    await recoverBytes(bytes,/failed-note\.pdf/);
    await hand.getByRole('button',{name:'Save and close',exact:true}).click();
    await hand.waitFor({state:'hidden'});
    await page.waitForFunction(title=>(JSON.parse(localStorage.getItem('verbo2.marks.v1')||'{}').nl||[]).some(n=>n.title===title&&n.kind==='hand'),handTitle);
    const h=await page.evaluate(title=>(JSON.parse(localStorage.getItem('verbo2.marks.v1')||'{}').nl||[]).find(n=>n.title===title),handTitle);
    assert.equal((h.files||[]).length,0,'failed handwritten attachment not stored');
    assert.deepEqual(errors,[]);
    console.log(width+'x'+height+': fake microphone capture and handwritten UI attachment aborts offered original-byte recovery with no persistent ghost files');
  }finally{await context.close();}
}

module.exports={noteSmoke,mediaFailureSmoke};
