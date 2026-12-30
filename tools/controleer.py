#!/usr/bin/env python3
"""Controleert de site in de map site/ op de afspraken uit AGENTS.md.

Gebruik:  python3 tools/controleer.py
Geeft een lijst met problemen en stopt met foutcode 1 als er iets mis is.
Alleen standaard-Python, geen extra pakketten nodig.
"""
import filecmp
import os, re, sys, json, subprocess
from html.parser import HTMLParser


class CanonicalTag(HTMLParser):
    """Een canonical of hreflang-link is metadata en laadt geen externe bron."""
    def __init__(self, tag, url):
        super().__init__()
        self.geldig = False
        self.url = url
        self.feed(tag)

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        rel = attrs.get('rel', '').lower().split()
        href = attrs.get('href') or ''
        eigen_canonical = rel == ['canonical'] and href == self.url
        # hreflang: alleen naar een html-pagina van deze site, nooit stylesheet/preload
        taalvariant = (rel == ['alternate'] and attrs.get('hreflang') in ('nl', 'en')
                       and href.startswith('https://jtreinders.nl/') and href.endswith('.html')
                       and set(attrs) <= {'rel', 'hreflang', 'href'})
        self.geldig = tag == 'link' and (eigen_canonical or taalvariant)

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'site')
ROOT = os.path.normpath(ROOT)

# Bestanden die bewust afwijken (zie AGENTS.md, "Bekende uitzonderingen").
# De zelfstandige logboekpagina gebruikt het woordmerk als teruglink naar Oefenlab.
GEEN_TERUG = re.compile(r'^(wiskunde/vergelijkingen/\d-|natuurkunde/straling/index\.html$|wat-is-er-nieuw/index\.html$|voorrang-in-de-stad/(index|proefstraat)\.html$)')
# Vastgelegde bestaande afwijkingen; nieuwe pagina’s erven geen mapuitzondering.
EIGEN_OPMAAK = {
    'aardrijkskunde/boerenlab-groningen.html',
    'aardrijkskunde/boerenlab-sahel.html',
    'biologie/spijsvertering/spijsverteringslab.html',
    'engels/engelse-literatuur.html',
    'index.html',
    'natuurkunde/krachten/index.html',
    'natuurkunde/reflections-en.html',
    'natuurkunde/reflections-kleur-en.html',
    'natuurkunde/reflections-kleur.html',
    'natuurkunde/reflections.html',
    'natuurkunde/schakelingenlab/practicum.html',
    'natuurkunde/schakelingenlab/schakelingenlab.html',
    'natuurkunde/straling/animatie.html',
    'natuurkunde/straling/index.html',
    'scheikunde/formulelab.html',
    'scheikunde/massalab.html',
    'scheikunde/reactielab.html',
    'scheikunde/titreerlab.html',
    'voorrang-in-de-stad/index.html', # bestaande zelfstandige verkeerssimulatie met eigen 3D-bediening en teruglink
    'voorrang-in-de-stad/proefstraat.html', # laadt voorrang-in-de-stad/index.html met een andere tekenstijl (proef)
}
# Speelhal (besluit JT 12-12-2026): verborgen spellen met een eigen arcadestijl.
# Hele map: eigen opmaak, donker, eigen lettertype, geen terug.js, geen tegel. Wel noindex en niets van buiten.
SPEELHAL = re.compile(r'^(speelhal|deeltjesstorm)/')
# Externe links die geen geladen bron zijn (gewone <a href> naar een andere site mag).
# Verkeerslescode staat nu in site/; zware kaartbundels blijven extern beheerd.
LOS_GEPLAATST = 'voorrang-in-de-stad/index.html'
EXTERN_TOEGESTAAN = re.compile(r'^https?://(www\.)?(w3\.org|wes\.casio\.com|input-entertainment\.de)')

fouten, waarschuwingen = [], []
def fout(bestand, tekst): fouten.append(f'{bestand}: {tekst}')
def let_op(bestand, tekst): waarschuwingen.append(f'{bestand}: {tekst}')

def is_doorverwijzing(s):
    return '<meta http-equiv="refresh"' in s and len(s) < 1000

STRALING_MAP = 'natuurkunde/straling'
STRALING_BESTANDEN = {'animatie.html', 'index.html', 'vraag.js'}
STRALING_INGANGEN = {STRALING_MAP + '/', STRALING_MAP + '/index.html'}


