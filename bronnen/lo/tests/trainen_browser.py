"""Leerlingroute voor Trainen en conditie. Vereist Playwright en een lokale site-server.

Gebruik: OEFENLAB_TEST_URL=http://127.0.0.1:8303 python3 bronnen/lo/tests/trainen_browser.py
"""
import os
import re
import tempfile
from pathlib import Path

from playwright.sync_api import expect, sync_playwright

BASE = os.environ.get('OEFENLAB_TEST_URL', 'http://127.0.0.1:3000').rstrip('/')
LAB = BASE + '/biologie/trainingslab/index.html'
DEST = Path(os.environ.get('OEFENLAB_SCREENSHOTS', tempfile.gettempdir() + '/oefenlab-trainen'))
DEST.mkdir(parents=True, exist_ok=True)

# Eén oplossing per verbeteropgave (zelfde als in trainen.test.mjs): dag -> (soort, minuten, rpe).
OPLOSSINGEN = {
    'Sam na twee zware dagen': {2: ('rust', None, None)},
    'bij dat doel past': {0: ('duur', 45, 6), 2: ('duur', 45, 6)},
    'een dag zonder kracht': {1: ('rust', None, None)},
    'echte prikkel': {0: ('duur', 45, 5), 2: ('duur', 45, 5)},
    'Lisa na de wedstrijd': {6: ('rust', None, None)},
    'rustig opbouwt': {'blok': {'duur': True, 'keer': False, 'zwaarte': False}},
    'blijft vooruitgaan': {'blok': {'duur': True, 'keer': False, 'zwaarte': False}},
    'Noor lichter': {0: ('kracht', 30, 6), 2: ('kracht', 30, 6), 4: ('kracht', 30, 6)},
}


def geen_scroll(page, waar):
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'), waar


def schermafbeelding(page, naam):
    page.evaluate('document.fonts.ready')
    page.screenshot(path=DEST / f'{naam}.png', full_page=False)


def vrij(page, breedte):
    page.goto(LAB)
    expect(page.locator('#feedback li').first).to_be_visible()
    expect(page.get_by_role('link', name='← Terug naar Lichamelijke opvoeding')).to_be_visible()
    hoogte = page.locator('#disclaimer').bounding_box()['height']
    assert hoogte <= 0.5 * 844 + 10, f'disclaimer {hoogte}px'
    page.get_by_role('button', name='Leeg schema').click()
    expect(page.locator('#feedback')).to_contain_text('nog geen training')
    rij = lambda i: page.locator(f'.tw-rij[data-dag="{i}"]')
    for i, (soort, rpe) in enumerate([('interval', '8'), ('interval', '8'), ('duur', '7')]):
        rij(i).locator('[data-veld=soort]').select_option(soort)
        rij(i).locator('[data-veld=rpe]').select_option(rpe)
    expect(page.locator('#feedback')).to_contain_text('Je hebt geen hersteldag na twee zware dagen')
    expect(page.locator('.tw-dag.tw-mark')).to_have_count(1)
    for i in (3, 4, 5):
        rij(i).locator('[data-veld=soort]').select_option('kracht')
    rij(0).locator('[data-veld=soort]').select_option('rust')
    rij(1).locator('[data-veld=soort]').select_option('rust')
    expect(page.locator('#feedback')).to_contain_text('Je doel is conditie, maar je traint vooral kracht')
    page.locator('#hartslagkaart summary').click()
    page.get_by_label('Leeftijd').fill('15')
    expect(page.locator('#hartslaguit')).to_contain_text('geen betrouwbare formule')
    expect(page.locator('#hartslaguit')).to_contain_text('220 − 15 = 205')
    expect(page.locator('#hartslaguit')).to_contain_text('onzeker')
    page.get_by_label('Leeftijd').fill('40')
    expect(page.locator('#hartslaguit')).to_contain_text('220 − 40 = 180')
    expect(page.locator('#hartslaguit')).to_contain_text('geen betrouwbare formule')
    page.get_by_label('Leeftijd').fill('15')
    geen_scroll(page, ('vrij', breedte))
    schermafbeelding(page, f'trainen-vrij-{breedte}')
    page.reload()
    expect(page.locator('.tw-rij[data-dag="3"] [data-veld=soort]')).to_have_value('kracht')
    # Afdrukken: disclaimer staat op de afdruk.
    page.evaluate('window.print = () => {}')
    page.get_by_role('button', name='Afdrukken').click()
    page.emulate_media(media='print')
    expect(page.locator('#afdruk')).to_be_visible()
    expect(page.locator('#afdruk')).to_contain_text('Oefenschema, geen advies voor jou')
    expect(page.locator('#afdruk')).to_contain_text('Donderdag')
    page.screenshot(path=DEST / f'trainen-afdruk-{breedte}.png', full_page=True)
    page.emulate_media(media='screen')
    page.get_by_role('button', name='Grafieken onderzoeken').click()
    page.locator('#grafiekkeuze').select_option('belasting')
    expect(page.locator('#grafiekvlak')).to_contain_text('punten')
    page.get_by_role('button', name='Schema maken').click()


