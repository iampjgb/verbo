"""Lists open the bottom drawer first: the list stays put behind it, Back closes it, and its button opens the page.
All looks: `python drawers.py`. A share of them, for running side by side: `python drawers.py 1/2` and `python drawers.py 2/2`."""
import json
import re
import sys
from testsite import URL, FIXED_DATE, page_errors

LOOKS = [
    lambda b: lists(b,'paper',390),
    lambda b: lists(b,'dark',390,motion='no-preference'),
    lambda b: lists(b,'paper',1280,800),
    lambda b: lists(b,'dark',1280,800,ts=2),
    lambda b: lists(b,'white',390,ts=2),
]
drawer_errors=[]
def lists(b,theme,width,height=844,ts=1,motion='reduce'):
 c=b.new_context(viewport={'width':width,'height':height},timezone_id='Asia/Manila',reduced_motion=motion,service_workers='block')
 p=c.new_page();p.set_default_timeout(8000);p.on('pageerror',lambda e:page_errors.append(str(e)));p.clock.set_fixed_time(FIXED_DATE)
 read=json.dumps({'hl':{'John 3:16':'gold','Psalms 23:1':'gold'},'marks':{},'book':'John','ch':3,'v':1})
 p.add_init_script(f"if(!localStorage.getItem('verbo-read'))localStorage.setItem('verbo-read',{json.dumps(read)});localStorage.setItem('verbo-theme','{theme}');localStorage.setItem('verbo-welcomed','1');"+(f"localStorage.setItem('verbo-disp',JSON.stringify({{ts:{ts}}}));" if ts!=1 else ''))
 p.goto(URL,wait_until='domcontentloaded');p.locator('.hqx .hqc').wait_for();p.locator('.hqtab').first.wait_for();p.evaluate('document.fonts.ready')
 if ts!=1: assert p.evaluate("getComputedStyle(document.documentElement).getPropertyValue('--ts0').trim()")==str(ts),'large text is not on'
 dlg=p.locator('.sheet[role=dialog]:visible')
 top="e=>{let x=e;while(x&&!(x.scrollHeight>x.clientHeight+4&&/auto|scroll/.test(getComputedStyle(x).overflowY)))x=x.parentElement;return x?Math.round(x.scrollTop):0}"
 def tap(name,*a):
  # Run every list and report all that fail together.
  try: tap1(name,*a)
  except Exception as e:
   shown=[x[:400].replace('\n',' | ') for x in dlg.all_inner_texts()]
   drawer_errors.append((theme,width,ts,name));print('DRAWER FAILED',theme,width,ts,name,str(e)[:500].replace('\n',' '),'SHOWN',shown,flush=True)
   for _ in range(3):
    if not dlg.count(): break
    p.keyboard.press('Escape');p.wait_for_timeout(300)
 def tap1(name,row,title,button,says=()):
  row=row.first;row.wait_for();row.scroll_into_view_if_needed();p.wait_for_timeout(350)
  t0=row.evaluate(top);y0=round(row.bounding_box()['y']);h=p.evaluate('location.href');row.click()
  d=dlg.filter(has_text=title).first;d.wait_for()
  if motion!='reduce': # in Search the tapped row itself grows into the drawer
   an=d.evaluate("e=>[getComputedStyle(e).animationName,getComputedStyle(e).animationDuration]");assert an==['vbrise','0.32s'] or name[:6]=='search' and an[0]=='none',(name,an);p.wait_for_timeout(500)
  for t in says: d.get_by_text(re.compile(t)).first.wait_for()
  p.wait_for_timeout(250)
  if name=='concordance': assert d.locator('.pvhit').first.evaluate("e=>[e,...e.parentElement.querySelectorAll('.sc-interp')].every(x=>getComputedStyle(x).display==='inline')")
  assert dlg.count()==1,(name,'more than one drawer')
  box=d.bounding_box();vw=p.viewport_size['width'];vh=p.viewport_size['height']
  assert abs(box['y']+box['height']-vh)<3,(name,box);assert box['y']>vh*.08,(name,'fills the screen',box);assert box['width']<=min(vw,641),(name,box)
  assert not d.evaluate("e=>[...e.querySelectorAll('.sbody')].some(x=>x.scrollWidth>x.clientWidth+1)"),(name,'too wide')
  go=d.get_by_role('button',name=re.compile(button)).last;go.scroll_into_view_if_needed();g=go.bounding_box();assert g['height']>=43.9 and g['y']+g['height']<=vh+1,(name,g)
  assert row.is_visible(),(name,'the list went away');assert row.evaluate(top)==t0 and abs(round(row.bounding_box()['y'])-y0)<2,(name,'the list moved')
  p.go_back();p.wait_for_function("()=>![...document.querySelectorAll('.sheet[role=dialog]')].some(e=>e.offsetHeight)");p.wait_for_timeout(200)
  assert p.evaluate('location.href')==h;assert row.is_visible(),(name,'Back left the list');assert row.evaluate(top)==t0 and abs(round(row.bounding_box()['y'])-y0)<2,(name,'the list moved after Back')
  row.click();d=dlg.filter(has_text=title).first;d.wait_for();p.wait_for_timeout(250);t0=row.evaluate(top);d.get_by_role('button',name=re.compile(button)).last.click()
  p.wait_for_function("()=>![...document.querySelectorAll('.sheet[role=dialog]')].some(e=>e.offsetHeight&&e.className==='sheet')");p.wait_for_timeout(300)
  p.go_back();dlg.filter(has_text=title).first.wait_for();p.wait_for_timeout(200);dlg.get_by_role('button',name='Close',exact=True).last.click()
  row.wait_for();p.wait_for_timeout(300);t1=row.evaluate(top);assert abs(t1-t0)<=60,(name,'the list lost its place',t0,t1)
  print('DRAWER',theme,width,ts,name,'scroll',t0,flush=True)
 def lib(start):
  for _ in range(6):
   if p.locator('.page:visible').count()==0: break
   p.locator('.page:visible').last.get_by_role('button',name=re.compile('^Back')).first.click();p.wait_for_timeout(400)
  p.get_by_role('navigation',name='Main').last.get_by_role('button',name='Library',exact=True).click();p.wait_for_timeout(300)
  p.get_by_role('button',name=re.compile(start)).last.click();p.wait_for_timeout(400)
 pg=lambda:p.locator('.page:visible').last
 lib('^People and places');tap('people',pg().locator('.tpaz').filter(has_text='Abigail'),'Abigail','^Open full profile$')
 tap('well known',pg().locator('.ppf').filter(has_text='David'),'David','^Open full profile$')
 tap('a person with a short article',pg().locator('.tpaz').filter(has_text='signatory to the covenant document of Nehemiah').first,'Abijah','^Open full profile$')
 pg().get_by_role('button',name='Places',exact=True).click();tap('places',pg().locator('.tpaz').nth(5),'Place','^Open (full )?profile$')
 lib('^Events');tap('events',pg().locator('.evr').filter(has_text='Cain kills Abel'),'Cain kills Abel','^Open full page$',('^about 3875 BC$','^Eden$','First verse','^Genesis 4:1$','And Adam had relations'))
 lib('^Things');tap('things',pg().locator('.throw').filter(has_text='Anchor'),'Anchor','^Open full page$',('Key verses|In John',))
 lib('^Topics')
 pg().get_by_role('button',name='A to Z',exact=True).click();tap('topics',pg().locator('.tpaz').filter(has_text='Abandonment'),'Abandonment','^Open full topic$',('deliberately abandon him','Jeremiah 2:13 . 7 more'))
 tap('a topic that points on',pg().locator('.tpaz').filter(has_text='Abarim'),'Abarim','^Open full topic$',('^See$',))
 lib('^Maps and journeys');tap('maps',pg().locator('.atrow').filter(has_text='Abraham’s journeys'),'Abraham’s journeys','^Open map$',('^9 stops$','^Haran$','^Genesis 11:31$'))
 pg().get_by_role('button',name='Journeys',exact=True).click();tap('journeys',pg().locator('.atrow').nth(2),'step','^Open map$')
 lib('^Most used words');tap('most used words',pg().locator('.twr').nth(2),'king','^See all 44 books$',('^2,381 times','^2 Kings$','^325$'))
 pg().get_by_role('button',name='Hebrew, Greek',exact=True).click();tap('Hebrew and Greek words',pg().locator('.twr').nth(3),'text','^See all [0-9]+ books$',('^Most in$',))
 lib('^Concordance');tap('concordance',pg().locator('.dcmain').filter(has_text='Abba'),'Abba','^See all 3 verses$',('^Greek behind it$','^Mark 14:36$','all things are possible'))
 lib('^Highlights')
 hl=p.get_by_role('button',name=re.compile('^John 3:16 . ')).last;hl.wait_for();hl.click();d=dlg.filter(has_text='John 3:16').first;d.wait_for();d.get_by_role('button',name='Open in Bible').wait_for();p.go_back();p.wait_for_timeout(300);assert hl.is_visible() and not dlg.count();print('DRAWER',theme,width,ts,'highlights',flush=True)
 for _ in range(3):
  if not p.get_by_role('navigation',name='Main').count(): p.go_back();p.wait_for_timeout(500)
 try:
  nav=p.get_by_role('navigation',name='Main').last
  nav.get_by_role('button',name=re.compile('^Journal')).click();v=p.locator('.dvtoday .dvq:visible');v.click();dlg.get_by_role('button',name='Open in Bible').wait_for();p.go_back();p.wait_for_timeout(300);assert v.is_visible() and not dlg.count();print('DRAWER',theme,width,ts,'journal',flush=True)
  nav.get_by_role('button',name='Search',exact=True).click();q=p.locator('input[type=search]:visible, [role=searchbox]:visible').first;q.fill('Nicodemus');q.press('Enter');p.wait_for_timeout(800)
  tap('search person',p.get_by_role('region',name='People').get_by_role('button',name=re.compile('^Joseph .of Arimathea')),'Joseph (of Arimathea)','^Open full profile$')
  tap('search event',p.get_by_role('region',name='Events').get_by_role('button',name=re.compile('^Jesus and Nicodemus')),'Jesus and Nicodemus','^Open full page$',('^Jerusalem$',))
  assert q.input_value()=='Nicodemus'
  if theme=='paper':
   # the photo of a place fills the drawer, with its credit under it
   dlg_ev=p.get_by_role('region',name='Events').get_by_role('button',name=re.compile('^Jesus and Nicodemus'));dlg_ev.click();dlg.get_by_text('Jerusalem',exact=True).first.click()
   f=p.locator('.lkpic.lkpl:visible');f.wait_for();fb=f.bounding_box();im=f.locator('img').bounding_box();cap=f.locator('figcaption').bounding_box()
   assert abs(fb['width']-im['width'])<2 and cap['y']>=im['y']+im['height'],(fb,im,cap);assert f.evaluate("e=>getComputedStyle(e).backgroundColor")=='rgba(0, 0, 0, 0)'
   p.go_back();p.wait_for_timeout(200);p.go_back();p.wait_for_timeout(200);assert not dlg.count()
   p.get_by_role('region',name='People').get_by_role('button',name=re.compile('^Joseph .of Arimathea')).click();dlg.get_by_role('button',name='Open full profile').last.click();p.get_by_role('button',name=re.compile('^First mention')).wait_for()
   assert not p.get_by_text('1 Samuel 1:19',exact=True).count(),'Joseph of Arimathea still has a verse about Ramah';print('Place photo and key verse are right',flush=True)
 except Exception as e: drawer_errors.append((theme,width,ts,'journal, search or photo'));print('DRAWER FAILED',theme,width,ts,'journal, search or photo',str(e)[:900].replace('\n',' '),p.locator('button:visible').evaluate_all('l=>l.slice(0,25).map(b=>b.getAttribute("aria-label")||b.textContent)'),flush=True)
 c.close()

def run(b,part=1,of=1):
 """Every look belongs to exactly one share, so a new look is always tested."""
 mine=[f for i,f in enumerate(LOOKS) if i%of==part-1];assert mine,(part,of)
 for f in mine: f(b)
 assert not drawer_errors,drawer_errors
 print(f'Drawers: {len(mine)} of {len(LOOKS)} looks passed',flush=True)

if __name__=='__main__':
 from playwright.sync_api import sync_playwright
 from testsite import launch, finish
 part,of=map(int,(sys.argv[1] if len(sys.argv)>1 else '1/1').split('/'));assert 1<=part<=of
 with sync_playwright() as pw:
  b=launch(pw);run(b,part,of);finish(b)
