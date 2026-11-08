"""Twee bedienbare regiomodellen: paren, mobiele tabellen en opslag."""
import functools,threading,shutil,os,json
from pathlib import Path
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from playwright.sync_api import sync_playwright,expect
ROOT=Path(__file__).resolve().parents[3];OUT=Path(os.environ.get('WEERLAB_ONDERZOEK_OUT','/tmp/weerlab-onderzoek'));OUT.mkdir(parents=True,exist_ok=True)
class Handler(SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
server=ThreadingHTTPServer(('127.0.0.1',8789),functools.partial(Handler,directory=str(ROOT/'site')));threading.Thread(target=server.serve_forever,daemon=True).start()
BASE='http://127.0.0.1:8789/aardrijkskunde/weerlab/wereld.html';ids=['amazone','sahara','griekenland','canada','groenland'];results=[]
def ready(p):p.wait_for_function("document.querySelector('#regio-scene')?.dataset.landschap==='klaar'",timeout=60000)
def pairready(p):
 for i in [1,2]:p.wait_for_function('(i)=>document.querySelector("#regio-scene-"+i)?.dataset.landschap==="klaar"',arg=i,timeout=60000)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which('chromium'),args=['--no-sandbox'])
 for width in [390,768,1280]:
  ctx=b.new_context(viewport={'width':width,'height':1000},reduced_motion='reduce');ctx.route('**/favicon.ico',lambda r:r.fulfill(status=204,body=''));p=ctx.new_page();errors=[];missing=[];external=[]
  p.on('pageerror',lambda e:errors.append(str(e)));p.on('console',lambda m:errors.append(m.text) if m.type=='error' else None)
  p.on('response',lambda r:missing.append(r.url) if r.status>=400 else None);p.on('request',lambda r:external.append(r.url) if not r.url.startswith(('http://127.0.0.1:8789','data:','blob:','about:')) else None)
  p.goto(BASE+'?proef=waterbalans#regio=amazone');ready(p)
  for i,a in enumerate(ids):
   p.evaluate('(a)=>location.hash="regio="+a',a);ready(p)
   targets=[x for x in ids if x!=a] if width==390 else [ids[(i+1)%5]]
   for q in targets:
    p.locator('#regio-vergelijk').select_option(q);pairready(p)
    expect(p.locator('#water-vergelijk-tabel')).to_be_visible();assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
    left=p.locator('#regio-scene [data-regiolagen]').evaluate('(e)=>{window.land=e;return true;}')
    p.locator('#water-rechts-schuif').fill('20');expect(p.locator('#water-rechts-waarde')).to_contain_text('20')
    assert p.evaluate("window.land===document.querySelector('#regio-scene [data-regiolagen]')")
    p.locator('#water-rechts-schuif').focus();p.keyboard.press('ArrowRight');expect(p.locator('#water-rechts-schuif')).to_have_value('20.5')
    before=p.locator('#water-vergelijk-tabel').inner_text();p.locator('#water-schuif').fill('50');assert p.locator('#water-vergelijk-tabel').inner_text()!=before
    p.locator('#water-herstel').click();p.locator('#water-rechts-herstel').click()
    results.append({'width':width,'left':a,'right':q,'ok':True})
   p.locator('#water-vergelijk-model').screenshot(path=str(OUT/f'vergelijk-{a}-{width}.png'))
  # Eén wijziging rechts terugvinden als hoofdonderzoek na routewissel en herladen.
  p.evaluate("location.hash='regio=amazone'");ready(p);p.locator('#regio-vergelijk').select_option('sahara');pairready(p);p.locator('#water-rechts-schuif').fill('12.5')
  p.evaluate("location.hash='regio=sahara'");ready(p);expect(p.locator('#water-schuif')).to_have_value('12.5');p.reload();ready(p);expect(p.locator('#water-schuif')).to_have_value('12.5')
  assert not errors,errors;assert not missing,missing;assert not external,external;ctx.close();print(width,'regiovergelijkingen geslaagd',flush=True)
 b.close()
server.shutdown();server.server_close();(OUT/'vergelijken.json').write_text(json.dumps(results,indent=2))
