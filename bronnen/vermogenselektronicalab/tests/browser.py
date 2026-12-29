"""Gerichte Chromium-proef. Start vooraf een lokale server met site/ als documentroot."""

import argparse
from pathlib import Path
from urllib.parse import urlparse

from playwright.sync_api import expect, sync_playwright


ROOT = Path(__file__).resolve().parents[3]
MODULES = ['diode', 'brug', 'schakelaar', 'pwm', 'h-brug', 'converters', 'frequentieregelaar']


def open_lab(page, route, fragment=''):
    page.goto(f'{route}{fragment}', wait_until='networkidle')
    expect(page.locator('#circuit .wire').first).to_be_visible()


def select(page, locator, value):
    page.locator(locator).select_option(value)


def set_range(page, name, value):
    page.locator(f'#control-{name}').fill(str(value))


def fit(page, width):
    assert page.evaluate('document.documentElement.scrollWidth') <= width


def accessible(page):
    page.add_script_tag(path=str(ROOT / 'tools/vendor/axe.min.js'))
    violations = page.evaluate("""
        axe.run({runOnly: {type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']}})
          .then(r => r.violations.map(v => [v.id, v.nodes.map(n => n.target)]))
    """)
    assert not violations, violations


def play_trial(page, route):
    open_lab(page, route)
    time = page.locator('#tijdstip')
    started = time.inner_text()
    expect(time).not_to_have_text(started)
    page.locator('[data-animatie-pauze]').click()
    frozen = time.inner_text()
    page.wait_for_timeout(150)
    assert time.inner_text() == frozen


def desktop(page, route):
    open_lab(page, route)
    expect(page.get_by_role('tab', name='Vrij proberen')).to_have_attribute('aria-selected', 'true')
    expect(page.locator('[data-animatie-pauze]')).to_have_text('Afspelen')
    expect(page.locator('[data-animatie-pauze]')).to_have_attribute('aria-pressed','true')
    expect(page.get_by_role('link', name='Terug naar Techniek')).to_have_attribute('href', route.split('/techniek/')[0] + '/index.html#vak-techniek')
    for module in MODULES:
        select(page, '#module', module)
        expect(page.locator('#plots .wave').first).to_be_visible()
        expect(page.locator('#meetwaarden dd').first).not_to_be_empty()
        phase = page.locator('#fasekeuze option').first.get_attribute('value')
        select(page, '#fasekeuze', phase)
        expect(page.locator('#fasekeuze')).to_have_value(phase)
        page.locator('#doorsnede').click()
        expect(page.locator('#circuit .frame').first).to_be_visible()
        page.get_by_role('tab', name='Uitleg').click()
        expect(page.locator('#opdracht')).to_contain_text('Stap 1 van')
        page.locator('[data-step="1"]').click()
        expect(page.locator('#opdracht')).to_contain_text('Stap 2 van')
        page.get_by_role('tab', name='Oefenen').click()
        page.get_by_role('button', name='Hint', exact=True).click()
        expect(page.locator('#feedback')).to_contain_text('Hint')
        page.get_by_role('tab', name='Vrij proberen').click()
        fit(page, 1280)

    select(page, '#module', 'diode')
    select(page, '#control-direction', '-1')
    expect(page.locator('#meetwaarden dd').nth(1)).to_have_text('-11,3 V')
    page.get_by_role('tab', name='Oefenen').click()
    page.get_by_role('button', name='Controleer').click()
    expect(page.locator('#feedback')).to_contain_text('Nog niet')
    select(page, '#control-direction', '-1')
    expect(page.locator('#meetwaarden dd').nth(1)).to_have_text('-11,3 V')
    page.get_by_role('button', name='Controleer').click()
    expect(page.locator('#feedback')).to_contain_text('Goed.')
    page.locator('[data-action="next"]').click()
    expect(page.locator('#meetwaarden dd').nth(1)).to_have_text('—')
    page.locator('#getal').fill('-11,3')
    page.locator('#getal').press('Enter')
    expect(page.locator('#feedback')).to_contain_text('Goed.')
    accessible(page)
    page.get_by_role('tab', name='Oefenen').press('ArrowRight')
    expect(page.get_by_role('tab', name='Vrij proberen')).to_be_focused()
    expect(page.locator('#control-direction')).to_have_value('-1')
    page.reload(wait_until='networkidle')
    expect(page.locator('#control-direction')).to_have_value('-1')
    page.get_by_role('tab', name='Oefenen').click()
    expect(page.locator('#opdracht')).to_contain_text('2 voltooid')

    open_lab(page, route, '#pwm/vrij')
    select(page, '#fasekeuze', 'flyback')
    expect(page.locator('#phase')).to_contain_text('vrijloopdiode')
    expect(page.locator('#circuit .flow.secondary')).to_be_visible()
    set_range(page, 'duty', 50)
    expect(page.locator('#meetwaarden dd').first).to_have_text('6 V')
    page.locator('[data-trace="pulse"]').click()
    expect(page.locator('[data-wave="pulse"]')).to_be_hidden()
    page.locator('#tijdwijzer').press('Home')
    expect(page.locator('#fasekeuze')).to_have_value('on')

    open_lab(page, route, '#h-brug/vrij')
    select(page, '#control-command', 'coast')
    select(page, '#tijdbasis', 'Schakelovergang')
    select(page, '#fasekeuze', 'return')
    expect(page.locator('#phase')).to_contain_text('Wikkelenergie terug')
    select(page, '#fasekeuze', 'coast')
    expect(page.locator('#circuit .flow')).to_have_count(0)


