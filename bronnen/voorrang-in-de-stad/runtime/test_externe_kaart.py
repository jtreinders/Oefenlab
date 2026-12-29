"""Regressie: alleen exacte, extern beheerde kaart ontbreekt in een lokale checkout."""
from pathlib import Path
import sys
import tempfile
import unittest
sys.path.insert(0,str(Path(__file__).resolve().parents[3] / 'tools'))
from browsertest import externe_kaart_afwezig
class TestExterneKaart(unittest.TestCase):
    def test_exacte_route_en_werkelijk_afwezig(self):
        with tempfile.TemporaryDirectory() as d:
            self.assertTrue(externe_kaart_afwezig('voorrang-in-de-stad/index.html',d))
            for rel in ['index.html','scheikunde/reactielab.html','natuurkunde/krachten/index.html','wiskunde/vergelijkingen/index.html','voorrang-in-de-stad/ander.html']:
                self.assertFalse(externe_kaart_afwezig(rel,d),rel)
            p=Path(d)/'voorrang-in-de-stad/net.bin';p.parent.mkdir();p.write_bytes(b'abc')
            self.assertFalse(externe_kaart_afwezig('voorrang-in-de-stad/index.html',d))
if __name__=='__main__':unittest.main()
