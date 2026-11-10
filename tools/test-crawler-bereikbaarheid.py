#!/usr/bin/env python3
"""Externe GET-audit (Python 3 + curl + node). Geen browser, geen publicatie.

Standaard respecteert curl de omgevingsproxy. --direct alleen op een externe
machine met directe IPv4/IPv6-egress: forceert de bestemming, niet de proxy.
JSON bevat ruwe headers, DNS-antwoorden, curlcodes en HTML-signalen.
"""
import argparse
import concurrent.futures
import datetime
import hashlib
from html.parser import HTMLParser
import json
import os
from pathlib import Path
import subprocess
import tempfile
from urllib.parse import urljoin, urlsplit, unquote
from urllib.robotparser import RobotFileParser
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
ORIGIN = 'https://jtreinders.nl/'
BOTS = ['Googlebot', 'bingbot', 'OAI-SearchBot']

class Page(HTMLParser):
    def __init__(self, html):
        super().__init__()
        self.links, self.canonical, self.robots, self.refresh = [], [], {}, []
        self.feed(html)

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == 'a' and a.get('href'):
            self.links.append(a['href'])
        if tag == 'link' and 'canonical' in a.get('rel', '').lower().split():
            self.canonical.append(a.get('href'))
        if tag == 'meta':
            name = a.get('name', '').lower()
            if name in ['robots', 'googlebot', 'bingbot', 'oai-searchbot']:
                self.robots[name] = a.get('content', '')
            if a.get('http-equiv', '').lower() == 'refresh':
                self.refresh.append(a.get('content'))


def catalog():
    # Lees de echte JS-data; geen regex die uitgecommentarieerde voorbeelden meeneemt.
    js = "const fs=require('fs'),vm=require('vm');let c={window:{}};vm.runInNewContext(fs.readFileSync(process.argv[1],'utf8'),c);console.log(JSON.stringify(c.window.ONDERDELEN));"
    return json.loads(subprocess.check_output(['node', '-e', js, str(ROOT/'site/onderdelen.js')], text=True))


def diagnose(code, status, headers):
    if code:
        return {5:'PROXY_DNS',6:'DNS',7:'VERBINDING',28:'TIMEOUT',35:'TLS_HANDSHAKE',
                47:'REDIRECTLUS',60:'TLS_CERTIFICAAT'}.get(code, 'CURL_FOUT')
    if 'x-denied' in headers.lower():
        return 'PROXY_WEIGERING'
    if status in [401, 403, 429]:
        return 'TOEGANG_OF_LIMIET_GEEN_BEWIJS_BOTBLOKKADE'
    if status >= 500:
        return 'SERVER_OF_PROXY_FOUT'
    if status == 404:
        return 'ONTBREEKT'
    if status >= 300:
        return 'HTTP_AFWIJKING'
    return 'OK'


