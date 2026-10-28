import json
from pathlib import Path
from playwright.sync_api import sync_playwright
O=Path(__file__).resolve().parent
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']);out=[]
 for vak in ['rekenen','wiskunde','natuurkunde','scheikunde','biologie','aardrijkskunde','engels']:
  for width in [320,390,768,1280]:
   page=b.new_page(viewport={'width':width,'height':844});page.goto('http://127.0.0.1:8000/'+vak+'/info.html');r={'vak':vak,'width':width,'scroll':page.evaluate('document.documentElement.scrollWidth')}
   if width==390:
    page.add_script_tag(path='/workspace/oefenlab-test-deps/node_modules/axe-core/axe.min.js');r['axe']=page.evaluate("async()=>{let r=await axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa','wcag22aa']}});return r.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))}))}");page.screenshot(path=str(O/(vak+'-info-390.png')))
   out.append(r);page.close()
 (O/'vakinfo.json').write_text(json.dumps(out,ensure_ascii=False,indent=2));b.close()
