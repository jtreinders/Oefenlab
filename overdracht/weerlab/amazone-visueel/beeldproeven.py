import sys,json
from pathlib import Path
from playwright.sync_api import sync_playwright
out=Path(__file__).resolve().parent;out.mkdir(parents=True,exist_ok=True)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for w in (390,768,1280):
  p=b.new_page(viewport={'width':w,'height':1000},device_scale_factor=1,reduced_motion='reduce')
  errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
  p.goto(sys.argv[2].rstrip('/')+'/aardrijkskunde/weerlab/wereld.html#regio=amazone')
  p.wait_for_function("document.querySelector('#regio-scene')?.dataset.landschap==='klaar'",timeout=60000)
  p.locator('#regio-scene').screenshot(path=str(out/f'{sys.argv[1]}-{w}.png'))
  assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
  p.locator('.atlas-regiolagen summary').click()
  p.locator('[data-regiolaag=weer]').uncheck()
  p.locator('#regio-scene').screenshot(path=str(out/f'{sys.argv[1]}-landschap-{w}.png'))
  assert not errors,errors
  print(w,'geen overflow of scriptfouten; weer apart schakelbaar')
  p.close()
 b.close()
