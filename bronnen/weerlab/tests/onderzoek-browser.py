"""A4c-proef: onderzoek, proceslaag, instellingen en toegankelijkheid op drie breedtes."""
import json,threading,functools,shutil,os
from pathlib import Path
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from playwright.sync_api import sync_playwright,expect
ROOT=Path(__file__).resolve().parents[3];OUT=Path(os.environ.get('WEERLAB_ONDERZOEK_OUT','/tmp/weerlab-onderzoek'));OUT.mkdir(parents=True,exist_ok=True)
class Handler(SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
server=ThreadingHTTPServer(('127.0.0.1',8786),functools.partial(Handler,directory=str(ROOT/'site')));threading.Thread(target=server.serve_forever,daemon=True).start()
BASE='http://127.0.0.1:8786/aardrijkskunde/weerlab/wereld.html';results=[]
def ready(p):p.wait_for_function("document.querySelector('#regio-scene')?.dataset.landschap==='klaar'",timeout=60000)
def overflow(p):assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),'overflow'
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which('chromium'),args=['--no-sandbox'])
 for width in [390,768,1280]:
  ctx=b.new_context(viewport={'width':width,'height':1000},reduced_motion='reduce');ctx.route('**/favicon.ico',lambda r:r.fulfill(status=204,body=''))
  p=ctx.new_page();errors=[];missing=[]
  p.on('pageerror',lambda e:errors.append(str(e)));p.on('response',lambda r:missing.append(r.url) if r.status>=400 else None)
  for id in ['amazone','sahara']:
   p.goto(BASE+'?proef=waterbalans#regio='+id);ready(p);expect(p.locator('#water-onderzoek')).to_be_visible();overflow(p)
   assert p.locator('.water-stroom').first.evaluate("e=>getComputedStyle(e).animationName")=='none'
   landscape=p.locator('#regio-scene [data-regiolagen]').evaluate('(e)=>{window.land=e;return true;}')
   p.locator('#water-schuif').fill('50');expect(p.locator('#water-waarde')).to_contain_text('50')
   assert p.evaluate("window.land===document.querySelector('#regio-scene [data-regiolagen]')"),'landschap opnieuw opgebouwd'
   p.locator('#water-schuif').focus();p.keyboard.press('ArrowLeft');expect(p.locator('#water-schuif')).to_have_value('49.5')
   for tab in ['oefenen','vrij','uitleg']:
    p.locator('[data-tab='+tab+']').click();p.evaluate("location.hash='regio="+id+"'");ready(p);expect(p.locator('#water-schuif')).to_have_value('49.5')
   p.reload();ready(p);expect(p.locator('#water-schuif')).to_have_value('49.5')
   p.locator('#water-variabele').select_option('vegetatie');expect(p.locator('#water-schuif')).to_have_value('90' if id=='amazone' else '3')
   p.locator('#water-schuif').fill('0');expect(p.locator('#water-feedback')).to_contain_text('waterbeschikbaarheid begrenst elk verlies')
   p.locator('#water-herstel').click();expect(p.locator('#water-schuif')).to_have_value('90' if id=='amazone' else '3')
   p.locator('#water-variabele').select_option('neerslag');p.locator('#water-herstel').click()
   if id=='sahara':expect(p.locator('[data-waterpijl=regen]')).to_have_attribute('visibility','hidden');expect(p.locator('[data-waterpijl=condensatie]')).to_have_attribute('visibility','hidden')
   p.locator('#water-onderzoek > details').first.locator('summary').click()
   p.locator('[data-watergroep=bodem]').uncheck();expect(p.locator('[data-waterpijl=infiltratie]')).to_have_attribute('visibility','hidden');p.locator('[data-watergroep=bodem]').check()
   p.locator('[data-waterproces=regen]').uncheck();expect(p.locator('[data-waterpijl=regen]')).to_have_attribute('visibility','hidden');p.locator('[data-waterproces=regen]').check()
   p.locator('#water-pauze').click();expect(p.locator('#water-pauze')).to_have_attribute('aria-pressed','true');p.reload();ready(p);expect(p.locator('#water-pauze')).to_have_attribute('aria-pressed','true')
   p.emulate_media(reduced_motion='no-preference');p.wait_for_function("getComputedStyle(document.querySelector('.water-stroom')).animationPlayState==='paused'")
   p.locator('#water-pauze').click();p.wait_for_function("getComputedStyle(document.querySelector('.water-stroom')).animationPlayState==='running'")
   p.emulate_media(reduced_motion='reduce');p.locator('#water-dag').fill('30');overflow(p)
   p.locator('#water-onderzoek').screenshot(path=str(OUT/f'{id}-{width}.png'));p.locator('.atlas-scenevak').screenshot(path=str(OUT/f'{id}-processen-{width}.png'))
   assert not errors,errors;assert not missing,missing;results.append({'region':id,'width':width,'ok':True})
  # Nieuwe bediening verschijnt uitsluitend in de proef.
  p.goto(BASE+'#regio=amazone');ready(p);assert p.locator('#water-onderzoek').count()==0
  ctx.close();print(width,'gereed',flush=True)
 # Geblokkeerde/corrupte opslag verhindert het experiment niet.
 for script in ["Storage.prototype.getItem=()=>{throw Error('geblokkeerd')};Storage.prototype.setItem=()=>{throw Error('geblokkeerd')}","localStorage.setItem('weerlab_v1','{stuk')"]:
  ctx=b.new_context();ctx.add_init_script(script);p=ctx.new_page();p.goto(BASE+'?proef=waterbalans#regio=sahara');ready(p);p.locator('#water-schuif').fill('20');expect(p.locator('#water-waarde')).to_contain_text('20');ctx.close()
 b.close()
server.shutdown();server.server_close();(OUT/'results.json').write_text(json.dumps(results,indent=2));print('Geslaagd:',len(results),'regio/breedtecombinaties en opslagfoutpaden')
