#!/usr/bin/env python3
"""Bouwt de negen kleine grammaticalabs (één onderwerp per pagina) uit index.html van het onderdeel Grammatica: alles.

    python3 bronnen/grammaticalab/bouw/bouw_deellabs.py           # schrijft de pagina's
    python3 bronnen/grammaticalab/bouw/bouw_deellabs.py --check   # controleert of ze actueel zijn

Een deellab is dezelfde app (app.js, uitleg.js, zinnen-*.js) met <body data-onderwerp="...">.
Pas dus index.html of app.js aan, en bouw daarna opnieuw. De pagina's zelf niet met de hand wijzigen.
"""
import sys
from pathlib import Path

MAP = Path(__file__).resolve().parents[3] / 'site' / 'nederlands' / 'grammaticalab'
sys.path.insert(0, str(Path(__file__).resolve().parents[3] / 'tools'))
from over_onderdeel import voeg_toe as over_onderdeel   # blok 'Over dit onderdeel' per deellab

# id, bestandsnaam, titel, groep, ondertitel, beschrijving (ook voor zoekmachines)
DEELLABS = [
    ('zn', 'zelfstandig-naamwoord', 'Zelfstandig naamwoord', 'Woordsoorten', 'woordsoort',
     'Oefen het zelfstandig naamwoord: klik de zelfstandige naamwoorden aan in echte zinnen, met uitleg en hints op drie niveaus.'),
    ('lw', 'lidwoord', 'Lidwoord', 'Woordsoorten', 'woordsoort',
     'Oefen het lidwoord: klik de lidwoorden aan in echte zinnen, met uitleg en hints op drie niveaus.'),
    ('bn', 'bijvoeglijk-naamwoord', 'Bijvoeglijk naamwoord', 'Woordsoorten', 'woordsoort',
     'Oefen het bijvoeglijk naamwoord: klik de bijvoeglijke naamwoorden aan in echte zinnen, met uitleg en hints op drie niveaus.'),
    ('vn', 'voornaamwoord', 'Voornaamwoord', 'Woordsoorten', 'woordsoort',
     'Oefen het voornaamwoord: klik de voornaamwoorden aan in echte zinnen en zie welke soort het is, met uitleg en hints op drie niveaus.'),
    ('ww', 'werkwoord', 'Werkwoord', 'Woordsoorten', 'woordsoort',
     'Oefen het werkwoord: klik alle werkwoorden aan in echte zinnen, ook de werkwoorden achteraan, met uitleg en hints op drie niveaus.'),
    ('vz', 'voorzetsel', 'Voorzetsel', 'Woordsoorten', 'woordsoort',
     'Oefen het voorzetsel: klik de voorzetsels aan in echte zinnen, zoals in, op, naar en met, met uitleg en hints op drie niveaus.'),
    ('tw', 'telwoord', 'Telwoord', 'Woordsoorten', 'woordsoort',
     'Oefen het telwoord: klik de telwoorden aan in echte zinnen, zoals twee, veel en eerste, en zie welke soort het is. Leerjaar 2.'),
    ('vg', 'voegwoord', 'Voegwoord', 'Woordsoorten', 'woordsoort',
     'Oefen het voegwoord: klik de voegwoorden aan in echte zinnen, zoals en, of, maar en dan. Leerjaar 2.'),
    ('pv', 'persoonsvorm', 'Persoonsvorm', 'Zinsdelen', 'zinsdeel',
     'Oefen de persoonsvorm: zoek de persoonsvorm in echte zinnen met de tijdproef, met uitleg en hints op drie niveaus.'),
    ('wg', 'werkwoordelijk-gezegde', 'Werkwoordelijk gezegde', 'Zinsdelen', 'zinsdeel',
     'Oefen het werkwoordelijk gezegde: klik alle werkwoorden van het gezegde aan in echte zinnen, stap voor stap op drie niveaus.'),
    ('og', 'onderwerp', 'Onderwerp', 'Zinsdelen', 'zinsdeel',
     'Oefen het onderwerp: zoek het onderwerp in echte zinnen met de vraag wie of wat, stap voor stap op drie niveaus.'),
    ('lv', 'lijdend-voorwerp', 'Lijdend voorwerp', 'Zinsdelen', 'zinsdeel',
     'Oefen het lijdend voorwerp: zoek het lijdend voorwerp in echte zinnen, stap voor stap op drie niveaus.'),
    ('mv', 'meewerkend-voorwerp', 'Meewerkend voorwerp', 'Zinsdelen', 'zinsdeel',
     'Oefen het meewerkend voorwerp: zoek het meewerkend voorwerp in echte zinnen, stap voor stap op drie niveaus.'),
]

# Grammatica van leerjaar 2: losse taallabs met eigen zinnen in nederlands/spelling/ (gebouwd met bronnen/taallab/bouw.py).
# Het Grammaticalab heeft alleen enkelvoudige zinnen; deze onderdelen staan daarom niet in de zinnenbank, maar wel in de navigatie.
LEERJAAR2 = [
    ('Woordsoorten', [('soorten-werkwoorden', 'Soorten werkwoorden'), ('aanwijzend-vragend', 'Aanwijzend en vragend voornaamwoord'),
                      ('betrekkelijk-voornaamwoord', 'Betrekkelijk voornaamwoord')]),
    ('Zinsdelen en zinnen', [('naamwoordelijk-gezegde', 'Naamwoordelijk gezegde'), ('bijvoeglijke-bepaling', 'Bijvoeglijke bepaling'),
                             ('samengestelde-zin', 'Samengestelde zin'), ('bijvoeglijke-bijzin', 'Bijvoeglijke bijzin'),
                             ('zinsdeelzinnen', 'Zinsdeelzinnen')]),
]


