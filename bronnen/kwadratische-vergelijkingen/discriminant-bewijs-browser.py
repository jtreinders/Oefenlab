"""Gerichte regressietest voor het inklapbare bewijs; lokaal via HTTP en Chromium.

Uitvoeren: python3 bronnen/kwadratische-vergelijkingen/discriminant-bewijs-browser.py
"""
import functools
import http.server
import threading
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

ROOT = Path(__file__).resolve().parents[2]


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


server = http.server.ThreadingHTTPServer(
    ('127.0.0.1', 0), functools.partial(Quiet, directory=str(ROOT / 'site')))
threading.Thread(target=server.serve_forever, daemon=True).start()
base = f'http://127.0.0.1:{server.server_port}/'
try:
    with sync_playwright() as p:
        browser = p.chromium.launch()
        for width in (390, 1280):
            page = browser.new_page(viewport={'width': width, 'height': 900}, locale='nl-NL')
            errors, missing, external = [], [], []
            page.on('pageerror', lambda e: errors.append(str(e)))
            page.on('response', lambda r: missing.append(r.url) if r.status >= 400 else None)
            page.on('request', lambda r: external.append(r.url)
                    if not r.url.startswith((base, 'data:', 'blob:')) else None)
            page.goto(base + 'wiskunde/kwadratische-vergelijkingen/')
            page.locator('[data-topic=discriminant]').click()
            proof = page.locator('.discriminant-bewijs')
            summary = proof.locator('summary')
            expect(summary).to_have_text('Waar komt de discriminant vandaan?')
            assert not proof.evaluate('(e) => e.open')
            expect(proof.locator('h3').first).not_to_be_visible()
            assert 'Waar komt de discriminant vandaan?' in summary.aria_snapshot()
            summary.focus()
            assert summary.evaluate('(e) => getComputedStyle(e).outlineWidth') == '3px'
            page.keyboard.press('Enter')
            assert proof.evaluate('(e) => e.open')
            expect(proof.locator(':scope > ol > li')).to_have_count(6)
            expect(proof.locator('h3')).to_have_count(6)
            expect(proof).to_contain_text('2|a|')
            expect(proof).to_contain_text('(−b ± √D)/(2a)')
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
            assert not proof.locator('.formula').evaluate_all(
                '(es) => es.some(e => e.scrollWidth > e.clientWidth)')
            # Leestekst en alle zes koppen blijven in de toegankelijkheidsboom.
            snapshot = proof.aria_snapshot()
            assert snapshot.count('heading ') == 6
            assert 'snijpunten' in snapshot and 'absolute waarde' in snapshot
            summary.scroll_into_view_if_needed()
            page.screenshot(path=f'/tmp/discriminant-bewijs-{width}.png', full_page=True)
            page.keyboard.press('Space')
            assert not proof.evaluate('(e) => e.open')
            assert 'heading ' not in proof.aria_snapshot()
            # De bestaande voorbeelden blijven boven de verdieping staan.
            expect(page.locator('#onderwerp-uitleg > article')).to_have_count(3)
            page.locator('[data-mode=oefenen]').click()
            expect(page.locator('#discriminant-antwoord')).to_be_visible()
            page.locator('[data-topic=abc]').click()
            expect(page.locator('.discriminant-bewijs')).to_have_count(0)
            page.locator('[data-topic=discriminant]').click()
            assert not page.locator('.discriminant-bewijs').evaluate('(e) => e.open')
            assert not errors and not missing and not external, (errors, missing, external)
            page.close()
            print(f'PASS {width}px: standaard dicht, Enter/spatie, focus, toegankelijkheidsboom, '
                  'zes stappen, geen overloop of laadfouten en bestaande oefeningen behouden')
        browser.close()
finally:
    server.shutdown()
