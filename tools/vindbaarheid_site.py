#!/usr/bin/env python3
"""Houdt sitemap.xml en de canonical-tags van site/ op orde.

Gebruik:
  python3 tools/vindbaarheid_site.py           werkt sitemap en canonicals bij
  python3 tools/vindbaarheid_site.py --check   meldt alleen wat ontbreekt (foutcode 1)

Regels:
- Elke tegel uit onderdelen.js die geïndexeerd mag worden, staat in de sitemap.
  Bestaande sitemapregels blijven staan; nieuwe komen achteraan.
- Elke pagina in de sitemap heeft een canonical naar haar eigen adres.
- Doorverwijzingen, pagina's met noindex, ontwerp/ en natuurkunde/straling/
  worden overgeslagen.
- Bij de Reflections-paren (Nederlands/Engels) komen hreflang-links.
- Elke pagina die geïndexeerd mag worden heeft een <title> met "Oefenlab" erin
  (patroon: "Onderwerp – wat je oefent | Oefenlab") en een meta description van
  hoogstens 160 tekens. Titels zijn uniek. Dit wordt alleen gemeld, niet hersteld.
Alleen standaard-Python en node (voor onderdelen.js).
"""
import html
import json
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SITE = ROOT / 'site'
ORIGIN = 'https://jtreinders.nl/'
OVERSLAAN = ('ontwerp/', 'natuurkunde/straling/')
TAALPAREN = [('natuurkunde/reflections.html', 'natuurkunde/reflections-en.html'),
             ('natuurkunde/reflections-kleur.html', 'natuurkunde/reflections-kleur-en.html')]


def url(rel):
    return ORIGIN + ('' if rel == 'index.html' else rel)


def is_doorverwijzing(tekst):
    return '<meta http-equiv="refresh"' in tekst and len(tekst) < 1000


def mag_in_index(rel):
    pad = SITE / rel
    if rel.startswith(OVERSLAAN) or not pad.is_file():
        return False
    tekst = pad.read_text(encoding='utf-8', errors='replace')
    kop = tekst[:tekst.lower().find('</head>')] if '</head>' in tekst.lower() else tekst[:6000]
    return not is_doorverwijzing(tekst) and not re.search(r'noindex', kop, re.I)


def tegelbestanden():
    js = ("const fs=require('fs'),vm=require('vm');let c={window:{}};"
          "vm.runInNewContext(fs.readFileSync(process.argv[1],'utf8'),c);"
          "console.log(JSON.stringify(c.window.ONDERDELEN.map(o=>o.bestand)));")
    uit = subprocess.check_output(['node', '-e', js, str(SITE / 'onderdelen.js')], text=True)
    for b in json.loads(uit):
        b = re.split(r'[?#]', b)[0]
        yield b + 'index.html' if b.endswith('/') else b


def sitemap_urls(tekst):
    return re.findall(r'<loc>([^<]+)</loc>', tekst)


def gewenste_sitemap():
    tekst = (SITE / 'sitemap.xml').read_text(encoding='utf-8')
    bestaand = sitemap_urls(tekst)
    nieuw = []
    kandidaten = [p.relative_to(SITE).as_posix() for p in sorted(SITE.glob('*/info.html'))]
    kandidaten += list(tegelbestanden())
    for rel in kandidaten:
        u = url(rel)
        if u not in bestaand and u not in nieuw and mag_in_index(rel):
            nieuw.append(u)
    if not nieuw:
        return tekst, []
    regels = ''.join(f'  <url>\n    <loc>{u}</loc>\n  </url>\n' for u in nieuw)
    return tekst.replace('</urlset>', regels + '</urlset>'), nieuw


def canonical_tag(rel):
    return f'<link rel="canonical" href="{url(rel)}">'


def hreflang_tags(rel):
    for nl, en in TAALPAREN:
        if rel in (nl, en):
            return [f'<link rel="alternate" hreflang="nl" href="{url(nl)}">',
                    f'<link rel="alternate" hreflang="en" href="{url(en)}">']
    return []


