#!/usr/bin/env python3
"""Beperkte, alleen-lezen HTTP-matrix voor handmatige Actions-diagnose."""
import datetime
import hashlib
import sys
from urllib.parse import urlsplit
import json
import os
import re
from pathlib import Path
import socket
import subprocess
import tempfile

sys.path.insert(0, str(Path(__file__).resolve().parent))
from http_inhoud import max_bytes, valideer

HOSTS = ('jtreinders.nl', 'www.jtreinders.nl')
PATHS = ('/', '/robots.txt', '/sitemap.xml', '/versie.json')
AGENTS = ('Mozilla/5.0 (compatible; Oefenlab-diagnose/1.0)', 'ChatGPT-User',
          'OAI-SearchBot', 'PerplexityBot', 'bingbot')
HEADERS = {'location', 'content-type', 'server', 'date', 'retry-after',
           'x-robots-tag', 'www-authenticate', 'via', 'x-cache', 'cf-ray',
           'cf-mitigated', 'x-denied', 'cache-control', 'content-length'}
CAVEAT = ('Een nagebootste user-agent bewijst geen toegang voor de echte crawler: '
          'crawler-IP, reverse DNS, reputatie en hostingregels kunnen verschillen. '
          'HTTP 401/403/429 toont weigering of limiet, geen bewezen botblokkade. '
          'HTTP 200 sluit een challengepagina niet uit. Geen retries; maximaal '
          '160 startverzoeken, maximaal 3 redirects per verzoek. Geen hostingwijzigingen.')


def classify(code, status):
    if code in (5, 6, 7, 28, 35, 52, 55, 56, 60):
        return 'netwerkfout'
    if code:
        return 'onduidelijk'
    if status in (401, 403, 429):
        return 'HTTP-blokkade/limiet'
    return 'HTTP bereikbaar' if 200 <= status < 300 else 'onduidelijk'


def hops(raw):
    result = []
    for line in raw.splitlines():
        if line.startswith('HTTP/'):
            result.append({'status': line, 'headers': {}})
        elif result and ':' in line:
            key, value = line.split(':', 1)
            if key.lower() in HEADERS:
                result[-1]['headers'].setdefault(key.lower(), []).append(value.strip())
    return result


def request(url, agent, method, family):
    with tempfile.TemporaryDirectory() as tmp:
        head = Path(tmp) / 'headers'
        body = Path(tmp) / 'body'
        timestamp = datetime.datetime.now(datetime.timezone.utc).isoformat()
        cmd = ['curl', '--silent', '--show-error', '--noproxy', '*', f'-{family}',
               '--connect-timeout', '4', '--max-time', '8', '--location',
               '--max-redirs', '3', '--proto', '=https', '--proto-redir', '=https',
               '--user-agent', agent, '--dump-header', str(head), '--output', str(body),
               '--max-filesize', str(max_bytes(url)),
               '--write-out', '%{json}']
        if method == 'HEAD':
            cmd.append('--head')
        run = subprocess.run(cmd + [url], capture_output=True, text=True)
        try:
            meta = json.loads(run.stdout)
        except ValueError:
            meta = {}
        status = int(meta.get('http_code', 0))
        data = body.read_bytes() if method == 'GET' and body.exists() else b''
        title = re.search(r'<title\b[^>]*>(.*?)</title\s*>', data.decode('utf-8', errors='replace'), re.I | re.S)
        inhoud = valideer(urlsplit(url).path, meta.get('content_type'), data, method)
        outcome = classify(run.returncode, status)
        if not run.returncode and status == 200:
            outcome = ('inhoud correct (structuur)' if inhoud['ok'] is True else
                       'inhoudfout' if inhoud['ok'] is False else 'HEAD: inhoud niet getest')
        return dict(timestamp=timestamp, inhoud=inhoud,
                    body_title=title.group(1)[:256] if title else None,
                    body_bytes=len(data) if method == 'GET' else None,
                    body_sha256=hashlib.sha256(data).hexdigest() if method == 'GET' else None,
                    body_prefix=data[:256].decode('utf-8', errors='replace') if method == 'GET' else None,
                    url=url, agent=agent, method=method, family=family,
                    status=status, curl_code=run.returncode, error=run.stderr.strip(),
                    outcome=outcome,
                    content_type=meta.get('content_type'), final_url=meta.get('url_effective'),
                    redirects=meta.get('num_redirects'), remote_ip=meta.get('remote_ip'),
                    seconds=meta.get('time_total'),
                    hops=hops(head.read_text(errors='replace') if head.exists() else ''))


