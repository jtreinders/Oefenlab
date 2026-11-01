"""Issue #322: echte pointerregressie, oud/nieuw en DPR-matrix; geen leerlingdata.
Server actuele branch :8099; ongewijzigde main/ronde 1 :8100.
"""
import asyncio,io,json,os,subprocess
from pathlib import Path
from PIL import Image,ImageDraw
from playwright.async_api import async_playwright
ROOT=Path(__file__).resolve().parents[3]
OUT=ROOT/'overdracht/rekenhuis-cozy-proefkamer/ronde-2'
BASE=os.environ.get('REKENHUIS_URL','http://localhost:8099/wiskunde/rekenhuis/')
OLD=os.environ.get('REKENHUIS_BASELINE','http://localhost:8100/wiskunde/rekenhuis/')
async def main():
 OUT.mkdir(exist_ok=True)
 errors=[];results=[]
 fixture=json.loads(subprocess.check_output(['node','--input-type=module','-e',"import {visualExample} from './bronnen/rekenhuis/visueel/example.mjs';console.log(JSON.stringify(visualExample()))"],cwd=ROOT))
 async with async_playwright() as p:
  browser=await p.chromium.launch(executable_path=os.environ.get('REKENHUIS_BROWSER','/workspace/.oefenlab-browsers/chromium-1134/chrome-linux/chrome'),args=['--no-sandbox'])
  async def opened(width,dpr,base=BASE,trial=True,save=None):
   page=await browser.new_page(viewport={'width':width,'height':1000},device_scale_factor=dpr,has_touch=True,accept_downloads=True)
   if save:await page.add_init_script('if(!localStorage.getItem("rekenhuis_v1"))localStorage.setItem("rekenhuis_v1",'+json.dumps(json.dumps(save))+');')
   page.on('pageerror',lambda e:errors.append(str(e)))
   page.on('response',lambda r:errors.append(str(r.status)+' '+r.url) if r.status>=400 else None)
   await page.goto(base+('?cozyproef=1' if trial else ''));await page.wait_for_load_state('networkidle')
   assert await page.evaluate('document.documentElement.scrollWidth<=innerWidth')
   return page
  async def ready(page):
   await page.wait_for_function('document.querySelector("main").getAttribute("aria-busy")!=="true"')
   return await page.evaluate('JSON.parse(localStorage.getItem("rekenhuis_v1"))')
  async def shot(page):
   await page.locator('.room-stage').evaluate('el=>el.scrollIntoView({block:"center"})')
   await page.wait_for_load_state('networkidle')
   return Image.open(io.BytesIO(await page.locator('.room-stage').screenshot())).convert('RGB')
  def sheet(ims,labels,name):
   w=max(i.width for i in ims);h=max(i.height for i in ims);out=Image.new('RGB',(w*2,(h+32)*((len(ims)+1)//2)), '#fff9e9');draw=ImageDraw.Draw(out)
   for n,(im,label) in enumerate(zip(ims,labels)):
    x=n%2*w;y=n//2*(h+32);draw.text((x+10,y+8),label,fill='#25322b');out.paste(im,(x,y+32))
   out.save(OUT/name)
  async def scene_point(page,x,y):
   await page.locator('.room-stage').evaluate('el=>el.scrollIntoView({block:"center"})')
   return await page.locator('#scene').evaluate('(el,p)=>{const q=new DOMPoint(...p).matrixTransform(el.getScreenCTM());return {x:q.x,y:q.y,hit:document.elementFromPoint(q.x,q.y)?.closest("[data-catalog]")?.dataset.catalog}}',[x,y])
  async def select_at(page,x,y,catalog,touch=False):
   await ready(page)
   await page.evaluate('new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))')
   q=await scene_point(page,x,y)
   if q.get('hit')!=catalog:
    await page.screenshot(path='/tmp/cozy-failed.png');print('FAILED',page.viewport_size,await page.evaluate('devicePixelRatio'),page.url,q,flush=True)
   assert q.get('hit')==catalog,q
   if touch:await page.touchscreen.tap(q['x'],q['y'])
   else:await page.mouse.click(q['x'],q['y'])
   await page.locator(f'#world [data-catalog="{catalog}"][aria-pressed="true"]').wait_for()
  # Same native mouse click in round 1: proves the original defect, no focus workaround.
  old=await opened(1280,1,OLD)
  q=await scene_point(old,300,100);assert q.get('hit')=='wall-art',q
  await old.mouse.click(q['x'],q['y'])
  await old.locator('[data-catalog="wall-art"][aria-pressed="true"]').wait_for()
  results.append('Nulmeting main da8a0c3 / ronde 1: muisklik bed (300,100) kiest wanddecoratie, gereproduceerd.')
  before_selection=await shot(old)
  await old.close()
  page=await opened(1280,1)
  await select_at(page,300,100,'bed')
  sheet([before_selection,await shot(page)],['Ronde 1 - klik bed kiest wanddecoratie','Ronde 2 - dezelfde klik kiest bed'],'1280-selectie.png')
  await page.close()
  if os.environ.get('COZY_SELECTION_ONLY'):
   await browser.close();assert not errors,errors;return
  for width in [390,768,1280]:
   for dpr in [1,2]:
    ims=[]
    for base in [OLD,BASE]:
     page=await opened(width,dpr,base);ims.append(await shot(page));await page.close()
    sheet(ims,[f'Ronde 1 / main - {width}px DPR {dpr}',f'Ronde 2 - {width}px DPR {dpr}'],f'{width}-dpr{dpr}-kamer.png')
    print(width,dpr,flush=True)
    for trial in [False,True]:
     page=await opened(width,dpr,trial=trial)
     await select_at(page,300,100,'bed')
     await select_at(page,379,58,'wall-art',True)
     await page.locator('[data-catalog="bed"]').focus();await page.keyboard.press('Enter')
     await page.locator('[data-catalog="bed"][aria-pressed="true"]').wait_for()
     await page.locator('#room-mode').select_option('hardcore-gaming');await ready(page)
     assert not await page.locator('#world image[href*="cozy-trial"]').count()
     await page.locator('[data-catalog="gaming-wall-art"]').focus();await page.keyboard.press('Enter')
     # Neon is registered but not offered as an active collection.
     assert not await page.locator('#room-mode option[value="neon-cyber"]').count()
     await page.close()
    # Save fixture isolates real bed/art rotation + persistence from example storage.
    save=json.loads(json.dumps(fixture));save['design']['estate']['view']='house'
    page=await opened(width,dpr,save=save)
    await page.locator('#view-house').click();await ready(page)
    # Selecting a room opens its normal room renderer if fixture used overview.
    if await page.locator('[data-house-room]').count():await page.locator('[data-house-room]').first.click()
    await select_at(page,300,100,'bed',True)
    for r in [1,2,3,0]:
     await page.locator('#rotate').click();s=await ready(page)
     assert next(i for i in s['inventory'] if i['catalogId']=='bed')['placement']['rotation']==r
    await select_at(page,379,58,'wall-art')
    # Existing wall rotations are 0 and 3. Move to matching west wall before rotating.
    if not await page.locator('#tile-x').is_visible():await page.locator('.coordinate-details summary').click()
    await page.locator('#tile-x').fill('1');await page.locator('#tile-y').fill('1')
    await page.get_by_role('button',name='Plaats op tegel',exact=True).click();await ready(page)
    for r in [3,0]:
     await page.locator('#rotate').click();s=await ready(page)
     assert next(i for i in s['inventory'] if i['catalogId']=='wall-art')['placement']['rotation']==r
     await select_at(page,261 if r==3 else 339,38.5,'wall-art',r==3)
    await page.locator('#store').click();s=await ready(page)
    assert next(i for i in s['inventory'] if i['catalogId']=='wall-art')['placement'] is None
    await page.reload();await page.wait_for_load_state('networkidle')
    assert next(i for i in (await ready(page))['inventory'] if i['catalogId']=='wall-art')['placement'] is None
    await page.close()
    results.append(f'{width}px DPR {dpr}: oud/nieuw, standaard + proef: bed muis, wanddecoratie touch, toetsenbord, Gaming, Neon-afwezigheid; eigen bed vier rotaties, wanddecoratie twee rotaties en opbergen/herladen: OK')
  # Garden comparison uses the same real owned paths; no extra terrain or objects.
  ims=[]
  for base in [OLD,BASE]:
   page=await opened(1280,1,base,save=fixture);ims.append(await shot(page));await page.close()
  sheet(ims,['Ronde 1 - bestaande tuinfixture','Ronde 2 - dezelfde tuin en geometrie'],'1280-tuin.png')
  ims=[]
  for base in [OLD,BASE]:
   page=await opened(390,1,base);await page.locator('#room-mode').select_option('own');await ready(page);ims.append(await shot(page));await page.close()
  sheet(ims,['Ronde 1 - lege eigen kamer','Ronde 2 - lege eigen kamer'],'390-leeg.png')
  page=await opened(1280,1)
  await page.evaluate('''()=>{document.body.innerHTML='<main style="background:#fff9e9;padding:20px"><h1>Cozy ronde 2 - vier werkelijke aanzichten</h1>'+['bed','desk','chair','sofa','cabinet','plant'].map(id=>'<section style="display:flex;align-items:center"><b style="width:100px">'+id+'</b>'+[0,1,2,3].map(r=>'<img style="width:230px;height:230px" src="assets/cozy-trial/cozy-'+id+'-'+r+'.svg">').join('')+'</section>').join('')+'</main>'}''')
  await page.wait_for_load_state('networkidle');await page.screenshot(path=str(OUT/'vier-aanzichten.png'),full_page=True)
  await browser.close()
 assert not errors,errors
 text='\n'.join(results)+f'\nChromium {browser.version}, Linux; touch emulatie, geen fysiek iOS. Geen browser-/HTTP-fouten of horizontale overflow.\n'
 print(text);(OUT/'testresultaten.txt').write_text(text)
asyncio.run(main())
