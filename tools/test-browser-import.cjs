'use strict';
// UX #45. Original synthetic fixtures only; run in a disposable Chromium
// profile, never on production or with a user's stored material.
const assert=require('node:assert/strict');
const fs=require('node:fs');
function crc32(b){
  let c=0xffffffff;
  for(const x of b){c^=x;for(let i=0;i<8;i++)c=(c>>>1)^((c&1)?0xedb88320:0);}
  return (c^0xffffffff)>>>0;
}
function zip(entries){
  const local=[],central=[];let offset=0,length=0;
  for(const [name,value] of entries){
    const n=Buffer.from(name),body=Buffer.from(value),crc=crc32(body);
    const l=Buffer.alloc(30);l.writeUInt32LE(0x04034b50);l.writeUInt16LE(20,4);l.writeUInt32LE(crc,14);l.writeUInt32LE(body.length,18);l.writeUInt32LE(body.length,22);l.writeUInt16LE(n.length,26);
    const c=Buffer.alloc(46);c.writeUInt32LE(0x02014b50);c.writeUInt16LE(20,4);c.writeUInt16LE(20,6);c.writeUInt32LE(crc,16);c.writeUInt32LE(body.length,20);c.writeUInt32LE(body.length,24);c.writeUInt16LE(n.length,28);c.writeUInt32LE(offset,42);
    local.push(l,n,body);central.push(c,n);offset+=l.length+n.length+body.length;length+=c.length+n.length;
  }
  const end=Buffer.alloc(22);end.writeUInt32LE(0x06054b50);end.writeUInt16LE(entries.length,8);end.writeUInt16LE(entries.length,10);end.writeUInt32LE(length,12);end.writeUInt32LE(offset,16);
  return Buffer.concat([...local,...central,end]);
}
const pixel=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aZioAAAAASUVORK5CYII=','base64');
function epub(title){
  return zip([
    ['mimetype','application/epub+zip'],
    ['META-INF/container.xml','<?xml version="1.0"?><container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container"><rootfiles><rootfile full-path="OPS/content.opf" media-type="application/oebps-package+xml"/></rootfiles></container>'],
    ['OPS/content.opf','<?xml version="1.0"?><package xmlns="http://www.idpf.org/2007/opf" unique-identifier="id" version="2.0"><metadata xmlns:dc="http://purl.org/dc/elements/1.1/"><dc:identifier id="id">urn:verbo:test</dc:identifier><dc:title>'+title+'</dc:title><dc:creator>Test author</dc:creator><dc:language>en</dc:language></metadata><manifest><item id="c1" href="chapter.xhtml" media-type="application/xhtml+xml"/><item id="img" href="pixel.png" media-type="image/png"/><item id="ncx" href="toc.ncx" media-type="application/x-dtbncx+xml"/></manifest><spine toc="ncx"><itemref idref="c1"/></spine></package>'],
    ['OPS/chapter.xhtml','<?xml version="1.0"?><html xmlns="http://www.w3.org/1999/xhtml"><head><title>Fixture chapter</title></head><body><h1>Fixture chapter</h1><p>Disposable EPUB contents persisted.</p><img src="pixel.png" alt="Fixture pixel"/></body></html>'],
    ['OPS/toc.ncx','<?xml version="1.0"?><ncx xmlns="http://www.daisy.org/z3986/2005/ncx/" version="2005-1"><head/><docTitle><text>'+title+'</text></docTitle><navMap><navPoint id="one" playOrder="1"><navLabel><text>Fixture chapter</text></navLabel><content src="chapter.xhtml"/></navPoint></navMap></ncx>'],
    ['OPS/pixel.png',pixel]
  ]);
}
function pdf(){
  const stream='BT /F1 12 Tf 72 720 Td (Disposable PDF fixture) Tj ET\n';
  const objects=['<< /Type /Catalog /Pages 2 0 R >>','<< /Type /Pages /Kids [3 0 R] /Count 1 >>','<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 5 0 R >> >> /Contents 4 0 R >>','<< /Length '+Buffer.byteLength(stream)+' >>\nstream\n'+stream+'endstream','<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>'];
  let data='%PDF-1.4\n';const offsets=[];
  objects.forEach((obj,i)=>{offsets.push(Buffer.byteLength(data));data+=(i+1)+' 0 obj\n'+obj+'\nendobj\n';});
  const xref=Buffer.byteLength(data);
  data+='xref\n0 6\n0000000000 65535 f \n'+offsets.map(x=>String(x).padStart(10,'0')+' 00000 n \n').join('')+'trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF\n';
  return Buffer.from(data);
}
async function importSmoke(browser,base,width,height){
  const context=await browser.newContext({viewport:{width,height},isMobile:width<600,hasTouch:width<600,serviceWorkers:'block',acceptDownloads:true});
  const page=await context.newPage(),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.addInitScript(()=>{
    // Reject only the relevant new fixture file writes. Do not touch the
    // marks DB, previous blob data or any browser outside this context.
    const put=IDBObjectStore.prototype.put;
    IDBObjectStore.prototype.put=function(value,key){
      if(this.transaction.db.name==='verbo2-data'&&key==='marks'&&window.__fixtureRejectMarks?.idb)throw new DOMException('synthetic metadata quota','QuotaExceededError');
      if(this.transaction.db.name==='verbo2-files'&&typeof key==='string'&&window.__fixtureRejectPrefix&&key.startsWith(window.__fixtureRejectPrefix)){
        throw new DOMException('synthetic disk full','QuotaExceededError');
      }
      return put.apply(this,arguments);
    };
    const write=Storage.prototype.setItem;
    Storage.prototype.setItem=function(key,value){
      if(key==='verbo2.marks.v1'&&window.__fixtureRejectMarks?.ls)throw new DOMException('synthetic metadata quota','QuotaExceededError');
      return write.apply(this,arguments);
    };
  });
  const library=()=>page.getByRole('navigation',{name:'Main'}).getByRole('button',{name:'Library',exact:true});
  const pick=()=>page.getByRole('button',{name:/Import a book or audio/});
  const item=title=>page.getByRole('button',{name:new RegExp("^"+title)});
  const upload=async(name,mimeType,buffer)=>{
    const chooser=page.waitForEvent('filechooser');
    await pick().click({timeout:30000});
    await (await chooser).setFiles({name,mimeType,buffer});
  };
  const persisted=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('verbo2.marks.v1')||'{}').imports||[]);
  const goodEpub='Disposable EPUB fixture',goodPdf='Disposable PDF fixture',contents=pdf();
  try{
    await page.goto(base+'/');await library().click({timeout:30000});
    await upload('disposable.epub','application/epub+zip',epub(goodEpub));
    await item(goodEpub).waitFor({timeout:30000});
    await upload(goodPdf+'.pdf','application/pdf',contents);
    await item(goodPdf).waitFor({timeout:30000});
    await page.waitForFunction(([a,b])=>{const r=JSON.parse(localStorage.getItem('verbo2.marks.v1')||'{}').imports||[];return r.some(x=>x.title===a)&&r.some(x=>x.title===b)},[goodEpub,goodPdf]);
    const old=(await persisted()).map(x=>x.id).sort();assert.equal(old.length,2);
    await page.evaluate(()=>window.__fixtureRejectPrefix='i');
    await upload('uncommitted.pdf','application/pdf',contents);
    await page.getByText(/Could not save uncommitted\.pdf on this device/).waitFor({timeout:20000});
    assert.equal(await item('uncommitted').count(),0);
    await page.evaluate(()=>window.__fixtureRejectPrefix='x');
    await upload('image-failure.epub','application/epub+zip',epub('Rejected image fixture'));
    await page.getByText(/Could not save image-failure\.epub on this device/).waitFor({timeout:20000});
    assert.equal(await item('Rejected image fixture').count(),0);
    assert.deepEqual((await persisted()).map(x=>x.id).sort(),old);
    await page.evaluate(()=>{window.__fixtureRejectPrefix=null;window.__fixtureRejectMarks={ls:true,idb:true};});
    await upload('metadata-failure.pdf','application/pdf',contents);
    await page.getByText(/Could not confirm library registration for metadata-failure\.pdf/).waitFor({timeout:20000});
    assert.equal(await item('metadata-failure').count(),0);
    assert.deepEqual((await persisted()).map(x=>x.id).sort(),old);
    // IDB-only registration must be recovered after reload from the newer copy.
    await page.evaluate(()=>window.__fixtureRejectMarks={ls:true,idb:false});
    await upload('idb-only.pdf','application/pdf',contents);await item('idb-only').waitFor({timeout:30000});
    assert.equal((await persisted()).some(x=>x.title==='idb-only'),false);
    await page.reload();await library().click({timeout:30000});await item('idb-only').waitFor({timeout:30000});
    assert.equal(await item('metadata-failure').count(),0);
    const idbDownload=page.waitForEvent('download');await item('idb-only').click();assert.deepEqual(fs.readFileSync(await (await idbDownload).path()),contents);
    // The next import is localStorage-only. It must retain the previously
    // recovered IDB-only record along with all older entries.
    await page.evaluate(()=>window.__fixtureRejectMarks={ls:false,idb:true});
    await upload('local-only.pdf','application/pdf',contents);await item('local-only').waitFor({timeout:30000});
    const all=(await persisted()).map(x=>x.id).sort();assert.equal(all.length,4);assert.ok(old.every(x=>all.includes(x)));
    // Browser reload drops in-memory blob fallback. The existing PDF must be
    // downloadable byte for byte, and the EPUB chapter AND image must reopen.
    await page.reload();await library().click({timeout:30000});
    await item(goodPdf).waitFor({timeout:30000});
    const download=page.waitForEvent('download');
    await item(goodPdf).click();const file=await download;
    assert.deepEqual(fs.readFileSync(await file.path()),contents);
    await item('idb-only').waitFor();await item('local-only').waitFor();assert.equal(await item('metadata-failure').count(),0);
    const localDownload=page.waitForEvent('download');await item('local-only').click();assert.deepEqual(fs.readFileSync(await (await localDownload).path()),contents);
    await item(goodEpub).click();
    await page.getByText('Disposable EPUB contents persisted.',{exact:true}).waitFor({timeout:30000});
    await page.waitForFunction(()=>{const e=document.querySelector('img[alt="Fixture pixel"]');return e&&e.complete&&e.naturalWidth===1;},null,{timeout:20000});
    assert.deepEqual((await persisted()).map(x=>x.id).sort(),all);
    assert.deepEqual(errors,[],'uncaught application exceptions');
    console.log(width+'x'+height+': real EPUB with PNG and PDF imported/reopened after reload, byte-identical PDF, failed file/image and dual metadata writes rejected; localStorage-only and IDB-only registrations retained, prior records retained');
  }finally{await context.close();}
}

 // Synthetic structural imitation only: no published translation text.
