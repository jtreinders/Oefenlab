"""Regressies 1.2: volledige leerlingroutes en ongeldige tussenstappen, desktop/tablet/mobiel."""
import argparse,json,shutil
from pathlib import Path
from playwright.sync_api import sync_playwright,expect
p=argparse.ArgumentParser();p.add_argument('--url',default='http://127.0.0.1:8770');p.add_argument('--browser',default=shutil.which('chromium'));p.add_argument('--out',default='/tmp/nask-startlab-tests/ronde2');a=p.parse_args()
out=Path(a.out);out.mkdir(parents=True,exist_ok=True)
URL=a.url+'/natuurkunde/nask-startlab/'
def width(page):assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
def activity(page,key):
 page.locator('#tab-vrij').click();page.locator('[data-module="B"]').click()
 label=page.locator(f'#activity-select option[value="{key}"]').inner_text()
 page.get_by_role('group',name='Activiteit kiezen',exact=True).get_by_role('button',name=label,exact=True).click()
def decode(img):
 img.scroll_into_view_if_needed();img.evaluate('(i)=>i.decode()');assert img.evaluate('i=>i.naturalWidth>0')
def answer(page,q,help=False):
 if help:page.locator('#hint').click()
 if q['type']=='number':page.locator('#numeric').fill(str(q['answer']))
 elif q['type']=='match':
  for i,x in enumerate(q['answer']):page.select_option(f'[data-match="{i}"]',x)
 elif q['type']=='order':
  for target,text in enumerate(q['answer']):
   rows=page.locator('.order-row span').all_text_contents();pos=next(i for i,x in enumerate(rows) if x.split('. ',1)[1]==text)
   while pos>target:page.locator(f'[data-up="{pos}"]').click();pos-=1
 else:page.locator('[data-answer]').filter(has_text=q['answer']).first.click()
 page.locator('#check').click();expect(page.locator('#question-feedback')).to_contain_text('Goed');page.locator('#next').click()
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=a.browser,args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
 for w in [1280,768,390]:
  ctx=b.new_context(viewport={'width':w,'height':900});page=ctx.new_page();errors=[];missing=[];external=[]
  page.on('pageerror',lambda e:errors.append(str(e)));page.on('response',lambda r:missing.append(r.url) if r.status>=400 else None);page.on('request',lambda r:external.append(r.url) if not r.url.startswith((a.url,'data:','blob:','about:')) else None)
  page.goto(URL);page.locator('[data-module="B"]').click()
  for n in range(4):
   page.locator(f'[data-explain-step="{n}"]').click();assert page.locator('.lesson12').count()>=2;width(page)
   for img in page.locator('#explain-details img').all():decode(img)
  page.evaluate('scrollTo(0,0)');page.screenshot(path=str(out/f'uitleg-{w}.jpg'),full_page=True)
  activity(page,'onderzoek');assert '8 cm' not in page.locator('#activity-host').inner_text()
  expect(page.locator('#measure-lines')).to_be_hidden();page.locator('#predict-lines').click();expect(page.locator('#research-feedback')).to_contain_text('Kies een vraag')
  page.select_option('#research-question','length');page.select_option('#line-prediction',label='Onderste');page.locator('#predict-lines').click()
  page.locator('#line-reading').fill('8');page.locator('#measure-line').click();expect(page.locator('#research-feedback')).to_contain_text('nulstreep')
  page.locator('#ruler-x').fill('159');page.locator('#ruler-x').focus();page.keyboard.press('ArrowRight');expect(page.locator('#ruler-x')).to_have_value('160')
  page.locator('#ruler-y').fill('113');page.locator('#ruler-y').focus();page.keyboard.press('ArrowRight');page.locator('#line-reading').fill('9');page.locator('#measure-line').click();expect(page.locator('#research-feedback')).to_contain_text('rechter knikpunt');assert '8 cm' not in page.locator('#research-feedback').inner_text()
  page.locator('#line-reading').fill('8,1');page.locator('#measure-line').click();expect(page.locator('#line-results')).to_be_hidden()
  page.select_option('#line-row','1');page.locator('#line-reading').fill('7,9');page.locator('#measure-line').click();expect(page.locator('#research-feedback')).to_contain_text('gekozen lijn')
  page.locator('#ruler-y').fill('224');page.locator('#measure-line').click();expect(page.locator('#line-results')).to_be_visible();page.select_option('#line-conclusion','same');page.locator('#conclude-lines').click();expect(page.locator('#research-feedback')).to_contain_text('Je voorspelling was: Onderste');width(page)
  page.evaluate('scrollTo(0,0)');page.screenshot(path=str(out/f'lijnillusie-{w}.jpg'),full_page=True)
  page.locator('#line-reading').fill('8');expect(page.locator('#line-results')).to_be_hidden();expect(page.locator('#research-feedback')).to_be_empty()
  page.locator('[data-investigation="temperature"]').click();expect(page.locator('#move-hands')).to_be_disabled();expect(page.locator('#measure-temp')).to_be_disabled()
  page.locator('#start-temp').click();expect(page.locator('#research-feedback')).to_contain_text('voorspelling')
  for t in [22,25,28]:
   page.locator('#temp-water').fill(str(t));page.select_option('#temp-prediction','same');page.locator('#start-temp').click();expect(page.locator('#temp-prediction')).to_be_disabled()
   page.locator('#move-left').click();expect(page.locator('#measure-temp')).to_be_disabled();page.locator('#move-right').click();page.locator('#measure-temp').click();expect(page.locator('#temp-measure')).to_contain_text(f'{t} °C')
   page.locator('#temp-reading').fill(str(t+1));page.locator('#save-temp').click();expect(page.locator('#temp-results')).to_be_hidden()
   page.locator('#temp-reading').fill(str(t)+',0');page.locator('#save-temp').click();expect(page.locator('#temp-table')).to_contain_text(f'{t} °C');page.select_option('#temp-conclusion','measure');page.locator('#conclude-temp').click();expect(page.locator('#research-feedback')).to_contain_text('De resultaten van dit model laten iets anders zien.');width(page)
  page.evaluate('scrollTo(0,0)');page.screenshot(path=str(out/f'temperatuur-{w}.jpg'),full_page=True)
  page.locator('#temp-water').fill('24');expect(page.locator('#temp-results')).to_be_hidden();expect(page.locator('#temp-measure')).to_be_empty();expect(page.locator('#measure-temp')).to_be_disabled();expect(page.locator('#temp-result')).to_contain_text('beginnen opnieuw')
  for key,prefix,answers in [('ruiken','smell',[1,2,0,1]),('proeven','taste',[1,0,2,0])]:
   activity(page,key)
   for i,ans in enumerate(answers):
    page.select_option(f'#{prefix}-case',str(i));page.locator(f'[data-{prefix}="unsafe"]').first.click();expect(page.locator('#research-feedback')).to_contain_text('Nog niet goed');page.locator(f'[data-scenario-answer="{ans}"]').click();expect(page.locator('#research-feedback')).to_contain_text('Goed')
   expect(page.locator(f'#{prefix}-progress')).to_contain_text('4 van 4');width(page)
   if key=='ruiken':
    decode(page.locator('#smell-photo img'));expect(page.locator('#smell-photo figcaption')).to_contain_text('geen voorbeeld van veilig ruiken')
   page.evaluate('scrollTo(0,0)');page.screenshot(path=str(out/f'{key}-{w}.jpg'),full_page=True)
  # 5/6 rondescore met hulp op een doel: onvoldoende bewijs blijft expliciet.
  page.locator('#tab-oefen').click();page.locator('#start-round').click()
  bank={q['id']:q for q in page.evaluate("async()=> (await import('./js/questions.js')).QUESTIONS")}
  for n in range(6):answer(page,bank[page.locator('#content').get_attribute('data-question')],n==0)
  expect(page.locator('.readout')).to_contain_text('5 van 6');expect(page.locator('#goal-report12')).to_contain_text('Nog onvoldoende zelfstandig bewijs');assert page.locator('#goal-report12 li').count()==4
  page.evaluate('scrollTo(0,0)');page.screenshot(path=str(out/f'oefenen-{w}.jpg'),full_page=True)
  saved=page.evaluate("localStorage.getItem('nask-startlab-research-evidence-v1')");page.reload();assert page.evaluate("localStorage.getItem('nask-startlab-research-evidence-v1')")==saved
  assert not errors,errors;assert not missing,missing;assert not external,external;ctx.close()
  print(f'PASS 1.2 {w}px: uitleg/foto’s, eigen lijnmetingen, nul/rij/aflezen, toetsenbord, temperatuurwissels, scenario’s, 5/6 en opslag',flush=True)
 # Goedkeuringsfilter en foutterugval blijven werken, ook met de aanvullend vrijgegeven foto.
 for mode in ['missing','unapproved','storage']:
  ctx=b.new_context(viewport={'width':390,'height':850});page=ctx.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  if mode=='missing':ctx.route('**/img/**/*.webp',lambda r:r.abort())
  if mode=='unapproved':
   def catalog(route):
    response=route.fetch();data=response.json()
    for x in data:
     if x['id']=='leerling-veilig-ruiken':x['status']='controle_nodig'
    route.fulfill(response=response,json=data)
   ctx.route('**/img/catalogus/afbeeldingen.json',catalog)
  if mode=='storage':ctx.add_init_script("Object.defineProperty(window,'localStorage',{get(){throw new Error('blocked')}})")
  page.goto(URL);activity(page,'ruiken');page.select_option('#smell-case','3')
  if mode=='unapproved':assert page.locator('#smell-photo img').count()==0
  page.locator('[data-smell="safe"]').click();expect(page.locator('#research-feedback')).to_contain_text('Goed');activity(page,'onderzoek');assert not errors,errors;ctx.close()
 b.close()
print('PASS 1.2 ontbrekende beelden, geweigerde beeldstatus en geblokkeerde opslag')
