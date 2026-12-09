"""Gerichte C01-C07 routes en regressies; echte browser, SVG-keuze en 3D-raycasting."""
import argparse,shutil
from pathlib import Path
from playwright.sync_api import sync_playwright,expect
p=argparse.ArgumentParser();p.add_argument('--url',default='http://127.0.0.1:8770');p.add_argument('--browser',default=shutil.which('chromium'));p.add_argument('--out',default='/tmp/nask-startlab-tests/ronde3');a=p.parse_args();out=Path(a.out);out.mkdir(parents=True,exist_ok=True)
URL=a.url+'/natuurkunde/nask-startlab/'
def width(p):assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
def activity(p,key):
 p.locator('#tab-vrij').click();p.locator('[data-module="C"]').click();label=p.locator(f'#activity-select option[value="{key}"]').inner_text();p.get_by_role('group',name='Activiteit kiezen',exact=True).get_by_role('button',name=label,exact=True).click()
def photo(p):
 for i in p.locator('#practicum-image img').all():i.scroll_into_view_if_needed();i.evaluate('i=>i.decode()');assert i.evaluate('i=>i.naturalWidth>0')
def shot(p,name,w):p.evaluate('scrollTo(0,0)');p.screenshot(path=str(out/f'{name}-{w}.jpg'),full_page=True)
def ray_points(p,state,expected):
 p.evaluate("""async state=>{const {stage}=await import('./js/stage.js');const h=document.createElement('div');h.id='probe13';h.className='stage';h.style='position:fixed;top:0;left:0;width:600px;z-index:50;background:white';document.body.append(h);window.pick13='';window.probe13=stage(h,state,{onPick:id=>window.pick13=id});await window.probe13.setMode('3d')}""",state)
 found={}
 if state['kind']=='burner':
  # Projecteer herkenbare fysieke punten; de echte muisklik moet daarna de juiste
  # raycast-ID opleveren. De test leest geen interne pick-tags uit het model.
  points=p.evaluate("""async()=>{const T=await import('three');const r=document.querySelector('#probe13 canvas').getBoundingClientRect();const c=new T.PerspectiveCamera(38,r.width/r.height,.1,100);c.position.set(5,4.5,7);c.lookAt(0,1.4,0);c.updateMatrixWorld();return [[0,1.65,.10],[.15,.735,.33],[0,.817,.357],[-.43,.49,.21],[.25,.49,.072],[.65,.44,.06]].map(a=>{const v=new T.Vector3(...a).project(c);return [(v.x+1)/2,(1-v.y)/2]})}""")
  box=p.locator('#probe13 canvas').bounding_box()
  for x,y in points:
   p.evaluate("window.pick13=''");p.mouse.click(box['x']+box['width']*x,box['y']+box['height']*y);hit=p.evaluate('window.pick13')
   if hit in expected and hit not in found:found[hit]=(x,y,0)
 for rotation in range(0 if set(found)==set(expected) else 3):
  box=p.locator('#probe13 canvas').bounding_box()
  for iy in range(2,19):
   for ix in range(1,20):
    x,y=ix/20,iy/20;p.evaluate("window.pick13=''");p.mouse.click(box['x']+box['width']*x,box['y']+box['height']*y);hit=p.evaluate('window.pick13')
    if hit in expected and hit not in found:found[hit]=(x,y,rotation)
   if set(found)==set(expected):break
  if set(found)==set(expected):break
  p.locator('#probe13 [data-camera="left"]').click()
 p.evaluate("window.probe13.destroy();document.querySelector('#probe13').remove()")
 assert set(found)==set(expected),found
 return found
