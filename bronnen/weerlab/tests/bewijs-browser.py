"""Gerichte eindcontrole: bewaarde feedback, gewijzigde modeltoestand en screenshots."""
import functools,threading,shutil,os
from pathlib import Path
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from playwright.sync_api import sync_playwright,expect
ROOT=Path(__file__).resolve().parents[3];OUT=Path(os.environ.get('WEERLAB_ONDERZOEK_OUT','/tmp/weerlab-onderzoek'));OUT.mkdir(parents=True,exist_ok=True)
class Handler(SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
server=ThreadingHTTPServer(('127.0.0.1',8790),functools.partial(Handler,directory=str(ROOT/'site')));threading.Thread(target=server.serve_forever,daemon=True).start()
BASE='http://127.0.0.1:8790/aardrijkskunde/weerlab/wereld.html?proef=waterbalans#regio=amazone'
def ready(p):p.wait_for_function("document.querySelector('#regio-scene')?.dataset.landschap==='klaar'",timeout=60000)
def pair(p):p.wait_for_function("document.querySelector('#regio-scene-2')?.dataset.landschap==='klaar'&&document.querySelector('#regio-scene-1')?.dataset.landschap==='klaar'",timeout=60000)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which('chromium'),args=['--no-sandbox'])
 for width in [390,768,1280]:
  ctx=b.new_context(viewport={'width':width,'height':1000},reduced_motion='reduce');p=ctx.new_page();errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
  p.goto(BASE);ready(p);p.locator('[data-tab=oefenen]').click();p.locator('#water-voorspel').select_option('hoger');p.locator('#water-klaarzetten').click();p.locator('#water-schuif').fill('20');p.locator('[name=water-verklaring][value="0"]').check();p.locator('#water-controleer').click();expect(p.locator('#water-opdrachtfeedback')).to_contain_text('Goed verklaard')
  p.locator('#water-pauze').click();expect(p.locator('#water-opdrachtfeedback')).to_contain_text('Goed verklaard');p.reload();ready(p);expect(p.locator('#water-opdrachtfeedback')).to_contain_text('Goed verklaard')
  p.locator('[data-tab=vrij]').click();p.locator('[data-tab=oefenen]').click();p.evaluate("location.hash='regio=amazone'");ready(p);expect(p.locator('#water-opdrachtfeedback')).to_contain_text('Goed verklaard')
  p.locator('#regio-vergelijk').select_option('sahara');pair(p)
  p.locator('.water-vergelijkbeelden').screenshot(path=str(OUT/f'twee-landschappen-{width}.png'));p.locator('#water-onderzoek').screenshot(path=str(OUT/f'onderzoek-definitief-{width}.png'));p.locator('#water-vergelijk-model').screenshot(path=str(OUT/f'vergelijk-definitief-{width}.png'))
  p.evaluate("location.hash='regio=sahara'");ready(p);p.locator('#regio-vergelijk').select_option('amazone');pair(p);p.locator('#water-rechts-schuif').fill('25')
  p.evaluate("location.hash='regio=amazone'");ready(p);expect(p.locator('#water-schuif')).to_have_value('25');expect(p.locator('#water-opdrachtfeedback')).to_contain_text('Opdracht of instellingen gewijzigd');expect(p.locator('#water-opdrachtfeedback')).not_to_contain_text('Goed verklaard')
  assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1');assert not errors,errors;ctx.close();print(width,'feedbackbehoud en opnieuw beoordelen geslaagd',flush=True)
 b.close()
server.shutdown();server.server_close()
