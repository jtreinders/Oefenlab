"""Gerichte ronde-1-regressies; alleen lokale browser, screenshots buiten de bron."""
import argparse,json,shutil
from pathlib import Path
from playwright.sync_api import sync_playwright,expect
p=argparse.ArgumentParser();p.add_argument('--url',default='http://127.0.0.1:8770');p.add_argument('--out',default='/tmp/nask-startlab-tests/ronde1');a=p.parse_args()
out=Path(a.out);out.mkdir(parents=True,exist_ok=True)
URL=a.url+'/natuurkunde/nask-startlab/'
ids={'fietsband-oppompen','oordopjes-en-luidspreker','smartphone-bellen','materialen-overzicht','aggregatietoestanden-water'}
def width(page):assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
def activity(page,key):
 page.locator('#tab-vrij').click();page.locator('[data-module="A"]').click()
 label=page.locator(f'#activity-select option[value="{key}"]').inner_text()
 page.get_by_role('group',name='Activiteit kiezen',exact=True).get_by_role('button',name=label,exact=True).click()
def answer(page,q):
 if q['type']=='match':
  for i,x in enumerate(q['answer']):page.select_option(f'[data-match="{i}"]',x)
 else:page.locator('[data-answer]').filter(has_text=q['answer']).first.click()
 page.locator('#check').click()
 expect(page.locator('#question-feedback')).to_contain_text('Goed')
def decode(img):
 img.scroll_into_view_if_needed()
 img.evaluate("(i)=>Promise.race([i.decode(),new Promise((_,reject)=>setTimeout(()=>reject(Error('Afbeelding laadt niet binnen 10 seconden')),10000))])")
