"""Auditbewijs; geen regressiesuite of WCAG-certificering. Start site op localhost:8000.
PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium python3 meting.py
axe-core: /workspace/oefenlab-test-deps/node_modules/axe-core/axe.min.js
"""
import json, os
from pathlib import Path
from playwright.sync_api import sync_playwright
OUT=Path(__file__).resolve().parent
PATHS=['index.html']+[f'{v}/index.html' for v in ['wiskunde','natuurkunde','scheikunde','biologie','aardrijkskunde','engels']]+['rekenen/start/index.html','wiskunde/geodriehoek.html','wiskunde/rekenhuis/index.html','wiskunde/vergelijkingen/index.html','natuurkunde/nask-startlab/index.html','natuurkunde/druk.html','natuurkunde/schakelingenlab/schakelingenlab.html','scheikunde/meetlab.html','scheikunde/formulelab.html','scheikunde/buffers/index.html','biologie/ecosysteemlab.html','aardrijkskunde/weerlab/index.html','engels/engelse-literatuur.html','toetslab/index.html','leren/index.html']
MEASURE='''() => {const visible=e=>e.getBoundingClientRect().width>0&&e.getBoundingClientRect().height>0&&getComputedStyle(e).visibility!=='hidden';const sel=e=>e.id?'#'+e.id:e.tagName.toLowerCase()+'.'+[...e.classList].join('.');return {width:innerWidth,scroll:document.documentElement.scrollWidth,title:document.title,overflow:[...document.querySelectorAll('body *')].filter(e=>visible(e)&&e.getBoundingClientRect().right>innerWidth+2).slice(0,12).map(e=>({selector:sel(e),text:e.textContent.trim().slice(0,85),right:e.getBoundingClientRect().right})),small:[...document.querySelectorAll('button,a[href],summary,input,select')].filter(visible).filter(e=>{let r=e.getBoundingClientRect();return r.width<44||r.height<44}).slice(0,30).map(e=>({selector:sel(e),text:(e.textContent||e.getAttribute('aria-label')||'').trim().slice(0,60),w:e.getBoundingClientRect().width,h:e.getBoundingClientRect().height})),custom:[...document.querySelectorAll('[onclick]')].filter(visible).filter(e=>!e.matches('button,a,input,select,summary')).map(e=>({selector:sel(e),role:e.getAttribute('role'),tabindex:e.getAttribute('tabindex'),text:e.textContent.trim().slice(0,60)}))}}'''
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH','/usr/bin/chromium'),args=['--no-sandbox','--enable-unsafe-swiftshader'])
 results=[]
 for path in PATHS:
  for width in [320,390,768,1280]:
   page=b.new_page(viewport={'width':width,'height':844},is_mobile=width<768,has_touch=width<768,locale='nl-NL')
   errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
   response=page.goto('http://127.0.0.1:8000/'+path,wait_until='load');page.wait_for_timeout(700)
   r={'path':path,'url':page.url,'status':response.status,'errors':errors,**page.evaluate(MEASURE)}
   if width==390:
    page.add_script_tag(path='/workspace/oefenlab-test-deps/node_modules/axe-core/axe.min.js')
    axe=page.evaluate("async()=>{const r=await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}});return {version:axe.version,violations:r.violations.map(v=>({id:v.id,impact:v.impact,help:v.help,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary,html:n.html}))})),incomplete:r.incomplete.map(v=>({id:v.id,nodes:v.nodes.length}))}}")
    r['axe']=axe
   if width in [320,390] and (r['scroll']>width+2 or width==390):
    name=path.replace('/','_').replace('.html','')+f'-{width}.png';page.screenshot(path=str(OUT/name),full_page=False);r['screenshot']=name
   results.append(r);page.close()
  print(path,flush=True)
 (OUT/'metingen.json').write_text(json.dumps({'browser':b.version,'results':results},ensure_ascii=False,indent=2))
 b.close()
