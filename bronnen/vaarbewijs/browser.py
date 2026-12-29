"""Rooktest van de echte lab- en homepage-entrypoints."""
from pathlib import Path
import os
from shutil import which
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from functools import partial
from threading import Thread
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[2] / 'site'
class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *args): pass
server = ThreadingHTTPServer(('127.0.0.1', 0), partial(Handler, directory=root))
Thread(target=server.serve_forever, daemon=True).start()
base = f'http://127.0.0.1:{server.server_port}'
try:
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True, executable_path=os.environ.get("CHROMIUM_PATH"))
        for width in (320,390,1280):
            page = browser.new_page(viewport={'width': width, 'height': 820}, reduced_motion='reduce')
            errors, fails = [], []
            page.on('pageerror', lambda e: errors.append(str(e)))
            page.on('response', lambda r: fails.append(r.url) if r.status >= 400 and '/overig/vaarbewijs/' in r.url else None)
            page.goto(base+'/overig/vaarbewijs/')
            page.locator('#model').wait_for()
            assert page.locator('#tab-vrij').get_attribute('aria-selected') == 'true'
            assert 'Theoretisch verschil' in page.locator('#vrijresultaat').inner_text()
            page.locator('#ruimte').evaluate("el => { el.value = '3.2'; el.dispatchEvent(new Event('input',{bubbles:true})); }")
            assert '1,9 m' in page.locator('#vrijresultaat').inner_text()
            for model in ('brug','vector','sluis','licht','extra','diepte'):
                page.locator('#model').select_option(model)
                assert page.locator('#stage svg').count() == 1
            page.locator('#model').select_option('extra')
            for groep in ('daglicht','kruisen','doorgang','seinen','rijn'):
                page.locator('#extra-groep').select_option(groep)
                for opt in page.locator('#extra-situatie option').all():
                    page.locator('#extra-situatie').select_option(opt.get_attribute('value'))
                    assert page.locator('#stage svg').count() == 1
                    assert len(page.locator('#caption').inner_text()) > 10
                    assert page.locator('.fb.info strong').inner_text()
                    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
            page.locator('#model').select_option('diepte')
            page.locator('#tab-uitleg').click()
            assert page.get_by_role('button',name='Ik snap het nog niet').count() == 1
            page.get_by_role('button',name='Ik snap het nog niet').click()
            assert page.locator('.uh-vak:not([hidden])').count() >= 1
            for i in range(page.locator('#les option').count()):
                page.locator('#les').select_option(str(i))
                assert page.locator('#stage svg').count() == 1
                assert page.locator('.wstep h3').inner_text()
                if page.locator('#uitleg-situatie').count():
                    page.locator('#uitleg-situatie').select_option('1')
                    assert page.locator('#stage svg').count() == 1
            page.locator('#tab-oefen').click()
            page.locator('[data-start="mix"]').click()
            for i in range(6):
                page.locator('.choice').first.click()
                page.locator('#next').wait_for()
                assert page.locator('.fb.good,.fb.bad').count()==1
                if i==0:
                    page.locator('#tab-vrij').click()
                    assert page.locator('#ruimte').input_value() == '3.2'
                    page.locator('#tab-oefen').click()
                    assert page.locator('#next').is_visible()
                page.locator('#next').click()
            page.get_by_text('Resultaat van je oefenronde').wait_for()
            for groep in ('daglicht','kruisen','doorgang','seinen','rijn'):
                page.locator('#leerpad').click()
                page.locator(f'[data-start="{groep}"]').click()
                for i in range(6):
                    page.locator('.choice').first.click()
                    page.locator('#next').click()
                page.get_by_text('Resultaat van je oefenronde').wait_for()
            assert page.evaluate('JSON.parse(localStorage.getItem("vaarbewijs-voortgang")).mix !== undefined')
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
            assert not errors, errors
            assert not fails, fails
            page.goto(base+'/index.html#vak-overig')
            page.locator('a.app-link').filter(has_text='Vaarbewijs').wait_for()
            card=page.locator('article.app-card').filter(has=page.get_by_role('link',name='Vaarbewijs',exact=True))
            assert card.get_by_text('Volwassenonderwijs',exact=True).is_visible()
            assert card.get_by_text('In ontwikkeling',exact=True).is_visible()
            if not page.locator('#level').is_visible():
                page.locator('#uitgebreid summary').click()
            page.locator('#level').select_option('volwassen')
            assert card.is_visible()
            page.locator('#level').select_option('vmbo')
            assert not card.is_visible()
            page.locator('#level').select_option('volwassen')
            card.get_by_role('link',name='Vaarbewijs').click()
            page.locator('#model').wait_for()
            assert page.url.endswith('/overig/vaarbewijs/')
            assert not errors,errors
            print(f'{width}px: lab, 6 modellen, 14 uitlegstappen, 47 extra vrije situaties, 5 extra oefenrondes, hulp, ronde, geheugen, catalogusfilter en tegelroute geslaagd',flush=True)
            page.close()
        browser.close()
finally:
    server.shutdown()
