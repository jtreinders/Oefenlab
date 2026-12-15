"""Gerichte Chromium-proef. Start eerst python3 -m http.server 3000 --directory site."""
import argparse
import re
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--url', default='http://127.0.0.1:3000')
parser.add_argument('--chromium', default='/usr/bin/chromium')
parser.add_argument('--beelden', type=Path)
args = parser.parse_args()
basis = args.url.rstrip('/')
paden = '/nederlands/taallabs/'
fouten = []


def open_pagina(context, route):
    pagina = context.new_page()
    pagina.set_default_timeout(6000)
    pagina.on('pageerror', lambda error: fouten.append(str(error)))
    pagina.on('response', lambda response: fouten.append(response.url)
              if response.status >= 400 and response.url.startswith(basis) else None)
    pagina.goto(basis + route)
    return pagina


def past(pagina):
    assert pagina.evaluate('document.documentElement.scrollWidth <= innerWidth'), pagina.url


def scherm(pagina, bestand):
    past(pagina)
    if args.beelden:
        args.beelden.mkdir(parents=True, exist_ok=True)
        pagina.evaluate('document.fonts.ready')
        pagina.screenshot(path=args.beelden / f'{bestand}.jpg', quality=82, full_page=True)


def actie(pagina, naam):
    pagina.locator(f'[data-actie="{naam}"]').click()


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=args.chromium,
                                 args=['--no-sandbox', '--use-fake-ui-for-media-stream',
                                       '--use-fake-device-for-media-stream'])
    desktop = browser.new_context(viewport={'width': 1280, 'height': 850})
    mobiel = browser.new_context(viewport={'width': 390, 'height': 844},
                                is_mobile=True, has_touch=True, device_scale_factor=1)
    smal = browser.new_context(viewport={'width': 320, 'height': 720},
                              is_mobile=True, has_touch=True, device_scale_factor=1)
    nt2 = open_pagina(desktop, paden + 'nt2/')
    expect(nt2.locator('#tab-vrij')).to_have_attribute('aria-selected', 'true')
    expect(nt2.locator('#beeld [lang=ar]')).to_have_attribute('dir', 'rtl')
    assert nt2.locator('#beeld [lang=ar]').evaluate('node=>getComputedStyle(node).direction') == 'rtl'
    expect(nt2.locator('#kaart option')).to_have_count(26)
    nt2.locator('#kaart').select_option('12')
    expect(nt2.locator('#beeld')).to_contain_text('maan')
    scherm(nt2, 'nt2-alfabet-1280')
    with nt2.expect_response(lambda r: r.url.endswith('/alfabet-13.mp3') and r.ok):
        actie(nt2, 'audio:alfabet-13:0.72')
    actie(nt2, 'audio-stop')
    nt2.locator('#niveau').select_option('A2')
    nt2.locator('#les').select_option('volgorde')
    actie(nt2, 'schuif:3')
    nt2.locator('#tab-vrij').focus()
    nt2.keyboard.press('ArrowRight')
    expect(nt2.locator('#tab-uitleg')).to_be_focused()
    actie(nt2, 'uitleg-stap:2')
    expect(nt2.locator('[data-actie="uitleg-stap:2"]')).to_have_attribute('aria-pressed','true')
    actie(nt2, 'uitleg-afspelen')
    expect(nt2.locator('[data-actie="uitleg-stap:0"]')).to_have_attribute('aria-pressed','true')
    actie(nt2, 'uitleg-afspelen')
    nt2.locator('#tab-uitleg').focus()
    nt2.keyboard.press('ArrowLeft')
    expect(nt2.locator('[data-actie="terug:3"]')).to_have_text('Ik')
    nt2.close()

    nt2 = open_pagina(mobiel, paden + 'nt2/?tab=oefen')
    nt2.locator('#niveau').select_option('A1')
    nt2.locator('#les').select_option('vragen')
    actie(nt2, 'start')
    for _ in range(6):
        nt2.locator('.taal-keuzes button').first.click()
        if not nt2.locator('[data-actie=verder]').count():
            nt2.locator('.taal-keuzes button').nth(1).click()
        expect(nt2.locator('#werkblad .fb')).to_be_visible()
        actie(nt2, 'verder')
    expect(nt2.locator('#werkblad h2')).to_have_text('Resultaat')
    scherm(nt2, 'nt2-resultaat-390')
    nt2.locator('#steun').select_option('')
    expect(nt2.locator('#werkblad [lang=ar]')).to_have_count(0)
    nt2.close()

    gesprek = open_pagina(mobiel, paden + 'gesprek/')
    for taal in ('en', 'de', 'fr', 'nl'):
        gesprek.locator('#taal').select_option(taal)
        # Evenveel situaties als in situaties.js (sinds #1714: 30 per taal).
        expect(gesprek.locator('#situatie option')).to_have_count(30)
        past(gesprek)
    gesprek.locator('#taal').select_option('fr')
    gesprek.locator('#situatie').select_option('sollicitatie')
    actie(gesprek, 'wissel')
    gesprek.locator('#eigen-antwoord').fill('J’aime travailler en équipe.')
    gesprek.locator('#tab-uitleg').click()
    gesprek.locator('#tab-vrij').click()
    expect(gesprek.locator('#eigen-antwoord')).to_have_value('J’aime travailler en équipe.')
    gesprek.locator('#eigen-form button[type=submit]').click()
    expect(gesprek.locator('#werkblad')).to_contain_text('Vergelijk zelf')
    expect(gesprek.locator('#beeld .jij')).to_have_count(0)
    actie(gesprek, 'model:1')
    expect(gesprek.locator('#beeld')).to_contain_text('Pourriez-vous nous donner un exemple')
    gesprek.locator('#eigen-antwoord').fill("Pendant mon stage, j’ai aidé des clients à trouver des produits.")
    gesprek.locator('#eigen-form button[type=submit]').click()
    expect(gesprek.locator('#werkblad')).to_contain_text('Gesprek afgerond')
    scherm(gesprek, 'gesprek-frans-390')
    gesprek.close()

    gesprek = open_pagina(desktop, paden + 'gesprek/?tab=oefen')
    gesprek.locator('#situatie').select_option('restaurant')
    actie(gesprek, 'keuze:2')
    expect(gesprek.locator('#werkblad .fb')).to_contain_text('een glas water')
    actie(gesprek, 'keuze:0')
    expect(gesprek.locator('#beeld')).to_contain_text('Wilt u er brood bij?')
    actie(gesprek, 'keuze:1')
    expect(gesprek.locator('#werkblad .fb')).to_contain_text('Lees de vraag opnieuw')
    actie(gesprek, 'keuze:0')
    expect(gesprek.locator('#werkblad')).to_contain_text('0 van 2')
    scherm(gesprek, 'gesprek-restaurant-1280')
    gesprek.close()

    uitspraak = open_pagina(desktop, paden + 'uitspraak/')
    expect(uitspraak.locator('#mond')).to_be_visible()
    actie(uitspraak, 'kant:1')
    expect(uitspraak.locator('#mond')).to_have_attribute('aria-label', 'Open je mond. Houd de tong laag, met een opener klank.')
    actie(uitspraak, 'analyse')
    expect(uitspraak.locator('#grafiek')).to_be_visible()
    scherm(uitspraak, 'uitspraak-doorsnede-en-meting-1280')
    uitspraak.evaluate('window.microfoonAanvragen = 0')
    uitspraak.evaluate("""() => {
        const getUserMedia = navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);
        navigator.mediaDevices.getUserMedia = options => {
            window.microfoonAanvragen++;
            return getUserMedia(options);
        };
    }""")
    uitspraak.locator('#opname summary').click()
    actie(uitspraak, 'opname-vraag')
    assert uitspraak.evaluate('window.microfoonAanvragen') == 0
    actie(uitspraak, 'opname-start')
    expect(uitspraak.locator('[data-actie=opname-stop]')).to_have_text('Stop opname')
    assert uitspraak.evaluate('window.microfoonAanvragen') == 1
    uitspraak.wait_for_timeout(450)
    actie(uitspraak, 'opname-stop')
    expect(uitspraak.locator('#opname audio')).to_have_attribute('src', re.compile('^blob:'))
    uitspraak.locator('#tab-oefen').click()
    actie(uitspraak, 'analyse-opname')
    expect(uitspraak.locator('#meting')).to_contain_text('Jouw opname')
    actie(uitspraak, 'opname-wis')
    expect(uitspraak.locator('#opname audio')).to_have_count(0)
    actie(uitspraak, 'start')
    expect(uitspraak.locator('#mond')).to_have_count(0)
    actie(uitspraak, 'antwoord:0')
    expect(uitspraak.locator('#mond')).to_be_visible()
    uitspraak.close()

    geweigerd = browser.new_context()
    geweigerd.add_init_script("""navigator.mediaDevices.getUserMedia = () =>
      Promise.reject(new DOMException('Geweigerd', 'NotAllowedError'));""")
    uitspraak = open_pagina(geweigerd, paden + 'uitspraak/')
    uitspraak.locator('#opname summary').click()
    actie(uitspraak, 'opname-vraag')
    actie(uitspraak, 'opname-start')
    expect(uitspraak.locator('#opname [role=status]')).to_contain_text('geweigerd')
    geweigerd.close()

    smal.add_init_script("Object.defineProperty(navigator,'mediaDevices',{value:undefined});")
    uitspraak = open_pagina(smal, paden + 'uitspraak/')
    uitspraak.locator('#opname summary').click()
    expect(uitspraak.locator('#opname')).to_contain_text('geen opnamefunctie')
    expect(uitspraak.locator('[data-actie=opname-start]')).to_have_count(0)
    uitspraak.locator('#soort').select_option('Intonatie')
    expect(uitspraak.locator('#beeld')).to_contain_text('↘')
    actie(uitspraak, 'kant:1')
    expect(uitspraak.locator('#beeld')).to_contain_text('↗')
    scherm(uitspraak, 'uitspraak-zonder-microfoon-320')
    uitspraak.close()

    for taal in ('engels', 'duits', 'frans'):
        mix = open_pagina(desktop, f'/{taal}/grammatica/?onderdeel=alles-door-elkaar')
        expect(mix.locator('#left .prompt')).to_be_visible()
        expect(mix.locator('#onderdeel')).to_have_value('alles-door-elkaar')
        past(mix)
        mix.locator('#tab-oefen').click()
        mix.locator('[data-start="3"]').click()
        expect(mix.locator('.qhead')).to_contain_text('Met hulp')
        mix.locator('#onderdeel').select_option('context')
        expect(mix.locator('#left')).to_contain_text('Een ronde is 6 zinnen')
        mix.locator('[data-start="2"]').click()
        mix.locator('#left [data-opt]').first.click()
        expect(mix.locator('#q-fb')).to_be_visible()
        if taal == 'duits':
            scherm(mix, 'grammatica-context-duits-1280')
        mix.locator('#onderdeel').select_option('alles-door-elkaar')
        expect(mix.locator('.qhead')).to_contain_text('zin 1 van 10')
        mix.locator('#tab-uitleg').click()
        expect(mix.locator('#left a[href*="onderdeel=context"]')).to_be_visible()
        mix.close()

    grammatica = open_pagina(mobiel,'/nederlands/grammaticalab/')
    grammatica.locator('#v-ond').select_option('mix')
    grammatica.locator('#v-start').click()
    namen = set()
    for _ in range(5):
        namen.add(grammatica.locator('.prompt .ask').inner_text())
        grammatica.locator('#q-check').click()
        if not grammatica.locator('#q-verder').count():
            grammatica.locator('#q-check').click()
        grammatica.locator('#q-verder').click()
    assert len(namen) == 5, namen
    scherm(grammatica,'grammatica-mix-nederlands-390')
    grammatica.close()

    klein = open_pagina(smal,'/engels/grammatica/to-be.html?tab=uitleg')
    expect(klein.locator('#left')).to_contain_text('to be')
    klein.locator('#tab-vrij').click()
    expect(klein.locator('#left .prompt')).to_be_visible()
    past(klein)
    klein.close()

    for context in (desktop,mobiel,smal):
        context.close()
    browser.close()
    assert not fouten, fouten

print('Chromium geslaagd: 1280, 390 en 320 px; leerlingroutes van alle vier trajecten.')
