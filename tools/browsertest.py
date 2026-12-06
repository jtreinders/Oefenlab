#!/usr/bin/env python3
"""Opent elke pagina van site/ in een echte browser (Chromium via Playwright) en controleert:
- geen JavaScript-fouten
- niets geladen van een ander domein
- geen ontbrekende bestanden (404) of ongeldige afbeeldingsbronnen
- alt-attributen op afbeeldingen en toegankelijke namen op links en knoppen met beeld
- op 390 px breed geen horizontaal scrollen (alleen als waarschuwing)

Installeren (eenmalig):  pip install playwright && playwright install chromium
Gebruik:                 python3 tools/browsertest.py
"""
import asyncio, os, re, sys, threading, functools, http.server, socketserver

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

async def afbeeldingsfouten(pg):
    beelden = pg.locator('img')
    if not await beelden.count():
        return []
    fouten = await beelden.evaluate_all("""async imgs => {
        const fouten = [];
        for (const img of imgs) {
            const bron = (img.getAttribute('src') || img.getAttribute('srcset') || '').slice(0, 100);
            if (!img.hasAttribute('alt')) fouten.push('img zonder alt: ' + bron);
            if (bron) img.loading = 'eager';
        }
        // Wacht op laden in plaats van img.decode(): decode() faalt op de Actions-runner bij pagina's met
        // honderden foto's (beeldbank) terwijl de bestanden gewoon laden. Een kapot plaatje heeft na laden
        // naturalWidth 0; een plaatje dat na 20 s nog niet geladen is, telt ook als fout.
        const geladen = img => new Promise(klaar => {
            if (img.complete) return klaar();
            const t = setTimeout(klaar, 20000);
            img.addEventListener('load', () => { clearTimeout(t); klaar(); }, { once: true });
            img.addEventListener('error', () => { clearTimeout(t); klaar(); }, { once: true });
        });
        await Promise.all(imgs.map(async img => {
            if (!img.hasAttribute('src') && !img.hasAttribute('srcset')) return; // lege dialoogplaceholder
            await geladen(img);
            if (!img.complete || !img.naturalWidth)
                fouten.push('img kan niet laden: ' + (img.currentSrc || img.getAttribute('src') || '').slice(0, 100));
        }));
        return fouten;
    }""")
    bediening = pg.locator('a[href], button, [role=link], [role=button]')
    if not await bediening.and_(beelden).or_(bediening.filter(has=beelden)).count():
        return fouten
    for rol in ('link', 'button'):
        naamloos = pg.get_by_role(rol, name=re.compile(r'^$'))
        zonder_naam = naamloos.and_(beelden).or_(naamloos.filter(has=beelden))
        for context in await zonder_naam.evaluate_all("es => es.map(e => e.getAttribute('href') || e.id || e.className)"):
            fouten.append(f'{rol} met afbeelding zonder toegankelijke naam: {context}')
    return fouten


async def main():
    from playwright.async_api import async_playwright
    server()
    fouten, waarschuwingen = [], []
    async with async_playwright() as p:
        browser = await p.chromium.launch(executable_path=os.environ.get('CHROMIUM'), args=['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        nojs = await browser.new_page(java_script_enabled=False)
        await nojs.goto(BASE)
        fouten.extend(f'index.html zonder JavaScript: {f}' for f in await asyncio.wait_for(afbeeldingsfouten(nojs), 30))
        await nojs.close()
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
                    fouten.extend(f'{rel} ({breedte}px): {f}' for f in await asyncio.wait_for(afbeeldingsfouten(pg), 30))
                except Exception as e:
                    melding = (str(e).splitlines() or [type(e).__name__])[0]
                    js.append('pagina of afbeeldingscontrole laadt niet: ' + melding[:120]); breed = 0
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

if __name__ == '__main__':
    asyncio.run(main())