def leerjaar2_groepen():
    return ''.join(f'<div><h3>{groep}</h3><ul>' + ''.join(f'<li><a href="../spelling/{b}.html">{t}</a></li>' for b, t in items) + '</ul></div>'
                   for groep, items in LEERJAAR2)


# Dit blok staat met de hand in index.html (Grammatica: alles); bouw_deellabs.py controleert dat het er precies zo staat.
NAV_INDEX = ('  <nav class="card andere" aria-label="Grammatica van leerjaar 2">\n'
             '    <h2>Meer grammatica: leerjaar 2</h2>\n'
             '    <p><a href="../spelling/index.html?onderdeel=context">Grammatica in context</a> · ontleed, verbeter en bouw zinnen over school en dagelijkse situaties.</p>\n'
             '    <p>Deze onderdelen zijn losse labs met eigen zinnen, ook samengestelde zinnen.</p>\n'
             f'    <div class="anderegrid">{leerjaar2_groepen()}</div>\n'
             '  </nav>\n\n')


def vervang(tekst, oud, nieuw):
    if tekst.count(oud) != 1:
        sys.exit(f'bouw_deellabs: verwacht precies één keer in index.html: {oud!r}')
    return tekst.replace(oud, nieuw)


def maak(basis, lab):
    oid, _, titel, _, soort, beschrijving = lab
    t = basis
    t = vervang(t, '<title>Grammatica: alles – Nederlands | Oefenlab</title>', f'<title>{titel} – Nederlands | Oefenlab</title>')
    t = vervang(t, 'href="https://jtreinders.nl/nederlands/grammaticalab/index.html">', f'href="https://jtreinders.nl/nederlands/grammaticalab/{lab[1]}.html">')
    start = t.index('<meta name="description" content="')
    einde = t.index('">', start)
    t = t[:start] + f'<meta name="description" content="{beschrijving}' + t[einde:]
    # Zo leer je dit hoort bij Grammatica: alles; de kleine labs hebben geen eigen planning (besluit JT 01-12-2026).
    t = vervang(t, '    <a class="leren-link" href="../../leren/index.html?lab=grammaticalab">Zo leer je dit</a>\n', '')
    t = vervang(t, '/meer-oefenen.js" data-na=".layout" defer>', f'/meer-oefenen.js" data-na=".layout" data-lab="grammaticalab" data-ld="{oid}" defer>')
    t = vervang(t, '<body data-vak="nederlands">', f'<body data-vak="nederlands" data-onderwerp="{oid}">')
    t = vervang(t, '<h1 class="logo">Grammatica: alles <small>woordsoorten en zinsdelen</small></h1>',
                f'<h1 class="logo">{titel} <small>Grammatica · {soort}</small></h1>')
    groepen = []
    for groep in ('Woordsoorten', 'Zinsdelen'):
        items = ''.join(
            f'<li><a href="{naam}.html"{" aria-current=\"page\"" if i == oid else ""}>{tt}</a></li>'
            for i, naam, tt, g, _, _ in DEELLABS if g == groep)
        groepen.append(f'<div><h3>{groep}</h3><ul>{items}</ul></div>')
    nav = ('  <nav class="card andere" aria-label="Andere onderdelen van de grammatica">\n'
           '    <h2>Ander onderdeel oefenen</h2>\n'
           f'    <div class="anderegrid">{"".join(groepen)}</div>\n'
           '    <h2>Meer grammatica: leerjaar 2</h2>\n'
           f'    <div class="anderegrid">{leerjaar2_groepen()}</div>\n'
           '    <p><a href="index.html">Alle onderwerpen: Grammatica: alles →</a></p>\n'
           '  </nav>\n\n')
    t = vervang(t, NAV_INDEX, nav)
    t = vervang(t, '<p><b>Opbouw.</b>',
                f'<p><b>Dit is een klein lab.</b> Het is hetzelfde als <a href="index.html">Grammatica: alles</a>, maar met alleen het onderwerp <i>{titel.lower()}</i>. De voortgang telt in beide mee.</p>\n    <p><b>Opbouw.</b>')
    kop = '<!-- Gebouwd door bronnen/grammaticalab/bouw/bouw_deellabs.py uit index.html. Niet met de hand aanpassen. -->'
    return vervang(t, '<!DOCTYPE html>\n', '<!DOCTYPE html>\n' + kop + '\n')


def main():
    check = '--check' in sys.argv
    basis = (MAP / 'index.html').read_text(encoding='utf-8')
    fout = 0
    for lab in DEELLABS:
        pad = MAP / f'{lab[1]}.html'
        nieuw = over_onderdeel(f'nederlands/grammaticalab/{lab[1]}.html', maak(basis, lab))
        if check:
            if not pad.exists() or pad.read_text(encoding='utf-8') != nieuw:
                print(f'niet actueel: {pad.name}')
                fout += 1
        else:
            pad.write_text(nieuw, encoding='utf-8')
            print(f'geschreven: {pad.name}')
    if check:
        print('Deellabs actueel.' if not fout else 'Draai bouw_deellabs.py opnieuw.')
    sys.exit(1 if fout else 0)


if __name__ == '__main__':
    main()
