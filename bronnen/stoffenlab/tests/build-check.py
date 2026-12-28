"""Regressietests voor `build.py --check`. Draaien: python3 bronnen/stoffenlab/tests/build-check.py"""
import hashlib, pathlib, shutil, subprocess, sys, tempfile, unittest

BRON = pathlib.Path(__file__).resolve().parent.parent
SITE = BRON.parent.parent / 'site'
BESTANDEN = ['scheikunde/stoffenlab.html', 'scheikunde/scheidingslab.html', 'scheikunde/meetlab.html',
             'scheikunde/deeltjeslab.html', 'natuurkunde/gaslab.html', 'natuurkunde/materialenlab.html']


def momentopname(map_):
    return {str(p): (p.is_dir(), None if p.is_dir() else hashlib.sha256(p.read_bytes()).hexdigest(), p.stat().st_mtime_ns)
            for p in sorted(pathlib.Path(map_).rglob('*'))}


class CheckTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.tmp = pathlib.Path(tempfile.mkdtemp(prefix='stoffenlab-test-'))
        shutil.copytree(BRON, cls.tmp / 'bronnen/stoffenlab', ignore=shutil.ignore_patterns('tests', 'out', '__pycache__'))
        for b in BESTANDEN:
            (cls.tmp / 'site' / b).parent.mkdir(parents=True, exist_ok=True)
            shutil.copyfile(SITE / b, cls.tmp / 'site' / b)
        (cls.tmp / 'site/gedeeld').mkdir(parents=True, exist_ok=True)
        for b in ('teclu-beeld.js', 'lab.css', 'niveau.js'):   # gedeelde bestanden die build.py leest
            shutil.copyfile(SITE / 'gedeeld' / b, cls.tmp / 'site/gedeeld' / b)

    @classmethod
    def tearDownClass(cls):
        shutil.rmtree(cls.tmp, True)

    def setUp(self):
        for b in BESTANDEN:
            shutil.copyfile(SITE / b, self.tmp / 'site' / b)

    def check(self):
        r = subprocess.run([sys.executable, '-B', str(self.tmp / 'bronnen/stoffenlab/build.py'), '--check'],
                           capture_output=True, text=True)
        return r.returncode, r.stdout + r.stderr

    def test_overeenkomst_en_schrijft_niets(self):
        voor = momentopname(self.tmp)
        code, uit = self.check()
        self.assertEqual(code, 0, uit)
        self.assertEqual(voor, momentopname(self.tmp))
        self.assertFalse((self.tmp / 'bronnen/stoffenlab/out').exists())

    def test_gewijzigd_bestand_ook_een_byte(self):
        p = self.tmp / 'site/natuurkunde/gaslab.html'
        p.write_bytes(p.read_bytes() + b'\n')
        voor = momentopname(self.tmp)
        code, uit = self.check()
        self.assertEqual(code, 1)
        self.assertIn('AFWIJKEND: site/natuurkunde/gaslab.html', uit)
        self.assertEqual(uit.count('AFWIJKEND'), 1)
        self.assertEqual(voor, momentopname(self.tmp))

    def test_ontbrekend_bestand(self):
        (self.tmp / 'site/scheikunde/meetlab.html').unlink()
        code, uit = self.check()
        self.assertEqual(code, 1)
        self.assertIn('ONTBREEKT: site/scheikunde/meetlab.html', uit)

    def test_gewijzigde_bron(self):
        p = self.tmp / 'bronnen/stoffenlab/src/lab-extra.css'
        oud = p.read_bytes()
        self.addCleanup(p.write_bytes, oud)
        p.write_bytes(oud + b'\n/* wijziging */\n')
        code, uit = self.check()
        self.assertEqual(code, 1)
        self.assertEqual(uit.count('AFWIJKEND'), 6)

    def test_onbekende_optie(self):
        r = subprocess.run([sys.executable, '-B', str(self.tmp / 'bronnen/stoffenlab/build.py'), '--onzin'],
                           capture_output=True, text=True)
        self.assertNotEqual(r.returncode, 0)
        self.assertFalse((self.tmp / 'bronnen/stoffenlab/out').exists())


if __name__ == '__main__':
    unittest.main()
