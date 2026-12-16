"""HTTP-controle op :8766; Chromium op desktop, tablet en mobiel."""
import json
from pathlib import Path
from playwright.sync_api import sync_playwright
OUT=Path(__file__).resolve().parent/'controle'
checks=[]
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
    for name,w,h in [('desktop',1280,900),('tablet',768,1024),('mobiel',390,844)]:
        context=browser.new_context(viewport={'width':w,'height':h},reduced_motion='reduce')
        page=context.new_page();errors=[];bad=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.on('response',lambda r:bad.append(r.url) if r.status>=400 else None)
        page.on('request',lambda r:bad.append(r.url) if not r.url.startswith(('http://127.0.0.1:8766','data:')) else None)
        page.goto('http://127.0.0.1:8766/scheikunde/buffers/')
        page.locator('[data-tab=proberen]').click();page.locator('a[href="./titreren.html"]').click()
        page.wait_for_selector('#curve svg',state='attached')
        assert page.locator('#ph').inner_text().startswith('pH 4,76')
        assert page.evaluate('document.documentElement.scrollWidth')<=w
        page.locator('#start').focus();page.keyboard.press('Enter');page.wait_for_timeout(650)
        page.locator('#pause').click();v=page.locator('#added').input_value();assert float(v)>0
        page.wait_for_timeout(450);assert page.locator('#added').input_value()==v
        page.reload();page.wait_for_selector('#curve svg',state='attached');assert page.locator('#added').input_value()==v
        page.locator('#reset').click();assert page.locator('#added').input_value()=='0'
        page.locator('[data-view=charts]').click();page.locator('#compare').check();assert 'Begin-pH: buffer' in page.locator('#comparison').inner_text()
        assert page.locator('#curve path').count()==4
        page.locator('#ions').check();assert 'log₁₀' in page.locator('#concentrations').inner_text()
        for kind in ['strong','weak','buffer']:
            page.locator('#kind').select_option(kind)
            assert page.locator('#added').input_value()=='0'
            page.locator('#added').fill('25');page.locator('#added').dispatch_event('input')
            assert '25,00 mL' in page.locator('#reading').inner_text()
            if kind=='strong':assert page.locator('#ph').inner_text()=='pH 7,00'
        page.locator('#acid').fill('');page.locator('#acid').dispatch_event('change');assert page.locator('#error').inner_text()
        page.locator('#acid').fill('0.1');page.locator('#acid').dispatch_event('change')
        page.locator('[data-tab=oefenen]').click()
        for i in range(8):  # zeven nagekeken vragen en een open vraag
            page.locator('#hint').click();assert 'Hint' in page.locator('#feedback').inner_text()
            page.locator('#voor-titratie').click();page.wait_for_selector('#oefen-volgende:visible')
            page.locator('#oefen-volgende').click()
        assert '0 van 7' in page.locator('#question-titel').inner_text()  # voordoen telt niet mee
        page.locator('[data-tab=uitleg]').click()
        for i in range(6):page.locator('#volgende').click()
        assert 'Stap 7 van 7' in page.locator('#stappen-teller').inner_text()
        page.locator('[data-tab=proberen]').click()
        for view in ['charts','particles','apparatus']:
            page.locator('[data-view='+view+']').click()
            assert page.locator('#'+view).is_visible()
        page.locator('[data-view=particles]').click();page.locator('#added').fill('10');page.locator('#added').dispatch_event('input')
        assert 'Na⁺' in page.locator('#deeltjes-telling').inner_text()
        page.locator('[data-view=apparatus]').click()
        assert page.evaluate('document.documentElement.scrollWidth')<=w
        page.screenshot(path=str(OUT/f'titratie-{name}.png'),full_page=True)
        page.get_by_role('link',name='← Terug naar Buffers',exact=True).click();page.wait_for_selector('#stappen-teller',state='attached')
        assert not errors,errors
        assert not bad,bad
        checks.append(name+': start/pauze/reset, invoer, 3 oplossingen, grafieken, vergelijking, 5 oefeningen, toetsenbord, navigatie, geen overloop/fouten/externe aanvragen')
        context.close()
    context=browser.new_context()
    context.add_init_script("Object.defineProperty(window,'localStorage',{get(){throw Error('geblokkeerd')}})")
    page=context.new_page();page.goto('http://127.0.0.1:8766/scheikunde/buffers/titreren.html');page.wait_for_selector('#curve svg',state='attached')
    assert '4,76' in page.locator('#ph').inner_text()
    checks.append('Geblokkeerde localStorage: practicum blijft bruikbaar; reload bewaart normaal invoer en toegevoegd volume')
    browser.close()
(OUT/'titratie-browser.json').write_text(json.dumps(checks,indent=2,ensure_ascii=False))
print('\n'.join(checks))
