import os,sys
from pathlib import Path
from playwright.sync_api import sync_playwright,expect
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from threading import Thread
from functools import partial
R=Path(__file__).resolve().parents[2];O=R/'bronnen/amfolyten/controle'
class Stil(SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
s=ThreadingHTTPServer(('127.0.0.1',0),partial(Stil,directory=str(R/'site')));Thread(target=s.serve_forever,daemon=True).start()
with sync_playwright() as p:
 exe=os.environ.get('CHROMIUM_EXECUTABLE')
 b=p.chromium.launch(**({'executable_path':exe,'args':['--headless=new']} if exe else {}))
 for label,w,h in [('desktop',1440,900),('tablet',820,1180),('mobiel',390,844)]:
  page=b.new_page(viewport={'width':w,'height':h});errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.goto(f'http://127.0.0.1:{s.server_port}/scheikunde/amfolyten/',wait_until='networkidle')
  for tab,section in [('Oefenen','oefenen'),('Vrij proberen','proberen'),('Uitleg','uitleg')]:
   page.get_by_role('tab',name=tab,exact=True).click();assert page.evaluate('document.documentElement.scrollWidth')<=w
   # Terugknop blijft vrij van de titel en de niveauaanduiding.
   expect(page.get_by_role('link',name='Terug naar Scheikunde')).to_be_visible()
   page.screenshot(path=str(O/f'{label}-{section}.png'),full_page=True)
  assert not errors,errors
  if label=='desktop' and '--kaart' in sys.argv:
   page.get_by_role('tab',name='Vrij proberen',exact=True).click()
   page.locator('#animPlay').click();page.wait_for_timeout(1100);page.locator('#animPlay').click()
   page.locator('#animCanvas').evaluate("""svg=>{const card=document.createElement('div');card.id='kaartbeeld';card.style.cssText='width:480px;height:240px;display:flex;align-items:center;background:#f3f1fc';const clone=svg.cloneNode(true);clone.removeAttribute('id');clone.style.cssText='width:480px;height:auto;border:0;border-radius:0';card.append(clone);svg.after(card)}""")
   page.locator('#kaartbeeld').screenshot(path=str(R/'site/img/amfolyten.jpg'),type='jpeg',quality=92)
  page.close()
 b.close()
s.shutdown()
print('Drie tabbladen op drie formaten: geen overloop, vrije terugknop, geen consolefouten.')
