import asyncio,json
from pathlib import Path
from playwright.async_api import async_playwright
ROOT=Path(__file__).resolve().parents[3]
async def main():
 async with async_playwright() as p:
  b=await p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']);pg=await b.new_page();await pg.goto('http://localhost:8099/')
  files=sorted(f.name for f in (ROOT/'site/wiskunde/rekenhuis/assets/gaming-trial').glob('*.svg'))
  data=await pg.evaluate('''async(files)=>{const result=[];for(const file of files){document.body.innerHTML=await(await fetch('/wiskunde/rekenhuis/assets/gaming-trial/'+file)).text();const b=document.querySelector('svg').getBBox();result.push({file,x:b.x,y:b.y,width:b.width,height:b.height,inside:b.x>=-160&&b.y>=-180&&b.x+b.width<=160&&b.y+b.height<=140});}return result}''',files)
  assert all(d['inside'] for d in data),[d for d in data if not d['inside']]
  (ROOT/'overdracht/rekenhuis-hardcore-gaming-2-0/assetgrenzen-verdieping.json').write_text(json.dumps(data,indent=2));await b.close();print(len(data),'SVG-contouren binnen 320×320')
asyncio.run(main())
