"""Doorlopende winter-dooi, parameterbehoud en gewone Canadese maandroute."""
import functools,threading,shutil
from pathlib import Path
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from playwright.sync_api import sync_playwright,expect
ROOT=Path(__file__).resolve().parents[3]
class Handler(SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
server=ThreadingHTTPServer(('127.0.0.1',8792),functools.partial(Handler,directory=str(ROOT/'site')));threading.Thread(target=server.serve_forever,daemon=True).start()
BASE='http://127.0.0.1:8792/aardrijkskunde/weerlab/wereld.html'
def ready(p):p.wait_for_function("document.querySelector('#regio-scene')?.dataset.landschap==='klaar'",timeout=60000)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which('chromium'),args=['--no-sandbox'])
 for width in [390,768,1280]:
  ctx=b.new_context(viewport={'width':width,'height':1000},reduced_motion='reduce');p=ctx.new_page();errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
  for id in ['canada','groenland']:
   p.goto(BASE+'?proef=waterbalans#regio='+id);ready(p);panel=p.locator('#water-seizoensproef');panel.locator('summary').first.click()
   slider=panel.locator('[data-dooischuif]');expect(slider).to_have_value('16');slider.fill('30');expect(panel.locator('[data-dooidag]')).to_have_text('30')
   for key in ['sneeuw','smelt','afvoer','bodem']:
    panel.locator('[data-grafiekkeuze]').select_option(key);expect(panel.locator('svg')).to_be_visible()
   expect(panel.locator('[data-dooibalans]')).to_contain_text('balans sluit')
   p.reload();ready(p);panel.locator('summary').first.click();expect(panel.locator('[data-dooischuif]')).to_have_value('30')
   panel.locator('[data-dooischuif]').focus();p.keyboard.press('ArrowLeft');expect(panel.locator('[data-dooidag]')).to_have_text('29')
   assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
  p.goto(BASE+'#regio=canada');ready(p);expect(p.locator('#jaar-maand')).to_be_visible();assert p.locator('#water-seizoensproef').count()==0
  assert not errors,errors;ctx.close();print(width,'winter-dooi geslaagd',flush=True)
 b.close()
server.shutdown();server.server_close()
