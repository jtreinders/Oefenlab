"""Conservatieve selectie van browsertestroutes voor gewijzigde sitebestanden.

De volledige nachtrun blijft de vangrail voor dynamische verwijzingen die niet
statisch te herleiden zijn. Bij onbekende of gedeelde wijzigingen testen we alles.
"""
from collections import defaultdict, deque
from pathlib import Path, PurePosixPath
import posixpath
import re
from urllib.parse import unquote, urlsplit

# Ook paden in inline code, CSS url(), import(), fetch(), JSON-strings, enz.
# Alleen lokale paden werden geselecteerd; fragmenten en querystrings zijn geen bestanden.
PAD = re.compile(r'''(?i)(?:["'`(])\s*([^\s"'`<>()\\]+\.(?:html?|m?js|css|json|svg|webp|png|jpe?g|gif|avif|ico|woff2?|mp[34]|ogg|wav|glb|gltf|wasm|bin|csv|pdf))(?:[?#][^\s"'`<>()]*)?(?=["'`\s)])''')
TEKST = {'.html', '.htm', '.js', '.mjs', '.css', '.json'}


def lokaal(bron, waarde):
    try:
        url = urlsplit(waarde)
    except ValueError:
        return None
    if url.scheme or url.netloc or not url.path:
        return None
    pad = unquote(url.path)
    rel = posixpath.normpath(pad.lstrip('/') if pad.startswith('/') else posixpath.join(posixpath.dirname(bron), pad))
    return None if rel == '..' or rel.startswith('../') else rel


def selecteer(root, paginas, wijzigingen):
    """Geeft (routes, reden). None of onleesbare/ambigue selectie => alles."""
    alle = sorted(set(paginas))
    if wijzigingen is None:
        return alle, 'volledige controle (geen betrouwbare diff)'
    paden = [p.strip() for p in wijzigingen if p.strip()]
    if any(p.startswith('\"') or '\x00' in p for p in paden):
        return alle, 'onbekende git-padcodering'
    if any(p.startswith(('tools/browsertest', 'tools/browserselectie', 'tools/vendor/', 'bronnen/tests/', '.github/actions/browser/')) or p in ('tools/controleer.py', '.github/workflows/controle-en-zip.yml', '.github/workflows/publiceer-automatisch.yml', '.github/scripts/selecteer_publicatiecontroles.py') for p in paden):
        return alle, 'browserinfrastructuur gewijzigd'
    gewijzigd = {p.removeprefix('site/') for p in paden if p.startswith('site/')}
    if any(not p or p.startswith('/') or '..' in PurePosixPath(p).parts or '\\' in p for p in gewijzigd):
        return alle, 'onbekend sitepad'
    if any(p.startswith(('gedeeld/', 'afbeeldingen/')) or p in ('terug.js', 'simulatie-start.js', '.htaccess', 'favicon.ico') or ('/' not in p and not p.endswith('.html') and not p.startswith('homepage') and p != 'onderdelen.js' and p not in ('robots.txt', 'sitemap.xml', 'versie.json')) for p in gewijzigd):
        return alle, 'gedeelde of onbekende sitewijziging'
    # De route kan een speciaal fragment bevatten (Straling); neem steeds de bestaande testvariant.
    routebestand = defaultdict(set)
    for route in alle:
        routebestand[route.split('#', 1)[0].split('?', 1)[0]].add(route)
    gekozen = set(routebestand.get('index.html', ()))
    afhankelijk = defaultdict(set)
    bestanden = {}
    for bestand in Path(root).rglob('*'):
        if bestand.is_file() and bestand.suffix.lower() in TEKST:
            bron = bestand.relative_to(root).as_posix()
            try:
                inhoud = bestand.read_text(encoding='utf-8')
            except (OSError, UnicodeError):
                return alle, f'onleesbare afhankelijkheid: {bron}'
            bestanden[bron] = inhoud
            for waarde in PAD.findall(inhoud):
                doel = lokaal(bron, waarde)
                if doel:
                    afhankelijk[doel].add(bron)
    mapverwijzingen = {}
    bezocht = set()
    for pad in gewijzigd:
        if pad in routebestand:
            gekozen.update(routebestand[pad])
            continue
        if pad.startswith('homepage') or pad == 'onderdelen.js':
            # Catalogus, zoekfilters en gedeelde navigatie: alle verbruikers.
            if pad == 'onderdelen.js':
                gekozen.update(routebestand.get('afbeeldingenbibliotheek.html', ()))
        elif pad in ('robots.txt', 'sitemap.xml', 'versie.json'):
            continue  # statische, aparte SEO/HTTP-controles blijven actief
        elif pad.startswith('img/'):
            # Tegels, ook dynamisch uit onderdelen.js, en afbeeldingenbibliotheek.
            gekozen.update(routebestand.get('afbeeldingenbibliotheek.html', ()))
        else:
            # Mapapps kunnen runtime-paden samenstellen; neem de hele dichtstbijzijnde
            # app/sectie mee, ook bij verwijderde bestanden, zonder alle vakken te openen.
            groep = PurePosixPath(pad).parent
            while str(groep) != '.':
                lokaal_html = {r for b, routes in routebestand.items() if b.startswith(str(groep) + '/') for r in routes}
                if lokaal_html:
                    gekozen.update(lokaal_html)
                    break
                groep = groep.parent
            else:
                return alle, f'geen veilige eigenaar voor {pad}'
        # Verwijzingen via meerdere modules of CSS, inclusief andere vakken.
        # Neem ook kandidaten met een expliciet geadresseerde bovenliggende assetmap.
        # Voor dynamische paden in de eigen app geldt bovendien de mapselectie hierboven.
        wachtrij = deque([pad])
        if '/' in pad:
            mapnaam = str(PurePosixPath(pad).parent) + '/'
            if mapnaam not in mapverwijzingen:
                mapverwijzingen[mapnaam] = set()
                for bron, inhoud in bestanden.items():
                    # Relatief pad vanuit de bron, of site-absoluut pad. Niet zoeken op
                    # alleen een bestandsnaam: app.js komt in tientallen labs voor.
                    relatief = posixpath.relpath(mapnaam.rstrip('/'), posixpath.dirname(bron) or '.') + '/'
                    if relatief not in ('./', '../') and (relatief in inhoud or '/' + mapnaam in inhoud):
                        mapverwijzingen[mapnaam].add(bron)
            wachtrij.extend(mapverwijzingen[mapnaam])
        while wachtrij:
            bestand = wachtrij.popleft()
            if bestand in bezocht:
                continue
            bezocht.add(bestand)
            if bestand in routebestand:
                gekozen.update(routebestand[bestand])
            else:
                wachtrij.extend(afhankelijk.get(bestand, ()))
    return sorted(gekozen), f'{len(gekozen)} van {len(alle)} routes geselecteerd'
