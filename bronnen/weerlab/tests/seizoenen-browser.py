"""Alle regionale onderwijsseizoenen, sneeuw/dooi en behoud van de gewone Canadese jaarroute."""
import functools,threading,shutil,os,json
from pathlib import Path
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from playwright.sync_api import sync_playwright,expect
ROOT=Path(__file__).resolve().parents[3];OUT=Path(os.environ.get('WEERLAB_ONDERZOEK_OUT','/tmp/weerlab-onderzoek'));OUT.mkdir(parents=True,exist_ok=True)
class Handler(SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
server=ThreadingHTTPServer(('127.0.0.1',8788),functools.partial(Handler,directory=str(ROOT/'site')));threading.Thread(target=server.serve_forever,daemon=True).start()
BASE='http://127.0.0.1:8788/aardrijkskunde/weerlab/wereld.html';results=[]
def ready(p):p.wait_for_function("document.querySelector('#regio-scene')?.dataset.landschap==='klaar'",timeout=60000)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which('chromium'),args=['--no-sandbox'])
 for width in [390,768,1280]:
  ctx=b.new_context(viewport={'width':width,'height':1000},reduced_motion='reduce');ctx.route('**/favicon.ico',lambda r:r.fulfill(status=204,body=''));p=ctx.new_page();errors=[];missing=[]
  p.on('pageerror',lambda e:errors.append(str(e)));p.on('response',lambda r:missing.append(r.url) if r.status>=400 else None)
  for id in ['griekenland','canada','groenland']:
   p.goto(BASE+'?proef=waterbalans#regio='+id);ready(p)
   for seizoen in ['zomer','winter']:
    p.locator('#water-seizoen').select_option(seizoen);ready(p);expect(p.locator('#water-seizoen')).to_have_value(seizoen)
    p.locator('#water-dag').fill('30');assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
    if id=='groenland':
     assert p.locator('#water-variabele option').count()==2
     expect(p.locator('[data-waterpijl=smelt]')).to_have_attribute('visibility','hidden')
     expect(p.locator('[data-waterpijl=infiltratie]')).to_have_attribute('visibility','hidden')
    if id=='canada' and seizoen=='winter':
     expect(p.locator('[data-waterpijl=sneeuwval]')).to_have_attribute('visibility','visible')
     p.wait_for_function("+document.querySelector('[data-winter=sneeuw]').getAttribute('opacity')===1")
    p.locator('.atlas-scenevak').screenshot(path=str(OUT/f'{id}-{seizoen}-{width}.png'))
    results.append({'region':id,'season':seizoen,'width':width,'ok':True})
   if id in ['canada','groenland']:
    p.locator('#water-variabele').select_option('temperatuur');p.locator('#water-schuif').fill('5');p.locator('#water-dag').fill('1');expect(p.locator('[data-waterpijl=smelt]')).to_have_attribute('visibility','visible')
    p.locator('#water-dag').fill('30');expect(p.locator('[data-waterpijl=smelt]')).to_have_attribute('visibility','hidden')
    if id=='canada':p.wait_for_function("+document.querySelector('[data-winter=sneeuw]').getAttribute('opacity')===0")
    p.locator('[data-tab=oefenen]').click();p.locator('#water-niveau').select_option('basis');p.locator('#water-voorspel').select_option('hoger');p.locator('#water-klaarzetten').click();p.locator('#water-schuif').fill('5');p.locator('[name=water-verklaring][value="1"]').check();p.locator('#water-controleer').click();expect(p.locator('#water-opdrachtfeedback')).to_contain_text('Goed verklaard')
   p.reload();ready(p);expect(p.locator('#water-seizoen')).to_have_value('winter')
   if id in ['canada','groenland']:expect(p.locator('#water-schuif')).to_have_value('5')
   assert not errors,errors;assert not missing,missing
  p.goto(BASE+'#regio=canada');ready(p);expect(p.locator('#jaar-maand')).to_be_visible();assert p.locator('#water-onderzoek').count()==0
  ctx.close();print(width,'seizoenen en sneeuw geslaagd',flush=True)
 b.close()
server.shutdown();server.server_close();(OUT/'seizoenen.json').write_text(json.dumps(results,indent=2))