def shot(page,name,w):
 width(page);page.screenshot(path=str(out/f'{name}-{w}.jpg'),full_page=True,type='jpeg',quality=80)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which('chromium'),args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
 for w in [1280,390]:
  ctx=b.new_context(viewport={'width':w,'height':900},locale='nl-NL');page=ctx.new_page();errors=[]
  page.on('pageerror',lambda e:errors.append(str(e)))
  page.goto(URL)
  found=set()
  for n in range(3):
   page.locator(f'[data-explain-step="{n}"]').click()
   assert page.locator('.lesson11').count()>=2
   for fig in page.locator('#explain-details [data-afbeelding-id]').all():
    found.add(fig.get_attribute('data-afbeelding-id'))
    decode(fig.locator('img'))
   page.locator('.lesson11 summary').first.focus();page.keyboard.press('Enter')
   assert page.locator('.lesson11 details').first.get_attribute('open') is not None
   if n in [0,2]:shot(page,f'uitleg-11{n+1}',w)
   width(page)
  assert found==ids,found
  page.reload();expect(page.locator('[data-afbeelding-id="fietsband-oppompen"] img')).to_be_visible()
  activity(page,'classificeren')
  page.select_option('#phenomenon','5')
  expect(page.locator('#phenomenon-question')).to_contain_text('telefoon geluid')
  decode(page.locator('#lab-image .ol-afbeelding-host img'))
  assert page.locator('#lab-image .ol-afbeelding-host figcaption').count()==0
  assert 'natuurkunde' not in page.locator('#lab-image .ol-afbeelding-host img').get_attribute('alt').lower()
  page.locator('[data-class="Natuurkunde"]').click();expect(page.locator('#activity-feedback')).to_contain_text('Goed')
  shot(page,'classificeren',w)
  page.select_option('#phenomenon','6');page.locator('[data-class="Biologie"]').click();expect(page.locator('#activity-feedback')).to_contain_text('Goed')
  activity(page,'materialen')
  for material in ['aluminium','staal']:
   page.select_option('#material-choice',material);page.locator('#material-check').click();expect(page.locator('#activity-feedback')).to_contain_text('Goed')
  page.select_option('#object','1');page.select_option('#material-choice','kunststof');page.locator('#material-check').click();expect(page.locator('#activity-feedback')).to_contain_text('Goed')
  shot(page,'materialen',w)
  activity(page,'veranderlab')
  assert not page.locator('.scene').is_visible()
  expect(page.locator('[data-frame="1"]')).to_be_disabled();expect(page.locator('[data-play]')).to_be_disabled()
  page.locator('[data-predict="same"]').click();page.locator('[data-pause]').click();page.locator('[data-frame="1"]').click()
  expect(page.locator('.scene')).to_be_visible()
  page.locator('[data-mode="3d"]').click();expect(page.locator('.stage-status')).to_contain_text('3D gereed',timeout=20000)
  page.locator('[data-camera="left"]').click();page.locator('[data-mode="2d"]').click()
  shot(page,'veranderlab',w)
  page.select_option('#change','roesten');assert not page.locator('.scene').is_visible()
  page.locator('#tab-oefen').click();page.locator('#start-round').click()
  bank=page.evaluate("async()=> (await import('./js/questions.js')).QUESTIONS")
  byid={q['id']:q for q in bank};counts={};goal_with_hint=None
  for n in range(6):
   q=byid[page.locator('#content').get_attribute('data-question')];g=q['goals'][0];counts[g]=counts.get(g,0)+1
   if n==0:
    page.locator('#hint').click();goal_with_hint=g
    shot(page,'oefenen',w)
   if q.get('visual'):assert not page.locator('#question-image').is_visible()
   answer(page,q)
   if q.get('visual'):expect(page.locator('#question-image')).to_be_visible()
   page.locator('#next').click()
  assert set(counts.values())=={2},counts
  expect(page.locator('#content')).to_contain_text('5 van 6 zelfstandig goed')
  row=page.locator(f'[data-goal-report="{goal_with_hint}"]')
  expect(row).to_contain_text('1 van 2');expect(row).to_contain_text('Oefen dit doel nog eens')
  before=page.evaluate("localStorage.getItem('nask-startlab-goals')")
  page.reload();assert page.evaluate("localStorage.getItem('nask-startlab-goals')")==before
  # Elke foto-vraag renderen via een echte gebalanceerde ronde, zonder metadatatekst.
  for q in [q for q in bank if q['module']=='A' and q.get('image')]:
   page.evaluate("""async id=>{const m=await import('./js/questions.js');const chosen=m.QUESTIONS.find(q=>q.id===id);m.QUESTIONS.splice(0,m.QUESTIONS.length,...[chosen,...m.QUESTIONS.filter(q=>q.module==='A'&&q.id!==id)]);Math.random=()=>0.99999;}""",q['id'])
   page.locator('#tab-oefen').click();page.locator('[data-module="A"]').click();page.locator('#start-round' if page.locator('#start-round').count() else '#new-round').click()
   # De ronde bevat alle doelen; loop erdoor om deze nieuwe vraag te bereiken.
   seen=False
   for n in range(6):
    actual=byid[page.locator('#content').get_attribute('data-question')]
    if actual['id']==q['id']:
     seen=True;img=page.locator('#content .ol-afbeelding-host img');decode(img)
     assert page.locator('#content figcaption').count()==0
     assert img.get_attribute('alt').startswith('Afbeelding bij de beschreven situatie')
    answer(page,actual);page.locator('#next').click()
   assert seen,q['id']
  assert not errors,errors
  ctx.close();print(f'PASS {w}px: uitleg/foto’s, toetsenbord, materiaalalternatieven, voorspellen, 2D/3D, 5/6 per doel, hints, opslag en foto-vragen',flush=True)
 # Ontbrekende en niet-goedgekeurde catalogusbeelden mogen geen inhoud blokkeren.
 for mode in ['missing','unapproved','storage']:
  ctx=b.new_context(viewport={'width':390,'height':900});page=ctx.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  if mode=='missing':ctx.route('**/img/**/*.webp',lambda r:r.abort())
  if mode=='unapproved':
   def catalog(route):
    response=route.fetch();data=response.json()
    for x in data:
     if x['id'] in ids:x['status']='controle_nodig'
    route.fulfill(response=response,json=data)
   ctx.route('**/img/catalogus/afbeeldingen.json',catalog)
  if mode=='storage':ctx.add_init_script("Object.defineProperty(window,'localStorage',{get(){throw new Error('blocked')}})")
  page.goto(URL)
  page.locator('#explain-next').click();expect(page.locator('#explain-title')).to_be_visible()
  if mode=='unapproved':assert page.locator('#explain-details img').count()==0
  activity(page,'materialen');page.select_option('#material-choice','aluminium');page.locator('#material-check').click();expect(page.locator('#activity-feedback')).to_contain_text('Goed')
  page.locator('#tab-oefen').click();page.locator('#start-round').click()
  assert not errors,errors
  ctx.close()
 b.close()
print('PASS ontbrekende beelden, geweigerde goedkeuring en geblokkeerde opslag; geen vastlopers')
