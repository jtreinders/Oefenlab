"""SEO-contract en lokale links; optioneel live HTTP-bewijs via --live."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin, urlsplit, unquote
from urllib.robotparser import RobotFileParser
import concurrent.futures
import json
import re
import shutil
import subprocess
import sys
import tempfile
import urllib.request
import urllib.error
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[2]
SITE = ROOT / 'site'
ORIGIN = 'https://jtreinders.nl/'

class Page(HTMLParser):
    def __init__(self, text):
        super().__init__()
        self.links, self.canonicals, self.robots = [], [], []
        self.redirect = None
        self.images = []
        self.feed(text)

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == 'img':
            self.images.append(a)
        if tag == 'a' and a.get('href'):
            self.links.append(a['href'])
        if tag == 'link' and 'canonical' in a.get('rel', '').lower().split():
            self.canonicals.append(a['href'])
        if tag == 'meta' and a.get('name', '').lower() in ('robots', 'googlebot'):
            self.robots.append(a.get('content', '').lower())
        if tag == 'meta' and a.get('http-equiv', '').lower() == 'refresh':
            self.redirect = re.split(r'url=', a['content'], flags=re.I)[1].strip()

pages = {p.relative_to(SITE).as_posix(): Page(p.read_text()) for p in SITE.rglob('*.html')}
namespace = {'s': 'http://www.sitemaps.org/schemas/sitemap/0.9'}
xml = ET.parse(SITE / 'sitemap.xml')
assert xml.getroot().tag == '{'+namespace['s']+'}urlset'
urls = [n.text for n in xml.findall('s:url/s:loc', namespace)]
assert urls and len(urls) == len(set(urls))
robots = RobotFileParser()
robots.parse((SITE / 'robots.txt').read_text().splitlines())
assert robots.site_maps() == [ORIGIN+'sitemap.xml']
for url in urls:
    u = urlsplit(url)
    assert url.startswith(ORIGIN) and not u.query and not u.fragment, url
    rel = u.path.lstrip('/') or 'index.html'
    p = pages[rel]
    assert not p.redirect and not any('noindex' in r for r in p.robots), rel
    assert not rel.startswith(('ontwerp/', 'natuurkunde/straling/')), rel
    assert robots.can_fetch('Googlebot', url), url
for rel, p in pages.items():
    for canonical in p.canonicals:
        assert canonical == ORIGIN + ('' if rel == 'index.html' else rel), rel
        assert canonical in urls and not p.redirect, rel
    if rel.startswith('ontwerp/'):
        assert any('noindex' in r for r in p.robots) and robots.can_fetch('*', ORIGIN+rel), rel
    for image in p.images:
        assert 'alt' in image, (rel, 'img zonder alt', image.get('src'))
        if image.get('src'):
            u = urlsplit(urljoin(ORIGIN + rel, image['src']))
            if u.netloc == 'jtreinders.nl' and u.scheme in ('http', 'https'):
                assert (SITE / unquote(u.path.lstrip('/'))).is_file(), (rel, image['src'])
    for href in p.links + ([p.redirect] if p.redirect else []):
        u = urlsplit(urljoin(ORIGIN+rel, href))
        if u.scheme not in ('http', 'https') or u.netloc != 'jtreinders.nl':
            continue
        if rel == 'index.html' and u.path == '/voorrang-in-de-stad/index.html':
            continue  # Verkeersles: door JT los op de server gezet, zie LOS_GEPLAATST in tools/controleer.py
        target = SITE / unquote(u.path.lstrip('/'))
        if target.is_dir():
            target /= 'index.html'
        assert target.is_file(), (rel, href)
print(f'PASS sitemap ({len(urls)} URL’s), robots, canonicals, noindex, HTML-links, redirects en statische afbeeldingen')

# De uitzondering voor metadata mag nooit externe bronnen doorlaten.
with tempfile.TemporaryDirectory(prefix='oefenlab-seo-') as temp:
    repo = Path(temp)
    shutil.copytree(SITE, repo/'site')
    (repo/'tools').mkdir()
    shutil.copyfile(ROOT/'tools/controleer.py', repo/'tools/controleer.py')
    shutil.copyfile(ROOT/'tools/logboek.py', repo/'tools/logboek.py')
    shutil.copyfile(ROOT/'tools/vindbaarheid_site.py', repo/'tools/vindbaarheid_site.py')
    shutil.copyfile(ROOT/'tools/over_onderdeel.py', repo/'tools/over_onderdeel.py')
    (repo/'bronnen').mkdir(exist_ok=True)
    shutil.copyfile(ROOT/'bronnen/beeldbeschrijvingen.json', repo/'bronnen/beeldbeschrijvingen.json')
    shutil.copytree(ROOT/'bronnen/leerlijnen', repo/'bronnen/leerlijnen', ignore=shutil.ignore_patterns('__pycache__'))
    (repo/'overdracht').mkdir()
    shutil.copyfile(ROOT/'overdracht/logboek.json', repo/'overdracht/logboek.json')
    home = repo/'site/index.html'
    original = home.read_text()
    cases = [('', True), ('<link rel="stylesheet" href="https://jtreinders.nl/">', False),
             ('<link rel="canonical stylesheet" href="https://jtreinders.nl/">', False),
             ('<script src="https://jtreinders.nl/"></script>', False),
             ('<link rel="canonical" href="https://example.org/">', False),
             ('<link rel="alternate" hreflang="en" href="https://jtreinders.nl/natuurkunde/reflections-en.html">', True),
             ('<link rel="alternate" hreflang="en" href="https://example.org/a.html">', False),
             ('<link rel="alternate stylesheet" hreflang="en" href="https://jtreinders.nl/a.html">', False),
             ('<link rel="alternate" hreflang="en" href="https://jtreinders.nl/x.css">', False)]
    for snippet, valid in cases:
        home.write_text(original.replace('</head>', snippet+'</head>'))
        r = subprocess.run([sys.executable, str(repo/'tools/controleer.py')], capture_output=True, text=True)
        assert (r.returncode == 0) == valid, r.stdout+r.stderr
print('PASS canonical- en hreflang-metadata toegestaan; externe scripts/stylesheets en fout domein afgekeurd')

# Een nieuwe tegel zonder sitemapregel en een sitemappagina zonder canonical worden gemeld.
with tempfile.TemporaryDirectory(prefix='oefenlab-vindbaar-') as temp:
    repo = Path(temp)
    shutil.copytree(SITE, repo/'site')
    (repo/'tools').mkdir()
    shutil.copyfile(ROOT/'tools/vindbaarheid_site.py', repo/'tools/vindbaarheid_site.py')
    tool = [sys.executable, str(repo/'tools/vindbaarheid_site.py')]
    assert subprocess.run(tool + ['--check'], capture_output=True).returncode == 0
    sm = repo/'site/sitemap.xml'
    sm.write_text(re.sub(r'\s*<url>\s*<loc>https://jtreinders.nl/wiskunde/oppervlaktelab.html</loc>\s*</url>', '', sm.read_text()))
    lab = repo/'site/wiskunde/geodriehoek.html'
    lab.write_text(re.sub(r'<link rel="canonical"[^>]*>\n?', '', lab.read_text()))
    r = subprocess.run(tool + ['--check'], capture_output=True, text=True)
    assert r.returncode == 1 and 'oppervlaktelab.html' in r.stdout and 'geodriehoek.html mist' in r.stdout, r.stdout
    assert subprocess.run(tool, capture_output=True).returncode == 0
    assert subprocess.run(tool + ['--check'], capture_output=True).returncode == 0
    assert lab.read_text().count('rel="canonical"') == 1
print('PASS ontbrekende sitemapregel en canonical worden gemeld en hersteld')

if '--live' in sys.argv:
    targets = sorted(set(urls + [ORIGIN+r for r, p in pages.items() if p.redirect]
                         + ['http://jtreinders.nl/', 'http://www.jtreinders.nl/',
                            'https://www.jtreinders.nl/', ORIGIN+'presentatielab/',
                            ORIGIN+'wiskunde/vergelijkingen/', ORIGIN+'wiskunde/vlakke-figuren/']))
    class NoRedirect(urllib.request.HTTPRedirectHandler):
        def redirect_request(self, *args, **kwargs):
            return None
    def check(url):
        try:
            r = urllib.request.build_opener(NoRedirect).open(url, timeout=30)
            p = Page(r.read().decode('utf-8', errors='replace'))
            return dict(url=url, status=r.status, location=r.headers.get('Location'),
                        x_robots_tag=r.headers.get('X-Robots-Tag'), robots=p.robots,
                        canonical=p.canonicals, meta_refresh=p.redirect)
        except urllib.error.HTTPError as e:
            return dict(url=url, status=e.code, location=e.headers.get('Location'))
        except Exception as e:
            return dict(url=url, error=str(e))
    with concurrent.futures.ThreadPoolExecutor(max_workers=8) as pool:
        results = list(pool.map(check, targets))
    print(json.dumps(results, ensure_ascii=False, indent=2))
    for r in results:
        if r['url'] in urls:
            assert r.get('status') == 200 and not r.get('meta_refresh'), r
            assert not any('noindex' in x for x in r['robots']+[r.get('x_robots_tag') or '']), r
    print('PASS alle sitemapbestemmingen live HTTP 200, zonder redirect/noindex')

# Blok "Over dit onderdeel": omkeerbaar, meldt verouderde tekst en blijft weg van uitgesloten pagina's.
sys.path.insert(0, str(ROOT / 'tools'))
import over_onderdeel as over
for rel in ['scheikunde/metalen/index.html', 'wiskunde/geodriehoek.html']:
    tekst = (SITE / rel).read_text()
    assert tekst.count(over.BEGIN) == 1, rel
    assert over.voeg_toe(rel, tekst) == tekst, rel
    assert over.BEGIN not in over.BLOK_RE.sub('', tekst), rel
for rel in ['natuurkunde/straling/index.html', 'biologie/voortplanting/voortplantingslab.html', 'natuurkunde/reflections.html']:
    assert over.BEGIN not in (SITE / rel).read_text(), rel
with tempfile.TemporaryDirectory(prefix='oefenlab-over-') as temp:
    repo = Path(temp)
    shutil.copytree(SITE, repo/'site')
    (repo/'tools').mkdir()
    shutil.copyfile(ROOT/'tools/over_onderdeel.py', repo/'tools/over_onderdeel.py')
    (repo/'bronnen').mkdir(exist_ok=True)
    shutil.copyfile(ROOT/'bronnen/beeldbeschrijvingen.json', repo/'bronnen/beeldbeschrijvingen.json')
    tool = [sys.executable, str(repo/'tools/over_onderdeel.py')]
    assert subprocess.run(tool + ['--check'], capture_output=True).returncode == 0
    od = repo/'site/onderdelen.js'
    # Het blok gebruikt de volledige omschrijving (zoektekst), niet de korte tegeltekst.
    od.write_text(od.read_text().replace('Edel of onedel? Laat metalen corroderen en bescherm ze, reken', 'Edel of niet edel? Laat metalen corroderen en bescherm ze, reken', 1))
    r = subprocess.run(tool + ['--check'], capture_output=True, text=True)
    assert r.returncode == 1 and 'scheikunde/metalen/index.html' in r.stdout, r.stdout
    assert subprocess.run(tool, capture_output=True).returncode == 0
    assert 'Edel of niet edel?' in (repo/'site/scheikunde/metalen/index.html').read_text()
print('PASS Over dit onderdeel: omkeerbaar, actueel, niet op uitgesloten pagina\'s')
