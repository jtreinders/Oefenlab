#!/usr/bin/env python3
"""Volledige Amfolyten-acceptatie via HTTP; optioneel CHROMIUM_EXECUTABLE instellen."""
import json,os,re
from pathlib import Path
from playwright.sync_api import sync_playwright,expect
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from functools import partial
from threading import Thread
ROOT=Path(__file__).resolve().parents[2]
OUT=ROOT/'bronnen/amfolyten/controle'
class Stil(SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
 def guess_type(self,path):
  return 'application/octet-stream' if path.endswith('.mjs') else super().guess_type(path)

def run():
 OUT.mkdir(parents=True,exist_ok=True)
 server=ThreadingHTTPServer(('127.0.0.1',0),partial(Stil,directory=str(ROOT/'site')))
 Thread(target=server.serve_forever,daemon=True).start()
 base=f'http://127.0.0.1:{server.server_port}'
 results=[]
 try:
  with sync_playwright() as p:
   exe=os.environ.get('CHROMIUM_EXECUTABLE')
   browser=p.chromium.launch(**({'executable_path':exe,'args':['--headless=new']} if exe else {}))
   for label,width,height in [('desktop',1440,900),('tablet',820,1180),('mobiel',390,844)]:
    context=browser.new_context(viewport={'width':width,'height':height},locale='nl-NL')
    page=context.new_page();errors=[];external=[];missing=[]
    page.on('pageerror',lambda err:errors.append(str(err)))
    page.on('console',lambda msg:errors.append(msg.text) if msg.type=='error' else None)
    page.on('request',lambda req:external.append(req.url) if not req.url.startswith((base,'data:','blob:')) else None)
    page.on('response',lambda res:missing.append(res.url) if res.status>=400 else None)
    page.goto(base+'/scheikunde/amfolyten/',wait_until='networkidle')
    expect(page.locator('#rekenVraag')).not_to_be_empty()
    expect(page.locator('#casusNaam')).not_to_be_empty()
    for tab,section in [('Oefenen','oefenen'),('Vrij proberen','proberen'),('Uitleg','uitleg')]:
     page.get_by_role('tab',name=tab,exact=True).click()
     expect(page.locator('#'+section)).to_be_visible()
     assert page.evaluate('document.documentElement.scrollWidth')<=width
     page.screenshot(path=str(OUT/f'{label}-{section}.png'),full_page=True)
    # Tabpijlen, Home, End, Enter en spatie.
    tab=page.get_by_role('tab',name='Uitleg',exact=True);tab.focus();page.keyboard.press('Home')
    expect(page.get_by_role('tab',name='Vrij proberen',exact=True)).to_be_focused()
    page.keyboard.press('ArrowRight');expect(page.locator('#uitleg')).to_be_visible()
    page.keyboard.press('End');expect(page.locator('#oefenen')).to_be_visible()
    page.keyboard.press('ArrowLeft');expect(page.locator('#uitleg')).to_be_visible()
    page.get_by_role('tab',name='Oefenen',exact=True).click()
    # Leerpad: zes stappen in beeld; één volledige ronde (eerste vraag fout, daarna goed) en één beheerste ronde.
    expect(page.locator('#leerpad .path li')).to_have_count(6)
    def ronde(stap,eerste_fout):
     page.locator(f'[data-start={stap}]').click()
     for i in range(6):
      q=page.evaluate('window.__amfolytLeerpad.vraag()')
      fout=eerste_fout and i==0
      if q['soort']=='keuze':
       page.locator('#leerpad [data-k]').nth((q['goed']+1)%len(q['opties']) if fout else q['goed']).click()
      else:
       page.locator('#lpIn').fill('1' if fout else f"{q['antwoord']:.6g}".replace('.',','));page.locator('#lpIn').press('Enter')
      expect(page.locator('#lpFb')).to_contain_text('✗' if fout else '✓')
      page.locator('#lpVerder').click()
     expect(page.locator('#leerpad h3')).to_contain_text(('5' if eerste_fout else '6')+' van 6')
     page.locator('#lpTerug').click()
    ronde('herken',True);ronde('rekenen',False)
    expect(page.locator('#leerpad [data-start=rekenen]').locator('xpath=../..')).to_have_class(re.compile('mastered'))
    page.reload(wait_until='networkidle');expect(page.locator('#leerpad .mastered')).to_have_count(2)
    # Het volledige rekenleerpad: iedere stap moet door de echte UI.
    tasks=page.evaluate("async()=>{const m=await import('./rekenen.js');return Array.from({length:6},(_,i)=>m.maakOpgave(i))}")
    for i,task in enumerate(tasks):
     for j,step in enumerate(task['stappen']):
      field=page.locator('#rekenInvoer');field.fill('');page.locator('#rekenCheck').click()
      expect(page.locator('#rekenVolgende')).to_be_disabled()
      field.fill('0x10');field.press('Enter');expect(page.locator('#rekenFeedback')).to_contain_text('✗')
      page.locator('#rekenHint').click();expect(page.locator('#rekenFeedback')).to_contain_text('!')
      field.fill(str(step['antwoord']).replace('.',','));field.press('Enter')
      expect(page.locator('#rekenVolgende')).to_be_enabled()
      if i==0:
       page.reload(wait_until='networkidle');expect(page.locator('#rekenVolgende')).to_be_enabled()
      page.locator('#rekenVolgende').focus();page.keyboard.press('Space')
    # Alle 12 casusstappen, ook na herladen en met een fout antwoord.
    cases=page.evaluate("async()=> (await import('./casussen.js')).CASUSSEN")
    for i,case in enumerate(cases):
     for j,step in enumerate(case['stappen']):
      expect(page.locator('#casusVerder')).to_be_disabled()
      if step['type']=='keuze':
       page.locator('#casusAntwoord button').nth((step['goed']+1)%len(step['opties'])).click()
       expect(page.locator('#casusFeedback')).to_contain_text('✗')
       page.locator('#casusAntwoord button').nth(step['goed']).click()
      else:
       page.locator('#casusNumeriek').fill('geen getal');page.locator('#casusNumeriek').press('Enter')
       expect(page.locator('#casusFeedback')).to_contain_text('✗')
       page.locator('#casusNumeriek').fill(str(step['antwoord']).replace('.',','));page.locator('#casusNumeriek').press('Enter')
      expect(page.locator('#casusVerder')).to_be_enabled()
      if i==0 and j==0:
       page.reload(wait_until='networkidle');expect(page.locator('#casusVerder')).to_be_enabled()
      page.locator('#casusVerder').click()
    page.get_by_role('tab',name='Vrij proberen',exact=True).click()
    for system in ['fosfaat','carbonaat']:
     page.locator('#stelsel').select_option(system)
     for ph in [0,7.21,14]:
      page.locator('#ph').fill(str(ph));expect(page.locator('#fracties tr')).to_have_count(4 if system=='fosfaat' else 3)
     page.locator('#phLaag').click();expect(page.locator('#phGetal')).to_have_text('13,50')
     page.locator('#reset').click();expect(page.locator('#phGetal')).to_have_text('7,00')
    for value in ['', '0', '-1', '1.1']:
     page.locator('#bereidC').fill(value);page.locator('#berekenBereid').click();expect(page.locator('#bereidResult')).to_contain_text('Vul een concentratie')
    page.locator('#bereidC').fill('0.1');page.locator('#berekenBereid').click();expect(page.locator('#bereidResult')).to_contain_text('4,70')
    contexts=page.evaluate("async()=> (await import('./fosfaat-model.js')).fosfaatContexten()")
    for i,case in enumerate(contexts):
     for j,step in enumerate(case['stappen']):
      expect(page.locator('#contextVolgende')).to_be_disabled()
      page.locator('#contextInvoer').fill('0');page.locator('#contextControle').click();expect(page.locator('#contextFeedback')).to_contain_text('✗')
      page.locator('#contextInvoer').fill(str(step['antwoord']));page.locator('#contextControle').click();expect(page.locator('#contextVolgende')).to_be_enabled()
      if i==0 and j==0:
       page.reload(wait_until='networkidle');page.get_by_role('tab',name='Vrij proberen',exact=True).click();expect(page.locator('#contextVolgende')).to_be_enabled()
      page.locator('#contextVolgende').click()
    # Vier animaties: start, echte tussenstand, pauze, eindtoestand en reset.
    for system in ['fosfaat','carbonaat']:
     for role in ['acid','base']:
      page.locator('#animStelsel').select_option(system);page.locator('#animRol').select_option(role)
      panel=page.locator('#protonPanel');panel.screenshot(path=str(OUT/f'{label}-{system}-{role}-start.png'))
      expect(page.locator('#animReactie')).to_contain_text('H₃O⁺' if role=='acid' else 'OH⁻')
      page.locator('#animPlay').click();page.wait_for_timeout(700);page.locator('#animPlay').click()
      expect(page.locator('#animPlay')).to_have_text('Speel af')
      frozen=page.locator('#animCanvas').inner_html();page.wait_for_timeout(150);assert page.locator('#animCanvas').inner_html()==frozen
      panel.screenshot(path=str(OUT/f'{label}-{system}-{role}-pauze.png'))
      page.locator('#animPlay').click();expect(page.locator('#animCanvas')).to_contain_text('Producten van protonoverdracht',timeout=10000)
      expect(page.locator('#animCanvas circle')).to_have_count(0)
      panel.screenshot(path=str(OUT/f'{label}-{system}-{role}-eind.png'))
      page.locator('#animReset').click();expect(page.locator('#animCanvas circle')).to_have_count(1)
    page.locator('#animPlay').click();page.get_by_role('tab',name='Uitleg',exact=True).click();expect(page.locator('#animPlay')).to_have_text('Speel af')
    page.emulate_media(reduced_motion='reduce');page.get_by_role('tab',name='Vrij proberen',exact=True).click();page.locator('#animPlay').click()
    expect(page.locator('#animCanvas')).to_contain_text('Producten van protonoverdracht')
    link=page.get_by_role('link',name='Terug naar Scheikunde');expect(link).to_have_attribute('href',base+'/index.html#vak-scheikunde')
    assert not errors,errors
    assert not external,external
    assert not missing,missing
    results.append({'mjs_mime':'application/octet-stream; app werkt via .js','formaat':label,'breedte':width,'consolefouten':errors,'extern':external,'ontbrekend':missing,'status':'geslaagd'})
    context.close()
   # Opslagbeperkingen en beschadigde data mogen geen oefenpad blokkeren.
   for mode in ['geblokkeerd','beschadigd']:
    context=browser.new_context();page=context.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
    page.add_init_script("Object.defineProperty(window,'localStorage',{get(){throw new DOMException('blocked','SecurityError')}})" if mode=='geblokkeerd' else "for(const key of ['rekenen','casussen','contexten','begrip'])localStorage.setItem('amfolyten_'+key,'{ kapot')")
    page.goto(base+'/scheikunde/amfolyten/#oefenen',wait_until='networkidle');page.locator('#rekenInvoer').fill('3,98e-6');page.locator('#rekenCheck').click();expect(page.locator('#rekenVolgende')).to_be_enabled();assert not errors,errors;context.close()
   (OUT/'browser.json').write_text(json.dumps({'browser':browser.version,'resultaten':results,'opslag':'geblokkeerd en beschadigd geslaagd'},indent=2)+'\n')
   browser.close()
 finally:
  server.shutdown();server.server_close()
if __name__=='__main__':
 run();print('Chromium: drie schermformaten, alle oefenstappen, invoer, opslag, toetsenbord, netwerk en vier animaties geslaagd')
