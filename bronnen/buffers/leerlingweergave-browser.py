"""Mobiele regressie voor Buffers – leerlinggerichte weergave.
Run: python3 bronnen/buffers/leerlingweergave-browser.py
Vereist: playwright met Chromium.
"""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[2]

def main():
    server = ThreadingHTTPServer(('127.0.0.1', 0), partial(SimpleHTTPRequestHandler, directory=str(ROOT / 'site')))
    Thread(target=server.serve_forever, daemon=True).start()
    try:
        with sync_playwright() as p:
            browser = p.chromium.launch(headless=True)
            for name, width, height in [('desktop', 1365, 850), ('tablet', 768, 1024), ('mobiel', 390, 844)]:
                page = browser.new_page(viewport={'width': width, 'height': height})
                errors = []
                page.on('pageerror', lambda e: errors.append(str(e)))
                page.goto(f'http://127.0.0.1:{server.server_port}/scheikunde/buffers/index.html')
                page.wait_for_function('window.__labStarted === true')
                page.locator('[data-tab="proberen"]').click()
                assert page.locator('#ph-compact').inner_text().strip() != '—'
                assert page.locator('[data-buffer-panel="instellen"]').is_visible()
                page.locator('[data-buffer-view="deeltjes"]').click()
                assert page.locator('[data-buffer-panel="deeltjes"]').is_visible()
                assert not page.locator('[data-buffer-panel="grafieken"]').is_visible()
                page.locator('#indicator').select_option('btb')
                assert page.locator('#deeltjes rect').first.get_attribute('fill') != '#ffffff'
                page.locator('[data-buffer-view="berekening"]').click()
                assert page.locator('#berekening-details').get_attribute('open') is not None
                assert page.locator('#live-formule .buffer-stap').count() == 6
                assert 'pH = ' in page.locator('#live-formule').inner_text()
                page.locator('[data-buffer-view="grafieken"]').click()
                assert page.locator('[data-buffer-panel="grafieken"]').is_visible()
                page.locator('[data-buffer-view="alles"]').click()
                assert all(page.locator(f'[data-buffer-panel="{x}"]').is_visible() for x in ['instellen', 'deeltjes', 'grafieken'])
                assert not errors, (name, errors)
                assert page.evaluate('document.documentElement.scrollWidth <= innerWidth + 2'), f'Overloop {name}'
                page.close()
            browser.close()
    finally:
        server.shutdown()
        server.server_close()

if __name__ == '__main__':
    main()
    print('Leerlingweergave: Chromium desktop/tablet/mobiel geslaagd')
