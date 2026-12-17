'use strict';
// UX #46: run the committed application against Chromium using fresh isolated
// browser contexts at desktop and phone widths. No real user storage is used.
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const { importSmoke } = require('./test-browser-import.cjs');
const { noteSmoke } = require('./test-browser-notes.cjs');
const { nativeSmoke } = require('./test-browser-native-bible.cjs');
const { structuredSmoke } = require('./test-browser-structured-bible.cjs');
const root = path.resolve(__dirname, '..');
const mime = {'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.woff2':'font/woff2','.png':'image/png','.webmanifest':'application/manifest+json'};
const server = http.createServer((req,res)=>{
  const u = new URL(req.url, 'http://localhost');
  if (u.pathname === '/before-verbo') {res.setHeader('Content-Type','text/html');res.end('<title>Before Verbo</title><a href="/">Open Verbo</a>');return;}
  const name = path.resolve(root, '.'+(u.pathname==='/'?'/index.html':decodeURIComponent(u.pathname)));
  if (!name.startsWith(root+path.sep)) {res.writeHead(404).end();return;}
  fs.stat(name,(err,stat)=>{
    if(err||!stat.isFile()){res.writeHead(404).end();return;}
    res.setHeader('Content-Type',mime[path.extname(name)]||'application/octet-stream');
    fs.createReadStream(name).pipe(res);
  });
});
async function smoke(browser,base,width,height) {
  const context = await browser.newContext({viewport:{width,height},isMobile:width<600,hasTouch:width<600,serviceWorkers:'block'});
  const page = await context.newPage();const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  const nav = name=>page.getByRole('navigation',{name:'Main'}).getByRole('button',{name,exact:true});
  const search=()=>page.getByRole('searchbox',{name:'Search Verbo'});
  const go=ref=>page.getByRole('button',{name:'Go to '+ref,exact:true});
  const chapter=name=>page.getByRole('heading',{name,exact:true});
  try {
    await page.goto(base+'/before-verbo');
    await page.getByRole('link',{name:'Open Verbo'}).click();
    await nav('Search').click({timeout:30000});
    await search().fill('Rom 8:28');
    await go('Romans 8:28').click({timeout:30000});
    await chapter('Romans 8').waitFor({timeout:30000});
    await page.locator('#v28').waitFor({state:'visible'});
    await page.waitForFunction(()=>{const e=document.querySelector('#v28');return e&&e.getBoundingClientRect().top>=0&&e.getBoundingClientRect().top<innerHeight;},null,{timeout:15000});
    const y=await page.locator('#v28').evaluate(e=>Math.round(e.getBoundingClientRect().top));
    assert.ok(y<height,'verse visible');
    await page.goBack();
    await search().waitFor({timeout:10000});
    assert.equal(await search().inputValue(),'Rom 8:28','native Back restores query');
    assert.ok(await go('Romans 8:28').isVisible());
    await page.goForward();
    await chapter('Romans 8').waitFor({timeout:10000});
    await page.waitForFunction(()=>{const e=document.querySelector('#v28');return e&&e.getBoundingClientRect().top>=0&&e.getBoundingClientRect().top<innerHeight;},null,{timeout:15000});
    await page.getByRole('button',{name:'Back',exact:true}).first().click();
    await search().waitFor({timeout:10000});
    assert.equal(await search().inputValue(),'Rom 8:28','app Back follows native forward');
    await search().fill('John 3:16–18');
    await go('John 3:16–18').click({timeout:30000});
    await chapter('John 3').waitFor({timeout:30000});
    await page.locator('#v16').waitFor({state:'visible'});
    await page.waitForFunction(()=>{const e=document.querySelector('#v16');return e&&e.getBoundingClientRect().top>=0&&e.getBoundingClientRect().top<innerHeight;},null,{timeout:15000});
    await page.goBack();await search().waitFor({timeout:10000});
    assert.equal(await search().inputValue(),'John 3:16–18');
    await page.goBack();await page.getByRole('heading',{name:/Good (morning|afternoon|evening)|Welcome to Verbo/}).first().waitFor({timeout:10000});
    await page.goBack();await page.waitForURL(base+'/before-verbo');
    assert.deepEqual(errors,[],'uncaught app errors');
    console.log(width+'x'+height+': exact jump at '+y+'px, native Back/Forward, app Back, range return and normal browser exit passed');
  }finally{await context.close();}
}
// Deliberately hold the actual BSB network request past the old fixed jump
// timer. This is a separate disposable profile, never a production-user test.
async function coldJump(browser,base,width,height,cancel) {
  const context=await browser.newContext({viewport:{width,height},isMobile:width<600,hasTouch:width<600,serviceWorkers:'block'});
  let release,requested;
  const gate=new Promise(r=>release=r), pending=new Promise(r=>requested=r);
  let page;
  try {
    await context.route('**/b/baf6ac7c375d6e5ac223fcd237efb379.json',async route=>{requested();await gate;await route.continue();});
    page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
    const nav=name=>page.getByRole('navigation',{name:'Main'}).getByRole('button',{name,exact:true});
    const search=()=>page.getByRole('searchbox',{name:'Search Verbo'});
    await page.goto(base+'/');
    await nav('Search').click({timeout:30000});
    await search().fill('Rom 8:28');
    await page.getByRole('button',{name:'Go to Romans 8:28',exact:true}).click({timeout:30000});
    await Promise.race([pending,new Promise((_,reject)=>setTimeout(()=>reject(new Error('expected BSB fixture request not intercepted')),10000))]);
    // Keep the response blocked long enough that a premature fixed timer cannot land.
    await page.waitForTimeout(400);
    assert.equal(await page.locator('#v28').count(),0,'verse must not have rendered while actual BSB data is held');
    if(cancel){
      await page.goBack();await search().waitFor({timeout:10000});
      assert.equal(await search().inputValue(),'Rom 8:28');
    }
    release();
    if(cancel){
      await page.waitForTimeout(800);
      assert.equal(await search().inputValue(),'Rom 8:28','late pack must not navigate away from restored search');
      assert.equal(await page.getByRole('heading',{name:'Romans 8',exact:true}).count(),0);
    }else{
      await page.locator('#v28').waitFor({state:'visible',timeout:30000});
      const position=()=>page.locator('#v28').evaluate(e=>({top:e.getBoundingClientRect().top,viewport:innerHeight,scroll:e.closest('[style*="overflow"]')?.scrollTop}));
      try{await page.waitForFunction(()=>{const e=document.querySelector('#v28');return e&&e.getBoundingClientRect().top>=0&&e.getBoundingClientRect().top<innerHeight;},null,{timeout:10000});}
      catch(e){console.log('Cold jump missed:',JSON.stringify(await position()));throw e;}
      const y=await position();assert.ok(y.top>=0&&y.top<height);
      await page.goBack();await search().waitFor({timeout:10000});assert.equal(await search().inputValue(),'Rom 8:28');
    }
    assert.deepEqual(errors,[],'uncaught cold jump errors');
    console.log(width+'x'+height+': delayed BSB exact reference '+(cancel?'cancel/Back':'landing/Back')+' passed');
  }finally{release();await context.close();}
}

