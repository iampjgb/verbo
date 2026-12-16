'use strict';
// UX #46: run the committed application against Chromium using fresh isolated
// browser contexts at desktop and phone widths. No real user storage is used.
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const { importSmoke } = require('./test-browser-import.cjs');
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
(async()=>{
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  let browser;
  try{browser=await chromium.launch({headless:true});const base='http://127.0.0.1:'+server.address().port;
    await smoke(browser,base,1363,936);await smoke(browser,base,390,844);
    await importSmoke(browser,base,1363,936);await importSmoke(browser,base,390,844);
  }finally{if(browser)await browser.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