def mobile(page, route, width):
    open_lab(page, route, '#converters/vrij')
    fit(page, width)
    select(page, '#control-topology', 'boost')
    expect(page.locator('#meetwaarden dd').nth(3)).to_have_text('20 V')
    measured = float(page.locator('#meetwaarden dd').first.inner_text().removesuffix(' V').replace(',', '.'))
    assert abs(measured - 20) < 0.1
    page.locator('#doorsnede').click()
    expect(page.locator('#circuit .flux')).to_be_visible()
    page.locator('#condensator').click()
    expect(page.locator('#circuit')).to_contain_text('Isolerende laag')
    page.get_by_role('button', name='Naar oscilloscoop').first.tap()
    expect(page.locator('#tijdwijzer')).to_be_focused()
    assert page.locator('#plots').is_visible()

    open_lab(page, route, '#frequentieregelaar/vrij')
    select(page, '#fasekeuze', 'positive')
    expect(page.locator('#phase')).to_contain_text('Positief diodepaar')
    page.locator('#output').tap()
    select(page, '#tijdbasis', 'Drie PWM-perioden')
    select(page, '#fasekeuze', '000')
    expect(page.locator('#phase')).to_contain_text('Nulvector')
    expect(page.locator('[data-reading="line"] dd')).to_have_text('0 V')
    select(page, '#control-sequence', 'reverse')
    expect(page.locator('#meetwaarden dd').last).to_have_text('-1.200 omw/min')
    page.locator('#doorsnede').tap()
    expect(page.locator('#circuit .field-arrow')).to_be_visible()
    fit(page, width)
    if width == 390:
        accessible(page)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--base', default='http://127.0.0.1:3000')
    parser.add_argument('--chromium', default='/usr/bin/chromium')
    args = parser.parse_args()
    route = args.base.rstrip('/') + '/techniek/vermogenselektronicalab/'
    errors = []

    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=args.chromium, args=['--no-sandbox'])
        for width in [1280, 390, 320]:
            page = browser.new_page(viewport={'width': width, 'height': 900},
                                    has_touch=width != 1280, reduced_motion='reduce')
            page.on('pageerror', lambda error: errors.append(str(error)))
            page.on('console', lambda message: errors.append(message.text) if message.type == 'error' else None)
            page.on('response', lambda response: errors.append(response.url) if response.status >= 400 else None)
            page.on('request', lambda request: errors.append(request.url)
                    if urlparse(request.url).netloc not in ('', urlparse(route).netloc) else None)
            if width == 1280:
                desktop(page, route)
            else:
                mobile(page, route, width)
            page.close()
            print(f'Chromium op {width} px: geslaagd')

        page = browser.new_page()
        page.on('pageerror', lambda error: errors.append(str(error)))
        page.add_init_script("Object.defineProperty(window, 'localStorage', {get: () => {throw Error('geblokkeerd');}})")
        play_trial(page, route)
        assert not errors, errors
        print('Animatie, pauze en geblokkeerde lokale opslag: geslaagd')


if __name__ == '__main__':
    main()