// #46 / PR #43: a non-John NT chapter's Old Testament background must
// retain its actual source book and verse across drill-down and Back.
async function nonJohnBackground(browser,base,width,height){
  const context=await browser.newContext({viewport:{width,height},isMobile:width<600,hasTouch:width<600,serviceWorkers:'block'});
  const page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
  try{
    await page.goto(base+'/');
    await page.getByRole('navigation',{name:'Main'}).getByRole('button',{name:'Search',exact:true}).click();
    await page.getByRole('searchbox',{name:'Search Verbo'}).fill('Rom 8:28');
    await page.getByRole('button',{name:'Go to Romans 8:28',exact:true}).click({timeout:30000});
    await page.getByRole('heading',{name:'Romans 8',exact:true}).waitFor({timeout:30000});
    await page.waitForFunction(()=>{const e=document.querySelector('#v28');return e&&e.getBoundingClientRect().top>=0&&e.getBoundingClientRect().top<innerHeight;},null,{timeout:30000});
    const guide=page.getByRole('dialog',{name:'Romans 8 · Chapter guide',exact:true});
    const detail=page.getByRole('dialog',{name:'Study Romans 8:28',exact:true});
    const row=guide.getByRole('button',{name:/Genesis 50:20 · linked from Romans 8:28/});
    const openGuide=async()=>{
      await page.getByRole('button',{name:'Chapter guide',exact:true}).click({timeout:30000});
      await guide.waitFor();await row.waitFor({timeout:30000});
      assert.equal(await guide.getByRole('button',{name:/linked from John 8:/}).count(),0,'no hard-coded John source');
    };
    await openGuide();
    await row.click();await detail.waitFor({timeout:30000});
    await detail.getByRole('heading',{name:'Genesis 50:20',exact:true}).waitFor();
    await detail.getByText(/readers linked this to Romans 8:28 on OpenBible\.info/).waitFor();
    await detail.getByRole('button',{name:'Back',exact:true}).click();
    await guide.waitFor();await row.waitFor();
    await guide.getByRole('button',{name:'Close',exact:true}).click();
    await guide.waitFor({state:'hidden'});
    await page.getByRole('heading',{name:'Romans 8',exact:true}).waitFor();
    await page.waitForFunction(()=>{const e=document.querySelector('#v28');return e&&e.getBoundingClientRect().top>=0&&e.getBoundingClientRect().top<innerHeight;});
    await openGuide();await row.click();await detail.waitFor();
    await detail.getByRole('button',{name:'Open Genesis 50:20 in the reader',exact:true}).click();
    await page.getByRole('heading',{name:'Genesis 50',exact:true}).waitFor({timeout:30000});
    await page.waitForFunction(()=>{const e=document.querySelector('#v20');return e&&e.getBoundingClientRect().top>=0&&e.getBoundingClientRect().top<innerHeight;},null,{timeout:30000});
    assert.deepEqual(errors,[],'uncaught chapter guide errors');
    console.log(width+'x'+height+': Romans 8:28 OT background correct source, Genesis 50:20 detail, Back/Close restore origin, target opens exact verse');
  }finally{await context.close();}
}

