"""Werkelijke route vanaf homepage, screenshots en behoud van oude antwoorden."""
import functools,threading,shutil,json,time
from pathlib import Path
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from playwright.sync_api import sync_playwright,expect
root=Path(__file__).resolve().parents[3];out=Path('/tmp/a4e-route');out.mkdir(exist_ok=True);rows=[]
class H(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
s=ThreadingHTTPServer(('127.0.0.1',8798),functools.partial(H,directory=str(root/'site')));threading.Thread(target=s.serve_forever,daemon=True).start()
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=shutil.which('chromium'),args=['--no-sandbox'])
 for width in [390,768,1280]:
  ctx=b.new_context(viewport={'width':width,'height':1000},reduced_motion='reduce',has_touch=True);p=ctx.new_page();errors=[];ctx.route('**/favicon.ico',lambda r:r.fulfill(status=204,body=''));p.on('pageerror',lambda e:errors.append(str(e)));p.on('response',lambda r:errors.append(str(r.status)+' '+r.url) if r.status>=400 else None)
  p.goto('http://127.0.0.1:8798/index.html#vak-aardrijkskunde');p.locator('a[href="aardrijkskunde/weerlab/index.html"]').first.click();expect(p.locator('#status')).not_to_be_empty();p.locator('a[href="wereld.html"]').click();p.locator('[data-kies-locatie=amazone]').click();p.locator('#locatie-info a[href="#regio=amazone"]').click();p.wait_for_function("document.querySelector('#regio-scene')?.dataset.landschap==='klaar'",timeout=60000);p.locator('a[href="?proef=waterbalans#regio=amazone"]').click();p.wait_for_function("document.querySelector('#regio-scene')?.dataset.landschap==='klaar'",timeout=60000)
  p.locator('[data-tab=oefenen]').click();p.locator('#water-volgende').click();p.locator('#water-volgende').click();p.locator('#water-voorspel').select_option('lager');p.locator('#water-klaarzetten').click();p.locator('#water-schuif').fill('0');p.locator('[name=water-verklaring][value="0"]').check();p.locator('#water-conclusie').fill('Transpiratie daalt van 95 naar 0 mm. Minder plantverlies laat water over voor opslag en afvoer. Neerslag blijft in dit model opgelegd.');p.locator('#water-controleer').click();expect(p.locator('#water-opdrachtfeedback')).to_contain_text('Goed verklaard')
  for key,selector in [('landschap','.atlas-landschap'),('grafiek','#water-grafiek'),('opdracht','#water-opdrachten')]:p.locator(selector).screenshot(path=str(out/f'{key}-{width}.png'))
  # Een oude sessie wordt in een verse context aangeboden; de actieve pagina
  # kan de fixture daardoor niet met haar eigen actuele state overschrijven.
  snapshot=ctx.storage_state()
  for origin in snapshot['origins']:
   for item in origin['localStorage']:
    if item['name']=='weerlab_v1':
     state=json.loads(item['value']);state['atlas']['water']['amazone']['opdrachten']['antwoorden']['amazone-ontbossing']['modelKey']='["a4d-et1","standaard","vegetatie",0]';item['value']=json.dumps(state)
  check=b.new_context(storage_state=snapshot,viewport={'width':width,'height':1000},reduced_motion='reduce');q=check.new_page();check.route('**/favicon.ico',lambda r:r.fulfill(status=204,body=''));q.on('pageerror',lambda e:errors.append(str(e)));q.on('response',lambda r:errors.append(str(r.status)+' '+r.url) if r.status>=400 else None);q.goto('http://127.0.0.1:8798/aardrijkskunde/weerlab/wereld.html?proef=waterbalans#regio=amazone');q.wait_for_function("document.querySelector('#regio-scene')?.dataset.landschap==='klaar'",timeout=60000)
  expect(q.locator('#water-conclusie')).to_have_value('Transpiratie daalt van 95 naar 0 mm. Minder plantverlies laat water over voor opslag en afvoer. Neerslag blijft in dit model opgelegd.');expect(q.locator('#water-opdrachtfeedback')).not_to_contain_text('Goed verklaard');check.close()
  assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1');assert not errors,errors;rows.append(dict(width=width,homepage_to_completed=True,legacy_grade_invalidated=True,conclusion_preserved=True));ctx.close();print(width,'volledige route geslaagd',flush=True)
 b.close()
s.shutdown();s.server_close();(out/'results.json').write_text(json.dumps(rows,indent=2))
