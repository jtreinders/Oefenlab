"""A2: echte integratie, gedeelde modeluitkomst, screenshots en foutpaden."""
import json, shutil, subprocess, sys, time
from pathlib import Path
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import functools, threading
from playwright.sync_api import sync_playwright, expect
ROOT = Path(__file__).resolve().parents[3]
OUT = ROOT / 'overdracht/weerlab/fase-a3-1/implementatie/browser'
OUT.mkdir(parents=True, exist_ok=True)
BASE = 'http://127.0.0.1:8773'
URL = BASE + '/aardrijkskunde/weerlab/'
errors, external, missing, checks = [], [], [], []
# Alleen de bestaande site-favicon wordt door de testserver afgehandeld.
class Handler(SimpleHTTPRequestHandler):
 def do_GET(self):
  if self.path == '/favicon.ico': self.send_response(204); self.end_headers(); return
  return super().do_GET()
 def log_message(self,*args): pass
server=ThreadingHTTPServer(('127.0.0.1',8773),functools.partial(Handler,directory=str(ROOT/'site')))
threading.Thread(target=server.serve_forever,daemon=True).start()
try:
 time.sleep(.4)
 with sync_playwright() as pw:
  b = pw.chromium.launch(executable_path=shutil.which('chromium'))
  for width in (1280,768,390):
   ctx = b.new_context(viewport={'width':width,'height':900},has_touch=width==390,locale='nl-NL')
   ctx.route('**/favicon.ico',lambda route:route.fulfill(status=204,body=''))
   p = ctx.new_page()
   p.on('console',lambda m: errors.append({'tekst':m.text,'locatie':m.location}) if m.type=='error' else None)
   p.on('pageerror',lambda e: errors.append(str(e)))
   p.on('request',lambda r: external.append(r.url) if not r.url.startswith(BASE) else None)
   # The existing site has no favicon. Ignore only the automatic favicon request.
   p.on('response',lambda r: missing.append(r.url) if r.status>=400 and not r.url.endswith('/favicon.ico') else None)
   p.goto(URL)
   expect(p.locator('#status')).not_to_be_empty()
   expect(p.locator('#proef')).to_be_hidden()
   p.locator('#tab-vrij').click(); p.locator('#berg').fill('2200')
   stored = p.evaluate("localStorage.getItem('weerlab_v1')")
   if width != 768: p.screenshot(path=str(OUT/f'oud-{width}.png'),full_page=True)
   p.goto(URL+'?proef=landschap')
   expect(p.locator('#proef')).to_be_visible()
   for name in ('laag-droog','hoog-droog','laag-vochtig','hoog-vochtig'):
    p.locator(f'[data-scenario="{name}"]').click()
    expect(p.locator(f'[data-scenario="{name}"]')).to_have_attribute('aria-pressed','true')
    p.wait_for_function("Array.from(document.querySelectorAll('#scene image')).every(i=>!!i.getAttribute('href'))")
    p.wait_for_function("document.querySelector('#scene').dataset.landschap==='klaar'")
    # Compare the rendered weather anchor sets directly with the unchanged model.
    result = p.evaluate('''async () => {
      const {simuleer}=await import('./kern/pakketje.js');
      const {adapteer}=await import('./beeld/modeladapter.js');
      const active=document.querySelector('[data-scenario][aria-pressed="true"]').dataset.scenario;
      const m=adapteer(simuleer({berghoogte:active.startsWith('laag')?500:3000,rv:active.endsWith('droog')?10:95}));
      const actual=Array.from(document.querySelectorAll('#scene [data-weerasset]')).filter(e=>e.dataset.weerasset!=='wolk').map(e=>[+e.dataset.x,e.dataset.weerasset]);
      const expected=m.punten.filter(p=>p.neerslag).map(p=>[p.x,p.neerslag]);
      return {actual,expected,clouds:document.querySelectorAll('#scene [data-weerasset="wolk"]').length,hasCloud:m.punten.some(p=>p.wolk),cloudAnchors:Array.from(document.querySelectorAll('#scene [data-weerasset="wolk"]')).map(e=>+e.dataset.x),expectedCloudAnchors:m.punten.filter(p=>p.wolk).filter((p,i,ps)=>i===0||i===ps.length-1||i%16===0).map(p=>p.x),text:document.querySelector('#illustratie-waarden').textContent};
    }''')
    assert result['actual']==result['expected'],result
    assert bool(result['clouds'])==result['hasCloud'],result
    assert result['cloudAnchors']==result['expectedCloudAnchors'],result
    expect(p.locator('#modelweergave')).not_to_have_attribute('open','')
    p.locator('#modelweergave summary').click()
    expect(p.locator('#landschap')).to_be_visible()
    p.locator('#modelweergave summary').click()
    assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
    height='500' if name.startswith('laag') else '3000'
    for layer in ('relief','water','vegetatie'):
     expect(p.locator(f'#scene [data-layer="{layer}"] image')).to_have_attribute('data-variant',height)
    # Wait for raster decode before capturing.
    p.evaluate("async()=>Promise.all([...document.querySelectorAll('#scene image')].map(e=>new Promise(resolve=>{const i=new Image();i.onload=i.onerror=resolve;i.src=e.getAttribute('href')})))")
    if width!=768:
     p.screenshot(path=str(OUT/f'{name}-{width}.png'),full_page=True)
     p.locator('#scene').screenshot(path=str(OUT/f'scene-{name}-{width}.png'))
    checks.append(f'{width}: {name}, modelankers, varianten, geen overloop')
   # Moisture changes must not alter landscape assets.
   p.locator('[data-scenario="hoog-droog"]').click()
   dry=p.locator('#scene g:not([data-layer="weer"]) image').evaluate_all('(es)=>es.map(e=>e.getAttribute("href"))')
   p.locator('[data-scenario="hoog-vochtig"]').click()
   assert dry==p.locator('#scene g:not([data-layer="weer"]) image').evaluate_all('(es)=>es.map(e=>e.getAttribute("href"))')
   p.locator('#laagkeuzes summary').click()
   for layer in ('lucht','zee','relief','water','vegetatie','bodem','weer','processen'):
    c=p.locator(f'[data-illustratielaag="{layer}"]');c.set_checked(False)
    expect(p.locator(f'#scene [data-layer="{layer}"]')).to_have_attribute('visibility','hidden')
    c.set_checked(True)
   if width==390: p.screenshot(path=str(OUT/'lagen-open-390.png'),full_page=True)
   if not p.locator('#modelkeuzes').get_attribute('open') == '': p.locator('#modelkeuzes summary').click()
   p.locator('[data-laag="wolken"]').click()
   expect(p.locator('#scene [data-layer="weer"]')).to_have_attribute('visibility','hidden')
   p.locator('[data-laag="wolken"]').click()
   if width==390: p.screenshot(path=str(OUT/'modelbediening-open-390.png'),full_page=True)
   p.locator('[data-wind="aflandig"]').click()
   expect(p.locator('#status')).to_contain_text('landkant')
   p.locator('#berg').fill('1500');expect(p.locator('#scene')).to_be_visible()
   expect(p.locator('#illustratie-status')).to_contain_text('schematisch')
   p.wait_for_function("document.querySelector('#scene').dataset.landschap==='klaar'")
   p.locator('[data-scenario="hoog-vochtig"]').focus();p.keyboard.press('Enter')
   expect(p.locator('#scene')).to_be_visible()
   if width==390:
    for focus in ('kust','dal','berg','bodem'):
     p.locator('#focus').select_option(focus)
     p.screenshot(path=str(OUT/f'focus-{focus}-390.png'),full_page=True)
   p.locator('#tab-uitleg').click()
   expect(p.locator('#scene')).to_be_visible()
   expect(p.locator('#paneel')).to_contain_text('Water blijft onderweg')
   p.locator('#tab-vrij').click()
   assert p.evaluate("localStorage.getItem('weerlab_v1')")==stored
   p.goto(URL);expect(p.locator('#berg-uit')).to_have_text('2200 m')
   checks.append(f'{width}: lagen, wind, tussenhoogte, toetsenbord, uitleg en gewone instellingen behouden')
   ctx.close()
  # No storage, reduced motion, missing raster fallback, all without model failure.
  ctx=b.new_context(reduced_motion='reduce')
  ctx.add_init_script("Object.defineProperty(window,'localStorage',{get(){throw Error('geblokkeerd')}})")
  p=ctx.new_page();p.on('pageerror',lambda e:errors.append(str(e)))
  p.route('**/beeld/assets/sneeuw.webp',lambda route:route.abort())
  p.goto(URL+'?proef=landschap');p.locator('[data-scenario="hoog-vochtig"]').click()
  expect(p.locator('#illustratie-status')).to_contain_text('weerillustratie ontbreekt')
  assert p.locator('#scene .wl-weer-terugval').count()>0
  assert p.evaluate("document.getAnimations().filter(a=>a.playState==='running').length")==0
  expect(p.locator('#status')).not_to_be_empty()
  checks.append('Geblokkeerde opslag, reduced motion en ontbrekende sneeuw: model blijft bruikbaar')
  ctx.close();b.close()
 assert not errors,errors
 assert not external,external
 assert not missing,missing
 (OUT/'browser-resultaten.json').write_text(json.dumps({'resultaat':'geslaagd','controles':checks,'fouten':errors,'extern':external,'ontbrekend':missing},ensure_ascii=False,indent=2)+'\n')
 print('\n'.join(checks))
finally:
 server.shutdown();server.server_close()