def controleer_straling():
    """Houd de Straling-bestanden binnen de in Plesk beveiligde map."""
    map_pad = os.path.join(ROOT, STRALING_MAP)
    if os.path.islink(map_pad) or not os.path.isdir(map_pad):
        fout(STRALING_MAP, 'beveiligde map ontbreekt of is een symbolische link')
        return
    verwacht = set()
    for naam in sorted(os.listdir(map_pad)):
        pad = os.path.join(map_pad, naam)
        if naam not in STRALING_BESTANDEN or os.path.islink(pad) or not os.path.isfile(pad):
            fout(f'{STRALING_MAP}/{naam}', 'onverwacht bestand in de beveiligde Straling-map')
        else:
            verwacht.add(naam)
    for naam in sorted(STRALING_BESTANDEN - verwacht):
        fout(f'{STRALING_MAP}/{naam}', 'verwacht regulier bestand ontbreekt')

    beveiligd = [os.path.join(map_pad, naam) for naam in sorted(verwacht)]
    for mapnaam, mappen, bestanden in os.walk(ROOT):
        if mapnaam == os.path.dirname(map_pad):
            mappen.remove(os.path.basename(map_pad))
        for naam in bestanden:
            pad = os.path.join(mapnaam, naam)
            if os.path.isfile(pad) and any(filecmp.cmp(pad, bron, shallow=False) for bron in beveiligd):
                fout(os.path.relpath(pad, ROOT), 'kopie van een Straling-bestand buiten de beveiligde map')


controleer_straling()

# Sitemap en canonicals: elke tegel in de sitemap, elke sitemappagina een eigen canonical.
_vb = subprocess.run([sys.executable, os.path.join(os.path.dirname(os.path.abspath(__file__)), 'vindbaarheid_site.py'), '--check'],
                     capture_output=True, text=True)
for _regel in _vb.stdout.splitlines():
    if _regel.startswith('FOUT '):
        fout('vindbaarheid', _regel[5:] + ' (los op met: python3 tools/vindbaarheid_site.py)')
if _vb.returncode not in (0, 1):
    fout('vindbaarheid', 'tools/vindbaarheid_site.py faalde: ' + (_vb.stderr.strip()[-200:] or 'onbekende fout'))
# Blok "Over dit onderdeel": moet actueel zijn met onderdelen.js, leren/labs.js en de leerdoelen.
_ov = subprocess.run([sys.executable, os.path.join(os.path.dirname(os.path.abspath(__file__)), 'over_onderdeel.py'), '--check'],
                     capture_output=True, text=True)
for _regel in _ov.stdout.splitlines():
    if _regel.startswith('FOUT '):
        fout('over-dit-onderdeel', _regel[5:] + ' (los op met: python3 tools/over_onderdeel.py, of bouw de app opnieuw)')
if _ov.returncode not in (0, 1):
    fout('over-dit-onderdeel', 'tools/over_onderdeel.py faalde: ' + (_ov.stderr.strip()[-200:] or 'onbekende fout'))

# Leerlijnen: elke stap bestaat, heeft een vmbo-label en de pagina is gebouwd uit onderdelen.js.
_ll = subprocess.run([sys.executable, os.path.join(os.path.dirname(ROOT), 'bronnen', 'leerlijnen', 'bouw.py'), '--check'],
                     capture_output=True, text=True)
if _ll.returncode:
    fout('leerlijnen', _ll.stderr.strip()[-300:] or 'bouw.py --check faalde')

alle_html = []
for d, _, files in os.walk(ROOT):
    for f in files:
        if f.endswith('.html'):
            alle_html.append(os.path.relpath(os.path.join(d, f), ROOT).replace(os.sep, '/'))
alle_html.sort()

