"""Regressietest via HTTP. Vereist Playwright en Chromium; start server op 8000."""
import os
from playwright.sync_api import sync_playwright
BASE=os.environ.get('OEFENLAB_TEST_URL','http://127.0.0.1:8000/')
MOUNT='''([base,angle,turn])=>{
 const box=document.createElement('div'); document.querySelector('main').replaceChildren(box);
 window.testTask={B:{pts:{A:P(0,0),B:vmul(dv(base),4)},segs:[],rays:[],arcs:[]},fr:{x0:-7,x1:7,y0:-7,y1:7}};
 const original=Bord; Bord=function(...args){window.testBoard=original(...args);return testBoard};
 window.testOK=false;window.testFailure='';
 stepHoek(testTask,{at:'A',ref:'B',a:angle,turn:turn}).mount(box,()=>testOK=true,m=>testFailure=m);
 Bord=original;
}'''
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path=os.environ.get('CHROMIUM','/usr/bin/chromium'),args=['--no-sandbox'])
 for width,touch in [(1280,False),(390,True)]:
  page=browser.new_page(viewport={'width':width,'height':900},has_touch=touch,is_mobile=touch)
  errors=[]; external=[]; missing=[]
  page.on('pageerror',lambda e: errors.append(str(e)))
  page.on('request',lambda r: external.append(r.url) if not r.url.startswith((BASE,'data:','blob:')) else None)
  page.on('response',lambda r: missing.append(r.url) if r.status>=400 else None)
  for app in ['wiskunde/koershoekmeter.html','wiskunde/vlakke-figuren/driehoeken-tekenen.html']:
   page.goto(BASE+app)
   assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
   assert page.locator('.meter path').count()>0 or 'driehoeken' in app
  # Test de echte stap en beoordeling met alle kwadranten en beide draairichtingen.
  for base in [0,45,90,135,180,225,270,315,359]:
   for turn in [-1,1]:
    page.evaluate(MOUNT,[base,60,turn])
    page.evaluate('''([base,turn])=>{const K=testTask.B.koers; K.c=P(0,0);K.rho=base;K.line=turn===1?300:60;testTask.B.pink=vmul(dv(base-turn*60),2.6);testBoard.draw()}''',[base,turn])
    page.locator('[data-a=ok]').click()
    assert not page.evaluate('testOK'), 'gespiegeld antwoord geaccepteerd'
    page.evaluate('''([base,turn])=>{testTask.B.pink=vmul(dv(base+turn*60),2.6);testBoard.draw()}''',[base,turn])
    page.locator('[data-a=ok]').click()
    assert page.evaluate('testOK'),page.evaluate('testFailure')
  # Zonder expliciete draairichting: kies het hoogste been, ook bij 135°.
  for base in [0,45,135,180,225,315]:
   page.evaluate(MOUNT,[base,40,None])
   page.evaluate('''base=>{const turn=Math.cos(base*Math.PI/180)>0?1:-1;const K=testTask.B.koers;K.c=P(0,0);K.rho=base;K.line=turn===1?320:40;testTask.B.pink=vmul(dv(base+turn*40),2.6);testBoard.draw()}''',base)
   page.locator('[data-a=ok]').click();assert page.evaluate('testOK'),page.evaluate('testFailure')
  page.evaluate(MOUNT,[0,60,1])
  assert page.locator('.lens').evaluate('(e)=>getComputedStyle(e).display')=='none'
  page.locator('[data-a=lens]').click()
  assert page.locator('.lens').evaluate('(e)=>getComputedStyle(e).display')!='none'
  page.locator('[data-a=lens]').click()
  # Geen toetsenbordval door de magneet; 1 px en Shift 10 px.
  page.evaluate('testTask.B.koers.c=P(0,0);testBoard.draw()')
  svg=page.locator('.tbw svg');svg.focus();page.keyboard.press('ArrowRight')
  assert abs(page.evaluate('testTask.B.koers.c.x*testBoard.f.sx')-1)<1e-8
  page.keyboard.press('Shift+ArrowRight')
  assert abs(page.evaluate('testTask.B.koers.c.x*testBoard.f.sx')-11)<1e-8
  page.locator('[data-key-target]').select_option('pink');svg.focus()
  before=page.evaluate('testTask.B.pink.x');page.keyboard.press('ArrowRight')
  assert page.evaluate('testTask.B.pink.x')>before
  page.locator('[data-key-target]').select_option('lens');svg.focus()
  before=page.locator('.lens').get_attribute('transform')
  page.keyboard.press('ArrowLeft')
  assert page.locator('.lens').get_attribute('transform')!=before
  # Rode lijn verslepen bij de lijn zelf, met echte muis-/touch-events.
  page.evaluate('testTask.B.koers.c=P(0,0);testTask.B.koers.rho=90;testTask.B.koers.line=90;testBoard.draw()')
  def pos(deg,r):
   return page.evaluate('''([deg,r])=>{const f=testBoard.f,K=testTask.B.koers;const s=f.S(vadd(K.c,vmul(dv(deg),r*K.R/f.sx)));const q=f.svg.getBoundingClientRect();return {x:q.x+s.x*q.width/f.W,y:q.y+s.y*q.height/f.H}}''',[deg,r])
  start=pos(0,.6);end=pos(89,1.082)
  if touch:
   cdp=page.context.new_cdp_session(page)
   cdp.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[start]})
   cdp.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[end]})
   cdp.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
  else:
   page.mouse.move(**start);page.mouse.down();page.mouse.move(**end,steps=5);page.mouse.up()
  assert page.evaluate('testTask.B.koers.line')==0,'rode lijn klikt niet vast'
  # Midden vastklikken aan/uit en de zwarte draaiknop.
  def drag(start,end):
   if touch:
    cdp.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[start]})
    cdp.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[end]})
    cdp.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
   else:
    page.mouse.move(**start);page.mouse.down();page.mouse.move(**end,steps=5);page.mouse.up()
  page.evaluate('testTask.B.koers.c=P(1,1);testTask.B.koers.rho=90;testTask.B.koers.line=90;testBoard.draw()')
  start=pos(0,0)
  end=page.evaluate('''()=>{const f=testBoard.f,s=f.S(P(.1,.1)),r=f.svg.getBoundingClientRect();return {x:r.x+s.x*r.width/f.W,y:r.y+s.y*r.height/f.H}}''')
  drag(start,end)
  assert page.evaluate('dist(testTask.B.koers.c,P(0,0))')<1e-8
  page.locator('[data-meter-snap]').uncheck()
  drag(pos(0,0),end)
  assert page.evaluate('dist(testTask.B.koers.c,P(0,0))')>.01
  page.evaluate('testTask.B.koers.c=P(0,0);testTask.B.koers.rho=90;testTask.B.koers.line=20;testBoard.draw()')
  drag(pos(-90,184/170),pos(0,184/170))
  assert abs(page.evaluate('adiff(testTask.B.koers.rho,180)'))<.1
  assert page.evaluate('testTask.B.koers.line')==20
  page.evaluate('testTask.B.koers.rho=90;testTask.B.koers.line=0;testBoard.draw()')
  # Halve graden en samen draaien.
  page.locator('[data-l="0.5"]').click();page.locator('[data-r="-0.5"]').click()
  assert page.evaluate('testTask.B.koers.line')==.5
  assert page.evaluate('testTask.B.koers.rho')==89.5
  assert not errors,errors
  assert not external,external
  assert not missing,missing
  print(f'PASS {width}px touch={touch}: 18 oriëntaties, spiegelbeeld afwijzen, lens, toetsenbord, rode lijn slepen/vastklikken, halve graden, console/netwerk')
  page.close()
 browser.close()