def get(url, ua='Oefenlab-external-audit/1.0', family=None, direct=False):
    with tempfile.TemporaryDirectory() as tmp:
        body, head = Path(tmp)/'body', Path(tmp)/'head'
        cmd = ['curl', '--silent', '--show-error', '--connect-timeout', '8', '--max-time', '25',
               '--location', '--max-redirs', '5', '--user-agent', ua, '--dump-header', str(head),
               '--output', str(body), '--write-out', '%{json}']
        if direct:
            cmd += ['--noproxy', '*']
        if family:
            cmd += ['-'+str(family)]
        r = subprocess.run(cmd+[url], capture_output=True, text=True)
        try:
            meta = json.loads(r.stdout)
        except ValueError:
            meta = {}
        raw = body.read_bytes() if body.exists() else b''
        headers = head.read_text(errors='replace') if head.exists() else ''
        status = int(meta.get('http_code', 0))
        result = dict(url=url, user_agent=ua, family=family, direct=direct,
                      curl_code=r.returncode, error=r.stderr.strip(), status=status, body_excerpt=raw[:1000].decode('utf-8', errors='replace') if status >= 400 else '',
                      final_url=meta.get('url_effective'), remote_ip=meta.get('remote_ip'),
                      total=meta.get('time_total'), connect=meta.get('time_connect'),
                      tls=meta.get('time_appconnect'), ssl_verify_result=meta.get('ssl_verify_result'),
                      redirects=meta.get('num_redirects'),
                      headers=headers, sha256=hashlib.sha256(raw).hexdigest(), bytes=len(raw),
                      diagnosis=diagnose(r.returncode, status, headers))
        if 'text/html' in meta.get('content_type', ''):
            result['html'] = vars(Page(raw.decode('utf-8', errors='replace')))
            # Beperk resultaat tot eigen parserdata.
            result['html'] = {k:result['html'][k] for k in ['links','canonical','robots','refresh']}
        return result, raw


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument('--direct', action='store_true')
    ap.add_argument('--output', type=Path, required=True)
    ap.add_argument('--url', action='append', help='Beperk HTTP-metingen tot deze URL (herhaalbaar)')
    ap.add_argument('--workers', type=int, choices=range(1,5), default=1, help='Standaard serieel om belasting te beperken')
    args = ap.parse_args()
    labs = catalog()
    paths = {x['bestand'] for x in labs}
    paths.update(v['bestand'] for x in labs for v in x.get('varianten', []))
    urls = {ORIGIN+p for p in paths}
    urls.update(n.text for n in ET.parse(ROOT/'site/sitemap.xml').iter('{http://www.sitemaps.org/schemas/sitemap/0.9}loc'))
    urls.update([ORIGIN, ORIGIN+'robots.txt', ORIGIN+'sitemap.xml', ORIGIN+'versie.json',
                 ORIGIN+'bestaat-niet-crawler-audit.html', ORIGIN+'index.html',
                 'http://jtreinders.nl/', 'http://www.jtreinders.nl/', 'https://www.jtreinders.nl/'])
    report = dict(timestamp=datetime.datetime.now(datetime.timezone.utc).isoformat(),
                  commit=subprocess.check_output(['git','rev-parse','HEAD'],cwd=ROOT,text=True).strip(),
                  proxy_present=any(os.environ.get(k) for k in ['HTTPS_PROXY','https_proxy','ALL_PROXY']),
                  direct=args.direct, robots_policy_source='robots.txt opgehaald met audit-user-agent; bot-specifieke ophaalstatus staat bij requests',
                  worktree_modified=bool(subprocess.check_output(['git','status','--porcelain'],cwd=ROOT,text=True)), caveat='Botnamen simuleren geen echte crawler-IP. Proxytests bewijzen geen origin-IPv4/IPv6 of origin-certificaat.', dns=[], requests=[], local=[])
    for host in ['jtreinders.nl', 'www.jtreinders.nl']:
        for typ in ['A','AAAA','CNAME','NS','CAA']:
            result, raw = get(f'https://dns.google/resolve?name={host}&type={typ}')
            try:
                data = json.loads(raw)
            except ValueError:
                data = {'error':result}
            report['dns'].append(dict(host=host,type=typ,data=data))
    robots_result, raw = get(ORIGIN+'robots.txt', direct=args.direct)
    robots = RobotFileParser()
    robots.parse(raw.decode(errors='replace').splitlines())
    report['robots_status'] = robots_result['status']
    pages = {p.relative_to(ROOT/'site').as_posix():Page(p.read_text()) for p in (ROOT/'site').rglob('*.html')}
    for path, page in pages.items():
        broken = []
        for href in page.links:
            u = urlsplit(urljoin(ORIGIN+path, href))
            if u.netloc != 'jtreinders.nl':
                continue
            target = ROOT/'site'/unquote(u.path.lstrip('/'))
            if target.is_dir():
                target /= 'index.html'
            if not target.is_file():
                broken.append(href)
        report['local'].append(dict(path=path, canonical=page.canonical,robots=page.robots,
                                    refresh=page.refresh, links=len(page.links),broken=broken,
                                    catalog=any(urlsplit(p).path.rstrip('/') == path.removesuffix('index.html').rstrip('/') or urlsplit(p).path == path for p in paths)))
    # Alle labs en sitemapdoelen voor alle drie botnamen; standaard serieel.
    jobs = [(url,ua,family) for url in sorted(args.url or urls) for ua in BOTS
            for family in ([4,6] if args.direct else [None])]
    def run(job):
        url,ua,family = job
        result,_ = get(url,ua,family,args.direct)
        result['issues'] = []
        final_headers = result['headers'].strip().split('\n\n')[-1]
        result['x_robots_tag'] = [line.split(':',1)[1].strip() for line in final_headers.splitlines() if line.lower().startswith('x-robots-tag:')]
        if any('noindex' in v.lower() for v in result['x_robots_tag']):
            result['issues'].append('HTTP_NOINDEX_CONTROLEER_BEDOELING')
        if (result['total'] or 0) > 5:
            result['issues'].append('TRAAG_MEER_DAN_5_SECONDEN')
        if 'bestaat-niet-' in url and result['status'] != 404:
            result['issues'].append('VERWACHTE_404_ONTBREEKT')
        html = result.get('html', {})
        if 'bestaat-niet-' not in url and result['status'] == 200:
            if html.get('refresh'):
                result['issues'].append('HTML_REDIRECT')
            if any('noindex' in v.lower() for k,v in html.get('robots',{}).items() if k in ['robots', ua.lower()]):
                result['issues'].append('NOINDEX_CONTROLEER_BEDOELING')
        result['robots_allowed'] = robots.can_fetch(ua,url) if robots_result['status']==200 else None
        return result
    with concurrent.futures.ThreadPoolExecutor(max_workers=args.workers) as pool:
        report['requests'] = list(pool.map(run,jobs))
    args.output.parent.mkdir(parents=True,exist_ok=True)
    errors = [r for r in report['requests'] if (r['diagnosis']!='OK' and 'bestaat-niet-' not in r['url']) or 'VERWACHTE_404_ONTBREEKT' in r['issues'] or r['robots_allowed'] is False]
    report['summary'] = dict(http_failures=len(errors), broken_local_links=sum(len(p['broken']) for p in report['local']))
    args.output.write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n')
    print(f'{len(report["requests"])} GET-metingen; {len(errors)} afwijkingen; bewijs: {args.output}')
    return 1 if errors or report['summary']['broken_local_links'] else 0

if __name__ == '__main__':
    raise SystemExit(main())
