"""Regressietests voor `build.py --check`. Draaien: python3 bronnen/toetslab/tests/build-check.py"""
import contextlib, hashlib, importlib.util, io, os, pathlib, shutil, subprocess, sys, tempfile, unittest

sys.dont_write_bytecode = True
BUILD = pathlib.Path(__file__).resolve().parent.parent / 'build.py'
spec = importlib.util.spec_from_file_location('toetslab_build', BUILD)
build = importlib.util.module_from_spec(spec); spec.loader.exec_module(build)


def momentopname(*mappen):
    res = {}
    for m in mappen:
        for p in sorted(pathlib.Path(m).rglob('*')):
            res[str(p)] = (p.is_dir(), None if p.is_dir() else hashlib.sha256(p.read_bytes()).hexdigest(), p.stat().st_mtime_ns)
    return res


class CheckTests(unittest.TestCase):
    def setUp(self):
        self.tmp = pathlib.Path(tempfile.mkdtemp(prefix='toetslab-test-'))
        self.addCleanup(shutil.rmtree, self.tmp, True)
        build.bouw(self.tmp / 'ref', stil=True)
        self.site = self.tmp / 'site-toetslab'
        shutil.copytree(self.tmp / 'ref/site/toetslab', self.site)
        (self.site / 'index.html').write_text('<!-- handmatig -->\n')

    def run_check(self):
        buf = io.StringIO()
        with contextlib.redirect_stdout(buf):
            code = build.check(self.site)
        return code, buf.getvalue()

    def test_volledige_overeenkomst(self):
        code, uit = self.run_check()
        self.assertEqual(code, 0, uit)

    def test_canonical_blijft_bij_extra_head_component(self):
        html = (self.site / 'toetslab.html').read_text()
        self.assertEqual(html.count('<link rel="canonical" href="https://jtreinders.nl/toetslab/toetslab.html">'), 1)
        self.assertIn('gedeeld/onderwijsvisie.js', html.split('</head>')[0])
        self.assertEqual(html.count('<oefenlab-visie>'), 1)

    def test_gewijzigd_bestand(self):
        bank = self.site / 'banken/water.vragen.js'
        bank.write_bytes(bank.read_bytes() + b'\n')
        code, uit = self.run_check()
        self.assertEqual(code, 1)
        self.assertIn('AFWIJKEND: site/toetslab/banken/water.vragen.js', uit)
        self.assertEqual(uit.count('AFWIJKEND'), 1)

    def test_gewijzigde_hoofdpagina_en_byteverschil(self):
        pagina = self.site / 'toetslab.html'
        pagina.write_bytes(pagina.read_bytes().replace(b'\n', b'\r\n', 1))
        code, uit = self.run_check()
        self.assertEqual(code, 1)
        self.assertIn('AFWIJKEND: site/toetslab/toetslab.html', uit)

    def test_ontbrekend_bestand(self):
        (self.site / 'banken/heelal.vragen.js').unlink()
        (self.site / 'toetslab.html').unlink()
        code, uit = self.run_check()
        self.assertEqual(code, 1)
        self.assertIn('ONTBREEKT: site/toetslab/banken/heelal.vragen.js', uit)
        self.assertIn('ONTBREEKT: site/toetslab/toetslab.html', uit)

    def test_onverwacht_bestand_in_gegenereerde_set(self):
        (self.site / 'banken/oud.vragen.js').write_text('x')
        (self.site / 'banken/sub').mkdir()
        (self.site / 'banken/sub/extra.js').write_text('x')
        code, uit = self.run_check()
        self.assertEqual(code, 1)
        self.assertIn('ONVERWACHT: site/toetslab/banken/oud.vragen.js', uit)
        self.assertIn('ONVERWACHT: site/toetslab/banken/sub/extra.js', uit)

    def test_index_html_blijft_buiten_vergelijking(self):
        (self.site / 'index.html').write_text('totaal andere inhoud')
        self.assertEqual(self.run_check()[0], 0)
        (self.site / 'index.html').unlink()
        self.assertEqual(self.run_check()[0], 0)

    def test_check_schrijft_niets(self):
        (self.site / 'banken/water.vragen.js').write_text('afwijkend')
        out = build.root / 'out'
        out_bestond = out.exists()
        voor = momentopname(self.site, build.d, build.root / 'media', build.root / 'oefenlab-full.css')
        voor_out = momentopname(out) if out_bestond else None
        tmp_voor = {p.name for p in pathlib.Path(tempfile.gettempdir()).glob('toetslab-check-*')}
        for _ in range(2):
            self.assertEqual(self.run_check()[0], 1)
        self.assertEqual(voor, momentopname(self.site, build.d, build.root / 'media', build.root / 'oefenlab-full.css'))
        self.assertEqual(out.exists(), out_bestond)
        if out_bestond:
            self.assertEqual(voor_out, momentopname(out))
        self.assertEqual(tmp_voor, {p.name for p in pathlib.Path(tempfile.gettempdir()).glob('toetslab-check-*')})

    def test_normale_build_ongewijzigd(self):
        # Een normale build schrijft naar out/ naast de bron; kopieer de bron om de echte out/ niet aan te raken.
        kopie = self.tmp / 'kopie'
        shutil.copytree(build.root, kopie, ignore=shutil.ignore_patterns('out', 'tests', '__pycache__'))
        subprocess.run([sys.executable, str(kopie / 'build.py')], check=True, stdout=subprocess.DEVNULL)
        verwacht = build.bestanden(self.tmp / 'ref/site/toetslab')
        gebouwd = build.bestanden(kopie / 'out/site/toetslab')
        self.assertEqual(sorted(verwacht), sorted(gebouwd))
        for n in verwacht:
            self.assertEqual(verwacht[n].read_bytes(), gebouwd[n].read_bytes(), n)
        self.assertTrue((kopie / 'out/toetslab.html').is_file())
        self.assertFalse((kopie / 'out/site/toetslab/index.html').exists())

    def test_cli_exitcodes_vanuit_andere_map(self):
        env = dict(os.environ, PYTHONDONTWRITEBYTECODE='1')
        p = subprocess.run([sys.executable, str(BUILD), '--check'], cwd=self.tmp, env=env, capture_output=True, text=True)
        self.assertIn(p.returncode, (0, 1), p.stderr)
        self.assertEqual(p.returncode == 0, 'geslaagd' in p.stdout)


if __name__ == '__main__':
    unittest.main()
