"""Gerichte Chromiumproef. Start python3 -m http.server 3000 --directory site."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

base = os.environ.get('OEFENLAB_URL', 'http://127.0.0.1:3000') + '/techniek/'
evidence = Path(os.environ.get('OEFENLAB_BEELDEN', 'sessie-28-beelden'))
evidence.mkdir(parents=True, exist_ok=True)
routes = {
    'uart': 'mechatronica/embedded.html#serieel/vrij',
    'can': 'mechatronica/embedded.html#can/vrij',
    'taken': 'mechatronica/embedded.html#taken/vrij',
    'imu': 'mechatronica/embedded.html#imu/vrij',
    'sfc': 'plclab/sequentie.html#sequentie/vrij',
    'laplace': 'regeltechnieklab/#laplace/vrij',
    'toestanden': 'regeltechnieklab/#toestandsruimte/vrij',
    'homing': 'roboticalab/#homing/vrij',
    'visie': 'roboticalab/#camerageleiding/vrij',
    'storing': 'storingsdiagnoselab/#elektronica/vrij',
}


def choose(page, label, value):
    page.get_by_label(label, exact=True).select_option(value)


def at(page, value):
    slider = page.get_by_role('slider', name='Tijdstap', exact=True)
    slider.fill(str(min(value, int(slider.get_attribute("max")))))


def search(page, content):
    return content in page.locator('.viewer-card .mc-readings').inner_text()


def states(page, tag, width):
    def capture(name):
        page.locator('.viewer-card').screenshot(path=str(evidence/f'{name}-{width}.png'))
    if tag == 'uart':
        choose(page, 'Protocol', 'SPI')
        assert search(page, 'hoogohmig')
        at(page, 4)
        assert search(page, 'MISO')
        capture('spi')
        choose(page, 'Protocol', 'I²C')
        choose(page, 'Antwoord op adres', 'nee')
        at(page, 28)
        assert search(page, 'NACK')
        capture('i2c-nack')
        choose(page, 'Protocol', 'UART')
        choose(page, 'Databyte', '166')
        assert page.get_by_role('link', name='Meet deze UART-byte op de oscilloscoop').get_attribute('href').endswith('?uart=166#scope/vrij')
        at(page, 4)
        assert search(page, '0xA6')
    elif tag == 'can':
        at(page, 20)
        assert search(page, 'DLC') or search(page, 'Data')
        at(page, 100)
        assert search(page, 'Knoop A houdt de bus')
    elif tag == 'sfc':
        choose(page, 'Opstelling', 'hek')
        at(page, 29)
        assert search(page, 'Open') and search(page, 'Nee')
        capture('sfc-hek-open')
        at(page, 74)
        assert search(page, 'Dicht') and search(page, 'Ja')
        at(page, 86)
        assert search(page, 'Indexeer')
    elif tag == 'homing':
        choose(page, 'Encoder', 'index')
        at(page, 100)
        assert search(page, 'Index ontbreekt')
        choose(page, 'Encoder', 'flank')
        at(page, 100)
        assert search(page, '21°')
    elif tag == 'storing':
        choose(page, 'Proefopstelling', 'transistor-open')
        choose(page, 'Meetpunt kanaal 2', 'transistor')
        at(page, 54)
        assert search(page, 'NPN-tak')
        page.get_by_role('button', name='Herstel de kring').click()
        at(page, 54)
        assert search(page, 'Collector-emitter')
    elif tag == 'visie':
        choose(page, 'Beeld', 'mask')
        at(page, 24)
        assert search(page, 'Op meetpunt')
        page.get_by_role('slider', name='Detectiedrempel').fill('235')
        at(page, 24)
        assert search(page, 'Detectie verworpen')
        page.get_by_role('slider', name='Detectiedrempel').fill('115')
        at(page, 24)


with sync_playwright() as pw:
    executable = os.environ.get('CHROMIUM', '/usr/bin/chromium')
    browser = pw.chromium.launch(executable_path=executable, args=['--no-sandbox'])
    for width in (1280, 390):
        page = browser.new_page(viewport={'width': width, 'height': 900}, has_touch=width==390)
        page.set_default_timeout(15000)
        faults = []
        page.on('pageerror', lambda error: faults.append(str(error)))
        page.on('response', lambda r: faults.append(f'{r.status} {r.url}') if r.status >= 400 else None)
        page.on('request', lambda r: faults.append(f'extern {r.url}') if not r.url.startswith(base.split('/techniek/')[0]) else None)
        for tag, route in routes.items():
            page.goto(base+route)
            viewer = page.locator('.viewer-card')
            meter = viewer.locator('.mc-readings')
            forward = viewer.get_by_role('button', name='Volgende tijdstap')
            forward.wait_for()
            first = meter.inner_text()
            forward.press('Enter')
            expect_changed = meter.inner_text()
            assert expect_changed != first
            viewer.get_by_role('button', name='Start', exact=True).click()
            viewer.locator('.mc-stage').first.scroll_into_view_if_needed()
            page.wait_for_function(
                '(start) => document.querySelector(".viewer-card .mc-readings").innerText !== start', arg=expect_changed)
            viewer.get_by_role('button', name='Pauzeren', exact=True).last.click()
            held = meter.inner_text()
            page.wait_for_timeout(240)
            assert meter.inner_text() == held
            states(page, tag, width)
            viewer.screenshot(path=str(evidence/f'{tag}-{width}.png'))
            page.get_by_role('tab', name='Uitleg').click()
            page.get_by_role('button', name='Ik snap het nog niet').click()
            page.get_by_role('tab', name='Oefenen').click()
            page.get_by_role('radio').first.check()
            page.get_by_role('button', name='Controleer').click()
            assert page.locator('#work .fb').inner_text().strip()
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
            print(width, tag, 'beweging, pauze, uitleg en feedback')
        page.goto(base+'regeltechnieklab/#niveau/vrij')
        for component in ('Sensor','Regelaar','Actuator'):
            page.get_by_role('button', name=component, exact=True).click()
            detail=page.get_by_role('img', name=component+' van het proces')
            detail.wait_for()
            first=detail.inner_html()
            page.get_by_text('Stap +1 s', exact=True).click()
            assert detail.inner_html()!=first or component=='Actuator'
        page.locator('.viewer-card').screenshot(path=str(evidence/f'regelonderdelen-{width}.png'))
        page.goto(base+'industriele-meettechniek/#positie/vrij')
        page.locator('select[data-key="sensor"]').select_option('reflective')
        page.locator('#plant-position').fill('10')
        page.locator('select[data-key="targetMaterial"]').select_option('kunststof')
        page.locator('.caption').filter(has_text='Led, venster en fotodiode').wait_for()
        page.locator('.viewer-card').screenshot(path=str(evidence/f'optisch-{width}.png'))
        page.goto(base+'industriele-meettechniek/#encoders/vrij')
        page.locator('select[data-key="sensor"]').select_option('magnetic')
        page.locator('#meter-gap').fill('6')
        page.get_by_text('Geen hoekmeting: de luchtspleet is te groot.').wait_for()
        page.locator('.viewer-card').screenshot(path=str(evidence/f'magneet-{width}.png'))
        page.goto(base+'industriele-meettechniek/?uart=166#scope/vrij')
        page.get_by_text('Virtueel UART-meetpunt met databyte 0xA6.', exact=False).wait_for()
        page.locator('.viewer-card').screenshot(path=str(evidence/f'scope-{width}.png'))
        page.goto(base+'roboticalab/#inverse/vrij')
        choose(page, 'Los op voor', 'pose')
        page.get_by_role('button', name='pols', exact=False).first.click()
        print(width, 'regelonderdelen, Hall, scope en pose-IK')
        assert not faults, faults
        page.close()
