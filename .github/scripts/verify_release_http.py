#!/usr/bin/env python3
"""Controleer echte HTTP-bytes; geen vertrouwen op publieke manifestclaims."""
import hashlib
from urllib.parse import quote, urlsplit
from urllib.request import Request, build_opener, HTTPRedirectHandler


class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


def verify(base_url, hashes, opener=None):
    """Alle opgegeven publieke paden moeten 200 en exact dezelfde bytes geven.

    Aanroeper selecteert de volledige publieke releaselijst (inclusief manifest),
    geen verborgen/providerbestanden. Niet automatisch aangeroepen door workflows.
    Redirects en onvolledige lijsten leveren geen stilzwijgend groen resultaat.
    """
    parsed = urlsplit(base_url)
    if (parsed.scheme not in ('http', 'https') or not parsed.netloc or parsed.username or
            parsed.password or parsed.query or parsed.fragment or parsed.path not in ('', '/')):
        raise ValueError('Ongeldige verificatiebasis')
    if parsed.scheme != 'https' and parsed.hostname != '127.0.0.1':
        raise ValueError('TLS verplicht behalve lokale testserver')
    if not hashes or 'index.html' not in hashes:
        raise ValueError('Verificatielijst mist index.html')
    opener = opener or build_opener(NoRedirect())
    results = []
    for path, expected in sorted(hashes.items()):
        if (not path or path.startswith('/') or '\\' in path or '\x00' in path or
                any(part in ('', '.', '..') for part in path.split('/'))):
            raise ValueError('Ongeldig verificatiepad')
        url = base_url.rstrip('/') + '/' + quote(path, safe='/')
        request = Request(url, headers={'Cache-Control': 'no-cache',
                                      'User-Agent': 'Oefenlab-release-verificatie/1.0'})
        with opener.open(request, timeout=30) as response:
            if response.status != 200 or response.url != url:
                raise ValueError('HTTP-status of eind-URL wijkt af')
            h = hashlib.sha256()
            while chunk := response.read(1024 * 1024):
                h.update(chunk)
            if h.hexdigest() != expected:
                raise ValueError('Live responsebytes wijken af')
            results.append({'path': path, 'status': 200, 'sha256': h.hexdigest()})
    return results
