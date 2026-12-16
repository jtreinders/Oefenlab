#!/usr/bin/env python3
"""Beperkte HTTP-controle van echte bytes na publicatie, geen browsermatrix."""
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
    commit = commit or subprocess.check_output(['git', 'rev-parse', 'HEAD'], text=True).strip()
    opener = build_opener(GeenRedirect())
    for pad in PADEN:
        url = base.rstrip('/') + '/' + quote(pad, safe='/')
        for poging in range(3):
            try:
                req = Request(url, headers={'Cache-Control': 'no-cache',
                                            'User-Agent': 'Oefenlab-publicatierooktest/1.0'})
                with open_gecontroleerd(opener, req) as response:
                    data = response.read(max_bytes('/' + pad) + 1)
                    content_type = response.headers.get('Content-Type')
                    if response.status != 200:
                        raise ValueError('HTTP-status is geen 200')
                inhoud = valideer('/' + pad, content_type, data, local=local, commit=commit)
                if inhoud['ok'] is not True:
                    raise ValueError(inhoud['reden'])
                print(f'OK /{pad}')
                break
            except (HTTPError, URLError, TimeoutError, OSError, ValueError, KeyError) as exc:
                if poging == 2:
                    raise SystemExit(f'HTTP-rooktest mislukt: {url}: {exc}') from None
                print(f'Poging {poging + 1}/3 voor /{pad} mislukt: {exc}', flush=True)
                time.sleep((3, 6)[poging])


if __name__ == '__main__':
    for host in ('https://jtreinders.nl', 'https://www.jtreinders.nl'):
        controleer(host)
