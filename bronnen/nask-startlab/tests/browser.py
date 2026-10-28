"""Echte UI-regressies. Start site/ op poort 8770; uitvoer/screenshots buiten checkout."""
import argparse
import json
import time
import shutil
import tempfile
from pathlib import Path
from playwright.sync_api import sync_playwright, expect
parser=argparse.ArgumentParser()
parser.add_argument('--url',default='http://127.0.0.1:8770')
parser.add_argument('--browser',default=shutil.which('chromium'))
args=parser.parse_args()
URL=args.url+'/natuurkunde/nask-startlab/index.html'
OUT=Path(tempfile.gettempdir())/'nask-startlab-tests';OUT.mkdir(exist_ok=True)

def check_width(page):
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth + 1'),page.locator('#content').inner_text()[:200]

def goto_lab(page,m,activity):
    page.locator('[data-tab="vrij"]').click()
    page.locator(f'[data-module="{m}"]').click()
    label=page.locator(f'#activity-select option[value="{activity}"]').inner_text()
    page.get_by_role('group',name='Activiteit kiezen',exact=True).get_by_role('button',name=label,exact=True).click()
    if activity=='veranderlab':page.locator('[data-predict="same"]').click();page.locator('[data-pause]').click()

def three(page):
    assert page.locator('.scene').count()==1
    before=page.locator('.scene').bounding_box()
    page.locator('.scene').evaluate("e=>e.dataset.frameIdentity='same-frame'")
    page.locator('[data-mode="3d"]').click()
    expect(page.locator('.stage-status')).to_contain_text('3D gereed',timeout=20000)
    assert page.locator('canvas').count()==1
    assert page.locator('.scene svg').count()==0
    expect(page.locator('.scene')).to_have_attribute('data-frame-identity','same-frame')
    after=page.locator('.scene').bounding_box()
    assert abs(before['width']-after['width'])<1 and abs(before['height']-after['height'])<1
    page.locator('[data-camera="left"]').click()
    page.locator('.scene').focus();page.keyboard.press('ArrowRight')
    page.locator('[data-mode="2d"]').click()
    assert page.locator('canvas').count()==0
    assert page.locator('.scene svg').count()==1

