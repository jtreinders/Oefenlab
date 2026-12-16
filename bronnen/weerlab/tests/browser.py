"""Echte browsercontrole van het onderdeel Weer en klimaat (fase 2). Verwacht site/ op http://127.0.0.1:8772 (zie run-browser.py)."""
import json, shutil
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

ROOT = Path(__file__).resolve().parents[3]
OUT = ROOT / 'overdracht/weerlab/fase2'
OUT.mkdir(parents=True, exist_ok=True)
BASIS = 'http://127.0.0.1:8772'
URL = BASIS + '/aardrijkskunde/weerlab/'
rapport = {'viewports': [], 'controles': []}
fouten, extern, ontbrekend = [], [], []

def geen_overloop(p):
    assert p.evaluate('document.documentElement.scrollWidth <= innerWidth + 1'), 'horizontaal scrollen'

def controle(naam):
    rapport['controles'].append(naam)

with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path=shutil.which('chromium'))
    for w in (1280, 390):
        ctx = b.new_context(viewport={'width': w, 'height': 900}, has_touch=(w == 390), locale='nl-NL')
        p = ctx.new_page()
        p.on('pageerror', lambda e: fouten.append(str(e)))
        p.on('console', lambda m: fouten.append(m.text) if m.type == 'error' else None)
        p.on('request', lambda r: extern.append(r.url) if not r.url.startswith((BASIS, 'data:', 'blob:', 'about:')) else None)
        p.on('response', lambda r: ontbrekend.append(r.url) if r.status >= 400 else None)
        p.goto(URL)
        expect(p.locator('#status')).not_to_be_empty()
        geen_overloop(p)
        # terug-link naar de startpagina met het juiste vak
        terug = p.get_by_role('link', name='Terug naar Aardrijkskunde')
        expect(terug).to_have_count(1)
        assert terug.get_attribute('href').endswith('index.html#vak-aardrijkskunde')
        controle(f'{w}: terug-link naar #vak-aardrijkskunde')
        # Eén lab (besluit JT 31-10-2026): start in Vrij proberen; Uitleg is een tab in de gedeelde kop.
        expect(p.locator('#tab-vrij')).to_have_attribute('aria-selected', 'true')
        p.locator('#tab-uitleg').click()
        # Uitleg: zeven stappen met markering in het landschap
        p.screenshot(path=str(OUT / f'uitleg-{w}.png'), full_page=True)
        doelen = []
        for stap in range(7):
            expect(p.locator('.ol-steps li[aria-current="step"]')).to_have_count(1)
            doelen.append(p.locator('[data-markering]').get_attribute('data-markering'))
            if stap == 5:
                assert p.locator('#landschap [data-onderdeel="grondwater"]').count() == 1, 'stap 6 toont grondwater'
            if stap < 6:
                p.locator('#volgende').click()
        assert doelen == ['zee', 'wind', 'berg', 'wolk', 'regen', 'rivier', 'achter'], doelen
        p.locator('#vorige').click(); expect(p.locator('[data-markering]')).to_have_attribute('data-markering', 'rivier')
        p.locator('#volgende').click()
        controle(f'{w}: uitleg zeven stappen, markering volgt de stap')
        # onderdelen via de lijst en via het landschap
        p.locator('[data-kies="zee"]').click()
        expect(p.locator('#info-titel')).to_have_text('Zee')
        p.locator('[data-kies="zee"]').click()
        expect(p.locator('#info-titel')).to_have_count(0)
        p.locator('#landschap [data-onderdeel="bos"] circle').first.click()
        expect(p.locator('#info-titel')).to_have_text('Bos')
        p.locator('#info-sluit').click(); expect(p.locator('#info-titel')).to_have_count(0)
        controle(f'{w}: onderdelen openen en sluiten (lijst en landschap)')
        # naar Vrij proberen
        p.locator('#zelf').click()
        expect(p.locator('#tab-vrij')).to_have_attribute('aria-selected', 'true')
        expect(p.locator('#schuiven')).to_be_visible()
        berg = p.locator('#berg')
        berg.fill('0'); expect(p.locator('#status')).to_contain_text('geen regen')
        assert p.locator('[data-druppel], [data-vlok]').count() == 0
        berg.fill('3000'); expect(p.locator('#status')).to_contain_text('sneeuw')
        assert p.locator('[data-sneeuw]').count() == 1 and p.locator('[data-vlok]').count() > 0
        p.screenshot(path=str(OUT / f'vrij-3000-{w}.png'), full_page=True)
        berg.fill('1500'); expect(p.locator('#status')).to_contain_text('Regen vóór de berg')
        assert p.locator('[data-druppel]').count() > 0
        controle(f'{w}: berghoogte 0 / 1500 / 3000 geeft geen regen / regen / sneeuw')
        p.locator('[data-wind="aflandig"]').click()
        expect(p.locator('[data-wind="aflandig"]').first).to_have_attribute('aria-pressed', 'true')
        expect(p.locator('#status')).to_contain_text('landkant')
        assert p.locator('#landschap [data-verdamping]').count() == 0
        p.screenshot(path=str(OUT / f'vrij-aflandig-{w}.png'), full_page=True)
        p.locator('[data-wind="aanlandig"]').click()
        controle(f'{w}: windrichting omdraaien')
        # lagen
        p.locator('[data-laag="wolken"]').click()
        assert p.locator('#landschap [data-onderdeel="wolk"]').count() == 0
        p.locator('[data-laag="wolken"]').click()
        assert p.locator('#landschap [data-onderdeel="wolk"]').count() == 1
        p.locator('[data-laag="grond"]').click()
        assert p.locator('#landschap [data-onderdeel="grondwater"]').count() == 1
        p.locator('[data-laag="temp"]').click()
        if w == 1280:
            assert p.locator('#landschap [data-temp]').count() == 3
        p.screenshot(path=str(OUT / f'vrij-lagen-{w}.png'), full_page=True)
        controle(f'{w}: lagen aan en uit')
        # toetsenbord: schuif met pijltjes, onderdeel met Enter
        berg.focus(); p.keyboard.press('ArrowRight')
        expect(p.locator('#berg-uit')).to_have_text('1600 m')
        p.locator('#landschap [data-onderdeel="zee"]').focus(); p.keyboard.press('Enter')
        expect(p.locator('#info-titel')).to_have_text('Zee')
        p.locator('#tab-vrij').focus(); p.keyboard.press('ArrowRight')  # volgorde Vrij proberen · Uitleg · Oefenen
        expect(p.locator('#tab-uitleg')).to_have_attribute('aria-selected', 'true')
        controle(f'{w}: toetsenbord (pijltjes, Enter, tabbladen)')
        # animatie pauzeren
        pauze = p.locator('[data-animatie-pauze]')
        expect(pauze).to_be_visible()
        pauze.click(); expect(pauze).to_have_attribute('aria-pressed', 'true')
        pauze.click(); expect(pauze).to_have_attribute('aria-pressed', 'false')
        # pauzeren, dan hertekenen: pijlen blijven stil en Afspelen blijft bereikbaar
        pauze.click(); p.locator('[data-laag="grond"]').click(); p.wait_for_timeout(400)
        assert p.evaluate("document.getAnimations().filter(a=>a.playState==='running').length") == 0
        expect(pauze).to_be_visible(); pauze.click(); expect(pauze).to_have_attribute('aria-pressed', 'false')
        p.locator('[data-laag="grond"]').click()
        controle(f'{w}: pauzeknop voor de stromen')
        # voortgang overleeft herladen
        p.locator('#tab-vrij').click(); berg.fill('2200')
        p.reload(); expect(p.locator('#tab-vrij')).to_have_attribute('aria-selected', 'true')
        expect(p.locator('#berg-uit')).to_have_text('2200 m')
        geen_overloop(p)
        controle(f'{w}: keuzes blijven na herladen')
        rapport['viewports'].append(w)
        ctx.close()

    # werkt ook als localStorage geblokkeerd is
    ctx = b.new_context(viewport={'width': 1280, 'height': 900})
    ctx.add_init_script("Object.defineProperty(window,'localStorage',{get(){throw new Error('geblokkeerd')}})")
    p = ctx.new_page(); p.on('pageerror', lambda e: fouten.append('geblokkeerd: ' + str(e)))
    p.goto(URL); expect(p.locator('#status')).not_to_be_empty()
    p.locator('#tab-vrij').click(); p.locator('#berg').fill('2500'); expect(p.locator('#status')).to_contain_text('sneeuw')
    controle('opslag geblokkeerd: app werkt')
    ctx.close()
    # verminderde beweging: geen lopende animaties
    ctx = b.new_context(viewport={'width': 1280, 'height': 900}, reduced_motion='reduce')
    p = ctx.new_page(); p.goto(URL); expect(p.locator('#status')).not_to_be_empty()
    assert p.evaluate("document.getAnimations().filter(a=>a.playState==='running').length") == 0
    controle('verminderde beweging: stromen staan stil')
    ctx.close()
    b.close()

assert not fouten, fouten
assert not extern, extern
assert not ontbrekend, ontbrekend
rapport['resultaat'] = 'geslaagd'
(OUT / 'browser-resultaten.json').write_text(json.dumps(rapport, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
print(json.dumps(rapport, ensure_ascii=False, indent=2))
