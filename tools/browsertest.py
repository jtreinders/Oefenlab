#!/usr/bin/env python3
"""Opent elke pagina van site/ in een echte browser (Chromium via Playwright) en controleert:
- geen JavaScript-fouten
- niets geladen van een ander domein
- geen ontbrekende bestanden (404) of ongeldige afbeeldingsbronnen
- alt-attributen op afbeeldingen en toegankelijke namen op links en knoppen met beeld
- op 390 px en 320 px breed geen horizontaal scrollen (alleen als waarschuwing; 320 px = 400 % zoom, WCAG 1.4.10)
- toegankelijkheid met axe-core (WCAG 2.2 AA, ernstige meldingen, alleen als waarschuwing; uit met OEFENLAB_AXE=0)

Installeren (eenmalig):  pip install playwright && playwright install chromium
Gebruik:                 python3 tools/browsertest.py
"""
import argparse, asyncio, json, os, re, sys, threading, functools, http.server, socketserver
from pathlib import Path
from browserselectie import selecteer

ROOT = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'site'))
PORT = 8765
BASE = f'http://127.0.0.1:{PORT}/'
# De Straling-animatie opent alleen met de code van het goede antwoord (zie natuurkunde/straling/vraag.js).
EXTRA = ['natuurkunde/straling/animatie.html#1ob4nke1m9xqye']
# axe-core 4 (MPL-2.0, zie tools/vendor/axe-LICENSE.txt); draait alleen in de test, komt niet op de site.
AXE = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'vendor', 'axe.min.js')
AXE_AAN = os.environ.get('OEFENLAB_AXE', '1') != '0' and os.path.exists(AXE)
AXE_JS = """async () => {
    const r = await axe.run(document, {runOnly: {type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']},
                                       resultTypes: ['violations']});
    return r.violations.filter(v => v.impact === 'critical' || v.impact === 'serious')
        .map(v => v.id + ' (' + v.nodes.length + '×): ' + v.nodes[0].target.join(' ').slice(0, 80));
}"""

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


# De proefstraat laadt hetzelfde spel (index.html) met een andere tekenstijl.
VERKEERSSPEL = ('voorrang-in-de-stad/index.html', 'voorrang-in-de-stad/proefstraat.html')


def externe_kaart_afwezig(rel, root=ROOT):
    """Uitsluitend de bewust buiten git gehouden kaart van de 3D-verkeersles."""
    return rel in VERKEERSSPEL and not os.path.isfile(os.path.join(root, 'voorrang-in-de-stad/net.bin'))


SCENERY_STEDEN = ('groningen', 'utrecht', 'amsterdam')


def scenery_marker_paden(rel):
    """Uitsluitend de drie door de scenery-runtime ondersteunde markereindpunten."""
    if rel not in VERKEERSSPEL:
        return {}
    return {BASE + f'voorrang-in-de-stad/scenery/{slug}/actief.json': slug
            for slug in SCENERY_STEDEN}


def optionele_scenery_markers(rel, root=ROOT):
    """Een 404 is normaal vóór vrijgave, uitsluitend voor een lokaal afwezige marker.

    Kaart/scenerybestanden staan buiten Git. Zodra voor een stad een vrijgave is
    geregistreerd, mag een ontbrekende marker niet door deze uitzondering heen.
    Bij ontbrekende of onleesbare bronprofielen geldt geen uitzondering.
    """
    paden = scenery_marker_paden(rel)
    if not paden:
        return set()
    root = Path(root)
    try:
        profielen = json.loads((root.parent / 'bronnen/voorrang-in-de-stad/scenerypatch/profielen.json').read_text(encoding='utf-8'))
    except (OSError, UnicodeError, ValueError):
        return set()
    if not isinstance(profielen, dict) or not all(isinstance(p, dict) and isinstance(p.get('slug'), str) for p in profielen.values()):
        return set()
    optioneel = set()
    for url, slug in paden.items():
        stad = [p for p in profielen.values() if p['slug'] == slug]
        lokaal = root / f'voorrang-in-de-stad/scenery/{slug}/actief.json'
        if stad and all('vrijgave' in p and p['vrijgave'] is None for p in stad) and not os.path.lexists(lokaal):
            optioneel.add(url)
    return optioneel


