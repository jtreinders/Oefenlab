#!/usr/bin/env python3
"""Browsertest voor "Oefenen op het model" in de vier werkbank-labs: Fiets, Trein en spoor, Schepen en Vliegtuig en helikopter.
De labs zijn via site/techniek/oefenen/adapter-werkbank.js aangesloten op de gedeelde oefenmotor.

Start vooraf een server met site/ als hoofdmap, bijvoorbeeld: python3 -m http.server 8000 (in site/).
BASE_URL=http://127.0.0.1:8000 python3 bronnen/tests/techniek-werkbank-oefenen-browser.py

Per lab: speel van elk onderdeel één vraag uit elke leerpadstap, met een hint en een tweede kans.
Bij één onderdeel per lab wordt een hele ronde gespeeld tot het resultaat. Controleert ook:
beeld zichtbaar in Oefenen (ook op 390 px, boven de vraag), hint pas na een klik, wijs-aan met het toetsenbord,
voortgang in localStorage, geen consolefouten, geen externe verzoeken en geen horizontaal scrollen op 390 px.
"""

import os
from playwright.sync_api import sync_playwright

ROOT = os.environ.get('BASE_URL', 'http://127.0.0.1:3000').rstrip('/')
# lab: (tab-id, beeld, punten, onderdeel voor een hele ronde, onderdeel voor wijs aan)
LABS = {'fietstechnieklab': ('#tab-oefenen', '#stage', '#oef-punten', 'remmen', 'derailleur'),
        'spoorwegtechnieklab': ('#tab-oefenen', '#stage', '#oef-punten', 'wissels', 'luchtrem'),
        'scheepvaarttechnieklab': ('#tab-oefen', '#scene', '#scene', 'drijfvermogen', 'stabiliteit'),
        'luchtvaarttechnieklab': ('#tab-oefen', '#scene', '#scene', 'vleugelprofielen', 'helikoptertechniek')}


def beantwoord(page, goed_mogelijk=False):
    """Geef een antwoord op de actieve stap. Kiest de eerste nog vrije keuze of typt een fout getal."""
    kaart = page.locator('.oef-actief')
    if kaart.locator('.choice:not(:disabled)').count():
        kaart.locator('.choice:not(:disabled)').first.click()
    elif kaart.locator('input[type=range]').count():
        kaart.get_by_role('button', name='Controleer', exact=True).click()
    else:
        kaart.locator('input').fill('123456')
        kaart.get_by_role('button', name='Controleer', exact=True).click()


def speel_vraag(page):
    """Speel één vraag helemaal uit (maximaal twee pogingen per stap). Geeft het aantal stappen terug."""
    stappen = 0
    while page.locator('.oef-actief').count() and stappen < 12:
        hint = page.locator('.oef-actief .oef-hintknop')
        if hint.count():
            assert page.locator('.oef-actief .oef-hint').is_hidden(), 'hint is vooraf zichtbaar'
            hint.click()
            assert page.locator('.oef-actief .oef-hint').is_visible()
        beantwoord(page)
        fb = page.locator('.fb.good, .fb.bad').last
        assert not fb.inner_text().startswith(('✓', '✗')), 'dubbel vinkje in de tekst'
        stappen += 1
    assert page.locator('#oef-volgende').count(), 'vraag niet afgerond'
    return stappen


def kies(page, module, tab):
    """Open een onderdeel in Oefenen via het adres (Fiets en Trein gebruiken een nummer in de keuzelijst)."""
    page.evaluate(f"location.hash = '{module}/{tab[5:]}'")
    page.wait_for_selector('.path')


with sync_playwright() as pw:
    with pw.chromium.launch(executable_path=os.environ.get('CHROMIUM'), args=['--no-sandbox']) as browser:
        fouten = []
        for lab, (tab, beeld, punten, ronde_module, wijs_module) in LABS.items():
            page = browser.new_page(viewport={'width': 1280, 'height': 900}, reduced_motion='reduce')
            page.on('pageerror', lambda e: fouten.append(str(e)))
            page.on('console', lambda m: fouten.append(m.text) if m.type == 'error' else None)
            page.on('request', lambda r: fouten.append(f'Externe aanvraag {r.url}') if not r.url.startswith(ROOT) else None)
            page.goto(f'{ROOT}/techniek/{lab}/')
            page.wait_for_selector('#module option', state='attached')
            modules = page.locator('#module option').evaluate_all('o=>o.map(x=>x.value)')
            page.locator(tab).click()
            for module in modules:
                page.locator('#module').select_option(module)
                page.wait_for_selector('.path')
                stappen = page.locator('.path [data-start]').evaluate_all('b=>b.map(x=>x.dataset.start)')
                assert len(stappen) >= 3, (lab, module, stappen)
                for stap in stappen:
                    page.locator(f'.path [data-start={stap}]').click()
                    assert page.locator(beeld).is_visible(), (lab, module, 'beeld weg in Oefenen')
                    assert page.locator(beeld).bounding_box()['width'] > 200
                    speel_vraag(page)
                    page.locator('#oef-stop').click()
                    page.wait_for_selector('.path')
            # Een hele ronde tot het resultaat.
            kies(page, ronde_module, tab)
            page.locator('.path [data-start]').first.click()
            for _ in range(10):
                speel_vraag(page)
                page.locator('#oef-volgende').click()
                if page.locator('.sumgrid').count():
                    break
            assert page.locator('.sumgrid').count(), (lab, 'geen resultaat na een ronde')
            assert page.locator('.reslist li').count() == 6
            opslag = page.evaluate(f"localStorage.getItem('{lab}-oefenen')")
            assert opslag and '"beste"' in opslag, opslag
            page.locator('#oef-pad').click()
            # Wijs aan met het toetsenbord, op een telefoonbreedte: het beeld staat boven de vraag.
            page.set_viewport_size({'width': 390, 'height': 844})
            kies(page, wijs_module, tab)
            for _ in range(10):
                page.locator('.path [data-start=kijk]').click()
                if page.locator(f'{punten} .oef-punt').count():
                    break
                page.locator('#oef-stop').click()
            assert page.locator(beeld).bounding_box()['y'] < page.locator('.oef-card').bounding_box()['y'], 'beeld niet boven de vraag'
            punt = page.locator(f'{punten} .oef-punt').first
            punt.focus()
            page.keyboard.press('Enter')
            assert page.locator('.fb.good, .fb.bad').count()
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'), 'horizontaal scrollen op 390 px'
            page.close()
            print(lab, len(modules), 'onderdelen geoefend', flush=True)
        assert not fouten, fouten
print('Oefenen op het model in de werkbank-labs: browsercontrole voltooid.')
