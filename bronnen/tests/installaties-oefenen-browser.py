#!/usr/bin/env python3
"""Browsertest voor "Oefenen op het model" in Installaties in huis, Zonnepanelen en Stroomnet.

Start vooraf een server met site/ als hoofdmap, bijvoorbeeld: python3 -m http.server 8000 (in site/).
BASE_URL=http://127.0.0.1:8000 python3 bronnen/tests/installaties-oefenen-browser.py

Per lab: speel van elk onderdeel één vraag uit elke leerpadstap, met een hint en een tweede kans.
Bij één onderdeel per lab wordt een hele ronde gespeeld tot het resultaat. Controleert ook: beeld zichtbaar
in Oefenen, hint pas na een klik, voortgang in localStorage, geen consolefouten, geen externe verzoeken
en geen horizontaal scrollen op 390 px.
"""

import os
from playwright.sync_api import sync_playwright

ROOT = os.environ.get('BASE_URL', 'http://127.0.0.1:3000').rstrip('/')
# lab-pad: (tab in de hash, beeld-selector, modules, module voor een hele ronde, voorvoegsel voortgang)
LABS = {
    'techniek/installatietechnieklab': ('oefenen', '#doorsnede', ['cv', 'wisselaar', 'warmtenet', 'zonneboiler', 'airco'], 'cv', 'installatietechnieklab'),
    'techniek/gebouwinstallatielab': ('oefenen', '#woning', ['ventilatie', 'wtw', 'riolering', 'sifon', 'isolatie', 'koudebruggen'], 'sifon', 'gebouwinstallatielab'),
    'techniek/duurzame-energielab': ('oefen', '#stage svg', ['zonnepanelen', 'pv-installaties', 'windenergie', 'elektrolyse', 'energieopslag', 'energiesysteem'], 'zonnepanelen', 'duurzame-energielab'),
    'natuurkunde/elektriciteitsnetlab': ('oefenen', '#scene', ['transformator', 'transport', 'driefasen', 'laadpalen', 'netbalancering', 'netcongestie'], 'transformator', 'elektriciteitsnetlab'),
}


def beantwoord(page):
    """Geef een antwoord op de actieve stap: de eerste vrije keuze, de schuif zoals hij staat, of een fout getal."""
    kaart = page.locator('.oef-actief')
    if kaart.locator('.choice:not(:disabled)').count():
        kaart.locator('.choice:not(:disabled)').first.click()
    elif kaart.locator('input[type=range]').count():
        kaart.get_by_role('button', name='Controleer', exact=True).click()
    else:
        kaart.locator('input').fill('123456')
        kaart.get_by_role('button', name='Controleer', exact=True).click()


def speel_vraag(page):
    stappen = 0
    while page.locator('.oef-actief').count() and stappen < 12:
        hint = page.locator('.oef-actief .oef-hintknop')
        if hint.count():
            assert page.locator('.oef-actief .oef-hint').is_hidden(), 'hint is vooraf zichtbaar'
            hint.click()
            assert page.locator('.oef-actief .oef-hint').is_visible()
        beantwoord(page)
        stappen += 1
    assert page.locator('#oef-volgende').count(), 'vraag niet afgerond'
    return stappen


with sync_playwright() as pw:
    with pw.chromium.launch(executable_path=os.environ.get('CHROMIUM'), args=['--no-sandbox']) as browser:
        page = browser.new_page(viewport={'width': 1280, 'height': 900}, reduced_motion='reduce')
        fouten = []
        page.on('pageerror', lambda e: fouten.append(str(e)))
        page.on('console', lambda m: fouten.append(m.text) if m.type == 'error' else None)
        page.on('request', lambda r: fouten.append(f'Externe aanvraag {r.url}') if not r.url.startswith(ROOT) else None)
        for lab, (tab, beeld, modules, ronde_module, sleutel) in LABS.items():
            for module in modules:
                page.goto(f'{ROOT}/{lab}/index.html#{module}/{tab}')
                page.wait_for_selector('.path')
                stappen = page.locator('.path [data-start]').evaluate_all('b=>b.map(x=>x.dataset.start)')
                assert len(stappen) >= 4, (lab, module, stappen)
                for stap in stappen:
                    page.locator(f'.path [data-start={stap}]').click()
                    assert page.locator(beeld).first.is_visible(), (lab, module, 'beeld weg in Oefenen')
                    speel_vraag(page)
                    page.locator('#oef-stop').click()
                    page.wait_for_selector('.path')
            page.goto(f'{ROOT}/{lab}/index.html#{ronde_module}/{tab}')
            page.wait_for_selector('.path')
            page.locator('.path [data-start]').first.click()
            for _ in range(10):
                speel_vraag(page)
                page.locator('#oef-volgende').click()
                if page.locator('.sumgrid').count():
                    break
            assert page.locator('.sumgrid').count(), (lab, 'geen resultaat na een ronde')
            opslag = page.evaluate(f"localStorage.getItem('{sleutel}-oefenen')")
            assert opslag and '"beste"' in opslag, opslag
            print(lab, len(modules), 'onderdelen geoefend', flush=True)

        page.set_viewport_size({'width': 390, 'height': 844})
        for lab, (tab, beeld, modules, ronde_module, _) in LABS.items():
            page.goto(f'{ROOT}/{lab}/index.html#{ronde_module}/{tab}')
            page.wait_for_selector('.path')
            page.locator('.path [data-start]').first.click()
            speel_vraag(page)
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'), (lab, 'horizontaal scrollen op 390 px')
        assert not fouten, fouten
print('Oefenen op het model (installaties, energie, stroomnet): browsercontrole voltooid.')
