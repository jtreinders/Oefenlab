"""Vergelijk normale route met PR-head vóór A2.1, met animaties stilgezet."""
from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
import subprocess, threading, functools, shutil, json
from playwright.sync_api import sync_playwright
from PIL import Image, ImageChops
ROOT=Path(__file__).resolve().parents[3]
OUT=Path(__file__).resolve().parent
class Baseline(SimpleHTTPRequestHandler):
 def do_GET(self):
  if self.path=='/favicon.ico': self.send_response(204);self.end_headers();return
  path=self.path.split('?')[0].lstrip('/')
  if path.endswith('/'):path+='index.html'
  r=subprocess.run(['git','show','4e7b7c586218bf5abd3043b401d4e8861bc30e1d:site/'+path],cwd=ROOT,capture_output=True)
  self.send_response(200 if r.returncode==0 else 404)
  self.send_header('Content-Type',self.guess_type(path));self.end_headers();self.wfile.write(r.stdout)
 def log_message(self,*args):pass
servers=[ThreadingHTTPServer(('127.0.0.1',8775),Baseline),ThreadingHTTPServer(('127.0.0.1',8776),functools.partial(SimpleHTTPRequestHandler,directory=str(ROOT/'site')))]
for s in servers:threading.Thread(target=s.serve_forever,daemon=True).start()
results=[]
try:
 with sync_playwright() as pw:
  b=pw.chromium.launch(executable_path=shutil.which('chromium'))
  for width in (1280,390):
   for label,port in [('a2',8775),('a21',8776)]:
    ctx=b.new_context(viewport={'width':width,'height':900},locale='nl-NL')
    ctx.route('**/favicon.ico',lambda r:r.fulfill(status=204,body=''))
    p=ctx.new_page();p.goto(f'http://127.0.0.1:{port}/aardrijkskunde/weerlab/')
    p.locator('#tab-vrij').click();p.locator('#berg').fill('2200')
    p.add_style_tag(content='*,*::before,*::after{animation:none!important;transition:none!important}')
    p.evaluate('document.fonts.ready');p.screenshot(path=str(OUT/f'normaal-{label}-{width}.png'),full_page=True);ctx.close()
   a=Image.open(OUT/f'normaal-a2-{width}.png').convert('RGB');c=Image.open(OUT/f'normaal-a21-{width}.png').convert('RGB')
   same=a.size==c.size and ImageChops.difference(a,c).getbbox() is None
   results.append({'breedte':width,'pixelgelijk':same,'afmetingen':a.size});assert same,results
  b.close()
 (OUT/'normale-route.json').write_text(json.dumps(results,indent=2)+'\n');print(results)
finally:
 for s in servers:s.shutdown();s.server_close()
