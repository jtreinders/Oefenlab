"""Tests voor het beoordelingssysteem en de proefbatch.
python3 -m unittest bronnen/grammaticalab/tests/test_kwaliteit.py
"""
import json, pathlib, sys, unittest

KW = pathlib.Path(__file__).resolve().parent.parent / 'kwaliteit'
sys.path.insert(0, str(KW))
import beoordelingen as b
import valideer_beoordelingen as v

AI = {'soort': 'ai', 'naam': 'agent-1', 'model': 'm1'}
AI2 = {'soort': 'ai', 'naam': 'agent-2', 'model': 'm2'}
DOCENT = {'soort': 'docent', 'naam': 'JT'}


def regel(aspect, waarde, actor, **kw):
    return {'aspect': aspect, 'waarde': waarde, 'actor': actor, 'datum': '2026-01-01', **kw}


class Beoordelingen(unittest.TestCase):
    def test_ai_kan_niet_goedkeuren_voor_de_bank(self):
        self.assertTrue(b.fouten_in_regel(regel('vrijgave', 'docent_goedgekeurd', AI)))
        self.assertTrue(b.fouten_in_regel(regel('vrijgave', 'docent_goedgekeurd', {'soort': 'script', 'naam': 'x'})))
        self.assertEqual(b.fouten_in_regel(regel('vrijgave', 'docent_goedgekeurd', DOCENT)), [])

    def test_ai_oordeel_mag_niet_docentgoedgekeurd_heten(self):
        self.assertTrue(b.fouten_in_regel(regel('inhoud', 'geschikt', AI, opmerking='docent goedgekeurd')))

    def test_actor_en_datum_verplicht(self):
        self.assertTrue(b.fouten_in_regel({'aspect': 'inhoud', 'waarde': 'geschikt'}))
        self.assertTrue(b.fouten_in_regel(regel('inhoud', 'geschikt', {'soort': 'ai', 'naam': 'x'})))
        self.assertTrue(b.fouten_in_regel(regel('inhoud', 'mooi', AI)))

    def test_afgeleide_status_geeft_ai_nooit_docentstatus(self):
        log = [regel('inhoud', 'geschikt', AI), regel('inhoud', 'geschikt', AI2)]
        self.assertEqual(b.afgeleide_status(log)[('inhoud', None)], ('ai_voorgesteld', 'geschikt'))
        self.assertFalse(b.docent_moet_kijken(log))
        self.assertEqual(b.afgeleide_status(log[:1])[('inhoud', None)][0], 'ai_een_oordeel')

    def test_oneens_of_twijfel_gaat_naar_docent(self):
        self.assertTrue(b.docent_moet_kijken([regel('ontleding', 'klopt', AI), regel('ontleding', 'fout', AI2)]))
        self.assertTrue(b.docent_moet_kijken([regel('niveau', 'twijfel', AI)]))
        self.assertTrue(b.docent_moet_kijken([regel('inhoud', 'ongeschikt', AI), regel('inhoud', 'ongeschikt', AI2)]))

    def test_docent_regel_wint(self):
        log = [regel('inhoud', 'ongeschikt', AI), regel('inhoud', 'geschikt', DOCENT)]
        self.assertEqual(b.afgeleide_status(log)[('inhoud', None)], ('docent', 'geschikt'))


class Proefbatch(unittest.TestCase):
    def test_proefbatch_is_geldig_en_niet_live(self):
        fouten, n = v.valideer(KW / 'proefbatch' / 'proefbatch-001.jsonl', proef=True)
        self.assertEqual((fouten, n), ([], 100))

    def test_proefbatch_is_onbeoordeeld_en_gespreid(self):
        regels = [json.loads(x) for x in open(KW / 'proefbatch' / 'proefbatch-001.jsonl', encoding='utf-8')]
        self.assertTrue(all(r['beoordelingen'] == [] for r in regels))
        for sleutel, minimum in (('risicoklasse', 4), ('set', 4), ('niveau_indicatie', 3), ('gekozen_voor_onderwerp', 9)):
            self.assertGreaterEqual(len({r[sleutel] for r in regels}), minimum, sleutel)


if __name__ == '__main__':
    unittest.main()
