from playwright.sync_api import sync_playwright
from pathlib import Path
from datetime import datetime, timezone
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from tempfile import TemporaryDirectory
from threading import Thread
import os
import re

# Serve the real application at its production subpath, with an ephemeral
# loopback-only port; no external services or test user accounts.
ROOT = Path(__file__).resolve().parents[2]
class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *_args):
        pass

site = TemporaryDirectory()
(Path(site.name) / 'v3').symlink_to(ROOT, target_is_directory=True)
server = ThreadingHTTPServer(('127.0.0.1', 0), partial(QuietHandler, directory=site.name))
Thread(target=server.serve_forever, daemon=True).start()
URL = f'http://127.0.0.1:{server.server_port}/v3/'
FIXED_DATE = datetime(2026, 12, 21, 8, tzinfo=timezone.utc)
page_errors=[]
def rgb(v):
 nums=re.findall(r'[\d.]+',v)
 if v.startswith('#'):return tuple(int(v[i:i+2],16) for i in (1,3,5))
 return tuple(map(float,nums[:3]))
def lum(color):
 vs=[x/255 for x in rgb(color)];return sum(w*(x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4) for x,w in zip(vs,(.2126,.7152,.0722)))
def ratio(a,b):
 x,y=sorted((lum(a),lum(b)));return (y+.05)/(x+.05)
def init(b,theme='dark',width=390):
 c=b.new_context(viewport={'width':width,'height':844},timezone_id='Asia/Manila',reduced_motion='reduce',service_workers='block')
 p=c.new_page();p.set_default_timeout(12000)
 p.on('pageerror',lambda e:page_errors.append(str(e)))
 p.clock.set_fixed_time(FIXED_DATE)
 p.add_init_script(f"localStorage.setItem('verbo-theme','{theme}');localStorage.setItem('verbo-welcomed','1');")
 p.goto(URL,wait_until='domcontentloaded');p.locator('.hqx .hqc').wait_for();p.locator('.hqtab').first.wait_for();p.evaluate('document.fonts.ready')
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
 b=pw.chromium.launch(executable_path=os.environ.get('VERBO_TEST_CHROMIUM') or None)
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
 p.locator('.dvnew').wait_for()
 p.locator('.dvnew').get_by_role('button',name=re.compile('SOAP')).click()
 p.get_by_role('button',name='Use template',exact=True).click()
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
 p.locator('.hqc').get_by_role('button',name='Continue',exact=True).click()
 p.locator('.rtop').wait_for(timeout=15000)
 p.get_by_text('Nicodemus',exact=False).first.wait_for(timeout=15000)
 print('Actual service-worker cache: reload and read John 3 offline PASS',flush=True)
 c.close()
 assert not page_errors, page_errors
 b.close()
server.shutdown()
site.cleanup()
print('All browser release checks passed',flush=True)
