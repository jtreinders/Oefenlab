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
 for width in [390,768,1280,1920]:
  page=browser.new_page(viewport={'width':width,'height':900})
  errors=[]; external=[]; missing=[]
  page.on('pageerror',lambda e:errors.append(str(e)))
  page.on('request',lambda r:external.append(r.url) if not r.url.startswith(base) else None)
  page.on('response',lambda r:missing.append(r.url) if r.status>=400 else None)
  page.goto(base+'wiskunde/kwadratische-vergelijkingen/index.html')
  page.locator('[data-mode=oefenen]').click()
  if width==1280:
   result=page.evaluate((Path(__file__).with_name('integratie-browser.js')).read_text())
   print('PASS: browsermassatest',result)
  for kind in ['herleiden','bordjes','gemeenschappelijk','merkwaardig','factoren','kwadraat','abc']:
   page.select_option('#onderwerp',kind)
   roots=page.evaluate('problem.roots.map(String)')
   page.fill('#antwoord1',str(roots[0]))
   if len(roots)>1:page.fill('#antwoord2',str(roots[1]))
   page.locator('#controleer').click()
   assert '✓ Goed!' in page.locator('#feedback').inner_text(), (kind,roots,page.locator('#feedback').inner_text())
   score=page.locator('#score').inner_text();page.locator('#controleer').click();assert page.locator('#score').inner_text()==score
   page.locator('[data-mode=uitleg]').click();page.locator('[data-mode=oefenen]').click()
   assert page.locator('#antwoord1').input_value()==str(roots[0])
  page.locator('#volgende').click();page.locator('#hint').click()
  roots=page.evaluate('problem.roots.map(String)');page.fill('#antwoord1',str(roots[0]))
  if len(roots)>1:page.fill('#antwoord2',str(roots[1]))
  page.locator('#antwoord1').press('Enter');assert 'Goed met hulp' in page.locator('#feedback').inner_text()
  page.locator('#volgende').click()
  before=page.locator('#score').inner_text();page.locator('#controleer').click();assert page.locator('#score').inner_text()==before
  page.fill('#antwoord1','999');page.fill('#antwoord2','998');page.locator('#controleer').click();assert '✗' in page.locator('#feedback').inner_text()
  total=page.evaluate('progress.total');page.locator('#opnieuw').click()
  roots=page.evaluate('problem.roots.map(String)');page.fill('#antwoord1',str(roots[0]))
  if len(roots)>1:page.fill('#antwoord2',str(roots[1]))
  page.locator('#controleer').click();assert 'Goed met hulp' in page.locator('#feedback').inner_text();assert page.evaluate('progress.total')==total
  # Wissel alle werkvormen met onvolledige invoer, hint, feedback en vrije coëfficiënten.
  page.locator('#volgende').click();page.fill('#antwoord1','(1+sqrt(5))/2');page.locator('#hint').click()
  snapshot=page.evaluate('[problem,progress,hints,document.getElementById("feedback").textContent]')
  page.locator('[data-mode=vrij]').click();page.fill('#a','-2');page.fill('#b','3.5');page.fill('#c','7')
  graph=page.locator('#grafiek').inner_html()
  page.locator('[data-mode=uitleg]').click();page.locator('[data-mode=oefenen]').click()
  assert page.locator('#antwoord1').input_value()=='(1+sqrt(5))/2'
  assert page.evaluate('[problem,progress,hints,document.getElementById("feedback").textContent]')==snapshot
  page.locator('[data-mode=vrij]').click();assert page.locator('#a').input_value()=='-2'
  assert page.locator('#b').input_value()=='3.5' and page.locator('#c').input_value()=='7'
  assert page.locator('#grafiek').inner_html()==graph
  saved=page.locator('#score').inner_text();page.reload();assert page.locator('#score').inner_text()==saved
  page.locator('[data-mode=vrij]').click()
  for a,b,c,expected in [(1,2,1,'Eén nulpunt'),(1,0,1,'Geen reële'),(0,2,1,'rechte lijn')]:
   for id,value in [('a',a),('b',b),('c',c)]:page.fill('#'+id,str(value))
   assert expected in page.locator('#grafiek-info').inner_text()
  for invalid in ['', '101']:
   page.fill('#a',invalid)
   assert 'Vul geldige getallen in.' in page.locator('#grafiek-info').inner_text()
   assert page.locator('#grafiek').inner_html()==''
  page.fill('#a','1');assert page.locator('#grafiek').inner_html()
  # Toetsenbord: tabs, select, invoer, controle en alle hulpknoppen.
  page.locator('[data-mode=uitleg]').focus();page.keyboard.press('Tab');page.keyboard.press('Enter')
  assert page.locator('#oefenen').is_visible()
  page.keyboard.press('Tab');page.keyboard.press('Space');assert page.locator('#vrij').is_visible()
  page.locator('[data-mode=oefenen]').focus();page.keyboard.press('Space')
  page.keyboard.press('Tab');page.keyboard.press('Tab');assert page.locator('#onderwerp').evaluate('(e)=>e===document.activeElement')
  page.keyboard.press('ArrowDown');page.keyboard.press('Escape')
  page.keyboard.press('Tab');assert page.locator('#antwoord1').evaluate('(e)=>e===document.activeElement'),page.evaluate('document.activeElement.outerHTML')
  roots=page.evaluate('problem.roots.map(String)');page.fill('#antwoord1',str(roots[0]))
  if len(roots)>1:page.fill('#antwoord2',str(roots[1]))
  page.locator('#antwoord1').focus();page.keyboard.press('Enter');assert '✓ Goed!' in page.locator('#feedback').inner_text()
  page.keyboard.press('Tab');page.keyboard.press('Tab');assert page.locator('#controleer').evaluate('(e)=>e===document.activeElement')
  page.keyboard.press('Tab');page.keyboard.press('Space');assert '!' in page.locator('#feedback').inner_text()
  page.keyboard.press('Tab');page.keyboard.press('Enter');assert page.locator('#antwoord1').input_value()==''
  page.locator('#volgende').focus();page.keyboard.press('Space');assert not page.evaluate('progress.help')
  for mode in ['uitleg','oefenen','vrij']:
   page.locator('[data-mode='+mode+']').click()
   assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'),(width,mode)
  page.locator('[data-mode=oefenen]').click()
  assert page.locator('#antwoord1').bounding_box()['width']<=width
  assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
  assert page.locator('a').filter(has_text='Alle onderdelen').count()==1
  page.screenshot(path=f'/tmp/kwadratische-{width}.png',full_page=True)
  assert not errors and not external and not missing,(errors,external,missing)
  page.close();print(f'PASS: {width}px, interactie, score, opslag, grafiek, netwerk en console')
 context=browser.new_context();context.add_init_script("Object.defineProperty(window,'localStorage',{get(){throw new Error('blocked')}})")
 page=context.new_page();blocked_errors=[];page.on('pageerror',lambda e:blocked_errors.append(str(e)));page.goto(base+'wiskunde/kwadratische-vergelijkingen/index.html');assert page.locator('#opgave').inner_text();page.locator('[data-mode=oefenen]').click();page.locator('#hint').click();page.locator('#opnieuw').click();assert not blocked_errors;context.close()
 browser.close()
server.shutdown()
print('PASS: geblokkeerde localStorage')
