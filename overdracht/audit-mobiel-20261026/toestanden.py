import json
from pathlib import Path
from playwright.sync_api import sync_playwright
O=Path(__file__).resolve().parent
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--enable-unsafe-swiftshader']);out=[]
 for path in ['wiskunde/geodriehoek.html','natuurkunde/nask-startlab/index.html','scheikunde/meetlab.html','scheikunde/formulelab.html','scheikunde/buffers/index.html','biologie/ecosysteemlab.html','aardrijkskunde/weerlab/index.html']:
  for width in [320,390]:
   page=b.new_page(viewport={'width':width,'height':844},is_mobile=True,has_touch=True);page.goto('http://127.0.0.1:8000/'+path);page.wait_for_timeout(400)
   sels=page.locator('[role=tab],.tabs button,button[data-tab]').evaluate_all('(es)=>es.filter(e=>e.getBoundingClientRect().height).map(e=>({id:e.id,text:e.textContent.trim()}))')
   for i,s in enumerate(sels):
    try:
     loc=page.locator('#'+s['id']) if s['id'] else page.get_by_role('button',name=s['text'],exact=True)
     loc.first.click(timeout=2000);page.wait_for_timeout(100)
     r=page.evaluate('''()=>({scroll:document.documentElement.scrollWidth,focus:document.activeElement.id,tables:[...document.querySelectorAll('table')].filter(e=>e.getBoundingClientRect().height).map(e=>({w:e.getBoundingClientRect().width,parentw:e.parentElement.clientWidth,scroll:e.parentElement.scrollWidth,tabindex:e.parentElement.getAttribute('tabindex')}))})''');out.append({'path':path,'width':width,'tab':s['text'],**r})
     if r['scroll']>width+2:page.screenshot(path=str(O/(path.replace('/','_')+f'-tab{i}-{width}.png')))
    except Exception as e:out.append({'path':path,'width':width,'tab':s['text'],'error':str(e).splitlines()[0]})
   page.close()
 # Keyboard return from actual custom dialog
 page=b.new_page(viewport={'width':390,'height':844});page.goto('http://127.0.0.1:8000/aardrijkskunde/boerenlab-sahel.html');page.get_by_role('button',name='Begin',exact=True).click();page.locator('#knopUitleg').focus();page.keyboard.press('Enter');page.keyboard.press('Escape');out.append({'state':'boerenlab-keyboard-escape','active':page.evaluate('document.activeElement.outerHTML.slice(0,160)')})
 # Learning modal, open a real link
 page.goto('http://127.0.0.1:8000/leren/index.html?lab=stoffenlab');page.locator('#z-ldlist input').first.check();page.get_by_role('button',name='Begeleid inoefenen',exact=False).click();page.locator('a[data-venster]').first.click();page.wait_for_timeout(800);page.screenshot(path=str(O/'leren-modal.png'));out.append({'state':'leren-modal-open','focus':page.evaluate('document.activeElement.id'),'inert':page.locator('#app').get_attribute('inert'),'scroll':page.evaluate('document.documentElement.scrollWidth')});page.keyboard.press('Escape');out.append({'state':'leren-modal-escape','hidden':page.locator('#z-venster').is_hidden(),'focus':page.evaluate('document.activeElement.outerHTML.slice(0,200)')})
 (O/'toestanden.json').write_text(json.dumps(out,ensure_ascii=False,indent=2));b.close()
