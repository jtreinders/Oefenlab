#!/usr/bin/env python3
"""Speel het proefexamen door in Chromium, met eigen vragen en een eigen afbeelding."""
import asyncio
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os
from pathlib import Path
from threading import Thread

from playwright.async_api import async_playwright, expect

ROOT = Path(__file__).resolve().parents[2]
EXAMEN = 'NA1-KB-PROEF-INTERACTIE'
BRON = '<h3>Een park in de stad</h3>' + ''.join(
    f'<p>Aantekening {nr}. In het park tellen buurtbewoners iedere week hoeveel vogels ze zien.</p>'
    for nr in range(1, 41)
)
BEELD = '''<svg xmlns="http://www.w3.org/2000/svg" width="600" height="200" viewBox="0 0 600 200">
<rect width="300" height="200" fill="#cadcf8"/><rect x="300" width="300" height="200" fill="#e2e8c1"/>
</svg>'''


def vraag(nr, tekst, veld, goed=None):
    f = {
        'bron': BRON if nr <= 2 else '',
        'leestekst': nr <= 2,
        'vraag': tekst,
        'v': {'RESPONSE': veld},
        'decl': {'RESPONSE': {'goed': [goed] if goed is not None else [], 'map': {}}},
        'rp': 'match_correct.xml' if goed is not None else None,
    }
    if nr == 1:
        f['rub'] = {'regels': [{'h': 'De drie berekeningen staan er.', 'p': 1}]}
    return {'id': f'{EXAMEN}-{nr}', 'ex': EXAMEN, 'nr': str(nr), 'ld': [], 'p': 1, 'f': f}


VRAGEN = [
    vraag(1, '<p>Noteer een breuk, een macht en een wortel.</p><div data-v="RESPONSE"></div>',
          {'t': 'txt', 'reken': True}),
    vraag(2, '<p>Hoeveel dagen zitten in een week? <span data-v="RESPONSE"></span></p>',
          {'t': 'in', 'n': 2, 'mask': '^\\d{0,2}$'}, '7'),
    vraag(3, '<p>Klik op het bijvoeglijk naamwoord.</p><p><span data-v="RESPONSE"></span></p>',
          {'t': 'klik', 'naam': 'Zin met klikbare woorden',
           'zin': ['De ', ' ', ' staat op het ', '.'],
           'op': [['rode', 'rode'], ['bank', 'bank'], ['plein', 'plein']]}, 'rode'),
    vraag(4, '<p>Kies het blauwe vak.</p><div data-v="RESPONSE"></div>',
          {'t': 'klik', 'beeld': {'src': 'proef/kaart.svg', 'alt': 'Twee vakken, links blauw en rechts groen.'},
           'op': [['links', 'Blauw vak links', 25, 50], ['rechts', 'Groen vak rechts', 75, 50]]}, 'links'),
]
BANK = {'examens': {EXAMEN: {
    'bron': 'Eigen proefvragen', 'titel': 'Proef digitale interactie',
    'vragen': [q['id'] for q in VRAGEN], 'jaar': 2026, 'tijdvak': 1
}}, 'vragen': VRAGEN}


class Stil(SimpleHTTPRequestHandler):
    def log_message(self, *_):
        pass


