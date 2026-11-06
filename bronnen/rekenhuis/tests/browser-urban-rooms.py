"""Urban-schil en afzonderlijke voorbeelden; run met lokale site op :8099."""
import asyncio,json,os,subprocess
from pathlib import Path
from urllib.parse import urlsplit
from playwright.async_api import async_playwright
ROOT=Path(__file__).resolve().parents[3]
OUT=ROOT/'overdracht/rekenhuis-urban-street/ronde-4'
BASE=os.environ.get('REKENHUIS_URL','http://localhost:8099/wiskunde/rekenhuis/')
KEY='rekenhuis_v1'
ORIGIN='{0.scheme}://{0.netloc}/'.format(urlsplit(BASE))
def fixture():
 return json.loads(subprocess.check_output(['node','--input-type=module','-e',"import {urbanReviewState} from './site/wiskunde/rekenhuis/urban-review.mjs';console.log(JSON.stringify(urbanReviewState()));"],cwd=ROOT))
async def main():
 OUT.mkdir(parents=True,exist_ok=True)
 errors=[]
 async with async_playwright() as p:
  browser=await p.chromium.launch(executable_path=os.environ.get('REKENHUIS_BROWSER','/usr/bin/chromium'),args=['--no-sandbox'])
  for width in [int(w) for w in os.environ.get('REKENHUIS_WIDTHS','390,768,1280').split(',')]:
   context=await browser.new_context(viewport={'width':width,'height':1000},has_touch=True)
   page=await context.new_page()
   page.on('pageerror',lambda e:errors.append(str(e)))
   page.on('console',lambda m:errors.append(m.text) if m.type=='error' else None)
   page.on('response',lambda r:errors.append(f'{r.status} {r.url}') if r.status>=400 else None)
   page.on('request',lambda r:errors.append('extern '+r.url) if not r.url.startswith((ORIGIN,'blob:','data:')) else None)
   async def ready(key=KEY):
    await page.wait_for_function('(key)=>document.querySelector("main").getAttribute("aria-busy")!=="true"&&localStorage.getItem(key)&&document.querySelector("#world").childElementCount>0',arg=key)
    await page.wait_for_load_state('networkidle')
    return await page.evaluate('(key)=>JSON.parse(localStorage.getItem(key))',key)
   await page.goto(BASE);await ready()
   await page.evaluate('(s)=>localStorage.setItem("rekenhuis_v1",JSON.stringify(s))',fixture())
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
   await page.goto(BASE+'?urbanproef=1');await ready()
   await page.locator('#room-mode').select_option('hardcore-gaming');await ready()
   assert await page.locator('#world [id$="-urban-floor"]').count()==0
   await page.locator('#room-mode').select_option('cozy-nature');await ready()
   assert await page.locator('#world [id$="-urban-floor"]').count()==1
   normal=await page.evaluate('localStorage.getItem("rekenhuis_v1")')
   await page.goto(BASE+'?urbanproef=1&urbanvoorbeeld=1');demo=await ready('rekenhuis_urban_voorbeeld_v1')
   assert demo['world']['rooms'][0]['width']==demo['world']['rooms'][0]['depth']==6
   assert await page.locator('#world [id$="-urban-floor"]').count()==1
   await page.locator('#house-view').click();await ready('rekenhuis_urban_voorbeeld_v1')
   assert await page.locator('#world [id$="-urban-floor"]').count()==1
   assert await page.evaluate('localStorage.getItem("rekenhuis_v1")')==normal
   demo_raw=await page.evaluate('localStorage.getItem("rekenhuis_urban_voorbeeld_v1")')
   await page.locator('#urban-atelier').click();atelier_key='rekenhuis_urban_atelier_v1';atelier=await ready(atelier_key)
   assert atelier['profile']['id']=='urban-atelier-v1'
   room=next(r for r in atelier['world']['rooms'] if r['id']==atelier['design']['house']['roomId'])
   assert (room['width'],room['depth'],room['style'])==(6,8,'cozy-nature')
   assert len(atelier['inventory'])==9 and atelier['spentCoins']==1613
   assert await page.locator('#objects [data-instance]').count()==9
   assert await page.locator('#world [id$="-urban-floor"]').count()==1
   await page.locator('.room-stage').screenshot(path=str(OUT/f'{width}-atelier.png'))
   await page.locator('#house-view').click();await ready(atelier_key)
   assert await page.locator('#world [id$="-urban-floor"]').count()==2
   assert await page.locator('#world .house-room image').count()==9
   await page.locator('.room-stage').screenshot(path=str(OUT/f'{width}-atelier-huis.png'))
   assert await page.evaluate('document.documentElement.scrollWidth<=innerWidth')
   await page.locator('#house-view').click();await ready(atelier_key)
   await page.locator('[data-catalog="urban-skateboard"] .object-hit').tap();await ready(atelier_key)
   await page.locator('#rotate').click();atelier=await ready(atelier_key)
   assert next(i for i in atelier['inventory'] if i['catalogId']=='urban-skateboard')['placement']['rotation']==1
   await page.locator('#store').click();atelier=await ready(atelier_key)
   assert next(i for i in atelier['inventory'] if i['catalogId']=='urban-skateboard')['placement'] is None
   await page.reload();assert await ready(atelier_key)==atelier
   async with page.expect_download() as exported:
    await page.locator('#export').click()
   raw=Path(await (await exported.value).path()).read_text();assert json.loads(raw)==atelier
   await page.locator('#import').set_input_files({'name':'atelier.json','mimeType':'application/json','buffer':raw.encode()})
   assert await ready(atelier_key)==atelier
   assert await page.evaluate('localStorage.getItem("rekenhuis_v1")')==normal
   assert await page.evaluate('localStorage.getItem("rekenhuis_urban_voorbeeld_v1")')==demo_raw
   await page.locator('#urban-atelier').click();assert await ready('rekenhuis_urban_voorbeeld_v1')==json.loads(demo_raw)
   await page.locator('#urban-atelier').click();assert await ready(atelier_key)==atelier
   await page.locator('#urban-example').click();await ready()
   assert await page.evaluate('localStorage.getItem("rekenhuis_v1")')==normal
   await page.goto(BASE+'?urbanvoorbeeld=atelier');await ready()
   assert not await page.locator('#visual-trial').is_visible()
   assert await page.evaluate('localStorage.getItem("rekenhuis_v1")')==normal
   assert await page.evaluate('localStorage.getItem("rekenhuis_urban_atelier_v1")')==raw
   await context.close();print(f'{width}px: kamer/huis, opgeslagen stijl, Cozy/Gaming, bestaand voorbeeld, atelier, touch/draaien/opbergen, export/import en opslagisolatie OK',flush=True)
  context=await browser.new_context()
  page=await context.new_page();page.on('pageerror',lambda e:errors.append(str(e)))
  await page.goto(BASE);await ready()
  await page.evaluate('(values)=>{for(const [key,value] of Object.entries(values))localStorage.setItem(key,value)}',{
   KEY:normal,'rekenhuis_urban_voorbeeld_v1':demo_raw,'rekenhuis_urban_atelier_v1':'beschadigd'})
  await page.goto(BASE+'?urbanproef=1&urbanvoorbeeld=atelier')
  await page.wait_for_function('document.querySelector("main").getAttribute("aria-busy")!=="true"&&document.querySelectorAll("#objects [data-instance]").length===9')
  assert await page.evaluate('localStorage.getItem("rekenhuis_urban_atelier_v1")')=='beschadigd'
  assert await page.evaluate('localStorage.getItem("rekenhuis_v1")')==normal
  assert await page.evaluate('localStorage.getItem("rekenhuis_urban_voorbeeld_v1")')==demo_raw
  await context.close()
  context=await browser.new_context()
  await context.add_init_script('Object.defineProperty(window,"localStorage",{get(){throw Error("blocked")}})')
  page=await context.new_page();page.on('pageerror',lambda e:errors.append(str(e)))
  await page.goto(BASE+'?urbanproef=1&urbanvoorbeeld=atelier')
  await page.wait_for_function('document.querySelector("main").getAttribute("aria-busy")!=="true"&&document.querySelectorAll("#objects [data-instance]").length===9')
  async with page.expect_download() as exported:
   await page.locator('#export').click()
  fallback=json.loads(Path(await (await exported.value).path()).read_text())
  assert fallback['profile']['id']=='urban-atelier-v1' and len(fallback['inventory'])==9
  await context.close();print('Atelier: beschadigde opslag behouden; geblokkeerde opslag blijft zichtbaar en exporteerbaar',flush=True)
  await browser.close()
 assert not errors,errors
asyncio.run(main())
