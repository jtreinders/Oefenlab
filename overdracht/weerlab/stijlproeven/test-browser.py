import json,shutil,time
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parent;out=root/'schermafbeeldingen';out.mkdir(exist_ok=True)
# Start vooraf: python3 -m http.server 8773 (in de repository-root).
reference=None
report={'views':[],'errors':[],'requests':[]}
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which('chromium'),args=['--no-sandbox','--enable-unsafe-swiftshader'])
 for w in (1280,390):
  for style in ('a','b','c','index'):
   p=b.new_page(viewport={'width':w,'height':900},reduced_motion='reduce')
   p.on('console',lambda m:report['errors'].append(m.text) if m.type=='error' and 'context' not in m.text.lower() else None)
   p.on('pageerror',lambda e:report['errors'].append(str(e)))
   p.on('response',lambda r:report['errors'].append(str(r.status)+' '+r.url) if r.status>=400 else None)
   p.on('request',lambda r:report['requests'].append(r.url) if not r.url.startswith(('http://127.0.0.1:8773','data:','blob:')) else None)
   t=time.monotonic();p.goto('http://127.0.0.1:8773/overdracht/weerlab/stijlproeven/'+style+'.html');p.wait_for_timeout(1800)
   assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),(style,w,'overflow')
   if style!='index':
    result=p.evaluate('window.stijlResultaat')
    assert result
    if reference is None:reference=result
    assert result==reference,'modeluitkomsten verschillen'
    if style=='c':
     p.wait_for_function('window.stijlViewer?.el.dataset.ready==="true"')
     assert p.locator('.ol-ruimte-beeld canvas').is_visible()
     p.get_by_role('button',name='Draai 3D-beeld linksom').click();p.get_by_role('button',name='Beginstand').click()
    p.screenshot(path=str(out/f'{style}-{w}.png'),full_page=True)
    p.locator('#processen').focus();p.keyboard.press('Enter');assert p.locator('#processen').get_attribute('aria-pressed')=='true'
    p.locator('#uitleg').focus();p.keyboard.press('Space');assert p.locator('#details').is_visible()
    if style=='c':
     p.evaluate('window.stijlViewer.renderer.domElement.dispatchEvent(new Event("webglcontextlost",{cancelable:true}))');p.wait_for_timeout(200)
     assert p.evaluate('window.stijlViewer.mode==="2d"')
     assert p.locator('#beeld canvas').is_visible()
     p.screenshot(path=str(out/f'c-terugval-{w}.png'),full_page=True)
   else:p.screenshot(path=str(out/f'overzicht-{w}.png'),full_page=True)
   report['views'].append({'style':style,'width':w,'loadAndCaptureMs':round((time.monotonic()-t)*1000)})
   p.close()
 # Initial WebGL failure, separate from context loss.
 p=b.new_page();p.add_init_script('const orig=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,...a){return /webgl/i.test(t)?null:orig.call(this,t,...a)}');p.goto('http://127.0.0.1:8773/overdracht/weerlab/stijlproeven/c.html');p.wait_for_timeout(1500);assert p.locator('#beeld canvas').is_visible();assert p.locator('[data-status]').inner_text().startswith('3D is op dit apparaat niet beschikbaar')
 b.close()
(root/'browser-resultaten.json').write_text(json.dumps(report,indent=2))
assert not report['errors'],report['errors'];assert not report['requests'],report['requests'];print(json.dumps(report,indent=2))