for rel in alle_html:
    pad = os.path.join(ROOT, rel)
    s = open(pad, encoding='utf-8', errors='replace').read()
    if is_doorverwijzing(s):
        doel = re.search(r'url=([^"]+)"', s)
        if doel and not os.path.exists(os.path.normpath(os.path.join(os.path.dirname(pad), doel.group(1).split('#')[0]))):
            fout(rel, f'doorverwijzing naar bestand dat niet bestaat: {doel.group(1)}')
        continue
    diepte = rel.count('/')
    up = '../' * diepte
    kop = s[:4000].lower()
    if '<!doctype html>' not in kop: fout(rel, 'mist <!DOCTYPE html>')
    if 'lang="nl"' not in kop and 'lang="en"' not in kop: fout(rel, 'mist <html lang="nl">')
    if 'charset="utf-8"' not in kop and "charset=utf-8" not in kop: fout(rel, 'mist <meta charset="utf-8">')
    if 'name="viewport"' not in kop: fout(rel, 'mist <meta name="viewport">')

    # niets van buiten laden
    for m in re.finditer(r'(?:src|href)\s*=\s*["\'](https?://[^"\']+)', s):
        url = m.group(1)
        tag_begin = s.rfind('<', 0, m.start())
        tag = s[tag_begin:tag_begin + 6].lower()
        if tag.startswith('<a ') or tag.startswith('<a\n'):
            continue                                    # gewone link naar een andere site
        tag_einde = s.find('>', m.end())
        canonical = 'https://jtreinders.nl/' + ('' if rel == 'index.html' else rel)
        if CanonicalTag(s[tag_begin:tag_einde + 1], canonical).geldig:
            continue                                    # eigen canonical of hreflang, geen stylesheet/preload
        if not EXTERN_TOEGESTAAN.match(url):
            fout(rel, f'laadt iets van buiten: {url[:90]}')
    for verboden in ['fonts.googleapis.com', 'fonts.gstatic.com', 'cdn.jsdelivr.net', 'unpkg.com', 'cdnjs.cloudflare.com']:
        if verboden in s:
            fout(rel, f'verwijst naar {verboden} (niets van buiten laden)')
    if re.search(r'''(?:src|href)\s*=\s*["']/(?!/)''', s):
        fout(rel, 'pad begint met / (gebruik relatieve paden, zoals ../gedeeld/...)')

    # gedeelde opmaak en terug-link
    if SPEELHAL.match(rel):
        if 'noindex' not in kop:
            fout(rel, 'speelhal: mist <meta name="robots" content="noindex, nofollow"> (verborgen pagina)')
    if rel not in EIGEN_OPMAAK and not SPEELHAL.match(rel):
        if up + 'gedeeld/oefenlab.css' not in s:
            fout(rel, f'mist gedeelde opmaak: {up}gedeeld/oefenlab.css')
    if rel != 'index.html' and not GEEN_TERUG.search(rel) and not SPEELHAL.match(rel):
        if not re.search(r'<script src="' + re.escape(up) + r'terug\.js"', s):
            fout(rel, f'mist <script src="{up}terug.js" defer></script> vlak boven </body>')

    # lokale bestanden die de pagina laadt, moeten bestaan
    for m in re.finditer(r'''(?:src|href)\s*=\s*["']([^"'#?]+)''', s):
        url = m.group(1).strip()
        if not url or re.match(r'^(https?:|mailto:|data:|blob:|javascript:|tel:)', url): continue
        if any(t in url for t in ('${', "'+", '" +', '+ ', '{{')): continue      # stukje JavaScript
        if url.endswith(('/',)): url += 'index.html'
        if rel == 'index.html' and url == LOS_GEPLAATST and not os.path.exists(os.path.join(ROOT, LOS_GEPLAATST)): continue
        doel = os.path.normpath(os.path.join(os.path.dirname(pad), url))
        if not doel.startswith(ROOT): fout(rel, f'pad wijst buiten de site: {url}'); continue
        if not os.path.exists(doel):
            fout(rel, f'bestand bestaat niet: {url}')

# Labstijl (LABSTIJL.md): alleen waarschuwingen, nooit een fout.
LEREN = set()
try:
    for m in re.finditer(r"bestand:\s*'\.\./([^'?#]+)'", open(os.path.join(ROOT, 'leren', 'labs.js'), encoding='utf-8').read()):
        LEREN.add(m.group(1))
except OSError:
    pass
