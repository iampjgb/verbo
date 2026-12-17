'use strict';
// #45 / #61: exercise a real prior published v2 bundle and the candidate on
// one origin and one disposable browser profile. No production or user data.
// Default: storage/schema upgrade without SW. VERBO_TEST_PWA=1 additionally
// exercises actual prior→candidate worker activation and offline cold reload.
const pwa=process.env.VERBO_TEST_PWA==='1';
// PWA mode mirrors GitHub Pages' nested deployment scope, not just localhost root.
const scopePath=pwa?'/verbo/v2/':'/';
const http=require('node:http');
const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const {execFileSync}=require('node:child_process');
const {createHash}=require('node:crypto');
const {chromium}=require('playwright');
const {epub,pdf}=require('./test-browser-import.cjs');
const {addNativeBible,readNativeBible}=require('./test-browser-native-bible.cjs');
const root=path.resolve(__dirname,'..');
const baseline='326aad97e0ca3f84b91bea9d936f704bd2bedf93'; // actual v2 checkout in Pages #154
const git=(...args)=>execFileSync('git',args,{cwd:root,maxBuffer:24*1024*1024});
const candidate=git('rev-parse','HEAD').toString().trim();
const names=pwa?['index.html','app.js','sw.js','version.json']:['index.html','app.js'];
const bundle=Object.fromEntries([baseline,candidate].map(sha=>[sha,Object.fromEntries(names.map(n=>[n,git('show',sha+':'+n)]))]));
const digest=bytes=>createHash('sha256').update(bytes).digest('hex');
assert.notEqual(digest(bundle[baseline]['app.js']),digest(bundle[candidate]['app.js']),'must test distinct application revisions');
const version=sha=>JSON.parse(bundle[sha]['version.json']).v;
if(pwa)assert.notEqual(version(baseline),version(candidate),'PWA upgrade requires different raw cache versions');
let revision=baseline;
const mime={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.woff2':'font/woff2','.png':'image/png','.webmanifest':'application/manifest+json'};
const server=http.createServer((req,res)=>{
  const u=new URL(req.url,'http://localhost');
  if(!u.pathname.startsWith(scopePath)){res.writeHead(404).end();return;}
  const n=u.pathname===scopePath?'index.html':decodeURIComponent(u.pathname.slice(scopePath.length));
  res.setHeader('Cache-Control','no-store');
  if(names.includes(n)){
    res.setHeader('Content-Type',mime[path.extname(n)]);
    res.setHeader('X-Verbo-Test-Revision',revision);
    res.end(bundle[revision][n]);return;
  }
  // Shared assets at candidate checkout (not a production-generated bundle).
  const file=path.resolve(root,n);
  if(!file.startsWith(root+path.sep)){res.writeHead(404).end();return;}
  fs.stat(file,(err,stat)=>{
    if(err||!stat.isFile()){res.writeHead(404).end();return;}
    res.setHeader('Content-Type',mime[path.extname(file)]||'application/octet-stream');
    fs.createReadStream(file).pipe(res);
  });
});
async function upgrade(browser,base,width,height){
  revision=baseline;
  const context=await browser.newContext({viewport:{width,height},isMobile:width<600,hasTouch:width<600,serviceWorkers:pwa?'allow':'block',acceptDownloads:true});
  let page;const errors=[];
  const nav=name=>page.getByRole('navigation',{name:'Main'}).getByRole('button',{name,exact:true});
  const item=title=>page.getByRole('button',{name:new RegExp('^'+title)});
  const marks=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('verbo2.marks.v1')||'{}'));
  const title='Disposable upgrade SOAP',marker='Synthetic note retained across versions.';
  const verseKey='44.8.28',positionKey='bible:44';
  const positions=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('verbo2.reader.position.v1')||'{}'));
  const diagnostics=async(label)=>{
    console.log(label,JSON.stringify(await page.evaluate(()=>{
      const e=document.querySelector('#v28'),head=[...document.querySelectorAll('h1,h2,h3')].slice(0,5).map(x=>x.textContent),anc=[];
      for(let p=e;p&&anc.length<7;p=p.parentElement){const r=p.getBoundingClientRect();anc.push({tag:p.tagName,cls:String(p.className).slice(0,100),top:Math.round(r.top),height:Math.round(r.height),scrollTop:p.scrollTop,scrollHeight:p.scrollHeight});}
      return {version:window.VERBO_VER,heading:head,viewport:[innerWidth,innerHeight],verse:!!e,anc,controller:!!navigator.serviceWorker.controller};
    })));
  };
  const jump=async({fixture=false}={})=>{
    await nav('Search').click({timeout:30000});
    await page.getByRole('searchbox',{name:'Search Verbo'}).fill('Rom 8:28');
    await page.getByRole('button',{name:'Go to Romans 8:28',exact:true}).click({timeout:30000});
    await page.getByRole('heading',{name:'Romans 8',exact:true}).waitFor({timeout:30000});
    if(fixture){
      // Baseline PWA jump left verse 28 below viewport (CI #28: top 2310px,
      // scrollTop 0). Construct old-profile fixtures independently by scrolling
      // the correct verse into view; candidate acceptance remains strict.
      await page.locator('#v28').scrollIntoViewIfNeeded({timeout:30000});
    }
    try{await page.waitForFunction(()=>{const e=document.querySelector('#v28');return e&&e.getBoundingClientRect().top>=0&&e.getBoundingClientRect().top<innerHeight;});}catch(e){await diagnostics('Exact jump did not land');throw e;}
  };
  const epubTitle='Upgrade EPUB fixture',pdfTitle='Upgrade PDF fixture',pdfBytes=pdf();
  const upload=async(name,mimeType,buffer)=>{
    const chooser=page.waitForEvent('filechooser');
    await page.getByRole('button',{name:/Import a book or audio/}).click({timeout:30000});
    await (await chooser).setFiles({name,mimeType,buffer});
  };
  const loadRevision=async sha=>{
    page=await context.newPage();
    page.on('pageerror',e=>errors.push(e.message));
    const app=page.waitForResponse(r=>new URL(r.url()).pathname===scopePath+'app.js');
    await page.goto(base+'/');
    const response=await app;
    assert.equal(response.headers()['x-verbo-test-revision'],sha);
    assert.equal(digest(await response.body()),digest(bundle[sha]['app.js']));
    if(pwa)await page.waitForFunction(()=>!!navigator.serviceWorker.controller,null,{timeout:60000});
  };
  const checkFiles=async()=>{
    await nav('Library').click({timeout:30000});
    await item(pdfTitle).waitFor({timeout:30000});
    const download=page.waitForEvent('download');
    await item(pdfTitle).click();
    assert.deepEqual(fs.readFileSync(await (await download).path()),pdfBytes);
    await item(epubTitle).click();
    await page.getByText('Disposable EPUB contents persisted.',{exact:true}).waitFor({timeout:30000});
    await page.waitForFunction(()=>{const im=document.querySelector('img[alt="Fixture pixel"]');return im&&im.complete&&im.naturalWidth===1;},null,{timeout:20000});
  };
  try{
    await loadRevision(baseline);
    // The old release has a fixed 60ms jump timer; do not use an unready Bible
    // as a prerequisite for constructing old-profile storage fixtures. This is
    // not a pass on baseline cold navigation. Candidate jump remains strict.
    if(pwa){await nav('Read').click({timeout:30000});await page.locator('#v1').waitFor({state:'visible',timeout:30000});console.log(width+'x'+height+': baseline Bible loaded before constructing fixtures');}
    await nav('Notes').click({timeout:30000});
    await page.getByRole('button',{name:'New study',exact:true}).click();
    await page.getByRole('button',{name:/Use a study method like SOAP/}).click();
    await page.getByRole('button',{name:/^SOAP/}).click();
    await page.locator('#edtitle').fill(title);
    const editor=page.getByRole('textbox',{name:'Note',exact:true});
    await editor.click();await editor.press('Control+End');await editor.press('Enter');await page.keyboard.insertText(marker);
    await page.getByRole('button',{name:'Done',exact:true}).click();
    await page.waitForFunction(([title,marker])=>(JSON.parse(localStorage.getItem('verbo2.marks.v1')||'{}').nl||[]).some(n=>n.title===title&&n.html.includes(marker)&&n.tplName==='SOAP'),[title,marker]);
    await jump({fixture:pwa});
    await page.locator('#v28').getByRole('button',{name:'Verse 28',exact:true}).click();
    const actions=page.getByRole('toolbar',{name:'Verse actions'});
    await actions.getByRole('button',{name:'Bookmark this verse',exact:true}).click();
    await actions.getByRole('group',{name:'Highlight colour'}).getByRole('button',{name:/in yellow$/i}).click();
    await actions.getByRole('button',{name:'Close verse actions',exact:true}).click();
    await page.waitForFunction(k=>{const m=JSON.parse(localStorage.getItem('verbo2.marks.v1')||'{}');return m.bm?.[k]===true&&m.hl?.[k]==='yellow';},verseKey);
    // readerProgressSave stores a zero-based chapter index (Romans 8 = 7).
    // Scroll an actual Bible reader to establish a persisted position prior to upgrade.
    await page.locator('#v28').hover();await page.mouse.wheel(0,220);
    await page.waitForFunction(k=>{const p=JSON.parse(localStorage.getItem('verbo2.reader.position.v1')||'{}')[k];return p&&p.ch===7&&p.ratio>0;},positionKey);
    const oldPosition=(await positions())[positionKey];
    console.log(width+'x'+height+': prior real bookmark/highlight and chapter index '+oldPosition.ch+' persisted');
    // A real prior native translation import with invented text only. Read it
    // before upgrade and switch back to the original BSB for the remaining tests.
    await addNativeBible(page,'amp','UpgradeNativeFixture',{legacy:true});
    await readNativeBible(page,'amp','UpgradeNativeFixture');
    await nav('Library').click({timeout:30000});
    await page.getByRole('button',{name:'Holy Bible BSB Berean Standard Bible',exact:true}).click({timeout:30000});
    await nav('Library').click({timeout:30000});
    await upload('upgrade.epub','application/epub+zip',epub(epubTitle));
    await item(epubTitle).waitFor({timeout:30000});
    await upload(pdfTitle+'.pdf','application/pdf',pdfBytes);
    await item(pdfTitle).waitFor({timeout:30000});
    await page.waitForFunction(([a,b])=>{const r=JSON.parse(localStorage.getItem('verbo2.marks.v1')||'{}').imports||[];return r.some(x=>x.title===a)&&r.some(x=>x.title===b)},[epubTitle,pdfTitle]);
    // Reopen against the baseline after discarding in-memory blob fallback.
    await page.close();await loadRevision(baseline);await checkFiles();
    const prior=await marks();
    const note=prior.nl.find(n=>n.title===title);
    assert.ok(note&&note.tplName==='SOAP'&&note.html.includes(marker));
    assert.equal(prior.bm[verseKey],true);assert.equal(prior.hl[verseKey],'yellow');
    const priorPosition=(await positions())[positionKey];assert.equal(priorPosition.ch,oldPosition.ch);assert.ok(priorPosition.ratio>0);
    const ids=prior.imports.map(x=>x.id).sort();assert.equal(ids.length,2);
    // Switch ONLY the served bundle while keeping the exact browser profile.
    if(pwa){
      // Keep the existing controlled app tab: exercise the actual visible update
      // affordance instead of forcing an SW unregister or clearing storage.
      await page.getByRole('button',{name:'Back to previous view'}).click();
      await nav('Home').click({timeout:30000});
      assert.equal(await page.evaluate(()=>window.VERBO_VER),version(baseline));
      revision=candidate;
      await page.evaluate(()=>window.dispatchEvent(new Event('focus')));
      await page.getByRole('button',{name:'Update Verbo now'}).click({timeout:45000});
      await page.waitForFunction(v=>window.VERBO_VER===v&&!!navigator.serviceWorker.controller,version(candidate),{timeout:90000});
      const shell='verbo2-shell-'+version(candidate),oldShell='verbo2-shell-'+version(baseline);
      await page.waitForFunction(([a,b])=>caches.keys().then(k=>k.includes(a)&&!k.includes(b)),[shell,oldShell],{timeout:90000});
      const actual=await page.evaluate(async ({shell,version})=>{
        const cache=await caches.open(shell),resp=await cache.match('app.js?v='+version);
        const hash=await crypto.subtle.digest('SHA-256',await resp.arrayBuffer());
        return Array.from(new Uint8Array(hash),x=>x.toString(16).padStart(2,'0')).join('');
      },{shell,version:version(candidate)});
      assert.equal(actual,digest(bundle[candidate]['app.js']),'candidate PWA shell contains exact bundle bytes');
      console.log(width+'x'+height+': visible Update activated candidate worker and exact cached bundle; old shell retired');
    }else{
      await page.close();revision=candidate;await loadRevision(candidate);
    }
    const after=await marks();
    assert.deepEqual(after.imports.map(x=>x.id).sort(),ids);
    assert.equal(after.bm[verseKey],true);assert.equal(after.hl[verseKey],'yellow');
    assert.deepEqual((await positions())[positionKey],priorPosition);
    const restored=after.nl.find(n=>n.id===note.id);
    assert.ok(restored);assert.equal(restored.title,note.title);assert.equal(restored.html,note.html);assert.equal(restored.tplName,note.tplName);
    await nav('Notes').click({timeout:30000});
    await page.getByText(title,{exact:true}).click({timeout:30000});
    await page.getByRole('textbox',{name:'Note',exact:true}).waitFor({timeout:30000});
    assert.ok((await page.getByRole('textbox',{name:'Note',exact:true}).textContent()).includes(marker));
    // Reopen via the app even when the host is offline; this does NOT test
    // reloading the entire shell offline with a service worker.
    console.log(width+'x'+height+': upgrade retained SOAP note and import metadata; checking offline file access');
    const notePanel=page.getByRole('textbox',{name:'Note',exact:true}).locator("xpath=ancestor::div[@aria-hidden='false'][1]");
    await notePanel.getByRole('button',{name:'Back',exact:true}).click();
    await jump();
    await page.locator('#v28').getByRole('img',{name:'Bookmarked',exact:true}).waitFor();
    await page.locator('#v28').getByRole('button',{name:'Verse 28',exact:true}).click();
    const restoredActions=page.getByRole('toolbar',{name:'Verse actions'});
    assert.equal(await restoredActions.getByRole('button',{name:'Remove bookmark',exact:true}).getAttribute('aria-pressed'),'true');
    assert.equal(await restoredActions.getByRole('group',{name:'Highlight colour'}).getByRole('button',{name:/in yellow$/i}).getAttribute('aria-pressed'),'true');
    await restoredActions.getByRole('button',{name:'Close verse actions',exact:true}).click();
    if(pwa){
      // A direct same-origin data URL must never overwrite the cached app shell.
      const dataPage=await context.newPage();
      const res=await dataPage.goto(base+'/version.json?qa=pwa-test');
      assert.match(res.headers()['content-type'],/application\/json/);
      assert.equal(JSON.parse(await dataPage.locator('body').innerText()).v,version(candidate));
      await dataPage.close();
      const cached=await page.evaluate(async v=>{
        const r=await (await caches.open('verbo2-shell-'+v)).match('index.html');
        const hash=await crypto.subtle.digest('SHA-256',await r.arrayBuffer());
        return {type:r.headers.get('content-type'),sha:Array.from(new Uint8Array(hash),x=>x.toString(16).padStart(2,'0')).join('')};
      },version(candidate));
      assert.match(cached.type,/text\/html/,'navigating to data must not poison offline index');
      assert.equal(cached.sha,digest(bundle[candidate]['index.html']),'offline index remains exact candidate HTML');
    }
    await context.setOffline(true);
    if(pwa){
      await page.reload({waitUntil:'domcontentloaded'});
      await nav('Library').waitFor({timeout:30000});
      assert.equal(await page.evaluate(()=>window.VERBO_VER),version(candidate));
      // The published explicit /index.html URL must resolve to the same safe shell.
      await page.goto(base+'/index.html?offline=fixture',{waitUntil:'domcontentloaded'});
      await nav('Library').waitFor({timeout:30000});
      assert.equal(await page.evaluate(()=>window.VERBO_VER),version(candidate));
      console.log(width+'x'+height+': full offline reload and explicit index URL restored current PWA shell in '+scopePath);
    }
    await checkFiles();
    assert.deepEqual((await marks()).imports.map(x=>x.id).sort(),ids);
    await page.getByRole('button',{name:'Back to previous view'}).click();
    await readNativeBible(page,'amp','UpgradeNativeFixture');
    console.log(width+'x'+height+': baseline native synthetic translation reopens offline after upgrade');
    assert.deepEqual(errors,[],'uncaught app errors');
    console.log(width+'x'+height+': real prior bundle '+baseline+' -> '+candidate+'; SOAP note, Bible bookmark/highlight and persisted position, stable import IDs retained, PDF byte-identical, EPUB text and PNG reopen offline after upgrade');
  }finally{await context.close();}
}
(async()=>{
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  let browser;
  try{
    browser=await chromium.launch({headless:true});const base='http://127.0.0.1:'+server.address().port+scopePath.slice(0,-1);
    await upgrade(browser,base,1363,936);await upgrade(browser,base,390,844);
  }finally{if(browser)await browser.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
