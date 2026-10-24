"""Gerichte browsertest; start een tijdelijke lokale HTTP-server."""
import functools, http.server, threading
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[2]
class Quiet(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*args): pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(ROOT/'site')))
threading.Thread(target=server.serve_forever,daemon=True).start()
base=f'http://127.0.0.1:{server.server_port}/'
with sync_playwright() as p:
 browser=p.chromium.launch()
 for width in [390,1280,1920]:
  page=browser.new_page(viewport={'width':width,'height':900})
  errors=[]; external=[]; missing=[]
  page.on('pageerror',lambda e:errors.append(str(e)))
  page.on('request',lambda r:external.append(r.url) if not r.url.startswith(base) else None)
  page.on('response',lambda r:missing.append(r.url) if r.status>=400 else None)
  page.goto(base+'wiskunde/kwadratische-vergelijkingen/index.html')
  page.locator('[data-mode=oefenen]').click()
  for kind in ['herleiden','bordjes','gemeenschappelijk','merkwaardig','factoren','kwadraat','abc']:
   page.select_option('#onderwerp',kind)
   roots=page.evaluate('problem.roots')
   page.fill('#antwoord1',str(roots[0]))
   if len(roots)>1:page.fill('#antwoord2',str(roots[1]))
   page.locator('#controleer').click()
   assert '✓ Goed!' in page.locator('#feedback').inner_text()
   score=page.locator('#score').inner_text();page.locator('#controleer').click();assert page.locator('#score').inner_text()==score
   page.locator('[data-mode=uitleg]').click();page.locator('[data-mode=oefenen]').click()
   assert page.locator('#antwoord1').input_value()==str(roots[0])
  page.locator('#volgende').click();page.locator('#hint').click()
  roots=page.evaluate('problem.roots');page.fill('#antwoord1',str(roots[0]))
  if len(roots)>1:page.fill('#antwoord2',str(roots[1]))
  page.locator('#antwoord1').press('Enter');assert 'Goed met hulp' in page.locator('#feedback').inner_text()
  page.locator('#volgende').click()
  before=page.locator('#score').inner_text();page.locator('#controleer').click();assert page.locator('#score').inner_text()==before
  page.fill('#antwoord1','999');page.fill('#antwoord2','998');page.locator('#controleer').click();assert '✗' in page.locator('#feedback').inner_text()
  total=page.evaluate('progress.total');page.locator('#opnieuw').click()
  roots=page.evaluate('problem.roots');page.fill('#antwoord1',str(roots[0]))
  if len(roots)>1:page.fill('#antwoord2',str(roots[1]))
  page.locator('#controleer').click();assert 'Goed met hulp' in page.locator('#feedback').inner_text();assert page.evaluate('progress.total')==total
  saved=page.locator('#score').inner_text();page.reload();assert page.locator('#score').inner_text()==saved
  page.locator('[data-mode=vrij]').click()
  for a,b,c,expected in [(1,2,1,'Eén nulpunt'),(1,0,1,'Geen reële'),(0,2,1,'rechte lijn')]:
   for id,value in [('a',a),('b',b),('c',c)]:page.fill('#'+id,str(value))
   assert expected in page.locator('#grafiek-info').inner_text()
  assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
  assert page.locator('a').filter(has_text='Alle onderdelen').count()==1
  assert not errors and not external and not missing,(errors,external,missing)
  page.close();print(f'PASS: {width}px, interactie, score, opslag, grafiek, netwerk en console')
 context=browser.new_context();context.add_init_script("Object.defineProperty(window,'localStorage',{get(){throw new Error('blocked')}})")
 page=context.new_page();page.goto(base+'wiskunde/kwadratische-vergelijkingen/index.html');assert page.locator('#opgave').inner_text();context.close()
 browser.close()
server.shutdown()
print('PASS: geblokkeerde localStorage')
