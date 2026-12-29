"""Herstelregressies: echte rendering, één beeld, bronstatus en pauzeerbare animaties."""
import argparse
from pathlib import Path
from playwright.sync_api import sync_playwright, expect, TimeoutError as PlaywrightTimeout
p=argparse.ArgumentParser();p.add_argument('--url',default='http://127.0.0.1:8766');p.add_argument('--browser',default=None);p.add_argument('--screenshots',type=Path);args=p.parse_args()
if args.screenshots:args.screenshots.mkdir(parents=True,exist_ok=True)
errors=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=args.browser,args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
 page=b.new_page(viewport={'width':1280,'height':900},locale='nl-NL')
 page.on('pageerror',lambda e:errors.append(str(e)))
 def go(path):page.goto(args.url+'/'+path);page.wait_for_timeout(350)
 def shot(name):
  if args.screenshots:page.screenshot(path=str(args.screenshots/(name+'.png')),full_page=True)
 def three():
  page.locator('[data-view="3d"]').click();page.wait_for_function('OefenlabRuimte.el.dataset.ready==="true"')
  assert page.locator('.ol-ruimte').get_attribute('data-error') is None
  assert page.evaluate('OefenlabRuimte.renderer.info.render.calls>0')
  assert page.evaluate('''()=>{const v=OefenlabRuimte,a=v.visual().getBoundingClientRect(),h=v.host.getBoundingClientRect();return getComputedStyle(v.visual()).visibility==='hidden'&&Math.abs(a.x-h.x)<2&&Math.abs(a.y-h.y)<2&&Math.abs(a.width-h.width)<2&&Math.abs(a.height-h.height)<2;}''')
 def pause():page.locator('[data-animatie-pauze]').click()
 def wacht_op_teller(boven,fase,path,timeout=5000):
  # Wacht tot de testteller boven `boven` komt; geen vaste wachttijd, want drukke pagina's vertragen timers.
  try:page.wait_for_function('n=>window.olTestFrames>n',arg=boven,timeout=timeout)
  except PlaywrightTimeout:raise AssertionError(f'{path}: animatie loopt niet {fase}: teller bleef op {page.evaluate("window.olTestFrames")} (moest boven {boven} komen) binnen {timeout} ms') from None
  return page.evaluate('window.olTestFrames')
 def klok_test(path):
  # Gedeelde klok: loopt vóór de pauze, staat stil tijdens de pauze, loopt weer na hervatten.
  oud=page.evaluate('()=>{const id=window.olTestId;if(id!=null)OefenlabAnimatie.clear(id);window.olTestId=null;return id??null;}')
  if oud is not None:print(f'  eerdere testinterval {oud} opgeruimd op {path}',flush=True)
  assert not page.evaluate('OefenlabAnimatie.paused'),f'{path}: de klok staat al op pauze voordat de test begint'
  page.evaluate('window.olTestFrames=0;window.olTestId=OefenlabAnimatie.interval(()=>window.olTestFrames++,30)')
  try:
   voor=wacht_op_teller(0,'vóór de pauze',path)
   pause();assert page.evaluate('OefenlabAnimatie.paused'),f'{path}: de pauzeknop zet de klok niet op pauze (teller {voor})'
   n=page.evaluate('window.olTestFrames');page.wait_for_timeout(120);m=page.evaluate('window.olTestFrames')
   assert m==n,f'{path}: teller liep door tijdens de pauze: {n} → {m} in 120 ms'
   pause();assert not page.evaluate('OefenlabAnimatie.paused'),f'{path}: de afspeelknop hervat de klok niet (teller {m})'
   na=wacht_op_teller(m,'na het hervatten',path)
   page.click('[data-animatie-opnieuw]')
  finally:
   page.evaluate('()=>{if(window.olTestId!=null)OefenlabAnimatie.clear(window.olTestId);window.olTestId=null;}')
  return voor,m,na
 # De startpagina toont sinds 5-12-2026 alleen een top; de volledige catalogus staat onder Alle vakken.
 go('index.html#alle-vakken')
 for width in [1280,390]:
  page.set_viewport_size({'width':width,'height':900})
  for card in page.locator('.kaart').all():
   card.scroll_into_view_if_needed();expect(card.locator('.typering')).to_be_visible()
   assert card.evaluate('(n)=>n.scrollWidth<=n.clientWidth+2')
  # Besluit JT 10-12-2026: een gekleurd label per niveau; bouw alleen als die beperkt is (apart label).
  # Besluit JT 17-12-2026: onderdelen met een tussenpagina staan niet los op de startpagina.
  catalogus=page.evaluate('window.ONDERDELEN.filter(o=>!window.VAKKEN.find(v=>v.id===o.vak)?.onderwerpen.find(t=>t.id===o.onderwerp)?.tussenpagina)')
  school={'vmbo':['Vmbo'],'havo':['Havo'],'vwo':['Vwo'],'havo/vwo':['Havo','Vwo'],'vmbo/havo':['Vmbo','Havo'],'vmbo/vwo':['Vmbo','Vwo'],'beide':['Alle niveaus'],'hoger':['Hoger onderwijs']}
  bouw={'onderbouw':['Onderbouw'],'bovenbouw':['Bovenbouw']}
  school['mbo']=['Mbo']
  school['volwassen']=['Volwassenonderwijs']
  def niveaus(o):return school.get(o.get('schooltype'),[])+(['Mbo'] if o.get('mbo') is True and o.get('schooltype')!='mbo' else [])+(['Hoger onderwijs'] if o.get('hogeronderwijs') is True and o.get('schooltype')!='hoger' else [])
  actual=page.locator('.niveau-label').all_text_contents()
  verwacht=[label for o in catalogus for label in niveaus(o)]
  assert sorted(actual)==sorted(verwacht),(actual,verwacht)
  assert sorted(page.locator('.bouw-label').all_text_contents())==sorted(l for o in catalogus for l in bouw.get(o.get('bouw'),[]))
  assert page.locator('.app-card').count()==len(catalogus)
  for o in catalogus:
   # Titels zijn niet meer uniek over vakken (bijv. Meervoud bij Engels, Frans en Duits): zoek op bestand én titel.
   card=page.locator('.app-card').filter(has=page.get_by_role('link',name=o['titel'],exact=True).and_(page.locator(f'a[href="{o["bestand"]}"]')))
   # Eén app kan bewust bij twee vakken staan (bijv. Elektromotoren): verwacht één kaart per vermelding.
   assert card.count()==sum(1 for x in catalogus if x['bestand']==o['bestand'] and x['titel']==o['titel']),o['titel']
   # Dezelfde app bij twee vakken mag per vak andere labels hebben (Elektromotoren): vergelijk alle kaarten samen.
   zelfde=[x for x in catalogus if x['bestand']==o['bestand'] and x['titel']==o['titel']]
   gezien=sorted((c.locator('.niveau-label').all_text_contents(),c.locator('.bouw-label').all_text_contents()) for c in card.all())
   assert gezien==sorted((niveaus(x),bouw.get(x.get('bouw'),[])) for x in zelfde),o['titel']
  for label in page.locator('.niveau-label').all():expect(label).to_be_visible()
  assert page.evaluate('document.documentElement.scrollWidth')<=width+2
  # Volwassenonderwijs is een zelfstandig schooltype. Verifieer zowel insluiting als uitsluiting.
  volwassenen=[o for o in catalogus if o.get('schooltype')=='volwassen']
  assert any(o['bestand']=='overig/vaarbewijs/' for o in volwassenen)
  if not page.locator('#level').is_visible():page.locator('#uitgebreid summary').click()
  page.locator('#level').select_option('volwassen')
  assert page.locator('.app-card:visible').count()==len(volwassenen)
  for o in volwassenen:
   volwassen=page.locator('.app-card:visible').filter(has=page.locator(f'a[href="{o["bestand"]}"]'))
   expect(volwassen.locator('.niveau-label',has_text='Volwassenonderwijs')).to_be_visible()
  page.locator('#level').select_option('vmbo')
  assert page.locator('.app-card:visible .niveau-label',has_text='Volwassenonderwijs').count()==0
  page.locator('#level').select_option('all')
  assert page.locator('.app-card:visible').count()==len(catalogus)
  shot('start-'+str(width))
 print('PASS volledige catalogus met niveau- en bouwlabels gerenderd op desktop en mobiel',flush=True)
 page.set_viewport_size({'width':1280,'height':900})
 for path in ['natuurkunde/reflections.html','natuurkunde/reflections-en.html','natuurkunde/reflections-kleur.html','natuurkunde/reflections-kleur-en.html','scheikunde/meetlab.html','natuurkunde/schakelingenlab/schakelingenlab.html','natuurkunde/schakelingenlab/practicum.html']:
  go(path);assert page.locator('[data-view="3d"]').count()==0,path
 print('PASS overbodige kijkstanden verwijderd; oorspronkelijke pagina’s laden',flush=True)
 cases=['natuurkunde/druk.html','natuurkunde/hefbomen-katrollen.html','natuurkunde/verkeerslab.html','scheikunde/stoffenlab.html?tab=verken&onderdeel=fa','scheikunde/scheidingslab.html?tab=verken&onderdeel=sf','scheikunde/deeltjeslab.html?tab=verken&onderdeel=at','natuurkunde/gaslab.html?tab=verken&onderdeel=gas','natuurkunde/materialenlab.html?tab=verken&onderdeel=co','scheikunde/massalab.html','scheikunde/titreerlab.html']
 for path in cases:
  go(path)
  if 'scheidingslab' in path:page.click('#smeth [data-k="filtreren"]');page.wait_for_timeout(350)
  if 'massalab' in path:page.click('#tab-verken')
  if 'titreerlab' in path:page.evaluate("TL.setTab('vrij')");page.click('[data-v="tit"]');page.wait_for_timeout(350)
  three();assert page.locator('.ol-ruimte').count()==1,path
  before=page.evaluate('OefenlabRuimte.camera.position.toArray()');page.locator('.ol-ruimte-beeld canvas').focus();page.keyboard.press('ArrowRight');assert before!=page.evaluate('OefenlabRuimte.camera.position.toArray()')
  for width in [390,1280]:
   page.set_viewport_size({'width':width,'height':900});page.wait_for_timeout(300)
   assert page.evaluate('document.documentElement.scrollWidth')<=width+2,(path,width)
  page.click('[data-view="2d"]');expect(page.locator('.ol-ruimte-beeld')).to_be_hidden();assert page.evaluate('OefenlabRuimte.raf')==0
  assert page.evaluate('getComputedStyle(OefenlabRuimte.visual()).visibility')=='visible'
  print('PASS één kader, echt 3D-beeld, camera, mobiel en stilstaande renderer in 2D: '+path,flush=True)
 go('natuurkunde/druk.html');page.evaluate("Druk.mode('free')");three()
 for context in ['blocks','snow','foundation','knife','pin']:
  page.select_option('#context',context);page.wait_for_timeout(300)
  ratio=page.evaluate('''()=>{const c=Druk.getState().c,areas=OefenlabRuimte.current.g.children.filter(n=>n.name.startsWith('contact-')).map(n=>{const p=n.geometry.parameters;return n.geometry.type==='CylinderGeometry'?Math.PI*p.radiusTop**2:p.width*p.depth;});return [areas[1]/areas[0],c.A2/c.A1];}''');assert abs(ratio[0]-ratio[1])<1e-9
 page.click('#animate');page.wait_for_timeout(160);pause();fraction=page.evaluate('Druk.getState().fraction');page.wait_for_timeout(260);assert fraction==page.evaluate('Druk.getState().fraction');pause();page.wait_for_timeout(120);assert page.evaluate('Druk.getState().fraction')>fraction
 page.click('[data-animatie-opnieuw]');assert page.evaluate('Druk.getState().fraction')==0;shot('druk-na')
 print('PASS Druk: vijf contactoppervlaktes, echte bronpauze, hervatten en herstart',flush=True)
 go('natuurkunde/krachten/krachten-tekenen.html');page.evaluate("KT.modus('vrij')");page.select_option('#vrijScene','7');page.wait_for_timeout(350);three();shot('boot-na')
 first=page.evaluate('KT.boat().draft');page.locator('#bootMassa').fill('1600');page.locator('#bootMassa').dispatch_event('input');page.wait_for_timeout(350)
 state=page.evaluate('({a:KT.boat(),b:OefenlabRuimte.current.g.userData})');assert state['a']['draft']>first;assert abs(state['a']['mass']-state['a']['rho']*state['b']['displacedVolume'])<1e-8;assert state['b']['keel']<0<state['b']['deck']
 page.locator('#bootRho').fill('1200');page.locator('#bootRho').dispatch_event('input');page.wait_for_timeout(350);assert page.evaluate('KT.boat().draft')<state['a']['draft']
 page.click('[data-view="2d"]');page.select_option('#vrijScene','6');page.wait_for_timeout(350);three();assert abs(page.evaluate('OefenlabRuimte.current.g.userData.angle')-25)<.1
 print('PASS ruimtelijke boot, waterlijn, massa/dichtheid/diepgang uit één balans en helling van 25°',flush=True)
 page.click('[data-view="2d"]');page.evaluate("KT.modus('oefenen')")
 for i in [10,11]:
  page.evaluate('(i)=>KT.toon(i)',i);page.wait_for_timeout(300);three()
  state=page.evaluate('({a:KT.boat(),b:OefenlabRuimte.current.g.userData,m:KT.S.taak.m,p:KT.S.taak.punt,f:KT.S.taak.familie})')
  assert state['a']['mass']==state['m']==state['b']['mass']
  # Zwaartekracht grijpt aan in het zwaartepunt van de boot; de opwaartse kracht in het midden van het verplaatste water.
  verwacht=340+state['a']['draft']*50/3 if state['f']=='opwaarts' else 331+(state['a']['draft']-.44)*50
  assert abs(state['p']['y']-verwacht)<1e-8,(i,state['f'],state['p'],verwacht)
  page.click('[data-view="2d"]')
 print('PASS bootopgaven: dezelfde massa, diepgang en aangrijpingspunten in 2D/3D',flush=True)
 go('scheikunde/titreerlab.html');page.evaluate("TL.setTab('vrij')");page.click('[data-v="tit"]');page.wait_for_timeout(350);three()
 for begin in [.5,20,40]:
  page.evaluate('(v)=>{TL.T().begin=v;TL.T().vB=0;TL.addVolume(.05);}',begin)
  page.wait_for_function('OefenlabRuimte.current.g.userData.activeDrops>0')
  pause();points=page.evaluate('OefenlabRuimte.current.g.children.filter(o=>o.name==="titreerdruppel"&&o.visible).map(o=>o.position.y)');page.wait_for_timeout(200)
  assert points==page.evaluate('OefenlabRuimte.current.g.children.filter(o=>o.name==="titreerdruppel"&&o.visible).map(o=>o.position.y)')
  assert abs(page.evaluate('TL.T().vB')-.05)<1e-8
  shot('druppel-'+str(begin));pause();page.wait_for_timeout(850)
 page.evaluate('TL.T().flow=true');page.wait_for_timeout(200);pause();v=page.evaluate('TL.T().vB');page.wait_for_timeout(200);assert page.evaluate('TL.T().vB')==v;page.evaluate('TL.T().flow=false');pause()
 assert page.evaluate('OefenlabRuimte.current.g.children.filter(n=>n.name==="titreerdruppel").length')==48
 print('PASS zichtbare afzonderlijke druppels bij drie buretstanden, pool, bronvolume en echte pauze',flush=True)
 for path in ['scheikunde/formulelab.html','scheikunde/reactielab.html','scheikunde/massalab.html','scheikunde/stoffenlab.html?tab=uitleg&onderdeel=fa','scheikunde/meetlab.html?tab=uitleg&onderdeel=ev','natuurkunde/straling/animatie.html#1ob4nke1m9xqye']:
  go(path);
  if 'meetlab' in path:page.click('.dot2[data-k="5"]')
  page.wait_for_timeout(250);assert page.locator('[data-animatie-pauze]').count()==1,path
  klok_test(path)
  shot(Path(path.split('?')[0].split('#')[0]).stem+'-bediening')
 print('PASS gedeelde klok en herstart in alle labfamilies en oorspronkelijke Straling-speler',flush=True)
 # WebGL-uitval mag het werkblad nooit verborgen achterlaten.
 page.add_init_script("const c=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,...a){if(String(t).includes('webgl'))return null;return c.call(this,t,...a)}")
 go('natuurkunde/druk.html');page.click('[data-view="3d"]');expect(page.locator('[data-view="2d"]')).to_have_attribute('aria-pressed','true');assert page.evaluate('getComputedStyle(document.querySelector("#scene")).visibility')=='visible'
 assert not errors,errors
 print('PASS WebGL-terugval; geen JavaScript-fouten',flush=True);b.close()
