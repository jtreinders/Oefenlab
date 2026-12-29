"""Browserrooktest voor ronde 2C, optioneel met afbeeldingen per module en schermmaat."""
import os
from pathlib import Path
from urllib.parse import urlparse

from playwright.sync_api import expect, sync_playwright

BASE = os.environ.get('BASE_URL', 'http://127.0.0.1:3000').rstrip('/')
LABS = ['roboticalab', 'regeltechnieklab', 'storingsdiagnoselab']
OUTPUT = os.environ.get('MECHATRONICA_BEELDEN')


def route(page, lab, module=None, tab='vrij'):
    suffix = f'#{module}/{tab}' if module else ''
    page.goto(f'{BASE}/techniek/{lab}/{suffix}', wait_until='domcontentloaded')
    expect(page.locator('#selectors select').first).to_be_visible()


def measure(page, point, mode):
    page.get_by_label('Meetpunt', exact=True).select_option(point)
    page.get_by_label('Meetstand', exact=True).select_option(mode)
    page.get_by_role('button', name='Meet', exact=True).click()


def view(page, lab, module):
    page.locator('#selectors select').first.select_option(module)
    expect(page.locator('#module-title')).to_have_text(
        page.locator('#selectors select').first.locator('option:checked').inner_text()
    )
    expect(page.locator('#visual').locator('svg,canvas').first).to_be_visible()
    run_to_end = page.get_by_role('button', name='Simuleer tot 60 s')
    next_tick = page.get_by_role('button', name='Volgende tijdstap')
    if run_to_end.count():
        run_to_end.click()
        expect(page.locator('#visual')).to_contain_text('60 s')
    elif next_tick.count():
        next_tick.click()
        expect(page.get_by_role('slider', name='Tijdstap')).to_have_value('1')
    if lab == 'storingsdiagnoselab':
        if module == 'thermografie':
            page.get_by_role('button', name='Stap +0,5 s').click()
            measure(page, 'connector', 'Thermografie')
        elif module == 'trillingen':
            measure(page, 'amp1', 'Spectrum')
        elif module == 'plc':
            measure(page, 'start', 'Signaal')
    if lab == 'roboticalab' and module == 'inverse':
        page.get_by_role('button', name='Elleboog hoog', exact=True).click()


