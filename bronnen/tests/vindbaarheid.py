#!/usr/bin/env python3
"""Snelle tests voor lastmod en IndexNow-selectie, zonder netwerk."""
import importlib.util
import io
import json
import runpy
import sys
from contextlib import redirect_stdout
from urllib.error import HTTPError
import os
import subprocess
import tempfile
import unittest
from unittest.mock import patch, MagicMock
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
spec = importlib.util.spec_from_file_location('vindbaarheid', ROOT / '.github/scripts/vindbaarheid.py')
v = importlib.util.module_from_spec(spec)
spec.loader.exec_module(v)

SITEMAP = """<?xml version='1.0' encoding='utf-8'?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://jtreinders.nl/</loc></url>
  <url><loc>https://jtreinders.nl/scheikunde/formulelab.html</loc><lastmod>2000-01-01</lastmod></url>
  <url><loc>https://jtreinders.nl/natuurkunde/waterlab/index.html</loc></url>
</urlset>
"""


class Vindbaarheid(unittest.TestCase):
    def test_bereik_per_soort_pagina(self):
        self.assertIn('onderdelen.js', v.bereik('https://jtreinders.nl/'))
        self.assertEqual(v.bereik('https://jtreinders.nl/natuurkunde/waterlab/index.html'), ['natuurkunde/waterlab/'])
        self.assertEqual(v.bereik('https://jtreinders.nl/natuurkunde/waterlab/'), ['natuurkunde/waterlab/'])
        self.assertEqual(v.bereik('https://jtreinders.nl/scheikunde/formulelab.html'), ['scheikunde/formulelab.html'])
        with self.assertRaises(ValueError):
            v.bereik('https://example.org/')

    def test_alleen_gewijzigde_paginas_gemeld(self):
        urls = ['https://jtreinders.nl/', 'https://jtreinders.nl/scheikunde/formulelab.html',
                'https://jtreinders.nl/natuurkunde/waterlab/index.html']
        self.assertEqual(v.te_melden(['natuurkunde/waterlab/beeld.js'], urls), [urls[2]])
        self.assertEqual(v.te_melden(['onderdelen.js'], urls), [urls[0]])
        self.assertEqual(v.te_melden(['gedeeld/lab.css', 'img/x.jpg', 'scheikunde/formulelab.html.bak'], urls), [])

    def test_lastmod_uit_git_en_idempotent(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            def git(*args, datum='2026-11-01T10:00:00+01:00'):
                env = dict(os.environ, GIT_COMMITTER_DATE=datum, GIT_AUTHOR_DATE=datum)
                subprocess.run(['git', *args], cwd=root, env=env, check=True, capture_output=True)
            git('init', '-q')
            git('config', 'user.email', 'test@example.invalid')
            git('config', 'user.name', 'Test')
            (root / 'site/natuurkunde/waterlab').mkdir(parents=True)
            (root / 'site/scheikunde').mkdir()
            (root / 'site/index.html').write_text('a')
            (root / 'site/natuurkunde/waterlab/index.html').write_text('a')
            (root / 'site/sitemap.xml').write_text(SITEMAP)
            git('add', '.')
            git('commit', '-qm', 'een')
            (root / 'site/natuurkunde/waterlab/beeld.js').write_text('b')
            git('add', '.')
            git('commit', '-qm', 'twee', datum='2026-11-05T12:00:00+01:00')
            pad = root / 'site/sitemap.xml'
            v.zet_lastmod(pad, cwd=root)
            eerste = pad.read_text()
            v.zet_lastmod(pad, cwd=root)
            self.assertEqual(pad.read_text(), eerste)
            self.assertIn('2026-11-05T12:00:00+01:00', eerste)  # Map-app: nieuw bestand telt.
            self.assertIn('2026-11-01T10:00:00+01:00', eerste)  # Homepage.
            self.assertNotIn('2000-01-01', eerste)              # Formules en namen: geen geschiedenis, geen datum.
            self.assertEqual(eerste.count('<lastmod>'), 2)
            self.assertEqual(len(v.sitemap_urls(pad)), 3)
            # Een deployment/documentatiecommit verandert geen paginadatums.
            (root / 'README.md').write_text('documentatie')
            git('add', 'README.md')
            git('commit', '-qm', 'docs', datum='2026-11-09T12:00:00+01:00')
            v.zet_lastmod(pad, cwd=root)
            self.assertEqual(pad.read_text(), eerste)
            shallow = root / 'ondiep'
            git('clone', '--depth=1', root.as_uri(), str(shallow))
            v.zet_lastmod(shallow / 'site/sitemap.xml', cwd=shallow)
            self.assertNotIn('<lastmod>', (shallow / 'site/sitemap.xml').read_text())

    def test_sleutel_uit_configuratie_en_geen_netwerk_bij_voorbereiden(self):
        with tempfile.TemporaryDirectory() as tmp, patch.object(v, 'SITE', Path(tmp)), \
                patch.object(v, 'urlopen') as netwerk:
            with patch.dict(os.environ, {'INDEXNOW_KEY': ''}):
                v.maak_sleutelbestand()
                v.indexnow('bestaat-niet')
                self.assertEqual(list(Path(tmp).iterdir()), [])
            with patch.dict(os.environ, {'INDEXNOW_KEY': '../ongeldig'}):
                with self.assertRaises(ValueError):
                    v.maak_sleutelbestand()
            with patch.dict(os.environ, {'INDEXNOW_KEY': 'test-key-12345678'}):
                v.maak_sleutelbestand()
                self.assertEqual((Path(tmp) / 'test-key-12345678.txt').read_text(), 'test-key-12345678')
            netwerk.assert_not_called()

    def test_indexnow_verifieert_online_sleutel_en_post_alleen_selectie(self):
        key = 'test-key-12345678'
        urls = ['https://jtreinders.nl/', 'https://jtreinders.nl/scheikunde/formulelab.html']
        with tempfile.TemporaryDirectory() as tmp, patch.dict(os.environ, {'INDEXNOW_KEY': key}), \
                patch.object(v, 'sitemap_urls', return_value=urls), patch.object(v, 'urlopen') as netwerk:
            gewijzigd = Path(tmp) / 'gewijzigd.txt'
            gewijzigd.write_text('scheikunde/formulelab.html\nontwerp/niet-canoniek.html\n')
            def response(status, data=b''):
                r = MagicMock()
                r.__enter__.return_value = r
                r.status, r.read.return_value = status, data
                return r
            for status in (200, 202):
                netwerk.reset_mock()
                netwerk.side_effect = [response(200, key.encode()), response(status)]
                v.indexnow(gewijzigd)
                self.assertEqual(netwerk.call_args_list[0].args[0], f'{v.ORIGIN}{key}.txt')
                req = netwerk.call_args_list[1].args[0]
                self.assertEqual(req.method, 'POST')
                self.assertEqual(json.loads(req.data)['urlList'], [urls[1]])
            netwerk.side_effect = [response(200, key.encode()), response(204)]
            with self.assertRaises(ValueError):
                v.indexnow(gewijzigd)
            netwerk.reset_mock()
            netwerk.side_effect = [response(200, b'verkeerde sleutel')]
            with self.assertRaises(ValueError):
                v.indexnow(gewijzigd)
            self.assertEqual(netwerk.call_count, 1)  # Geen POST bij verkeerde live sleutel.
            gewijzigd.write_text('ontwerp/niet-canoniek.html\n')
            netwerk.reset_mock()
            v.indexnow(gewijzigd)
            netwerk.assert_not_called()

    def test_indexnow_cli_fouten_blokkeren_niet(self):
        # Voer de echte CLI uit met een ongeldige configuratie: geen netwerk nodig.
        result = subprocess.run(['python3', str(ROOT / '.github/scripts/vindbaarheid.py'),
                                 'indexnow', 'ontbreekt.txt'], capture_output=True, text=True,
                                env=dict(os.environ, INDEXNOW_KEY='../ongeldig'))
        self.assertEqual(result.returncode, 0)
        self.assertIn('::warning::', result.stdout)
        self.assertNotIn('../ongeldig', result.stdout + result.stderr)

    def test_indexnow_netwerkfouten_en_afwijzing(self):
        with tempfile.TemporaryDirectory() as tmp, patch.dict(os.environ, {'INDEXNOW_KEY': 'test-key-12345678'}):
            gewijzigd = Path(tmp) / 'gewijzigd.txt'
            gewijzigd.write_text('index.html\n')
            for fout in (TimeoutError(), HTTPError('https://example.invalid', 429, 'limiet', {}, None),
                         HTTPError('https://example.invalid', 500, 'server', {}, None)):
                with self.subTest(fout=type(fout).__name__), \
                        patch('urllib.request.urlopen', side_effect=fout) as netwerk, \
                        patch.object(sys, 'argv', ['vindbaarheid.py', 'indexnow', str(gewijzigd)]):
                    output = io.StringIO()
                    with redirect_stdout(output):
                        runpy.run_path(str(ROOT / '.github/scripts/vindbaarheid.py'), run_name='__main__')
                    self.assertIn('::warning::', output.getvalue())
                    self.assertIn('publicatie blijft geslaagd', output.getvalue())
                    self.assertEqual(netwerk.call_count, 1)

    def test_homepage_bronlinks_dekken_actuele_zichtbare_vakken(self):
        class Nav(HTMLParser):
            def __init__(self):
                super().__init__()
                self.in_nav, self.links, self.vakken = False, [], []
            def handle_starttag(self, tag, attrs):
                attrs = dict(attrs)
                # Vakken staan in de vaknavigatie; Toetslab en Presentaties staan sinds
                # de nieuwe homepage (#781) als statische links onder Handige tools (#791).
                if tag == 'nav' and attrs.get('id') == 'subject-nav':
                    self.in_nav = 'nav'
                if tag == 'div' and 'tool-grid' in (attrs.get('class') or '').split():
                    self.in_nav = 'div'
                # Ankers op dezelfde pagina (zoals de tegel Alle vakken, #1079) zijn geen bronlinks.
                if self.in_nav and tag == 'a' and not (attrs.get('href') or '').startswith('#'):
                    self.links.append(attrs.get('href'))
                    # Een vaktegel mag naar een lab in een andere map wijzen (LO → natuurkunde/bewegingsanalyselab, #1343).
                    self.vakken.append(attrs.get('data-vak-tegel') or attrs.get('href').split('/')[0])
            def handle_endtag(self, tag):
                if tag == self.in_nav:
                    self.in_nav = False
        nav = Nav()
        nav.feed((ROOT / 'site/index.html').read_text())
        catalog = json.loads(subprocess.check_output(['node', '-e',
            "global.window={};require('./site/onderdelen.js');console.log(JSON.stringify(window.VAKKEN.filter(v=>window.ONDERDELEN.some(x=>x.vak===v.id)).map(v=>v.id)))"], cwd=ROOT, text=True))
        self.assertEqual(set(nav.vakken), set(catalog))
        self.assertEqual(len(nav.links), len(set(nav.links)))
        for link in nav.links:
            self.assertTrue((ROOT / 'site' / link).is_file(), link)
            self.assertIn(v.ORIGIN + link, v.sitemap_urls())


if __name__ == '__main__':
    os.chdir(ROOT)
    unittest.main()
