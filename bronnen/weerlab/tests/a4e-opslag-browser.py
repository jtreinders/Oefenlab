"""Opslagweigering blijft zichtbaar; sessie werkt en herstellen bewaart weer."""
import functools,threading,shutil,json,os
from pathlib import Path
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from playwright.sync_api import sync_playwright,expect
ROOT=Path(__file__).resolve().parents[3];OUT=Path(os.environ.get('WEERLAB_OPSLAG_OUT','/tmp/a4e-opslag'));OUT.mkdir(parents=True,exist_ok=True);rows=[]
class Handler(SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
server=ThreadingHTTPServer(('127.0.0.1',8799),functools.partial(Handler,directory=str(ROOT/'site')));threading.Thread(target=server.serve_forever,daemon=True).start()
with sync_playwright() as pw:
 for engine in ['chromium','firefox','webkit']:
  b=getattr(pw,engine).launch(**({'executable_path':shutil.which('chromium'),'args':['--no-sandbox']} if engine=='chromium' else {}))
  for width in [390,768,1280]:
   for mode in ['quota','lezen-en-schrijven']:
    ctx=b.new_context(viewport={'width':width,'height':1000},reduced_motion='reduce');p=ctx.new_page();errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
    ctx.add_init_script('''(()=>{const get=Storage.prototype.getItem,set=Storage.prototype.setItem;window.__blokkeer=get.call(sessionStorage,'weerlab_test_hersteld')!=='ja';Storage.prototype.getItem=function(k){if(window.__blokkeer&&MODE==='lezen-en-schrijven')throw Error('geblokkeerd');return get.call(this,k);};Storage.prototype.setItem=function(k,v){if(window.__blokkeer)throw new DOMException('vol','QuotaExceededError');return set.call(this,k,v);};})()'''.replace('MODE',json.dumps(mode)))
    p.goto('http://127.0.0.1:8799/aardrijkskunde/weerlab/wereld.html?proef=waterbalans#regio=sahara');p.wait_for_function("document.querySelector('#regio-scene')?.dataset.landschap==='klaar'",timeout=60000)
    p.locator('#water-eigenvraag').fill('Mijn tekst blijft in deze sessie');expect(p.locator('#opslag-status')).to_be_visible();expect(p.locator('#opslag-status')).to_contain_text('Lokaal bewaren lukt niet');assert p.locator('#opslag-status').get_attribute('role')=='status'
    for tab in ['oefenen','vrij']:p.locator('[data-tab='+tab+']').click()
    expect(p.locator('#water-eigenvraag')).to_have_value('Mijn tekst blijft in deze sessie');assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
    p.evaluate("window.__blokkeer=false;sessionStorage.setItem('weerlab_test_hersteld','ja')");p.locator('#water-eigenvraag').fill('Hersteld lokaal bewaard');expect(p.locator('#opslag-status')).to_be_hidden();p.reload();p.wait_for_function("document.querySelector('#regio-scene')?.dataset.landschap==='klaar'",timeout=60000);expect(p.locator('#water-eigenvraag')).to_have_value('Hersteld lokaal bewaard');expect(p.locator('#opslag-status')).to_be_hidden();assert not errors,errors
    rows.append(dict(engine=engine,browser=b.version,width=width,mode=mode,recovery=True,ok=True));(OUT/'results.json').write_text(json.dumps(rows,indent=2));ctx.close();print(engine,width,mode,'geslaagd',flush=True)
  b.close()
server.shutdown();server.server_close()
