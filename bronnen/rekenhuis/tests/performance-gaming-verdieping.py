"""Zelfde tien oorspronkelijke objecten; server baseline :8100 en kandidaat :8099."""
import asyncio,json,re,xml.etree.ElementTree as ET
from pathlib import Path
from playwright.async_api import async_playwright
ROOT=Path(__file__).resolve().parents[3];OUT=ROOT/'overdracht/rekenhuis-hardcore-gaming-2-0/prestaties-verdieping.json'
async def main():
 results={}
 async with async_playwright() as p:
  b=await p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
  for label,port,profile in [('voor',8100,'gaming-trial'),('na',8099,'gaming-trial'),('proef12',8099,'gaming-trial')]:
   rows=[]
   for width in [390,768,1280]:
    ctx=await b.new_context(viewport={'width':width,'height':1000});page=await ctx.new_page();await page.goto(f'http://localhost:{port}/wiskunde/rekenhuis/assets/')
    data=await page.evaluate('''async({profile,label})=>{
const base='/wiskunde/rekenhuis/';const {renderScene}=await import(base+'renderer.mjs');const {newGame}=await import(base+'storage.mjs');const {exampleInventory}=await import(base+'presets.mjs');const {defaultFinish}=await import(base+'house.mjs');const {place}=await import(base+'world.mjs');const s=label==='proef12'?(await import(base+'gaming-review.mjs')).gamingReviewState():newGame();if(label!=='proef12'){s.inventory=exampleInventory('hardcore-gaming').filter(i=>i.placement);Object.assign(s.world.rooms[0],defaultFinish('hardcore-gaming'));}const roomId=s.design.house.roomId;document.body.innerHTML='<svg id="world" xmlns="http://www.w3.org/2000/svg"></svg>';const svg=document.querySelector('svg'),o={style:'hardcore-gaming',profile,roomId,camera:{x:0,y:0,zoom:1}};
// Resolve relative image paths as they are resolved in the app itself.
const tag=document.createElement('base');tag.href=base;document.head.append(tag);
const start=performance.now();renderScene(svg,s,o);await Promise.all([...svg.querySelectorAll('image')].map(el=>new Promise((resolve,reject)=>{const i=new Image();i.onload=resolve;i.onerror=reject;i.src=el.getAttribute('href')})));const load=performance.now()-start;
for(let n=0;n<5;n++)renderScene(svg,s,o);const measure=fn=>{const times=[];for(let k=0;k<9;k++){const t=performance.now();for(let n=0;n<30;n++)fn(n);times.push((performance.now()-t)/30)}return times.sort((a,b)=>a-b)[4]};
const render=measure(()=>renderScene(svg,s,o));const id=s.inventory.find(i=>i.catalogId==='gaming-chair').id;const rotateMove=measure(n=>{place(s,id,roomId,2,n%2?1:5,n%4);renderScene(svg,s,o)});return {loadMs:load,renderMs:render,rotateMoveMs:rotateMove,domElements:svg.querySelectorAll('*').length,objects:s.inventory.length};}''',{'profile':profile,'label':label})
    rows.append({'width':width,**data});await ctx.close()
   folder=(Path('/tmp/gaming-before-site') if label=='voor' else ROOT)/'site/wiskunde/rekenhuis/assets'
   files=list((folder/'gaming-trial').glob('gaming-*.svg'))
   files=[f for f in files if '-mounted-' not in f.name]
   if label!='voor':files=[f for f in files if not re.search(r'gaming-(chair|sofa)-',f.name)]+list((folder/'gaming-hybrid').glob('*.webp'))
   existing=[f for f in files if not re.search(r'gaming-(bed|rug)-',f.name)]
   stats=lambda fs:{'bytes':sum(f.stat().st_size for f in fs),'views':len(fs)}
   results[label]={'timings':rows,'existingAssets':stats(existing),'allGamingAssets':stats(files)}

  await b.close()
 OUT.write_text(json.dumps(results,indent=2));print(json.dumps(results,indent=2))
asyncio.run(main())
