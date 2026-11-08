"""Actual isolated Chromium captures, no production app/save mutation."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import http.server,threading,json,functools,time
P=Path(__file__).resolve().parents[1];root=P.parents[2]
handler=functools.partial(http.server.SimpleHTTPRequestHandler,directory=str(root))
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),handler)
threading.Thread(target=server.serve_forever,daemon=True).start();port=server.server_port
results=[]
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox'])
  for width in [390,768,1280]:
   ctx=b.new_context(viewport={'width':width,'height':900},device_scale_factor=1);page=ctx.new_page();errors=[];requests=[]
   page.on('pageerror',lambda err:errors.append(str(err)))
   page.on('response',lambda res:errors.append(f'HTTP {res.status} {res.url}') if res.status>=400 else None)
   page.on('request',lambda req:requests.append(req.url))
   page.goto(f'http://127.0.0.1:{port}/bronnen/rekenhuis/retro-arcade-pilot/comparison.html',wait_until='networkidle')
   page.evaluate('Promise.all(Array.from(document.images).map(i=>i.decode()))')
   page.screenshot(path=str(P/f'screenshots/comparison-{width}.png'),full_page=True)
   for r in range(4):
    page.locator(f'button[data-r="{r}"]').click()
    page.evaluate('Promise.all(Array.from(document.images).map(i=>i.decode()))')
    page.wait_for_function('Array.from(document.querySelectorAll("svg image")).every(i=>i.href.baseVal)')
    page.wait_for_timeout(150)
    page.locator('#room').screenshot(path=str(P/f'screenshots/room-{width}-view-{r}.png'))
   over=page.evaluate('document.documentElement.scrollWidth>innerWidth')
   missing=page.evaluate('Array.from(document.images).filter(i=>!i.complete||i.naturalWidth===0).map(i=>i.src)')
   svg_images=page.locator('#room svg image').evaluate_all('(ims)=>Promise.all(ims.map(i=>new Promise(resolve=>{let t=new Image();t.onload=()=>resolve({href:i.href.baseVal,ok:true});t.onerror=()=>resolve({href:i.href.baseVal,ok:false});t.src=i.href.baseVal})))')
   external=[u for u in requests if not u.startswith(f'http://127.0.0.1:{port}/')]
   results.append({'width':width,'height':900,'DPR':1,'browser':b.version,'overflow':over,'missing':missing,'svgImages':svg_images,'pageOrHTTPerrors':errors,'externalRequests':external})
   assert not over and not missing and not errors and not external and all(x['ok'] for x in svg_images)
   ctx.close()
  b.close()
finally:server.shutdown()
(P/'measurements/browser-check.json').write_text(json.dumps(results,indent=2));print('PASS: 3 widths × 4 rotations; actual isolated screenshots, no overflow/missing/external/error')
