"""Gerichte regressies voor de openbare projectie en de Plesk-bevestiging."""
from copy import deepcopy
from datetime import date
import json
from pathlib import Path
import sys
from tempfile import TemporaryDirectory
import unittest
from email.message import Message
from urllib.error import HTTPError
from unittest.mock import MagicMock

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / 'tools'))
from logboek import HOSTS, PAUZES, PUBLIEK, bevestig, digest, haal_op, laad_catalogus, projecteer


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

    def publiceer(self, berichten, uitgeleverd, ids=("eerste",)):
        return bevestig(berichten, uitgeleverd, self.commit, date(2026, 11, 20),
                        ids, self.lees_live, self.bestanden.__getitem__)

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
        for bron, pakket in [([nieuw], [self.concept]), ([self.concept], [])]:
            with self.assertRaisesRegex(ValueError, 'geen identiek'):
                self.publiceer(bron, pakket)

    def test_mislukte_publicatie(self):
        self.live['lab.html'] = b'Oud bestand'
        with self.assertRaisesRegex(ValueError, 'lab.html komt niet overeen met Git'):
            self.publiceer([self.concept], [self.concept])
        self.assertEqual(self.projecteer(self.concept), [])

    def test_verkeerde_live_versie(self):
        self.manifest['commit'] = 'b' * 40
        with self.assertRaisesRegex(ValueError, 'schone Git-versie'):
            self.publiceer([self.concept], [self.concept])

    def test_sftp_en_alleen_gekozen_bericht(self):
        self.manifest.pop('werkmap_gewijzigd')
        tweede = self.concept | {'id': 'tweede'}
        bevestigd, overgeslagen = self.publiceer([self.concept, tweede], [self.concept, tweede])
        self.assertEqual(bevestigd['status'], 'gepubliceerd')
        self.assertEqual(overgeslagen, tweede)

    def test_vuile_of_onduidelijke_zip_wordt_geweigerd(self):
        for manifest in [
            self.manifest | {'werkmap_gewijzigd': True},
            self.manifest | {'werkmap_gewijzigd': None},
            {k: v for k, v in self.manifest.items() if k != 'werkmap_gewijzigd'} | {'instructie': 'ZIP'},
        ]:
            with self.subTest(manifest=manifest), self.assertRaisesRegex(ValueError, 'schone Git-versie'):
                self.manifest = manifest
                self.publiceer([self.concept], [self.concept])

    def test_onbekende_lege_of_dubbele_selectie_stopt(self):
        for selectie in [(), ('eerste', 'eerste'), ('eerste', 'onbekend')]:
            with self.subTest(selectie=selectie), self.assertRaises(ValueError):
                self.publiceer([self.concept], [self.concept], selectie)

    def test_ook_verschillende_manifests_op_beide_hosts_stoppen(self):
        normaal = self.lees_live
        def lees(host, pad):
            if host == HOSTS[1] and pad == 'versie.json':
                return json.dumps(self.manifest | {'instructie': 'anders'}).encode()
            return normaal(host, pad)
        self.lees_live = lees
        with self.assertRaisesRegex(ValueError, 'verschillende manifesten'):
            self.publiceer([self.concept], [self.concept])

    def test_apex_wisselt_tijdens_het_lezen_van_www(self):
        normaal = self.lees_live
        gewisseld = False
        def lees(host, pad):
            nonlocal gewisseld
            if host == HOSTS[1] and pad == 'lab.html':
                gewisseld = True
            if host == HOSTS[0] and pad == 'versie.json' and gewisseld:
                return json.dumps(self.manifest | {'commit': 'b' * 40}).encode()
            return normaal(host, pad)
        self.lees_live = lees
        with self.assertRaisesRegex(ValueError, 'van versie gewisseld'):
            self.publiceer([self.concept], [self.concept])

    def test_www_met_doorgestuurde_oude_bytes_wordt_geweigerd(self):
        normaal = self.lees_live
        self.lees_live = lambda host, pad: (b'oude bytes' if (host, pad) ==
                                           (HOSTS[1], 'lab.html') else normaal(host, pad))
        with self.assertRaisesRegex(ValueError, 'www.*lab.html'):
            self.publiceer([self.concept], [self.concept])

    def test_canonieke_redirect(self):
        start, doel = f'{HOSTS[1]}/lab.html', f'{HOSTS[0]}/lab.html'
        headers = Message()
        headers['Location'] = doel
        antwoord = MagicMock(url=doel, status=200)
        antwoord.read.return_value = b'lab'
        opener = MagicMock()
        opener.open.side_effect = [HTTPError(start, 301, 'redirect', headers, None), antwoord]
        self.assertEqual(haal_op(HOSTS[1], 'lab.html', opener), b'lab')
        self.assertEqual([call.args[0].full_url for call in opener.open.call_args_list], [start, doel])

    def test_web_redirect_stopt_bij_ander_pad_host_of_status(self):
        doel = f'{HOSTS[0]}/lab.html'
        gevallen = [(HOSTS[0], 301, doel), (HOSTS[1], 302, doel),
                    (HOSTS[1], 301, f'{HOSTS[0]}/anders.html'),
                    (HOSTS[1], 301, 'http://jtreinders.nl/lab.html'),
                    (HOSTS[1], 301, 'https://voorbeeld.nl/lab.html'),
                    (HOSTS[1], 301, doel + '?anders')]
        for host, status, target in gevallen:
            with self.subTest(host=host, status=status, target=target):
                headers = Message()
                headers['Location'] = target
                opener = MagicMock()
                opener.open.side_effect = HTTPError(f'{host}/lab.html', status, 'redirect', headers, None)
                with self.assertRaises(HTTPError):
                    haal_op(host, 'lab.html', opener)
                opener.open.assert_called_once()

    def antwoorden(self, *inhoud):
        opener, adres = MagicMock(), f'{HOSTS[0]}/lab.html'
        lijst = []
        for data in inhoud:
            antwoord = MagicMock(url=adres, status=200)
            antwoord.__enter__.return_value = antwoord
            antwoord.read.return_value = data
            lijst.append(antwoord)
        opener.open.side_effect = lijst
        return opener

    def test_wachtpagina_wordt_opnieuw_opgehaald(self):
        wacht = b'<!DOCTYPE html><html><head><title>One moment, please...</title></head></html>'
        slaap = MagicMock()
        self.assertEqual(haal_op(HOSTS[0], 'lab.html', self.antwoorden(wacht, wacht, b'lab'), slaap), b'lab')
        self.assertEqual([c.args[0] for c in slaap.call_args_list], list(PAUZES[:2]))

    def test_blijvende_wachtpagina_is_nooit_bewijs(self):
        wacht = b'<title>One moment, please...</title>'
        opener = self.antwoorden(*[wacht] * (len(PAUZES) + 1))
        with self.assertRaisesRegex(ValueError, 'wachtpagina'):
            haal_op(HOSTS[0], 'lab.html', opener, MagicMock())
        self.assertEqual(opener.open.call_count, len(PAUZES) + 1)

    def test_gewone_inhoud_wordt_niet_herhaald(self):
        slaap = MagicMock()
        opener = self.antwoorden(b'een ander bestand')
        self.assertEqual(haal_op(HOSTS[0], 'lab.html', opener, slaap), b'een ander bestand')
        slaap.assert_not_called()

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

    def twee_vakken(self):
        self.catalogus['v'] += [{'id': 'techniek'}, {'id': 'biologie'}]
        self.catalogus['o'].append({'vak': 'techniek', 'bestand': 'lab.html', 'titel': 'Lab bij techniek'})

    def test_lab_met_tegels_bij_twee_vakken(self):
        self.twee_vakken()
        bevestigd, = self.publiceer([self.concept], [self.concept])
        for tegels in (self.catalogus['o'], self.catalogus['o'][::-1]):
            self.catalogus['o'] = tegels
            for vak, titel in [('rekenen', 'Lab'), ('techniek', 'Lab bij techniek')]:
                with self.subTest(vak=vak, eerste=tegels[0]['vak']):
                    openbaar, = self.projecteer(bevestigd | {'vak': vak})
                    self.assertEqual((openbaar['vak'], openbaar['onderdeel'], openbaar['url']),
                                     (vak, titel, 'lab.html'))

    def test_vak_zonder_tegel_blijft_geweigerd(self):
        self.twee_vakken()
        for vak in ('biologie', None):
            with self.subTest(vak=vak), self.assertRaisesRegex(ValueError, 'onbekend lab voor dit vak'):
                self.projecteer(self.concept | {'vak': vak})

    def test_een_bericht_per_lab_per_dag_ook_bij_twee_vakken(self):
        self.twee_vakken()
        bevestigd, = self.publiceer([self.concept], [self.concept])
        with self.assertRaisesRegex(ValueError, 'voeg berichten'):
            self.projecteer(bevestigd, bevestigd | {'id': 'ander-vak', 'vak': 'techniek'})

    def test_echte_catalogus_werkt_zonder_omweg(self):
        site = Path(__file__).resolve().parents[2] / 'site'
        catalogus = laad_catalogus(site)
        for tegel in catalogus['o']:
            if not tegel.get('bestand'):
                continue
            with self.subTest(vak=tegel['vak'], bestand=tegel['bestand']):
                self.assertNotRegex(tegel['bestand'], r'[?&]vak=')
                projecteer([self.concept | {'vak': tegel['vak'], 'lab': tegel['bestand'],
                                           'bewijsbestanden': ['index.html']}], site, catalogus)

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
