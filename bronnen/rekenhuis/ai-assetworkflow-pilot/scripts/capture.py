"""Requested isolated research screenshots only; no game/browser regression suite."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import base64,json,time
P=Path(__file__).resolve().parents[1];url='http://127.0.0.1:8765/bronnen/rekenhuis/ai-assetworkflow-pilot/'
shots=P/'screenshots';shots.mkdir(exist_ok=True)
with sync_playwright() as pw:
 browser=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);page=browser.new_page(viewport={'width':1280,'height':1000},device_scale_factor=1)
 page.goto(url)
 for obj in ['chair','desk','bed','monitors']:
  for v in range(4):
   name=f'svg-{obj}-{v}';data=page.evaluate('''async url=>{let im=new Image();im.src=url;await im.decode();let c=document.createElement('canvas');c.width=c.height=640;c.getContext('2d').drawImage(im,0,0,640,640);return c.toDataURL('image/png').split(',')[1]}''',url+'reference/'+name+'.svg');(P/'reference'/f'{name}.png').write_bytes(base64.b64decode(data))
 # Record original baseline bounds, without scaling them to flatter AI.
 from PIL import Image
 bounds=[]
 for f in sorted((P/'reference').glob('*.png')):
  im=Image.open(f).convert('RGBA');bounds.append(dict(file=f.name,size=list(im.size),bboxAlpha30=im.getchannel('A').point(lambda x:255 if x>=77 else 0).getbbox()))
 (P/'measurements/reference-bounds.json').write_text(json.dumps(bounds,indent=2))
 if not (P/'comparison.html').exists():browser.close();raise SystemExit('references exported; comparison page not yet created')
 errors=[];page.on('pageerror',lambda e:errors.append(str(e)));runs=[]
 for width in [390,768,1280]:
  page.set_viewport_size({'width':width,'height':1000})
  for v in range(4):
   start=time.perf_counter();page.goto(url+f'comparison.html?view={v}');page.locator('img').evaluate_all('(imgs)=>Promise.all(imgs.map(i=>i.decode()))');page.screenshot(path=str(shots/f'{width}-view-{v}.png'),full_page=True)
   runs.append(dict(width=width,view=v,loadAndScreenshotSeconds=time.perf_counter()-start,**page.evaluate('''()=>({scrollWidth:document.documentElement.scrollWidth,clientWidth:document.documentElement.clientWidth,missing:[...document.images].filter(i=>!i.complete||!i.naturalWidth).map(i=>i.src)})''')))
 (P/'measurements/browser.json').write_text(json.dumps(dict(browser=browser.version,dpr=1,errors=errors,runs=runs,physicalDevice=False),indent=2));browser.close()