for rel in alle_html:
    s = open(os.path.join(ROOT, rel), encoding='utf-8', errors='replace').read()
    tabs = [n for n in ('Oefenen', 'Vrij proberen', 'Uitleg') if n in s]
    is_lab = 'class="logo"' in s and ('role="tablist"' in s or 'nav class="tabs"' in s) and len(tabs) >= 2
    if not is_lab:
        continue
    if re.search(r'prefers-color-scheme:\s*dark|data-theme="dark"', s):
        let_op(rel, 'labstijl: heeft een donkere modus (altijd licht)')
    for naam in ('Oefenen', 'Vrij proberen', 'Uitleg'):
        if naam not in s:
            let_op(rel, f'labstijl: tabblad "{naam}" niet gevonden (Vrij proberen · Uitleg · Oefenen)')
    # Besluit JT 16-12-2026: knoppen staan als Vrij proberen, Uitleg, Oefenen.
    volgorde = re.findall(r'<button\b[^>]*role="tab"[^>]*>\s*(Oefenen|Vrij proberen|Uitleg)\s*</button>', s)
    if len(volgorde) >= 3 and volgorde[:3] != ['Vrij proberen', 'Uitleg', 'Oefenen']:
        let_op(rel, 'labstijl: knopvolgorde is ' + ' · '.join(volgorde[:3]) + ' (hoort: Vrij proberen · Uitleg · Oefenen)')
    if rel in LEREN and 'leren/index.html?lab=' not in s:
        let_op(rel, 'labstijl: staat in leren/labs.js maar mist de knop "Zo leer je dit"')
    if 'requestAnimationFrame' in s and not re.search(r'animatie-bediening\.js|deeltjes\.js|Pauzeren|pauze', s, re.I):
        let_op(rel, 'labstijl: animatie zonder pauzeknop')
    if 'gedeeld/lab.css' in s:
        if 'docent' not in s:
            let_op(rel, 'labstijl: mist het ingeklapte blok "Voor de docent"')
        if 'site-afspraken' in s:
            let_op(rel, 'labstijl: laadt lab.css én heeft nog een eigen kopie van de site-afspraken')

def niveaus_in_lab(pagina):
    """Schooltypen op de niveauknoppen (#niv) van een lab: uit NIVEAUS in kern.js of uit de html. Een link naar een ander lab telt niet mee."""
    pad = os.path.join(ROOT, pagina)
    if os.path.isdir(pad): pad = os.path.join(pad, 'index.html')
    if not pad.endswith('.html') or not os.path.exists(pad): return None
    s = open(pad, encoding='utf-8').read()
    map_ = os.path.dirname(pad)
    if 'src="lab.js"' in s: s += open(os.path.join(map_, 'lab.js'), encoding='utf-8').read()
    if 'gedeeld/stappenlab.js' in s:
        kern = open(os.path.join(map_, 'kern.js'), encoding='utf-8').read()
        namen = re.findall(r"naam: '([^']+)'", re.search(r'NIVEAUS = \[(.*?)\];', kern, re.S).group(1))
    else:
        blok = re.search(r'id="niv"[^>]*>(.*?)</(?:div|select)>', s, re.S)
        namen = re.findall(r'<(?:button|option|a)\b(?![^>]*href="\.\./)[^>]*>([^<]+)</', blok.group(1)) if blok else []
    typen = set()
    for n in (x.lower() for x in namen):
        if re.search(r'vmbo|basis|kader|gl|tl', n): typen.add('vmbo')
        if 'havo' in n or n == 'klas 3': typen.add('havo')
        if 'vwo' in n or n == 'klas 3': typen.add('vwo')
    return typen or None

