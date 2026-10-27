import json
from pathlib import Path
from playwright.sync_api import sync_playwright
O=Path(__file__).resolve().parent
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']);page=b.new_page(viewport={'width':390,'height':844});out=[]
 for path in ['leren/index.html?lab=stoffenlab','aardrijkskunde/boerenlab-sahel.html']:
  page.goto('http://127.0.0.1:8000/'+path);page.wait_for_timeout(500)
  if path.startswith('leren'):
   print(page.locator('button,a').evaluate_all('(es)=>es.filter(e=>e.getBoundingClientRect().height).map(e=>({text:e.textContent.trim().slice(0,65),id:e.id,href:e.getAttribute("href")}))'),flush=True)
  else:
   page.get_by_role('button',name='Begin',exact=True).click();page.locator('#knopUitleg').click();page.screenshot(path=str(O/'boerenlab-hulp.png'))
   page.add_script_tag(path='/workspace/oefenlab-test-deps/node_modules/axe-core/axe.min.js');out.append({'state':'boerenlab-hulp','axe':page.evaluate('async()=>{const r=await axe.run();return r.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))}))}')})
   page.keyboard.press('Escape');out.append({'state':'boerenlab-escape','hidden':page.locator('#venster').is_hidden(),'active':page.evaluate('document.activeElement.id')})
 (O/'modals.json').write_text(json.dumps(out,ensure_ascii=False,indent=2));b.close()
