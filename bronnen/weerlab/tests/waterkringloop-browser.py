"""A3: variabelen, behoud, onafhankelijke processen, feedback en toegankelijkheid."""
import json, shutil, subprocess, sys, time
from pathlib import Path
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import functools, threading
from playwright.sync_api import sync_playwright, expect
ROOT=Path(__file__).resolve().parents[3]
OUT=ROOT/'overdracht/weerlab/fase-a3-1/implementatie/browser'
OUT.mkdir(parents=True,exist_ok=True)
BASE='http://127.0.0.1:8776'
errors=[];checks=[];external=[];missing=[]
# Alleen de bestaande site-favicon wordt door de testserver afgehandeld.
class Handler(SimpleHTTPRequestHandler):
 def do_GET(self):
  if self.path == '/favicon.ico': self.send_response(204); self.end_headers(); return
  return super().do_GET()
 def log_message(self,*args): pass
server=ThreadingHTTPServer(('127.0.0.1',8776),functools.partial(Handler,directory=str(ROOT/'site')))
threading.Thread(target=server.serve_forever,daemon=True).start()
try:
 time.sleep(.4)
 with sync_playwright() as pw:
  b=pw.chromium.launch(executable_path=shutil.which('chromium'))
  for width in (1280,390):
   ctx=b.new_context(viewport={'width':width,'height':900},has_touch=width==390,locale='nl-NL')
   ctx.route('**/favicon.ico',lambda r:r.fulfill(status=204,body=''))
   p=ctx.new_page();p.on('pageerror',lambda e:errors.append(str(e)))
   p.on('console',lambda m:errors.append(m.text) if m.type=='error' else None)
   p.on('request',lambda r:external.append(r.url) if not r.url.startswith(BASE) else None)
   p.on('response',lambda r:missing.append(r.url) if r.status>=400 else None)
   p.goto(BASE+'/aardrijkskunde/weerlab/?proef=landschap')
   if width==390:p.locator('[data-scenario=hoog-vochtig]').tap()
   else:p.locator('[data-scenario=hoog-vochtig]').click()
   # Temperature changes the actual shared calculation and rendered weather.
   p.locator('#kring-temperatuur').fill('25');p.locator('#kring-rv').fill('80')
   result=p.evaluate('''async()=>{
    const {simuleer}=await import('./kern/pakketje.js');
    const r=simuleer({temperatuur:25,rv:80,berghoogte:3000});
    const fmt=n=>n.toLocaleString('nl-NL',{maximumFractionDigits:2});
    return {expected:fmt(r.samenvatting.regenTotaal),text:document.querySelector('#illustratie-waarden').textContent,
     rendered:[...document.querySelectorAll('[data-weerasset]:not([data-weerasset=wolk])')].map(e=>[+e.dataset.x,e.dataset.weerasset]),
     expectedWeather:r.punten.filter(p=>p.regen>0).map(p=>[p.x,p.T<=0?'sneeuw':'regen'])};}''')
   assert result['expected']+' g/kg' in result['text'],result
   assert result['rendered']==result['expectedWeather'],result
   state=p.locator('#illustratie-waarden').inner_text()
   # Selecting tabs and information levels must never replace the current input.
   for tab in ('uitleg','oefenen','vrij','uitleg'):
    p.locator('#tab-'+tab).click()
    assert p.locator('#illustratie-waarden').inner_text()==state
    expect(p.locator('#kring-temperatuur')).to_have_value('25')
    expect(p.locator('#kring-rv')).to_have_value('80')
   for level in ('eenvoudig','basis','verbanden','verdieping'):
    p.locator('#informatieniveau').select_option(level)
    assert p.locator('#illustratie-waarden').inner_text()==state
   p.screenshot(path=str(OUT/f'uitleg-{width}.png'),full_page=True)
   checks.append(f'{width}: invoer rekent door, weer exact gelijk aan kern, vier informatieniveaus en tabbehoud')
   p.locator('#waterprocessen summary').click()
   # Start has just one arrow group enabled, no labels.
   expect(p.locator('#scene [data-proces][visibility=visible]')).to_have_count(1)
   expect(p.locator('#scene [data-proceslabel]')).to_have_count(0)
   ids=['verdamping','condensatie','neerslag','afstroming','infiltratie','grondwater','transpiratie']
   for id in ids:
    p.locator(f'[data-pijl={id}]').set_checked(True)
    expect(p.locator(f'#scene [data-proces={id}]')).to_have_attribute('visibility','visible')
    p.locator(f'[data-label={id}]').set_checked(True)
    expect(p.locator(f'#scene [data-proceslabel={id}]')).to_have_count(1)
    p.locator(f'[data-pijl={id}]').set_checked(False)
    expect(p.locator(f'#scene [data-proceslabel={id}]')).to_have_count(1)
    expect(p.locator(f'#scene [data-proces={id}]')).to_have_attribute('visibility','hidden')
    p.locator(f'[data-label={id}]').set_checked(False)
   # Keyboard activates native controls, arrow keys change range input.
   c=p.locator('[data-pijl=verdamping]');c.focus();p.keyboard.press('Space')
   expect(c).to_be_checked()
   p.locator('#kring-temperatuur').focus();p.keyboard.press('ArrowLeft')
   expect(p.locator('#kring-temperatuur')).to_have_value('24')
   p.locator('#kring-pauze').click()
   assert p.locator('#scene .wl-waterpijl').first.evaluate("e=>getComputedStyle(e).animationPlayState")=='paused'
   p.locator('#kring-pauze').click()
   p.locator('#modelkeuzes summary').click()
   p.locator('[data-kies=zee]').click();expect(p.locator('#info-titel')).to_have_text('Zee')
   p.locator('#info-sluit').click();expect(p.locator('#info-titel')).to_have_count(0)
   p.locator('#modelkeuzes summary').click()
   checks.append(f'{width}: alle zeven pijlen en labels onafhankelijk, toetsenbord en pauze')
   # Both wind inputs: only active origin RH enabled.
   p.locator('[data-wind=aflandig]').click()
   expect(p.locator('#kring-rv')).to_be_disabled();expect(p.locator('#kring-rvLand')).to_be_enabled()
   p.locator('#kring-rvLand').fill('95')
   p.locator('#kring-efficientie').fill('0')
   expect(p.locator('#scene [data-weerasset]:not([data-weerasset=wolk])')).to_have_count(0)
   expect(p.locator('#scene [data-weerasset=wolk]')).not_to_have_count(0)
   # Temperature boundaries and terrain fallback: no wrong artwork.
   for temperature,humidity,height in [('-10','100','3000'),('35','1','3000'),('35','100','0'),('-10','1','1500')]:
    p.locator('#kring-temperatuur').fill(temperature);p.locator('#kring-rvLand').fill(humidity);p.locator('#berg').fill(height)
    assert 'NaN' not in p.locator('#illustratie-waarden').inner_text()
    if height not in ('500','3000'):
     expect(p.locator('#scene')).to_be_visible();p.wait_for_function("document.querySelector('#scene').dataset.landschap==='klaar'");expect(p.locator('#scene [data-layer=relief] image')).to_have_attribute('data-variant',height)
   checks.append(f'{width}: aflandige vochtinvoer, efficiëntie nul, warme/koude/droge/verzadigde grens en nulberg/tussenhoogte')
   # Four meaningful exercises; hints, wrong, correct, next and retained answers.
   p.locator('[data-scenario=hoog-vochtig]').click();p.locator('#tab-oefenen').click()
   for i,correct in enumerate([0,1,2,0]):
    p.locator('#controleer').click();expect(p.locator('#oefenfeedback')).to_contain_text('Kies eerst')
    p.locator('#hint').click();expect(p.locator('#oefenfeedback')).to_contain_text('Hint')
    p.locator(f'input[name=voorspelling][value="{(correct+1)%3}"]').check()
    p.locator('#controleer').click();expect(p.locator('#oefenfeedback')).to_contain_text('Denk nog eens')
    p.locator(f'input[name=voorspelling][value="{correct}"]').check()
    p.locator('#controleer').click();expect(p.locator('#oefenfeedback')).to_contain_text('Goed verklaard')
    p.locator('#tab-vrij').click();p.locator('#tab-oefenen').click()
    expect(p.locator(f'input[name=voorspelling][value="{correct}"]')).to_be_checked()
    p.locator('#onderzoek').click();expect(p.locator('#paneel')).to_contain_text('opdrachtsituatie is ingesteld')
    p.screenshot(path=str(OUT/f'opdracht-{i+1}-{width}.png'),full_page=True)
    p.locator('#volgende-opdracht').click()
   p.locator('#opnieuw').click();expect(p.locator('input[name=voorspelling]:checked')).to_have_count(0)
   checks.append(f'{width}: vier opdrachten, hints, fout/goedfeedback, bewust instellen, antwoordbehoud en opnieuw')
   # Scenario with all process arrows; labels few at a time so not overcrowded.
   p.locator('[data-scenario=hoog-vochtig]').click()
   for id in ids:p.locator(f'[data-pijl={id}]').set_checked(True)
   for id in ids:p.locator(f'[data-label={id}]').set_checked(True)
   if width==390:p.locator('#focus').select_option('berg')
   rects=p.locator('#scene [data-proceslabel]').evaluate_all('''es=>es.map(e=>{const r=e.getBBox(),v=e.ownerSVGElement.viewBox.baseVal;return {x:r.x,y:r.y,w:r.width,h:r.height,vx:v.x,vy:v.y,vw:v.width,vh:v.height}})''')
   for r in rects:
    assert r['x']>=r['vx'] and r['y']>=r['vy'] and r['x']+r['w']<=r['vx']+r['vw'] and r['y']+r['h']<=r['vy']+r['vh'],r
   for i,r in enumerate(rects):
    for t in rects[i+1:]:assert not(r['x']<t['x']+t['w'] and r['x']+r['w']>t['x'] and r['y']<t['y']+t['h'] and r['y']+r['h']>t['y']),[r,t]
   for id in ids:p.locator(f'[data-label={id}]').set_checked(False)
   for id in ('infiltratie','grondwater'):p.locator(f'[data-label={id}]').set_checked(True)
   p.locator('#tab-vrij').click()
   if width==390:p.locator('#focus').select_option('bodem')
   p.evaluate("async()=>Promise.all([...document.querySelectorAll('#scene image')].map(e=>new Promise(resolve=>{const i=new Image();i.onload=i.onerror=resolve;i.src=e.getAttribute('href')})))")
   p.locator('#scene').screenshot(path=str(OUT/f'processen-{width}.png'))
   p.screenshot(path=str(OUT/f'vrij-processen-{width}.png'),full_page=True)
   assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
   # Keyboard tab switching includes the added exercise tab.
   p.locator('#tab-uitleg').focus();p.keyboard.press('ArrowRight')
   expect(p.locator('#tab-oefenen')).to_be_focused();expect(p.locator('#tab-oefenen')).to_have_attribute('aria-selected','true')
   ctx.close()
  ctx=b.new_context(reduced_motion='reduce',viewport={'width':390,'height':900})
  ctx.route('**/favicon.ico',lambda r:r.fulfill(status=204,body=''))
  ctx.add_init_script("Object.defineProperty(window,'localStorage',{get(){throw Error('geblokkeerd')}})")
  p=ctx.new_page();p.goto(BASE+'/aardrijkskunde/weerlab/?proef=landschap')
  expect(p.locator('#status')).not_to_be_empty()
  assert p.evaluate("document.getAnimations().filter(a=>a.playState==='running').length")==0
  expect(p.locator('#tab-oefenen')).to_be_visible()
  checks.append('Geblokkeerde opslag en verminderde beweging: bruikbaar, geen actieve animaties')
  ctx.close();b.close()
 assert not errors,errors
 assert not external,external
 assert not missing,missing
 (OUT/'waterkringloop-browser.json').write_text(json.dumps({'resultaat':'geslaagd','controles':checks,'fouten':errors,'extern':external,'ontbrekend':missing},ensure_ascii=False,indent=2)+'\n')
 print('\n'.join(checks))
finally:
 server.shutdown();server.server_close()
