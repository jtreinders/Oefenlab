#!/usr/bin/env python3
"""Local source guards; no real map, browser, release or request required."""
import collections,importlib.util,tempfile,unittest
from pathlib import Path
HERE=Path(__file__).resolve().parent
spec=importlib.util.spec_from_file_location('bron',HERE/'bouw-atlas-proef.py');b=importlib.util.module_from_spec(spec);spec.loader.exec_module(b)
class Poster(unittest.TestCase):
    def test_variant_stabiel_zeldzaam(self):
        keys=[b.variant('object-'+str(i),f) for i in range(6000) for f in range(3)]
        self.assertEqual(keys,[b.variant('object-'+str(i),f) for i in range(6000) for f in range(3)])
        n=collections.Counter(keys);self.assertEqual(set(n),set(b.KEYS));self.assertTrue(.075<n['speelhal']/len(keys)<.095)
        for k in b.KEYS[:3]:self.assertTrue(.28<n[k]/len(keys)<.33)
    def test_mesh_normalized(self):
        regions={k:[.1,.1,.4,.4] for k in b.KEYS}
        m=b.col_mesh(regions,b.FACES);self.assertEqual(len(m['p']),1296);self.assertEqual(len(m['u']),864);self.assertEqual(len(m['c']),144)
        self.assertTrue(all(10<=v<=40 for v in m['u']));self.assertTrue(all(28.5<=z<=217.5 for z in m['p'][2::3]));self.assertEqual(m['k'],['#ffffff'])
    def test_wrong_frozen_map_rejected_before_output(self):
        with tempfile.TemporaryDirectory() as t:
            p=Path(t);(p/'basis').write_bytes(b'wrong')
            with self.assertRaises(AssertionError): b.main(p/'wrong-art',p/'basis',p/'out')
            self.assertFalse((p/'out').exists())
    def test_wrong_art_rejected_before_output(self):
        with tempfile.TemporaryDirectory() as t:
            p=Path(t);(p/'art').write_bytes(b'wrong')
            with self.assertRaises(AssertionError):b.atlas(p/'art',p/'out.webp')
            self.assertFalse((p/'out.webp').exists())
if __name__=='__main__':unittest.main(verbosity=2)
