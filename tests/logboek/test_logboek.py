"""Gerichte regressies voor de openbare projectie en de Plesk-bevestiging."""
from copy import deepcopy
from datetime import date
import json
from pathlib import Path
import sys
from tempfile import TemporaryDirectory
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / 'tools'))
from logboek import PUBLIEK, bevestig, digest, projecteer


class LogboekTest(unittest.TestCase):
    def setUp(self):
        self.map = TemporaryDirectory()
        self.addCleanup(self.map.cleanup)
        self.site = Path(self.map.name)
        (self.site / 'index.html').touch()
        (self.site / 'lab.html').touch()
        self.catalogus = {'v': [{'id': 'rekenen'}], 'o': [
            {'vak': 'rekenen', 'bestand': 'lab.html', 'titel': 'Lab'}
        ]}
        self.concept = {
            'id': 'eerste', 'publicatiedatum': None, 'titel': 'Een wijziging',
            'omschrijving': 'Uitleg', 'vak': 'rekenen', 'lab': 'lab.html', 'onderdeel': None,
            'url': None, 'type': 'nieuw', 'prs': [17], 'status': 'concept',
            'publicatiebewijs': None, 'bewijsbestanden': ['lab.html'],
        }
        self.bestanden = {'index.html': b'Home', 'lab.html': b'Lab', PUBLIEK.as_posix(): b'[]'}
        self.live = dict(self.bestanden)
        self.commit = 'a' * 40
        self.manifest = {
            'commit': self.commit, 'werkmap_gewijzigd': False,
            'sha256': {pad: digest(inhoud) for pad, inhoud in self.live.items()},
        }

    def publiceer(self, berichten, uitgeleverd):
        return bevestig(berichten, uitgeleverd, self.commit, date(2026, 11, 20),
                        self.lees_live, self.bestanden.__getitem__)

    def lees_live(self, host, pad):
        return json.dumps(self.manifest).encode() if pad == 'versie.json' else self.live[pad]

    def projecteer(self, *berichten):
        return projecteer(list(berichten), self.site, self.catalogus)

    def test_publicatie_met_bewijs_en_herhaling(self):
        bevestigd = self.publiceer([self.concept], [deepcopy(self.concept)])
        self.assertEqual(bevestigd[0]['publicatiedatum'], '2026-11-20')
        self.assertEqual(self.publiceer(bevestigd, [self.concept]), bevestigd)
        openbaar, = self.projecteer(*bevestigd)
        self.assertEqual(openbaar['url'], 'lab.html')
        self.assertEqual(openbaar['onderdeel'], 'Lab')
        for veld in ('prs', 'publicatiebewijs', 'bewijsbestanden'):
            self.assertNotIn(veld, openbaar)

    def test_concept_of_niet_uitgeleverd(self):
        self.assertEqual(self.projecteer(self.concept), [])
        nieuw = self.concept | {'titel': 'Andere tekst'}
        self.assertEqual(self.publiceer([nieuw], [self.concept]), [nieuw])
        self.assertEqual(self.publiceer([self.concept], []), [self.concept])

    def test_mislukte_publicatie(self):
        self.live['lab.html'] = b'Oud bestand'
        with self.assertRaisesRegex(ValueError, 'lab.html komt niet overeen'):
            self.publiceer([self.concept], [self.concept])
        self.assertEqual(self.projecteer(self.concept), [])

    def test_verkeerde_live_versie(self):
        self.manifest['commit'] = 'b' * 40
        with self.assertRaisesRegex(ValueError, 'schone pakket'):
            self.publiceer([self.concept], [self.concept])

    def test_gepubliceerde_datum_moet_bestaan(self):
        bevestigd, = self.publiceer([self.concept], [self.concept])
        with self.assertRaisesRegex(ValueError, '2026-02-31|day is out of range'):
            self.projecteer(bevestigd | {'publicatiedatum': '2026-02-31'})

    def test_sortering_en_groeperingsregel(self):
        zelfde_dag, = self.publiceer([self.concept], [self.concept])
        ouder = zelfde_dag | {'id': 'ouder', 'publicatiedatum': '2026-10-19'}
        algemeen = zelfde_dag | {
            'id': 'algemeen', 'vak': None, 'lab': None, 'onderdeel': 'Oefenlab', 'url': 'index.html',
        }
        self.assertEqual([b['id'] for b in self.projecteer(ouder, zelfde_dag, algemeen)],
                         ['algemeen', 'eerste', 'ouder'])
        with self.assertRaisesRegex(ValueError, 'voeg berichten'):
            self.projecteer(zelfde_dag, zelfde_dag | {'id': 'dubbel'})

    def test_ongeldige_bron(self):
        gevallen = [
            ({'lab': 'onbekend.html'}, 'onbekend lab'),
            ({'vak': 'onbekend'}, 'onbekend vak'),
            ({'url': 'https://voorbeeld.nl/lab.html'}, 'onveilig sitepad'),
            ({'url': 'lab.html', 'lab': None, 'onderdeel': None}, 'onderdeel verplicht'),
            ({'omschrijving': None}, 'omschrijving zijn verplicht'),
            ({'type': 'onbekend'}, 'onbekend wijzigingstype'),
            ({'publicatiedatum': '2026-11-06'}, 'lege publicatievelden'),
            ({'prs': [2, 2]}, 'unieke, positieve PR-nummers'),
            ({'bewijsbestanden': ['ontbreekt.html']}, 'bestaande sitepaden'),
        ]
        for wijzigingen, melding in gevallen:
            with self.subTest(wijzigingen=wijzigingen), self.assertRaisesRegex(ValueError, melding):
                self.projecteer(self.concept | wijzigingen)
        with self.assertRaisesRegex(ValueError, 'dubbele ID'):
            self.projecteer(self.concept, self.concept)


if __name__ == '__main__':
    unittest.main()
