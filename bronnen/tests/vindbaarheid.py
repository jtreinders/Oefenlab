#!/usr/bin/env python3
"""Snelle tests voor lastmod en IndexNow-selectie, zonder netwerk."""
import importlib.util
import os
import subprocess
import tempfile
import unittest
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
            self.assertNotIn('2000-01-01', eerste)              # Formulelab: geen geschiedenis, geen datum.
            self.assertEqual(eerste.count('<lastmod>'), 2)
            self.assertEqual(len(v.sitemap_urls(pad)), 3)

    def test_sleutelbestand_in_site_klopt(self):
        self.assertRegex(v.sleutel(), r'^[0-9a-f]{32}$')


if __name__ == '__main__':
    os.chdir(ROOT)
    unittest.main()
