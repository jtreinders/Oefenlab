"""Gerichte browsertest; start een tijdelijke lokale HTTP-server."""
import functools, http.server, threading, os, re
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

def coefficienten(tekst):
 """Lees a, b en c uit de zichtbare nette vergelijking, zoals −x² + 3x − 5 = 0."""
 links,rechts=tekst.replace('−','-').replace(' ','').split('=')
 assert rechts=='0',tekst
 assert not re.search(r'1x|0x|\+\(|\(\d+\)|\+-|--',links),('onnette notatie',tekst)
 coef={'x²':0,'x':0,'':0}
 for teken,getal,macht in re.findall(r'([+-]?)(\d*)(x²|x|)',links):
  if not getal and not macht:continue
  waarde=int(getal) if getal else 1
  coef[macht]+=-waarde if teken=='-' else waarde
 return coef['x²'],coef['x'],coef['']
def eindantwoord(page):
 if page.locator('#grafiek-oefenen').is_visible():page.locator('[data-graph-route=basis]').click()
 if page.locator('#methode-oefenen').is_visible():page.locator('[data-method-route=keuze]').click()
 if page.locator('#oefenroutes').is_visible():page.locator('[data-route=eindantwoord]').click()
ROOT=Path(__file__).resolve().parents[2]
class Quiet(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*args): pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(ROOT/'site')))
threading.Thread(target=server.serve_forever,daemon=True).start()
base=f'http://127.0.0.1:{server.server_port}/'
def controleer_discriminant_zichtbaar(page, width):
 page.locator('[data-topic=discriminant]').click()
 page.locator('[data-mode=oefenen]').click();eindantwoord(page)
 equation=page.locator('#opgave')
 for action in ['openen','volgende','werkvormwissel','onderwerpwissel']:
  if action=='volgende':page.locator('#volgende').click()
  if action=='werkvormwissel':
   page.locator('[data-mode=uitleg]').click();page.locator('[data-mode=vrij]').click();page.locator('[data-mode=oefenen]').click();eindantwoord(page)
  if action=='onderwerpwissel':
   page.locator('[data-topic=abc]').click();page.locator('[data-topic=discriminant]').click();page.locator('[data-mode=oefenen]').click();eindantwoord(page)
  expect(equation).to_be_visible()
  equation.scroll_into_view_if_needed()
  box=equation.bounding_box()
  assert box and box['width']>0 and box['height']>0 and box['y']>=0 and box['y']+box['height']<=900,(width,action,box)
  assert page.locator('#discriminant-antwoord').is_visible()
  assert not page.locator('#antwoord1').is_visible()
  # Bereken het antwoord uit de werkelijk zichtbare tekst, zonder problem te lezen.
  shown=equation.inner_text()
  a,b,c=coefficienten(shown);D=b*b-4*a*c
  if action=='onderwerpwissel':
   page.fill('#discriminant-antwoord',str(D));page.select_option('#aantal-oplossingen',str(0 if D<0 else 1 if D==0 else 2))
   page.locator('#discriminant-antwoord').press('Enter')
   expect(page.locator('#feedback')).to_contain_text('✓ Goed!')
 if width in [390,1280]:
  folder=Path('/tmp/fase2a-regressiebeelden');folder.mkdir(parents=True,exist_ok=True)
  page.screenshot(path=str(folder/f'{width}-discriminant.png'),full_page=True)
 print(f'PASS: discriminantvergelijking werkelijk zichtbaar en oplosbaar op {width}px (vier routes)')
 page.reload()

