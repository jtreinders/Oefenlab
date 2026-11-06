"""Meet koude en gecachte Amazone-tekening; geen fysieke-telefoonbenchmark."""
import json,re,time,subprocess,os,shutil,functools,threading
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[3]
out=Path(os.environ.get('WEERLAB_PERF_OUT','/tmp/weerlab-prestaties.json'));rows=[]
baseline=os.environ.get('WEERLAB_PERF_BASELINE')
class Handler(SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
server=ThreadingHTTPServer(('127.0.0.1',8784),functools.partial(Handler,directory=str(ROOT/'site')))
threading.Thread(target=server.serve_forever,daemon=True).start()
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which('chromium') or shutil.which('chromium-browser'),args=['--no-sandbox','--enable-precise-memory-info']);cdp=b.new_browser_cdp_session()
 for run,version in enumerate(['baseline','actueel']*3 if baseline else ['actueel']*3):
  ctx=b.new_context(viewport={'width':390,'height':1000},reduced_motion='reduce');p=ctx.new_page()
  if version=='baseline':
   for filename in ['regioscenes','procedureel','panorama']:
    body=subprocess.check_output(['git','show',f'{baseline}:bronnen/weerlab/beeld/{filename}.mjs'],text=True,cwd=ROOT).replace('.mjs','.js')
    p.route('**/beeld/'+filename+'.js',lambda r,request,body=body:r.fulfill(status=200,content_type='text/javascript',body=body))
  p.goto('http://127.0.0.1:8784/aardrijkskunde/weerlab/wereld.html');p.locator('#wereldkaart svg').wait_for()
  result=p.evaluate('''async(version)=>{const {SCENES}=await import('./beeld/scenes.js');const {maakPanorama,TEKENAARS}=await import('./beeld/panorama.js');const layers={};for(const [layer,types] of Object.entries(TEKENAARS))for(const [kind,draw] of Object.entries(types))types[kind]=(...args)=>{const start=performance.now();const result=draw(...args);layers[layer]=(layers[layer]||0)+performance.now()-start;return result;};let encode_ms=0;const encode=HTMLCanvasElement.prototype.toDataURL;HTMLCanvasElement.prototype.toDataURL=function(...args){const start=performance.now();const result=encode.apply(this,args);encode_ms+=performance.now()-start;return result;};const t=performance.now();const [cold,parallel]=await Promise.all(version==='baseline'?[maakPanorama(1500,SCENES.amazone)]:[maakPanorama(1500,SCENES.amazone),maakPanorama(1500,SCENES.amazone)]);const t1=performance.now();const warm=await maakPanorama(1500,SCENES.amazone);const t2=performance.now();await Promise.all(Object.values(cold).map(async src=>{const img=new Image();img.src=src;await img.decode();}));const decoded=performance.now();const hashes={};for(const [id,src] of Object.entries(cold)){const bytes=await (await fetch(src)).arrayBuffer();hashes[id]=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),v=>v.toString(16).padStart(2,'0')).join('');}return {cold_ms:t1-t,warm_ms:t2-t1,decode_ms:decoded-t2,layers,encode_ms,hashes,same:cold===warm,concurrent_same:cold===parallel,heap:performance.memory?performance.memory.usedJSHeapSize:null}}''',version)
  page_cdp=ctx.new_cdp_session(p);page_cdp.send('HeapProfiler.collectGarbage');result['heap_after_gc']=p.evaluate('performance.memory ? performance.memory.usedJSHeapSize : null')
  processes=cdp.send('SystemInfo.getProcessInfo')['processInfo'];rss=0
  for proc in processes:
   try:
    status=Path('/proc/'+str(proc['id'])+'/status').read_text();rss+=int(re.search(r'VmRSS:\s+(\d+)',status)[1])*1024
   except (OSError,TypeError):pass
  assert result['same'], 'cacheherhaling moet hetzelfde panorama teruggeven'
  result.update({'run':run+1,'version':version,'browser_rss_bytes':rss,'browser_version':b.version});rows.append(result);print(result,flush=True);ctx.close()
 b.close()
server.shutdown();server.server_close()
if baseline:
 reference=next(r['hashes'] for r in rows if r['version']=='baseline')
 assert all(r['hashes']==reference for r in rows), 'alle zeven lagen moeten bytegelijk blijven'
 assert all(r['concurrent_same'] for r in rows if r['version']=='actueel'), 'parallelle aanvragen moeten één compositie delen'
out.parent.mkdir(parents=True,exist_ok=True);out.write_text(json.dumps(rows,indent=2)+'\n')