async def controle(browser, basis, breedte):
    pg = await browser.new_page(viewport={'width': breedte, 'height': 820}, has_touch=breedte == 390,
                                is_mobile=breedte == 390)
    fouten = []
    pg.on('pageerror', lambda e: fouten.append(str(e)))
    pg.on('response', lambda r: fouten.append(f'{r.status}: {r.url}') if r.status >= 400 else None)
    await pg.route('**/facet/nask1-kb.json?*', lambda r: r.fulfill(json=BANK))
    await pg.route('**/facet/media/proef/kaart.svg', lambda r: r.fulfill(body=BEELD, content_type='image/svg+xml'))
    await pg.goto(basis + '/examentrainer/digitaal.html?vak=nask1-kb')
    await pg.locator(f'[data-ex="{EXAMEN}"]').click()
    await pg.locator('#dg-begin').press('Enter')

    bron = pg.get_by_role('region', name='Leestekst')
    await bron.press('PageDown')
    await pg.wait_for_function('document.getElementById("dg-bron").scrollTop > 0')
    assert await pg.locator('#dg-inhoud').evaluate('(el) => el.scrollTop') == 0

    berekening = pg.get_by_role('textbox', name='Jouw berekening')
    await pg.get_by_role('button', name='Breuk', exact=True).press('Enter')
    await expect(berekening).to_be_focused()
    await expect(berekening).to_have_value('()/()')
    assert await berekening.evaluate('(el) => el.selectionStart') == 1
    await berekening.fill('9')
    await berekening.press('Control+a')
    await pg.get_by_role('button', name='Macht', exact=True).press('Space')
    await berekening.press('2')
    await expect(berekening).to_have_value('(9)^(2)')
    await berekening.press('End')
    await berekening.press('Enter')
    await pg.get_by_role('button', name='Wortel', exact=True).press('Enter')
    await berekening.press('1')
    await berekening.press('6')
    formule = '(9)^(2)\n√(16)'
    await expect(berekening).to_have_value(formule)

    volgende = pg.locator('#n-volgende')
    await volgende.press('Enter')
    assert await bron.evaluate('(el) => el.scrollTop') > 0
    await pg.get_by_role('textbox', name='Invulvak 1').fill('7')
    await volgende.press('Enter')
    await expect(bron).to_have_count(0)
    rood = pg.get_by_role('button', name='rode', exact=True)
    await rood.press('Space')
    await expect(rood).to_have_attribute('aria-pressed', 'true')
    await volgende.press('Enter')
    links = pg.get_by_role('button', name='Blauw vak links')
    rechts = pg.get_by_role('button', name='Groen vak rechts')
    if breedte == 390:
        await links.tap()
        await links.tap()
    else:
        await links.press('Enter')
        await links.press('Enter')
    await expect(links).to_have_attribute('aria-pressed', 'false')
    await rechts.press('Space')
    await expect(rechts).to_have_attribute('aria-pressed', 'true')
    assert await rechts.evaluate('(el) => el.offsetWidth >= 44 && el.offsetHeight >= 44')
    assert await pg.evaluate('document.documentElement.scrollWidth <= document.documentElement.clientWidth')
    await pg.add_script_tag(path=str(ROOT / 'tools/vendor/axe.min.js'))
    uit = await pg.evaluate('''() => axe.run('.fq-klikbeeld', { runOnly: ['button-name', 'image-alt', 'aria-valid-attr-value'] })''')
    assert not uit['violations'], uit['violations']

    # Herladen vanuit de examen-URL, vervolgens inleveren en de punten controleren.
    await pg.reload()
    await expect(pg.locator('#dg-begin')).to_be_visible()
    await pg.locator('#dg-begin').press('Enter')
    await expect(berekening).to_have_value(formule)
    await pg.locator('#n-overzicht').press('Enter')
    await pg.locator('#lever-in').press('Enter')
    await pg.locator('#lever-ja').press('Enter')
    await expect(pg.locator('#dg-inlever')).to_contain_text('Score: 2 van 4 punten')
    assert await pg.evaluate('DGTest.staat().st.score') == {
        f'{EXAMEN}-2': 1, f'{EXAMEN}-3': 1, f'{EXAMEN}-4': 0
    }
    await pg.locator('#dg-raster').get_by_role('button', name='Vraag 4, beantwoord').press('Enter')
    await expect(rechts).to_be_disabled()
    await expect(pg.locator('#dg-nakijk')).to_contain_text('Goed antwoord: Blauw vak links')
    assert not fouten, fouten
    await pg.close()
    print(f'{breedte}px: leestekst, formules, invullen, klikvragen, opslag en nakijken geslaagd')


async def controle_papier(browser, basis):
    pg = await browser.new_page(viewport={'width': 390, 'height': 820}, has_touch=True, is_mobile=True)
    await pg.goto(basis + '/examentrainer/digitaal.html?vak=engels-bb')
    await pg.locator('[data-ex="EN-BB-2017-1"]').click()
    await pg.wait_for_selector('#dg-info:not([hidden])')
    await pg.evaluate("""() => [...document.querySelectorAll('#dg-numlijst button')]
                          .find(b => b.textContent === '18').click()""")
    bron = pg.get_by_role('region', name='Leestekst')
    await expect(bron).to_contain_text('Agatha Parrot')
    assert await bron.evaluate('(el) => el.scrollHeight > el.clientHeight')
    await bron.press('PageDown')
    await pg.wait_for_function('document.getElementById("dg-bron").scrollTop > 0')
    await pg.close()
    print('390px: onafhankelijke leestekst in het echte BB-examen Engels 2017-I')


async def main():
    with ThreadingHTTPServer(('127.0.0.1', 0), partial(Stil, directory=ROOT / 'site')) as httpd:
        Thread(target=httpd.serve_forever, daemon=True).start()
        basis = f'http://127.0.0.1:{httpd.server_port}'
        async with async_playwright() as p:
            browser = await p.chromium.launch(executable_path=os.environ.get('CHROMIUM_BIN'))
            for breedte in (1280, 390):
                await controle(browser, basis, breedte)
            await controle_papier(browser, basis)
            await browser.close()
        httpd.shutdown()


if __name__ == '__main__':
    asyncio.run(main())