function nativeBible(marker){
  const body=[[1,31],[2,25]].map(([ch,count])=>'<h1>Genesis '+ch+'</h1>'+Array.from({length:count},(_,i)=>'<p><sup>'+(i+1)+'</sup> '+marker+' chapter '+ch+' verse '+(i+1)+'.</p>').join('')).join('');
  return zip([
    ['mimetype','application/epub+zip'],
    ['META-INF/container.xml','<?xml version="1.0"?><container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container"><rootfiles><rootfile full-path="OPS/content.opf" media-type="application/oebps-package+xml"/></rootfiles></container>'],
    ['OPS/content.opf','<?xml version="1.0"?><package xmlns="http://www.idpf.org/2007/opf" unique-identifier="id" version="2.0"><metadata xmlns:dc="http://purl.org/dc/elements/1.1/"><dc:identifier id="id">urn:verbo:synthetic-native-test</dc:identifier><dc:title>Disposable native Bible fixture</dc:title><dc:creator>Test fixture author</dc:creator><dc:language>en</dc:language></metadata><manifest><item id="c1" href="chapter.xhtml" media-type="application/xhtml+xml"/></manifest><spine><itemref idref="c1"/></spine></package>'],
    ['OPS/chapter.xhtml','<?xml version="1.0"?><html xmlns="http://www.w3.org/1999/xhtml"><head><title>Disposable native Bible fixture</title></head><body>'+body+'</body></html>']
  ]);
}

module.exports={importSmoke,epub,pdf,nativeBible};
