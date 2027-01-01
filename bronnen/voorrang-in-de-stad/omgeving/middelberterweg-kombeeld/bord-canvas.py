"""Render exact existing H1/H2 game artwork into local analysis PNGs only."""
from pathlib import Path
import hashlib,base64,mimetypes,json
from playwright.sync_api import sync_playwright
B=Path(__file__).parent;R=B.parent/'runtime-2779';out={}
with sync_playwright() as q:
 b=q.chromium.launch(executable_path=str(B.parent/'route-audit/browser-cache/chromium'),headless=True,args=['--no-sandbox','--disable-dev-shm-usage']);p=b.new_page()
 def f(r):
  n=r.request.url.rsplit('/',1)[1]
  if n=='render.html':r.fulfill(status=200,content_type='text/html',body='<style>@font-face{font-family:Overpass;src:url(overpass.woff2)}</style>');return
  a=R/n;assert n in ['overpass.woff2','borden.js'];r.fulfill(status=200,body=a.read_bytes(),content_type=mimetypes.guess_type(n)[0] or 'application/octet-stream')
 p.route('http://audit.local/**',f);p.goto('http://audit.local/render.html');p.evaluate('document.fonts.load("800 52px Overpass")')
 for n in ('H1','H2'):
  png=p.evaluate('''async code=>{const {tekenBord}=await import('./borden.js');let c=document.createElement('canvas');c.width=c.height=256;let g=c.getContext('2d');if(!tekenBord(g,code+'Groningen'))throw Error('Unknown');return c.toDataURL('image/png').split(',')[1]}''',n);d=base64.b64decode(png);(B/(n+'.png')).write_bytes(d);out[n]=hashlib.sha256(d).hexdigest()
 b.close()
out.update({n:hashlib.sha256((R/n).read_bytes()).hexdigest() for n in ['borden.js','overpass.woff2']});(B/'canvas-hashes.json').write_text(json.dumps(out,indent=2));print(out)
