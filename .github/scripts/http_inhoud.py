#!/usr/bin/env python3
"""Gedeeld HTTP-inhoudscontract voor diagnose en publicatierooktest."""
import hashlib
import json
import re
from pathlib import Path
from urllib.parse import urlsplit
import xml.etree.ElementTree as ET

MAX_BYTES = 2 * 1024 * 1024
# De sitehashes groeien mee met de site; sluit aan bij de SFTP-manifestlimiet.
MAX_MANIFEST_BYTES = 5 * 1024 * 1024
TYPES = {'/': {'text/html'}, '/robots.txt': {'text/plain'},
         '/sitemap.xml': {'text/xml', 'application/xml'},
         '/versie.json': {'application/json'}}
NS = '{http://www.sitemaps.org/schemas/sitemap/0.9}'


def fragment(text, lengte=160):
    """Kort, veilig uittreksel voor een foutmelding: titel en begin van de pagina, op één regel."""
    titel = re.search(r'<title\b[^>]*>([^<]*)</title\s*>', text, re.I)
    kaal = re.sub(r'\s+', ' ', re.sub(r'[^\x20-\x7e\u00a0-\uffff]', ' ', text)).strip()
    return f"titel {titel.group(1).strip()[:80]!r}; begin {kaal[:lengte]!r}" if titel else f"begin {kaal[:lengte]!r}"


def max_bytes(pad):
    """Alleen versie.json krijgt een ruimere, nog steeds begrensde body."""
    return MAX_MANIFEST_BYTES if urlsplit(pad).path == '/versie.json' else MAX_BYTES


def valideer(pad, content_type, data, method='GET', local=None, commit=None):
    """HEAD kan alleen headers bewijzen; local/commit vereisen publicatiegelijkheid."""
    pad = urlsplit(pad).path or '/'
    mime = (content_type or '').split(';')[0].strip().lower()
    try:
        expected_types = TYPES.get(pad, {'text/html'} if pad.endswith('.html') else None)
        if expected_types and mime not in expected_types:
            raise ValueError(f'Content-Type {mime!r}; verwacht {sorted(expected_types)}')
        if method == 'HEAD':
            return {'ok': None, 'reden': 'HEAD: type passend; inhoud niet getest'}
        if not data or len(data) > max_bytes(pad):
            raise ValueError('Lege of te grote body')
        text = data.decode('utf-8-sig') if expected_types else ''
        if expected_types and re.search(r'<\s*(?:!doctype\s+html|html|script|body)\b', text, re.I) and mime != 'text/html':
            raise ValueError('HTML ontvangen voor machinebestand')
        if mime == 'text/html' and expected_types:
            if not re.search(r'<html\b', text, re.I) or not re.search(r'<title\b[^>]*>[^<]+</title\s*>', text, re.I):
                raise ValueError(f'Geen HTML-document met titel ({len(data)} bytes; {fragment(text)})')
            ontbreekt = [m for m in ('Oefenlab', 'homepage.js', 'onderdelen.js') if m not in text]
            if pad == '/' and ontbreekt:
                # Toon wat de server stuurde: zo is een tijdelijke fout- of parkeerpagina van de host te herkennen.
                raise ValueError(f'Geen herkenbare Oefenlab-homepage (mist {", ".join(ontbreekt)}; {len(data)} bytes; {fragment(text)})')
        elif pad == '/robots.txt':
            directives = []
            for line in text.splitlines():
                line = line.split('#', 1)[0].strip()
                if not line:
                    continue
                key, sep, value = line.partition(':')
                if not sep or not re.fullmatch(r'[A-Za-z-]+', key):
                    raise ValueError('Ongeldige robotsregel')
                directives.append((key.lower(), value.strip()))
            if not any(k == 'user-agent' and v for k, v in directives):
                raise ValueError('Robots mist User-agent')
            if not any(k in ('allow', 'disallow') for k, _ in directives):
                raise ValueError('Robots mist Allow/Disallow')
        elif pad == '/sitemap.xml':
            root = ET.fromstring(text)
            child = {'urlset': 'url', 'sitemapindex': 'sitemap'}.get(root.tag.removeprefix(NS))
            if not child or root.tag not in (NS + 'urlset', NS + 'sitemapindex') or not len(root):
                raise ValueError('Geen sitemapstructuur met namespace en locaties')
            for entry in root:
                loc = entry.find(NS + 'loc')
                if entry.tag != NS + child or loc is None or not loc.text or urlsplit(loc.text).scheme not in ('https', 'http') or not urlsplit(loc.text).netloc:
                    raise ValueError('Ongeldige sitemaplocatie')
        elif pad == '/versie.json':
            versie = json.loads(text)
            if (not isinstance(versie, dict) or not isinstance(versie.get('commit'), str)
                    or not re.fullmatch('[0-9a-f]{40}', versie['commit'])):
                raise ValueError('Manifest mist volledige commit-SHA')
            hashes = versie.get('sha256')
            if not isinstance(hashes, dict) or not hashes or 'index.html' not in hashes:
                raise ValueError('Manifest mist sitehashes')
            if any(not isinstance(k, str) or not isinstance(v, str) or not re.fullmatch('[0-9a-f]{64}', v) for k, v in hashes.items()):
                raise ValueError('Ongeldige SHA256 in manifest')
            if commit and versie['commit'] != commit:
                raise ValueError('Onverwachte live commit')
            if local is not None:
                expected = {p.relative_to(local).as_posix(): hashlib.sha256(p.read_bytes()).hexdigest()
                            for p in Path(local).rglob('*') if p.is_file() and p.relative_to(local).as_posix() != 'versie.json'}
                if hashes != expected:
                    raise ValueError('Manifesthashes wijken af van volledige lokale site')
        if local is not None and pad != '/versie.json':
            if data != (Path(local) / ('index.html' if pad == '/' else pad.lstrip('/'))).read_bytes():
                raise ValueError('HTTP-bytes wijken af van lokale publicatie')
        return {'ok': True, 'reden': 'Structuur geldig' + ('; publicatie komt overeen' if local is not None else '; publicatieherkomst niet bewezen')}
    except (ValueError, UnicodeError, ET.ParseError, OSError) as exc:
        return {'ok': False, 'reden': str(exc)}
