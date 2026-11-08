"""Zelfde Chromium, 3×30 renders na 3 opwarmrenders; archiefservers 8103/8104."""
import asyncio,json,statistics,os
from pathlib import Path
from playwright.async_api import async_playwright
REVERSE=os.environ.get('URBAN_PERF_REVERSE')=='1'
OUT=Path(__file__).parent/('prestaties-herhaling.json' if REVERSE else 'prestaties.json')
async def main():
 report=[]
 async with async_playwright() as p:
  browser=await p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
  versions=[('ronde3',8103),('ronde4',8104),('ronde5',8099)]
  for version,port in (list(reversed(versions)) if REVERSE else versions):
   for width in [390,768,1280]:
    for scene in ['zes','jongerenkamer']+([] if version=='ronde3' else ['atelier']):
     page=await browser.new_page(viewport={'width':width,'height':1000},has_touch=True)
     await page.goto(f'http://localhost:{port}/wiskunde/rekenhuis/?urbanproef=1')
     await page.wait_for_load_state('networkidle')
     result=await page.evaluate('''async(scene)=>{
const {renderScene}=await import('./renderer.mjs');
const {urbanReviewState,urbanAtelierState}=await import('./urban-review.mjs');
let s;
if(scene==='zes'){
 const {newGame}=await import('./storage.mjs'),{reward}=await import('./rewards.mjs'),{simulate}=await import('./results.mjs'),{buy}=await import('./shop.mjs'),{place}=await import('./world.mjs');
 s=newGame();for(let n=0;n<5;n++)reward(s,simulate());s.design.mode='own';
 for(const [id,x,y] of [['urban-bed',0,0],['urban-desk',2,0],['urban-chair',2,1],['urban-shelf',4,1],['urban-sofa',3,4],['urban-rug',1,2]])place(s,buy(s,id),'room-1',x,y);
}else s=scene==='atelier'?urbanAtelierState():urbanReviewState();
const svg=document.querySelector('#world'),options={style:'cozy-nature',roomId:s.design.house.roomId,camera:{x:0,y:0,zoom:1},profile:'urban-trial'};
for(let n=0;n<3;n++)renderScene(svg,s,options);
await Promise.all([...svg.querySelectorAll('image')].map(i=>new Promise(resolve=>{const img=new Image();img.onload=resolve;img.onerror=resolve;img.src=i.getAttribute('href')})));
const times=[];for(let j=0;j<3;j++){const start=performance.now();for(let n=0;n<30;n++)renderScene(svg,s,options);times.push(performance.now()-start)}
return {times,median:times.sort((a,b)=>a-b)[1],elements:svg.querySelectorAll('*').length,heap:performance.memory?.usedJSHeapSize??null};}''',scene)
     report.append({'version':version,'width':width,'scene':scene,**result});print(version,width,scene,round(result['median'],1),flush=True)
     await page.close()
  await browser.close()
 OUT.write_text(json.dumps(report,indent=2)+'\n')
asyncio.run(main())
