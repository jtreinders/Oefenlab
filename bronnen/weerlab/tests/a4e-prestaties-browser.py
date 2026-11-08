"""A4d/A4e in dezelfde browser: render, invoer, herberekeningen, heap en RSS.
Versies afwisselen; geen absolute mobiele-hardwareclaim. Alleen expliciet verzoek.
"""
import functools,threading,shutil,subprocess,json,time,re,os
from pathlib import Path
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[3];PREFIX='site/aardrijkskunde/weerlab/';REF=os.environ.get('WEERLAB_A4E_BASELINE','ff36812831eb3de0d74b25c879ac08ee6794e4b4');OUT=Path(os.environ.get('WEERLAB_A4E_PERF_OUT','/tmp/weerlab-a4e-prestaties.json'))
paths=subprocess.check_output(['git','ls-tree','-r','--name-only',REF,PREFIX],cwd=ROOT,text=True).splitlines()
texts={}
for version in ['baseline','current']:
 texts[version]={}
 for path in paths:
  if Path(path).suffix not in ['.js','.css','.html']:continue
  body=subprocess.check_output(['git','show',REF+':'+path],cwd=ROOT,text=True) if version=='baseline' else (ROOT/path).read_text()
  if path.endswith('/kern/regionaal-water.js'):
   body=body.replace('export function waterDag(voorraad,invoer={}){','export function waterDag(voorraad,invoer={}){globalThis.__waterdagen=(globalThis.__waterdagen||0)+1;')
  texts[version][path.removeprefix('site/')]=body
 # Nieuwe A4d-modules ook via dezelfde onderscheppingsroute laden.
 if version=='current':
  for p in (ROOT/PREFIX).rglob('*.js'):
   key=p.relative_to(ROOT/'site').as_posix()
   if key not in texts[version]:texts[version][key]=p.read_text()
class Handler(SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
server=ThreadingHTTPServer(('127.0.0.1',8795),functools.partial(Handler,directory=str(ROOT/'site')));threading.Thread(target=server.serve_forever,daemon=True).start()
rows=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which('chromium'),args=['--no-sandbox','--enable-precise-memory-info']);cdp=b.new_browser_cdp_session()
 for run,version in enumerate(['baseline','current']*3):
  ctx=b.new_context(viewport={'width':390,'height':1000},reduced_motion='reduce');p=ctx.new_page();errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
  def route(r):
   key=r.request.url.split(':8795/',1)[-1].split('?',1)[0];body=texts[version].get(key)
   if body is None:r.continue_()
   else:r.fulfill(status=200,body=body,content_type='text/javascript' if key.endswith('.js') else 'text/css' if key.endswith('.css') else 'text/html')
  ctx.route('**/*',route);ctx.route('**/favicon.ico',lambda r:r.fulfill(status=204,body=''))
  start=time.perf_counter();p.goto('http://127.0.0.1:8795/aardrijkskunde/weerlab/wereld.html?proef=waterbalans#regio=amazone');p.wait_for_function("document.querySelector('#regio-scene')?.dataset.landschap==='klaar'",timeout=60000);p.evaluate('document.fonts.ready');render=(time.perf_counter()-start)*1000
  changes=p.evaluate('''async()=>{const s=document.querySelector('#water-schuif');const rows=[];for(const value of [20,40,60,80,20]){const before=globalThis.__waterdagen||0,start=performance.now();s.value=value;s.dispatchEvent(new Event('input',{bubbles:true}));const handler_ms=performance.now()-start;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));rows.push({value,handler_ms,paint_ms:performance.now()-start,dagberekeningen:(globalThis.__waterdagen||0)-before});}return rows;}''')
  unchanged=p.evaluate('''()=>{const before=globalThis.__waterdagen||0;const d=document.querySelector('#water-dag');d.value=20;d.dispatchEvent(new Event('input'));document.querySelector('#water-pauze').click();return (globalThis.__waterdagen||0)-before;}''')
  grafieken=p.evaluate('''async()=>{const s=document.querySelector('#water-grafiek [data-grafiekkeuze]'),rows=[];for(const key of ['water','afvoer','sneeuw','bodem']){const t=performance.now();s.value=key;s.dispatchEvent(new Event('change'));const handler_ms=performance.now()-t;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));rows.push({key,handler_ms,paint_ms:performance.now()-t});}return rows;}''')
  pagecdp=ctx.new_cdp_session(p);pagecdp.send('HeapProfiler.collectGarbage');heap=p.evaluate('performance.memory?performance.memory.usedJSHeapSize:null');rss=0
  for proc in cdp.send('SystemInfo.getProcessInfo')['processInfo']:
   try:rss+=int(re.search(r'VmRSS:\s+(\d+)',Path('/proc/'+str(proc['id'])+'/status').read_text())[1])*1024
   except (OSError,TypeError):pass
  navigaties=[]
  for regio in ['sahara','griekenland','canada','groenland','amazone']*2:
   t=time.perf_counter();p.evaluate('(id)=>location.hash="regio="+id',regio);p.wait_for_function('(id)=>document.querySelector("#regio-scene")?.dataset.landschap==="klaar"&&document.querySelector("#regio-route h2")?.textContent===({sahara:"Sahara",griekenland:"Griekenland",canada:"Binnenland van Canada",groenland:"Groenland",amazone:"Amazonegebied"})[id]',arg=regio,timeout=60000);pagecdp.send('HeapProfiler.collectGarbage');navigaties.append({'regio':regio,'ms':1000*(time.perf_counter()-t),'heap':p.evaluate('performance.memory.usedJSHeapSize')})
  fcp=p.evaluate("performance.getEntriesByName('first-contentful-paint')[0]?.startTime??null")
  row={'fcp_ms':fcp,'grafieken':grafieken,'navigaties':navigaties,'run':run+1,'version':version,'render_ms':render,'wijzigingen':changes,'dag_pauze_herberekeningen':unchanged,'heap_na_gc':heap,'chromium_rss':rss,'browser':b.version};rows.append(row);assert not errors,errors
  if version=='current':assert unchanged==0;assert changes[-1]['dagberekeningen']==0
  print(version,round(render),'ms; dag/pauze',unchanged,flush=True);ctx.close()
 b.close()
server.shutdown();server.server_close();OUT.parent.mkdir(parents=True,exist_ok=True);OUT.write_text(json.dumps({'baseline':REF,'viewport':[390,1000],'runs':rows},indent=2)+'\n')
