"""A4d: berekende grafieken, beginbodem, cache en mobiele toegankelijkheid."""
import functools,threading,shutil,json,os
from pathlib import Path
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from playwright.sync_api import sync_playwright,expect
ROOT=Path(__file__).resolve().parents[3];OUT=Path(os.environ.get('WEERLAB_A4D_OUT','/tmp/weerlab-a4d'));OUT.mkdir(parents=True,exist_ok=True)
class Handler(SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
server=ThreadingHTTPServer(('127.0.0.1',8791),functools.partial(Handler,directory=str(ROOT/'site')));threading.Thread(target=server.serve_forever,daemon=True).start()
BASE='http://127.0.0.1:8791/aardrijkskunde/weerlab/wereld.html';rows=[]
def ready(p):p.wait_for_function("document.querySelector('#regio-scene')?.dataset.landschap==='klaar'",timeout=60000)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which('chromium'),args=['--no-sandbox'])
 for width in [390,768,1280]:
  ctx=b.new_context(viewport={'width':width,'height':1000},reduced_motion='reduce');ctx.route('**/favicon.ico',lambda r:r.fulfill(status=204,body=''));p=ctx.new_page();errors=[];external=[]
  p.on('pageerror',lambda e:errors.append(str(e)));p.on('console',lambda m:errors.append(m.text) if m.type=='error' else None)
  p.on('response',lambda r:errors.append(str(r.status)+' '+r.url) if r.status>=400 else None)
  p.on('request',lambda r:external.append(r.url) if not r.url.startswith(('http://127.0.0.1:8791','data:','blob:','about:')) else None)
  for id in ['amazone','sahara','griekenland','canada','groenland']:
   p.goto(BASE+'?proef=waterbalans#regio='+id);ready(p)
   chart=p.locator('#water-grafiek');select=chart.locator('[data-grafiekkeuze]')
   for key in ['water','bodem','afvoer','afstroming','grondwater','sneeuw','smelt']:
    select.select_option(key);expect(chart.locator('svg')).to_be_visible()
    assert chart.locator('polyline').count()==(4 if key=='water' else 2)
    assert not chart.locator('svg').evaluate("e=>e.outerHTML.includes('NaN')")
    chart.locator('summary').click();assert chart.locator('tbody tr').count() in [30,31];chart.locator('summary').click()
    assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
   if id!='groenland':
    p.locator('#water-variabele').select_option('beginbodem');p.locator('#water-schuif').fill('0');select.select_option('bodem')
    expect(p.locator('#water-waarde')).to_contain_text('0 mm');p.reload();ready(p);expect(p.locator('#water-schuif')).to_have_value('0')
    p.locator('#water-schuif').focus();p.keyboard.press('ArrowRight');expect(p.locator('#water-schuif')).to_have_value('1')
    p.locator('#water-herstel').click()
   p.locator('#regio-vergelijk').select_option('sahara' if id!='sahara' else 'amazone')
   comparison=p.locator('#water-vergelijk-grafiek');expect(comparison.locator('svg')).to_be_visible()
   comparison.locator('[data-grafiekkeuze]').select_option('water');assert comparison.locator('polyline').count()==4
   assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
   rows.append({'width':width,'region':id,'graphs':7,'ok':True})
  p.goto(BASE+'?proef=waterbalans#regio=amazone');ready(p)
  p.locator('#water-grafiek').screenshot(path=str(OUT/f'grafiek-{width}.png'))
  assert not errors,errors;assert not external,external;ctx.close();print(width,'A4d grafieken en beginbodem geslaagd',flush=True)
 b.close()
server.shutdown();server.server_close();(OUT/'browser.json').write_text(json.dumps(rows,indent=2)+'\n')
