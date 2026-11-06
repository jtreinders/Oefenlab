"""Gerichte Urban-regressie; echte Chromium-screenshots, geen leerlinggegevens.
Run: /workspace/.oefenlab-venv/bin/python bronnen/rekenhuis/tests/browser-urban.py
Start vooraf een server op :8099 vanuit site/; BASE/BROWSER zijn overschrijfbaar.
"""
import asyncio,json,os,subprocess
from pathlib import Path
from playwright.async_api import async_playwright
ROOT=Path(__file__).resolve().parents[3]
OUT=ROOT/'overdracht/rekenhuis-urban-street/ronde-3'
BASE=os.environ.get('REKENHUIS_URL','http://localhost:8099/wiskunde/rekenhuis/')
BROWSER=os.environ.get('REKENHUIS_BROWSER','/workspace/.oefenlab-browsers/chromium-1134/chrome-linux/chrome')
async def main():
 OUT.mkdir(parents=True,exist_ok=True)
 fixture=json.loads(subprocess.check_output(['node','--input-type=module','-e',"import {newGame} from './site/wiskunde/rekenhuis/storage.mjs';import {reward} from './site/wiskunde/rekenhuis/rewards.mjs';import {simulate} from './site/wiskunde/rekenhuis/results.mjs';const s=newGame();for(let n=0;n<3;n++)reward(s,simulate());s.design.mode='own';console.log(JSON.stringify(s));"],cwd=ROOT))
 errors=[]
 async with async_playwright() as p:
  browser=await p.chromium.launch(executable_path=BROWSER,args=['--no-sandbox'])
  async def ready(page,key="rekenhuis_v1"):
   await page.wait_for_function('(key)=>document.querySelector("main").getAttribute("aria-busy")!=="true"&&localStorage.getItem(key)&&document.querySelector("#world").childElementCount>0',arg=key)
   return await page.evaluate('(key)=>JSON.parse(localStorage.getItem(key))',key)
  async def shot(page,name,selector=None):
   await page.wait_for_load_state('networkidle')
   if selector:await page.locator(selector).screenshot(path=str(OUT/name))
   else:await page.screenshot(path=str(OUT/name),full_page=True)
  for width in [int(w) for w in os.environ.get('REKENHUIS_WIDTHS','390,768,1280').split(',')]:
   page=await browser.new_page(viewport={'width':width,'height':1000},has_touch=True)
   page.on('pageerror',lambda e:errors.append(str(e)))
   page.on('console',lambda m:errors.append(m.text) if m.type=='error' else None)
   page.on('response',lambda r:errors.append(f'{r.status} {r.url}') if r.status>=400 else None)
   await page.add_init_script('if(!localStorage.getItem("rekenhuis_v1"))localStorage.setItem("rekenhuis_v1",'+json.dumps(json.dumps(fixture))+');')
   await page.goto(BASE+'?urbanproef=1');await ready(page)
   await page.locator('#open-shop').click();await page.locator('#filter-style').select_option('urban-street')
   assert await page.locator('[data-product]').count()==9
   await shot(page,f'{width}-winkel.png')
   for name in ['Industrieel bureau','Stalen boekenkast','Petrolkleurige bank','Industrieel bed','Petrolkleurige stoel','Grafisch vloerkleed','Street-skateboard','Sportposter','Industriële vloerlamp']:
    await page.get_by_role('button',name='Koop '+name,exact=True).click();await ready(page)
   s=await ready(page);assert len(s['inventory'])==9;assert s['coins']==fixture['coins']-113
   await page.locator('#shop-place').click();await ready(page)
   layout=[('urban-rug','Grafisch vloerkleed',2,3),('urban-bed','Industrieel bed',1,1),('urban-chair','Petrolkleurige stoel',2,5),('urban-desk','Industrieel bureau',1,4),('urban-shelf','Stalen boekenkast',5,1),('urban-sofa','Petrolkleurige bank',4,5),('urban-skateboard','Street-skateboard',1,6),('urban-sport-poster','Sportposter',2,1),('urban-floor-lamp','Industriële vloerlamp',6,4)]
   for id,name,_,_ in layout:
    x,y=(1,1) if id=='urban-sport-poster' else (3,3)
    await page.get_by_role('button',name=name+' · opgeborgen',exact=True).click();await ready(page)
    if await page.locator('#collection-panel').is_visible():await page.locator('#close-panel').click()
    if not await page.locator('#tile-x').is_visible():await page.locator('.coordinate-details summary').click()
    await page.locator('#tile-x').fill(str(x));await page.locator('#tile-y').fill(str(y));await page.get_by_role('button',name='Plaats op tegel',exact=True).click();await ready(page)
    for rotation in ([3,0] if id=='urban-sport-poster' else [1,2,3,0]):
     if id=='urban-sport-poster':await page.locator('#store').click();await ready(page)
     await page.locator('#rotate').click();s=await ready(page)
     if id=='urban-sport-poster':
      await page.locator('#tile-x').fill('1' if rotation==3 else '2');await page.locator('#tile-y').fill('5' if rotation==3 else '1')
      await page.get_by_role('button',name='Plaats op tegel',exact=True).click();s=await ready(page)
     obj=next(i for i in s['inventory'] if i['catalogId']==id);assert obj['placement']['rotation']==rotation
     assert await page.locator(f'#objects [data-catalog="{id}"] image').get_attribute('href')==f'assets/urban-trial/{id}-{rotation}.svg'
     if width==1280 or id in ['urban-skateboard','urban-sport-poster','urban-floor-lamp']:await shot(page,f'{width}-{id}-{rotation}.png','.room-stage')
    await page.locator('#store').click();await ready(page)
    if id!='urban-floor-lamp':await page.locator('#open-inventory').click()
   for id,name,x,y in layout:
    await page.locator('#open-inventory').click()
    await page.get_by_role('button',name=name+' · opgeborgen',exact=True).click();await ready(page)
    if await page.locator('#collection-panel').is_visible():await page.locator('#close-panel').click()
    if not await page.locator('#tile-x').is_visible():await page.locator('.coordinate-details summary').click()
    await page.locator('#tile-x').fill(str(x));await page.locator('#tile-y').fill(str(y));await page.get_by_role('button',name='Plaats op tegel',exact=True).click();s=await ready(page)
    assert next(i for i in s['inventory'] if i['catalogId']==id)['placement'] is not None
   await page.locator('#power').click();s=await ready(page)
   assert next(i for i in s['inventory'] if i['catalogId']=='urban-floor-lamp')['powered'] is False
   assert await page.locator('[data-catalog="urban-floor-lamp"].powered-off .light-glow').count()==1
   await page.reload();assert await ready(page)==s
   await page.locator('[data-catalog="urban-floor-lamp"] .object-hit').tap();await ready(page)
   await page.locator('#power').click();s=await ready(page)
   assert next(i for i in s['inventory'] if i['catalogId']=='urban-floor-lamp')['powered'] is True
   # Real export and file import, keeping all nine owned articles.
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
   await page.locator('#tile-x').fill('3');await page.locator('#tile-y').fill('6');await page.get_by_role('button',name='Plaats op tegel',exact=True).click();s=await ready(page)
   assert next(i for i in s['inventory'] if i['catalogId']=='urban-sofa')['placement']['y']==5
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
   # Het ingerichte voorbeeld gebruikt zijn eigen sleutel en behoudt het gewone spel bytegelijk.
   normal_raw=await page.evaluate('localStorage.getItem("rekenhuis_v1")')
   demo_key='rekenhuis_urban_voorbeeld_v1'
   await page.goto(BASE+'?urbanproef=1&urbanvoorbeeld=1');demo=await ready(page,demo_key)
   assert demo['profile']['id']=='urban-example-v1'
   assert len(demo['inventory'])==9
   assert await page.locator('#objects [data-instance]').count()==9
   assert await page.evaluate('localStorage.getItem("rekenhuis_v1")')==normal_raw
   await shot(page,f'{width}-voorbeeld.png');await shot(page,f'{width}-voorbeeld-materialen.png','.room-stage')
   await page.locator('[data-catalog="urban-skateboard"] .object-hit').tap();await ready(page,demo_key)
   await page.locator('#rotate').click();demo=await ready(page,demo_key)
   assert next(i for i in demo['inventory'] if i['catalogId']=='urban-skateboard')['placement']['rotation']==1
   await page.locator('#store').click();demo=await ready(page,demo_key)
   assert next(i for i in demo['inventory'] if i['catalogId']=='urban-skateboard')['placement'] is None
   await page.reload();assert await ready(page,demo_key)==demo
   await page.locator('#open-shop').click();await page.locator('#filter-style').select_option('urban-street')
   before=demo['coins'];await page.get_by_role('button',name='Koop Street-skateboard',exact=True).click();demo=await ready(page,demo_key)
   assert demo['coins']==before-7 and len(demo['inventory'])==10
   await page.locator('#shop-place').click();await ready(page,demo_key)
   await page.get_by_role('button',name='Street-skateboard · opgeborgen',exact=True).last.click();await ready(page,demo_key)
   if await page.locator('#collection-panel').is_visible():await page.locator('#close-panel').click()
   if not await page.locator('#tile-x').is_visible():await page.locator('.coordinate-details summary').click()
   await page.locator('#tile-x').fill('2');await page.locator('#tile-y').fill('6');await page.get_by_role('button',name='Plaats op tegel',exact=True).click();demo=await ready(page,demo_key)
   assert demo['inventory'][-1]['placement']['y']==5
   await page.reload();assert await ready(page,demo_key)==demo
   assert await page.evaluate('localStorage.getItem("rekenhuis_v1")')==normal_raw
   await page.locator('#urban-example').click();await ready(page)
   assert await page.evaluate('localStorage.getItem("rekenhuis_v1")')==normal_raw
   print(f'{width}px: eigen Urban-voorbeeld, touch/draaien/opbergen, kopen/plaatsen, herladen en gewone save bytegelijk OK',flush=True)
   await page.close();print(f'{width}px: winkel, aankoop, 34 rotaties, plaatsen, touchselectie, verplaatsen, opbergen, herladen, proefafscherming en Cozy/Gaming OK',flush=True)
  gallery=await browser.new_page(viewport={'width':1280,'height':1000})
  markup=(OUT/'aanzichten.html').read_text().replace('../../../site/wiskunde/rekenhuis/',BASE)
  await gallery.set_content(markup);await gallery.wait_for_load_state('networkidle')
  assert await gallery.locator('img').evaluate_all('(images)=>images.every(i=>i.complete&&i.naturalWidth>0)')
  await gallery.screenshot(path=str(OUT/'assetkaart.png'),full_page=True)
  await browser.close()
 assert not errors,errors
asyncio.run(main())
