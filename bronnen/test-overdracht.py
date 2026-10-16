#!/usr/bin/env python3
"""Voer de overdrachtscontroles uit zonder Chromium, in tijdelijke werkmappen.

Installeer jsdom@30.1.2 buiten de checkout. Geef die npm-prefix op met --deps.
"""
import argparse
from functools import partial
from html.parser import HTMLParser
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile
from threading import Thread
from urllib.parse import quote
from urllib.request import urlopen

from importlib.util import module_from_spec, spec_from_file_location

ROOT = Path(__file__).resolve().parents[1]
sys.dont_write_bytecode = True


def run(args, cwd=ROOT):
    subprocess.run(args, cwd=cwd, check=True)


class Scripts(HTMLParser):
    def __init__(self):
        super().__init__()
        self.scripts = []
        self.current = None

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == 'script' and 'src' not in a:
            kind = a.get('type', '')
            if kind in ('', 'text/javascript', 'application/javascript', 'module'):
                self.current = [kind, '']

    def handle_data(self, data):
        if self.current is not None:
            self.current[1] += data

    def handle_endtag(self, tag):
        if tag == 'script' and self.current is not None:
            self.scripts.append(self.current)
            self.current = None


def main(deps):
    assert (deps / 'node_modules/jsdom').is_dir(), 'Installeer eerst jsdom@30.1.2.'
    run(['python3', 'tools/controleer.py'])
    spec = spec_from_file_location('bouw', ROOT / 'bronnen/bouw-overdracht.py')
    bouw = module_from_spec(spec)
    spec.loader.exec_module(bouw)
    with tempfile.TemporaryDirectory(prefix='oefenlab-tests-') as tmp:
        tmp = Path(tmp)
        uitvoer = tmp / 'site'
        for app in bouw.APPS:
            bouw.bouw(app, uitvoer)
        for p in uitvoer.rglob('*.html'):
            rel = p.relative_to(uitvoer)
            assert p.read_bytes() == (ROOT / 'site' / rel).read_bytes(), str(rel)
        print('8 gebouwde pagina’s exact gelijk aan site/.', flush=True)
        n = 0
        for p in sorted((ROOT / 'site').rglob('*.html')):
            parser = Scripts()
            parser.feed(p.read_text())
            for kind, code in parser.scripts:
                n += 1
                script = tmp / ('inline.mjs' if kind == 'module' else 'inline.js')
                script.write_text(code)
                run(['node', '--check', str(script)])
        for p in sorted((ROOT / 'site').rglob('*.js')):
            # Parse als module zodat de lokale three.js-modules ook geldig zijn.
            script = tmp / 'extern.mjs'
            script.write_bytes(p.read_bytes())
            run(['node', '--check', str(script)])
            n += 1
        print(f'{n} JavaScript-scripts syntactisch gecontroleerd.', flush=True)
        (tmp / 'ecology-test-deps').symlink_to(deps, target_is_directory=True)
        for app in bouw.APPS:
            shutil.copytree(ROOT / 'bronnen' / app, tmp / app)
        for app in ('druk', 'hefbomen', 'verkeerslab'):
            werk = tmp / app
            (werk / 'ecology-test-deps').symlink_to(deps, target_is_directory=True)
            doel = werk / (app + '-deliverables/natuurkunde')
            doel.mkdir(parents=True)
            naam = 'hefbomen-katrollen' if app == 'hefbomen' else app
            shutil.copy2(ROOT / f'site/natuurkunde/{naam}.html', doel)
            run(['node', f'{app}-work/test.cjs'], werk)
        werk = tmp / 'ecosysteemlab'
        (werk / 'ecology-test-deps').symlink_to(deps, target_is_directory=True)
        (werk / 'ecology-meadow').symlink_to(werk, target_is_directory=True)
        doel = werk / 'bron/dist/biologie'
        doel.mkdir(parents=True)
        shutil.copy2(ROOT / 'site/biologie/ecosysteemlab.html', doel)
        for script in ('bron/test-meadow.cjs', 'controle/test-model.cjs',
                       'controle/test-dom.cjs', 'bron/test.js', 'bron/scen.js',
                       'bron/stab.js'):
            run(['node', script], werk)
        werk = tmp / 'boerenlab'
        for naam in ('sim.js', 'sim_gr.js'):
            # Oorspronkelijke scripts verwachten de engine naast het testbestand.
            shutil.copy2(werk / 'tests' / naam, werk / naam)
            run(['node', naam], werk)
    class Stil(SimpleHTTPRequestHandler):
        def log_message(self, *args):
            pass
    with ThreadingHTTPServer(('127.0.0.1', 0),
            partial(Stil, directory=str(ROOT / 'site'))) as server:
        thread = Thread(target=server.serve_forever, daemon=True)
        thread.start()
        try:
            paginas = list((ROOT / 'site').rglob('*.html'))
            for p in paginas:
                rel = p.relative_to(ROOT / 'site')
                with urlopen(f'http://127.0.0.1:{server.server_port}/' + quote(str(rel))) as r:
                    assert r.status == 200 and r.read() == p.read_bytes(), str(rel)
            print(f'{len(paginas)} HTML-pagina’s via HTTP gecontroleerd.', flush=True)
        finally:
            server.shutdown()
    print('Alle controles zonder Chromium geslaagd.', flush=True)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--deps', type=Path, required=True)
    args = parser.parse_args()
    main(args.deps.resolve())
