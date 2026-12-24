#!/usr/bin/env python3
"""Beperkte HTTP-controle van echte bytes na publicatie, geen browsermatrix."""
import os
import re
import sys
import subprocess
import time
from pathlib import Path
from urllib.parse import quote
from urllib.request import Request, build_opener, HTTPRedirectHandler
from urllib.error import HTTPError, URLError

sys.path.insert(0, str(Path(__file__).resolve().parent))
from http_inhoud import max_bytes, valideer

PADEN = ('', 'robots.txt', 'sitemap.xml', 'versie.json', 'favicon.ico',
         'wiskunde/geodriehoek.html', 'wiskunde/rekenhuis/index.html',
         'scheikunde/stoffenlab.html')

# Besluit JT 22-12-2026 (#1704): de botbescherming van de host geeft soms een wachtpagina
# ("One moment, please...", HTTP 200) in plaats van de site. Dat is geen publicatiefout.
# Wacht dan langer en probeer opnieuw; blijft het een wachtpagina, dan een waarschuwing, geen fout.
# Een echte fout (404, verkeerd type, verkeerde inhoud of commit) blijft een fout.
WACHTPAGINA = re.compile(rb'<title>\s*One moment, please', re.I)
WACHTPAUZES = (5, 10, 20, 30)
FOUTPAUZES = (3, 6)


class GeenRedirect(HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


def open_gecontroleerd(opener, req, timeout=20):
    """Sta hoogstens één exacte HTTPS-301 van www naar het hoofddomein toe."""
    try:
        return opener.open(req, timeout=timeout)
    except HTTPError as exc:
        prefix = 'https://www.jtreinders.nl/'
        if exc.code != 301 or req.get_method() != 'GET' or not req.full_url.startswith(prefix):
            raise
        doel = 'https://jtreinders.nl/' + req.full_url[len(prefix):]
        if exc.headers.get_all('Location') != [doel]:
            raise
        exc.close()
        # Dezelfde opener weigert iedere eventuele volgende doorverwijzing.
        # urllib voegt de oude Host-header aan req toe; construeer die opnieuw.
        headers = {k: v for k, v in req.header_items() if k.lower() in ('cache-control', 'user-agent')}
        return opener.open(Request(doel, headers=headers), timeout=timeout)


def controleer(base='https://jtreinders.nl', local=Path('site'), commit=None):
    """Geeft de paden terug die alleen een wachtpagina van de host gaven."""
    commit = commit or subprocess.check_output(['git', 'rev-parse', 'HEAD'], text=True).strip()
    opener = build_opener(GeenRedirect())
    alleen_wachtpagina = []
    for pad in PADEN:
        url = base.rstrip('/') + '/' + quote(pad, safe='/')
        fouten = wachten = 0
        while True:
            try:
                req = Request(url, headers={'Cache-Control': 'no-cache',
                                            'User-Agent': 'Oefenlab-publicatierooktest/1.0'})
                with open_gecontroleerd(opener, req) as response:
                    data = response.read(max_bytes('/' + pad) + 1)
                    content_type = response.headers.get('Content-Type')
                    status = response.status
                if status == 200 and WACHTPAGINA.search(data[:20000]):
                    if wachten == len(WACHTPAUZES):
                        print(f'Alleen wachtpagina van de host voor /{pad}; niet gecontroleerd.', flush=True)
                        alleen_wachtpagina.append(url)
                        break
                    print(f'Wachtpagina van de host voor /{pad}; opnieuw over {WACHTPAUZES[wachten]} s.', flush=True)
                    time.sleep(WACHTPAUZES[wachten])
                    wachten += 1
                    continue
                if status != 200:
                    raise ValueError('HTTP-status is geen 200')
                inhoud = valideer('/' + pad, content_type, data, local=local, commit=commit)
                if inhoud['ok'] is not True:
                    raise ValueError(inhoud['reden'])
                print(f'OK /{pad}')
                break
            except (HTTPError, URLError, TimeoutError, OSError, ValueError, KeyError) as exc:
                if fouten == len(FOUTPAUZES):
                    raise SystemExit(f'HTTP-rooktest mislukt: {url}: {exc}') from None
                print(f'Poging {fouten + 1}/{len(FOUTPAUZES) + 1} voor /{pad} mislukt: {exc}', flush=True)
                time.sleep(FOUTPAUZES[fouten])
                fouten += 1
    return alleen_wachtpagina


def meld_wachtpagina(urls):
    if not urls:
        return
    tekst = (f'{len(urls)} adres(sen) gaven alleen de wachtpagina van de host (#1704) en zijn niet '
             'gecontroleerd. De upload zelf is wel geslaagd. Controleer later jtreinders.nl/versie.json.')
    print(f'::warning::{tekst}')
    samenvatting = os.environ.get('GITHUB_STEP_SUMMARY')
    if samenvatting:
        with open(samenvatting, 'a', encoding='utf-8') as uit:
            uit.write('## HTTP-rooktest: wachtpagina van de host\n\n' + tekst + '\n\n'
                      + ''.join(f'- {u}\n' for u in urls))


if __name__ == '__main__':
    wachtpagina = []
    for host in ('https://jtreinders.nl', 'https://www.jtreinders.nl'):
        wachtpagina += controleer(host)
    meld_wachtpagina(wachtpagina)
