"""Pixelbehoud, parallelle cache en atlasfallback. Alleen op expliciet verzoek."""
import functools,threading,shutil,subprocess,json,os
from pathlib import Path
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[3]
BASE=os.environ.get('WEERLAB_PERF_BASELINE','31f3ae3')
class Handler(SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
server=ThreadingHTTPServer(('127.0.0.1',8785),functools.partial(Handler,directory=str(ROOT/'site')))
threading.Thread(target=server.serve_forever,daemon=True).start()
results={}
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which('chromium'),args=['--no-sandbox'])
 for mode in ['baseline','actueel','fallback']:
  ctx=b.new_context();p=ctx.new_page()
  if mode=='baseline':
   for name in ['regioscenes','procedureel','panorama']:
    body=subprocess.check_output(['git','show',f'{BASE}:bronnen/weerlab/beeld/{name}.mjs'],cwd=ROOT,text=True).replace('.mjs','.js')
    p.route('**/beeld/'+name+'.js',lambda r,request,body=body:r.fulfill(status=200,content_type='text/javascript',body=body))
  if mode=='fallback':p.route('**/amazone-sprites.png',lambda r:r.fulfill(status=200,content_type='image/png',body=b'onleesbaar'))
  p.goto('http://127.0.0.1:8785/aardrijkskunde/weerlab/wereld.html')
  results[mode]=p.evaluate('''async mode=>{
   const {SCENES}=await import('./beeld/scenes.js');const {maakPanorama}=await import('./beeld/panorama.js');
   const hashes={};let concurrent=true;
   for(const [id,scene] of Object.entries(SCENES)){
    if(mode==='fallback'&&id!=='amazone')continue;
    for(const h of (id==='gematigd'?[0,1500,3000]:[1500])){
     const [a,b]=await Promise.all([maakPanorama(h,scene),maakPanorama(h,scene)]);
     if(mode!=='baseline')concurrent&&=a===b;
     for(const [layer,src] of Object.entries(a)){
      const bytes=await(await fetch(src)).arrayBuffer();
      hashes[id+':'+h+':'+layer]=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),v=>v.toString(16).padStart(2,'0')).join('');
     }
    }
   }
   let cache_lru=null,retry=null;
   if(mode==='actueel'){
    const refs={};for(const id of ['amazone','sahara','griekenland-zomer','canada-zomer'])refs[id]=await maakPanorama(1500,SCENES[id]);
    await maakPanorama(1500,SCENES.amazone);await maakPanorama(1500,SCENES.groenland);
    cache_lru=(await maakPanorama(1500,SCENES.amazone))===refs.amazone&&(await maakPanorama(1500,SCENES.sahara))!==refs.sahara;
    const scene={...SCENES.sahara,id:'test-herstel'},fout={...scene,illustratie:{...scene.illustratie,water:{...scene.illustratie.water,soort:'onbekend'}}};
    let geweigerd=false;try{await maakPanorama(1500,fout);}catch{geweigerd=true;}
    retry=geweigerd&&!!(await maakPanorama(1500,scene)).water;
   }
   return {hashes,concurrent,cache_lru,retry};}''',mode)
  ctx.close();print(mode,len(results[mode]['hashes']),'lagen',flush=True)
 b.close()
server.shutdown();server.server_close()
assert results['baseline']['hashes']==results['actueel']['hashes'],'pixelregressie'
assert results['actueel']['cache_lru'] and results['actueel']['retry'],'cachebegrenzing of herstel mislukt'
assert results['actueel']['concurrent'] and results['fallback']['concurrent'],'dubbele opbouw'
assert all(results['actueel']['hashes'][k]==v for k,v in results['fallback']['hashes'].items()),'fallback wijkt af'
print('Alle lagen bytegelijk, gelijktijdige verzoeken gedeeld, fallback bytegelijk.')