def ontbrekend_bestand(status, url, uitzonderingen):
    """Alleen een exacte verwachte 404 mag worden genegeerd; nooit andere HTTP-fouten."""
    return status >= 400 and not (status == 404 and url in uitzonderingen)


async def scenery_marker_fouten(pg, reacties, paden):
    """Controleer een aanwezige marker met dezelfde parser als de echte runtime.

    De runtime valt veilig terug op de basis als de marker corrupt is. Dat mag
    echter geen corrupte release als groen laten eindigen in de browsercontrole.
    """
    fouten = []
    for r in reacties:
        if r.status == 404 or r.status >= 400:
            continue  # HTTP-bewaking hierboven meldt alle niet-verwachte fouten.
        try:
            if r.status != 200 or 'html' in r.headers.get('content-type', '').lower():
                raise ValueError('geen JSON-marker')
            inhoud = await r.body()
            if len(inhoud) > 16 * 1024:
                raise ValueError('marker te groot')
            marker = json.loads(inhoud.decode('utf-8'))
            geldig = await pg.evaluate("""async ({slug, marker}) => {
                const {leesSceneryMarker} = await import('./scenery.js');
                return !!leesSceneryMarker(slug, marker);
            }""", {'slug': paden[r.url], 'marker': marker})
            if not geldig:
                raise ValueError('runtime weigert marker')
        except Exception:
            fouten.append(r.url[len(BASE):] + ': ongeldige scenerymarker')
    return fouten


