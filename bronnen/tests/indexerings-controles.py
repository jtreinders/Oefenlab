"""Gerichte GSC-regressies; --live toont HTTP-bewijs zonder lokale aannames over publicatie."""
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit, unquote
import concurrent.futures
import json
import re
import subprocess
import sys
import urllib.request
import urllib.error
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[2]
SITE = ROOT / 'site'
ORIGIN = 'https://jtreinders.nl/'
PAGES = ['wiskunde/geodriehoek.html', 'natuurkunde/reflections-kleur.html',
         'natuurkunde/krachten/index.html', 'wiskunde/rekenhuis/index.html',
         'aardrijkskunde/boerenlab-sahel.html', 'wiskunde/vergelijkingen/lijnen.html']

class Links(HTMLParser):
    def __init__(self, text):
        super().__init__()
        self.hrefs, self.canonicals = [], []
        self.feed(text)
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if 'href' in a:
            self.hrefs.append(a['href'])
        if tag == 'link' and a.get('rel') == 'canonical':
            self.canonicals.append(a.get('href'))

def valid_href(href):
    # Data-SVG bevat bewust tekens die in navigatie-URL's fout zouden zijn.
    if href is None or href.startswith(('data:', 'mailto:')):
        return True
    return not re.search(r'''[<>"'`]|\$\d|stroke\s*=''', unquote(href), re.I)

for href in ['>', '/%3E', ';$1stroke=', '/;%241stroke=', 'https://www.jtreinders.nl/>']:
    assert not valid_href(href), href
assert valid_href('lijnen.html#teken') and valid_href('?tuinproef=1')
for p in SITE.rglob('*.html'):
    text = p.read_text()
    # Werkelijke data voor JavaScript-navigatie in het vergelijkingenleerpad.
    for data in re.findall(r'var (?:SITE|PAGES)=(\[.*?\]);', text):
        for entry in json.loads(data):
            href = entry['f']
            assert valid_href(href) and (p.parent/href).is_file(), (p, href)
    for href in Links(text).hrefs:
        assert valid_href(href), (p, href)
urls = [n.text for n in ET.parse(SITE/'sitemap.xml').iter('{http://www.sitemaps.org/schemas/sitemap/0.9}loc')]
for rel in PAGES:
    assert Links((SITE/rel).read_text()).canonicals == [ORIGIN+rel], rel
    assert ORIGIN+rel in urls, rel
assert len(urls) == len(set(urls)), 'Dubbele sitemap-URL'
for u in urls:
    parsed = urlsplit(u)
    assert (valid_href(u) and parsed.scheme == 'https' and parsed.netloc == 'jtreinders.nl'
            and not parsed.query and not parsed.fragment and not re.search(r'\s', u)), u
    target = SITE / unquote(parsed.path).lstrip('/')
    assert (target / 'index.html').is_file() if parsed.path.endswith('/') else target.is_file(), u
# De bronmetadata mag bij opnieuw bouwen niet verdwijnen.
assert ORIGIN+'aardrijkskunde/boerenlab-sahel.html' in (ROOT/'bronnen/boerenlab/shell.html').read_text()
sys.path.insert(0, str(ROOT/'bronnen/vergelijkingen'))
from site_integratie import maak_site
built = maak_site('<html><head><title>Vergelijkingen · Formules en lijnen</title></head><body></body></html>')
assert Links(built).canonicals == [ORIGIN+'wiskunde/vergelijkingen/lijnen.html']
assert '<script src="indexering.js"></script>' in (SITE/'wiskunde/rekenhuis/index.html').read_text().split('</head>')[0]
subprocess.run(['node', str(ROOT/'bronnen/tests/indexering.cjs')], check=True)
print('PASS GSC-URL-regressies, alle HTML-hrefs, zes canonicals, sitemap en bouwbronnen')

if '--live' in sys.argv:
    class NoRedirect(urllib.request.HTTPRedirectHandler):
        def redirect_request(self, *args, **kwargs):
            return None
    paths = ['', ';$1stroke=', '%3E', *PAGES, 'wiskunde/rekenhuis/',
             'wiskunde/rekenhuis/?tuinproef=1', 'sitemap.xml', 'robots.txt']
    targets = [f'https://{host}/{p}' for host in ['jtreinders.nl', 'www.jtreinders.nl'] for p in paths]
    def check(url):
        try:
            r = urllib.request.build_opener(NoRedirect).open(url, timeout=25)
        except urllib.error.HTTPError as e:
            r = e
        except Exception as e:
            return dict(url=url, error=str(e))
        text = r.read().decode('utf-8', errors='replace')
        return dict(url=url, status=r.status, location=r.headers.get('Location'),
                    x_robots_tag=r.headers.get('X-Robots-Tag'), canonical=Links(text).canonicals,
                    robots=re.findall(r'<meta[^>]*name=[\"\x27]robots[^>]*>', text),
                    proefscript='src="indexering.js"' in text,
                    ongeldige_hrefs=[h for h in Links(text).hrefs if not valid_href(h)])
    with concurrent.futures.ThreadPoolExecutor(max_workers=6) as pool:
        print(json.dumps(list(pool.map(check, targets)), ensure_ascii=False, indent=2))
    # Alleen een momentopname: de PR is nog niet gepubliceerd, JS wordt hier niet uitgevoerd.