# onderdelen.js: elk bestand en plaatje moet bestaan
od = os.path.join(ROOT, 'onderdelen.js')
try:
    js = ("global.window={};require(" + json.dumps(od) + ");"
          "console.log(JSON.stringify({v:window.VAKKEN,o:window.ONDERDELEN}))")
    data = json.loads(subprocess.run(['node', '-e', js], capture_output=True, text=True, check=True).stdout)
    vakken = {v['id']: {w['id'] for w in v.get('onderwerpen', [])} for v in data['v']}
    for o in data['o']:
        naam = o.get('titel', '?')
        if o.get('vak') not in vakken: fout('onderdelen.js', f'{naam}: onbekend vak "{o.get("vak")}"')
        elif o.get('onderwerp') not in vakken[o['vak']]: fout('onderdelen.js', f'{naam}: onderwerp "{o.get("onderwerp")}" staat niet bij het vak (komt onder Overig)')
        for b in [o.get('bestand'), o.get('plaatje')] + [v.get('bestand') for v in o.get('varianten', [])]:
            if not b:
                continue
            doel = b.split('?')[0].split('#')[0]
            if not os.path.exists(os.path.join(ROOT, doel)):
                fout('onderdelen.js', f'{naam}: bestand bestaat niet: {b}')
            if doel.startswith(STRALING_MAP + '/') and doel not in STRALING_INGANGEN:
                fout('onderdelen.js', f'{naam}: verwijs naar het toegangsscherm van Straling')
        # Tegel en niveauknoppen moeten kloppen (LABSTIJL §4a, besluit JT 28-12-2026).
        lab = niveaus_in_lab((o.get('bestand') or '').split('?')[0].split('#')[0]) if '?niveau=' not in (o.get('bestand') or '') else None
        tegel = {'beide': {'vmbo', 'havo', 'vwo'}, 'geen': set(), 'hoger': set()}.get(o.get('schooltype'), set((o.get('schooltype') or '').split('/')))
        if lab and tegel and lab != tegel:
            fout('onderdelen.js', f'{naam}: tegel zegt {o.get("schooltype")}, maar het lab heeft de niveaus {", ".join(sorted(lab))}')
    from pathlib import Path
    from logboek import controleer as controleer_logboek
    try:
        controleer_logboek(Path(ROOT), data)
    except (OSError, ValueError) as e:
        fout('overdracht/logboek.json', str(e))
    print(f'onderdelen.js: {len(data["o"])} onderdelen in {len(data["v"])} vakken')
except FileNotFoundError:
    let_op('onderdelen.js', 'node niet gevonden; onderdelen.js niet gecontroleerd')
except subprocess.CalledProcessError as e:
    fout('onderdelen.js', 'kan niet gelezen worden (komma of aanhalingsteken vergeten?): ' + e.stderr.strip().splitlines()[-1][:200])

# Geen verwijzingen naar lesmethodes op de site (#2153). Echte examens en teksten in de tekstenbank tellen niet mee.
METHODE = re.compile(r'\b(?:Nova (?:nask|natuurkunde|scheikunde|\d|H\d|TL|vmbo|gebruikt|noemt)|(?:Naar|Volgens|uit|in) Nova\b|Vivo (?:Biologie|\d)|Explora (?:biologie|bron|§))|\b(?:vwo|havo|vmbo|kgt|TH)-boek\b', re.I)
for _map, _mappen, _namen in os.walk(ROOT):
    _mappen[:] = [m for m in _mappen if m not in ('examentrainer', 'tekstenbank', 'three', 'three-r128', 'lib')]
    for _naam in _namen:
        if _naam.endswith(('.html', '.js', '.mjs', '.json')):
            with open(os.path.join(_map, _naam), encoding='utf-8', errors='replace') as _f: _m = METHODE.search(_f.read())
            if _m: fout(os.path.relpath(os.path.join(_map, _naam), ROOT), f'verwijst naar een lesmethode: "{_m.group(0)}" (noem het leerdoel of het leerjaar)')

if '--rapport' in sys.argv:
    from pathlib import Path
    rapport = Path(sys.argv[sys.argv.index('--rapport')+1])
    rapport.parent.mkdir(parents=True, exist_ok=True)
    rapport.write_text(json.dumps({
        'reikwijdte': 'Bestandsstructuur, lokale bronnen en navigatie; geen inhoudelijke acceptatietest.',
        'paginas': [{'bestand': rel,
                    'bekende_eigen_opmaak': rel in EIGEN_OPMAAK,
                    'fouten': [f for f in fouten if f.startswith(rel+':')],
                    'waarschuwingen': [w for w in waarschuwingen if w.startswith(rel+':')]}
                   for rel in alle_html],
        'fouten': fouten, 'waarschuwingen': waarschuwingen
    }, ensure_ascii=False, indent=2)+'\n')
print(f'{len(alle_html)} html-bestanden gecontroleerd')
for w in waarschuwingen: print('LET OP  ' + w)
for f in fouten: print('FOUT    ' + f)
if fouten:
    print(f'\n{len(fouten)} fout(en). Los deze op voordat de site online gaat.')
    sys.exit(1)
print('Alles in orde.' if not waarschuwingen else f'Geen fouten, {len(waarschuwingen)} punt(en) om op te letten.')
