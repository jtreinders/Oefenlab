"""Regressie: alleen exacte, extern beheerde kaart en inactieve scenerymarker zijn optioneel."""
from pathlib import Path
import json
import sys
import tempfile
import unittest
from unittest.mock import AsyncMock
sys.path.insert(0,str(Path(__file__).resolve().parents[3] / 'tools'))
from browsertest import (BASE, externe_kaart_afwezig, optionele_scenery_markers,
                         scenery_marker_paden, ontbrekend_bestand, scenery_marker_fouten)

REL = 'voorrang-in-de-stad/index.html'

class TestExterneKaart(unittest.TestCase):
    def test_exacte_route_en_werkelijk_afwezig(self):
        with tempfile.TemporaryDirectory() as d:
            self.assertTrue(externe_kaart_afwezig(REL,d))
            for rel in ['index.html','scheikunde/reactielab.html','natuurkunde/krachten/index.html','wiskunde/vergelijkingen/index.html','voorrang-in-de-stad/ander.html']:
                self.assertFalse(externe_kaart_afwezig(rel,d),rel)
            p=Path(d)/'voorrang-in-de-stad/net.bin';p.parent.mkdir();p.write_bytes(b'abc')
            self.assertFalse(externe_kaart_afwezig(REL,d))

class TestSceneryMarkers(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.root = Path(tmp.name) / 'site'
        self.root.mkdir()
        self.profielpad = self.root.parent / 'bronnen/voorrang-in-de-stad/scenerypatch/profielen.json'
        self.profielpad.parent.mkdir(parents=True)
        self.profielen = {slug: {'slug': slug, 'vrijgave': None} for slug in ('groningen','utrecht','amsterdam')}
        self.schrijf()
        self.urls = {slug: url for url, slug in scenery_marker_paden(REL).items()}

    def schrijf(self):
        self.profielpad.write_text(json.dumps(self.profielen), encoding='utf-8')

    def optioneel(self, rel=REL):
        return optionele_scenery_markers(rel, self.root)

    def test_inactief_exacte_drie_paden(self):
        self.assertEqual(self.optioneel(), set(self.urls.values()))
        for rel in ['index.html', 'natuurkunde/druk.html', 'voorrang-in-de-stad/ander.html', REL+'#examen']:
            self.assertEqual(self.optioneel(rel), set())

    def test_alleen_404_op_exacte_url(self):
        opt = self.optioneel()
        for url in opt:
            self.assertFalse(ontbrekend_bestand(404,url,opt))
            for status in (400,403,410,429,500,503):
                self.assertTrue(ontbrekend_bestand(status,url,opt))
        for path in ('voorrang-in-de-stad/scenery/andere-stad/actief.json',
                     'voorrang-in-de-stad/scenery/groningen/actief.json?x=1',
                     'voorrang-in-de-stad/scenery/groningen/releases/'+'a'*64+'/gebouwen.bin',
                     'voorrang-in-de-stad/app.js','voorrang-in-de-stad/kaart/1_2.bin',
                     'natuurkunde/scenery/groningen/actief.json'):
            self.assertTrue(ontbrekend_bestand(404,BASE+path,opt),path)
        self.assertTrue(ontbrekend_bestand(404,'https://voorbeeld.nl/voorrang-in-de-stad/scenery/groningen/actief.json',opt))

    def test_actieve_of_onvolledige_vrijgave_blokkeert_per_stad(self):
        for value in (False, '', {}, {'release_id':'a'*64}):
            self.profielen['groningen']['vrijgave'] = value
            self.schrijf()
            self.assertEqual(self.optioneel(), {self.urls['utrecht'],self.urls['amsterdam']})
            self.assertTrue(ontbrekend_bestand(404,self.urls['groningen'],self.optioneel()))
        del self.profielen['groningen']['vrijgave'];self.schrijf()
        self.assertNotIn(self.urls['groningen'], self.optioneel())
        del self.profielen['groningen'];self.schrijf()
        self.assertNotIn(self.urls['groningen'], self.optioneel())

    def test_meerdere_profielen_per_stad(self):
        self.profielen['ander-magnus']={'slug':'groningen','vrijgave':None};self.schrijf()
        self.assertIn(self.urls['groningen'], self.optioneel())
        self.profielen['ander-magnus']['vrijgave']={'release_id':'a'*64};self.schrijf()
        self.assertNotIn(self.urls['groningen'],self.optioneel())
        self.assertIn(self.urls['utrecht'],self.optioneel())

    def test_lokale_marker_of_map_niet_optioneel(self):
        p=self.root/'voorrang-in-de-stad/scenery/groningen/actief.json';p.parent.mkdir(parents=True)
        p.write_text('{}');self.assertNotIn(self.urls['groningen'],self.optioneel())
        p.unlink();p.mkdir();self.assertNotIn(self.urls['groningen'],self.optioneel())

    def test_onleesbare_of_misvormde_profielen_failclosed(self):
        for text in ('[{}]', '{', '{"g": 3}', '{"g":{"vrijgave":null}}'):
            self.profielpad.write_text(text)
            self.assertEqual(self.optioneel(),set(),text)
        self.profielpad.unlink();self.assertEqual(self.optioneel(),set())

class MarkerReacties(unittest.IsolatedAsyncioTestCase):
    async def test_aanwezige_marker_wordt_met_runtimeparser_gecontroleerd(self):
        class Reactie:
            status=200
            headers={'content-type':'application/json'}
            url=BASE+'voorrang-in-de-stad/scenery/groningen/actief.json'
            body=AsyncMock(return_value=b'{}')
        pg=AsyncMock(); pg.evaluate.return_value=False
        paden=scenery_marker_paden(REL)
        self.assertEqual(len(await scenery_marker_fouten(pg,[Reactie()],paden)),1)
        pg.evaluate.assert_awaited_once()
        self.assertIn('leesSceneryMarker',pg.evaluate.call_args.args[0])
        pg.evaluate.return_value=True
        self.assertEqual(await scenery_marker_fouten(pg,[Reactie()],paden),[])
        for status,typ,body in ((200,'text/html',b'<html/>'),(200,'application/json',b'{'),(200,'application/json',b' '*17000),(301,'text/plain',b''),(204,'application/json',b'')):
            with self.subTest(status=status,typ=typ):
                r=Reactie();r.status=status;r.headers={'content-type':typ};r.body=AsyncMock(return_value=body)
                self.assertEqual(len(await scenery_marker_fouten(pg,[r],paden)),1)
        r=Reactie();r.status=404
        self.assertEqual(await scenery_marker_fouten(pg,[r],paden),[]) # separate HTTP gate

if __name__=='__main__':unittest.main()