def controleer_stappenbediening(page, width):
 for topic in ['factoren','kwadraat','abc']:
  page.locator('[data-topic='+topic+']').click();page.locator('[data-mode=oefenen]').click()
  page.locator('[data-route=stappen]').click()
  host=page.locator('[data-step-topic='+topic+']')
  host.locator('[data-next]').click();host.locator('[data-hint]').click()
  expect(host.locator('[data-question]')).to_be_visible()
  assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
  if width in [390,1280]:
   folder=Path('/tmp/fase2b-regressiebeelden');folder.mkdir(parents=True,exist_ok=True)
   page.screenshot(path=str(folder/f'{width}-{topic}.png'),full_page=True)
 # Echte toetsenbordbediening; coëfficiënten uit de zichtbare vergelijking lezen.
 host=page.locator('[data-step-topic=abc]');host.locator('[data-next]').click()
 shown=host.locator('[data-question]').inner_text()
 a,b,c=coefficienten(shown)
 fields=host.locator('[data-fields] input')
 fields.nth(0).fill(str(a));fields.nth(1).fill(str(b));fields.nth(2).fill(str(c));fields.nth(2).press('Enter')
 expect(host.locator('[data-feedback]')).to_contain_text('✓ Goed.')
 host.locator('[data-advance]').focus();page.keyboard.press('Space')
 expect(host.locator('[data-title]')).to_have_text('Discriminant berekenen')
 assert host.locator('[data-fields] input').evaluate('(e)=>e===document.activeElement')
 print(f'PASS: tussenstappen zichtbaar, zonder overloop en met Enter/spatie bedienbaar op {width}px')

def screenshots_niveaus(page,width):
 if width not in [390,1280]:return
 folder=Path('/tmp/fase3-regressiebeelden');folder.mkdir(parents=True,exist_ok=True)
 page.locator('[data-topic=kwadraat]').click();page.locator('[data-mode=oefenen]').click()
 page.select_option('#niveau','uitdaging');page.locator('[data-route=stappen]').click()
 host=page.locator('#stappen-route > div:not([hidden])');host.locator('[data-next]').click()
 for _ in range(4):
  for _ in range(4):host.locator('[data-hint]').click()
  answer=host.locator('[data-help]').inner_text().split('Antwoord: ')[1].split(' ; ')
  fields=host.locator('[data-fields] input')
  for i in range(fields.count()):fields.nth(i).fill(answer[i] if i<len(answer) else '')
  host.locator('button[type=submit]').click();expect(host.locator('[data-feedback]')).to_contain_text('✓ Goed.')
  host.locator('[data-advance]').click()
 host.locator('[data-hint]').click()
 page.screenshot(path=str(folder/f'{width}-tussenstappen.png'),full_page=True)
 page.locator('[data-topic=gemengd]').click();page.locator('[data-mode=oefenen]').click();page.select_option('#niveau','uitdaging')
 page.locator('#volgende').click();page.screenshot(path=str(folder/f'{width}-gemengd.png'),full_page=True)

def beoordeel_zichtbare_stap(host):
 for _ in range(4):host.locator('[data-hint]').click()
 values=host.locator('[data-help]').text_content().split('Antwoord: ')[1].split(' ; ')
 fields=host.locator('[data-fields]').locator('input,select,textarea')
 for i in range(fields.count()):
  field=fields.nth(i);value=values[i] if i<len(values) else ''
  if field.evaluate('(e)=>e.tagName')=='SELECT':
   if field.locator('option').evaluate_all('(options,value)=>options.some(o=>o.value===value)',value):field.select_option(value)
   else:field.select_option(label=value)
  else:field.fill(value)
 host.locator('button[type=submit]').click();expect(host.locator('[data-feedback]')).to_contain_text('✓ Goed.')

