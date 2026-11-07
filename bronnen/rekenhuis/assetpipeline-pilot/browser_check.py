"""Run isolated Chromium proof and benchmarks against local HTTP server."""
from pathlib import Path
import json,time,statistics,platform,subprocess
from playwright.sync_api import sync_playwright
P=Path(__file__).resolve().parent
BASE='http://127.0.0.1:8000';URL=BASE+'/bronnen/rekenhuis/assetpipeline-pilot/comparison.html'
fixture=subprocess.check_output(['node','--input-type=module','-e',"import {newGame} from './site/wiskunde/rekenhuis/storage.mjs';console.log(JSON.stringify(newGame()))"],text=True).strip()
results={'host':platform.platform(),'browser':'Chromium /usr/bin/chromium','runs':[],'limits':'Desktop host, emulated viewport; no physical phone, Safari or independent recognition study.'}
with sync_playwright() as pw:
 browser=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);results['browserVersion']=browser.version
 for width in (390,768,1280):
  ctx=browser.new_context(viewport={'width':width,'height':1000},device_scale_factor=1,reduced_motion='reduce',is_mobile=width==390,has_touch=width==390)
  ctx.add_init_script("localStorage.setItem('rekenhuis_v1',"+json.dumps(fixture)+");localStorage.setItem('rekenhuis-pilot-sentinel','unchanged');")
  page=ctx.new_page();errors=[];external=[];bad=[]
  page.on('pageerror',lambda e:errors.append(str(e)))
  page.on('console',lambda e:errors.append(e.text) if e.type=='error' else None)
  page.on('request',lambda r:external.append(r.url) if not r.url.startswith(BASE) else None)
  page.on('response',lambda r:bad.append({'status':r.status,'url':r.url}) if r.status>=400 else None)
  t=time.perf_counter();page.goto(URL);page.wait_for_function('window.pilotReady===true');page.evaluate("Promise.all([...document.images].map(i=>i.decode()))")
  # SVG <image> decoding verified explicitly, including images inside room/detail SVG.
  page.evaluate("Promise.all([...document.querySelectorAll('svg image')].map(el=>new Promise((resolve,reject)=>{const i=new Image();i.onload=()=>i.decode().then(resolve,reject);i.onerror=reject;i.src=el.getAttribute('href')})))")
  load=(time.perf_counter()-t)*1000
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
  before=page.evaluate('JSON.stringify({...localStorage})')
  for r in range(4):
   page.select_option('#rotation',str(r));assert page.locator('#status').inner_text()==f'{r*90}°'
   assert page.evaluate('window.pilot.rotation')==r
  # Real keyboard activation, plus hidden-name button.
  page.select_option('#rotation','0');page.focus('#rotate');page.keyboard.press('Enter');assert page.locator('#status').inner_text()=='90°'
  page.focus('#blind');page.keyboard.press('Space');assert page.locator('#blind').get_attribute('aria-pressed')=='true'
  page.keyboard.press('Space');page.select_option('#rotation','0');page.wait_for_timeout(100)
  page.screenshot(path=str(P/'screenshots'/f'chromium-{width}.png'),full_page=True)
  if width==1280:
   for r in range(1,4):
    page.select_option('#rotation',str(r));page.wait_for_timeout(80);page.locator('#cards').screenshot(path=str(P/'screenshots'/f'chromium-rotatie-{r}.png'))
  assert page.evaluate('JSON.stringify({...localStorage})')==before
  page.reload();page.wait_for_function('window.pilotReady===true');assert page.evaluate('JSON.stringify({...localStorage})')==before
  metrics=page.evaluate('''async()=>{
   const out={};
   for(const v of pilot.variants){
    const decode=[];const draw=[];const bounds=[];
    for(let sample=0;sample<9;sample++){
     const imgs=[];let start=performance.now();
     for(let r=0;r<4;r++){let img=new Image();img.src=v.path(r)+(sample===0?'?cold='+Date.now():'');await img.decode();imgs.push(img);}
     decode.push(performance.now()-start);
     const c=document.createElement('canvas');c.width=c.height=640;const cx=c.getContext('2d');
     start=performance.now();for(let j=0;j<100;j++)for(const img of imgs)cx.drawImage(img,0,0,320,320);
     // Readback forces completion; report includes readback, not only command enqueue.
     cx.getImageData(0,0,640,640);draw.push((performance.now()-start)/100);
    }
    for(let r=0;r<4;r++){
     const img=new Image();img.src=v.path(r);await img.decode();const c=document.createElement('canvas');c.width=c.height=640;const x=c.getContext('2d');x.drawImage(img,0,0,640,640);const data=x.getImageData(0,0,640,640).data;let minX=640,minY=640,maxX=0,maxY=0;
     for(let y=0;y<640;y++)for(let z=0;z<640;z++)if(data[(y*640+z)*4+3]>=77){minX=Math.min(minX,z);maxX=Math.max(maxX,z);minY=Math.min(minY,y);maxY=Math.max(maxY,y);}
     bounds.push({rotation:r,logicalBbox:[minX/2,minY/2,(maxX+1)/2,(maxY+1)/2],widthAtRoomPx:(maxX-minX+1)/2*document.querySelector('.room').getBoundingClientRect().width/680*1.2});
    }
    out[v.id]={decodeFourMs:decode,drawFourWithReadbackMs:draw,bounds};
   }
   const render=[];for(let i=0;i<5;i++)pilot.render();for(let i=0;i<9;i++){let t=performance.now();for(let n=0;n<30;n++)pilot.setRotation(n%4);render.push((performance.now()-t)/30);}
   return {variants:out,threeRoomsDomRenderMs:render,navigation:performance.getEntriesByType('navigation')[0].toJSON()};
  }''')
  assert not errors and not external and not bad,(errors,external,bad)
  results['runs'].append({'width':width,'dpr':1,'pageReadyMs':load,'noOverflow':True,'fourRotations':True,'keyboard':True,'storageUnchanged':True,'errors':errors,'external':external,'badResponses':bad,'measurements':metrics});ctx.close()
 # Prove comparison page still loads with all storage access denied.
 ctx=browser.new_context();ctx.add_init_script("Object.defineProperty(window,'localStorage',{get(){throw new Error('blocked for pilot test')}})");p=ctx.new_page();p.goto(URL);p.wait_for_function('window.pilotReady===true');p.click('#rotate');assert p.locator('#status').inner_text()=='90°';results['blockedStoragePass']=True;ctx.close();browser.close()
(P/'measurements'/'browser.json').write_text(json.dumps(results,indent=2)+'\n');print(json.dumps({'pass':True,'viewports':[390,768,1280],'screenshots':6,'blockedStoragePass':True}))
