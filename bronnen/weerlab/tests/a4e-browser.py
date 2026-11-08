"""A4e live/lokaal: echte browsermatrix, model/UI-pariteit en sessiebehoud.
Start lokaal zelf een server; --base https://jtreinders.nl test uitsluitend live.
"""
import argparse,functools,json,threading,time,shutil,os
from pathlib import Path
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from playwright.sync_api import sync_playwright,expect
ROOT=Path(__file__).resolve().parents[3]
ap=argparse.ArgumentParser();ap.add_argument('--base');ap.add_argument('--firefox-profile',help='Optioneel lokaal Firefox-profiel met de bestaande systeem-CA’s');ap.add_argument('--widths',default='390,768,1280');ap.add_argument('--regions',default='amazone,sahara,griekenland,canada,groenland');ap.add_argument('--engines',default='chromium,firefox,webkit');ap.add_argument('--out',default='/tmp/weerlab-a4e-browser');a=ap.parse_args();out=Path(a.out);out.mkdir(parents=True,exist_ok=True);rows=[];failures=[];unavailable=[];server=None
if not a.base:
 class Handler(SimpleHTTPRequestHandler):
  def log_message(self,*args):pass
 server=ThreadingHTTPServer(('127.0.0.1',8796),functools.partial(Handler,directory=str(ROOT/'site')));threading.Thread(target=server.serve_forever,daemon=True).start()
base=(a.base or 'http://127.0.0.1:8796').rstrip('/');url=base+'/aardrijkskunde/weerlab/'
def ready(p,selector='#regio-scene'):
 p.wait_for_function('(s)=>document.querySelector(s)?.dataset.landschap==="klaar"',arg=selector,timeout=60000)
 p.evaluate('document.fonts.ready')
def save(complete=False):
 (out/'results.json').write_text(json.dumps(dict(base=base,firefox_profile_used=bool(a.firefox_profile),complete=complete,utc=time.strftime('%Y-%m-%dT%H:%M:%SZ',time.gmtime()),checks=rows,failures=failures,unavailable=unavailable),indent=2)+'\n')
