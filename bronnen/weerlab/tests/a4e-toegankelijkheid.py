"""Ontwikkelcontrole met lokaal aangeleverde axe-core; geen runtimeafhankelijkheid."""
import functools,threading,json,shutil,argparse
from pathlib import Path
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from playwright.sync_api import sync_playwright
ap=argparse.ArgumentParser();ap.add_argument('--axe',required=True,help='Pad naar lokaal geïnstalleerde axe.min.js');ap.add_argument('--out',default='/tmp/a4e-axe');a=ap.parse_args()
root=Path(__file__).resolve().parents[3];out=Path(a.out);out.mkdir(parents=True,exist_ok=True);results=[]
class H(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
s=ThreadingHTTPServer(('127.0.0.1',8797),functools.partial(H,directory=str(root/'site')));threading.Thread(target=s.serve_forever,daemon=True).start()
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=shutil.which('chromium'),args=['--no-sandbox'])
 for width in [390,768,1280]:
  ctx=b.new_context(viewport={'width':width,'height':1000},reduced_motion='reduce',has_touch=True);page=ctx.new_page()
  for route in ['wereld.html','wereld.html?proef=waterbalans#regio=amazone','wereld.html?proef=waterbalans#regio=groenland']:
   page.goto('http://127.0.0.1:8797/aardrijkskunde/weerlab/'+route)
   if '#regio' in route:page.wait_for_function("document.querySelector('#regio-scene')?.dataset.landschap==='klaar'",timeout=60000)
   else:page.wait_for_selector('#locatiekeuzes button')
   for tab in ['vrij','uitleg','oefenen']:
    page.locator('[data-tab='+tab+']').click();page.add_script_tag(path=a.axe)
    r=page.evaluate("async()=>{const r=await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa','wcag22aa']}});return {violations:r.violations.map(v=>({id:v.id,impact:v.impact,description:v.description,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))})),incomplete:r.incomplete.map(v=>({id:v.id,nodes:v.nodes.length})),passes:r.passes.length};}")
    results.append(dict(width=width,route=route,tab=tab,**r));(out/'results.json').write_text(json.dumps(results,indent=2));print(width,route,tab,[v['id'] for v in r['violations']],flush=True)
  page.locator('[data-tab=vrij]').tap()
  page.locator('#water-variabele').select_option('neerslag');slider=page.locator('#water-schuif');slider.scroll_into_view_if_needed();box=slider.bounding_box();page.touchscreen.tap(box['x']+box['width']*.75,box['y']+box['height']/2);assert float(slider.input_value())>1
  slider.focus();before=float(slider.input_value());page.keyboard.press('ArrowLeft');assert float(slider.input_value())<before
  assert slider.evaluate('e=>getComputedStyle(e).outlineWidth')=='3px'
  assert page.locator('.water-stroom').first.evaluate('e=>getComputedStyle(e).animationName')=='none'
  results.append(dict(width=width,touch_slider=True,keyboard=True,focus=True,reduced_motion=True));(out/'results.json').write_text(json.dumps(results,indent=2))
  ctx.close()
 b.close()
s.shutdown();s.server_close()