async def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--gewijzigd', type=Path, help='Git-diff met repositorypaden, één per regel; zonder bestand volledige test')
    parser.add_argument('--toon-selectie', action='store_true', help='Print de routes zonder browser te starten')
    parser.add_argument('--deel', default='1/1', help='Test alleen deel i van n (bijv. 2/3), zodat Actions parallel kan werken')
    args = parser.parse_args()
    try:
        deel, delen = (int(x) for x in args.deel.split('/'))
        assert 1 <= deel <= delen
    except (ValueError, AssertionError):
        parser.error('--deel moet de vorm i/n hebben, met 1 <= i <= n')
    alle = paginas()
    try:
        paden = args.gewijzigd.read_text(encoding='utf-8').splitlines() if args.gewijzigd else None
    except (OSError, UnicodeError):
        paden = None
    routes, reden = selecteer(Path(ROOT), alle, paden)
    routes = routes[deel - 1::delen]  # om-en-om verdelen: elk deel krijgt een vergelijkbare mix
    print(f'Browserselectie: {reden}' + (f' (deel {deel} van {delen})' if delen > 1 else ''), flush=True)
    print(f'{len(routes)} van {len(alle)} routes' + ('; homepage-no-JS blijft actief' if deel == 1 else ''), flush=True)
    if args.toon_selectie:
        print('\n'.join(routes))
        return
    from playwright.async_api import async_playwright
    server()
    fouten, waarschuwingen = [], []
    async with async_playwright() as p:
        browser = await p.chromium.launch(executable_path=os.environ.get('CHROMIUM'), args=['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        if deel == 1:
            nojs = await browser.new_page(java_script_enabled=False)
            await nojs.goto(BASE)
            fouten.extend(f'index.html zonder JavaScript: {f}' for f in await asyncio.wait_for(afbeeldingsfouten(nojs), 30))
            await nojs.close()
        for rel in routes:
            for breedte in (1280, 390):
                pg = await browser.new_page(viewport={'width': breedte, 'height': 800}, locale='nl-NL')
                js, extern, mist = [], [], []
                pg.on('pageerror', lambda e: js.append(str(e).splitlines()[0][:150]))
                pg.on('request', lambda r: extern.append(r.url[:100]) if not r.url.startswith((BASE, 'data:', 'blob:', 'about:')) else None)
                # Verkeerslescode is lokaal, grote kaartdata worden afzonderlijk gepubliceerd.
                # Test exact de foutmelding voor dit bewust afwezige productiebestand; laat alle
                # andere ontbrekende bestanden, ook modules in dezelfde app, gewoon fouten geven.
                kaart_lokaal_afwezig = externe_kaart_afwezig(rel)
                kaart_url = BASE + 'voorrang-in-de-stad/net.bin'
                # Geplande kaarten missen hun publicatiemarkers lokaal. Alleen deze zeven
                # exacte bekende paden zijn optioneel, en alléén als ze lokaal ontbreken.
                markers = {BASE+f'voorrang-in-de-stad/{slug}/kaart-manifest.json': slug for slug in ['ameland','drachten','lauwersmeer','schiermonnikoog','sneekermeer','veluwe','zuidhorn'] if rel in VERKEERSSPEL and not os.path.isfile(os.path.join(ROOT,f'voorrang-in-de-stad/{slug}/kaart-manifest.json'))}
                scenery_paden = scenery_marker_paden(rel)
                uitzonderingen = set(markers) | optionele_scenery_markers(rel)
                if kaart_lokaal_afwezig:
                    uitzonderingen.add(kaart_url)
                scenery_reacties = []

                def antwoord(r):
                    if ontbrekend_bestand(r.status, r.url, uitzonderingen):
                        mist.append(r.url[len(BASE):][:100])
                    if r.url in scenery_paden:
                        scenery_reacties.append(r)

                pg.on('response', antwoord)
                pg.on('requestfailed', lambda r: mist.append(r.url[len(BASE):] + ': scenerymarker niet geladen') if r.url in scenery_paden else None)
                try:
                    await pg.goto(BASE + rel, wait_until='load', timeout=30000)
                    await pg.wait_for_timeout(1500)
                    if kaart_lokaal_afwezig:
                        if not await pg.locator('#laden').is_visible() or 'De kaart kon niet worden geladen' not in (await pg.locator('#laadt').inner_text()):
                            fouten.append(f'{rel}: ontbrekende lokale kaart geeft geen duidelijke laadmelding')
                    for slug in markers.values():
                        opt = pg.locator(f'#kaartstad option[value={slug}]')
                        if await opt.count() != 1 or not await opt.evaluate('o => o.disabled'):
                            fouten.append(f'{rel}: niet-gepubliceerde kaart {slug} is niet veilig uitgeschakeld')
                    fouten.extend(f'{rel}: {f}' for f in await scenery_marker_fouten(pg, scenery_reacties, scenery_paden))
                    breed = await pg.evaluate('document.documentElement.scrollWidth')
                    if breedte == 1280 and AXE_AAN:
                        try:
                            await pg.add_script_tag(path=AXE)
                            for t in await asyncio.wait_for(pg.evaluate(AXE_JS), 30):
                                waarschuwingen.append(f'{rel}: toegankelijkheid: {t}')
                        except Exception as e:
                            waarschuwingen.append(f'{rel}: toegankelijkheidscontrole liep niet: {str(e).splitlines()[0][:80]}')
                    if breedte == 390:
                        await pg.set_viewport_size({'width': 320, 'height': 800})
                        await pg.wait_for_timeout(300)
                        smal = await pg.evaluate('document.documentElement.scrollWidth')
                        if smal > 322 and breed <= 392:
                            waarschuwingen.append(f'{rel}: op 320 px breed is de pagina {smal} px (horizontaal scrollen bij 400 % zoom)')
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
    print(f'{len(routes)} pagina\'s in orde' + (f', {len(waarschuwingen)} punt(en) om op te letten.' if waarschuwingen else '.'))

if __name__ == '__main__':
    asyncio.run(main())
