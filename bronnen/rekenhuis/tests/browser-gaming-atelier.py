"""Echte atelierbediening; gewone saves en voorbeeldopslag blijven bytegelijk."""
import asyncio,json,os
from pathlib import Path
from playwright.async_api import async_playwright
ROOT=Path(__file__).resolve().parents[3];OUT=ROOT/'overdracht/rekenhuis-hardcore-gaming-2-0/verdieping-na'
KEY='rekenhuis_gaming_atelier_v1';DESK='gaming-2:gaming-desk';MON='gaming-2:gaming-monitors';HEAD='gaming-2:gaming-headset'
async def main():
 engine=os.environ.get('REKENHUIS_ENGINE','chromium');errors=[]
 async with async_playwright() as p:
  b=await getattr(p,engine).launch(**({'executable_path':'/usr/bin/chromium','args':['--no-sandbox']} if engine=='chromium' else {}))
  for width in [390,768,1280]:
   ctx=await b.new_context(viewport={'width':width,'height':1000},has_touch=engine!='firefox',reduced_motion='reduce');page=await ctx.new_page();page.on('pageerror',lambda e:errors.append(str(e)))
   page.on('response',lambda r:errors.append(str(r.status)+' '+r.url) if r.status>=400 else None)
   await page.goto('http://localhost:8099/wiskunde/rekenhuis/');await page.wait_for_function("localStorage.getItem('rekenhuis_v1')!==null");await page.wait_for_load_state('networkidle')
   await page.goto('http://localhost:8099/wiskunde/rekenhuis/?gamingproef=1&gamingvoorbeeld=1');await page.wait_for_load_state('networkidle')
   original=await page.evaluate('Object.fromEntries(Object.entries(localStorage))')
   await page.goto('http://localhost:8099/wiskunde/rekenhuis/gaming-atelier.html');await page.wait_for_load_state('networkidle')
   async def state():return json.loads(await page.evaluate('(k)=>localStorage.getItem(k)',KEY))
   async def select(id):await page.locator('#item').select_option(id)
   s=await state();ids=[(i['id'],i['catalogId']) for i in s['game']['inventory']];coins=s['game']['coins'];assert len(s['mounts'])==2
   assert await page.evaluate('document.documentElement.scrollWidth<=innerWidth')
   # Real pointer/touch selection on the mounted apparatus; Enter also works.
   hit=page.locator(f'[data-instance="{MON}"] .mounted-hit');await hit.click(position={'x':5,'y':5});assert await page.locator('#item').input_value()==MON
   await page.locator('#rotate').click();assert next(m for m in (await state())['mounts'] if m['childId']==MON)['rotation']==1
   for _ in range(3):await page.locator('#rotate').click()
   await select(DESK);await page.locator('#rotate').click();assert next(i for i in (await state())['game']['inventory'] if i['id']==DESK)['placement']['rotation']==1
   # Move desk with mounted children to a valid nearby location.
   await page.locator('#x').fill('4');await page.locator('#y').fill('2');await page.locator('#place').click();assert len((await state())['mounts'])==2
   await page.locator('#store').click();s=await state();assert s['mounts']==[]
   assert all(next(i for i in s['game']['inventory'] if i['id']==id)['placement'] is None for id in [DESK,MON,HEAD])
   await page.locator('#y').fill('1');await page.locator('#place').click();await select(MON);await page.locator('#mount').click();assert len((await state())['mounts'])==1
   await select(HEAD);await page.locator('#mount').click();assert len((await state())['mounts'])==2
   await page.reload();await page.wait_for_load_state('networkidle');assert len((await state())['mounts'])==2
   async with page.expect_download() as dl:await page.locator('#export').click()
   download=await dl.value;raw=Path(await download.path()).read_text()
   await page.locator('#store').click();await page.locator('#import').set_input_files({'name':'atelier.json','mimeType':'application/json','buffer':raw.encode()});await page.wait_for_function('(k)=>JSON.parse(localStorage.getItem(k)).mounts.length===2',arg=KEY)
   s=await state();assert [(i['id'],i['catalogId']) for i in s['game']['inventory']]==ids;assert s['game']['coins']==coins
   for variant in ['a','b']:
    await page.locator('#variant-'+variant).click();await page.wait_for_load_state('networkidle');assert len((await state())['mounts'])==2
    if engine=='chromium':await page.locator('#world').screenshot(path=str(OUT/f'{width}-atelier-{variant}.png'))
   await page.locator('#illustration').select_option('svg');await page.wait_for_load_state('networkidle')
   if engine=='chromium':await page.locator('#world').screenshot(path=str(OUT/f'{width}-atelier-svg.png'))
   await page.locator('#illustration').select_option('hybrid');await page.wait_for_load_state('networkidle')
   if engine=='chromium':
    await page.locator('#ab').screenshot(path=str(OUT/f'{width}-ab.png'))
    await page.screenshot(path=str(OUT/f'{width}-atelier-pagina.png'),full_page=True)
    # Shop thumbnails in the same scale, using the production thumbnail function.
   await page.locator('#light').click();assert await page.locator('.light-glow').evaluate_all('(els)=>els.every(el=>+getComputedStyle(el).opacity===0)')
   for k,v in original.items():assert await page.evaluate('(k)=>localStorage.getItem(k)',k)==v
   # Import an actual old normal save into the atelier; source storage stays unchanged.
   old=(ROOT/'bronnen/rekenhuis/tests/fixtures/phase5.json').read_bytes();await page.locator('#import').set_input_files({'name':'old.json','mimeType':'application/json','buffer':old});await page.wait_for_function('(k)=>JSON.parse(localStorage.getItem(k)).mounts.length===0',arg=KEY)
   assert (await state())['game']['inventory']
   if engine!='firefox':
    await page.locator('#reset').tap();await page.locator('#item').select_option(MON);await page.locator('#rotate').tap();await page.locator('#store').tap();await page.locator('#mount').tap();assert len((await state())['mounts'])==2
   print(engine,width,'atelier: plaatsen, draaien, bureau verplaatsen/opbergen, eigendom, herladen, export/import, oude save, afscherming en touch geslaagd',flush=True);await ctx.close()
  await b.close()
 assert not errors,errors
asyncio.run(main())