def uitleg(page, breedte):
    page.goto(LAB + '#uitleg')
    for stap in range(1, 9):
        expect(page.locator('.wprog')).to_contain_text(f'Stap {stap} van 8')
        geen_scroll(page, ('uitleg', stap, breedte))
        if stap == 7:
            for href in ['../ademhaling/ademhalingslab.html', '../bloedsomloop/bloedsomlooplab.html', '../ademhaling/temperatuurregeling.html']:
                link = page.locator(f'#uitleg a[href="{href}"]')
                expect(link).to_have_count(1)
                assert page.request.get(link.evaluate('a => a.href')).ok, href
        if stap < 8:
            page.get_by_role('button', name='Volgende →').click()
    page.get_by_role('button', name='Zet kracht in de schemabouwer').click()
    expect(page.locator('#doel')).to_have_value('kracht')


def antwoorden(page):
    return page.evaluate("""async () => {
      const m = await import('./inhoud.mjs');
      return Object.fromEntries(m.HERKENNEN.map(v => [v.vraag, v.opties.find(o => o[1])[0]]));
    }""")


def herkennen(page, breedte):
    page.goto(LAB + '#oefen')
    page.reload()
    goed = antwoorden(page)
    page.locator('[data-start=herkennen]').click()
    for i in range(6):
        vraag = page.locator('.prompt .ask').inner_text().strip()
        juist = goed[vraag]
        if i == 0:
            page.get_by_role('button', name='Hint').click()
            expect(page.locator('#vraagfb')).to_contain_text('Hint.')
            fout = page.locator('[data-keuze=mc] button').filter(has_not_text=juist).first
            fout.click()
            expect(page.locator('#vraagfb')).to_contain_text('Niet goed.')
            schermafbeelding(page, f'trainen-oefen-fout-{breedte}')
        page.locator('[data-keuze=mc] button').filter(has_text=juist).first.click()
        expect(page.locator('#vraagfb')).to_contain_text('Goed!')
        geen_scroll(page, ('herkennen', i, breedte))
        page.locator('#volgende-vraag').click()
    expect(page.locator('.sumgrid div').first).to_contain_text('5')
    expect(page.locator('#oefen')).to_contain_text('Niveau beheerst.')
    page.get_by_role('button', name='Naar het leerpad').click()
    expect(page.locator('#oefen')).to_contain_text('Beste ronde: 5 van 6 foutloos')
    page.reload()
    expect(page.locator('#oefen')).to_contain_text('Beste ronde: 5 van 6 foutloos')


def rekenen(page, breedte):
    page.goto(LAB + '#oefen')
    page.reload()
    page.locator('[data-start=rekenen]').click()
    tekst = page.locator('.prompt .ask').inner_text()
    rust, maximum, procent = map(int, re.findall(r'\d+', tekst)[:3])
    page.locator('#in-reserve').fill(str(maximum + rust))
    page.locator('#in-reserve').press('Enter')
    expect(page.locator('#vraagfb')).to_contain_text('Je telde op')
    page.locator('#in-reserve').fill(str(maximum - rust))
    page.locator('#in-reserve').press('Enter')
    deel = (maximum - rust) * procent / 100
    page.locator('#in-deel').fill(str(round(procent * maximum / 100)))
    page.locator('#in-deel').press('Enter')
    expect(page.locator('#vraagfb')).to_contain_text('van het maximum')
    page.locator('#in-deel').fill(str(deel).replace('.', ','))
    page.locator('#in-deel').press('Enter')
    page.locator('#in-doel').fill(str(round(deel)))
    page.locator('#in-doel').press('Enter')
    expect(page.locator('#vraagfb')).to_contain_text('vergat de rusthartslag')
    page.locator('#in-doel').fill(str(round(rust + deel)))
    page.locator('#in-doel').press('Enter')
    expect(page.locator('#vraagfb')).to_contain_text('Goed!')
    expect(page.locator('#tekenvlak')).not_to_contain_text('?')
    schermafbeelding(page, f'trainen-rekenen-{breedte}')


