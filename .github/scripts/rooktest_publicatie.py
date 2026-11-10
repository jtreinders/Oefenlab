#!/usr/bin/env python3
"""Beperkte HTTP-controle van echte bytes na publicatie, geen browsermatrix."""
import hashlib
import json
import subprocess
import time
from pathlib import Path
from urllib.parse import quote
from urllib.request import Request, build_opener, HTTPRedirectHandler
from urllib.error import HTTPError, URLError

PADEN = ('', 'sitemap.xml', 'versie.json', 'favicon.ico',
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
                    data = response.read()
                    if response.status != 200:
                        raise ValueError('HTTP-status is geen 200')
                if pad == 'versie.json':
                    versie = json.loads(data)
                    if versie['commit'] != commit:
                        raise ValueError('Onverwachte live commit')
                    # Manifest moet ook bij lokale site horen.
                    for route in PADEN:
                        if route == 'versie.json':
                            continue
                        naam = route or 'index.html'
                        if versie['sha256'][naam] != hashlib.sha256((local / naam).read_bytes()).hexdigest():
                            raise ValueError('Manifesthash wijkt af')
                elif data != (local / (pad or 'index.html')).read_bytes():
                    raise ValueError('HTTP-bytes wijken af')
                print(f'OK /{pad}')
                break
            except (HTTPError, URLError, TimeoutError, OSError, ValueError, KeyError):
                if poging == 2:
                    raise SystemExit(f'HTTP-rooktest mislukt: /{pad}') from None
                time.sleep((3, 6)[poging])


if __name__ == '__main__':
    controleer()
