"""Start python3 -m http.server 3000 -d site en voer dit bestand uit met Playwright."""
import os
from playwright.sync_api import sync_playwright, expect

BASE = os.getenv('BASE_URL', 'http://127.0.0.1:3000').rstrip('/')
LAB = '/natuurkunde/veilig-werken/index.html'
LEREN = '/leren/index.html?lab=veilig-werken'
DOELEN = {'veilig': ('veilig', 4), 'glas': ('materiaal', 4), 'brander': ('brander', 3)}


def controleer(browser, breedte):
    p = browser.new_page(viewport={'width': breedte, 'height': 850})
    p.set_default_timeout(8000)
    fouten = []
    p.on('pageerror', lambda e: fouten.append(str(e)))
    p.on('response', lambda r: fouten.append(r.url) if r.status >= 400 else None)
    p.goto(BASE + '/')
    p.click('[data-vak-tegel=techniek]')
    p.locator(f'a.app-link[href="{LAB[1:]}"]').first.click()
    p.locator('.leren-link').press('Enter')
    p.wait_for_url(BASE + LEREN)
    menu = p.locator('header select')
    expect(menu).to_have_value('')
    doelen = p.locator('#z-ldlist input')
    expect(doelen).to_have_count(0)
    assert menu.locator('option').evaluate_all('a=>a.map(o=>o.value)') == ['', 'vmbo-bk', 'vmbo-kgt']
    for code in ('vmbo-bk', 'vmbo-kgt'):
        with p.expect_navigation():
            menu.select_option(code)
        expect(menu).to_have_value(code)
        expect(doelen).to_have_count(3)
        assert doelen.evaluate_all('a=>a.map(x=>x.value)') == ['nask-start:'+d for d in DOELEN]
        for doel, (onderdeel, aantal) in DOELEN.items():
            p.click('#z-none')
            p.locator(f'#z-ldlist input[value="nask-start:{doel}"]').check()
            p.click('[data-s="flashcards"]')
            p.click('#z-draai')
            expect(p.locator('#z-achter')).to_be_visible()
            p.click('[data-s="inoefenen"]')
            for tab in ('uitleg', 'oefen'):
                link = p.locator('#z-work a[data-venster]')
                expect(link).to_have_attribute('href', '..'+LAB+'?onderdeel='+onderdeel+'&tab='+tab)
                link.click()
                frame = p.frame_locator('#z-vframe')
                expect(frame.locator(f'[data-tab="{tab}"]')).to_have_attribute('aria-selected','true')
                p.click('#z-vklaar')
            p.click('[data-s="toets"]')
            for i in range(aantal):
                expect(p.locator('#z-toets .z-progress')).to_have_text(f'Vraag {i+1} van {aantal}')
                # b3 is een volgordevraag en hoort niet bij de ondersteunde werkvormen.
                expect(p.locator('#z-qtekst')).not_to_contain_text('Zet in de goede volgorde')
                if p.locator('#z-woord').count():
                    p.fill('#z-woord','erlenmeyer')
                for groep in p.locator('#z-invoer [role=radiogroup]').all():
                    groep.locator('input').first.check()
                for veld in p.locator('#z-invoer select').all():
                    veld.select_option(index=1)
                p.click('[data-z=gok]')
                p.click('#z-check')
                expect(p.locator('#z-qfb')).not_to_be_empty()
                expect(p.locator('#z-verder')).to_be_visible()
                assert p.evaluate('document.documentElement.scrollWidth <= innerWidth')
                p.click('#z-verder')
            print(breedte,code,doel,aantal,flush=True)
    p.click('#z-back')
    p.wait_for_url(BASE+LAB)
    for code in ('vmbo-gt','havo','vwo','mbo-23','mbo-4','hbo','onbekend'):
        p.goto(BASE+LAB+'?niveau='+code)
        p.click('.leren-link')
        expect(menu).to_have_value('')
        expect(p.locator('#p-kies')).to_contain_text('alleen kaarten en vragen')
        expect(doelen).to_have_count(0)
        expect(p.locator('#z-tabs')).to_be_hidden()
    p.evaluate("localStorage.setItem('oefenlab_niveau', JSON.stringify(['havo']))")
    p.goto(BASE+LEREN)
    expect(menu).to_have_value('')
    expect(doelen).to_have_count(0)
    assert not fouten, fouten
    p.close()


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'))
    for breedte in (390,1280):
        controleer(browser,breedte)
    browser.close()