// #46/#49: publication Back must restore the originating generated Passage
// Guide, not the Library. Only the generated site has full preloaded editions.
async function generatedExegesisReturn(browser,base,width,height){
  const context=await browser.newContext({viewport:{width,height},isMobile:width<600,hasTouch:width<600,serviceWorkers:'block'});
  const page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
  const nav=name=>page.getByRole('navigation',{name:'Main'}).getByRole('button',{name,exact:true});
  const open=page.getByRole('button',{name:'Read the full study',exact:true});
  const guide=page.getByText('John 3:1 ▾',{exact:true});
  const back=page.getByRole('button',{name:'Back to previous view',exact:true});
  try{
    await page.goto(base+'/');
    await nav('Search').click({timeout:30000});
    await page.getByRole('searchbox',{name:'Search Verbo'}).fill('John 3:1');
    await page.getByRole('button',{name:'Go to John 3:1',exact:true}).click({timeout:30000});
    await page.getByRole('heading',{name:'John 3',exact:true}).waitFor({timeout:30000});
    await page.locator('#v1').waitFor({state:'visible',timeout:30000});
    await page.getByRole('button',{name:'Exegesis',exact:true}).click({timeout:30000});
    await guide.waitFor({timeout:30000});await open.waitFor({timeout:30000});
    await open.click({timeout:30000});await back.waitFor({timeout:30000});
    await back.click({timeout:30000});
    await back.waitFor({state:'hidden',timeout:30000});
    await guide.waitFor({timeout:30000});await open.waitFor({timeout:30000});
    assert.deepEqual(errors,[],'no uncaught generated exegesis navigation errors');
    console.log(width+'x'+height+': generated John 3:1 Passage Guide -> full study -> Back restored same guide, not Library');
  }finally{await context.close();}
}

(async()=>{
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  let browser;
  try{browser=await chromium.launch({headless:true});const base='http://127.0.0.1:'+server.address().port;
    await smoke(browser,base,1363,936);await smoke(browser,base,390,844);
    await nonJohnBackground(browser,base,1363,936);await nonJohnBackground(browser,base,390,844);
    for(const [w,h] of [[1363,936],[390,844]]){await coldJump(browser,base,w,h,false);await coldJump(browser,base,w,h,true);}
    // Preloaded production metadata is intentionally not empty. The raw
    // import/note tests keep their original fresh-storage assumptions; the
    // generated release tests exercise exact navigation and native imports.
    if(process.env.VERBO_TEST_GENERATED!=='1'){
      await importSmoke(browser,base,1363,936);await importSmoke(browser,base,390,844);
      await noteSmoke(browser,base,1363,936);await noteSmoke(browser,base,390,844);
    }
    await nativeSmoke(browser,base,1363,936);await nativeSmoke(browser,base,390,844);
    if(process.env.VERBO_TEST_GENERATED==='1') { await structuredSmoke(browser,base,1363,936);await structuredSmoke(browser,base,390,844); await generatedExegesisReturn(browser,base,1363,936); await generatedExegesisReturn(browser,base,390,844); }
  }finally{if(browser)await browser.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
