"""Gerichte Chromium-proeven op een lopende lokale Oefenlab-server."""
from argparse import ArgumentParser
from datetime import date, timedelta
import json
from pathlib import Path
from playwright.sync_api import sync_playwright, expect


def proef(browser, basis, uitvoer):
    desktop = browser.new_context(viewport={'width': 1280, 'height': 900}, accept_downloads=True)
    mobiel = browser.new_context(viewport={'width': 390, 'height': 844}, is_mobile=True, has_touch=True, accept_downloads=True)
    desktop_page = desktop.new_page()
    page = mobiel.new_page()
    fouten = []
    for context in [desktop, mobiel]:
        context.on('page', lambda p: p.on('pageerror', lambda e: fouten.append(str(e))))
        context.on('response', lambda r: fouten.append(f'{r.status}: {r.url}') if r.status >= 400 else None)
        context.on('request', lambda r: fouten.append('extern verzoek: ' + r.url)
                   if r.url.startswith(('http:', 'https:')) and not r.url.startswith(basis) else None)
    for p in [desktop_page, page]:
        p.on('pageerror', lambda e: fouten.append(str(e)))
    def open_route(p, route):
        p.goto(basis + route)
        expect(p.locator('h1')).to_be_visible()
        assert p.evaluate('document.documentElement.scrollWidth') <= p.viewport_size['width'], route
    def foto(p, naam):
        p.screenshot(path=str(uitvoer / (naam + '.png')), animations='disabled')
    def download(p, knop):
        with p.expect_download() as resultaat:
            knop.click()
        return Path(resultaat.value.path()).read_text(encoding='utf-8')

    open_route(page, '/leren/strategie/')
    page.get_by_role('button', name='Dek de woorden af').tap()
    expect(page.get_by_text('kompas · riet · sleutel · schelp', exact=True)).to_have_count(0)
    page.get_by_label('Welke woorden weet je nog?').fill('kompas, riet')
    page.get_by_role('button', name='Ga naar herkennen').tap()
    for woord in ['kompas', 'riet', 'sleutel', 'schelp']:
        page.get_by_role('checkbox', name=woord, exact=True).check()
    page.get_by_role('button', name='Vergelijk mijn pogingen').tap()
    expect(page.get_by_text('Zelf opgehaald: 2 van 4.', exact=False)).to_be_visible()
    foto(page, '01-leerstrategieen-390')
    page.get_by_label('Kies een leerstrategie').select_option('conceptmap')
    page.get_by_label('Hart … bloed').select_option('pompt')
    page.get_by_role('tab', name='Uitleg').focus()
    page.keyboard.press('Enter')
    page.get_by_role('button', name='Volgende stap').click()
    expect(page.get_by_role('heading', name='Stap 2 van 4')).to_be_visible()
    page.get_by_role('tab', name='Vrij proberen').click()
    expect(page.get_by_label('Hart … bloed')).to_have_value('pompt')
    page.locator('.tekenopdracht select').select_option('Atoom')
    expect(page.get_by_text('Protonen en neutronen', exact=False)).to_have_count(0)
    page.get_by_role('button', name='Bekijk de tekencheck').click()
    expect(page.get_by_text('Protonen en neutronen', exact=False)).to_be_visible()
    page.get_by_role('tab', name='Oefenen').click()
    page.get_by_role('button', name='Start', exact=True).first.click()
    for i in range(6):
        page.get_by_role('radio').first.check()
        page.get_by_role('button', name='Controleer').click()
        page.get_by_role('button', name='Bekijk je resultaat' if i == 5 else 'Volgende vraag').click()
    expect(page.get_by_role('button', name='Terug naar het leerpad')).to_be_visible()

    open_route(page, '/nederlands/tekstenbank/?selectie=oefenteksten-op-weg-1f&vaardigheid=argumentatie')
    expect(page.locator('#telling')).to_contain_text('6')
    kaart = page.locator('#resultaten details').first
    kaart.locator('summary').first.tap()
    expect(kaart.get_by_text('Leesopdracht', exact=True)).to_be_visible()
    kaart.locator('textarea').fill('De tekst geeft een reden voor het voorstel.')
    expect(kaart.locator('.tb-model')).to_be_hidden()
    kaart.get_by_role('button', name='Vergelijk met het voorbeeldantwoord').tap()
    expect(kaart.locator('.tb-model')).to_be_visible()
    kaart.locator('.tb-opdracht').scroll_into_view_if_needed()
    foto(page, '02-tekstenbank-390')
    assert page.evaluate('document.documentElement.scrollWidth') <= page.viewport_size['width']

    open_route(page, '/leren/planner/?lab=stoffenlab')
    expect(page.get_by_label('Oefenen in een Oefenlab')).to_have_value('stoffenlab')
    page.get_by_label('Wat wil je kunnen?').fill('Massa en volume gebruiken')
    page.get_by_label('Toetsdatum').fill((date.today() + timedelta(days=14)).isoformat())
    page.get_by_role('button', name='Bewaar leerdoel').tap()
    expect(page.locator('#agenda input[type=checkbox]')).to_have_count(3)
    page.locator('#agenda input[type=checkbox]').first.check()
    expect(page.locator('#voortganglabel')).to_contain_text('1 van 3')
    page.reload()
    expect(page.locator('#agenda input[type=checkbox]').first).to_be_checked()
    assert page.locator('#agenda a').first.get_attribute('href').endswith('?lab=stoffenlab')
    planning = download(page, page.get_by_role('button', name='Planning downloaden'))
    assert len(json.loads(planning)['taken']) == 3
    page.locator('#import').set_input_files({'name': 'planning.json', 'mimeType': 'application/json', 'buffer': planning.encode()})
    page.get_by_role('button', name='Vervang mijn planning').click()
    expect(page.locator('#voortganglabel')).to_contain_text('1 van 3')
    page.locator('#agendakop').scroll_into_view_if_needed()
    foto(page, '03-studieplanner-390')

    p = desktop_page
    open_route(p, '/toetslab/matrijs/')
    p.get_by_role('button', name='Voeg de leerstrategieën-bank toe').click()
    expect(p.locator('#gevonden')).to_have_text('28 van 28 vragen')
    p.get_by_label('Toon OBIT voor de docentpilot').check()
    p.get_by_role('button', name='Bewerk:', exact=False).first.click()
    p.locator('#vraagform [name=rtti]').select_option('T1')
    p.get_by_role('button', name='Bewaar vraag').click()
    expect(p.locator('#bewerker')).to_be_hidden()
    vraag = p.locator('#vragen .vragenkaart').first
    vraag.get_by_role('checkbox').check()
    doel = p.locator('#doelform')
    doel.get_by_label('Leerdoel').fill('Je kunt herkennen onderscheiden van actief ophalen.')
    doel.locator('[name=moeilijkheid]').select_option('2')
    doel.get_by_label('Gewenst aantal vragen').fill('2')
    doel.get_by_role('button', name='Bewaar gewenst aantal').click()
    p.get_by_role('button', name='Vul aan uit gefilterde vragen').click()
    expect(p.locator('#punten')).to_have_text('3 vragen · 3 punten')
    toets = download(p, p.get_by_role('button', name='Download toets', exact=True))
    correctie = download(p, p.get_by_role('button', name='Download correctiemodel'))
    assert 'Goede keuze:' in correctie and 'Goede keuze:' not in toets
    werkblad = download(p, p.get_by_role('button', name='Werkblad downloaden'))
    assert json.loads(werkblad)['vragen'][0]['rttiBron'] == 'docent'
    p.locator('#import').set_input_files({'name': 'fout.json', 'mimeType': 'application/json', 'buffer': b'{"versie":99}'})
    expect(p.locator('#status')).to_contain_text('Import afgebroken')
    expect(p.locator('#punten')).to_contain_text('3 vragen')
    p.locator('#import').set_input_files({'name': 'toets.json', 'mimeType': 'application/json', 'buffer': werkblad.encode()})
    p.get_by_role('button', name='Vervang huidig werkblad').click()
    expect(p.locator('#punten')).to_contain_text('3 vragen')
    foto(p, '04-toetsmatrijs-1280')
    open_route(page, '/toetslab/matrijs/')
    page.get_by_role('button', name='Kies een bestaande Oefenlab-bank').tap()
    expect(page.locator('#bronbank')).to_be_visible(timeout=20000)
    page.locator('#bronbank').select_option('nederlands-lezen')
    page.get_by_role('button', name='Neem vragen over').tap()
    expect(page.locator('#status')).to_contain_text('toegevoegd')
    assert page.evaluate('document.documentElement.scrollWidth') <= page.viewport_size['width']

    open_route(p, '/presentatielab/#leerstrategieen')
    p.get_by_text('Presentatie exporteren', exact=True).click()
    export = download(p, p.get_by_role('button', name='Download dia’s als HTML'))
    assert 'Wat deed je?' in export and '<b>Antwoord:</b>' not in export and '<iframe' not in export
    p.get_by_label('Antwoorden opnemen').check()
    antw = download(p, p.get_by_role('button', name='Download dia’s als HTML'))
    assert '<b>Antwoord:</b>' in antw
    p.get_by_role('button', name='Start de presentatie').click()
    p.get_by_role('button', name='Overzicht').click()
    p.get_by_role('button', name='Wat deed je?', exact=False).click()
    expect(p.locator('.antwoord')).to_be_hidden()
    p.get_by_role('button', name='Docentbediening').click()
    p.get_by_role('button', name='Tel een hand bij antwoord B').click()
    expect(p.locator('output').filter(has_text='B: 1')).to_be_visible()
    p.get_by_role('button', name='Toon het antwoord').click()
    expect(p.locator('.antwoord')).to_be_visible()
    foto(p, '05-presentatielab-1280')
    p.get_by_role('button', name='Volledig scherm').click()
    expect(p.get_by_role('button', name='Verlaat volledig scherm')).to_be_visible()
    p.get_by_role('button', name='Verlaat volledig scherm').click()
    open_route(page, '/presentatielab/#hart-en-bloedvaten/1')
    expect(page.locator('#dia h2')).to_be_visible()
    page.keyboard.press('ArrowRight')
    expect(page.locator('#teller')).to_contain_text('Dia 2')
    assert not fouten, '\n'.join(fouten)
    print('Chromium: alle vijf routes geslaagd op 390 en/of 1280 px; geen consolefouten, externe verzoeken of HTTP-fouten.')


if __name__ == '__main__':
    parser = ArgumentParser(description=__doc__)
    parser.add_argument('--url', default='http://127.0.0.1:3000')
    parser.add_argument('--uitvoer', type=Path, default=Path('/tmp/onderwijsondersteuning-browser'))
    args = parser.parse_args()
    args.uitvoer.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox'])
        proef(browser, args.url.rstrip('/'), args.uitvoer)
