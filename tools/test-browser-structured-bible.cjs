'use strict';
// #45/#61: production-generated structured native imports. No licensed text.
const assert=require('node:assert/strict');
const fixtures=[
  {slot:'amp',abbr:'AMP',title:'Amplified Bible',name:'qa-structured-usfm.usfm',marker:'DisposableUSFMAlpha',mimeType:'text/plain',data:'\\id GEN\n\\c 1\n\\v 1 DisposableUSFMAlpha first verse.\n\\v 2 DisposableUSFMAlpha second verse.\n'},
  {slot:'niv',abbr:'NIV',title:'New International Version',name:'qa-structured-usx.usx',marker:'DisposableUSXBeta',mimeType:'application/xml',data:'<usx version="3.0"><book code="GEN" style="id"/><chapter number="1" style="c"/><para style="p"><verse number="1" style="v"/>DisposableUSXBeta first verse.<verse number="2" style="v"/>DisposableUSXBeta second verse.</para></usx>'},
  {slot:'local-import',abbr:'LOCAL 1',title:'Disposable OSIS Gamma',name:'qa-structured-osis.osis',marker:'DisposableOSISGamma',mimeType:'application/xml',data:'<osis xmlns="http://www.bibletechnologies.net/2003/OSIS/namespace"><osisText osisIDWork="fixture"><header><work osisWork="fixture"><title>Disposable OSIS Gamma</title></work></header><div type="book" osisID="Gen"><chapter osisID="Gen.1"><verse osisID="Gen.1.1">DisposableOSISGamma first verse.</verse><verse osisID="Gen.1.2">DisposableOSISGamma second verse.</verse></chapter></div></osisText></osis>'}
];
function structuredActions(page){
  const nav=name=>page.getByRole('navigation',{name:'Main'}).getByRole('button',{name,exact:true});
  const pen=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('verbo2.pen.v1')||'{}').myBibles||[]);
  const readBlob=vid=>page.evaluate(vid=>new Promise((resolve,reject)=>{
    const r=indexedDB.open('verbo2-files',1);r.onerror=()=>reject(r.error);
    r.onsuccess=()=>{const db=r.result,tx=db.transaction('f'),get=tx.objectStore('f').get('bible:'+vid);
      get.onsuccess=()=>{const b=get.result;db.close();if(!b){resolve(null);return;}b.text().then(JSON.parse).then(resolve,reject);};
      get.onerror=()=>{db.close();reject(get.error);};};
  }),vid);
  const dynamicKeys=()=>page.evaluate(()=>new Promise((resolve,reject)=>{
    const r=indexedDB.open('verbo2-files',1);r.onerror=()=>reject(r.error);
    r.onsuccess=()=>{const db=r.result,g=db.transaction('f').objectStore('f').getAllKeys(IDBKeyRange.bound('bible:local:','bible:local:\uffff'));g.onsuccess=()=>{db.close();resolve(g.result.map(k=>k.slice(6)))};g.onerror=()=>{db.close();reject(g.error)};};
  }));
  const card=f=>page.getByRole('button',{name:'Holy Bible '+f.abbr+' '+f.title,exact:true}).first();
  // Legacy Library exposes only AMP/NIV as fixed licensed cover cards.
  // ESV is still available (and importable) in the actual Read version menu.
  // This is intentionally a picker interaction, not direct storage seeding.
  const openFixed=async f=>{
    if(f.slot==='esv'){
      await nav('Read').click({timeout:30000});
      await page.getByRole('button',{name:/, choose version$/}).click({timeout:30000});
      await page.getByRole('menu',{name:'Versions',exact:true}).getByRole('menuitemradio',{name:/^ESV\s*English Standard Version$/}).click({timeout:30000});
    }else await card(f).click({timeout:30000});
  };
  const add=async f=>{
    await nav('Library').click({timeout:30000});
    if(f.slot==='local-import')await page.getByRole('button',{name:'Holy Bible + Import translation',exact:true}).click({timeout:30000});
    else await openFixed(f);
    const chooser=page.waitForEvent('filechooser');
    await page.getByRole('button',{name:f.slot==='local-import'?'Import scripture files':'Import EPUB, PDF or scripture files',exact:true}).click();
    await (await chooser).setFiles({name:f.name,mimeType:f.mimeType,buffer:Buffer.from(f.data)});
    const confirm=page.getByRole('button',{name:'Add as '+f.abbr,exact:true});
    await confirm.waitFor({timeout:30000});
    await confirm.click();
    await page.getByText(f.abbr+' added · saved locally',{exact:true}).waitFor({timeout:30000});
  };
  const read=async f=>{
    await nav('Library').click({timeout:30000});
    await openFixed(f);
    assert.equal(await page.getByRole('button',{name:/^Import (EPUB, PDF or scripture files|scripture files)$/}).isVisible(),false,'existing '+f.abbr+' must stay unlocked');
    await nav('Search').click({timeout:30000});
    await page.getByRole('searchbox',{name:'Search Verbo'}).fill('Gen 1:1');
    await page.getByRole('button',{name:'Go to Genesis 1:1',exact:true}).click({timeout:30000});
    await page.locator('#v1').getByText(f.marker+' first verse.',{exact:false}).waitFor({timeout:30000});
  };
  return {pen,readBlob,dynamicKeys,add,read};
}
async function structuredSmoke(browser,base,width,height) {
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
  const {pen,readBlob,dynamicKeys,add,read}=structuredActions(page);
  try{
    await page.goto(base+'/');
    await add(fixtures[0]);const old=await readBlob('amp');
    assert.ok(old.b[0][0][0].includes(fixtures[0].marker));await page.reload();await read(fixtures[0]);
    await page.evaluate(()=>window.__fixtureRejectPen=true);
    await add(fixtures[1]);const fixed=await readBlob('niv');
    assert.ok(fixed.b[0][0][0].includes(fixtures[1].marker));assert.ok(!(await pen()).some(x=>x.id==='niv'),'fault must deny pen write');
    await page.reload();await read(fixtures[1]);await read(fixtures[0]);
    await page.evaluate(()=>window.__fixtureRejectPen=true);
    await add(fixtures[2]);const ids=await dynamicKeys();assert.equal(ids.length,1);
    const custom=await readBlob(ids[0]);assert.ok(custom.b[0][0][0].includes(fixtures[2].marker));
    assert.ok(!(await pen()).some(x=>x.id===ids[0]),'fault must deny custom pen write');
    await page.reload();await read(fixtures[2]);await read(fixtures[1]);await read(fixtures[0]);
    await page.reload();await read(fixtures[2]);
    assert.deepEqual(await dynamicKeys(),ids);assert.equal((await pen()).filter(x=>x.id===ids[0]).length,1);
    assert.deepEqual(await readBlob('amp'),old);assert.deepEqual(await readBlob('niv'),fixed);
    assert.deepEqual(errors,[],'uncaught renderer exceptions');
    console.log(width+'x'+height+': generated USFM prior edition, USX fixed registration and OSIS custom registration retained after denied pen metadata and reload');
  }finally{await context.close();}
}
module.exports={structuredSmoke,structuredActions,structuredFixtures:fixtures};
