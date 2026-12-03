"""Behoud lesinhoud en sluit de gebouwde reeks aan op de bestaande site."""
import re
from html import escape, unescape


def zonder_donkere_media(tekst):
    patroon = re.compile(r'@media\s*\(prefers-color-scheme:\s*dark\)\s*\{')
    while match := patroon.search(tekst):
        diepte, einde = 1, match.end()
        while diepte and einde < len(tekst):
            diepte += (tekst[einde] == '{') - (tekst[einde] == '}')
            einde += 1
        if diepte:
            raise ValueError('Onvolledig donker CSS-blok')
        tekst = tekst[:match.start()] + tekst[einde:]
    return tekst


VISIE = '<script src="../../gedeeld/onderwijsvisie.js" defer></script>\n'


def maak_site(html):
    # Het script van de onderwijsvisie komt als laatste in de head (zoals op de site).
    html = html.replace(VISIE, '')
    html = re.sub(r'@font-face\s*\{[^}]*\}', '', html)
    html = zonder_donkere_media(html)
    html = html.replace('<body>', '<body data-vak="wiskunde">')
    html = html.replace('Alle onderdelen', 'Vergelijkingen: overzicht')
    titel = unescape(re.search(r'<title>(.*?)</title>', html).group(1))
    omschrijving = {
        'Vergelijkingen · Oplossen met grafieken': 'Los vergelijkingen op met tabellen en grafieken. Teken lijnen en zoek het snijpunt.',
        'Vergelijkingen · Inklemmen': 'Los vergelijkingen op door getallen uit te proberen en de oplossing steeds verder in te klemmen.',
        'Vergelijkingen · Formules en lijnen': 'Oefen formules bij grafieken en tabellen, het begingetal, het stijggetal en lineaire formules.',
        'Vergelijkingen oplossen': 'Los vergelijkingen op met grafieken, inklemmen en de balansmethode. Met een leerpad, vrij proberen op de balans en uitleg.',
    }.get(titel, 'Oefen stap voor stap met ' + titel.replace('Vergelijkingen · ', '').lower() + '.')
    html = html.replace('</head>', '<meta name="description" content="' + escape(omschrijving, quote=True) + '">\n</head>')
    if 'gedeeld/oefenlab.css' not in html:
        html = html.replace('<style>', '<link rel="stylesheet" href="../../gedeeld/oefenlab.css">\n<style>', 1)
    html = html.replace('</head>', '''<style>
:root{--paper:var(--ol-bg);--panel:var(--ol-surface);--ink:var(--ol-ink);--muted:var(--ol-soft);--line:var(--ol-line);--pen:var(--vak);--good:var(--ol-good);--bad:var(--ol-bad);--ui:var(--ol-font);color-scheme:light}
</style>
</head>''')
    html = html.replace('</body>', '<script src="../../gedeeld/uitleg-animatie.js"></script>\n<script src="../../terug.js" defer></script>\n</body>')
    if titel == 'Vergelijkingen · Formules en lijnen':
        html = re.sub(r'</title>\n?', lambda m: m.group(0) + '<link rel="canonical" href="https://jtreinders.nl/wiskunde/vergelijkingen/lijnen.html">\n', html, count=1)
    if titel == 'Vergelijkingen oplossen':
        html = html.replace('</head>', '  <link rel="canonical" href="https://jtreinders.nl/wiskunde/vergelijkingen/index.html">\n</head>')
    html = html.replace('</head>', VISIE + '</head>', 1)
    return html
