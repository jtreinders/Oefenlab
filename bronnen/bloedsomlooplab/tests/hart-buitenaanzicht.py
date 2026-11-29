"""Gerichte regressie: aangeleverd buitenaanzicht, overlay en bestaand hart V3."""
import functools, http.server, threading, subprocess
from pathlib import Path
from PIL import Image, ImageChops
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[3]
PAD='site/biologie/bloedsomloop/'
# Bronbeeld is pixelgelijk gebleven; alle andere tekeningen blijven exact gelijk.
a=Image.open(ROOT/'bronnen/bloedsomlooplab/hart-buitenaanzicht/referentie.png').convert('RGB')
b=Image.open(ROOT/PAD/'hart-buitenaanzicht.webp').convert('RGB')
assert a.size==b.size==(1330,1182) and ImageChops.difference(a,b).getbbox() is None
old=subprocess.check_output(['git','show','origin/main:'+PAD+'bloedsomloop-tekeningen.js'],cwd=ROOT,text=True)
new=(ROOT/PAD/'bloedsomloop-tekeningen.js').read_text()
def zonder_krans(s):
 a=s.index('F.krans = function');b=s.index('/* ================= SLAGADER',a)
 return s[s.index('(function ()'):a]+s[b:]
assert zonder_krans(old)==zonder_krans(new)
for file in ['bloedsomloop-hart.js','bloedsomloop-hart-data.js','hart-v3.jpg','hart-v3-kleppen.png','bloedsomloop-app.js','bloedsomloop-vragen.js','bloedsomloop-uitleg.js','bloedsomloop-vwo.js']:
 assert (ROOT/PAD/file).read_bytes()==subprocess.check_output(['git','show','origin/main:'+PAD+file],cwd=ROOT), file
class Quiet(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(ROOT/'site')))
threading.Thread(target=server.serve_forever,daemon=True).start()
base=f'http://127.0.0.1:{server.server_port}'
art=ROOT/'bronnen/bloedsomlooplab/tests/screenshots';art.mkdir(exist_ok=True)
errors=[]
try:
 with sync_playwright() as pw:
  browser=pw.chromium.launch(executable_path='/usr/bin/chromium')
  for width in [390,768,1280]:
   c=browser.new_context(viewport={'width':width,'height':1000},has_touch=width<1000,reduced_motion='reduce')
   p=c.new_page()
   p.on('pageerror',lambda e:errors.append(str(e)))
   p.on('console',lambda m:errors.append(m.text) if m.type=='error' else None)
   p.on('response',lambda r:errors.append(str(r.status)+' '+r.url) if r.status>=400 else None)
   p.on('request',lambda r:errors.append(r.url) if not r.url.startswith((base+'/', 'data:', 'blob:')) else None)
   p.goto(base+'/biologie/bloedsomloop/bloedsomlooplab.html')
   p.locator('#tab-vrij').click();p.locator('#v-delen [data-deel="hart"]').click()
   fig=p.locator('#h-krans');im=fig.locator('img')
   p.wait_for_function('document.querySelector("#h-krans img").naturalWidth===1330')
   assert not fig.locator('.krans-snede').is_visible()
   assert fig.locator('dt').count()==6 and im.get_attribute('alt')
   assert abs(im.bounding_box()['width']/im.bounding_box()['height']-1330/1182)<.01
   if width in [390,1280]:fig.screenshot(path=str(art/f'hart-{width}-normaal.png'))
   with p.expect_popup() as popup:
    fig.locator('a').click()
   groot=popup.value;groot.wait_for_load_state('load')
   assert groot.url.endswith('/hart-buitenaanzicht.webp')
   assert groot.locator('img').evaluate('(im)=>im.naturalWidth')==1330
   groot.close()
   image_handle=im.element_handle()
   p.locator('#h-verkalk').focus();p.keyboard.press('Space')
   assert p.locator('#h-verkalk').is_checked()
   assert fig.locator('.krans-snede').is_visible() and fig.locator('.krans-detail').is_visible()
   assert im.evaluate('(im,old)=>im===old',image_handle)
   assert 'minder bloed' in p.locator('#h-verkalktekst').inner_text()
   assert 'binnenruimte' in fig.locator('[role="status"]').inner_text()
   if width in [390,1280]:fig.screenshot(path=str(art/f'hart-{width}-vernauwd.png'))
   fig.locator('summary').focus();p.keyboard.press('Enter');assert fig.locator('details').get_attribute('open') is not None
   p.locator('#h-verkalk').uncheck();assert not fig.locator('.krans-snede').is_visible()
   assert not p.locator('#h-verkalktekst').inner_text()
   for level in ['bb','k','tl','vwo']:
    p.locator('#niveau [data-niv="'+level+'"]').click()
    phases=[]
    for _ in range(3):
     p.locator('#h-stap').click();phases.append(p.locator('#h-fase').inner_text().split(':')[0])
    assert len(set(phases))==3
    before=p.locator('#h-speel').inner_text();p.locator('#h-speel').click();assert before!=p.locator('#h-speel').inner_text();p.locator('#h-speel').click()
    p.locator('#h-bpm').fill('150');assert p.locator('#h-bpmw').inner_text()=='150'
    p.locator('#h-namen').uncheck();assert p.locator('#h-fig .zonder-namen').count();p.locator('#h-namen').check()
   assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
   # Beide dynamische krans-uitlegstappen (standaard en vwo) renderen via dezelfde fabriek.
   p.locator('#tab-uitleg').click()
   p.locator('#u-onderwerpen button').filter(has_text='Hart').click()
   for step in p.locator('#u-bol button').all():
    step.click()
    if p.locator('#u-fig .krans-beeld').count():
     assert p.locator('#u-fig img').get_attribute('src')=='hart-buitenaanzicht.webp'
     assert p.locator('#u-fig dt').count()==6
   assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
   c.close();print('PASS',width,'normaal/vernauwd, toetsenbord, 4 niveaus A/B/C, hartslag, namen, uitleg, geen overloop',flush=True)
  browser.close()
 assert not errors,errors
 print('PASS bronbeeld pixelgelijk, overige tekeningen/hart V3/app/vragen exact behouden; geen consolefouten, 404 of externe verzoeken')
finally:server.shutdown()
