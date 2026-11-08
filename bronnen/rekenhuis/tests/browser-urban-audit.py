"""Console, bronbestanden en herhaalde renders van een ingericht Urban-testspel.
Zelfde server/browserinstellingen als browser-urban.py. Geen leerlingopslag.
"""
import asyncio,json,os,subprocess
from pathlib import Path
from urllib.parse import urlparse
from playwright.async_api import async_playwright
ROOT=Path(__file__).resolve().parents[3]
BASE=os.environ.get('REKENHUIS_URL','http://localhost:8099/wiskunde/rekenhuis/')
BROWSER=os.environ.get('REKENHUIS_BROWSER','/workspace/.oefenlab-browsers/chromium-1134/chrome-linux/chrome')
DEMO=os.environ.get('REKENHUIS_AUDIT_DEMO')=='1'
KEY='rekenhuis_urban_voorbeeld_v1' if DEMO else 'rekenhuis_v1'
async def main():
 fixture=json.loads(subprocess.check_output(['node','--input-type=module','-e',"""
import {newGame,validateGame} from './site/wiskunde/rekenhuis/storage.mjs';
import {reward} from './site/wiskunde/rekenhuis/rewards.mjs';
import {simulate} from './site/wiskunde/rekenhuis/results.mjs';
import {buy} from './site/wiskunde/rekenhuis/shop.mjs';
import {place} from './site/wiskunde/rekenhuis/world.mjs';
const s=newGame();for(let n=0;n<5;n++)reward(s,simulate());s.design.mode='own';
for(const [id,x,y]of [['urban-bed',0,0],['urban-desk',2,0],['urban-chair',2,1],['urban-shelf',4,1],['urban-sofa',3,4],['urban-rug',1,2]])place(s,buy(s,id),'room-1',x,y);
validateGame(s);const snapshot=process.env.REKENHUIS_AUDIT_DEMO==='1'?(await import('./site/wiskunde/rekenhuis/urban-review.mjs')).urbanReviewState():s;console.log(JSON.stringify(snapshot));
"""],cwd=ROOT))
 errors=[]
 async with async_playwright() as p:
  browser=await p.chromium.launch(executable_path=BROWSER,args=['--no-sandbox'])
  for width in [390,768,1280]:
   page=await browser.new_page(viewport={'width':width,'height':1000},has_touch=True)
   page.on('pageerror',lambda e:errors.append(str(e)))
   page.on('console',lambda m:errors.append(m.text) if m.type=='error' else None)
   page.on('response',lambda r:errors.append(f'{r.status} {r.url}') if r.status>=400 else None)
   page.on('requestfailed',lambda r:errors.append(f'{r.failure} {r.url}'))
   page.on('request',lambda r:errors.append('extern '+r.url) if urlparse(r.url).scheme in ['http','https'] and urlparse(r.url).netloc!=urlparse(BASE).netloc else None)
   await page.add_init_script('localStorage.setItem('+json.dumps(KEY)+','+json.dumps(json.dumps(fixture))+');')
   await page.goto(BASE+'?urbanproef=1'+('&urbanvoorbeeld=1' if DEMO else ''));await page.wait_for_load_state('networkidle')
   assert await page.locator('#objects image').count()==(9 if DEMO else 6)
   assert await page.evaluate('document.documentElement.scrollWidth<=innerWidth')
   if os.environ.get('REKENHUIS_AUDIT_SCREENSHOTS'):
    out=ROOT/os.environ['REKENHUIS_AUDIT_SCREENSHOTS'];out.mkdir(parents=True,exist_ok=True)
    await page.screenshot(path=str(out/f'{width}-kamer.png'),full_page=True)
    await page.locator('.room-stage').screenshot(path=str(out/f'{width}-materialen.png'))
   timing=await page.evaluate("""async(key)=>{
const {renderScene}=await import('./renderer.mjs');
const s=JSON.parse(localStorage.getItem(key)),svg=document.querySelector('#world');
const options={style:'cozy-nature',roomId:'room-1',camera:{x:0,y:0,zoom:1},profile:'urban-trial'};
for(let n=0;n<3;n++)renderScene(svg,s,options);
const times=[];for(let sample=0;sample<3;sample++){const start=performance.now();for(let n=0;n<30;n++)renderScene(svg,s,options);times.push(performance.now()-start);}
return times.sort((a,b)=>a-b)[1];
}""",KEY)
   print(f'{width}px: {9 if DEMO else 6} afbeeldingen, geen overloop; mediaan 30 renders {timing:.0f} ms',flush=True)
   await page.close()
  await browser.close()
 assert not errors,errors
 print('Geen consolefouten, mislukte/ontbrekende bronnen of externe verzoeken.',flush=True)
asyncio.run(main())