def ontbrekende_kop(rel, tekst):
    kop = tekst[:tekst.find('</head>')]
    nodig = []
    if 'rel="canonical"' not in kop:
        nodig.append(canonical_tag(rel))
    nodig += [t for t in hreflang_tags(rel) if t not in kop]
    return nodig


def voeg_in(tekst, tags):
    """Zet de tags direct na </title>, of anders vlak voor </head>."""
    blok = '\n'.join(tags) + '\n'
    m = re.search(r'</title>[ \t]*\n?', tekst)
    if m and m.start() < tekst.find('</head>'):
        einde = m.end() if m.group(0).endswith('\n') else m.end()
        voor = '' if m.group(0).endswith('\n') else '\n'
        return tekst[:einde] + voor + blok + tekst[einde:]
    return tekst.replace('</head>', blok + '</head>', 1)


MAX_BESCHRIJVING = 160


def titel_problemen():
    """Titel en description van alle indexeerbare pagina's (alleen melden)."""
    problemen, titels = [], {}
    for pad in sorted(SITE.rglob('*.html')):
        rel = pad.relative_to(SITE).as_posix()
        if not mag_in_index(rel):
            continue
        tekst = pad.read_text(encoding='utf-8', errors='replace')
        kop = tekst[:tekst.lower().find('</head>')] if '</head>' in tekst.lower() else tekst[:6000]
        t = re.search(r'<title>(.*?)</title>', kop, re.S)
        titel = html.unescape(t.group(1)).strip() if t else ''
        if not titel:
            problemen.append(f'{rel} mist een <title>')
        elif 'oefenlab' not in titel.lower():
            problemen.append(f'{rel}: titel "{titel}" mist "| Oefenlab" (patroon: "Onderwerp – wat je oefent | Oefenlab")')
        if titel:
            titels.setdefault(titel, []).append(rel)
        d = re.search(r'<meta\s+name=["\']description["\']\s+content="([^"]*)"', kop)
        if not d or not d.group(1).strip():
            problemen.append(f'{rel} mist <meta name="description" content="Eén zin over wat de leerling hier oefent.">')
        elif len(html.unescape(d.group(1))) > MAX_BESCHRIJVING:
            problemen.append(f'{rel}: description is {len(html.unescape(d.group(1)))} tekens; maximaal {MAX_BESCHRIJVING} (zoekmachines kappen af)')
    for titel, pagina in titels.items():
        if len(pagina) > 1:
            problemen.append(f'dezelfde titel "{titel}" op ' + ', '.join(pagina))
    return problemen


def main():
    controle = '--check' in sys.argv
    problemen = []
    sitemap_tekst, nieuw = gewenste_sitemap()
    if nieuw:
        problemen += [f'sitemap.xml mist {u}' for u in nieuw]
        if not controle:
            (SITE / 'sitemap.xml').write_text(sitemap_tekst, encoding='utf-8')
    for u in sitemap_urls(sitemap_tekst):
        rel = u[len(ORIGIN):] or 'index.html'
        pad = SITE / rel
        tekst = pad.read_text(encoding='utf-8')
        tags = ontbrekende_kop(rel, tekst)
        if tags:
            problemen.append(f'{rel} mist: ' + ', '.join(t.split(' href')[0] + '>' for t in tags))
            if not controle:
                pad.write_text(voeg_in(tekst, tags), encoding='utf-8')
    titelfouten = titel_problemen()
    problemen += titelfouten
    if controle:
        for p in problemen:
            print('FOUT', p)
        print(f'{len(problemen)} vindbaarheidsprobleem/problemen' if problemen else 'Sitemap, canonicals, titels en descriptions in orde.')
        return 1 if problemen else 0
    for p in titelfouten:
        print('LET OP', p, '(zelf herstellen)')
    print(f'{len(nieuw)} adressen aan de sitemap toegevoegd, {len(problemen) - len(nieuw) - len(titelfouten)} pagina\'s bijgewerkt.')
    return 0


if __name__ == '__main__':
    sys.exit(main())
