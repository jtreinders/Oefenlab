"""A3.1: continu hoogtebeeld, registratie, overgangen en drie schermbreedtes."""
import functools,json,shutil,threading
from pathlib import Path
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from playwright.sync_api import sync_playwright,expect
ROOT=Path(__file__).resolve().parents[3]
OUT=ROOT/'overdracht/weerlab/fase-a3-1/implementatie/browser'
OUT.mkdir(parents=True,exist_ok=True)
BASE='http://127.0.0.1:8779'
class Handler(SimpleHTTPRequestHandler):
 def do_GET(self):
  if self.path=='/favicon.ico':self.send_response(204);self.end_headers();return
  return super().do_GET()
 def log_message(self,*args):pass
server=ThreadingHTTPServer(('127.0.0.1',8779),functools.partial(Handler,directory=str(ROOT/'site')))
threading.Thread(target=server.serve_forever,daemon=True).start()
checks=[];errors=[];external=[];missing=[]
def klaar(p):
 p.wait_for_function("document.querySelector('#scene').dataset.landschap==='klaar'")
 p.evaluate("async()=>Promise.all([...document.querySelectorAll('#scene image')].map(e=>new Promise(r=>{let i=new Image;i.onload=i.onerror=r;i.src=e.getAttribute('href')})))")
try:
 with sync_playwright() as pw:
  b=pw.chromium.launch(executable_path=shutil.which('chromium'))
  for width in (1280,768,390):
   ctx=b.new_context(viewport={'width':width,'height':900},has_touch=width==390,locale='nl-NL')
   p=ctx.new_page();p.on('pageerror',lambda e:errors.append(str(e)))
   p.on('console',lambda m:errors.append(m.text) if m.type=='error' else None)
   p.on('request',lambda r:external.append(r.url) if not r.url.startswith(BASE) else None)
   p.on('response',lambda r:missing.append(r.url) if r.status>=400 else None)
   p.goto(BASE+'/aardrijkskunde/weerlab/?proef=landschap')
   for scenario in ('laag-droog','hoog-vochtig'):
    p.locator(f'[data-scenario={scenario}]').click();klaar(p)
    p.locator('#scene').screenshot(path=str(OUT/f'a31-{scenario}-{width}.png'))
    p.screenshot(path=str(OUT/f'a31-pagina-{scenario}-{width}.png'),full_page=True)
   p.locator('#begroeiing-info summary').click();expect(p.locator('#begroeiing-info')).to_contain_text('naaldbos')
   assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
   p.locator('#begroeiing-info summary').click()
   p.locator('#laagkeuzes summary').click()
   p.locator('[data-illustratielaag=kust]').uncheck();expect(p.locator('#scene [data-layer=kust]')).to_have_attribute('visibility','hidden')
   p.locator('[data-illustratielaag=kust]').check()
   p.locator('#laagkeuzes summary').click()
   # Berekende beeldpunten behouden hun x/z-identiteit, ook na windomkering.
   for wind in ('aanlandig','aflandig'):
    p.locator(f'button[data-wind={wind}]').click()
    assert p.evaluate('''async()=>{
     const {modelPunt}=await import('./beeld/relief.js');
     return [...document.querySelectorAll('#scene [data-weerasset]')].every(e=>{
      const q=modelPunt({x:+e.dataset.x,z:+e.dataset.z});
      return Math.abs(+e.getAttribute('x')+ +e.getAttribute('width')/2-q.x)<.001;
     });}''')
   p.locator('button[data-wind=aanlandig]').click()
   for h in ('0','100','1200','1500','2900','3000'):
    p.locator('#berg').fill(h);klaar(p)
    expect(p.locator('#scene')).to_be_visible()
    expect(p.locator('#scene [data-layer=relief] image')).to_have_attribute('data-variant',h)
    assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
    if h in ('0','1500'):p.locator('#scene').screenshot(path=str(OUT/f'a31-hoogte-{h}-{width}.png'))
   # Snelle invoerwissels mogen geen oude hoogte over de nieuwe toestand zetten.
   p.locator('#berg').fill('700');p.locator('#berg').fill('2200');p.locator('#berg').fill('3000');klaar(p)
   expect(p.locator('#scene [data-layer=vegetatie] image')).to_have_attribute('data-variant','3000')
   # Weer/RV/wind vervangen de statische landschaplaag niet.
   p.evaluate("window.bewaard=document.querySelector('#scene [data-layer=relief] image')")
   p.locator('#kring-temperatuur').fill('25');p.locator('#kring-rv').fill('80')
   assert p.evaluate("bewaard===document.querySelector('#scene [data-layer=relief] image')")
   # Pauze stopt pijlen en nieuwe laagovergangen; droogte verwijdert regen direct.
   p.locator('#kring-pauze').click();p.locator('#kring-rv').fill('1')
   expect(p.locator('#scene [data-weerasset]')).to_have_count(0)
   assert p.evaluate("document.getAnimations().filter(a=>a.playState==='running').length")==0
   p.locator('#kring-pauze').click()
   if width==390:
    p.locator('[data-scenario=hoog-vochtig]').click();klaar(p)
    for focus in ('kust','dal','berg','bodem'):
     p.locator('#focus').select_option(focus);p.locator('#scene').screenshot(path=str(OUT/f'a31-focus-{focus}-390.png'))
   checks.append(f'{width}: screenshots, nul/laag/tussen/hoog, modelregistratie, wind, race, hergebruik, droogte en pauze')
   ctx.close()
  ctx=b.new_context(reduced_motion='reduce',viewport={'width':390,'height':900})
  p=ctx.new_page();p.goto(BASE+'/aardrijkskunde/weerlab/?proef=landschap');p.locator('[data-scenario=hoog-vochtig]').click();klaar(p)
  assert p.evaluate("document.getAnimations().filter(a=>a.playState==='running').length")==0
  ctx.close()
  ctx=b.new_context();p=ctx.new_page()
  p.route('**/beeld/assets/relief-gematigd.webp',lambda r:r.abort())
  p.goto(BASE+'/aardrijkskunde/weerlab/?proef=landschap')
  expect(p.locator('#illustratie-status')).to_contain_text('kon niet worden getekend')
  expect(p.locator('#landschap')).to_be_visible();expect(p.locator('#status')).not_to_be_empty()
  ctx.close();b.close()
 assert not errors,errors
 assert not external,external
 assert not missing,missing
 checks.append('Reduced motion zonder actieve animaties; ontbrekend reliëf geeft bruikbare modeldoorsnede')
 (OUT/'a31-resultaten.json').write_text(json.dumps(dict(resultaat='geslaagd',controles=checks,fouten=errors,extern=external,ontbrekend=missing),ensure_ascii=False,indent=2)+'\n')
 print('\n'.join(checks))
finally:
 server.shutdown();server.server_close()
