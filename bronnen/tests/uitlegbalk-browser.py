"""Afspeelknop, Alle uitleg afspelen en het onderdeelmenu (besluiten JT 28-12-2026, LABSTIJL.md §7 en §8.4).
Draaien: python3 -m http.server 8766 --directory site  en daarna  python3 bronnen/tests/uitlegbalk-browser.py [url]"""
import sys
from playwright.sync_api import sync_playwright, expect

URL = sys.argv[1] if len(sys.argv) > 1 else 'http://127.0.0.1:8766'


def uitleg(page, pad):
    page.goto(f'{URL}/{pad}')
    page.get_by_role('tab', name='Uitleg', exact=True).click()


with sync_playwright() as pw:
    browser = pw.chromium.launch()
    page = browser.new_page(viewport={'width': 1280, 'height': 900})
    fouten = []
    page.on('pageerror', lambda e: fouten.append(str(e)))
    page.clock.install()

    # 1. De knop loopt door alle stappen, eindigt op Opnieuw afspelen en begint dan weer bij stap 1.
    for pad, stappen in [('natuurkunde/druk.html', 4), ('aardrijkskunde/weerlab/', 7), ('scheikunde/reactielab.html', 7)]:
        uitleg(page, pad)
        knop, rij = page.locator('.ol-alles'), page.locator('.ol-uitlegrij').first
        expect(knop).to_have_text('Alle uitleg afspelen')
        expect(rij).to_contain_text(f'Stap 1 van {stappen}')
        knop.click()
        expect(knop).to_have_text('Pauzeren')
        for _ in range(stappen + 1):
            page.clock.run_for(26000)
        expect(knop).to_have_text('Opnieuw afspelen')
        assert knop.get_attribute('data-afspeel-teken') == 'opnieuw'
        expect(rij).to_contain_text(f'Stap {stappen} van {stappen}')
        knop.click()
        expect(rij).to_contain_text(f'Stap 1 van {stappen}')
        # 2. Zelf bladeren laat de uitleg wachten.
        page.get_by_role('button', name='Volgende').last.click()
        expect(knop).to_have_text('Verder afspelen')
        print('PASS alle uitleg afspelen:', pad)

    # 3. Een rij onderwerpknoppen is een menu met pijlen.
    uitleg(page, 'natuurkunde/impuls-botsingen/')
    menu = page.get_by_label('Kies een onderdeel')
    assert menu.locator('option').count() == 6
    expect(page.get_by_role('button', name='Vorig onderdeel')).to_be_disabled()
    page.get_by_role('button', name='Volgend onderdeel').click()
    assert menu.evaluate('e => e.selectedIndex') == 1
    menu.select_option(index=5)
    expect(page.get_by_role('button', name='Volgend onderdeel')).to_be_disabled()
    expect(page.get_by_role('button', name='Speel alle 6 onderdelen af')).to_be_visible()
    print('PASS onderdeelmenu met pijlen')

    # 4. Een startknop met een eigen woord krijgt na afloop het herhaalsymbool.
    page.goto(f'{URL}/natuurkunde/impuls-botsingen/')
    start = page.locator('#start')
    assert start.get_attribute('data-afspeel-teken') == 'speel'
    start.click()
    page.clock.run_for(9000)
    assert start.get_attribute('data-afspeel-teken') == 'opnieuw', start.get_attribute('data-afspeel-teken')
    expect(start).to_have_text('Botsen')
    print('PASS herhaalsymbool na afloop')
    assert not fouten, fouten
    browser.close()
