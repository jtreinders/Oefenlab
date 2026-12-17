"""Echte HTTP-browsertest. Start eerst een server op site/:8766.
PLAYWRIGHT_CHROMIUM_EXECUTABLE=/usr/bin/chromium python3 bronnen/buffers/browser.py
"""
import json, math, os
from pathlib import Path
from datetime import datetime, timezone
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parent
OUT=ROOT/'controle'
BASE=os.environ.get('BASE_URL','http://127.0.0.1:8766')
URL=BASE+'/scheikunde/buffers/'
checks=[]

def start(page, blok):
    """Open in Oefenen één onderdeel via de lijst (sinds de leerpad-opbouw)."""
    if page.locator('#oefenterug').is_visible():
        page.locator('#naar-oefenlijst').click()
    page.locator(f'#oefenlijst [data-start="{blok}"] button').click()

def record(name):
    checks.append(name)
    print('OK',name,flush=True)

def close(a,b,tol=1e-4):
    assert abs(a-b)<=tol,(a,b)

def number(s):
    return float(s.replace(',','.'))

with sync_playwright() as p:
    args={'args':['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader']}
    if os.environ.get('PLAYWRIGHT_CHROMIUM_EXECUTABLE'):
        args['executable_path']=os.environ['PLAYWRIGHT_CHROMIUM_EXECUTABLE']
    browser=p.chromium.launch(**args)
    for label,w,h in [('desktop',1365,850),('mobiel',390,844),('tablet',768,1024)]:
        context=browser.new_context(viewport={'width':w,'height':h},locale='nl-NL',reduced_motion='reduce')
        context.add_init_script('Math.random=()=>0.1')
        page=context.new_page()
        errors=[];missing=[];external=[];console=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.on('console',lambda m:console.append(m.text) if m.type=='error' else None)
        page.on('response',lambda r:missing.append(r.url) if r.status>=400 else None)
        page.on('request',lambda r:external.append(r.url) if not r.url.startswith((BASE,'data:','blob:','about:')) else None)
        page.goto(URL,wait_until='networkidle')
        page.wait_for_timeout(2200)
        assert page.evaluate('window.__labStarted === true')
        assert page.locator('#lab-start-fout').count()==0
        assert page.locator('[data-tab=proberen]').get_attribute('aria-selected')=='true'  # begint op Vrij proberen
        page.locator('[data-tab=uitleg]').click()
        assert page.locator('#stappen-teller').inner_text()=='Stap 1 van 7'
        assert page.locator('body').get_attribute('data-vak')=='scheikunde'
        assert 'Atkinson' in page.locator('body').evaluate('(e)=>getComputedStyle(e).fontFamily')
        # Keyboard activates views and reaches all seven explanation steps.
        for i in range(6):
            page.locator('#volgende').focus();page.keyboard.press('Enter')
            assert f'Stap {i+2} van 7'==page.locator('#stappen-teller').inner_text()
        assert page.locator('#volgende').is_disabled()
        page.locator('#vorige').click()
        assert 'Stap 6' in page.locator('#stappen-teller').inner_text()
        for tab,view in [('oefenen','oefenkeuze'),('proberen','proberen'),('uitleg','uitleg')]:
            page.locator(f'[data-tab={tab}]').focus();page.keyboard.press('Space')
            assert page.locator('#'+view).is_visible()
            assert page.locator(f'[data-tab={tab}]').get_attribute('aria-selected')=='true'
            assert page.evaluate('document.documentElement.scrollWidth')<=w
            if label!='tablet':
                page.screenshot(path=str(OUT/f'{label}-{tab}.png'),full_page=True)
        record(f'{label}: drie hoofdonderdelen, screenshots, toetsenbord, uitleg, breedte en lokaal lettertype')
        page.locator('[data-tab=oefenen]').click()
        # Elk oorspronkelijk onderdeel is via de lijst in Oefenen te openen.
        assert page.locator('#oefenkeuze').is_visible()
        for id in ['oude-casus','redeneerblok','combi-blok','vrije-chemie','examenblok','oefenen']:
            start(page,id);assert page.locator('#'+id).is_visible()
        for level in [1,2,3]:
            page.locator('#niveau').select_option(str(level))
            for selection in ([.01,.26,.51,.76] if level==1 else [.01,.21,.41,.61,.81,.99] if level==2 else [(i+.1)/10 for i in range(10)]):
                page.evaluate('(x)=>Math.random=()=>x',selection)
                page.locator('#nieuwe-vraag').click()
                q=page.evaluate("async ([level,x])=>(await import('./rekenleerpad.js')).makeQuestion(level,()=>x)",[level,selection])
                assert page.locator('#vraagtekst').inner_text()==q['question']
                page.locator('#antwoord').fill('ongeldig');page.locator('#controleer').click()
                assert 'geldig getal' in page.locator('#oefen-feedback').inner_text()
                for _ in q['steps']:page.locator('#hint').click()
                assert q['steps'][-1][1] in page.locator('#hulpstappen').inner_text()
                page.locator('#antwoord').fill(str(q['answer']).replace('.',','));page.locator('#controleer').click()
                assert 'Correct' in page.locator('#oefen-feedback').inner_text()
                assert page.locator('#controleer').is_disabled()
        record(f'{label}: generator op alle drie niveaus, tien vaardigheidstypen, onjuiste invoer, hints en antwoordcontrole')
        page.evaluate('Math.random=()=>.1')
        start(page,'oude-casus')
        cases=page.evaluate("async ()=>(await import('./verdieping.js')).cases")
        for i,c in enumerate(cases):
            page.locator('#casus').select_option(str(i))
            for s in c['steps']:
                page.locator('#casus-hint').click()
                page.locator('#casus-input').fill(str(s['answer']))
                page.locator('#casus-check').click()
                assert 'Correct' in page.locator('#casus-feedback').inner_text()
                page.locator('#casus-next').click()
            assert 'afgerond' in page.locator('#casus-done').inner_text()
        record(f'{label}: alle vier contexten en dertien tussenstappen voltooid')
        start(page,'redeneerblok')
        page.locator('#reden-opties button:not([data-i="0"])').first.click()  # antwoord 0 is in de bank altijd goed
        assert 'Niet correct' in page.locator('#reden-feedback').inner_text()
        page.locator('#reden-opties button[data-i="0"]').click();page.locator('#reden-volgende').click();page.locator('#reden-opties button[data-i="0"]').click()
        assert 'Correct.' in page.locator('#reden-feedback').inner_text()
        start(page,'combi-blok')
        page.locator('#combi-nieuw').click()
        combined=page.evaluate("async ()=>(await import('./gecombineerde-casus.js')).makeCombinedCase(()=>.1)")
        page.locator('#combi-controleer').click()
        assert page.locator('#combi-volgende').is_disabled()
        for s in combined['checks']:
            if s['type']=='choice':page.locator(f"#combi-opties button[data-i='{s['correct']}']").click()
            else:page.locator('#combi-antwoord').fill(str(s['answer']))
            page.locator('#combi-controleer').click()
            assert 'Correct.' in page.locator('#combi-feedback').inner_text()
            page.locator('#combi-volgende').click()
        assert '7 van 7' in page.locator('#combi-voortgang').inner_text()
        start(page,'vrije-chemie')
        page.locator('#vrij-reactie').fill(combined['equation'])
        page.locator('#vrij-uitleg').fill('De basevorm neemt een proton op; de pH daalt beperkt.')
        page.locator('#vrij-bekijk').click();assert page.locator('#vrij-model').is_visible()
        page.locator('#vrij-nieuw').click();assert page.locator('#vrij-reactie').input_value()==''
        record(f'{label}: redeneervragen, zeven samengestelde stappen en open reactievergelijking/verklaring')
        # Six first-time correct answers advance two levels; original bug advanced again at #4.
        start(page,'examenblok')
        exam=page.evaluate("async ()=>(await import('./examenopgaven.js')).maakExamenopgave(()=>.1)")
        for i in range(6):
            for j,s in enumerate(exam['steps']):page.locator(f'#exam-in-{j}').fill(str(s['answer']))
            page.locator('#exam-check').click();assert 'Correct:' in page.locator('#exam-feedback').inner_text()
            page.locator('#exam-next').click()
            expected=1 if i<2 else 2 if i<5 else 3
            assert f'Hulpniveau {expected}/3' in page.locator('#exam-status').inner_text()
        assert page.locator('#exam-stappen input').count()==1
        # Failed first attempt lowers support after solving.
        page.locator('#exam-in-0').fill('99');page.locator('#exam-check').click()
        page.locator('#exam-in-0').fill(str(exam['answer']));page.locator('#exam-check').click();page.locator('#exam-next').click()
        assert 'Hulpniveau 2/3' in page.locator('#exam-status').inner_text()
        page.reload(wait_until='networkidle');page.locator('[data-tab=oefenen]').click()
        start(page,'examenblok')
        assert 'Hulpniveau 2/3' in page.locator('#exam-status').inner_text()
        assert '0 goed van 0' not in page.locator('#vraagnummer').inner_text()
        record(f'{label}: adaptieve niveaus omhoog/omlaag, zelfstandige eindopgave en voortgang na herladen')
        page.locator('[data-tab=proberen]').click()
        pair_ids=page.locator('#paar option').evaluate_all('(els)=>els.map(e=>e.value)')
        assert len(pair_ids)==8
        for pair in pair_ids:
            page.locator('#paar').select_option(pair)
            before=number(page.locator('#ph').inner_text())
            ref=page.evaluate("async pair=>(await import('./buffer-engine.js')).evaluate((await import('./buffer-engine.js')).createBuffer({pair}))",pair)
            close(before,ref['pH'],.0051)  # het lab toont twee decimalen
            assert 'overige evenwichten ontbreken' not in page.locator('#live-formule').inner_text()
            assert page.locator('#structuur title').count()==1
            assert len(page.locator('#structuur-noot').inner_text())>40
            assert 'OH⁻' in page.locator('#deeltjes-legenda').text_content()
            assert 'mmol' in page.locator('#deeltjes-telling').inner_text()
            page.locator('#voorspelling').select_option('down');page.locator('#zuur').click()
            assert number(page.locator('#ph').inner_text())<before
            assert 'past bij' in page.locator('#experiment-feedback').inner_text() or abs(number(page.locator('#ph').inner_text())-before)<.01
            page.evaluate("()=>{for(let i=0;i<25;i++)document.getElementById('zuur').click()}")
            assert 'uitgeput' in page.locator('#modelstatus').inner_text()
            assert number(page.locator('#ph').inner_text())<before
            assert 'NaN' not in page.locator('#live-formule').inner_text()
            page.locator('#reset').click();close(number(page.locator('#ph').inner_text()),before)
            page.locator('#base').click();assert number(page.locator('#ph').inner_text())>before
            graph_ph=float(page.locator('#phgrafiek [data-marker=pH]').get_attribute('data-value'))
            close(graph_ph,number(page.locator('#ph').inner_text()),.0051)
            assert page.locator('#phgrafiek [data-marker=pH]').get_attribute('data-x')=='1'
            page.locator('#water').click();assert 'nieuwe grafiekreeks' in page.locator('#experiment-feedback').inner_text()
            assert '250 mL' in page.locator('#hoeveelheid').inner_text()
            assert page.locator('#phgrafiek [data-marker=pH]').get_attribute('data-x')=='50'
            assert page.evaluate('document.documentElement.scrollWidth')<=w
        record(f'{label}: alle acht paren, zuur/base/verdunnen/reset/uitputting, grafiekmarker en deeltjes')
        page.locator('#paar').select_option('azijn')
        page.locator('#zuurcon').fill('0.75');assert page.locator('#zuur-slider').input_value()=='0.75'
        page.locator('#base-slider').focus();page.keyboard.press('ArrowRight')
        assert number(page.locator('#basecon').input_value())>.1
        page.locator('#zuurcon').fill('');assert page.locator('#zuur').is_disabled()
        page.locator('#zuurcon').fill('1.1');assert page.locator('#base').is_disabled()
        page.locator('#zuurcon').fill('0.1');page.locator('#volume').fill('0');assert page.locator('#water').is_disabled()
        page.locator('#volume').fill('200');assert page.locator('#water').is_enabled()
        page.locator('#paar').select_option('carbonaat')
        assert 'CO₂(aq) + H₂CO₃' in page.locator('#live-formule').inner_text()
        assert 'schijnbare' in page.locator('#live-formule').inner_text()
        page.locator('[data-buffer-view=grafieken]').click()  # de vergelijking staat onder de grafieken
        page.locator('summary').filter(has_text='Vergelijk met een ander bufferpaar').click()
        page.locator('#vergelijk-paar').select_option('ammonium')
        assert 'Ammonium' in page.locator('#vergelijk-uitkomst').inner_text()
        assert page.locator('svg animate').count()==0
        assert page.evaluate('document.getAnimations().length')==0
        # Text alternative and visible focus for all interactive elements.
        assert page.locator('#congrafiek-tekst').inner_text()
        assert page.locator('#phgrafiek-tekst').inner_text()
        page.locator('[data-buffer-view=deeltjes]').click()
        page.locator('#zuur').focus();assert page.locator('#zuur').evaluate('(e)=>getComputedStyle(e).outlineWidth')=='3px'
        back=page.locator('a').filter(has_text='Terug naar Scheikunde').first
        assert back.count()==1
        assert 'scheikunde' in back.get_attribute('href')
        record(f'{label}: gekoppelde sliders tot 1 mol/L, invoerfouten, vergelijking, koolzuurtekst, reduced motion en teruglink')
        assert not errors,errors
        assert not missing,missing
        assert not external,external
        assert not console,console
        record(f'{label}: geen JavaScript-/consolefouten, ontbrekende bestanden of externe aanvragen')
        context.close()
    blocked=browser.new_context(viewport={'width':390,'height':844})
    blocked.add_init_script("Object.defineProperty(window,'localStorage',{get(){throw new Error('blocked')}})")
    pg=blocked.new_page();pg.goto(URL);pg.locator('[data-tab=oefenen]').click();start(pg,'oefenen');pg.locator('#hint').click()
    assert pg.locator('#hulpstappen').is_visible()
    pg.locator('[data-tab=proberen]').click();pg.locator('#base').click();assert pg.locator('#ph').inner_text()!='—'
    record('geblokkeerde localStorage: uitleg, oefenen en experiment blijven bruikbaar')
    # Een ontbrekende hoofdmodule moet de bestaande foutmelding blijven geven.
    broken=browser.new_context()
    pg=broken.new_page()
    pg.route('**/buffers/app.js',lambda route:route.abort())
    pg.goto(URL,wait_until='networkidle')
    pg.locator('#lab-start-fout').wait_for(state='visible')
    assert pg.evaluate('window.__labStarted !== true')
    assert 'De interactieve module is niet gestart.' in pg.locator('#lab-start-fout').inner_text()
    broken.close()
    record('ontbrekende hoofdmodule: zichtbare foutmelding, geen onterechte succesmarkering')
    version=browser.version
    browser.close()
OUT.mkdir(exist_ok=True)
(OUT/'browser-resultaat.json').write_text(json.dumps({'date':datetime.now(timezone.utc).isoformat(),'browser':'Chromium '+version,'url':URL,'checks':checks,'passed':True,'limitations':['Geen fysieke apparaten, schermlezer, Firefox of WebKit','Getest met verminderde beweging; de bewegende deeltjes zelf zijn hier niet beoordeeld']},ensure_ascii=False,indent=2)+'\n')
print(f'{len(checks)} browsercontrolegroepen geslaagd.')
