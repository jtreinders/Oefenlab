import asyncio,json,sys,subprocess,os
from pathlib import Path
from playwright.async_api import async_playwright
ROOT=Path(__file__).resolve().parents[3]; OUT=ROOT/'overdracht/rekenhuis-hardcore-gaming-2-0'/sys.argv[1];OUT.mkdir(parents=True,exist_ok=True)
async def main():
 async with async_playwright() as p:
  browser=await p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
  metrics=[]
  for width in [390,768,1280]:
   page=await browser.new_page(viewport={'width':width,'height':1000},has_touch=True)
   errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
   await page.goto(os.environ.get('REKENHUIS_URL','http://localhost:8099/wiskunde/rekenhuis/')+ ('?gamingproef=1' if sys.argv[1]!='voor' else ''))
   await page.wait_for_function("localStorage.getItem('rekenhuis_v1')!==null");await page.locator('#room-mode').select_option('hardcore-gaming');await page.wait_for_function("document.querySelector('#objects [data-catalog=gaming-desk]')!==null");await page.wait_for_load_state('networkidle')
   await page.locator('.room-stage').screenshot(path=str(OUT/f'{width}-kamer.png'))
   await page.locator('#open-shop').click();await page.locator('#filter-style').select_option('hardcore-gaming');await page.wait_for_load_state('networkidle');await page.screenshot(path=str(OUT/f'{width}-winkel.png'),full_page=True)
   await page.goto(os.environ.get('REKENHUIS_URL','http://localhost:8099/wiskunde/rekenhuis/')+ ('?gamingproef=1&gamingvoorbeeld=1' if sys.argv[1]!='voor' else ''))
   if sys.argv[1]=='voor':
    await page.evaluate('''async()=>{const {newGame}=await import('./storage.mjs');const {exampleInventory}=await import('./presets.mjs');const {defaultFinish}=await import('./house.mjs');const s=newGame();s.design.mode='own';s.inventory=exampleInventory('hardcore-gaming').filter(i=>i.placement);Object.assign(s.world.rooms[0],defaultFinish('hardcore-gaming'));localStorage.setItem('rekenhuis_v1',JSON.stringify(s));}''');await page.reload()
   await page.wait_for_load_state('networkidle');await page.locator('.room-stage').screenshot(path=str(OUT/f'{width}-proefkamer.png'))
   result=await page.evaluate('''async()=>{const {renderScene}=await import('./renderer.mjs');const {newGame}=await import('./storage.mjs');const {exampleInventory}=await import('./presets.mjs');const s=newGame();s.inventory=exampleInventory('hardcore-gaming');const svg=document.querySelector('#world'),o={style:'hardcore-gaming',profile:location.search?'gaming-trial':'standard',camera:{x:0,y:0,zoom:1}};for(let n=0;n<5;n++)renderScene(svg,s,o);const samples=[];for(let k=0;k<5;k++){const t=performance.now();for(let n=0;n<30;n++)renderScene(svg,s,o);samples.push(performance.now()-t)}return {render30:samples.sort((a,b)=>a-b)[2],overflow:document.documentElement.scrollWidth>innerWidth};}''')
   await page.evaluate('''async()=>{const {renderHouse}=await import('./house-renderer.mjs');const {newGame}=await import('./storage.mjs');const {exampleInventory}=await import('./presets.mjs');const {defaultFinish}=await import('./house.mjs');const s=newGame();s.inventory=exampleInventory('hardcore-gaming').filter(i=>i.placement);Object.assign(s.world.rooms[0],defaultFinish('hardcore-gaming'));const actual=location.search?JSON.parse(localStorage.getItem('rekenhuis_gaming_2_voorbeeld_v1')):s;renderHouse(document.querySelector('#world'),actual,{x:0,y:0,zoom:1},location.search?'gaming-trial':'standard')}''')
   await page.locator('.room-stage').screenshot(path=str(OUT/f'{width}-huis.png'))
   await page.evaluate('''async()=>{const {catalog}=await import('./config.mjs');const profile=location.search?'gaming-trial':'standard';const {resolveVisual}=await import('./visual-resolver.mjs');document.body.innerHTML='<main style="background:#e3e7e9;padding:8px"></main>';const main=document.querySelector('main');for(const item of catalog.filter(i=>i.style==='hardcore-gaming'&&(profile==='gaming-trial'||!i.trial))){const row=document.createElement('section');row.style='display:grid;grid-template-columns:repeat(4,1fr);border-bottom:1px solid #999';const label=document.createElement('b');label.style='grid-column:1/-1';label.textContent=item.id;row.append(label);for(let r=0;r<4;r++){const v=resolveVisual(item,r,profile);const img=document.createElement('img');img.src=v.href;img.style='width:100%;aspect-ratio:1;object-fit:contain';row.append(img)}main.append(row)}}''')
   await page.wait_for_load_state('networkidle');await page.screenshot(path=str(OUT/f'{width}-alle-aanzichten.png'),full_page=True)
   for section in await page.locator('main section').all():
    id=await section.locator('b').inner_text();await section.screenshot(path=str(OUT/f'{width}-{id}.png'))
   metrics.append({'width':width,**result,'errors':errors});await page.close()
  (OUT/'metingen.json').write_text(json.dumps(metrics,indent=2));await browser.close()
asyncio.run(main())
