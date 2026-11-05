"""Gerichte Urban-regressie; echte Chromium-screenshots, geen leerlinggegevens.
Run: /workspace/.oefenlab-venv/bin/python bronnen/rekenhuis/tests/browser-urban.py
Start vooraf een server op :8099 vanuit site/; BASE/BROWSER zijn overschrijfbaar.
"""
import asyncio,json,os,subprocess
from pathlib import Path
from playwright.async_api import async_playwright
ROOT=Path(__file__).resolve().parents[3]
OUT=ROOT/'overdracht/rekenhuis-urban-street/ronde-2'
BASE=os.environ.get('REKENHUIS_URL','http://localhost:8099/wiskunde/rekenhuis/')
BROWSER=os.environ.get('REKENHUIS_BROWSER','/workspace/.oefenlab-browsers/chromium-1134/chrome-linux/chrome')
async def main():
 OUT.mkdir(parents=True,exist_ok=True)
 fixture=json.loads(subprocess.check_output(['node','--input-type=module','-e',"import {newGame} from './site/wiskunde/rekenhuis/storage.mjs';import {reward} from './site/wiskunde/rekenhuis/rewards.mjs';import {simulate} from './site/wiskunde/rekenhuis/results.mjs';const s=newGame();for(let n=0;n<3;n++)reward(s,simulate());s.design.mode='own';console.log(JSON.stringify(s));"],cwd=ROOT))
 errors=[]
 async with async_playwright() as p:
  browser=await p.chromium.launch(executable_path=BROWSER,args=['--no-sandbox'])
  async def ready(page):
   await page.wait_for_function('document.querySelector("main").getAttribute("aria-busy")!=="true"')
   return await page.evaluate('JSON.parse(localStorage.getItem("rekenhuis_v1"))')
  async def shot(page,name,selector=None):
   await page.wait_for_load_state('networkidle')
   if selector:await page.locator(selector).screenshot(path=str(OUT/name))
   else:await page.screenshot(path=str(OUT/name),full_page=True)
  for width in [390,768,1280]:
   page=await browser.new_page(viewport={'width':width,'height':1000},has_touch=True)
   page.on('pageerror',lambda e:errors.append(str(e)))
   page.on('response',lambda r:errors.append(f'{r.status} {r.url}') if r.status>=400 else None)
   await page.add_init_script('if(!localStorage.getItem("rekenhuis_v1"))localStorage.setItem("rekenhuis_v1",'+json.dumps(json.dumps(fixture))+');')
   await page.goto(BASE+'?urbanproef=1');await ready(page)
   await page.locator('#open-shop').click();await page.locator('#filter-style').select_option('urban-street')
   assert await page.locator('[data-product]').count()==6
   await shot(page,f'{width}-winkel.png')
   for name in ['Industrieel bureau','Stalen boekenkast','Petrolkleurige bank','Industrieel bed','Petrolkleurige stoel','Grafisch vloerkleed']:
    await page.get_by_role('button',name='Koop '+name,exact=True).click();await ready(page)
   s=await ready(page);assert len(s['inventory'])==6;assert s['coins']==fixture['coins']-85
   await page.locator('#shop-place').click();await ready(page)
   for id,name,x,y in [('urban-rug','Grafisch vloerkleed',2,3),('urban-bed','Industrieel bed',1,1),('urban-chair','Petrolkleurige stoel',3,2),('urban-desk','Industrieel bureau',3,1),('urban-shelf','Stalen boekenkast',5,2),('urban-sofa','Petrolkleurige bank',4,5)]:
    await page.get_by_role('button',name=name+' · opgeborgen',exact=True).click();await ready(page)
    if await page.locator('#collection-panel').is_visible():await page.locator('#close-panel').click()
    if not await page.locator('#tile-x').is_visible():await page.locator('.coordinate-details summary').click()
    await page.locator('#tile-x').fill(str(x));await page.locator('#tile-y').fill(str(y));await page.get_by_role('button',name='Plaats op tegel',exact=True).click();await ready(page)
    for rotation in [1,2,3,0]:
     await page.locator('#rotate').click();s=await ready(page)
     obj=next(i for i in s['inventory'] if i['catalogId']==id);assert obj['placement']['rotation']==rotation
     assert await page.locator(f'#objects [data-catalog="{id}"] image').get_attribute('href')==f'assets/urban-trial/{id}-{rotation}.svg'
     if width==1280 or id in ['urban-bed','urban-chair','urban-rug']:await shot(page,f'{width}-{id}-{rotation}.png','.room-stage')
    await page.locator('#store').click();await ready(page)
    if id!='urban-sofa':await page.locator('#open-inventory').click()
   for id,name,x,y in [('urban-rug','Grafisch vloerkleed',2,3),('urban-bed','Industrieel bed',1,1),('urban-chair','Petrolkleurige stoel',3,2),('urban-desk','Industrieel bureau',3,1),('urban-shelf','Stalen boekenkast',5,2),('urban-sofa','Petrolkleurige bank',4,5)]:
    await page.locator('#open-inventory').click()
    await page.get_by_role('button',name=name+' · opgeborgen',exact=True).click();await ready(page)
    if await page.locator('#collection-panel').is_visible():await page.locator('#close-panel').click()
    if not await page.locator('#tile-x').is_visible():await page.locator('.coordinate-details summary').click()
    await page.locator('#tile-x').fill(str(x));await page.locator('#tile-y').fill(str(y));await page.get_by_role('button',name='Plaats op tegel',exact=True).click();s=await ready(page)
    assert next(i for i in s['inventory'] if i['catalogId']==id)['placement'] is not None
   # Real export and file import, keeping all six owned articles.
   async with page.expect_download() as saved:
    await page.locator('#export').click()
   download=await saved.value
   exported=Path(await download.path()).read_text()
   assert json.loads(exported)==s
   await page.locator('#import').set_input_files({'name':'urban.json','mimeType':'application/json','buffer':exported.encode()})
   assert await ready(page)==s
   s=await ready(page)
   await shot(page,f'{width}-kamer.png');await shot(page,f'{width}-materialen.png','.room-stage')
   assert await page.evaluate('document.documentElement.scrollWidth<=innerWidth')
   await page.reload();assert await ready(page)==s
   await page.goto(BASE);assert await ready(page)==s
   await shot(page,f'{width}-standaard.png','.room-stage')
   await page.goto(BASE+'?urbanproef=1');assert await ready(page)==s
   # Move a real owned item by touch, then store and reload it.
   await page.locator('[data-catalog="urban-sofa"] .object-hit').tap();await ready(page)
   if not await page.locator('#tile-x').is_visible():await page.locator('.coordinate-details summary').click()
   await page.locator('#tile-x').fill('3');await page.locator('#tile-y').fill('5');await page.get_by_role('button',name='Plaats op tegel',exact=True).click();s=await ready(page)
   assert next(i for i in s['inventory'] if i['catalogId']=='urban-sofa')['placement']['y']==4
   await page.locator('#store').click();s=await ready(page);await page.reload();assert await ready(page)==s
   await page.goto(BASE);await ready(page)
   assert not await page.locator('#visual-trial').is_visible()
   await page.locator('#open-shop').click();assert not await page.locator('[data-product^="urban-"]').count()
   assert not await page.locator('#filter-style option[value="urban-street"]').count()
   await page.locator('#shop-place').click();await ready(page)
   assert await page.get_by_role('button',name='Petrolkleurige bank · opgeborgen',exact=True).count()==1
   for mode in ['cozy-nature','hardcore-gaming']:
    await page.locator('#room-mode').select_option(mode);await ready(page)
    assert await page.locator('#objects [data-instance]').count()==10
    assert not await page.locator('#world [id*="urban"]').count()
   await page.close();print(f'{width}px: winkel, aankoop, 24 rotaties, plaatsen, touchselectie, verplaatsen, opbergen, herladen, proefafscherming en Cozy/Gaming OK',flush=True)
  await browser.close()
 assert not errors,errors
asyncio.run(main())
