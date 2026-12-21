#!/usr/bin/env python3
"""Test de drie labs met Playwright. Start vooraf een server met site/ als hoofdmap."""

import os
from pathlib import Path
from tempfile import mkdtemp
from playwright.sync_api import sync_playwright
from PIL import Image,ImageDraw

ROOT=os.environ.get('BASE_URL','http://127.0.0.1:3000').rstrip('/')
OUT=Path(os.environ['OUTPUT_DIR'] if 'OUTPUT_DIR' in os.environ else mkdtemp(prefix='productietechniek-'))
OUT.mkdir(parents=True,exist_ok=True)
LABS=['verspaningslab','fabricagelab','productielab']

with sync_playwright() as pw:
    with pw.chromium.launch(executable_path=os.environ.get('CHROMIUM'), args=['--no-sandbox']) as browser:
        page=browser.new_page(viewport={'width':1360,'height':1000},reduced_motion='reduce')
        errors=[]
        page.on('pageerror',lambda e: errors.append(str(e)))
        page.on('response', lambda r: errors.append(f'{r.status} {r.url}') if r.status>=400 else None)
        page.on('request', lambda r: errors.append(f'Externe aanvraag {r.url}') if not r.url.startswith(ROOT) else None)
        for lab in LABS:
            page.goto(f'{ROOT}/techniek/{lab}/')
            page.wait_for_selector('#module option',state='attached')
            assert page.locator('#tab-vrij').get_attribute('aria-selected')=='true'
            assert page.locator('#play').inner_text()=='Speel af'
            assert page.get_by_role('link',name='Terug naar Techniek').count()==1
            modules=page.locator('#module option').evaluate_all('(opts)=>opts.map(o=>[o.value,o.textContent])')
            sheet=Image.new('RGB',(960,((len(modules)+1)//2)*301),'#f4f7fb')
            for j,(module,title) in enumerate(modules):
                page.locator('#module').select_option(module)
                if module=='lijnbouwer':
                    for kind in ['Productbron','Transportband','Buffer','Bewerkingsstation','Productuitvoer']:
                        page.locator('#bouw-soort').select_option(label=kind)
                        page.locator('#bouw-plaats').click()
                    for i in range(4):
                        page.locator('#bouw-van').select_option(str(i))
                        page.locator('#bouw-naar').select_option(str(i+1))
                        page.locator('#bouw-verbind').click()
                    page.locator('#bouw-test').click()
                if module=='oee':
                    page.locator('#overlay').select_option(label='Controlekaart')
                    page.locator('#p-drift').select_option(label='Aan')
                steps=60 if module not in ['spuitgieten','oee','cnc'] else {'spuitgieten':91,'oee':290,'cnc':210}[module]
                page.locator('#step').evaluate('(b,n)=>{for(let i=0;i<n;i++) b.click()}',steps)
                assert page.locator('#machine').evaluate("e => e.childElementCount > 1")
                shot=OUT/f'{lab}-{module}.png'
                page.locator('#machine').screenshot(path=shot)
                with Image.open(shot) as im:
                    im.thumbnail((466,271))
                    x,y=(j%2)*480+7,(j//2)*301+22
                    sheet.paste(im,(x,y))
                    ImageDraw.Draw(sheet).text((x,y-16),title,fill='#192634')
                # Oefenen op het model (site/techniek/oefenen/): leerpad, beeld zichtbaar, één vraag met tweede kans.
                page.locator('#tab-oefen').click()
                page.locator('.path [data-start]').first.click()
                assert page.locator('#machine').is_visible(),(lab,module)
                kaart=page.locator('.oef-actief')
                for _ in range(2):
                    if not page.locator('.oef-actief').count(): break
                    kaart=page.locator('.oef-actief')
                    if kaart.locator('.choice:not(:disabled)').count(): kaart.locator('.choice:not(:disabled)').first.click()
                    elif kaart.locator('input[type=range]').count(): kaart.get_by_role('button',name='Controleer',exact=True).click()
                    else:
                        kaart.locator('input').fill('123456'); kaart.get_by_role('button',name='Controleer',exact=True).click()
                feedback=page.locator('.fb.good, .fb.bad').first
                assert feedback.count() and not feedback.inner_text().startswith(('✓','✗')),(lab,module)
                teken=page.evaluate("getComputedStyle(document.querySelector('.fb.good, .fb.bad'),'::before').content")
                assert teken in ('"✓ "','"✗ "'),(lab,module,teken)
                page.locator('#oef-stop').click() if page.locator('#oef-stop').count() else None
                page.locator('#tab-uitleg').click()
                assert page.locator('#explain-next').is_enabled()
                page.locator('#explain-next').click()
                page.locator('#tab-vrij').click()
            sheet.save(OUT/f'{lab}-overzicht.jpg',quality=90)
            for width in [320,390,768]:
                page.set_viewport_size({'width':width,'height':900})
                for module,_ in modules:
                    page.locator('#module').select_option(module)
                    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'),(lab,module,width)
            page.set_viewport_size({'width':1360,'height':1000})
            print(lab,len(modules),'modules gecontroleerd',flush=True)
        page.goto(f'{ROOT}/index.html#vak-techniek')
        page.locator('#uitgebreid summary').click()  # filters staan sinds 21-12-2026 achter Uitgebreid zoeken
        page.locator('#subject').select_option('techniek')
        page.locator('#level').select_option('hoger')
        titels={'verspaningslab':'Draaien, frezen en CNC','fabricagelab':'Gieten, vormen en 3D-printen','productielab':'Productielijn en kwaliteit'}
        for lab in LABS:
            page.locator('#q').fill(titels[lab])
            page.get_by_role('button',name='Zoeken',exact=True).click()
            tegel=page.locator(f'#results a[href="techniek/{lab}/"]')
            tegel.wait_for()
            kaart=tegel.locator('xpath=ancestor::article')
            assert kaart.get_by_text('In ontwikkeling',exact=True).is_visible()
            assert kaart.get_by_text('Hoger onderwijs',exact=True).is_visible()
        page.goto(f'{ROOT}/techniek/verspaningslab/#cnc/vrij')
        page.locator('#cnc-programma').fill('G00 X15 Y15\nG00 Z-2')
        page.get_by_role('button',name='Simuleer',exact=True).click()
        assert 'Botsing' in page.locator('#work [role=status]').inner_text()
        assert not errors, errors
print(f'Browsercontrole voltooid. Schermafbeeldingen staan in {OUT}.')