def functional(page):
    route(page, 'roboticalab', 'robotcel')
    expect(page.get_by_role('status').filter(has_text='Opslagbak')).to_be_visible()
    play = page.get_by_role('button', name='Speel traject af')
    expect(play).to_be_disabled()
    page.get_by_role('button', name='Tussenpunt toevoegen').click()
    expect(play).to_be_enabled()
    page.get_by_label('Positie in traject').press('End')
    expect(page.locator('#visual')).to_contain_text('Tijd')
    route(page, 'roboticalab', 'direct')
    expect(page.get_by_label('Projectie', exact=True)).to_have_value('2d')
    expect(page.locator('#selectors label', has_text='Moeilijkheid')).to_be_hidden()
    page.get_by_label('Projectie', exact=True).select_option('3d')
    expect(page.get_by_label('Flensrol')).to_be_visible()
    take = page.get_by_label('Elleboog', exact=True)
    take.focus()
    old = take.input_value()
    take.press('ArrowRight')
    assert take.input_value() != old
    route(page, 'roboticalab', 'programmeren', 'oefen')
    expect(page.get_by_role('heading', name='Leerpad · Robot programmeren')).to_be_visible()
    page.get_by_text('Programmeeropdrachten: schrijf zelf een programma').click()
    page.get_by_label('Begeleide programmeeropdracht').select_option('3')
    page.get_by_label('Virtueel programma').fill('GA PAK\nGRIJP DICHT\nGA LEG\nGRIJP OPEN')
    page.get_by_role('button', name='Controleer programma').click()
    expect(page.get_by_text('Opdracht behaald.', exact=False)).to_be_visible()
    page.get_by_role('button', name='Voer volgende regel uit').click()
    expect(page.get_by_text('Regel 1 · GA PAK')).to_be_visible()
    page.get_by_role('tab', name='Vrij proberen').click()
    expect(page.get_by_label('Virtueel programma')).to_have_value('GA PAK\nGRIJP DICHT\nGA HOOG\nGA LEG\nGRIJP OPEN')
    page.get_by_role('tab', name='Oefenen').click()
    page.get_by_text('Programmeeropdrachten: schrijf zelf een programma').click()
    expect(page.get_by_label('Virtueel programma')).to_have_value('GA PAK\nGRIJP DICHT\nGA LEG\nGRIJP OPEN')
    route(page, 'regeltechnieklab', 'pi')
    page.get_by_role('button', name='Stap +1 s').click()
    expect(page.locator('#visual')).to_contain_text('1 s')
    page.get_by_role('tab', name='Uitleg').click()
    page.get_by_role('button', name='Volgende stap').click()
    expect(page.get_by_text('Stap 2 van 2')).to_be_visible()
    page.get_by_role('tab', name='Vrij proberen').click()
    expect(page.locator('#visual')).to_contain_text('1 s')
    page.get_by_role('tab', name='Oefenen').click()
    # Oefenen op het model: leerpad, een vraag met een fout antwoord (tweede kans) en het model laat de uitkomst zien.
    expect(page.get_by_role('heading', name='Leerpad · PI-regeling')).to_be_visible()
    page.locator('[data-start="voorspel"]').click()
    kaart = page.locator('.oef-actief')
    kaart.locator('.choice:not(:disabled)').first.click()
    expect(page.locator('.fb.bad, .fb.good').first).to_be_visible()
    page.get_by_role('button', name='Stoppen').click()
    route(page, 'regeltechnieklab', 'thermostaat')
    page.get_by_role('button', name='Simuleer tot 60 s').click()
    expect(page.locator('#visual')).to_contain_text('Keer geschakeld')
    route(page, 'regeltechnieklab', 'staprespons')
    page.get_by_label('Dempingsfactor', exact=True).press('Home')
    expect(page.get_by_text('Toenemende trilling', exact=True)).to_be_visible()
    route(page, 'storingsdiagnoselab', 'sensoren')
    inductive = page.locator('.mc-stage svg').inner_html()
    page.get_by_label('Bouw een storing in', exact=True).select_option('sensoren-3')
    expect(page.get_by_text('Onderzoeksmethode')).to_have_count(0)
    assert page.locator('.mc-stage svg').inner_html() != inductive
    route(page, 'storingsdiagnoselab', 'elektrisch', 'oefen')
    expect(page.get_by_role('heading', name='Leerpad · Elektrische storingen')).to_be_visible()
    expect(page.get_by_text('Casussen oplossen').first).to_be_visible()
    page.get_by_text('Open onderzoek: zoek zelf de storing').click()
    page.get_by_label('Kies een onderzoeksopdracht').select_option('elektrisch-1')
    measure(page, 'wire', 'Stroom')
    expect(page.get_by_text('Dit meetpunt vraagt een andere meetstand.')).to_be_visible()
    page.get_by_label('Hypothese of diagnose').select_option(label='Heendraad onderbroken')
    page.get_by_role('button', name='Noteer hypothese').click()
    measure(page, 'wire', 'Spanning')
    expect(page.locator('.mc-instrument strong')).to_have_text('24 V')
    page.get_by_role('button', name='Controleer diagnose').click()
    expect(page.get_by_text('Diagnose klopt.',exact=False)).to_be_visible()
    page.get_by_role('button', name='Vervang de virtuele heendraad.').click()
    measure(page, 'wire', 'Spanning')
    expect(page.get_by_text('Herstel bevestigd met een herhaalmeting.', exact=False)).to_be_visible()
    expect(page.locator('.mc-instrument strong')).to_have_text('0,2 V')
    link = page.get_by_role('link', name='Terug naar Techniek')
    expect(link).to_have_attribute('href', f'{BASE}/index.html#vak-techniek')
    page.goto(f'{BASE}/')
    for lab, titel in zip(LABS, ['Robotica', 'Regeltechniek', 'Storingzoeken']):
        page.locator('#q').fill(titel)
        expect(page.locator('#results').locator(f'a[href="techniek/{lab}/"]').first).to_be_visible()
    page.locator('#q').fill('Bodeplot')
    expect(page.locator('#results').locator('a[href="techniek/regeltechnieklab/"]').first).to_be_visible()


def main():
    if OUTPUT:
        Path(OUTPUT).mkdir(parents=True, exist_ok=True)
    with sync_playwright() as pw:
        browser = pw.chromium.launch(
            executable_path=os.environ.get('CHROMIUM'),
            args=['--no-sandbox', '--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--disable-dev-shm-usage']
        )
        for width, height in [(1280, 960), (768, 1024), (390, 844)]:
            for lab in LABS:
                page = browser.new_page(viewport={'width':width,'height':height}, reduced_motion='reduce')
                errors = []
                page.on('pageerror', lambda error: errors.append(str(error)))
                page.on('response', lambda r: errors.append(f'{r.status} {r.url}') if r.status >= 400 else None)
                page.on('request', lambda r: errors.append(f'Extern: {r.url}')
                        if r.url.startswith('http') and urlparse(r.url).netloc != urlparse(BASE).netloc else None)
                route(page, lab)
                modules = page.locator('#selectors select').first.locator('option').evaluate_all('(os)=>os.map(o=>o.value)')
                for module in modules:
                    view(page, lab, module)
                    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'), (lab, module, width)
                    if OUTPUT:
                        path = Path(OUTPUT) / f'{lab}-{module}-{width}.jpg'
                        page.screenshot(path=str(path), type='jpeg', quality=82, full_page=True)
                    for name in ['Oefenen', 'Uitleg', 'Vrij proberen']:
                        page.get_by_role('tab', name=name).click()
                        expect(page.get_by_role('tab', name=name)).to_have_attribute('aria-selected', 'true')
                assert not errors, (lab, width, errors)
                print(f'{lab}, {width}px: {len(modules)} modules en werkvormen goed', flush=True)
                page.close()
        page = browser.new_page(viewport={'width':1280,'height':900}, reduced_motion='reduce')
        functional(page)
        print('Traject, kinematica, editor, regellus, oefenfeedback, diagnose, teruglink en zoeken goed.', flush=True)
        browser.close()


if __name__ == '__main__':
    main()
