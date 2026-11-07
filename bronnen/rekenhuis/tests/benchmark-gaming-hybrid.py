"""Formatproef: zelfde vier views, bewaarde PNG en WebP, oude SVG-bron."""
import asyncio,json,base64
from pathlib import Path
from playwright.async_api import async_playwright
ROOT=Path(__file__).resolve().parents[3];OUT=ROOT/'overdracht/rekenhuis-hardcore-gaming-2-0/hybride-metingen.json'
async def main():
 results={}
 async with async_playwright() as p:
  b=await p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']);page=await b.new_page()
  for item in ['gaming-chair','gaming-sofa']:
   results[item]={}
   for fmt in ['svg','png','webp']:
    folder=Path('/tmp/gaming-before-site/site/wiskunde/rekenhuis/assets/gaming-trial') if fmt=='svg' else ROOT/('bronnen/rekenhuis/visueel/hybride-gaming/png' if fmt=='png' else 'site/wiskunde/rekenhuis/assets/gaming-hybrid')
    files=[folder/f'{item}-{r}.{fmt}' for r in range(4)];urls=['data:image/'+('svg+xml' if fmt=='svg' else fmt)+';base64,'+base64.b64encode(f.read_bytes()).decode() for f in files]
    data=await page.evaluate('''async(urls)=>{const samples=[];for(let n=0;n<9;n++){const t=performance.now();const imgs=await Promise.all(urls.map(async url=>{const i=new Image();i.src=url;await i.decode();return i}));samples.push(performance.now()-t);}const images=await Promise.all(urls.map(async url=>{const i=new Image();i.src=url;await i.decode();return i}));const canvas=document.createElement('canvas');canvas.width=640;canvas.height=640;const ctx=canvas.getContext('2d'),t=performance.now();for(let n=0;n<100;n++){ctx.clearRect(0,0,640,640);for(const i of images)ctx.drawImage(i,0,0,320,320);}const first=samples[0];return {medianFourDecodeMs:samples.sort((a,b)=>a-b)[4],firstFourDecodeMs:first,drawFourMs:(performance.now()-t)/100};}''',urls)
    results[item][fmt]={'bytes':sum(f.stat().st_size for f in files),**data}
  await b.close()
 OUT.write_text(json.dumps(results,indent=2));print(json.dumps(results,indent=2))
asyncio.run(main())