def answer(p,q,help=False):
 if help:p.locator('#hint').click()
 if q['type']=='match':
  for i,x in enumerate(q['answer']):p.select_option(f'[data-match="{i}"]',x)
 else:p.locator('[data-answer="'+q['answer']+'"]').click()
 if q.get('defer13'):expect(p.locator('#question-image')).to_be_hidden()
 p.locator('#check').click();expect(p.locator('#question-feedback')).to_contain_text('Goed');p.locator('#next').click()
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=a.browser,args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
 for w in [1280,390]:
  ctx=b.new_context(viewport={'width':w,'height':900});p=ctx.new_page();errors=[];missing=[];external=[]
  p.on('pageerror',lambda e:errors.append(str(e)));p.on('response',lambda r:missing.append(r.url) if r.status>=400 else None);p.on('request',lambda r:external.append(r.url) if not r.url.startswith((a.url,'data:','blob:','about:')) else None)
  p.goto(URL);p.locator('[data-module="C"]').click();materials=p.evaluate("async()=> (await import('./js/data.js')).MATERIALS")
  for n in range(4):p.locator(f'[data-explain-step="{n}"]').click();assert p.locator('.lesson13').count()>=2;width(p)
  activity(p,'practicumbank')
  photos=p.evaluate("async()=> (await import('./js/practicum-data.js')).MATERIAL13")
  for m in materials:
   p.locator(f'[data-material="{m["id"]}"]').click();expect(p.locator('#material-name')).to_contain_text('Gasbrander' if m['id']=='brander' else m['name'])
   if photos[m['id']][1]:expect(p.locator('#practicum-image figure')).to_have_attribute('data-afbeelding-id',photos[m['id']][1]);photo(p)
   else:assert p.locator('#practicum-image img').count()==0
   p.locator('[data-mode="3d"]').click();expect(p.locator('.stage-status')).to_contain_text('3D gereed');p.locator('[data-camera="left"]').click();p.locator('[data-mode="2d"]').click();width(p)
  shot(p,'bank-verkennen',w)
  # Werkelijke SVG-keuze selecteert de aangeklikte ID, ook na een andere vorige keuze.
  p.locator('#bench-overview').click();p.locator('[data-pick="bekerglas"]').focus();p.keyboard.press('Enter');expect(p.locator('#material-name')).to_have_text('Bekerglas')
  p.locator('#bench-overview').click();p.locator('[data-pick="maatcilinder"]').click();expect(p.locator('#material-name')).to_have_text('Maatcilinder')
  if w==1280:
   positions=ray_points(p,{'kind':'bench','practicum13':True},['bekerglas','brander','maatcilinder'])
   for id,(x,y,rot) in positions.items():
    p.locator('#bench-overview').click();p.locator('[data-mode="3d"]').click();expect(p.locator('.stage-status')).to_contain_text('3D gereed')
    for _ in range(rot):p.locator('#practicum-image [data-camera="left"]').click()
    box=p.locator('#practicum-image canvas').bounding_box();p.mouse.click(box['x']+box['width']*x,box['y']+box['height']*y)
    expected='Gasbrander' if id=='brander' else next(m['name'] for m in materials if m['id']==id);expect(p.locator('#material-name')).to_have_text(expected);p.locator('[data-mode="2d"]').click()
  p.locator('#bank-test').click();shapes=p.evaluate("async()=> (await import('./js/data.js')).SHAPE_DESCRIPTIONS")
  p.locator('[data-mode="3d"]').click();expect(p.locator('.stage-status')).to_contain_text('3D gereed');expect(p.locator('#practicum-image .scene')).to_have_attribute('aria-label','Vorm: '+shapes['maatcilinder']+'. Gebruik de naamkeuze naast het model.');p.locator('[data-mode="2d"]').click()
  for i,m in enumerate(materials):
   expect(p.locator('#practicum-image .scene svg')).to_have_attribute('aria-label','Vorm: '+shapes[m['id']])
   assert m['name'].lower() not in p.locator('#practicum-image').inner_text().lower()
   assert p.locator('#practicum-image figcaption').count()==0
   for img in p.locator('#practicum-image img').all():assert m['name'].lower() not in (img.get_attribute('alt') or '').lower()
   p.select_option('#name-material',materials[(i+1)%12]['id']);p.locator('#check-name').click();expect(p.locator('#practicum-feedback')).to_contain_text('Nog niet goed')
   p.select_option('#name-material',m['id']);p.locator('#check-name').click();expect(p.locator('#practicum-feedback')).to_contain_text('Goed');p.locator('#bank-next').click()
  shot(p,'bank-test',w)
  activity(p,'toepassingen');tasks=p.evaluate("async()=> (await import('./js/practicum-data.js')).USE13")
  for i,t in enumerate(tasks):
   p.select_option('#use-task',str(i));assert p.locator('#practicum-image img').count()==0
   for material in t[1]:p.select_option('#use-material',material);p.locator('#check-use').click();expect(p.locator('#practicum-feedback')).to_contain_text('Goed')
  p.select_option('#setup-support','voet');p.select_option('#setup-holder','klem');p.locator('#check-setup').click();expect(p.locator('#practicum-feedback')).to_contain_text('Nog niet goed')
  p.select_option('#setup-support','statief');p.locator('#check-setup').click();expect(p.locator('#practicum-feedback')).to_contain_text('Goed');shot(p,'toepassingen',w)
  activity(p,'veiligheid');cases=p.evaluate("async()=> (await import('./js/practicum-data.js')).SAFETY13")
  for i,c in enumerate(cases):
   p.locator(f'[data-situation="{i}"]').click();p.locator('#check-safety').click();expect(p.locator('#practicum-feedback')).to_contain_text('Kies het risico')
   p.select_option('#safety-risk',label=c['risk']);p.locator('[data-safe="'+str(c['safe']).lower()+'"]').click();p.select_option('#safety-action',label=c['actions'][0]);p.locator('#check-safety').click();expect(p.locator('#practicum-feedback')).to_contain_text('Goed')
  emergency=p.evaluate("async()=> (await import('./js/practicum-data.js')).EMERGENCY13")
  for i,c in enumerate(emergency):p.select_option('#emergency-case',str(i));p.select_option('#emergency-answer',c[1]);p.locator('#check-emergency').click();expect(p.locator('#emergency-feedback')).to_contain_text('Goed')
  shot(p,'veiligheid',w);width(p)
  activity(p,'brander');parts=p.evaluate("async()=> (await import('./js/practicum-data.js')).PARTS13")
  if w==1280:
   positions=ray_points(p,{'kind':'burner','gas':0,'air':0,'practicum13':True,'parts13':True,'hideName':True},[part[0] for part in parts])
   x,y,rot=positions['gas'];p.locator('[data-mode="3d"]').click();expect(p.locator('.stage-status')).to_contain_text('3D gereed')
   for _ in range(rot):p.locator('#practicum-image [data-camera="left"]').click()
   box=p.locator('#practicum-image canvas').bounding_box();p.mouse.click(box['x']+box['width']*x,box['y']+box['height']*y);expect(p.locator('[data-part13="gas"]')).to_have_attribute('aria-pressed','true');p.locator('[data-mode="2d"]').click()
  for part in parts:
   p.locator(f'[data-pick="{part[0]}"]').click();expect(p.locator(f'[data-part13="{part[0]}"]')).to_have_attribute('aria-pressed','true')
   p.locator(f'[data-pick="{part[0]}"]').focus();p.keyboard.press('Enter');p.locator('#check-part13').click();expect(p.locator('#practicum-feedback')).to_contain_text('Goed');p.locator('#next-part13').click()
  shot(p,'brander-onderdelen',w)
  for task,pred,gas,air in [('air','wrong','50','80'),('gas','gas','70','45'),('heat','quiet','50','45')]:
   p.locator('[data-burner-step="2"]').click();p.select_option('#burner-task',task);p.select_option('#burner-prediction',pred);p.locator('#burner-unlock').click();expect(p.locator('#burner-prediction')).to_be_disabled()
   p.locator('#gas').fill(gas);p.locator('#air').fill(air);p.locator('#go-explain13').click();p.select_option('#burner-reason',task);p.locator('#check-reason13').click();expect(p.locator('#practicum-feedback')).to_contain_text('Goed')
   if task=='heat':
    expect(p.locator('#flame-photo13 figure')).to_have_attribute('data-afbeelding-id','gasbrander-vlamstanden');p.locator('#flame-photo13 img').scroll_into_view_if_needed();p.locator('#flame-photo13 img').evaluate('i=>i.decode()');shot(p,'brander-verklaren',w)
   p.locator('[data-burner-step="3"]').click();p.locator('#burner-lock').click()
  p.select_option('#burner-prediction','air');p.locator('#burner-unlock').click()
  for air,text in [('0','Geeloranje'),('45','Stille'),('100','Ruisende')]:p.locator('#air').fill(air);expect(p.locator('#flame-name')).to_contain_text(text)
  p.locator('#gas').fill('0');expect(p.locator('#flame-name')).to_have_text('Geen vlam');p.locator('#gas').fill('70');p.locator('#cutaway').check();p.locator('[data-mode="3d"]').click();expect(p.locator('.stage-status')).to_contain_text('3D gereed');shot(p,'brander-3d',w)
  p.locator('[data-mode="2d"]').click();p.locator('#burner-start').click();p.locator('[data-play]').click();p.wait_for_timeout(150);p.locator('[data-pause]').click();p.locator('#burner-end').click()
  shot(p,'brander-experiment',w);p.locator('[data-burner-step="5"]').click();expect(p.locator('#practicum-image')).to_be_hidden()
  trials=p.evaluate("async()=> (await import('./js/practicum-data.js')).BURNER_TEST13")
  for t in trials:p.select_option('#burner-test-answer',label=t[1]);p.locator('#burner-test-check').click();expect(p.locator('#practicum-feedback')).to_contain_text('Goed');p.locator('#burner-test-next').click()
  # Herkenningsmodel en verklarende modellen in de gewone vragenbank.
  bank=p.evaluate("async()=> (await import('./js/questions.js')).QUESTIONS");cqs=[q for q in bank if q['module']=='C']
  p.evaluate('Math.random=()=>0')
  p.locator('#tab-oefen').click();p.locator('#start-round').click();by_id={q['id']:q for q in bank}
  for n in range(6):answer(p,by_id[p.locator('#content').get_attribute('data-question')],n==0)
  expect(p.locator('.readout')).to_contain_text('5 van 6');expect(p.locator('#goal-report13')).to_contain_text('Nog onvoldoende zelfstandig bewijs');shot(p,'oefenen',w)
  saved=p.evaluate("localStorage.getItem('nask-startlab-practicum-evidence-v1')");p.reload();assert saved==p.evaluate("localStorage.getItem('nask-startlab-practicum-evidence-v1')");width(p)
  assert not errors,errors;assert not missing,missing;assert not external,external;ctx.close();print(f'PASS 1.3 {w}px: 12 modellen, naamloze herkenning, materiaalkeuze/opstelling, 11 risico’s, 6 middelen, branderleerpad, 5/6 en opslag',flush=True)
 for mode in ['missing','unapproved','storage']:
  ctx=b.new_context(viewport={'width':390,'height':850});p=ctx.new_page();errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
  if mode=='missing':ctx.route('**/img/**/*.webp',lambda r:r.abort())
  if mode=='unapproved':
   def catalog(route):
    response=route.fetch();data=response.json()
    for x in data:
     if x['id']=='maatcilinder-vergelijking':x['status']='controle_nodig'
    route.fulfill(response=response,json=data)
   ctx.route('**/img/catalogus/afbeeldingen.json',catalog)
  if mode=='storage':ctx.add_init_script("Object.defineProperty(window,'localStorage',{get(){throw new Error('blocked')}})")
  p.goto(URL);activity(p,'practicumbank')
  if mode=='unapproved':assert p.locator('#practicum-image img').count()==0
  p.locator('#bank-test').click();p.select_option('#name-material','maatcilinder');p.locator('#check-name').click();expect(p.locator('#practicum-feedback')).to_contain_text('Goed');assert not errors,errors;ctx.close()
 b.close()
print('PASS 1.3: ontbrekende beelden, geblokkeerde goedkeuring en opslag')