def screenshots_fase3(page,width):
 if width not in [390,1280]:return
 folder=Path('/tmp/fase4-regressiebeelden');folder.mkdir(parents=True,exist_ok=True)
 page.locator('[data-topic=context]').click();page.locator('[data-mode=oefenen]').click();page.select_option('#niveau','uitdaging');page.select_option('#context-type','oppervlakte')
 host=page.locator('#context-hosts > div:not([hidden])');host.locator('[data-next]').click()
 page.screenshot(path=str(folder/f'{width}-context-opstellen.png'),full_page=True)
 for i in range(4):
  beoordeel_zichtbare_stap(host)
  if i<3:host.locator('[data-advance]').click()
 page.screenshot(path=str(folder/f'{width}-context-antwoord.png'),full_page=True)
 page.locator('[data-topic=methode]').click();page.locator('[data-mode=oefenen]').click();page.locator('[data-method-route=toepassen]').click();page.select_option('#niveau','gevorderd')
 host=page.locator('#methode-toepassen > div:not([hidden])');host.locator('[data-next]').click();beoordeel_zichtbare_stap(host)
 page.screenshot(path=str(folder/f'{width}-methode.png'),full_page=True)
 # Selecties met het toetsenbord; volgende stap moet focus krijgen.
 host.locator('[data-advance]').focus();page.keyboard.press('Space')
 assert host.locator('[data-fields]').locator('input,select,textarea').first.evaluate('(e)=>e===document.activeElement')
 page.locator('[data-topic=gemengd]').click();page.locator('[data-mode=oefenen]').click();page.select_option('#niveau','gevorderd');page.select_option('#antwoordvorm','2');page.locator('#volgende').click()
 page.screenshot(path=str(folder/f'{width}-gemengd-afgerond.png'),full_page=True)

def screenshots_fase4(page,width):
 page.locator('[data-mode=vrij]').click()
 page.fill('#functie','y = 2x² - 4x - 6');page.locator('#functie').press('Enter')
 expect(page.locator('#a')).to_have_value('2')
 page.locator('#a').focus();page.keyboard.press('Tab')
 assert page.locator('#b').evaluate('(e)=>e===document.activeElement')
 page.locator('#k-schuif').focus();page.keyboard.press('ArrowRight')
 assert float(page.locator('#k').input_value())>0
 page.fill('#k','0');page.locator('#k').dispatch_event('input')
 page.locator('#grafiek-in').focus();page.keyboard.press('Space')
 assert not page.locator('#grafiek-auto').is_checked()
 assert page.locator('#grafiek-in').evaluate('(e)=>getComputedStyle(e).outlineWidth')=='3px'
 page.locator('#grafiek-pas').press('Enter')
 page.locator('#grafiek-toevoegen').click()
 page.fill('#functie','y = -x² + 2x + 3');page.locator('#functie').press('Enter')
 page.select_option('#verkenner-voorspelling','2');page.locator('#grafiek-onthul').press('Enter')
 assert page.locator('#grafiek title').text_content()
 assert page.locator('#grafiek desc').text_content()
 assert page.locator('#grafiek').evaluate('(e)=>{const t=e.querySelector("text");return parseFloat(getComputedStyle(t).fontSize)*e.clientWidth/e.viewBox.baseVal.width}')>=12
 assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
 folder=ROOT/'overdracht/screenshots/kwadratische-fase4';folder.mkdir(parents=True,exist_ok=True)
 if width in [390,1280]:page.screenshot(path=str(folder/f'{width}-verkenner.png'),full_page=True)
 page.locator('[data-topic=grafiek]').click();page.locator('[data-mode=oefenen]').click();page.locator('[data-graph-route=oefenen]').click()
 page.select_option('#niveau','gevorderd');page.select_option('#grafiek-type','verband')
 host=page.locator('#grafiek-taak-hosts > div:not([hidden])');host.locator('[data-next]').click()
 beoordeel_zichtbare_stap(host);host.locator('[data-advance]').focus();page.keyboard.press('Space')
 assert host.locator('[data-fields]').locator('input,select,textarea').first.evaluate('(e)=>e===document.activeElement')
 if width in [390,1280]:page.screenshot(path=str(folder/f'{width}-grafisch-oefenen.png'),full_page=True)
 page.select_option('#grafiek-type','top')
 host=page.locator('#grafiek-taak-hosts > div:not([hidden])');host.locator('[data-next]').click()
 if width in [390,1280]:page.screenshot(path=str(folder/f'{width}-top.png'),full_page=True)
 print(f'PASS: grafiektoetsenbord, SVG-tekstalternatief, leesbare schaal en screenshots op {width}px')

