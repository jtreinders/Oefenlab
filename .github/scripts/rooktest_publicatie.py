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


def controleer(base='https://jtreinders.nl', local=Path('site'), commit=None):
    commit = commit or subprocess.check_output(['git', 'rev-parse', 'HEAD'], text=True).strip()
    opener = build_opener(GeenRedirect())
    for pad in PADEN:
        url = base.rstrip('/') + '/' + quote(pad, safe='/')
        for poging in range(3):
            try:
                req = Request(url, headers={'Cache-Control': 'no-cache',
                                            'User-Agent': 'Oefenlab-publicatierooktest/1.0'})
                with opener.open(req, timeout=20) as response:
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
                time.sleep((3, 6)[poging])


if __name__ == '__main__':
    for host in ('https://jtreinders.nl', 'https://www.jtreinders.nl'):
        controleer(host)
