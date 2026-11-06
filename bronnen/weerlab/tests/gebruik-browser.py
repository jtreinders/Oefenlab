"""Werkvormen, vrije invoer, toetsenbord, reduced motion en mobiele doelen."""
import functools,threading,shutil,os,json
from pathlib import Path
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from playwright.sync_api import sync_playwright,expect
ROOT=Path(__file__).resolve().parents[3];OUT=Path(os.environ.get('WEERLAB_A4D_OUT','/tmp/weerlab-a4d'));OUT.mkdir(parents=True,exist_ok=True)
class Handler(SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
server=ThreadingHTTPServer(('127.0.0.1',8794),functools.partial(Handler,directory=str(ROOT/'site')));threading.Thread(target=server.serve_forever,daemon=True).start()
BASE='http://127.0.0.1:8794/aardrijkskunde/weerlab/wereld.html';rows=[]
def ready(p):p.wait_for_function("document.querySelector('#regio-scene')?.dataset.landschap==='klaar'",timeout=60000)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which('chromium'),args=['--no-sandbox'])
 for width in [390,768,1280]:
  ctx=b.new_context(viewport={'width':width,'height':1000},reduced_motion='reduce');p=ctx.new_page();errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
  p.goto(BASE+'?proef=waterbalans#regio=amazone');ready(p)
  expect(p.locator('[data-tab=vrij]')).to_have_attribute('aria-pressed','true');expect(p.locator('#water-opdrachten')).to_be_hidden()
  p.locator('#water-eigenvraag').fill('Wat verandert bij minder vegetatie? <b>eigen tekst</b>');p.locator('#water-vrijeconclusie').fill('Mijn conclusie gebruikt twee uitkomsten en een modelgrens.')
  p.locator('#water-variabele').select_option('vegetatie');p.locator('#water-schuif').fill('20');p.locator('#water-grafiek [data-grafiekkeuze]').select_option('afvoer')
  p.locator('#regio-scene [data-regiolagen]').evaluate('e=>window.land=e')
  for tab in ['uitleg','oefenen','vrij']:
   p.locator('[data-tab='+tab+']').click();assert p.url.endswith('#regio=amazone');expect(p.locator('#water-schuif')).to_have_value('20')
   assert p.evaluate("window.land===document.querySelector('#regio-scene [data-regiolagen]')")
  p.locator('[data-tab=oefenen]').click();p.locator('#water-conclusie').fill('Mijn bewaarde verklaring.');p.locator('[data-tab=vrij]').click()
  p.reload();ready(p);expect(p.locator('#water-eigenvraag')).to_have_value('Wat verandert bij minder vegetatie? <b>eigen tekst</b>');expect(p.locator('#water-grafiek [data-grafiekkeuze]')).to_have_value('afvoer')
  p.locator('[data-tab=oefenen]').click();expect(p.locator('#water-conclusie')).to_have_value('Mijn bewaarde verklaring.')
  p.locator('#water-schuif').focus();p.keyboard.press('ArrowRight');expect(p.locator('#water-schuif')).to_have_value('21')
  assert p.locator('#water-schuif').evaluate("e=>getComputedStyle(e).outlineWidth")=='3px'
  controls=p.locator('#water-onderzoek :is(button,select,input[type=range],textarea)').evaluate_all("es=>es.filter(e=>e.getClientRects().length).map(e=>({name:e.id||e.getAttribute('data-grafiekkeuze'),height:e.getBoundingClientRect().height,label:e.getAttribute('aria-label')||[...e.labels||[]].map(l=>l.textContent).join('')}))")
  assert all(e['height']>=43 for e in controls),controls
  assert all(e['label'] for e in controls if e['name'] not in ['water-herstel','water-pauze','water-klaarzetten','water-controleer','water-hint','water-volgende']),controls
  assert p.locator('.water-stroom').first.evaluate("e=>getComputedStyle(e).animationName")=='none'
  contrast=p.evaluate(r"""()=>{const lum=rgb=>{const c=rgb.slice(0,3).map(x=>{const v=x/255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4;});return .2126*c[0]+.7152*c[1]+.0722*c[2];};const rgb=s=>s.match(/[\d.]+/g).map(Number);return ['#water-feedback','#water-controleer','#water-grafiek figcaption'].map(q=>{const e=document.querySelector(q),fg=rgb(getComputedStyle(e).color);let n=e,bg=[255,255,255];while(n){const c=rgb(getComputedStyle(n).backgroundColor);if(c.length===3||c[3]===1){bg=c;break;}n=n.parentElement;}const a=lum(fg),b=lum(bg);return {q,ratio:(Math.max(a,b)+.05)/(Math.min(a,b)+.05)};});}""")
  assert all(c['ratio']>=4.5 for c in contrast),contrast
  assert p.locator('#water-grafiek svg').get_attribute('aria-label');assert p.locator('#water-feedback').get_attribute('role')=='status'
  p.locator('#water-pauze').click();p.emulate_media(reduced_motion='no-preference');p.wait_for_function("getComputedStyle(document.querySelector('.water-stroom')).animationPlayState==='paused'")
  p.locator('#water-pauze').click();p.wait_for_function("getComputedStyle(document.querySelector('.water-stroom')).animationPlayState==='running'");p.emulate_media(reduced_motion='reduce')
  assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
  # Bewijsbeelden gebruiken een voltooide echte opdracht en berekende waarden.
  p.locator('#water-niveau').select_option('basis');p.locator('#water-volgende').click();p.locator('#water-volgende').click()
  p.locator('#water-voorspel').select_option('lager');p.locator('#water-klaarzetten').click();p.locator('#water-schuif').fill('0');p.locator('[name=water-verklaring][value="0"]').check()
  conclusie=p.evaluate("""async()=>{const {berekenOnderzoek,herstelOnderzoek}=await import('./regionaal-onderzoek.js');const r=berekenOnderzoek('amazone',herstelOnderzoek('amazone',{variabele:'vegetatie',waarde:0}));return `Bij 0% vegetatie is de afvoer ${Math.round(r.gewijzigd.totaal.afvoer)} mm, bij 90% ${Math.round(r.standaard.totaal.afvoer)} mm. Minder transpiratie laat hier meer water over voor opslag en afvoer. Dit model berekent geen bos-regenfeedback.`;}""")
  p.locator('#water-conclusie').fill(conclusie);p.locator('#water-controleer').click();expect(p.locator('#water-opdrachtfeedback')).to_contain_text('Goed verklaard')
  p.locator('#water-conclusie').evaluate('e=>e.scrollTop=0');p.locator('#water-opdrachten').screenshot(path=str(OUT/f'opdrachten-{width}.png'))
  p.locator('[data-tab=vrij]').click();p.locator('#water-eigenvraag').fill('Wat gebeurt er met de afvoer als de vegetatiebedekking afneemt?');p.locator('#water-vrijeconclusie').fill(conclusie);p.locator('#water-vrijeconclusie').evaluate('e=>e.scrollTop=0');p.locator('#water-vrij').screenshot(path=str(OUT/f'vrij-{width}.png'));p.locator('.atlas-landschap').screenshot(path=str(OUT/f'landschap-{width}.png'));p.locator('#water-grafiek').screenshot(path=str(OUT/f'grafiek-{width}.png'))
  assert not errors,errors;rows.append({'width':width,'controls':len(controls),'ok':True});ctx.close();print(width,'werkvormen en toegankelijkheid geslaagd',flush=True)
 b.close()
server.shutdown();server.server_close();(OUT/'gebruik.json').write_text(json.dumps(rows,indent=2)+'\n')
