"""Regressietests voor `build.py --check`. Draaien: python3 bronnen/weerlab/tests/build-check.py"""
import hashlib, pathlib, shutil, subprocess, sys, tempfile, unittest

BRON = pathlib.Path(__file__).resolve().parent.parent
SITE = BRON.parent.parent / 'site/aardrijkskunde/weerlab'


def momentopname(map_):
    return {str(p): (p.is_dir(), None if p.is_dir() else hashlib.sha256(p.read_bytes()).hexdigest(), p.stat().st_mtime_ns)
            for p in sorted(pathlib.Path(map_).rglob('*'))}


class CheckTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.tmp = pathlib.Path(tempfile.mkdtemp(prefix='weerlab-test-'))
        shutil.copytree(BRON, cls.tmp / 'bronnen/weerlab', ignore=shutil.ignore_patterns('tests', '__pycache__'))

    @classmethod
    def tearDownClass(cls):
        shutil.rmtree(cls.tmp, True)

    def setUp(self):
        self.site = self.tmp / 'site/aardrijkskunde/weerlab'
        shutil.rmtree(self.site, True)
        shutil.copytree(SITE, self.site)

    def run_build(self, *args):
        r = subprocess.run([sys.executable, '-B', str(self.tmp / 'bronnen/weerlab/build.py'), *args],
                           capture_output=True, text=True)
        return r.returncode, r.stdout + r.stderr

    def test_overeenkomst_en_schrijft_niets(self):
        voor = momentopname(self.tmp)
        code, uit = self.run_build('--check')
        self.assertEqual(code, 0, uit)
        self.assertEqual(voor, momentopname(self.tmp))

    def test_afwijkend_bestand_ook_een_byte(self):
        p = self.site / 'kern/thermo.js'
        p.write_bytes(p.read_bytes() + b'\n')
        voor = momentopname(self.tmp)
        code, uit = self.run_build('--check')
        self.assertEqual(code, 1)
        self.assertIn('AFWIJKEND: site/aardrijkskunde/weerlab/kern/thermo.js', uit)
        self.assertEqual(uit.count('AFWIJKEND'), 1)
        self.assertEqual(voor, momentopname(self.tmp))

    def test_ontbrekend_bestand_ook_asset(self):
        (self.site / 'wereld.js').unlink()
        asset = next(p for p in (self.site / 'beeld/assets').rglob('*') if p.is_file())
        asset.unlink()
        code, uit = self.run_build('--check')
        self.assertEqual(code, 1)
        self.assertIn('ONTBREEKT: site/aardrijkskunde/weerlab/wereld.js', uit)
        self.assertIn('ONTBREEKT: site/aardrijkskunde/weerlab/beeld/assets/' + asset.name, uit)

    def test_handmatig_bestand_blijft_buiten_controle(self):
        (self.site / 'handmatig.txt').write_text('blijft', encoding='utf-8')
        code, uit = self.run_build('--check')
        self.assertEqual(code, 0, uit)

    def test_gewijzigde_bron(self):
        p = self.tmp / 'bronnen/weerlab/style.css'
        oud = p.read_bytes()
        self.addCleanup(p.write_bytes, oud)
        p.write_bytes(oud + b'\n/* wijziging */\n')
        code, uit = self.run_build('--check')
        self.assertEqual(code, 1)
        self.assertIn('AFWIJKEND: site/aardrijkskunde/weerlab/style.css', uit)

    def test_onbekende_optie_schrijft_niets(self):
        voor = momentopname(self.tmp)
        code, _ = self.run_build('--onzin')
        self.assertNotEqual(code, 0)
        self.assertEqual(voor, momentopname(self.tmp))


if __name__ == '__main__':
    unittest.main()
