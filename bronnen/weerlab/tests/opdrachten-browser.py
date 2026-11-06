"""Onderzoeksopdrachten: werkelijke invoer, feedback, hints en toestandbehoud."""
import functools,threading,shutil,os
from pathlib import Path
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from playwright.sync_api import sync_playwright,expect
ROOT=Path(__file__).resolve().parents[3];OUT=Path(os.environ.get('WEERLAB_ONDERZOEK_OUT','/tmp/weerlab-onderzoek'));OUT.mkdir(parents=True,exist_ok=True)
class Handler(SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
server=ThreadingHTTPServer(('127.0.0.1',8787),functools.partial(Handler,directory=str(ROOT/'site')));threading.Thread(target=server.serve_forever,daemon=True).start()
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which('chromium'),args=['--no-sandbox'])
 for width in [390,768,1280]:
  ctx=b.new_context(viewport={'width':width,'height':1000},reduced_motion='reduce');p=ctx.new_page();errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
  for id in ['amazone','sahara']:
   p.goto('http://127.0.0.1:8787/aardrijkskunde/weerlab/wereld.html?proef=waterbalans#regio='+id)
   p.wait_for_function("document.querySelector('#regio-scene')?.dataset.landschap==='klaar'",timeout=60000)
   p.locator('[data-tab=oefenen]').click()
   for niveau,targets,good in [('basis',[('neerslag','20'),('vegetatie','100')],[0,1]),('verklaren',[('doorlatendheid','0'),('vegetatie','0')],[2,0]),('modelleren',[('neerslag','40'),('vegetatie','0')],[1,2])]:
    p.locator('#water-niveau').select_option(niveau)
    for i,(key,value) in enumerate(targets):
     p.locator('#water-controleer').click();expect(p.locator('#water-opdrachtfeedback')).to_contain_text('voorspelling')
     p.locator('#water-voorspel').select_option('hoger');p.locator('#water-klaarzetten').click();expect(p.locator('#water-variabele')).to_have_value(key)
     p.locator('#water-schuif').fill(value)
     p.locator('[name=water-verklaring][value="'+str((good[i]+1)%3)+'"]').check();p.locator('#water-controleer').click();expect(p.locator('#water-opdrachtfeedback')).to_contain_text('Kijk nog eens')
     p.locator('#water-hint').click();expect(p.locator('#water-opdrachtfeedback')).to_contain_text('!')
     p.locator('[name=water-verklaring][value="'+str(good[i])+'"]').check();p.locator('#water-controleer').click();expect(p.locator('#water-opdrachtfeedback')).to_contain_text('Goed verklaard')
     p.locator('#water-pauze').click();expect(p.locator('#water-opdrachtfeedback')).to_contain_text('Goed verklaard')
     if i==0:p.locator('#water-volgende').click()
   p.reload();p.wait_for_selector('#water-niveau');expect(p.locator('#water-niveau')).to_have_value('modelleren');expect(p.locator('[name=water-verklaring][value="2"]')).to_be_checked();expect(p.locator('#water-voorspel')).to_have_value('hoger');expect(p.locator('#water-opdrachtfeedback')).to_contain_text('Goed verklaard')
   p.locator('[data-tab=vrij]').click();p.locator('[data-tab=oefenen]').click();p.evaluate("location.hash='regio="+id+"'");p.wait_for_selector('#water-niveau');expect(p.locator('#water-opdrachtfeedback')).to_contain_text('Goed verklaard')
   assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1');assert not errors,errors
   p.locator('#water-opdrachten').screenshot(path=str(OUT/f'{id}-opdrachten-{width}.png'))
  ctx.close();print(width,'alle zes opdrachten in twee regio’s geslaagd',flush=True)
 b.close()
server.shutdown();server.server_close()
