"""Regionale publicatiecontrole; alleen lokale site, eigen uitvoermap."""
import json,time,shutil,os,functools,threading
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
from playwright.sync_api import sync_playwright,expect
ROOT=Path(__file__).resolve().parents[3];OUT=Path(os.environ.get('WEERLAB_BROWSER_OUT','/tmp/weerlab-regiomatrix'));OUT.mkdir(parents=True,exist_ok=True)
BASE='http://127.0.0.1:8783';results=[];checks=[];failures=[];skipped=[]
class Handler(SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
server=ThreadingHTTPServer(('127.0.0.1',8783),functools.partial(Handler,directory=str(ROOT/'site')))
threading.Thread(target=server.serve_forever,daemon=True).start()
def ready(p,selector='#regio-scene'):
 p.wait_for_function('(s)=>document.querySelector(s)?.dataset.landschap === "klaar"',arg=selector,timeout=60000)
 p.evaluate('''async s=>{await document.fonts.ready;await Promise.all([...document.querySelectorAll(s+' image')].map(e=>new Promise((resolve,reject)=>{const i=new Image();i.onload=resolve;i.onerror=()=>reject(Error('beeld ontbreekt'));i.src=e.getAttribute('href')})))}''',selector)
def overflow(p):assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),'overflow'
with sync_playwright() as pw:
 for engine in ['chromium','firefox','webkit']:
  typ=getattr(pw,engine)
  if engine!='chromium' and not Path(typ.executable_path).exists():skipped.append({'engine':engine,'reason':'browser niet geïnstalleerd'});continue
  b=typ.launch(**({'executable_path':shutil.which('chromium'),'args':['--no-sandbox']} if engine=='chromium' else {}))
  for width in [390,768,1280]:
   ctx=b.new_context(viewport={'width':width,'height':1000},device_scale_factor=1,reduced_motion='reduce',has_touch=True,locale='nl-NL');ctx.route('**/favicon.ico',lambda r:r.fulfill(status=204,body=''))
   p=ctx.new_page();errors=[];missing=[];external=[]
   p.on('pageerror',lambda e:errors.append(str(e)));p.on('console',lambda m:errors.append(m.text) if m.type=='error' else None)
   p.on('response',lambda r:missing.append(r.url) if r.status>=400 else None)
   p.on('request',lambda r:external.append(r.url) if not r.url.startswith((BASE,'data:','blob:','about:')) else None)
   for region in ['amazone','sahara','griekenland','canada','groenland']:
    try:
     start=time.perf_counter();p.goto(BASE+'/aardrijkskunde/weerlab/wereld.html#regio='+region);ready(p);elapsed=(time.perf_counter()-start)*1000;overflow(p)
     heap=p.evaluate('performance.memory ? {used:performance.memory.usedJSHeapSize,total:performance.memory.totalJSHeapSize} : null')
     variants=['zomer','winter'] if region in ['griekenland','canada'] else ['standaard']
     for season in variants:
      if region=='griekenland':p.locator('[data-seizoen='+season+']').click();ready(p);expect(p.locator('[data-seizoen='+season+']')).to_have_attribute('aria-pressed','true')
      if region=='canada':p.locator('#jaar-maand').fill('9' if season=='zomer' else '4')
      filename=f'{engine}-{region}-{season}-{width}.png';p.locator('#regio-scene').screenshot(path=str(OUT/filename));overflow(p)
      results.append({'engine':engine,'width':width,'region':region,'season':season,'render_ms':round(elapsed),'heap':heap,'screenshot':filename})
     p.locator('.atlas-regiolagen summary').click()
     for check in p.locator('[data-regiolaag]').all():
      layer=check.get_attribute('data-regiolaag');check.uncheck();expect(p.locator('#regio-scene g[data-layer='+layer+']')).to_have_attribute('visibility','hidden');check.check();expect(p.locator('#regio-scene g[data-layer='+layer+']')).to_have_attribute('visibility','visible')
     if region=='canada':
      p.locator('#jaar-speel').click();expect(p.locator('#jaar-speel')).to_have_attribute('aria-pressed','true');p.locator('#jaar-speel').click();expect(p.locator('#jaar-speel')).to_have_attribute('aria-pressed','false')
      month=p.locator('#jaar-maand').input_value();p.reload();ready(p);expect(p.locator('#jaar-maand')).to_have_value(month)
     p.locator('#regio-vergelijk').select_option('sahara' if region!='sahara' else 'amazone');p.wait_for_function("document.querySelector('#regio-scene-2')?.dataset.landschap==='klaar'",timeout=60000)
     overflow(p)
     p.locator('#regio-route > a').focus();p.keyboard.press('Enter');expect(p.locator('#wereld-route')).to_be_visible()
     p.locator('[data-tab=uitleg]').click();p.locator('[data-tab=oefenen]').click();p.locator('[data-tab=vrij]').click();overflow(p)
     assert not errors,errors;assert not missing,missing;assert not external,external
     checks.append({'engine':engine,'width':width,'region':region})
    except Exception as e:failures.append({'engine':engine,'width':width,'region':region,'error':str(e)});print(failures[-1],flush=True)
   try:
    p.goto(BASE+'/aardrijkskunde/weerlab/index.html?proef=landschap');ready(p,'#scene');overflow(p);p.locator('#scene').screenshot(path=str(OUT/f'{engine}-a31-{width}.png'));results.append({'engine':engine,'width':width,'region':'a31','screenshot':f'{engine}-a31-{width}.png'});assert not errors,errors;assert not missing,missing;checks.append({'engine':engine,'width':width,'region':'a31'})
   except Exception as e:failures.append({'engine':engine,'width':width,'region':'a31','error':str(e)})
   ctx.close();print(engine,width,'gereed',flush=True)
  b.close()
server.shutdown();server.server_close()
(OUT/'results.json').write_text(json.dumps({'checks':checks,'results':results,'failures':failures,'skipped':skipped},indent=2));print('Geslaagd:',len(checks),'mislukt:',len(failures),'overgeslagen:',len(skipped),flush=True)
raise SystemExit(bool(failures))