with sync_playwright() as p:
 browser=p.chromium.launch(executable_path=os.environ.get("CHROMIUM_EXECUTABLE"))
 for width in [390,768,1280,1920]:
  page=browser.new_page(viewport={'width':width,'height':900})
  page.add_init_script('let seed=147;Math.random=()=>((seed=(1664525*seed+1013904223)>>>0)/2**32)')
  errors=[]; external=[]; missing=[]
  page.on('pageerror',lambda e:errors.append(str(e)))
  page.on('request',lambda r:external.append(r.url) if not r.url.startswith(base) else None)
  page.on('response',lambda r:missing.append(r.url) if r.status>=400 else None)
  page.goto(base+'wiskunde/kwadratische-vergelijkingen/index.html')
  print('PASS: interactieve grafieken',page.evaluate((ROOT/'bronnen/kwadratische-vergelijkingen/grafiek-lab-browser.js').read_text()))
  page.reload()
  print('PASS: zelfstandig toepassen en contexten',page.evaluate((ROOT/'bronnen/kwadratische-vergelijkingen/toepassen-browser.js').read_text()))
  page.reload()
  print('PASS: niveaus en nieuwe generatoren',page.evaluate((ROOT/'bronnen/kwadratische-vergelijkingen/niveaus-browser.js').read_text()))
  page.reload()
  print('PASS: tussenstappen',page.evaluate((ROOT/'bronnen/kwadratische-vergelijkingen/tussenstappen-browser.js').read_text()))
  controleer_stappenbediening(page,width)
  page.reload()
  controleer_discriminant_zichtbaar(page,width)
  print('PASS: behoud bij alle wissels',page.evaluate((ROOT/'bronnen/kwadratische-vergelijkingen/behoud-browser.js').read_text()))
  print('PASS: onderwerpnavigatie',page.evaluate((ROOT/'bronnen/kwadratische-vergelijkingen/onderwerpen-browser.js').read_text()))
  page.locator('[data-topic=factoren]').click();page.locator('[data-mode=oefenen]').click();eindantwoord(page)
  page.evaluate('''window.exactCalls=0; const original=KwadratischeExact; window.KwadratischeExact={...original,checkQuadraticAnswers(...args){window.exactCalls++;return original.checkQuadraticAnswers(...args)}}''')
  page.locator('[data-topic=voorkennis]').click();page.locator('[data-mode=oefenen]').click();eindantwoord(page)
  page.locator('#onderwerp').focus();page.keyboard.press('Home');page.keyboard.press('ArrowDown');page.keyboard.press('Enter')
  assert page.locator('#onderwerp').input_value()=='bordjes'
  for kind in ['herleiden','bordjes','gemeenschappelijk','merkwaardig','factoren','kwadraat','abc']:
   topic={'herleiden':'voorkennis','bordjes':'voorkennis','gemeenschappelijk':'factoren','merkwaardig':'voorkennis','factoren':'factoren','kwadraat':'kwadraat','abc':'abc'}[kind]
   page.locator('[data-topic='+topic+']').click();page.locator('[data-mode=oefenen]').click();eindantwoord(page)
   if page.locator('#onderwerp').is_visible():page.select_option('#onderwerp',kind)
   roots=page.evaluate('problem.roots')
   page.fill('#antwoord1',format(roots[0], 'g'))
   if len(roots)>1:page.fill('#antwoord2',format(roots[1], 'g'))
   independent=page.evaluate('progress.independent')
   page.locator('#controleer').click()
   assert page.evaluate('progress.independent')==independent+1
   assert '✓ Goed!' in page.locator('#feedback').inner_text()
   score=page.locator('#score').inner_text();page.locator('#controleer').click();assert page.locator('#score').inner_text()==score
   page.locator('[data-mode=uitleg]').click();page.locator('[data-mode=oefenen]').click();eindantwoord(page)
   assert page.locator('#antwoord1').input_value()==format(roots[0], 'g')
  page.locator('#volgende').click();page.locator('#hint').click()
  helped=page.evaluate('progress.helped')
  roots=page.evaluate('problem.roots');page.fill('#antwoord1',format(roots[0], 'g'))
  if len(roots)>1:page.fill('#antwoord2',format(roots[1], 'g'))
  page.locator('#antwoord1').press('Enter');assert page.evaluate('progress.helped')==helped+1;assert 'Goed met hulp' in page.locator('#feedback').inner_text()
  page.locator('#volgende').click()
  before=page.locator('#score').inner_text();page.locator('#controleer').click();assert page.locator('#score').inner_text()==before
  page.fill('#antwoord1','999');page.fill('#antwoord2','998');page.locator('#controleer').click();assert '✗' in page.locator('#feedback').inner_text()
  total=page.evaluate('progress.total');page.locator('#opnieuw').click()
  roots=page.evaluate('problem.roots');page.fill('#antwoord1',format(roots[0], 'g'))
  if len(roots)>1:page.fill('#antwoord2',format(roots[1], 'g'))
  page.locator('#controleer').click();assert 'Goed met hulp' in page.locator('#feedback').inner_text();assert page.evaluate('progress.total')==total
  assert page.evaluate('window.exactCalls')>=10
  # Vaste integratiegevallen: de generator levert zelf alleen gehele wortels.
  for a,b,c,answers in [(2,1,-1,['1/2','-1']),(1,-2,-1,['1+sqrt(2)','1-√2']),(4,4,1,['-1/2']),(1,0,1,[])]:
   page.evaluate('''([a,b,c])=>{problem={...problem,a,b,c};reset();}''',[a,b,c])
   for i,answer in enumerate(answers):page.fill('#antwoord'+str(i+1),answer)
   if not answers:page.check('#geen-oplossingen')
   page.locator('#controleer').focus();page.keyboard.press('Enter')
   assert '✓ Goed!' in page.locator('#feedback').inner_text()
  page.locator('#volgende').click()
  for invalid in ['1/0','0,5','±√2','x=2','(']:
   before=page.evaluate('JSON.stringify(progress)')
   page.fill('#antwoord1',invalid);page.locator('#antwoord1').press('Enter')
   assert 'Controleer je invoer' in page.locator('#feedback').inner_text()
   assert page.evaluate('JSON.stringify(progress)')==before
  page.fill('#antwoord1','1/2');page.check('#geen-oplossingen');page.locator('#controleer').click()
  assert 'Maak de antwoordvakken leeg' in page.locator('#feedback').inner_text()
  page.uncheck('#geen-oplossingen')
  page.locator('[data-mode=vrij]').focus();page.keyboard.press('Space')
  page.fill('#a','-2');page.fill('#b','3');page.fill('#c','4')
  page.locator('[data-mode=uitleg]').click();page.locator('[data-mode=oefenen]').click();eindantwoord(page)
  assert page.locator('#antwoord1').input_value()=='1/2'
  page.locator('[data-mode=vrij]').click()
  assert [page.locator('#'+id).input_value() for id in ['a','b','c']]==['-2','3','4']
  page.locator('[data-mode=oefenen]').click();eindantwoord(page)
  page.locator('#antwoord1').focus();page.keyboard.press('Tab');assert page.locator('#antwoord2').evaluate('(e)=>e===document.activeElement')
  page.keyboard.press('Tab');assert page.locator('#geen-oplossingen').evaluate('(e)=>e===document.activeElement')
  page.keyboard.press('Space');assert page.locator('#geen-oplossingen').is_checked()
  page.keyboard.press('Tab');assert page.locator('#controleer').evaluate('(e)=>e===document.activeElement')
  saved=page.locator('#score').inner_text();page.reload();assert page.locator('#score').inner_text()==saved
  page.locator('[data-mode=vrij]').click()
  for a,b,c,expected in [(1,2,1,'Eén nulpunt'),(1,0,1,'Geen reële'),(0,2,1,'rechte lijn')]:
   for id,value in [('a',a),('b',b),('c',c)]:page.fill('#'+id,str(value))
   page.select_option('#verkenner-voorspelling','0');page.locator('#grafiek-onthul').click()
   assert expected in page.locator('#grafiek-info').inner_text()
  for invalid in ['', '1000001']:
   page.fill('#a',invalid);assert 'Vul geldige getallen' in page.locator('#grafiek-info').inner_text()
  # Integratie PR #150: nieuwe werkvormen, hints, score en geen dubbeltelling.
  page.locator('[data-topic=grafiek]').click();page.locator('[data-mode=oefenen]').click();eindantwoord(page)
  assert page.locator('#grafiek-opgave svg').count()==1
  graph_before=page.evaluate('graphProgress.total')
  graph_select=page.locator('#grafiek-opgave select')
  graph_select.select_option('0')
  page.locator('#grafiek-opgave button').filter(has_text='Hint').click()
  assert 'Hint:' in page.locator('#grafiek-opgave [role=status]').inner_text()
  # Zoek via het DOM alleen de juiste keuze; de grafiekopgave heeft een vaste interne toestand.
  for option in ['0','1','2']:
   graph_select.select_option(option)
   page.locator('#grafiek-opgave button').filter(has_text='Controleer').click()
   if 'Goed.' in page.locator('#grafiek-opgave [role=status]').inner_text():break
  else:raise AssertionError('Geen geldige grafiekkeuze gevonden')
  assert page.evaluate('graphProgress.total')==graph_before+1
  assert page.evaluate('graphProgress.helped')>=1
  page.locator('#grafiek-opgave button').filter(has_text='Controleer').click()
  assert page.evaluate('graphProgress.total')==graph_before+1
  page.locator('[data-topic=methode]').click();page.locator('[data-mode=oefenen]').click();eindantwoord(page)
  assert page.locator('#methode-opgave').inner_text()
  method_before=page.evaluate('methodeProgress.total')
  recommended=page.evaluate('methodeOpgave.recommended')
  page.select_option('#methode-keuze',recommended)
  page.locator('#methode-controleer').click()
  assert page.evaluate('methodeProgress.total')==method_before+1
  page.locator('#methode-controleer').click()
  assert page.evaluate('methodeProgress.total')==method_before+1
  page.locator('#methode-volgende').click()
  assert page.locator('#methode-keuze').input_value()==''
  print('PASS: extra werkvormregressies',page.evaluate((ROOT/'bronnen/kwadratische-vergelijkingen/werkvormen-browser.js').read_text()))
  page.locator('[data-topic=grafiek]').click();page.locator('[data-mode=oefenen]').click();eindantwoord(page)
  slider=page.locator('#grafiek-opgave input[type=range]');slider.focus()
  slider.press('Home');assert slider.input_value()=='-10'
  slider.press('ArrowRight');assert slider.input_value()=='-9'
  assert slider.evaluate('(e)=>getComputedStyle(e).outlineWidth')=='3px'
  stored=page.evaluate('[progress.total,progress.independent,progress.helped,graphProgress,methodeProgress]')
  page.reload()
  assert page.evaluate('[progress.total,progress.independent,progress.helped,graphProgress,methodeProgress]')==stored
  for mode in ['grafiek-oefenen','methode-oefenen']:
   page.locator('[data-topic='+('grafiek' if mode=='grafiek-oefenen' else 'methode')+']').click();page.locator('[data-mode=oefenen]').click();eindantwoord(page)
   assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'),(width,mode)
   page.screenshot(path=f'/tmp/fase1-{width}-{mode}.png',full_page=True)
  page.locator('[data-topic=kwadraat]').click()
  for mode in ['uitleg','oefenen','vrij']:
   page.locator('[data-mode='+mode+']').click();eindantwoord(page)
   assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'),(width,mode)
   page.screenshot(path=f'/tmp/fase1-{width}-{mode}.png',full_page=True)
  # Alle onderwerpen en werkvormen op iedere gevraagde breedte.
  for topic in ['voorkennis','factoren','kwadraat','abc','discriminant','methode','gemengd','grafiek','context']:
   page.locator('[data-topic='+topic+']').click()
   for mode in ['uitleg','oefenen','vrij']:
    page.locator('[data-mode='+mode+']').click();eindantwoord(page)
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'),(width,topic,mode)
  page.locator('[data-topic=kwadraat]').focus();page.keyboard.press('Enter')
  assert page.locator('[data-topic=kwadraat]').get_attribute('aria-pressed')=='true'
  assert page.locator('[data-topic=kwadraat]').evaluate('(e)=>getComputedStyle(e).outlineWidth')=='3px'
  if width in [390,1280]:
   folder=Path('/tmp/fase2a-regressiebeelden');folder.mkdir(parents=True,exist_ok=True)
   page.screenshot(path=str(folder/f'{width}-uitleg.png'),full_page=True)
   page.locator('#onderwerp-uitleg figure').screenshot(path=str(folder/f'{width}-vierkantmodel.png'))
   page.locator('[data-mode=oefenen]').click();eindantwoord(page)
   page.screenshot(path=str(folder/f'{width}-oefenen.png'),full_page=True)
  screenshots_niveaus(page,width)
  screenshots_fase3(page,width)
  screenshots_fase4(page,width)
  assert page.locator('a').filter(has_text='Terug naar Wiskunde').count()==1
  assert not errors and not external and not missing,(errors,external,missing)
  page.close();print(f'PASS: {width}px, interactie, score, opslag, grafiek, netwerk en console')
 page=browser.new_page();mass_errors=[];page.on('pageerror',lambda e:mass_errors.append(str(e)));page.goto(base+'wiskunde/kwadratische-vergelijkingen/index.html')
 page.locator('[data-mode=oefenen]').click();eindantwoord(page)
 result=page.evaluate((ROOT/'bronnen/kwadratische-vergelijkingen/integratie-browser.js').read_text())
 assert not mass_errors,mass_errors
 assert result['generated']==7000 and result['parserCalls']>=14000,result
 print('PASS: integratie-browser.js daadwerkelijk uitgevoerd',result);page.close()
 context=browser.new_context();context.add_init_script("Object.defineProperty(window,'localStorage',{get(){throw new Error('blocked')}})")
 page=context.new_page();blocked_errors=[];page.on('pageerror',lambda e:blocked_errors.append(str(e)));page.goto(base+'wiskunde/kwadratische-vergelijkingen/index.html');print('PASS: grafieken met geblokkeerde opslag',page.evaluate((ROOT/'bronnen/kwadratische-vergelijkingen/grafiek-lab-browser.js').read_text()));print('PASS: nieuwe werkvormen met geblokkeerde opslag',page.evaluate((ROOT/'bronnen/kwadratische-vergelijkingen/toepassen-browser.js').read_text()));assert page.locator('#opgave').inner_text();page.locator('[data-mode=oefenen]').click();eindantwoord(page);page.locator('#hint').click();page.locator('#opnieuw').click();assert not blocked_errors;context.close()
 # Notatie: alle onderwerpen, niveaus en routes in de echte interface (zie notatie-browser.py).
 import importlib.util
 spec=importlib.util.spec_from_file_location('notatie_browser',ROOT/'bronnen/kwadratische-vergelijkingen/notatie-browser.py');notatie=importlib.util.module_from_spec(spec);spec.loader.exec_module(notatie)
 for width in [1280,390]:print('PASS: notatie in de leerlinginterface',notatie.controleer_notatie(browser,base,width))
 browser.close()
server.shutdown()
print('PASS: geblokkeerde localStorage')
