"""Volledige HTTP-acceptatie met Chromium; geen skips bij ontbrekende browser."""
import json, os, shutil
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from datetime import datetime, timezone
from playwright.sync_api import sync_playwright
ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT/'bronnen/buffers/controle/bloed-acceptatie'

def main():
 OUT.mkdir(parents=True, exist_ok=True)
 server = ThreadingHTTPServer(('127.0.0.1', 0), partial(SimpleHTTPRequestHandler, directory=str(ROOT/'site')))
 Thread(target=server.serve_forever, daemon=True).start()
 base = f'http://127.0.0.1:{server.server_port}'
 results=[]
 try:
  with sync_playwright() as p:
   options={'headless':True,'args':['--no-sandbox']}
   executable=os.environ.get('PLAYWRIGHT_CHROMIUM_EXECUTABLE') or shutil.which('chromium')
   if executable: options['executable_path']=executable
   browser=p.chromium.launch(**options)
   for name,w,h in [('desktop',1365,850),('tablet',768,1024),('mobiel',390,844)]:
    context=browser.new_context(viewport={'width':w,'height':h},locale='nl-NL',reduced_motion='reduce')
    page=context.new_page(); errors=[]; missing=[]; external=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.on('console',lambda m:errors.append(m.text) if m.type=='error' else None)
    page.on('response',lambda r:missing.append(r.url) if r.status>=400 else None)
    page.on('request',lambda r:external.append(r.url) if not r.url.startswith((base,'data:','blob:','about:')) else None)
    def check(label,condition):
     assert condition, (name,label)
     results.append(f'{name}: {label}')
    def shot(label,locator=None):
     if name!='tablet':
      if locator: page.locator(locator).screenshot(path=str(OUT/f'{name}-{label}.png'))
      else: page.screenshot(path=str(OUT/f'{name}-{label}.png'),full_page=True)
    def range_value(id,value):
     page.locator('#'+id).evaluate('(e,v)=>{e.value=v;e.dispatchEvent(new Event("input",{bubbles:true}))}',str(value))
    page.goto(base+'/scheikunde/buffers/bloed.html',wait_until='networkidle')
    check('begin pH en vakopmaak','7,40' in page.locator('#waarden').inner_text() and page.locator('body').get_attribute('data-vak')=='scheikunde')
    shot('begin')
    initial=page.locator('#zuurgraadGrafiek circle').get_attribute('cy')
    range_value('co2',15)
    check('CO₂, pH, concentraties en bewegende grafiekmarker','6,27' in page.locator('#waarden').inner_text() and initial!=page.locator('#zuurgraadGrafiek circle').get_attribute('cy') and 'mmol/L' in page.locator('#waarden').inner_text())
    check('Q onmiddellijk lager; nieuw evenwicht en constante Kz', '0,074' in page.locator('#verstoringStatus').inner_text() and '1,000' in page.locator('#verstoringStatus').inner_text())
    page.locator('[data-grafiek="conc"]').click()
    check('grafieken met numerieke assen',page.locator('#concentratieGrafiek text').count()>=10)
    shot('extra-co2');shot('ph-grafiek','#zuurgraadGrafiek');shot('concentratiegrafiek','#concentratieGrafiek')
    page.locator('#spier').click()
    check('actieve spieren',page.locator('#pO2').input_value()=='40' and page.locator('#hbPh').input_value()=='710')
    page.locator('#long').click()
    check('longen',page.locator('#pO2').input_value()=='100' and page.locator('#co2').input_value()=='0')
    range_value('pO2',40);before=page.locator('#verzadigingWaarde').inner_text();curve=page.locator('#hbGrafiek path').last.get_attribute('d');kz=page.locator('#kzStatus').inner_text()
    range_value('hbPh',710)
    check('Bohr-effect wijzigt curve en verzadiging, niet Kz',before!=page.locator('#verzadigingWaarde').inner_text() and curve!=page.locator('#hbGrafiek path').last.get_attribute('d') and kz==page.locator('#kzStatus').inner_text())
    shot('zuurstofcurve','#hbGrafiek')
    page.locator('[data-tab="oefenen"]').click()
    for i in range(5):
     check(f'oefenstap {i+1} vergrendeld',page.locator('#leerpadVerder').is_disabled())
     page.locator('#leerpadOpties button[data-i="1"]').click()
     check(f'oefenstap {i+1} fout antwoord',page.locator('#leerpadVerder').is_disabled() and 'Nog niet juist' in page.locator('#leerpadFeedback').inner_text())
     page.locator('#leerpadHint').click()
     check(f'oefenstap {i+1} hint',bool(page.locator('#leerpadFeedback').inner_text()))
     page.locator('#leerpadOpties button[data-i="0"]').focus();page.keyboard.press('Enter')
     check(f'oefenstap {i+1} goed en feedback',page.locator('#leerpadVerder').is_enabled() and 'Goed.' in page.locator('#leerpadFeedback').inner_text())
     if i==4:shot('oefenen', 'section.panel:last-of-type')
     page.locator('#leerpadVerder').focus();page.keyboard.press('Space')
    check('oefenroute opnieuw','Stap 1 van 5' in page.locator('#leerpadVoortgang').inner_text())
    page.locator('.antwoord[data-goed="0"]').first.click();check('voorspelvraag fout','Niet juist' in page.locator('#feedback').inner_text())
    page.locator('#hint').click();check('voorspelhint','K′z' in page.locator('#feedback').inner_text())
    page.locator('.antwoord[data-goed="1"]').click();check('voorspelvraag goed','Juist' in page.locator('#feedback').inner_text())
    page.locator('[data-tab="proberen"]').click()
    page.locator('#reset').focus();page.keyboard.press('Enter')
    check('reset',page.locator('#co2').input_value()=='0' and page.locator('#pO2').input_value()=='80' and page.locator('#hbPh').input_value()=='740')
    page.locator('#co2').focus();page.keyboard.press('ArrowRight');check('toetsenbord schuifregelaar',page.locator('#co2').input_value()=='0.5')
    check('geen horizontale scroll',page.evaluate('document.documentElement.scrollWidth<=innerWidth'))
    page.locator('a[href="./"]').click();page.wait_for_url('**/scheikunde/buffers/')
    check('terug naar bestaande Buffers',page.locator('h1').inner_text().startswith('Buffers'))
    check('geen JS-fouten, ontbrekende bestanden of externe aanvragen',not errors and not missing and not external)
    context.close()
   browser.close()
   (OUT/'chromium.json').write_text(json.dumps({'passed':True,'utc':datetime.now(timezone.utc).isoformat(),'browser':browser.version,'checks':results},ensure_ascii=False,indent=2)+'\n')
   print('\n'.join(results));print(f'{len(results)} controles geslaagd; 0 mislukt; 0 skipped')
 finally:
  server.shutdown();server.server_close()
if __name__=='__main__':main()
