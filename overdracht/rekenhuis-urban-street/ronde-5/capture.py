"""Directe screenshots + identieke renderproef; run: python3 .../capture.py voor|na."""
import asyncio,json,sys,statistics,os
from pathlib import Path
from playwright.async_api import async_playwright
ROOT=Path(__file__).resolve().parents[3]
OUT=Path(__file__).parent/sys.argv[1]
BASE=os.environ.get('REKENHUIS_URL','http://localhost:8099/wiskunde/rekenhuis/')
ASSETS=Path(os.environ.get('REKENHUIS_ASSETS',str(ROOT/'site/wiskunde/rekenhuis/assets/urban-trial')))
BROWSER=os.environ.get('REKENHUIS_BROWSER','/usr/bin/chromium')
async def main():
 OUT.mkdir(parents=True,exist_ok=True)
 report={'browser':None,'scenes':[],'assets':[]}
 async with async_playwright() as p:
  browser=await p.chromium.launch(executable_path=BROWSER,args=['--no-sandbox'])
  report['browser']=browser.version
  for width in [390,768,1280]:
   for mode in ['1','atelier']:
    page=await browser.new_page(viewport={'width':width,'height':1000},has_touch=True)
    await page.goto(BASE+'?urbanproef=1&urbanvoorbeeld='+mode)
    await page.wait_for_function('document.querySelectorAll("#objects image").length===9 && document.querySelector("main").getAttribute("aria-busy")!=="true"')
    await page.wait_for_load_state('networkidle')
    name='jongerenkamer' if mode=='1' else mode
    await page.locator('.room-stage').screenshot(path=str(OUT/f'{width}-{name}.png'))
    result=await page.evaluate('''async(mode)=>{
const {renderScene}=await import('./renderer.mjs');const s=JSON.parse(localStorage.getItem(mode==='1'?'rekenhuis_urban_voorbeeld_v1':'rekenhuis_urban_atelier_v1'));
const svg=document.querySelector('#world'),options={style:'cozy-nature',roomId:s.design.house.roomId,camera:{x:0,y:0,zoom:1},profile:'urban-trial'};
for(let n=0;n<3;n++)renderScene(svg,s,options);
const times=[];for(let j=0;j<3;j++){const start=performance.now();for(let n=0;n<30;n++)renderScene(svg,s,options);times.push(performance.now()-start)}
return {times,elements:svg.querySelectorAll('*').length,heap:performance.memory?.usedJSHeapSize??null,overflow:document.documentElement.scrollWidth>innerWidth};}''',mode)
    # Werkelijke bediening: klik + bevestigde opslag + twee paintframes.
    await page.locator('[data-catalog="urban-skateboard"] .object-hit').click()
    key='rekenhuis_urban_voorbeeld_v1' if mode=='1' else 'rekenhuis_urban_atelier_v1'
    response=[]
    for n in range(8):
     start=await page.evaluate('performance.now()')
     await page.locator('#rotate').click()
     await page.wait_for_function('([key,r])=>JSON.parse(localStorage.getItem(key)).inventory.find(i=>i.catalogId==="urban-skateboard").placement.rotation===r',arg=[key,(n+1)%4])
     await page.evaluate('new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))')
     response.append(await page.evaluate('performance.now()')-start)
    result['rotationResponseMs']=response
    report['scenes'].append({'width':width,'scene':name,**result})
    await page.locator('#house-view').click();await page.wait_for_load_state('networkidle')
    await page.locator('.room-stage').screenshot(path=str(OUT/f'{width}-{name}-huis.png'))
    await page.close()
  page=await browser.new_page(viewport={'width':1360,'height':1800})
  await page.goto(BASE)
  assets=sorted(ASSETS.glob('*.svg'))
  for id in sorted(set(f.stem.rsplit('-',1)[0] for f in assets)):
   html='<style>body{margin:0;background:#f4eee3;font:20px sans-serif}main{display:flex;width:1360px}section{width:340px}img{width:320px;height:320px}h2{margin:12px}</style><h2>'+id+' · vier bronaanzichten</h2><main>'
   for r in range(4):html+=f'<section><img src="{BASE}assets/urban-trial/{id}-{r}.svg"><div>Rotatie {r}</div></section>'
   await page.set_content(html+'</main>');await page.locator('img').evaluate_all('(imgs)=>Promise.all(imgs.map(i=>i.decode()))')
   await page.screenshot(path=str(OUT/f'{id}.png'),clip={'x':0,'y':0,'width':1360,'height':410})
  for f in assets:
   await page.set_content(f.read_text())
   b=await page.locator('svg').evaluate('(s)=>{const b=s.getBBox();return {x:b.x,y:b.y,width:b.width,height:b.height}}')
   assert b['x']>=-159 and b['y']>=-179 and b['x']+b['width']<=159 and b['y']+b['height']<=139,(f.name,b)
   report['assets'].append({'name':f.name,'bytes':f.stat().st_size,'elements':await page.locator('svg *').count(),'bounds':b})
  await browser.close()
 (OUT/'metingen.json').write_text(json.dumps(report,indent=2)+'\n')
 print(json.dumps(report['scenes'],indent=2))
asyncio.run(main())