def fit(p):assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),'horizontale overloop'
with sync_playwright() as pw:
 for engine in a.engines.split(','):
  try:
   proxy={'proxy':{'server':os.environ['HTTPS_PROXY']}} if a.base and os.environ.get('HTTPS_PROXY') else {}
   if engine=='firefox' and a.firefox_profile:
    persistent=pw.firefox.launch_persistent_context(a.firefox_profile,**proxy);b=persistent.browser
   else:b=getattr(pw,engine).launch(**({'executable_path':shutil.which('chromium'),'args':['--no-sandbox']} if engine=='chromium' else {}),**proxy)
  except Exception as e:unavailable.append(dict(engine=engine,error=str(e)));continue
  for width in map(int,a.widths.split(',')):
   ctx=b.new_context(viewport={'width':width,'height':1000},has_touch=True,reduced_motion='reduce',locale='nl-NL');p=ctx.new_page();errors=[];http=[];external=[]
   p.on('pageerror',lambda e:errors.append(str(e)));p.on('console',lambda m:errors.append(m.text) if m.type=='error' else None)
   p.on('response',lambda r:http.append(dict(url=r.url,status=r.status)) if r.status>=400 else None)
   p.on('request',lambda r:external.append(r.url) if not r.url.startswith((base,'data:','blob:','about:')) else None)
   ctx.route('**/favicon.ico',lambda r:r.fulfill(status=204,body=''))
   for region in a.regions.split(','):
    errors.clear();http.clear();external.clear()
    try:
     t=time.monotonic();p.goto(url+'wereld.html?proef=waterbalans#regio='+region);ready(p);elapsed=1000*(time.monotonic()-t);fit(p)
     for tab in ['uitleg','oefenen','vrij']:p.locator('[data-tab='+tab+']').click();assert p.url.endswith('#regio='+region)
     p.locator('#water-eigenvraag').fill('Welke voorraad voedt de afvoer?');p.locator('#water-variabele').select_option('neerslag');p.locator('#water-schuif').fill('20');p.reload();ready(p);expect(p.locator('#water-schuif')).to_have_value('20');expect(p.locator('#water-eigenvraag')).to_have_value('Welke voorraad voedt de afvoer?')
     p.locator('#water-schuif').focus();p.keyboard.press('ArrowRight');assert float(p.locator('#water-schuif').input_value())>20
     # Grafiektabel komt uit dezelfde kern; onafhankelijk opnieuw rekenen in browser.
     parity=p.evaluate('''async id=>{const {berekenOnderzoek,herstelOnderzoek}=await import('./regionaal-onderzoek.js');const r=berekenOnderzoek(id,herstelOnderzoek(id,{variabele:'neerslag',waarde:+document.querySelector('#water-schuif').value}));return {a:r.standaard.dagen.map(d=>d.flux.verdamping),b:r.gewijzigd.dagen.map(d=>d.flux.verdamping)};}''',region)
     chart=p.locator('#water-grafiek')
     for key in ['water','bodem','afvoer','afstroming','grondwater','sneeuw','smelt']:
      chart.locator('[data-grafiekkeuze]').select_option(key);expect(chart.locator('svg')).to_be_visible();assert 'NaN' not in chart.locator('svg').evaluate('e=>e.outerHTML');chart.locator('summary').click();assert chart.locator('tbody tr').count() in [30,31]
      if key=='water':
       cells=chart.locator('tbody tr').evaluate_all('es=>es.map(e=>[...e.querySelectorAll("td")].map(c=>Number(c.textContent.replaceAll(".","").replace(",","."))))')
       assert all(abs(c[1]-parity['a'][i])<=.0051 and abs(c[3]-parity['b'][i])<=.0051 for i,c in enumerate(cells)), 'UI/kern wijkt af'
      chart.locator('summary').click();fit(p)
     p.locator('#water-herstel').click();p.locator('#regio-vergelijk').select_option('sahara' if region!='sahara' else 'amazone');expect(p.locator('#water-vergelijk-grafiek svg')).to_be_visible()
     if region in ['canada','groenland']:
      p.locator('#water-seizoen').select_option('winter')
      panel=p.locator('#water-seizoensproef');panel.locator('summary').first.click();panel.locator('[data-dooischuif]').fill('30');expect(panel.locator('[data-dooibalans]')).to_contain_text('balans sluit')
      for key in ['sneeuw','smelt','afvoer','bodem']:panel.locator('[data-grafiekkeuze]').select_option(key);expect(panel.locator('svg')).to_be_visible()
     # Echte opdracht uitvoeren; meerkeuze beoordeelt de eigen tekst niet.
     p.locator('[data-tab=oefenen]').click();p.locator('#water-niveau').select_option('basis');p.locator('#water-volgende').click();p.locator('#water-volgende').click()
     task=p.evaluate('''async id=>{const {opdrachtenVoor}=await import('./didactiek/regionaal-onderzoek.js');return opdrachtenVoor(id).filter(v=>v.niveau==='basis')[2];}''',region)
     p.locator('#water-voorspel').select_option('lager');p.locator('#water-klaarzetten').click();p.locator('#water-schuif').fill(str(task['waarde']));p.locator('[name=water-verklaring][value=\"'+str(task['goed'])+'\"]').check();p.locator('#water-conclusie').fill('Ik vergelijk de berekende waarden; de beginvoorraad is een onderwijskeuze.');p.locator('#water-controleer').click();expect(p.locator('#water-opdrachtfeedback')).to_contain_text('Goed verklaard')
     if region=='amazone':p.locator('#water-opdrachten').screenshot(path=str(out/f'{engine}-opdracht-{width}.png'))
     p.goto(url+'wereld.html#regio='+region);ready(p);assert p.locator('#water-onderzoek').count()==0;fit(p)
     if region=='griekenland':p.locator('[data-seizoen=winter]').click();ready(p)
     assert not errors,errors;assert not http,http;assert not external,external
     rows.append(dict(engine=engine,browser=b.version,width=width,region=region,render_ms=round(elapsed),ok=True,parity_days=len(parity['a'])))
    except Exception as e:failures.append(dict(engine=engine,width=width,region=region,error=str(e),console=errors.copy(),http=http.copy()));print(failures[-1],flush=True)
    save();print(engine,width,region,'gecontroleerd',flush=True)
   try:
    p.goto(url+'wereld.html');expect(p.locator('#wereld-route')).to_be_visible();fit(p)
    p.goto(url+'index.html');p.wait_for_selector('#status');fit(p)
    p.goto(url+'index.html?proef=landschap');ready(p,'#scene');fit(p)
    p.goto(url+'wereld.html#regio=canada');ready(p);p.locator('#jaar-maand').fill('4');p.reload();ready(p);expect(p.locator('#jaar-maand')).to_have_value('4')
    rows.append(dict(engine=engine,width=width,route='atlas/normaal/landschap/canada-maand',ok=True));assert not errors,errors;assert not http,http
   except Exception as e:failures.append(dict(engine=engine,width=width,route='historisch',error=str(e)))
   ctx.close();print(engine,width,'gereed',flush=True)
  for bad in ["Storage.prototype.getItem=()=>{throw Error('geblokkeerd')};Storage.prototype.setItem=()=>{throw Error('vol')}","localStorage.setItem('weerlab_v1','{stuk')"]:
   ctx=b.new_context();ctx.add_init_script(bad);p=ctx.new_page()
   try:p.goto(url+'wereld.html?proef=waterbalans#regio=sahara');ready(p);p.locator('#water-schuif').fill('20');expect(p.locator('#water-waarde')).to_contain_text('20');rows.append(dict(engine=engine,route='opslagfout',ok=True))
   except Exception as e:failures.append(dict(engine=engine,route='opslagfout',error=str(e)))
   ctx.close()
  b.close()
if server:server.shutdown();server.server_close()
save(True);print('geslaagd',len(rows),'mislukt',len(failures),'niet beschikbaar',len(unavailable));raise SystemExit(bool(failures))
