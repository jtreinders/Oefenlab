#!/usr/bin/env python3
"""Regressies voor de routekeuze, zonder browser- of hostingtoegang."""
from pathlib import Path
import sys
import tempfile
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / 'tools'))
from browserselectie import selecteer


class Selectie(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.root = Path(self.tmp.name)
        self.routes = ['index.html', 'biologie/cel.html', 'techniek/pomp/index.html',
                       'techniek/pomp/uitleg.html', 'techniek/motor/index.html',
                       'natuurkunde/straling/animatie.html#code', 'afbeeldingenbibliotheek.html']
        bestanden = {
            'index.html': '<script src="onderdelen.js"></script>',
            'onderdelen.js': 'const tegel = "img/cel.jpg";',
            'biologie/cel.html': '<script src="../techniek/pomp/app.js"></script>',
            'techniek/pomp/index.html': '<script src="app.js"></script>',
            'techniek/pomp/uitleg.html': '<link rel="stylesheet" href="stijl.css">',
            'techniek/pomp/app.js': 'import "./model.mjs"; const p = "beeld/" + naam + ".webp";',
            'techniek/pomp/model.mjs': 'export const x = 1;',
            'techniek/pomp/stijl.css': 'body {background:url(beeld/pomp.webp)}',
            'techniek/motor/index.html': '<script src="app.js"></script>',
            'techniek/motor/app.js': 'export const x = 2;',
            'natuurkunde/straling/animatie.html': '<p>animatie</p>',
            'afbeeldingenbibliotheek.html': '<p>beelden</p>',
        }
        for p, tekst in bestanden.items():
            pad = self.root / p
            pad.parent.mkdir(parents=True, exist_ok=True)
            pad.write_text(tekst)

    def kies(self, *paden):
        return set(selecteer(self.root, self.routes, paden)[0])

    def test_nieuwe_of_gewijzigde_html_en_homepage(self):
        self.assertEqual(self.kies('site/techniek/pomp/index.html'), {'index.html', 'techniek/pomp/index.html'})

    def test_speciaal_fragment_blijft_behouden(self):
        self.assertEqual(self.kies('site/natuurkunde/straling/animatie.html'), {'index.html', 'natuurkunde/straling/animatie.html#code'})

    def test_module_transitief_en_cross_app(self):
        self.assertEqual(self.kies('site/techniek/pomp/model.mjs'),
                         {'index.html', 'techniek/pomp/index.html', 'techniek/pomp/uitleg.html', 'biologie/cel.html'})

    def test_beeld_ook_dynamisch_verwijderd_en_vreemde_app(self):
        self.assertEqual(self.kies('site/techniek/pomp/beeld/pomp.webp'),
                         {'index.html', 'techniek/pomp/index.html', 'techniek/pomp/uitleg.html', 'biologie/cel.html'})

    def test_tegel_homepage_en_beeldbank(self):
        self.assertEqual(self.kies('site/img/cel.jpg'), {'index.html', 'afbeeldingenbibliotheek.html'})

    def test_geen_gerelateerde_motor_bij_pomp(self):
        self.assertNotIn('techniek/motor/index.html', self.kies('site/techniek/pomp/app.js'))

    def test_meerdere_pushes_samen(self):
        self.assertEqual(self.kies('site/techniek/pomp/index.html', 'site/techniek/motor/index.html'),
                         {'index.html', 'techniek/pomp/index.html', 'techniek/motor/index.html'})

    def test_brede_en_ontbrekende_diff(self):
        for p in ('site/gedeeld/lab.css', 'site/terug.js', 'site/afbeeldingen/media.json', 'tools/browsertest.py',
                  '.github/workflows/publiceer-automatisch.yml', 'site/onbekend/beeld.webp', 'site/../onveilig'):
            with self.subTest(p=p):
                self.assertEqual(self.kies(p), set(self.routes))
        self.assertEqual(set(selecteer(self.root, self.routes, None)[0]), set(self.routes))

    def test_meerdere_files_en_documentatie(self):
        self.assertEqual(self.kies('README.md', 'overdracht/iets.md'), {'index.html'})


if __name__ == '__main__':
    unittest.main()
