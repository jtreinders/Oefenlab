"""Gerichte Cozy-proef, expliciet aangevraagd door JT. Server: localhost:8099."""
import asyncio,json,os,subprocess
from pathlib import Path
from playwright.async_api import async_playwright
ROOT=Path(__file__).resolve().parents[3]
OUT=Path(os.environ.get('COZY_OUTPUT',str(ROOT/'overdracht/rekenhuis-cozy-proefkamer/beelden')))
DPR=int(os.environ.get('COZY_DPR','1'))
BASE=os.environ.get('REKENHUIS_URL','http://localhost:8099/wiskunde/rekenhuis/')
async def main():
 OUT.mkdir(exist_ok=True,parents=True)
 errors=[];results=[]
 async with async_playwright() as p:
  browser=await p.chromium.launch(executable_path=os.environ.get('REKENHUIS_BROWSER','/workspace/.oefenlab-browsers/chromium-1134/chrome-linux/chrome'),args=['--no-sandbox'])
  version=browser.version
  async def opened(width,trial,fixture=None):
   page=await browser.new_page(viewport={'width':width,'height':1000},accept_downloads=True,device_scale_factor=DPR,has_touch=True)
   if fixture:await page.add_init_script('if(!localStorage.getItem("rekenhuis_v1"))localStorage.setItem("rekenhuis_v1",'+json.dumps(json.dumps(fixture))+');')
   page.on('pageerror',lambda e:errors.append(str(e)))
   page.on('response',lambda r:errors.append(str(r.status)+' '+r.url) if r.status>=400 else None)
   await page.goto(BASE+('?cozyproef=1' if trial else ''))
   await page.wait_for_load_state('networkidle')
   return page
  async def shot(page,name):
   await page.wait_for_load_state('networkidle')
   await page.locator('.room-stage').evaluate('(el)=>el.scrollIntoView({block:"center"})')
   await page.locator('.room-stage').screenshot(path=str(OUT/(name+'.png')))
  async def state(page):
   await page.wait_for_function('document.querySelector("main").getAttribute("aria-busy")!=="true"')
   return await page.evaluate('JSON.parse(localStorage.getItem("rekenhuis_v1"))')
  async def coords(page,x,y):
   if not await page.locator('#tile-x').is_visible():await page.locator('.coordinate-details summary').click()
   await page.locator('#tile-x').fill(str(x));await page.locator('#tile-y').fill(str(y))
   await page.get_by_role('button',name='Plaats op tegel',exact=True).click()
   await state(page)
  fixture=json.loads(subprocess.check_output(['node','--input-type=module','-e',"import {visualExample} from './bronnen/rekenhuis/visueel/example.mjs';console.log(JSON.stringify(visualExample()))"],cwd=ROOT))
  for width in [390,768,1280]:
   for trial in [False,True]:
    suffix=f'{width}-'+('nieuw' if trial else 'oud')
    page=await opened(width,trial)
    assert await page.evaluate('document.documentElement.scrollWidth<=innerWidth')
    await shot(page,suffix)
    # Same fixture, same camera, no seeded changes made by the presentation.
    await page.locator('#room-mode').select_option('own');await state(page)
    await shot(page,suffix+'-leeg')
    await page.close()
    page=await opened(width,trial,fixture)
    await shot(page,suffix+'-tuin')
    await page.locator('#view-house').click()
    await page.locator('#room-mode').select_option('cozy-nature')
    await page.locator('[data-catalog="bed"]').focus();await page.keyboard.press('Enter')
    await shot(page,suffix+'-selectie')
    await page.close()
   if os.environ.get('COZY_IMAGES_ONLY'):continue
   # Complete interaction path in own game through actual controls at every width.
   page=await opened(width,True)
   await page.locator('#room-mode').select_option('own');await state(page)
   await page.locator('#open-shop').click()
   await page.get_by_role('button',name='Koop Bureau',exact=True).click();await state(page)
   await page.locator('#shop-place').click()
   await page.get_by_role('button',name='Bureau · opgeborgen',exact=True).click()
   await coords(page,1,1)
   assert (await state(page))['inventory'][0]['placement']['x']==0
   for r in [1,2,3,0]:
    await page.locator('#rotate').click()
    assert (await state(page))['inventory'][0]['placement']['rotation']==r
   await coords(page,3,3)
   assert (await state(page))['inventory'][0]['placement']['x']==2
   await page.locator('#open-shop').click()
   await page.get_by_role('button',name='Koop Plant',exact=True).click();await state(page)
   await page.locator('#shop-place').click()
   await page.get_by_role('button',name='Plant · opgeborgen',exact=True).click()
   await coords(page,3,3)
   assert (await state(page))['inventory'][1]['placement'] is None
   await coords(page,6,6)
   assert (await state(page))['inventory'][1]['placement']['x']==5
   await page.locator('#store').click()
   assert (await state(page))['inventory'][1]['placement'] is None
   snapshot=await state(page)
   await page.reload();await page.wait_for_load_state('networkidle')
   assert await state(page)==snapshot
   async with page.expect_download() as download_info:await page.locator('#export').click()
   download=await download_info.value
   exported=Path(await download.path()).read_bytes()
   assert json.loads(exported)==snapshot
   await page.locator('#import').set_input_files({'name':'cozy.json','mimeType':'application/json','buffer':exported})
   await page.locator('#feedback').filter(has_text='hersteld').wait_for()
   assert (await state(page))['inventory']==snapshot['inventory']
   await page.goto(BASE);await page.wait_for_load_state('networkidle')
   assert (await state(page))['inventory']==snapshot['inventory']
   assert not await page.locator('#world image[href*="cozy-trial"]').count()
   results.append(f'{width}px: kopen, plaatsen, vier rotaties, verplaatsen, overlap afgewezen, opbergen, bewaren, herladen, export/import, standaardweergave: OK')
   await page.close()
  # Contact sheet is rendered by Chromium from the actual runtime sprites.
  page=await opened(1280,True)
  await page.evaluate('''()=>{document.body.innerHTML='<main style="background:#fff9e9;padding:20px"><h1>Cozy & Nature · vier geometrische aanzichten</h1>'+['bed','desk','chair','sofa','cabinet','plant'].map(id=>'<section style="display:flex;align-items:center"><b style="width:100px">'+id+'</b>'+[0,1,2,3].map(r=>'<img style="width:230px;height:230px" src="assets/cozy-trial/cozy-'+id+'-'+r+'.svg">').join('')+'</section>').join('')+'</main>'}''')
  await page.wait_for_load_state('networkidle');await page.screenshot(path=str(OUT/'vier-aanzichten.png'),full_page=True)
  await browser.close()
 assert not errors,errors
 print('\n'.join(results));print('Geen browserfouten, ontbrekende bestanden of horizontale overflow.')
 if not os.environ.get('COZY_IMAGES_ONLY'):(OUT.parent/'testresultaten.txt').write_text('\n'.join(results)+f'\nGeen browserfouten, HTTP-fouten of horizontale overflow. Chromium {version}, Linux, DPR {DPR}.\n')
asyncio.run(main())