def beoordelen(page, breedte):
    page.goto(LAB + '#oefen')
    page.reload()
    page.locator('[data-start=beoordelen]').click()
    knoppen = page.locator('.tw-knopweek button')
    for i in range(knoppen.count()):
        knop = knoppen.nth(i)
        if knop.is_disabled():
            continue
        knop.click()
        if page.locator('[data-keuze=principe]').count():
            break
        expect(page.locator('#vraagfb')).to_contain_text('Niet goed.')
    expect(page.locator('[data-keuze=principe]')).to_be_visible()
    for knop in page.locator('[data-keuze=principe] button').all():
        if not knop.is_disabled():
            knop.click()
        if 'Goed!' in page.locator('#vraagfb').inner_text():
            break
    expect(page.locator('#vraagfb')).to_contain_text('Goed!')
    expect(page.locator('.tw-mark').first).to_be_visible()
    schermafbeelding(page, f'trainen-beoordelen-{breedte}')


def verbeteren(page, breedte):
    page.goto(LAB + '#oefen')
    page.reload()
    page.locator('[data-start=verbeteren]').click()
    page.get_by_role('button', name='Controleer').click()
    expect(page.locator('#vraagfb')).to_contain_text('Niet goed.')
    opdracht = page.locator('.prompt .ask').inner_text()
    sleutel = next(k for k in OPLOSSINGEN if k in opdracht)
    for dag, waarde in OPLOSSINGEN[sleutel].items():
        page.locator(f'.tw-knopweek [data-sleutel="{dag}"]').click()
        if dag == 'blok':
            for k, aan in waarde.items():
                page.locator(f'#oefen-verhoog-{k}').set_checked(aan)
            continue
        soort, minuten, rpe = waarde
        page.locator(f'#oefen-soort-{dag}').select_option(soort)
        if minuten is not None:
            page.locator('#editor [data-veld=minuten]').fill(str(minuten))
            page.locator('#editor [data-veld=minuten]').dispatch_event('change')
            page.locator('#editor [data-veld=rpe]').select_option(str(rpe))
    page.get_by_role('button', name='Controleer').click()
    expect(page.locator('#vraagfb')).to_contain_text('Goed!')
    geen_scroll(page, ('verbeteren', breedte))
    schermafbeelding(page, f'trainen-verbeteren-{breedte}')


def run():
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.environ.get('OEFENLAB_CHROMIUM', '/usr/bin/chromium'), args=['--no-sandbox'])
        for breedte in (1280, 390):
            fouten = []
            context = browser.new_context(viewport={'width': breedte, 'height': 844 if breedte < 500 else 900},
                                          is_mobile=breedte < 500, has_touch=breedte < 500)
            page = context.new_page()
            page.set_default_timeout(5000)
            page.on('pageerror', lambda e: fouten.append(str(e)))
            page.on('console', lambda m: fouten.append(m.text) if m.type == 'error' else None)
            page.on('response', lambda r: fouten.append(f'{r.status} · {r.url}') if r.status >= 400 else None)
            page.on('request', lambda r: fouten.append(f'Extern verzoek · {r.url}') if not r.url.startswith(BASE + '/') else None)
            for stap in (vrij, uitleg, herkennen, rekenen, beoordelen, verbeteren):
                stap(page, breedte)
                print(f'Chromium {breedte} px · {stap.__name__} geslaagd', flush=True)
            assert not fouten, fouten
            context.close()
        geblokkeerd = browser.new_page()
        geblokkeerd.add_init_script("Object.defineProperty(window, 'localStorage', { get(){ throw Error('opslag geblokkeerd') } });")
        geblokkeerd.goto(LAB)
        expect(geblokkeerd.locator('#feedback li').first).to_be_visible()
        geblokkeerd.goto(LAB + '#oefen')
        expect(geblokkeerd.locator('#oefen')).to_contain_text('Nog niet gedaan')
        print('Geblokkeerde lokale opslag · geslaagd')


if __name__ == '__main__':
    run()
