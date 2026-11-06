"""Alle vijftien regionale opdrachten, inclusief rekencontrole en eigen conclusie."""
import functools,threading,shutil
from pathlib import Path
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from playwright.sync_api import sync_playwright,expect
ROOT=Path(__file__).resolve().parents[3]
class Handler(SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
server=ThreadingHTTPServer(('127.0.0.1',8793),functools.partial(Handler,directory=str(ROOT/'site')));threading.Thread(target=server.serve_forever,daemon=True).start()
BASE='http://127.0.0.1:8793/aardrijkskunde/weerlab/wereld.html'
def ready(p):p.wait_for_function("document.querySelector('#regio-scene')?.dataset.landschap==='klaar'",timeout=60000)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which('chromium'),args=['--no-sandbox'])
 for width in [390,768,1280]:
  ctx=b.new_context(viewport={'width':width,'height':1000},reduced_motion='reduce');p=ctx.new_page();errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
  for id in ['amazone','sahara','griekenland','canada','groenland']:
   p.goto(BASE+'?proef=waterbalans#regio='+id);ready(p)
   p.locator('[data-tab=oefenen]').click()
   tasks=p.evaluate("async id=>(await import('./didactiek/regionale-opdrachten.js')).REGIONALE_OPDRACHTEN[id]",id)
   for v in tasks:
    p.locator('#water-niveau').select_option(v['niveau']);p.locator('#water-volgende').click();p.locator('#water-volgende').click()
    p.locator('#water-voorspel').select_option('hoger');p.locator('#water-klaarzetten').click();p.locator('#water-schuif').fill(str(v['waarde']))
    if 'seizoen' in v:expect(p.locator('#water-seizoen')).to_have_value(v['seizoen'])
    if 'vergelijk' in v:expect(p.locator('#regio-vergelijk')).to_have_value(v['vergelijk']);expect(p.locator('#water-vergelijk-tabel')).to_be_visible()
    p.locator('[name=water-verklaring][value="'+str(v['goed'])+'"]').check()
    if v.get('reken'):
     p.locator('#water-berekening').fill('99999');p.locator('#water-controleer').click();expect(p.locator('#water-opdrachtfeedback')).to_contain_text('Bereken eerst')
     number=p.evaluate('''async ({id,v})=>{const {berekenOnderzoek,herstelOnderzoek}=await import('./regionaal-onderzoek.js');const {uitkomstOpdracht}=await import('./didactiek/regionaal-onderzoek.js');const s=herstelOnderzoek(id,{seizoen:v.seizoen,variabele:v.variabele,waarde:v.waarde});let r=berekenOnderzoek(id,s);if(v.vergelijk)r={standaard:berekenOnderzoek(v.vergelijk,herstelOnderzoek(v.vergelijk)).standaard,gewijzigd:r.gewijzigd};return Math.round(uitkomstOpdracht(r,v).verschil);}''',{'id':id,'v':v})
     p.locator('#water-berekening').fill(str(number))
    p.locator('#water-conclusie').fill('Ik vergelijk twee waarden en verklaar het verschil. <b>Dit is tekst.</b>')
    p.locator('#water-controleer').click();expect(p.locator('#water-opdrachtfeedback')).to_contain_text('Goed verklaard')
    if v.get('vergelijk'):
     p.locator('#water-rechts-schuif').fill('1');p.locator('#water-controleer').click();expect(p.locator('#water-opdrachtfeedback')).to_contain_text('Herstel de standaard Sahara');p.locator('#water-rechts-herstel').click();p.locator('#water-controleer').click();expect(p.locator('#water-opdrachtfeedback')).to_contain_text('Goed verklaard')
   p.reload();ready(p);expect(p.locator('#water-conclusie')).to_have_value('Ik vergelijk twee waarden en verklaar het verschil. <b>Dit is tekst.</b>')
   assert p.locator('#water-conclusie b').count()==0;assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
  assert not errors,errors;ctx.close();print(width,'15 regionale opdrachten geslaagd',flush=True)
 b.close()
server.shutdown();server.server_close()