with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=args.browser,args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    page=browser.new_page(viewport={'width':1280,'height':900},locale='nl-NL')
    errors=[];missing=[];external=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.on('response',lambda r:missing.append(r.url) if r.status>=400 else None)
    page.on('request',lambda r:external.append(r.url) if not r.url.startswith((args.url,'data:','blob:','about:')) else None)
    page.goto(URL)
    expect(page.locator('#explain-title')).to_be_visible()
    page.locator('[data-tab="uitleg"]').focus();page.keyboard.press('Home');expect(page.locator('[data-tab="oefen"]')).to_have_attribute('aria-selected','true');page.keyboard.press('End');expect(page.locator('[data-tab="uitleg"]')).to_have_attribute('aria-selected','true')
    assert page.locator('#back a').get_attribute('href').endswith('index.html#vak-natuurkunde')
    page.screenshot(path=str(OUT/'hoofdscherm.png'),full_page=True)
    # Elke uitlegstap en iedere activiteit, desktop én mobiel.
    activities=page.evaluate("async()=> (await import('./js/learning-goals.js')).ACTIVITIES")
    for width,height in [(1280,900),(390,800)]:
        page.set_viewport_size({'width':width,'height':height})
        page.locator('[data-tab="uitleg"]').click()
        for module in 'ABCD':
            page.locator(f'[data-module="{module}"]').click()
            for n in range(page.locator('[data-explain-step]').count()):
                page.locator(f'[data-explain-step="{n}"]').click();check_width(page)
        for a in activities:
            goto_lab(page,a['module'],a['id']);check_width(page)
            if page.locator('[data-mode="3d"]').is_visible():three(page);check_width(page)
        page.screenshot(path=str(OUT/f'mobiel-{width}.png'),full_page=True)
    print('PASS alle 16 uitlegstappen/activiteiten, 2D/3D-schakelaars, toetsen en schermbreedtes')
    page.set_viewport_size({'width':1280,'height':900})
    goto_lab(page,'A','veranderlab')
    for change in ['bevriezen','smelten','verdampen','verbranden','roesten']:
        page.select_option('#change',change);page.locator('[data-predict="same"]').click();page.locator('[data-pause]').click();page.locator('[data-frame="1"]').click()
        if change in ['bevriezen','smelten','verdampen']:three(page)
        else:expect(page.locator('[data-mode="3d"]')).not_to_be_visible()
    page.locator('[aria-label="Animatie afspelen"]').click();page.wait_for_timeout(200)
    page.locator('[aria-label="Animatie pauzeren"]').click()
    frozen=page.locator('.scene').inner_html();page.wait_for_timeout(150);assert frozen==page.locator('.scene').inner_html()
    page.locator('[aria-label="Animatie opnieuw"]').click();assert frozen!=page.locator('.scene').inner_html()
    beginning=page.locator('.scene').inner_html();page.locator('[aria-label="Animatie afspelen"]').click();page.wait_for_timeout(250);page.locator('[aria-label="Animatie pauzeren"]').click();assert beginning!=page.locator('.scene').inner_html()
    print('PASS vijf stofveranderingen en afspelen/pauze/opnieuw, ook na herstart')
    goto_lab(page,'B','ruiken')
    for n in range(4):page.locator(f'[data-step="{n}"]').click();expect(page.locator('#smell-step')).not_to_be_empty()
    page.locator('#smell-prev').click();page.locator('#smell-next').click()
    goto_lab(page,'B','onderzoek')
    page.select_option('#research-question','length');page.select_option('#line-prediction',label='Onderste');page.locator('#predict-lines').click()
    page.locator('#ruler-x').fill('160');page.locator('#ruler-y').fill('114');page.locator('#line-reading').fill('8');page.locator('#measure-line').click()
    page.select_option('#line-row','1');page.locator('#ruler-y').fill('224');page.locator('#line-reading').fill('8');page.locator('#measure-line').click();page.select_option('#line-conclusion','same');page.locator('#conclude-lines').click();expect(page.locator('#research-feedback')).to_contain_text('Goed')
    page.locator('[data-investigation="temperature"]').click();page.select_option('#temp-prediction',index=1);page.locator('#start-temp').click();page.locator('#move-hands').click();page.locator('#measure-temp').click();page.locator('#temp-reading').fill('25');page.locator('#save-temp').click();page.select_option('#temp-conclusion','measure');page.locator('#conclude-temp').click();expect(page.locator('#research-feedback')).to_contain_text('Goed')
    print('PASS veilig ruiken en beide complete onderzoeken met voorspelling, meting en conclusie')
    goto_lab(page,'C','practicumbank')
    materials=page.evaluate("async()=> (await import('./js/data.js')).MATERIALS")
    for m in materials:
        page.locator(f'[data-material="{m["id"]}"]').click();expect(page.locator('#material-name')).to_contain_text('Gasbrander' if m['id']=='brander' else m['name']);three(page)
    page.locator('#bank-test').click()
    for m in materials:
        page.select_option('#name-material',m['id']);page.locator('#check-name').click();expect(page.locator('#practicum-feedback')).to_contain_text('Goed');page.locator('#bank-next').click()
    page.screenshot(path=str(OUT/'practicumbank.png'),full_page=True)
    goto_lab(page,'C','brander')
    page.locator('[data-burner-step="2"]').click();page.select_option('#burner-prediction','air');page.locator('#burner-unlock').click()
    for air,name in [(0,'Geeloranje'),(45,'Stille'),(100,'Ruisende')]:
        page.locator('#air').fill(str(air));expect(page.locator('#flame-name')).to_contain_text(name)
    page.locator('#gas').fill('0');expect(page.locator('#flame-name')).to_have_text('Geen vlam')
    page.locator('#gas').fill('80');page.locator('#cutaway').check();three(page)
    expect(page.locator('#gas')).to_have_value('80');expect(page.locator('#air')).to_have_value('100');expect(page.locator('#flame-name')).to_contain_text('Ruisende')
    page.locator('[data-mode="3d"]').click();expect(page.locator('.stage-status')).to_contain_text('3D gereed');page.screenshot(path=str(OUT/'brander.png'),full_page=True)
    goto_lab(page,'C','veiligheid')
    safety=page.evaluate("async()=> (await import('./js/practicum-data.js')).SAFETY13")
    for n,s in enumerate(safety):
        page.locator(f'[data-situation="{n}"]').click();page.select_option('#safety-risk',label=s['risk']);page.locator('[data-safe="'+str(s['safe']).lower()+'"]').click();page.select_option('#safety-action',label=s['actions'][0]);page.locator('#check-safety').click();expect(page.locator('#practicum-feedback')).to_contain_text('Goed')
    page.get_by_text('Verken de zes middelen',exact=True).click()
    for id in ['brandblusser','branddeken','oogdouche','nooddouche','nooduitgang','noodstop']:
        page.locator(f'[data-emergency="{id}"]').click();expect(page.locator('#emergency-info')).not_to_be_empty()
    print('PASS twaalf materialen in 2D/3D, drie vlammen, gas dicht en acht veiligheidsscenario’s/zes middelen')
    goto_lab(page,'D','aflezen')
    for id in ['liniaal','analoog','digitaal','thermometer','weegschaal','maatcilinder']:
        page.locator(f'[data-instrument="{id}"]').click()
        if id=='maatcilinder':three(page)
        else:expect(page.locator('[data-mode="3d"]')).not_to_be_visible()
        if id=='liniaal':page.locator('#align-ruler').click()
        if id in ['analoog','digitaal']:
            page.locator('[aria-label="Animatie afspelen"]').click();page.wait_for_timeout(1100);page.locator('[aria-label="Animatie pauzeren"]').click()
        page.locator('#reading-hint').click();expect(page.locator('#measure-feedback')).to_contain_text('Hint')
    page.screenshot(path=str(OUT/'meetlab.png'),full_page=True)
    goto_lab(page,'D','omrekenen')
    conversions=page.evaluate("async()=> (await import('./js/data.js')).CONVERSIONS")
    for n,(_,_,f) in enumerate(conversions):
        page.select_option('#conversion',str(n));page.fill('#conversion-value','2,5');page.locator('#show-conversion').click();page.fill('#conversion-answer',str(2.5*f).replace('.',','));page.locator('#check-conversion').click();expect(page.locator('#measure-feedback')).to_contain_text('Goed')
    print('PASS zes meetinstrumenten, stopwatchbediening en alle tien omrekenrichtingen')
    # Complete rondes via de echte UI; interne vraag-ID koppelt aan de onafhankelijke bank.
    bank=page.evaluate("async()=> (await import('./js/questions.js')).QUESTIONS")
    by_id={q['id']:q for q in bank}
    def answer_question(q,allow_3d=True):
        if q['type']=='number':page.fill('#numeric',str(q['answer']).replace('.',','))
        elif q['type']=='match':
            for n,a in enumerate(q['answer']):page.select_option(f'[data-match="{n}"]',a)
        elif q['type']=='order':
            for pos,text in enumerate(q['answer']):
                while True:
                    rows=page.locator('.order-row span').all_text_contents()
                    current=next(i for i,s in enumerate(rows) if s.split('. ',1)[-1]==text)
                    if current==pos:break
                    page.locator(f'[data-up="{current}"]').click()
        else:
            if q['type']=='identify':
                page.locator('[data-pick="'+q['answer']+'"]').click()
                expect(page.locator('[data-answer="'+q['answer']+'"]')).to_have_attribute('aria-pressed','true')
                if allow_3d:three(page)
            page.locator('[data-answer="'+q['answer']+'"]').click()
        page.locator('#check').click();expect(page.locator('#question-feedback')).to_contain_text('Goed');page.locator('#next').click()
    types=set()
    page.evaluate('window.__nativeRandom=Math.random;Math.random=()=>0.9999')
    for round_index,module in enumerate('CABCDE'):
        page.evaluate('Math.random=()=>'+('0' if round_index==0 else '0.9999'))
        page.locator('[data-tab="oefen"]').click();page.locator(f'[data-module="{module}"]').click();page.locator('#start-round' if page.locator('#start-round').count() else '#new-round').click()
        for n in range(10 if module=='E' else 6):
            q=by_id[page.locator('#content').get_attribute('data-question')];types.add(q['type']);answer_question(q)
        expect(page.locator('#content')).to_contain_text('✓ Geslaagd')
    assert {'choice','identify','number','order','match'} <= types,types
    page.evaluate('Math.random=window.__nativeRandom')
    page.reload();stored=page.evaluate("JSON.parse(localStorage.getItem('nask-startlab-progress'))");assert all(stored[m]['passed'] for m in 'ABCDE')
    # Hint → goed antwoord wordt geen zelfstandig punt.
    page.locator('[data-module="A"]').click();page.locator('#start-round').click();page.locator('#hint').click()
    for n in range(6):answer_question(by_id[page.locator('#content').get_attribute('data-question')])
    expect(page.locator('#content')).to_contain_text('5 van 6 zelfstandig goed')
    print('PASS zes volledige rondes (40 vragen), scores, hints en voortgang na herladen')
    # Fout → sterkere hint → zelfstandig antwoord blijft leerlingactie.
    page.locator('#new-round').click()
    q=by_id[page.locator('#content').get_attribute('data-question')]
    if q['type'] in ['choice','identify']:
        wrong=next(x for x in q['options'] if x!=q['answer'])
        for n in range(2):
            page.locator('[data-answer="'+wrong+'"]').click();page.locator('#check').click();expect(page.locator('#question-feedback')).to_contain_text('Nog niet goed')
        answer_question(q)
    # Wisselen tijdens een lopende animatie en traag laden mag geen dubbel beeld maken.
    race=browser.new_page(viewport={'width':1280,'height':900})
    race.on('pageerror',lambda e:errors.append(str(e)))
    race.route('**/js/view3d.js',lambda route:(time.sleep(.3),route.continue_()))
    race.goto(URL);goto_lab(race,'A','veranderlab')
    race.locator('[aria-label="Animatie afspelen"]').click()
    race.locator('[data-mode="3d"]').click()
    expect(race.locator('.stage-status')).to_contain_text('3D gereed',timeout=20000)
    assert race.locator('.scene canvas').count()==1
    assert race.locator('.scene svg').count()==0
    race.locator('[aria-label="Animatie pauzeren"]').click()
    race.locator('[data-mode="2d"]').click()
    assert race.locator('.scene svg').count()==1
    race.close()
    print('PASS omschakelen tijdens animatie en traag 3D-laden: één kader en geen dubbel beeld')
    # Reduced motion + blocked localStorage + WebGL unavailable.
    context=browser.new_context(viewport={'width':390,'height':800},reduced_motion='reduce')
    context.add_init_script("Object.defineProperty(window, 'localStorage', {get(){throw new DOMException('Blocked','SecurityError')}}); const original=HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext=function(type,...args){if(type.includes('webgl'))return null;return original.call(this,type,...args);};")
    fallback=context.new_page();fallback.on('pageerror',lambda e:errors.append(str(e)));fallback.goto(URL);goto_lab(fallback,'C','brander');fallback.locator('[data-mode="3d"]').click();expect(fallback.locator('.stage-status')).to_contain_text('3D is niet beschikbaar');expect(fallback.locator('.scene svg')).to_be_visible();check_width(fallback)
    fallback.locator('[data-tab="oefen"]').click();fallback.locator('#start-round').click();expect(fallback.locator('#check')).to_be_visible()
    assert fallback.evaluate("matchMedia('(prefers-reduced-motion: reduce)').matches")
    original_page=page;page=fallback
    for n in range(6):answer_question(by_id[page.locator('#content').get_attribute('data-question')],False)
    expect(page.locator('#content')).to_contain_text('Opslaan is niet beschikbaar')
    page=original_page;context.close()
    assert not errors,errors
    assert not missing,missing
    assert not external,external
    print('PASS WebGL-fallback, reduced motion, geblokkeerde opslag; geen JS-fouten, 404’s of externe verzoeken')
    browser.close()

# Gerichte ronde-1-controles en screenshots horen bij dezelfde browserregressies.
import subprocess, sys
subprocess.run([sys.executable, str(Path(__file__).with_name('nieuw-vak-browser.py')), '--url', args.url, '--out', str(OUT/'ronde1')], check=True)
subprocess.run([sys.executable, str(Path(__file__).with_name('onderzoeken-browser.py')), '--url', args.url, '--out', str(OUT/'ronde2'), *(['--browser', args.browser] if args.browser else [])], check=True)


subprocess.run([sys.executable,str(Path(__file__).with_name('practicum-browser.py')),'--url',args.url,'--out',str(OUT/'ronde3'), *(['--browser',args.browser] if args.browser else [])],check=True)

subprocess.run([sys.executable,str(Path(__file__).with_name('behoud-browser.py')),'--url',args.url,*(['--browser',args.browser] if args.browser else [])],check=True)
