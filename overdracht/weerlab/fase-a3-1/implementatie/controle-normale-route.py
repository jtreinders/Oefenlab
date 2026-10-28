"""Vergelijk normale route met ongewijzigde A3-basis f7cdb58, met animaties stilgezet."""
from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
import subprocess, threading, functools, shutil, json, os
from playwright.sync_api import sync_playwright, expect

ROOT=Path(__file__).resolve().parents[4]
OUT=Path(__file__).resolve().parent/'browser/normaal'
OUT.mkdir(parents=True,exist_ok=True)
class Baseline(SimpleHTTPRequestHandler):
 def do_GET(self):
  if self.path=='/favicon.ico': self.send_response(204);self.end_headers();return
  path=self.path.split('?')[0].lstrip('/')
  if path.endswith('/'):path+='index.html'
  r=subprocess.run(['git','show','f7cdb58fe8c99946756f7e3229814e9738e0df90:site/'+path],cwd=ROOT,capture_output=True)
  self.send_response(200 if r.returncode==0 else 404)
  self.send_header('Content-Type',self.guess_type(path));self.end_headers();self.wfile.write(r.stdout)
 def log_message(self,*args):pass
class Werkplek(SimpleHTTPRequestHandler):
 def do_GET(self):
  if self.path=='/favicon.ico':self.send_response(204);self.end_headers();return
  return super().do_GET()
 def log_message(self,*args):pass
servers=[ThreadingHTTPServer(('127.0.0.1',8777),Baseline),ThreadingHTTPServer(('127.0.0.1',8778),functools.partial(Werkplek,directory=str(ROOT/'site')))]
for s in servers:threading.Thread(target=s.serve_forever,daemon=True).start()
results=[]
try:
 with sync_playwright() as pw:
  b=pw.chromium.launch(executable_path=shutil.which('chromium'))
  for width in (1280,390):
   for label,port in [('main',8777),('a3',8778)]:
    ctx=b.new_context(viewport={'width':width,'height':900},locale='nl-NL')
    ctx.route('**/favicon.ico',lambda r:r.fulfill(status=204,body=''))
    p=ctx.new_page();p.goto(f'http://127.0.0.1:{port}/aardrijkskunde/weerlab/')
    expect(p.locator('#status')).not_to_be_empty()
    p.locator('#tab-vrij').click();p.locator('#berg').fill('2200')
    p.add_style_tag(content='*,*::before,*::after{animation:none!important;transition:none!important}')
    p.evaluate('document.fonts.ready');p.wait_for_timeout(400);p.screenshot(path=str(OUT/f'normaal-{label}-{width}.png'),full_page=True);ctx.close()
   script="const sharp=require(process.env.SHARP_MODULE||'sharp'); (async()=>{const [a,b]=await Promise.all(process.argv.slice(1).map(p=>sharp(p).ensureAlpha().raw().toBuffer({resolveWithObject:true})));process.stdout.write(JSON.stringify({same:JSON.stringify(a.info)===JSON.stringify(b.info)&&a.data.equals(b.data),width:a.info.width,height:a.info.height}));})();"
   r=subprocess.run(['node','-e',script,str(OUT/f'normaal-main-{width}.png'),str(OUT/f'normaal-a3-{width}.png')],capture_output=True,text=True,check=True)
   info=json.loads(r.stdout);same=info['same']
   results.append({'breedte':width,'pixelgelijk':same,'afmetingen':[info['width'],info['height']]});assert same,results
  b.close()
 (OUT/'normale-route.json').write_text(json.dumps(results,indent=2)+'\n');print(results)
finally:
 for s in servers:s.shutdown();s.server_close()