def dns(host):
    result = {}
    for kind in ('A', 'AAAA', 'CNAME'):
        run = subprocess.run(['dig', '+time=2', '+tries=1', '+noall', '+comments',
                              '+answer', host, kind], capture_output=True, text=True)
        result[kind] = dict(code=run.returncode, answer=run.stdout.strip(), error=run.stderr.strip())
    return result


def route(family):
    # UDP connect verstuurt geen pakket; dit controleert alleen een lokale route.
    try:
        with socket.socket(socket.AF_INET if family == 4 else socket.AF_INET6, socket.SOCK_DGRAM) as sock:
            sock.connect(('1.1.1.1' if family == 4 else '2606:4700:4700::1111', 443))
        return {'available': True, 'note': 'Lokale route aanwezig; geen bewijs van internetbereikbaarheid.'}
    except OSError as exc:
        return {'available': False, 'note': f'Geen lokale route: errno {exc.errno}; niet getest, onduidelijk voor hosting.'}


def cell(value):
    return str(value).replace('|', '&#124;').replace('\n', ' ')


def summary(report):
    lines = ['## HTTP- en crawlerdiagnose', '', CAVEAT, '',
             f"Meetmoment: {report['timestamp']} · commit: {report['commit']}", '',
             'HTTP-blokkade/limiet = 401/403/429; netwerkfout = DNS/connectie/TLS/timeout; '
             'onduidelijk = overige status, protocolfout of overgeslagen IP-familie. '
             'Alleen GET met correcte structuur telt als inhoudelijk geslaagd; HEAD bewijst geen body. '
             'Diagnose vergelijkt geen publicatiecommit of lokale bytes; daarvoor is de rooktest.', '']
    for family, info in report['routes'].items():
        lines.append(f"- IPv{family}: {info['note']}")
    lines += ['', '| Host/pad · IP · methode | Gewoon | ChatGPT-User | OAI-SearchBot | PerplexityBot | Bingbot |',
              '|---|---|---|---|---|---|']
    rows = {}
    for r in report['requests']:
        key = (r['url'].removeprefix('https://'), r['family'], r['method'])
        rows.setdefault(key, []).append(f"{r['status'] or '—'} · {r['outcome']} · ↪{r['redirects'] or 0}")
    for (url, family, method), values in rows.items():
        lines.append('| ' + ' | '.join([cell(f'{url} · IPv{family} · {method}'), *map(cell, values)]) + ' |')
    lines += ['', 'Content-type, eerste 256 bodybytes, SHA256, inhoudsvalidatie, redirectketens, geselecteerde headers, curlcodes, remote-IP en fouten staan in het JSON-artifact.', '',
              '### DNS', '']
    for host, records in report['dns'].items():
        for kind, data in records.items():
            lines += [f'**{host} {kind}** (exit {data["code"]})', '```text', data['answer'], data['error'], '```']
    lines += ['', '### Repository en vervolg', '',
              '`site/robots.txt`: User-agent: * met lege Disallow; geen crawlerblokkade. '
              'Geen .htaccess/serverconfiguratie in de repository; Plesk/WAF-regels zijn hiermee niet gecontroleerd. '
              'Bewuste noindex-pagina’s zijn geen HTTP-toegangsblokkade.', '',
              'Bij 403/429: geef Mijndomein meettijd, URL, methode, user-agent, remote-IP en eventuele request-ID uit het artifact; '
              'vraag welke WAF/rate-limitregel in de serverlogs matcht. Bij netwerkfouten: controleer DNS A/AAAA, '
              'IPv6-route en TLS. Ontbrekend IPv6 op de runner vraagt een aparte IPv6-meting, geen hostingwijziging.']
    return '\n'.join(lines) + '\n'


def main():
    report = dict(timestamp=datetime.datetime.now(datetime.timezone.utc).isoformat(),
                  commit=os.environ.get('GITHUB_SHA', 'lokaal'), caveat=CAVEAT,
                  dns={host: dns(host) for host in HOSTS},
                  routes={str(f): route(f) for f in (4, 6)}, requests=[])
    for family in (4, 6):
        if not report['routes'][str(family)]['available']:
            continue
        for host in HOSTS:
            for path in PATHS:
                for method in ('GET', 'HEAD'):
                    for agent in AGENTS:
                        report['requests'].append(request('https://' + host + path, agent, method, family))
    Path('http-diagnose.json').write_text(json.dumps(report, indent=2, ensure_ascii=False) + '\n')
    result = summary(report)
    Path('http-diagnose.md').write_text(result)
    if os.environ.get('GITHUB_STEP_SUMMARY'):
        with open(os.environ['GITHUB_STEP_SUMMARY'], 'a') as stream:
            stream.write(result)
    print('Diagnose voltooid; bereikbaarheid is meetuitkomst, geen publicatievoorwaarde.')


if __name__ == '__main__':
    main()
