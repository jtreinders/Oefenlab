"""Only the explicitly requested isolated phase-1 browser checks."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import json,time
D=Path(__file__).resolve().parent;O=D/'screenshots';O.mkdir(exist_ok=True)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);page=b.new_page(device_scale_factor=1)
 errors=[];bad=[];remote=[];page.on('pageerror',lambda e:errors.append(str(e)));page.on('response',lambda r:bad.append([r.status,r.url]) if r.status>=400 else None);page.on('request',lambda r:remote.append(r.url) if not r.url.startswith('http://127.0.0.1:8765/') else None)
 runs=[]
 for width in [390,768,1280]:
  t=time.perf_counter();page.set_viewport_size({'width':width,'height':1000});page.goto('http://127.0.0.1:8765/bronnen/rekenhuis/bed-quality-final/room.html');page.wait_for_function('window.ready===true');page.locator('img').evaluate_all('(ims)=>Promise.all(ims.map(i=>i.decode()))')
  info=page.evaluate('''()=>({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,missing:[...document.images].filter(i=>!i.naturalWidth).map(i=>i.src),spriteSizes:[...document.querySelectorAll('article')].map(a=>+a.dataset.spriteSize)})''')
  page.screenshot(path=str(O/f'room-{width}.png'),full_page=True)
  page.get_by_role('button').focus();page.keyboard.press('Enter');assert page.get_by_role('button').get_attribute('aria-pressed')=='false'
  assert info['scrollWidth']==width and not info['missing'];runs.append({**info,'seconds':time.perf_counter()-t,'keyboard_shadow_toggle':True})
 page.set_viewport_size({'width':1280,'height':1000});page.goto('http://127.0.0.1:8765/bronnen/rekenhuis/bed-quality-final/comparison.html');page.locator('img').evaluate_all('(ims)=>Promise.all(ims.map(i=>i.decode()))');page.screenshot(path=str(O/'comparison-1280.png'),full_page=True)
 report={'passed':not(errors or bad or remote),'browser':b.version,'dpr':1,'physical_device':False,'runs':runs,'page_errors':errors,'http_errors':bad,'external_requests':remote}
 (D/'browser-validation.json').write_text(json.dumps(report,indent=2));assert report['passed'];b.close()
