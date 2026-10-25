"""Echte Chromiumproef met productie-.js, desktop en mobiele viewport.
Gebruik: python browser-feedback.py (Playwright vereist). Server start automatisch.
"""
import json, pathlib, subprocess, threading, functools, http.server, os
from playwright.sync_api import sync_playwright
ROOT=pathlib.Path(__file__).resolve().parents[3]
fixture_code="""
import {Practice} from './site/wiskunde/rekenlab/session.mjs';
import {generate} from './site/wiskunde/rekenlab/generators.mjs';
const p=new Practice();p.start({skillIds:['a.remainder'],seed:42});
for(let seed=1;seed<10000;seed++){p.session.pending.seed=seed;p.internal=null;const q=generate(p.session.pending);if(q.answer.quotient===2&&q.answer.divisor===5&&q.answer.remainder===0){console.log(JSON.stringify(p.snapshot()));break;}}
"""
fixture=json.loads(subprocess.check_output(['node','--input-type=module','-e',fixture_code],cwd=ROOT))
module_code="""
import {Practice} from './site/wiskunde/rekenlab/session.mjs';
import {generate} from './site/wiskunde/rekenlab/generators.mjs';
const cases=[];
for(const id of ['rk.g.006','rk.g.008','rk.g.009','a.mul','b.simplify','c.formula','c.graph']){
 const p=new Practice();p.start({skillIds:[id],seed:42});const q=generate(p.session.pending);
 cases.push({saved:p.snapshot(),q});
}console.log(JSON.stringify(cases));
"""
module_cases=json.loads(subprocess.check_output(['node','--input-type=module','-e',module_code],cwd=ROOT))
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*args): pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(ROOT/'site')))
threading.Thread(target=server.serve_forever,daemon=True).start()
base=f'http://127.0.0.1:{server.server_port}'
out=ROOT/'overdracht/rekenlab-taal-antwoordvormen/beelden';out.mkdir(parents=True,exist_ok=True)
try:
 with sync_playwright() as p:
  browser=p.chromium.launch(**({'executable_path':os.environ['REKENLAB_BROWSER']} if os.environ.get('REKENLAB_BROWSER') else {}))
  for width in [390,1280]:
   context=browser.new_context(viewport={'width':width,'height':900},has_touch=width==390)
   page=context.new_page();errors=[]
   page.on('pageerror',lambda e:errors.append(str(e)))
   page.on('response',lambda r:errors.append(str(r.status)+' '+r.url) if r.status>=400 else None)
   page.on('request',lambda r:errors.append('extern '+r.url) if not r.url.startswith((base,'data:','blob:')) else None)
   page.goto(base+'/wiskunde/rekenlab/')
   page.locator('#setup').wait_for(state='visible')
   page.wait_for_function('()=>!document.getElementById("start").disabled')
   page.evaluate('(s)=>localStorage.setItem("rekenlab_v1",JSON.stringify(s))',fixture)
   page.reload();page.locator('#prompt').wait_for(state='visible')
   assert '10 : 5' in page.locator('#prompt').inner_text()
   for attempt,(raw,fragment) in enumerate([('2','Vul bij rest 0 in'),('3 rest 0','Je rest klopt'),('1 rest 5','nog een hele groep'),('2 rest 1','hele groepen goed'),('?','aantal volle groepjes in als een heel getal'),('','Vul het aantal'),('2 rest 0','✓ Goed')]):
    parts=raw.split(' rest ')
    page.locator('#groups').fill(parts[0]);page.locator('#remainder').fill(parts[1] if len(parts)>1 else '')
    page.locator('#check').press('Enter')
    # Wacht op het verwerkte antwoord; opeenvolgende teksten kunnen hetzelfde fragment bevatten.
    page.wait_for_function('(n)=>{const s=JSON.parse(localStorage.getItem("rekenlab_v1")).session;return s.results.length===1&&(s.improvements||[]).length===n;}',arg=attempt)
    page.wait_for_function('(t)=>document.getElementById("feedback").textContent.includes(t)',arg=fragment)
    feedback=page.locator('#feedback').inner_text()
    page.locator('#hint').click()
    page.wait_for_function('()=>document.getElementById("feedback").textContent.includes("eerste antwoord")')
    assert feedback[2:] in page.locator('#feedback').inner_text(), (width, raw, feedback, page.locator('#feedback').inner_text())
    if raw=='2':page.screenshot(path=str(out/f'feedback-{width}.png'),full_page=True)
    saved=page.evaluate('JSON.parse(localStorage.getItem("rekenlab_v1"))')
    assert len(saved['session']['results'])==1
    assert saved['session']['results'][0]['correct'] is False
   assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
   for case in module_cases:
    page.evaluate('(s)=>localStorage.setItem("rekenlab_v1",JSON.stringify(s))',case['saved'])
    page.reload();page.locator('#prompt').wait_for(state='visible')
    task=case['q'];a=task['answer'];raw=''
    if a['kind']=='fraction':
     from fractions import Fraction
     value=Fraction(a['value']);raw=f'{value.numerator*2}/{value.denominator*2}'
    elif task.get('patterns'):raw=task['patterns'][0]['value']
    if page.locator('#answer').count():page.locator('#answer').fill(raw)
    page.locator('#check').click();page.locator('#next').wait_for(state='visible')
    feedback=page.locator('#feedback').inner_text()
    assert 'Nog niet helemaal' not in feedback
    assert not feedback.startswith('✓'),(task['skillId'],raw,feedback)
    page.locator('#hint').click()
    page.wait_for_function('()=>document.getElementById("feedback").textContent.includes("eerste antwoord")')
    assert feedback[2:] in page.locator('#feedback').inner_text(), (width, raw, feedback, page.locator('#feedback').inner_text())
   assert not errors,errors
   context.close()
  browser.close()
 print('Chromium: 390 en 1280 px, 7 antwoordcategorieën en 7 moduleproeven, hints, toetsenbord, voortgang en netwerk in orde.')
finally:server.shutdown()
