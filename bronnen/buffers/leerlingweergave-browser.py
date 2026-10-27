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
                assert page.locator('[data-buffer-panel="deeltjes"]').is_visible()
                assert not page.locator('[data-buffer-panel="grafieken"]').is_visible()
                assert page.locator('#zuurcon').is_visible()
                page.locator('#indicator').select_option('btb')
                kleur = page.evaluate("()=>{const c=document.getElementById('deeltjes');const d=c.getContext('2d').getImageData(c.width-12,c.height-12,1,1).data;return [...d].slice(0,3)}")
                assert kleur != [255, 255, 255], kleur
                page.locator('#zuur').click()
                page.wait_for_timeout(2500)
                assert 'mmol' in page.locator('#deeltjes-telling').inner_text()
                page.locator('[data-buffer-view="berekening"]').click()
                assert page.locator('[data-buffer-panel="berekening"]').is_visible()
                assert page.locator('#live-formule .buffer-stap').count() == 6
                assert 'pH = ' in page.locator('#live-formule').inner_text()
                page.locator('[data-buffer-view="grafieken"]').click()
                assert page.locator('[data-buffer-panel="grafieken"]').is_visible()
                assert not page.locator('[data-buffer-panel="deeltjes"]').is_visible()
                page.locator('[data-buffer-view="structuur"]').click()
                assert page.locator('#structuur title').count() == 1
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
