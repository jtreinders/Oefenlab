"""Start eerst een HTTP-server op poort 8773 vanuit de repository-root."""
import json, shutil, statistics, subprocess
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parent
# Ook modules buiten bronnen/ worden vóór de browserstart op syntaxis gecontroleerd.
for module in sorted(root.rglob('*.mjs')):
 subprocess.run(['node', '--check', str(module)], check=True)
out=root/'schermafbeeldingen';out.mkdir(exist_ok=True)
report={'browser':'systeem-Chromium, desktop; geen echte telefoonmeting','views':[],'errors':[],'external':[]}
base='http://127.0.0.1:8773'
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which('chromium'),args=['--no-sandbox'])
 for width in (1280,390):
  for motion in ('reduce','no-preference'):
   p=b.new_page(viewport={'width':width,'height':900},device_scale_factor=1,reduced_motion=motion)
   p.on('pageerror',lambda e:report['errors'].append(str(e)))
   p.on('console',lambda m:report['errors'].append(m.text) if m.type=='error' else None)
   p.on('response',lambda r:report['errors'].append(f'{r.status} {r.url}') if r.status>=400 else None)
   p.on('request',lambda r:report['external'].append(r.url) if not r.url.startswith((base,'data:')) else None)
   p.goto(base+'/overdracht/weerlab/bouwstenen/index.html');p.wait_for_function('window.bouwstenenGereed');p.locator('.kaart canvas').last.wait_for();p.wait_for_timeout(200)
   assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'),width
   assert p.locator('.kaart').count()==8
   baseline=p.evaluate('window.bouwstenenResultaat')
   p.locator('#proces').focus()
   assert p.evaluate('document.activeElement.id')=='proces'
   assert p.locator('#proces').evaluate('(e)=>getComputedStyle(e).outlineWidth')=='3px'
   for control in ('#scenario','#proces'):
    assert p.locator(control).bounding_box()['height']>=44
    assert p.locator('label[for='+control[1:]+']').count()==1
   p.keyboard.press('ArrowDown');p.keyboard.press('Enter')
   assert p.locator('#proceslaag > path').count()==2
   # Een proceskeuze verandert de statische modeltekening noch de kernuitkomst.
   assert p.evaluate('window.bouwstenenResultaat')==baseline
   before=p.evaluate('window.bouwstenenRenderMs')
   p.locator('#proces').select_option('energie');assert p.evaluate('window.bouwstenenRenderMs')==before
   for scenario in ('laag','droog','omgekeerd','standaard'):
    p.locator('#scenario').select_option(scenario)
    assert p.evaluate('window.bouwstenenResultaat.punten.length>0')
    assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
   p.locator('#proces').select_option('geen')
   samples=[]
   for i in range(12):
    p.locator('#scenario').select_option('laag' if i%2 else 'standaard');samples.append(p.evaluate('window.bouwstenenRenderMs'))
   p.locator('#scenario').select_option('standaard')
   if motion=='reduce':
    p.screenshot(path=str(out/f'overzicht-{width}.png'),full_page=True)
    p.locator('.scene').screenshot(path=str(out/f'landschap-{width}.png'))
    p.locator('#catalogus').screenshot(path=str(out/f'bouwstenen-{width}.png'))
   assert p.evaluate('document.getAnimations().length')==0
   report['views'].append({'width':width,'motion':motion,'renderMedianMs':round(statistics.median(samples),2),'renderMaxMs':round(max(samples),2),'canvasCount':p.locator('canvas').count(),'canvasPixels':p.evaluate('[...document.querySelectorAll("canvas")].reduce((s,c)=>s+c.width*c.height,0)')})
   p.close()
 # Canvas-uitval: tekst en bediening moeten werken zonder context.
 p=b.new_page();p.add_init_script('HTMLCanvasElement.prototype.getContext=()=>null');p.goto(base+'/overdracht/weerlab/bouwstenen/index.html');p.wait_for_function('window.bouwstenenResultaat');assert 'niet beschikbaar' in p.locator('#status').inner_text();assert p.locator('#waarden dd').count()==3;p.locator('#scenario').select_option('laag');assert '1000' in p.locator('#beschrijving').inner_text();p.close()
 b.close()
(root/'browser-resultaten.json').write_text(json.dumps(report,indent=2)+'\n')
assert not report['errors'],report['errors']
assert not report['external'],report['external']
print(json.dumps(report,indent=2))
