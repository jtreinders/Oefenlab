from playwright.sync_api import sync_playwright
import os
from pathlib import Path
BASE=os.getenv("BASE_URL","http://127.0.0.1:8765")
SCREENSHOTS=os.getenv("SCREENSHOTS")
if SCREENSHOTS: Path(SCREENSHOTS).mkdir(parents=True,exist_ok=True)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.getenv('CHROMIUM_EXECUTABLE'),headless=True,args=['--no-sandbox'])
 for width,height in [(1280,900),(390,844),(320,820)]:
  pg=b.new_page(viewport={'width':width,'height':height})
  errs=[]
  pg.on('pageerror',lambda e:(errs.append(str(e)),print('PAGE ERROR',e,flush=True)))
  pg.goto(BASE+'/scheikunde/reactielab.html',wait_until='domcontentloaded')
  pg.wait_for_function('window.RL !== undefined',timeout=8000); pg.locator('#tab-uitleg').click()
  pg.locator('#fabriek').wait_for()
  assert pg.locator('#fabriek').is_visible()
  assert 'Klopt' in pg.locator('.ff-result').inner_text()
  assert pg.evaluate('document.documentElement.scrollWidth <= innerWidth'),width
  pg.locator('[data-ff-next]').click()
  assert '✗ Nee' in pg.locator('[data-ff-rows]').inner_text()
  pg.get_by_role('button',name='Meer Sets wielen').click()
  assert 'Klopt' in pg.locator('.ff-result').inner_text()
  pg.locator('[data-ff-next]').click()
  assert 'Driewielers' in pg.locator('[data-ff-title]').inner_text()
  pg.get_by_role('button',name='Meer Sets wielen').click()
  assert 'Wielen' in pg.locator('[data-ff-rows]').inner_text()
  assert pg.locator('[data-ff-animate]').is_disabled()
  pg.get_by_role('button',name='Meer Driewielers').click()
  pg.get_by_role('button',name='Meer Frames').click()
  pg.get_by_role('button',name='Meer Sets wielen').click()
  assert 'kleinste' in pg.locator('.ff-result').inner_text()
  assert pg.locator('[data-ff-rows]').inner_text().split()==['Frames','2','2','✓','Ja','Wielen','6','6','✓','Ja']
  if SCREENSHOTS: pg.locator('#fabriek').screenshot(path=f'{SCREENSHOTS}/voor-{width}.png')
  pg.locator('[data-ff-animate]').click()
  assert pg.locator('.ff-part').count()==8
  pg.wait_for_timeout(400)
  pg.locator('[data-ff-animate]').click()
  assert 'Afspelen' in pg.locator('[data-ff-animate]').inner_text()
  assert pg.evaluate("Array.from(document.querySelectorAll('.ff-part')).every(el=>el.getAnimations().every(a=>a.playState==='paused'))")
  if SCREENSHOTS: pg.locator('[data-ff-svg]').screenshot(path=f'{SCREENSHOTS}/tijdens-{width}.png')
  pg.locator('[data-ff-animate]').click()
  pg.wait_for_function("document.querySelector('[data-ff-message]').textContent.includes('zijn gebruikt')")
  if SCREENSHOTS: pg.locator('[data-ff-svg]').screenshot(path=f'{SCREENSHOTS}/na-{width}.png')
  pg.locator('[data-ff-next]').click()
  pg.get_by_role('button',name='Meer H₂O').click()
  pg.get_by_role('button',name='Meer H₂',exact=True).click()
  assert pg.locator('[data-ff-rows]').inner_text().split()==['Waterstof','(H)','4','4','✓','Ja','Zuurstof','(O)','2','2','✓','Ja']
  pg.locator('[data-ff-animate]').click()
  pg.wait_for_function("document.querySelector('[data-ff-message]').textContent.includes('atomen zijn behouden')")
  pg.locator('[data-ff-next]').click()
  assert pg.locator('#fabriek').get_attribute('open') is None
  assert pg.locator('#walk').is_visible()
  assert pg.locator('#wstep').is_visible()
  pg.locator('#wnext').click()
  assert 'Stap 2' in pg.locator('#wcount').inner_text()
  pg.locator('#tab-verken').click()
  assert not pg.locator('#fabriek').is_visible()
  pg.locator('#tab-oefen').click()
  assert not pg.locator('#fabriek').is_visible()
  assert not errs,errs
  print(f'{width}: 4 stappen, telling, spelen/pauzeren, water, bestaande tabs, geen overloop of errors',flush=True)
  pg.close()
 b.close()
