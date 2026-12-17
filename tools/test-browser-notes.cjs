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
      if(this.transaction.db.name==='verbo2-data'&&key==='marks'&&window.__rejectNoteSave)throw new DOMException('synthetic note quota','QuotaExceededError');
      return put.apply(this,arguments);
    };
    Storage.prototype.setItem=function(key,value){
      if(key==='verbo2.marks.v1'&&window.__rejectNoteSave)throw new DOMException('synthetic note quota','QuotaExceededError');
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
    assert.deepEqual(errors,[]);
    console.log(width+'x'+height+': dual-write failure kept earlier durable note and unsaved editor; retry succeeded, real note survived reload');
  }finally{await context.close();}
}
module.exports={noteSmoke};
