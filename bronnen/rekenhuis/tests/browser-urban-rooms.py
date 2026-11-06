"""Urban-schil en afzonderlijke voorbeelden; run met lokale site op :8099."""
import asyncio,json,os,subprocess
from pathlib import Path
from playwright.async_api import async_playwright
ROOT=Path(__file__).resolve().parents[3]
OUT=ROOT/'overdracht/rekenhuis-urban-street/ronde-4'
BASE=os.environ.get('REKENHUIS_URL','http://localhost:8099/wiskunde/rekenhuis/')
KEY='rekenhuis_v1'
def fixture():
 return json.loads(subprocess.check_output(['node','--input-type=module','-e',"import {urbanReviewState} from './site/wiskunde/rekenhuis/urban-review.mjs';console.log(JSON.stringify(urbanReviewState()));"],cwd=ROOT))
async def main():
 OUT.mkdir(parents=True,exist_ok=True)
 errors=[]
 async with async_playwright() as p:
  browser=await p.chromium.launch(executable_path=os.environ.get('REKENHUIS_BROWSER','/usr/bin/chromium'),args=['--no-sandbox'])
  for width in [390,768,1280]:
   context=await browser.new_context(viewport={'width':width,'height':1000},has_touch=True)
   page=await context.new_page()
   page.on('pageerror',lambda e:errors.append(str(e)))
   page.on('console',lambda m:errors.append(m.text) if m.type=='error' else None)
   page.on('response',lambda r:errors.append(f'{r.status} {r.url}') if r.status>=400 else None)
   page.on('request',lambda r:errors.append('extern '+r.url) if not r.url.startswith(('http://localhost:8099/','blob:','data:')) else None)
   await page.goto(BASE)
   await page.evaluate('(s)=>localStorage.setItem("rekenhuis_v1",JSON.stringify(s))',fixture())
   async def ready(key=KEY):
    await page.wait_for_function('(key)=>document.querySelector("main").getAttribute("aria-busy")!=="true"&&localStorage.getItem(key)&&document.querySelector("#world").childElementCount>0',arg=key)
    await page.wait_for_load_state('networkidle')
    return await page.evaluate('(key)=>JSON.parse(localStorage.getItem(key))',key)
   await page.goto(BASE+'?urbanproef=1');before=await ready()
   assert await page.locator('#world [id$="-urban-floor"]').count()==1
   await page.locator('.room-stage').screenshot(path=str(OUT/f'{width}-kamer.png'))
   await page.locator('#house-view').click();after=await ready()
   assert after['world']==before['world']
   assert await page.locator('#world [id$="-urban-floor"]').count()==1
   assert await page.locator('#world .house-room image').count()==9
   await page.locator('.room-stage').screenshot(path=str(OUT/f'{width}-huis.png'))
   assert await page.evaluate('document.documentElement.scrollWidth<=innerWidth')
   await page.reload();assert (await ready())['world']==before['world']
   await page.goto(BASE);await ready()
   assert await page.locator('#world [id$="-urban-floor"]').count()==0
   for mode in ['cozy-nature','hardcore-gaming']:
    await page.locator('#room-mode').select_option(mode);await ready()
    assert await page.locator('#objects [data-instance]').count()==10
    assert await page.locator('#world [id$="-urban-floor"]').count()==0
   normal=await page.evaluate('localStorage.getItem("rekenhuis_v1")')
   await page.goto(BASE+'?urbanproef=1&urbanvoorbeeld=1');demo=await ready('rekenhuis_urban_voorbeeld_v1')
   assert demo['world']['rooms'][0]['width']==demo['world']['rooms'][0]['depth']==6
   assert await page.locator('#world [id$="-urban-floor"]').count()==1
   await page.locator('#house-view').click();await ready('rekenhuis_urban_voorbeeld_v1')
   assert await page.locator('#world [id$="-urban-floor"]').count()==1
   assert await page.evaluate('localStorage.getItem("rekenhuis_v1")')==normal
   await page.locator('#urban-example').click();await ready()
   assert await page.evaluate('localStorage.getItem("rekenhuis_v1")')==normal
   await context.close();print(f'{width}px: kamer/huis, opgeslagen stijl, Cozy/Gaming, bestaand voorbeeld en terugkeer OK',flush=True)
  await browser.close()
 assert not errors,errors
asyncio.run(main())
