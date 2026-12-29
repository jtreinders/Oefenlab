"""Controleer via de labbediening. Sla de opeenvolgende beelden en meetwaarden buiten Git op."""
from pathlib import Path
from playwright.sync_api import sync_playwright

root=Path('/tmp/30a-controle')
scenario={
 'productielab':{
    'kanban':[0,.56,.8,1.12,5,6.6,8,9,10,15,30.1],
    'kwaliteit':[0,6,9,13,15],
    'montage':[0,1.5,3,4.5,6,7.5,9.12]},
 'fabricagelab':{
    'warmtebehandeling':[0,1.52,2.56,3.68,4,6,8],
    'plasma':[0,1,3.6,4.5],
    'fdm':[0,2,5,10,17],
    'spuitgieten':[0,4,6,9,11.7,13.1],
    'productiemethode':[0]},
 'verspaningslab':{'snijgereedschap':[0,.32,.64,1.28]}}

with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for w in [390,1280]:
  folder=root/str(w)
  folder.mkdir(parents=True,exist_ok=True)
  p=b.new_page(viewport={'width':w,'height':900},reduced_motion='reduce')
  errors=[]
  p.on('pageerror',lambda e: errors.append(str(e)))
  p.on('response',lambda r: errors.append(r.url) if r.status>=400 else None)
  p.set_default_timeout(6000)
  def step(n):
   p.evaluate("n=>{for(let i=0;i<n;i++) document.querySelector('#step').click()}",n)
  def instel(id,value):
   p.locator('#p-'+id).evaluate("""(e,v)=>{e.value=v;for(const t of ['input','change']) e.dispatchEvent(new Event(t,{bubbles:true}))}""",str(value))
  def beeld(tag):
   assert p.evaluate('document.documentElement.scrollWidth')<=w
   assert not p.locator('#machine [d*="NaN"]').count()
   fout=p.locator('#meting').inner_text().replace('\n',' ')
   print(w,id,tag,fout,flush=True)
   svg.screenshot(path=folder/f'{id}-{tag}.png')
   return fout
  for lab,modules in scenario.items():
   p.goto('http://localhost:8000/techniek/'+lab+'/index.html')
   for id,tijden in modules.items():
    p.select_option('#module',id)
    p.click('#tab-vrij')
    p.click('#reset')
    svg=p.locator('#machine')
    svg.scroll_into_view_if_needed()
    if id!='productiemethode':
     p.click('#play')
     svg.scroll_into_view_if_needed()
     before=svg.inner_html()
     p.wait_for_timeout(1250)
     p.click('#play')
     p.wait_for_timeout(140)
     assert p.locator('#play').get_attribute('data-afspeel-teken')=='speel',id
     after=svg.inner_html()
     assert before!=after,id
     p.wait_for_timeout(100)
     assert after==svg.inner_html(),id
     p.click('#reset')
    vorig=0
    for i,t in enumerate(tijden):
     stand=round(t/.08)
     step(stand-vorig)
     vorig=stand
     resultaat=beeld(f'{i:02}')
    if id=='kanban':
     assert '39 st.' in resultaat and '65 %' in resultaat, resultaat
     p.select_option('#overlay','Onderhoud')
     instel('punt',9)
     for plan in ['Correctief','Preventief','Predictief']:
      instel('plan',plan)
      step(76)
      beeld(plan)
      step(300)
      beeld(plan+'-eind')
     instel('vraag',4)
     step(43)
     assert 'Geen kaart vrij' in svg.text_content()
     beeld('vol')
    if id=='kwaliteit':
     assert 'Weigeren' in resultaat and '13 st.' in resultaat
     instel('drift',0)
     instel('tol',35)
     step(189)
     assert 'Aanvaarden' in beeld('stabiel')
     p.select_option('#overlay','FMEA')
     beeld('risico')
     instel('detectie',1)
     assert '35' in beeld('detectie') and '64 st.' in p.locator('#meting').inner_text()
    if id=='montage':
     assert 'Gemonteerd' in svg.text_content()
     instel('borging','Klikdeksel')
     step(77)
     beeld('klik')
     instel('as',8)
     step(21)
     assert 'As klemt' in svg.text_content()
     beeld('klemt')
     instel('volgorde','Deksel eerst')
     step(40)
     assert 'Opening afgesloten' in svg.text_content()
     beeld('dicht')
    if id=='warmtebehandeling':
     p.select_option('#overlay','Temperatuurverloop')
     beeld('grafiek')
    if id=='fdm':
     instel('orientatie','Staand')
     step(65)
     beeld('staand')
    if id=='snijgereedschap':
     instel('snijtijd',20)
     instel('snelheid',220)
     instel('voeding',.6)
     step(10)
     beeld('slijtage')
    if id=='productiemethode':
     instel('stijfheid',5)
     assert '25 / 25' in beeld('stijf')
    if lab=='productielab':
     vrij=svg.inner_html()
     p.click('#tab-uitleg')
     for i in range(4):
      if i: p.click('#explain-next')
      beeld('stap'+str(i))
      if id=='kwaliteit' and i==2: assert '2 signalen' in svg.text_content()
      if id=='montage' and i==1: assert 'As klemt' in svg.text_content()
     p.click('#tab-vrij')
     assert vrij==svg.inner_html()
  assert not errors,errors
  p.close()
