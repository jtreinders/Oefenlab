"""Echte browseruitsneden van geometrie in de kamer, geen compositing achteraf."""
import asyncio,json,os
from pathlib import Path
from playwright.async_api import async_playwright
ROOT=Path(__file__).resolve().parents[3];OUT=ROOT/'overdracht/rekenhuis-hardcore-gaming-2-0/verdieping-na'
async def main():
 async with async_playwright() as p:
  b=await p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']);pg=await b.new_page(viewport={'width':1280,'height':1000})
  await pg.goto('http://localhost:8099/wiskunde/rekenhuis/gaming-atelier.html');await pg.wait_for_load_state('networkidle');await pg.locator('#variant-a').click();await pg.locator('#world').click(position={'x':20,'y':20});await pg.wait_for_load_state('networkidle')
  await pg.locator('#world').screenshot(path=str(OUT/'1280-atelier-keuze.png'))
  regions=await pg.evaluate('''async()=>{
 const a=JSON.parse(localStorage.getItem('rekenhuis_gaming_atelier_v1')),svg=document.querySelector('#world'),matrix=svg.querySelector('#scene').getScreenCTM(),out={};
 for(const i of a.game.inventory.filter(i=>i.placement)){
  const p=i.placement,text=await(await fetch(`assets/gaming-trial/${i.catalogId}-${p.rotation}.svg`)).text(),host=document.createElement('div');host.style='position:absolute;visibility:hidden';host.innerHTML=text;document.body.append(host);const b=host.querySelector('svg').getBBox();host.remove();
  const x=300+(p.x-p.y)*40,y=100+(p.x+p.y)*20;
  const pt=(x,y)=>new DOMPoint(x,y).matrixTransform(matrix),lo=pt(x+b.x-5,y+b.y-5),hi=pt(x+b.x+b.width+5,y+b.y+b.height+5);
  out[i.catalogId]={x:lo.x,y:lo.y,width:hi.x-lo.x,height:hi.y-lo.y};
 }
 return out;}''')
  for id in ['gaming-chair','gaming-sofa','gaming-desk','gaming-pc','gaming-bed','gaming-rug','gaming-led','gaming-rig']:
   r=regions[id];r['x']=max(0,r['x']);r['y']=max(0,r['y']);await pg.screenshot(path=str(OUT/f'detail-{id}.png'),clip=r)
  # Desk and apparatus are part of the same scene; expand the crop upwards.
  r=regions['gaming-desk'];r['height']+=80;r['y']-=80;await pg.screenshot(path=str(OUT/'detail-bureau-apparatuur.png'),clip=r)
  await b.close()
asyncio.run(main())
