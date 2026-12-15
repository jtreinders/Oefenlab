"""A4a: expliciet gevraagde browsercontrole en screenshots, alleen eigen uitvoermap."""
import functools,json,shutil,threading
from pathlib import Path
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from playwright.sync_api import sync_playwright,expect
ROOT=Path(__file__).resolve().parents[3];OUT=ROOT/'overdracht/weerlab/fase-a4a/screenshots';OUT.mkdir(parents=True,exist_ok=True)
BASE='http://127.0.0.1:8781'
class Handler(SimpleHTTPRequestHandler):
 def do_GET(self):
  if self.path=='/favicon.ico':self.send_response(204);self.end_headers();return
  super().do_GET()
 def log_message(self,*args):pass
server=ThreadingHTTPServer(('127.0.0.1',8781),functools.partial(Handler,directory=str(ROOT/'site')))
threading.Thread(target=server.serve_forever,daemon=True).start()
errors=[];missing=[];external=[];checks=[]
try:
 with sync_playwright() as pw:
  b=pw.chromium.launch(executable_path=shutil.which('chromium'),args=['--no-sandbox'])
  for width in [1280,768,390]:
   ctx=b.new_context(viewport={'width':width,'height':1000},has_touch=True,locale='nl-NL',reduced_motion='reduce')
   ctx.add_init_script("Object.defineProperty(window,'localStorage',{get(){throw new Error('blocked')}})")
   p=ctx.new_page();p.on('pageerror',lambda e:errors.append(str(e)));p.on('console',lambda m:errors.append(m.text) if m.type=='error' else None)
   p.on('response',lambda r:missing.append(r.url) if r.status>=400 else None)
   p.on('request',lambda r:external.append(r.url) if not r.url.startswith(BASE) else None)
   p.goto(BASE+'/aardrijkskunde/weerlab/wereld.html');expect(p.locator('#wereldkaart svg')).to_be_visible()
   p.evaluate('document.fonts.ready');p.wait_for_function("[...document.querySelectorAll('#wereldkaart image')].length===2")
   p.screenshot(path=str(OUT/f'wereld-{width}.png'),full_page=True)
   assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
   for id,name in [('amazone','Amazonegebied'),('sahara','Sahara'),('griekenland','Griekenland'),('canada','Binnenland van Canada'),('groenland','Groenland')]:
    p.locator(f'[data-kies-locatie={id}]').tap();expect(p.locator('#locatie-info h2')).to_have_text(name)
    expect(p.locator(f'[data-location={id}]')).to_have_attribute('aria-pressed','true')
    p.locator('#locatie-info .atlas-actie').click();expect(p.locator('#regio-route')).to_be_visible();expect(p.locator('#wereld-route')).to_be_hidden()
    expect(p.locator('#regio-route')).to_contain_text('geen simulatie')
    p.locator('#regio-route > a').click();expect(p.locator('#wereld-route')).to_be_visible()
   # Elke laag onafhankelijk, alle acht combinaties; kaart- en geselecteerde toestand behouden.
   for mask in range(8):
    for i,layer in enumerate(['klimaat','wind','regen']):
     on=bool(mask&(1<<i));p.locator(f'[data-layer={layer}]').set_checked(on)
     expect(p.locator(f'[data-map-layer={layer}]')).to_have_attribute('visibility','visible' if on else 'hidden')
    if mask in [2,4,7]:p.screenshot(path=str(OUT/f'lagen-{mask}-{width}.png'),full_page=True)
   p.locator('[data-layer=klimaat]').check();p.locator('[data-layer=wind]').uncheck();p.locator('[data-layer=regen]').uncheck()
   for _ in range(3):p.locator('[data-map=in]').click()
   assert 'ingezoomd' in p.locator('#zoom-status').inner_text()
   old=p.locator('#wereldkaart svg').get_attribute('viewBox');p.locator('#wereldkaart svg').focus();p.keyboard.press('ArrowRight');assert old!=p.locator('#wereldkaart svg').get_attribute('viewBox')
   p.keyboard.press('Home');expect(p.locator('#zoom-status')).to_have_text('Wereldbeeld')
   # Echte toetsenbordselectie op marker, geen vervanging door programmatische click.
   p.locator('[data-location=sahara]').focus();p.keyboard.press('Enter');expect(p.locator('#locatie-info h2')).to_have_text('Sahara')
   assert p.locator('[data-location=sahara] rect').bounding_box()['width']>=43
   # Slepen met muis en twee-aanraakpunten via Chromium touchprotocol.
   p.locator('[data-map=in]').click();svg=p.locator('#wereldkaart svg');svg.scroll_into_view_if_needed();box=svg.bounding_box();x=box['x']+box['width']*.5;y=box['y']+box['height']*.7
   before=svg.get_attribute('viewBox');p.mouse.move(x,y);p.mouse.down();p.mouse.move(x-50,y-20,steps=5);p.mouse.up();assert before!=svg.get_attribute('viewBox')
   cdp=ctx.new_cdp_session(p)
   def touch(kind,points):cdp.send('Input.dispatchTouchEvent',{'type':kind,'touchPoints':[{'x':a,'y':b,'id':i} for i,(a,b) in enumerate(points)]})
   # Na de klik op Hele wereld kan de pagina verschoven zijn (lab-kop staat erboven): meet de kaart opnieuw.
   p.locator('[data-map=reset]').click();svg.scroll_into_view_if_needed();box=svg.bounding_box();x=box['x']+box['width']*.5;y=box['y']+box['height']*.7
   before=svg.get_attribute('viewBox');touch('touchStart',[(x-30,y),(x+30,y)]);touch('touchMove',[(x-65,y),(x+65,y)]);touch('touchEnd',[]);assert before!=svg.get_attribute('viewBox')
   p.locator('[data-map=reset]').click()
   p.locator('[data-tab=oefenen]').click()
   answers={'basis':[0,1],'gevorderd':[2,0],'verdieping':[1,2]}
   for level,goods in answers.items():
    p.locator('#atlas-niveau').select_option(level)
    for good in goods:
     p.locator('#atlas-controleer').click();expect(p.locator('#atlas-feedback')).to_contain_text('Kies eerst')
     p.locator('#atlas-antwoord').select_option(str((good+1)%3));p.locator('#atlas-controleer').click();expect(p.locator('#atlas-feedback')).to_contain_text('Kijk nog eens')
     p.locator('#atlas-hint').click();expect(p.locator('#atlas-feedback')).to_contain_text('!')
     p.locator('#atlas-antwoord').select_option(str(good));p.locator('#atlas-controleer').click();expect(p.locator('#atlas-feedback')).to_contain_text('Goed!')
     p.locator('[data-tab=vrij]').click();p.locator('[data-tab=oefenen]').click();expect(p.locator('#atlas-feedback')).to_contain_text('Goed!')
     p.locator('#atlas-opnieuw').click();expect(p.locator('#atlas-antwoord')).to_have_value('')
     p.locator('#atlas-volgende').click()
   p.screenshot(path=str(OUT/f'oefenen-{width}.png'),full_page=True)
   p.locator('[data-kies-locatie=groenland]').click();p.locator('#locatie-info .atlas-actie').click();p.screenshot(path=str(OUT/f'regio-{width}.png'),full_page=True)
   p.locator('#regio-route a[href^="index.html"]').click();expect(p.locator('main')).to_contain_text('geen regionale simulatie van Groenland')
   p.wait_for_function("document.querySelector('#scene').dataset.landschap==='klaar'")
   p.get_by_role('link',name='← Terug naar Groenland en de wereldkaart').click();expect(p.locator('#regio-route h2')).to_have_text('Groenland')
   p.reload();expect(p.locator('#regio-route h2')).to_have_text('Groenland')
   checks.append({'width':width,'lagen':8,'locaties':5,'opdrachten':6,'toetsenbord':True,'touch_en_pinch':True,'opslag_geblokkeerd':True,'reduced_motion':True,'navigatie':True})
   ctx.close()
  # Atlas deelt één opslagsleutel en bewaart de bestaande lokale instellingen.
  ctx=b.new_context(viewport={'width':1280,'height':900})
  p=ctx.new_page();p.goto(BASE+'/aardrijkskunde/weerlab/wereld.html')
  p.evaluate("localStorage.setItem('weerlab_v1',JSON.stringify({tab:'vrij',berg:2200,wind:'aflandig'}))")
  p.reload();p.locator('[data-tab=oefenen]').click();p.locator('#atlas-antwoord').select_option('0');p.locator('[data-layer=wind]').check();p.locator('[data-kies-locatie=canada]').click();p.reload()
  expect(p.locator('#atlas-antwoord')).to_have_value('0');expect(p.locator('[data-layer=wind]')).to_be_checked();expect(p.locator('#locatie-info h2')).to_have_text('Binnenland van Canada')
  assert p.evaluate("JSON.parse(localStorage.getItem('weerlab_v1')).berg===2200")
  p.goto(BASE+'/aardrijkskunde/weerlab/index.html');expect(p.locator('#berg')).to_have_value('2200')
  assert p.evaluate("JSON.parse(localStorage.getItem('weerlab_v1')).atlas.gekozen==='canada'")
  p.goto(BASE+'/aardrijkskunde/weerlab/wereld.html');expect(p.locator('#atlas-antwoord')).to_have_value('0')
  p.evaluate("localStorage.setItem('weerlab_v1','ongeldige json')");p.reload();expect(p.locator('#wereldkaart svg')).to_be_visible();p.locator('[data-kies-locatie=sahara]').click()
  assert p.evaluate("JSON.parse(localStorage.getItem('weerlab_v1')).atlas.gekozen==='sahara'")
  p.goto(BASE+'/aardrijkskunde/weerlab/index.html');p.evaluate("localStorage.setItem('weerlab_v1','ongeldige json')");p.reload();expect(p.locator('#status')).not_to_be_empty()
  assert p.evaluate("JSON.parse(localStorage.getItem('weerlab_v1')).berg===1500")
  checks.append({'opslag_behouden':True,'gewone_instellingen_behouden':True,'beschadigde_opslag_hersteld':True});ctx.close()
  # Foutbestendige hashroute.
  p=b.new_page();p.goto(BASE+'/aardrijkskunde/weerlab/wereld.html#regio=onbekend');expect(p.locator('#wereld-route')).to_be_visible();p.close();b.close()
 assert not errors,errors
 assert not missing,missing
 assert not external,external
finally:
 server.shutdown();(OUT.parent/'browser-resultaten.json').write_text(json.dumps({'checks':checks,'errors':errors,'missing':missing,'external':external},indent=2))
print('A4a browser: drie breedtes, vijf locaties, acht laagcombinaties, zes vragen, toetsenbord, touch en navigatie geslaagd')
