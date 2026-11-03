"""Chromium-regressies. Touch en pen zijn emulatie, geen fysieke apparaatproef."""
import argparse, functools, http.server, threading
from pathlib import Path
from playwright.sync_api import sync_playwright
p=argparse.ArgumentParser();p.add_argument('--url',default=None);p.add_argument('--browser',default='/usr/bin/chromium');args=p.parse_args()
if not args.url:
 class Quiet(http.server.SimpleHTTPRequestHandler):
  def log_message(self,*args):pass
 server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(Path(__file__).resolve().parents[3]/'site')))
 threading.Thread(target=server.serve_forever,daemon=True).start();args.url=f'http://127.0.0.1:{server.server_port}'
errors=[];missing=[];external=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=args.browser,args=['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
 def open_page(width,touch=False,**opts):
  ctx=b.new_context(viewport={'width':width,'height':1000},has_touch=touch,locale='nl-NL',**opts);page=ctx.new_page()
  page.on('pageerror',lambda e:errors.append(str(e)))
  page.on('console',lambda m:errors.append(m.text) if m.type=='error' else None)
  page.on('response',lambda r:missing.append(r.url) if r.status>=400 else None)
  page.on('request',lambda r:external.append(r.url) if not r.url.startswith((args.url,'data:','blob:','about:')) else None)
  page.goto(args.url+'/natuurkunde/hefbomen-katrollen.html');page.wait_for_function('window.Hefbomen && window.OefenlabRuimte');return ctx,page
 def state(page):return page.evaluate('Hefbomen.getState()')
 def free(page,topic):page.evaluate('(t)=>{Hefbomen.select(t);Hefbomen.mode("free")}',topic)
 def fill(page,selector,value):page.locator(selector).fill(str(value));page.locator(selector).dispatch_event('input')
 def svg_xy(page,x,y):return page.locator('#scene').evaluate('(el,p)=>{const pt=el.createSVGPoint();pt.x=p[0];pt.y=p[1];const s=pt.matrixTransform(el.getScreenCTM());return [s.x,s.y]}',[x,y])
 def drag(page,start,end,touch=False):
  if touch:
   c=page.context.new_cdp_session(page);c.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':start[0],'y':start[1]}]})
   for i in range(1,9):c.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':start[0]+(end[0]-start[0])*i/8,'y':start[1]+(end[1]-start[1])*i/8}]})
   c.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]});c.detach()
  else:page.mouse.move(*start);page.mouse.down();page.mouse.move(*end,steps=8);page.mouse.up()
 for width in [390,768,1280,1920]:
  touch=width<=768;ctx,page=open_page(width,touch)
  for topic in range(6):
   for mode in ['explain','practice','free']:
    page.evaluate('(p)=>{Hefbomen.select(p[0]);Hefbomen.mode(p[1])}',[topic,mode]);assert page.evaluate('document.documentElement.scrollWidth')<=width+2,(width,topic,mode)
  free(page,2);page.locator('#scene').scroll_into_view_if_needed();page.locator('.drawingViewport').evaluate('(el)=>el.scrollLeft=80')
  page.screenshot(path=f'/tmp/hefbomen-before-{width}.png',full_page=True)
  drag(page,svg_xy(page,200,277),svg_xy(page,250,277),touch)
  assert abs(state(page)['c']['weights'][0]['x']-.75)<.051,(width,state(page)['c']['weights'])
  page.locator('[data-weight="1"]').focus();page.keyboard.press('ArrowRight');assert abs(state(page)['c']['weights'][0]['x']-.8)<.051
  page.keyboard.press('Delete');assert len(state(page)['c']['weights'])==1
  page.select_option('#newMass','5');page.click('#addWeight');assert len(state(page)['c']['weights'])==2
  fill(page,'#pivot',1);assert state(page)['c']['pivot']==1
  page.select_option('#labMode','predict');page.click('#animate');assert not state(page)['motion']['running']
  page.select_option('#prediction','rechtsom');page.click('#animate');assert state(page)['c']['revealed'];page.click('#resetMotion')
  free(page,5);page.locator('#scene').scroll_into_view_if_needed();page.locator('.drawingViewport').evaluate('(el)=>el.scrollLeft=300')
  g=page.evaluate('Hefbomen.model.pulleyGeometry("two",0)');page.screenshot(path=f'/tmp/rope-before-{width}.png',full_page=True);drag(page,svg_xy(page,g['free']['x'],g['free']['y']),svg_xy(page,g['free']['x'],g['free']['y']+50),touch)
  assert abs(state(page)['c']['pull']-.5)<.02,(width,state(page)['c']['pull'])
  page.locator('#ropeHandle').focus();page.keyboard.press('ArrowDown');assert abs(state(page)['c']['pull']-.51)<.02
  page.keyboard.press('Home');assert state(page)['c']['pull']==0
  for kind in ['fixed','loose','two','three','four','six']:
   page.select_option('#kind',kind);fill(page,'#pull',.4);page.locator('[data-view="3d"]').click()
   page.wait_for_function('OefenlabRuimte.el.dataset.ready==="true" && OefenlabRuimte.current.g.userData.n===Hefbomen.model.kinds[Hefbomen.getState().c.kind].n')
   assert not page.locator('.ol-ruimte').get_attribute('data-error');assert page.evaluate('OefenlabRuimte.renderer.info.render.calls>0')
   pair=page.evaluate('({a:Hefbomen.model.pulleyGeometry(Hefbomen.getState().c.kind,Hefbomen.getState().c.pull),b:OefenlabRuimte.current.g.userData})')
   assert abs(pair['a']['height']-pair['b']['lift'])<1e-8;assert pair['a']['segments']==pair['b']['segments'];assert pair['b']['freeEnd']==pair['b']['forceOrigin']
   before=page.evaluate('OefenlabRuimte.camera.position.toArray()');page.locator('.ol-ruimte-beeld canvas').focus();page.keyboard.press('ArrowRight');assert before!=page.evaluate('OefenlabRuimte.camera.position.toArray()')
   page.locator('[data-camera="in"]').click();page.locator('[data-view="2d"]').click()
  page.locator('summary').filter(has_text='Bouw een geldige takel').click();page.select_option('#buildMoving','2');page.uncheck('#buildRedirect');old=state(page)['c']['kind'];page.click('#buildPulley');assert state(page)['c']['kind']==old;assert '! ' in page.locator('#buildFeedback').inner_text()
  page.select_option('#buildMoving','1');page.check('#buildRedirect');page.select_option('#buildAnchor','moving');page.click('#buildPulley');assert state(page)['c']['kind']=='three'
  fill(page,'#pull',0);page.click('#animate');page.wait_for_function('Hefbomen.getState().c.pull>.02');page.click('#pauseMotion');value=state(page)['c']['pull'];page.wait_for_timeout(150);assert state(page)['c']['pull']==value;page.click('#pauseMotion');page.wait_for_function('(v)=>Hefbomen.getState().c.pull>v',arg=value)
  page.locator('[data-animatie-pauze]').click();value=state(page)['c']['pull'];page.wait_for_timeout(150);assert state(page)['c']['pull']==value;page.locator('[data-animatie-pauze]').click();page.wait_for_function('(v)=>Hefbomen.getState().c.pull>v',arg=value)
  page.evaluate('Hefbomen.select(0)');assert not state(page)['motion']['running'];page.click('#geoToggle');assert page.locator('#geo').is_visible();page.locator('#geo').focus();old=page.locator('#geo').get_attribute('transform');page.keyboard.press('ArrowRight');assert old!=page.locator('#geo').get_attribute('transform')
  # New assessed interaction, numerical alternative and preserved state across views.
  page.evaluate('Hefbomen.select(2);Hefbomen.mode("practice");Hefbomen.vrijOefenen()')
  page.select_option('#level','independent')
  for _ in range(6):page.click('#newTask')
  page.click('#check');assert not state(page)['solved']
  field=page.locator('[data-numeric="practiceValue"]');field.fill(str(state(page)['task']['answer']));field.press('Tab')
  page.locator('[data-view="3d"]').click();page.wait_for_function('OefenlabRuimte.el.dataset.ready==="true"')
  page.locator('[data-view="2d"]').click();page.click('#check');assert state(page)['solved']
  assert state(page)['stats']['2']['corrected']==1
  page.reload();assert state(page)['stats']['2']['corrected']==1
  assert page.evaluate('document.documentElement.scrollWidth')<=width+2
  page.screenshot(path=f'/tmp/hefbomen-{width}.png',full_page=True)
  print(f'PASS {width}px: '+('touch-emulatie' if touch else 'muis')+', toetsenbord, zes 3D-takels, camera, pauze/hervatten, bouwvalidatie en geodriehoek',flush=True);ctx.close()
 ctx,page=open_page(1280,reduced_motion='reduce');free(page,5);page.click('#animate');assert state(page)['c']['pull']==1 and not state(page)['motion']['running']
 page.evaluate('Hefbomen.mode("practice");Hefbomen.vrijOefenen()');page.click('#solution');saved=page.evaluate('localStorage.getItem("hefbomen_progress")');page.reload();assert page.evaluate('localStorage.getItem("hefbomen_progress")')==saved;ctx.close()
 ctx=b.new_context();page=ctx.new_page();page.on('pageerror',lambda e:errors.append(str(e)));page.add_init_script('Object.defineProperty(window,"localStorage",{get(){throw Error("blocked")}})');page.goto(args.url+'/natuurkunde/hefbomen-katrollen.html');page.wait_for_function('window.Hefbomen');page.evaluate('Hefbomen.mode("practice");Hefbomen.vrijOefenen()');page.click('#solution');assert state(page)['stats']['0']['done']==1;ctx.close();b.close()
assert not errors,errors
assert not missing,missing
assert not external,external
print('PASS verminderde beweging, voortgang na herladen, geblokkeerde opslag; geen JS-fouten, 404 of externe verzoeken')
print('LET OP: fysieke touch- en pentest nog nodig.')
