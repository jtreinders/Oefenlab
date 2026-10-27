import json
from pathlib import Path
from playwright.sync_api import sync_playwright
O=Path(__file__).resolve().parent
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--enable-unsafe-swiftshader']);pg=b.new_page(viewport={'width':390,'height':844});out=[]
 def snap(name):pg.screenshot(path=str(O/(name+'.png')))
 def info(label):
  r=pg.evaluate('''()=>({width:innerWidth,scroll:document.documentElement.scrollWidth,dialogs:[...document.querySelectorAll('dialog,[role=dialog],.modal')].filter(e=>e.getBoundingClientRect().height).map(e=>({id:e.id,tag:e.tagName,role:e.getAttribute('role'),modal:e.getAttribute('aria-modal'),text:e.textContent.trim().slice(0,120)})),active:{id:document.activeElement.id,tag:document.activeElement.tagName,text:document.activeElement.textContent.slice(0,70)},smallInputs:[...document.querySelectorAll('input,select,textarea')].filter(e=>e.getBoundingClientRect().height&&parseFloat(getComputedStyle(e).fontSize)<16).map(e=>({id:e.id,font:getComputedStyle(e).fontSize})),tables:[...document.querySelectorAll('table')].filter(e=>e.getBoundingClientRect().height).map(e=>({width:e.getBoundingClientRect().width,caption:!!e.caption,th:e.querySelectorAll('th').length}))})''');out.append({'state':label,**r});print(label,r,flush=True)
 pg.goto('http://127.0.0.1:8000/index.html');pg.get_by_text('Hoe werkt het niveaufilter?',exact=True).focus();pg.keyboard.press('Enter');info('homepage-hulp-enter');snap('homepage-hulp')
 pg.keyboard.press('Tab');out.append({'state':'homepage-focus-tab','style':pg.evaluate('()=>({id:document.activeElement.id,outline:getComputedStyle(document.activeElement).outline})')})
 for path,selector in [('scheikunde/buffers/index.html','button[data-tab="proberen"]'),('scheikunde/formulelab.html','#tab-verken'),('biologie/ecosysteemlab.html','[data-tab="vrij"]'),('scheikunde/meetlab.html','#tab-uitleg')]:
  pg.goto('http://127.0.0.1:8000/'+path);pg.wait_for_timeout(500)
  try:pg.locator(selector).click(timeout=2000)
  except Exception as e:out.append({'state':path,'interactionError':str(e).splitlines()[0]});continue
  pg.wait_for_timeout(300);info(path+'-tab');snap(path.split('/')[1].replace('.html','')+'-tab')
  if 'buffers' in path:
   pg.get_by_role('button',name='Berekening',exact=True).click();info('buffers-berekening');snap('buffers-berekening')
  pg.add_script_tag(path='/workspace/oefenlab-test-deps/node_modules/axe-core/axe.min.js');r=pg.evaluate("async()=>{const r=await axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa','wcag22aa']}});return r.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))}))}");out.append({'state':path+'-axe','violations':r})
 pg.goto('http://127.0.0.1:8000/engels/engelse-literatuur.html');pg.get_by_role('button',name='Voortgang wissen').click();info('literatuur-reset-open');snap('literatuur-reset');pg.keyboard.press('Escape');info('literatuur-reset-escape')
 (O/'interacties.json').write_text(json.dumps(out,ensure_ascii=False,indent=2));b.close()
