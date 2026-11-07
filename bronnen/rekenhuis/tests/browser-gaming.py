"""Gaming 2.0: echte bediening, geïsoleerde opslag en drie browserengines.
Start site op :8099. REKENHUIS_ENGINE=chromium|firefox|webkit.
"""
import asyncio,json,os,subprocess
from pathlib import Path
from playwright.async_api import async_playwright
ROOT=Path(__file__).resolve().parents[3]
BASE=os.environ.get('REKENHUIS_URL','http://localhost:8099/wiskunde/rekenhuis/')
KEY='rekenhuis_gaming_2_voorbeeld_v1'
async def main():
 errors=[];engine=os.environ.get('REKENHUIS_ENGINE','chromium')
 async with async_playwright() as p:
  browser=await getattr(p,engine).launch(**({'executable_path':'/usr/bin/chromium','args':['--no-sandbox']} if engine=='chromium' else {}))
  for width in [390,768,1280]:
   ctx=await browser.new_context(viewport={'width':width,'height':1000},has_touch=engine!='firefox',reduced_motion='reduce')
   page=await ctx.new_page();page.on('pageerror',lambda e:errors.append(str(e)))
   page.on('response',lambda r:errors.append(str(r.status)+' '+r.url) if r.status>=400 else None)
   page.on('console',lambda m:errors.append(m.text) if m.type=='error' else None)
   async def ready(key=KEY):
    await page.wait_for_function('(key)=>localStorage.getItem(key)&&document.querySelector("main").getAttribute("aria-busy")!=="true"',arg=key)
    return await page.evaluate('(key)=>JSON.parse(localStorage.getItem(key))',key)
   await page.goto(BASE);await ready('rekenhuis_v1');ordinary=await page.evaluate('localStorage.getItem("rekenhuis_v1")')
   await page.goto(BASE+'?gamingproef=1&gamingvoorbeeld=1');s=await ready();await page.wait_for_load_state('networkidle')
   assert len(s['inventory'])==12
   assert await page.locator('#objects image').count()==12
   assert await page.evaluate('document.documentElement.scrollWidth<=innerWidth')
   # Same source for shop and game; two new trial items are purchasable.
   await page.locator('#open-shop').click();await page.locator('#filter-style').select_option('hardcore-gaming')
   assert await page.locator('[data-product]').count()==12
   coins=s['coins'];await page.get_by_role('button',name='Koop Gamingvloerkleed',exact=True).click();s=await ready();assert s['coins']==coins-9
   await page.locator('#shop-place').click();await ready()
   await page.get_by_role('button',name='Gamingvloerkleed · opgeborgen',exact=True).click();await ready()
   if not await page.locator('#tile-x').is_visible():await page.locator('.coordinate-details summary').click()
   await page.locator('#tile-x').fill('4');await page.locator('#tile-y').fill('7');await page.get_by_role('button',name='Plaats op tegel',exact=True).click();s=await ready()
   assert sum(i['catalogId']=='gaming-rug' and i['placement'] is not None for i in s['inventory'])==2
   if await page.locator('#close-panel').is_visible():await page.locator('#close-panel').click()
   await page.keyboard.press('Escape')
   # Select through the keyboard-accessible object button, then toggle the real lamp.
   led=page.locator('#objects [data-catalog="gaming-led"]');await led.focus();await page.keyboard.press('Enter');await ready()
   await page.locator('#power').click();s=await ready();assert next(i for i in s['inventory'] if i['catalogId']=='gaming-led')['powered'] is False
   assert await led.locator('.light-glow').evaluate_all('(nodes)=>nodes.every(n=>+getComputedStyle(n).opacity===0)')
   await page.locator('#power').click();await ready();await page.locator('#pause-motion').click();await ready()
   assert await page.locator('#scene.animations-paused').count()==1
   assert await led.locator('.light-glow').evaluate_all('(nodes)=>nodes.every(n=>getComputedStyle(n).animationName==="none")')
   # Place/rotate/store an owned item without touching the ordinary save.
   await page.keyboard.press('Escape');await page.locator('#objects [data-catalog="gaming-headset"]').focus();await page.keyboard.press('Enter');await ready()
   await page.locator('#rotate').click();s=await ready();assert next(i for i in s['inventory'] if i['catalogId']=='gaming-headset')['placement']['rotation']==1
   await page.locator('#store').click();s=await ready();assert next(i for i in s['inventory'] if i['catalogId']=='gaming-headset')['placement'] is None
   await page.reload();assert (await ready())['inventory']==s['inventory']
   await page.locator('#house-view').click();await ready();assert await page.locator('.house-room image').count()==12
   await page.locator('[data-house-room="built:gaming-2-room"]').click();s=await ready()
   # Actual file round trip.
   if not await page.locator('#export').is_visible():await page.locator('summary').filter(has_text='Bewaren').click()
   async with page.expect_download() as dl:await page.locator('#export').click()
   download=await dl.value;raw=Path(await download.path()).read_text();assert json.loads(raw)['inventory']==s['inventory']
   await page.locator('#import').set_input_files({'name':'gaming.json','mimeType':'application/json','buffer':raw.encode()});s=await ready();assert json.loads(raw)['inventory']==s['inventory']
   assert await page.evaluate('localStorage.getItem("rekenhuis_v1")')==ordinary
   await page.goto(BASE+'#winkel');await ready('rekenhuis_v1');await page.locator('#filter-style').select_option('hardcore-gaming');assert await page.locator('[data-product]').count()==10
   print(engine,width,'px: aankoop, licht, reduced motion, pauze, toetsenbord, draaien, opbergen, herladen, huis, export/import en afscherming geslaagd',flush=True)
   await ctx.close()
  await browser.close()
 assert not errors,errors
 print('Geen console- of HTTP-fouten.',flush=True)
asyncio.run(main())
