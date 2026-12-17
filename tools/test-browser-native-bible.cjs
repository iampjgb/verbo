'use strict';
// #45/#61. Use exclusively synthetic verse text and fresh Chromium storage.
const assert=require('node:assert/strict');
const {nativeBible}=require('./test-browser-import.cjs');
const editions={amp:'Amplified Bible',niv:'New International Version'};
async function addNativeBible(page,vid,marker,{legacy=false}={}){
  await page.getByRole('navigation',{name:'Main'}).getByRole('button',{name:'Library',exact:true}).click({timeout:30000});
  await page.getByRole('button',{name:'Holy Bible '+vid.toUpperCase()+' '+editions[vid],exact:true}).click({timeout:30000});
  const chooser=page.waitForEvent('filechooser');
  await page.getByRole('button',{name:/^Import (your EPUB or PDF|EPUB, PDF or scripture files)$/}).click();
  await (await chooser).setFiles({name:vid+'-synthetic.epub',mimeType:'application/epub+zip',buffer:nativeBible(marker)});
  const add=page.getByRole('button',{name:'Add as '+vid.toUpperCase(),exact:true});
  await add.waitFor({timeout:30000});
  console.log('Native Bible import preview: '+vid+': '+await page.getByText(/verses found in/).innerText());
  await add.click();
  await page.getByText(vid.toUpperCase()+(legacy?' added':' added · saved locally'),{exact:true}).waitFor({timeout:30000});
}
async function readNativeBible(page,vid,marker){
  const nav=name=>page.getByRole('navigation',{name:'Main'}).getByRole('button',{name,exact:true});
  await nav('Library').click({timeout:30000});
  await page.getByRole('button',{name:'Holy Bible '+vid.toUpperCase()+' '+editions[vid],exact:true}).click({timeout:30000});
  await nav('Search').click({timeout:30000});
  await page.getByRole('searchbox',{name:'Search Verbo'}).fill('Gen 1:1');
  await page.getByRole('button',{name:'Go to Genesis 1:1',exact:true}).click({timeout:30000});
  await page.locator('#v1').getByText(marker+' chapter 1 verse 1.',{exact:false}).waitFor({timeout:30000});
}
async function nativeSmoke(browser,base,width,height){
  const context=await browser.newContext({viewport:{width,height},isMobile:width<600,hasTouch:width<600,serviceWorkers:'block'});
  const page=await context.newPage(),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.addInitScript(()=>{
    const write=Storage.prototype.setItem;
    Storage.prototype.setItem=function(key,value){
      if(key==='verbo2.pen.v1'&&window.__fixtureRejectPen)throw new DOMException('synthetic metadata quota','QuotaExceededError');
      return write.apply(this,arguments);
    };
  });
  const nav=name=>page.getByRole('navigation',{name:'Main'}).getByRole('button',{name,exact:true});
  const pen=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('verbo2.pen.v1')||'{}').myBibles||[]);
  const blob=vid=>page.evaluate(vid=>new Promise((resolve,reject)=>{
    const r=indexedDB.open('verbo2-files',1);r.onerror=()=>reject(r.error);
    r.onsuccess=()=>{const db=r.result,tx=db.transaction('f'),get=tx.objectStore('f').get('bible:'+vid);
      get.onsuccess=()=>{const b=get.result;db.close();if(!b){resolve(null);return;}b.text().then(JSON.parse).then(resolve,reject);};
      get.onerror=()=>{db.close();reject(get.error);};};
  }),vid);
  const read=(vid,marker)=>readNativeBible(page,vid,marker);
  try{
    await page.goto(base+'/');
    await addNativeBible(page,'amp','FixtureAlpha');
    assert.ok((await pen()).some(x=>x.id==='amp'&&x.found>=50));
    const old=await blob('amp');assert.ok(old.b[0][0][0].includes('FixtureAlpha'));
    await page.reload();await read('amp','FixtureAlpha');
    await page.evaluate(()=>window.__fixtureRejectPen=true);
    await addNativeBible(page,'niv','FixtureBeta');
    const saved=await blob('niv');assert.ok(saved.b[0][0][0].includes('FixtureBeta'));
    assert.ok(!(await pen()).some(x=>x.id==='niv'),'fault injection must deny localStorage metadata');
    await page.reload();
    await nav('Library').click({timeout:30000});
    const card=page.getByRole('button',{name:'Holy Bible NIV New International Version',exact:true});
    await card.click({timeout:30000});
    assert.equal(await page.getByRole('button',{name:/^Import (your EPUB or PDF|EPUB, PDF or scripture files)$/}).isVisible(),false,'committed local translation must stay unlocked when pen write is denied');
    await read('niv','FixtureBeta');
    await read('amp','FixtureAlpha');
    assert.deepEqual(await blob('amp'),old,'previous local translation payload unchanged');
    assert.deepEqual(errors,[],'uncaught application errors');
    console.log(width+'x'+height+': native Bible metadata and verse data retained after denied pen write and reload');
  }finally{await context.close();}
}
module.exports={addNativeBible,readNativeBible,nativeSmoke};
