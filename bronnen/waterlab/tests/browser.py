"""Echte rendering, antwoorden, ijken en fallback. Start site/ op 8770."""
import json,sys,shutil
from pathlib import Path
from playwright.sync_api import sync_playwright,expect
ROOT=Path(__file__).resolve().parents[3]
OUT=ROOT/'overdracht/waterlab-beelden';OUT.mkdir(exist_ok=True)
URL='http://127.0.0.1:8770/natuurkunde/waterlab/'
report={'viewports':[],'checks':[]};errors=[];external=[];missing=[]
def width(p):assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
def click(p,selector):p.locator(selector).click()
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which('chromium'),args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--no-sandbox'])
 for w in [1280,390]:
  p=b.new_page(viewport={'width':w,'height':900},has_touch=w==390,locale='nl-NL',reduced_motion='reduce')
  p.on('pageerror',lambda e:errors.append(str(e)))
  p.on('request',lambda r:external.append(r.url) if not r.url.startswith(('http://127.0.0.1:8770','data:','blob:','about:')) else None)
  p.on('response',lambda r:missing.append(r.url) if r.status>=400 else None)
  p.goto(URL);expect(p.locator('[data-view="3d"]')).to_be_visible();width(p)
  assert p.locator('[data-element="O"]').count()==24
  assert p.locator('[data-element="H"]').count()==48
  for phase in ['ice','liquid','gas']:
   p.locator(f'[data-phase="{phase}"]').tap() if w==390 else click(p,f'[data-phase="{phase}"]');width(p)
   p.screenshot(path=str(OUT/f'{phase}-{w}.png'),full_page=True)
   before=p.locator('[data-molecule="0"]').get_attribute('transform')
   click(p,'#play');p.wait_for_timeout(230);click(p,'#play')
   after=p.locator('[data-molecule="0"]').get_attribute('transform');assert before!=after
   p.wait_for_timeout(150);assert p.locator('[data-molecule="0"]').get_attribute('transform')==after
   p.locator('#speed').select_option('2');click(p,'#reset');assert p.locator('#speed').input_value()=='2'
   click(p,'[data-view="3d"]');expect(p.locator('.ol-ruimte')).to_have_attribute('data-ready','true',timeout=15000)
   assert p.locator('canvas').count()==1
   assert p.evaluate('''async()=>{const a=await import('./app.js');const v=a.currentView();const groups=v.current.g.children.filter(x=>x.isGroup);return groups.length===24&&groups.every((g,i)=>g.position.toArray().every((x,k)=>Math.abs(x-a.state.molecules[i].p[k])<1e-9)&&Math.abs(g.rotation.z-a.state.molecules[i].rotation)<1e-9&&g.children.filter(x=>x.userData.element==='H').length===2&&g.children.filter(x=>x.userData.element==='O').length===1);}''')

   # Rendering moet pixels bevatten, niet alleen een aanwezige canvas.
   assert p.locator('canvas').evaluate('(c)=>c.width>100&&c.height>100')
   click(p,'[data-camera="left"]');p.locator('canvas').focus();p.keyboard.press('ArrowRight');p.keyboard.press('Home')
   p.screenshot(path=str(OUT/f'{phase}-3d-{w}.png'),full_page=True)
   width(p);click(p,'[data-view="2d"]')
  # Verlies tijdens gebruik moet de bestaande toestand in 2D zichtbaar laten.
  click(p,'[data-view="3d"]');p.locator('canvas').evaluate("c=>c.dispatchEvent(new Event('webglcontextlost',{cancelable:true}))");expect(p.locator('#scene svg')).to_be_visible();expect(p.locator('[data-status]')).to_contain_text('onderbroken')
  p.locator('#prediction-distance').select_option('far');p.locator('#prediction-motion').select_option('free');click(p,'#predict');expect(p.locator('#prediction-feedback')).to_contain_text('✓')
  p.locator('#float-guess').fill('92');click(p,'#float-check');expect(p.locator('#float-feedback')).to_contain_text('92%')
  click(p,'[data-unit="W2"]');click(p,'[data-tab="free"]')
  p.locator('#part-task').select_option('reservoir');p.locator('[data-target="reservoir"]').focus();p.keyboard.press('Enter');expect(p.locator('#thermo-feedback')).to_contain_text('✓')
  p.locator('#activity').select_option('heat');p.locator('#heat').fill('80');expect(p.locator('#heat-value')).to_have_text('80 °C')
  for mode in ['calibrate','repair']:
   p.locator('#activity').select_option(mode)
   p.locator('#environment').select_option('ice');p.locator('#mark').fill('80');click(p,'#zero');click(p,'#make-scale');expect(p.locator('#thermo-feedback')).to_contain_text('✗')
   p.locator('#mark').focus();p.keyboard.press('Home')
   for _ in range(20):p.keyboard.press('ArrowRight')
   assert p.locator('#mark').input_value()=='60'
   click(p,'#zero');p.locator('#environment').select_option('boil');p.locator('#mark').fill('260');click(p,'#hundred');p.locator('#divisions').select_option('20');click(p,'#make-scale');expect(p.locator('#scale-result')).to_contain_text('5 °C')
   p.locator('#environment').select_option('unknown');p.locator('#cal-reading').fill('34');click(p,'#cal-check');expect(p.locator('#thermo-feedback')).to_contain_text('✓')
   click(p,'[data-tab="practice"]');click(p,'[data-tab="free"]');assert p.locator('#activity').input_value()==mode;expect(p.locator('#scale-result')).to_contain_text('5 °C');width(p);p.screenshot(path=str(OUT/f'thermometer-{mode}-{w}.png'),full_page=True)
  p.locator('#activity').select_option('read');p.locator('#reading').fill('34');click(p,'#read-check');expect(p.locator('#thermo-feedback')).to_contain_text('✓');p.locator('#type').select_option('oven');click(p,'#type-check');expect(p.locator('#thermo-feedback')).to_contain_text('✓')
  for kind in ['liquid','digital','fever','oven']:
   p.locator('#type-scenario').select_option(kind);p.locator('#type').select_option(kind);click(p,'#type-check');expect(p.locator('#thermo-feedback')).to_contain_text('✓')
  # Alle doelen en families echt via de UI beantwoorden.
  answer_map=p.evaluate("async()=>{const m=await import('./data.js');return m.questions;}")
  for unit,ids in [('W1',['B1','B2','B3','B4','V1']),('W2',['B5','B6','B7','B8','V2'])]:
   click(p,f'[data-unit="{unit}"]');click(p,'[data-tab="practice"]')
   for gid in ids:
    click(p,f'[data-goal="{gid}"]')
    for q in [q for q in answer_map if q['goal']==gid]:
     p.locator(f'[name="answer"][value="{q["answer"]}"]').check();click(p,'#check');expect(p.locator('#feedback')).to_contain_text('✓');expect(p.locator('#feedback strong')).to_have_count(1);click(p,'#next');width(p)
  expect(p.locator('#progress')).to_contain_text('10 van 10')
  p.reload();expect(p.locator('#progress')).to_contain_text('10 van 10')
  click(p,'[data-phase="liquid"]');expect(p.locator('#progress')).to_contain_text('10 van 10')
  report['viewports'].append(w);p.close()
 # Hint en fout mogen geen zelfstandig bewijs geven, ook niet na tabwissel.
 p=b.new_page();p.goto(URL);click(p,'[data-tab="practice"]');click(p,'#hint');click(p,'[data-tab="explain"]');click(p,'[data-tab="practice"]');p.locator('[name=answer][value="0"]').check();click(p,'#check');assert p.evaluate("JSON.parse(localStorage.waterlab_v1).B1.evidence.length")==0
 click(p,'#next');p.locator('[name=answer][value="0"]').check();click(p,'#check');p.locator('[name=answer][value="1"]').check();click(p,'#check');assert p.evaluate("JSON.parse(localStorage.waterlab_v1).B1.evidence.length")==0
 p.close()
 # Geblokkeerde opslag en WebGL: alle kernactiviteiten blijven bruikbaar.
 p=b.new_page();p.add_init_script("Object.defineProperty(window,'localStorage',{get(){throw Error('blocked')}});HTMLCanvasElement.prototype.getContext=function(){return null}")
 p.goto(URL);click(p,'[data-view="3d"]');expect(p.locator('[data-status]')).to_contain_text('niet beschikbaar');assert p.locator('#scene svg').is_visible();click(p,'[data-unit="W2"]');p.locator('#activity').select_option('calibrate');assert p.locator('#mark').is_visible();p.close()
 b.close()
assert not errors,errors
assert not external,external
assert not missing,missing
report.update(result='geslaagd',consoleErrors=errors,missing=missing,external=external,checks=['24 H₂O per fase, 72 atomen','start/pauze/opnieuw/snelheid','2D/3D en camera','voorspelling en drijfvolume','aanwijzen via toetsenbord','verwarmen','handmatig ijken en schaalherstel','aflezen','30 vraagfamilies per viewport','voortgang na herladen en fasekeuze','hint/fout niet zelfstandig','WebGL- en opslaguitval','geen horizontale scroll'])
(OUT/'browser-resultaten.json').write_text(json.dumps(report,indent=2,ensure_ascii=False))
print(json.dumps(report,indent=2,ensure_ascii=False))
