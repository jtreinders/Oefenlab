#!/usr/bin/env python3
"""Opent elke pagina van site/ in een echte browser (Chromium via Playwright) en controleert:
- geen JavaScript-fouten
- niets geladen van een ander domein
- geen ontbrekende bestanden (404)
- op 390 px breed geen horizontaal scrollen (alleen als waarschuwing)

Installeren (eenmalig):  pip install playwright && playwright install chromium
Gebruik:                 python3 tools/browsertest.py
"""
import asyncio, os, sys, threading, functools, http.server, socketserver

ROOT = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'site'))
PORT = 8765
BASE = f'http://127.0.0.1:{PORT}/'
# De Straling-animatie opent alleen met de code van het goede antwoord (zie natuurkunde/straling/vraag.js).
EXTRA = ['natuurkunde/straling/animatie.html#1ob4nke1m9xqye']

def server():
    class Stil(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a): pass
    handler = functools.partial(Stil, directory=ROOT)
    socketserver.TCPServer.allow_reuse_address = True
    httpd = socketserver.TCPServer(('127.0.0.1', PORT), handler)
    threading.Thread(target=httpd.serve_forever, daemon=True).start()

def paginas():
    out = []
    for d, _, files in os.walk(ROOT):
        for f in files:
            if not f.endswith('.html'): continue
            pad = os.path.join(d, f)
            rel = os.path.relpath(pad, ROOT).replace(os.sep, '/')
            if os.path.getsize(pad) < 1000: continue                 # doorverwijzing
            if rel == 'natuurkunde/straling/animatie.html': continue  # via EXTRA, met code
            out.append(rel)
    return sorted(out) + EXTRA

async def main():
    from playwright.async_api import async_playwright
    server()
    fouten, waarschuwingen = [], []
    async with async_playwright() as p:
        browser = await p.chromium.launch(args=['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        for rel in paginas():
            for breedte in (1280, 390):
                pg = await browser.new_page(viewport={'width': breedte, 'height': 800}, locale='nl-NL')
                js, extern, mist = [], [], []
                pg.on('pageerror', lambda e: js.append(str(e).splitlines()[0][:150]))
                pg.on('request', lambda r: extern.append(r.url[:100]) if not r.url.startswith((BASE, 'data:', 'blob:', 'about:')) else None)
                pg.on('response', lambda r: mist.append(r.url[len(BASE):][:100]) if r.status >= 400 else None)
                try:
                    await pg.goto(BASE + rel, wait_until='load', timeout=30000)
                    await pg.wait_for_timeout(1500)
                    breed = await pg.evaluate('document.documentElement.scrollWidth')
                except Exception as e:
                    js.append('pagina laadt niet: ' + str(e).splitlines()[0][:120]); breed = 0
                await pg.close()
                for t in sorted(set(js)): fouten.append(f'{rel} ({breedte}px): JavaScript-fout: {t}')
                for t in sorted(set(extern)): fouten.append(f'{rel}: laadt van buiten: {t}')
                for t in sorted(set(mist)): fouten.append(f'{rel}: bestand ontbreekt: {t}')
                if breedte == 390 and breed > 392:
                    waarschuwingen.append(f'{rel}: op 390 px breed is de pagina {breed} px (horizontaal scrollen)')
            print('.', end='', flush=True)
        await browser.close()
    print()
    for w in waarschuwingen: print('LET OP  ' + w)
    for f in sorted(set(fouten)): print('FOUT    ' + f)
    if fouten:
        print(f'\n{len(set(fouten))} fout(en).'); sys.exit(1)
    print(f'{len(paginas())} pagina\'s in orde' + (f', {len(waarschuwingen)} punt(en) om op te letten.' if waarschuwingen else '.'))

asyncio.run(main())
