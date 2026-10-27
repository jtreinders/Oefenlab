from playwright.sync_api import sync_playwright
from pathlib import Path
OUT = Path(__file__).resolve().parent
base='http://127.0.0.1:8000'
with sync_playwright() as p:
 b=p.chromium.launch(executable_path="/usr/bin/chromium", args=["--no-sandbox"])
 for width in [390,768,1280]:
  c=b.new_context(viewport={'width':width,'height':900}); page=c.new_page(); page.on("dialog", lambda d: d.accept()); errors=[]
  page.on('pageerror',lambda e:errors.append(str(e)))
  page.on('response',lambda r:errors.append(str(r.status)+' '+r.url) if r.status>=400 else None)
  page.on('request',lambda r:errors.append(r.url) if not r.url.startswith((base,'data:','blob:')) else None)
  page.goto(base)
  page.get_by_role('link',name='Open Reken & Bouw',exact=True).click()
  page.locator('#eerste-keer').wait_for(state='visible')
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
  page.screenshot(path=str(OUT / f'start-{width}.png'),full_page=True)
  page.locator('#intro-klaar').focus();page.keyboard.press('Enter')
  assert page.locator('.choice').first.evaluate('(e)=>e===document.activeElement')
  page.reload();assert page.locator('#eerste-keer').is_hidden()
  page.locator('#help').focus();page.keyboard.press('Enter');assert page.locator('#uitleg').evaluate('(e)=>e.open')
  assert page.locator('summary').evaluate('(e)=>e===document.activeElement')
  page.keyboard.press('Space');assert not page.locator('#uitleg').evaluate('(e)=>e.open')
  page.get_by_role('link',name='Start rekenen').click();page.locator('#start').wait_for(state='visible')
  page.wait_for_function('!document.querySelector("#start").disabled')
  page.locator('#module').select_option('A');page.locator('#skill').select_option('a.mul');page.locator('#start').click();page.locator('#prompt').wait_for(state='visible')
  save=page.evaluate('localStorage.getItem("rekenlab_v1")')
  page.goto(base+'/rekenen/start/'); assert page.evaluate('localStorage.getItem("rekenlab_v1")')==save
  page.get_by_role('link',name='Start rekenen').click();page.locator('#prompt').wait_for(state='visible')
  assert page.locator('#progress').inner_text().startswith('Opgave 1')
  page.goto(base+'/rekenen/start/');page.get_by_role('link',name='Naar mijn huis').click()
  page.wait_for_function('document.querySelector("#coins").textContent.trim()!==""')
  page.wait_for_timeout(1500)
  house=page.evaluate('localStorage.getItem("rekenhuis_v1")');assert house
  page.goto(base+'/rekenen/start/');assert page.evaluate('localStorage.getItem("rekenhuis_v1")')==house
  page.goto(base+'/wiskunde/rekenhuis/index.html');page.locator('#room-mode').wait_for()
  assert not errors, errors
  c.close();print(f'{width}px: homepage, introductie, toetsenbord, uitleg, directe links, sessiehervatting en behoud huisopslag OK')
 c=b.new_context();c.add_init_script('Object.defineProperty(window,"localStorage",{get(){throw Error("blocked")}})')
 page=c.new_page();page.goto(base+'/rekenen/start/');page.locator('#intro-klaar').click();page.reload();page.locator('#eerste-keer').wait_for(state='visible');page.locator('#help').click();assert page.locator('#uitleg').evaluate('(e)=>e.open');print('Geblokkeerde opslag: beide links en introductie blijven bruikbaar')
 b.close()
