#!/usr/bin/env python3
"""Bouw overdrachtsapps buiten de site en behoud de bestaande site-integratie.

Gebruik: python3 bronnen/bouw-overdracht.py APP --uit /tmp/oefenlab-bouw
De oorspronkelijke bronbestanden blijven intact. Kopieer uitvoer pas na vergelijking.
"""
import argparse
from pathlib import Path
import shutil
import subprocess
import tempfile

ROOT = Path(__file__).resolve().parents[1]
APPS = ('druk', 'hefbomen', 'ecosysteemlab', 'verkeerslab', 'rekenmachine',
        'boerenlab', 'spijsverteringslab')


def bouw(app, uitvoer):
    with tempfile.TemporaryDirectory(prefix='oefenlab-bouw-') as tmp:
        werk = Path(tmp) / app
        shutil.copytree(ROOT / 'bronnen' / app, werk)
        if app in ('druk', 'hefbomen', 'verkeerslab'):
            naam = 'hefbomen-katrollen' if app == 'hefbomen' else app
            rel = Path('natuurkunde') / (naam + '.html')
            doel = werk / (app + '-deliverables') / rel
            doel.parent.mkdir(parents=True)
            subprocess.run(['python3', f'{app}-work/build.py'], cwd=werk, check=True)
            bestanden = [(doel, rel)]
        elif app == 'ecosysteemlab':
            subprocess.run(['python3', 'bron/build.py'], cwd=werk, check=True)
            bestanden = [(werk / 'bron/dist/biologie/ecosysteemlab.html',
                          Path('biologie/ecosysteemlab.html'))]
        elif app == 'rekenmachine':
            (werk / 'site/wiskunde').mkdir(parents=True)
            subprocess.run(['python3', 'build.py'], cwd=werk, check=True)
            bestanden = [(werk / 'site/wiskunde/rekenmachine.html',
                          Path('wiskunde/rekenmachine.html'))]
        elif app == 'boerenlab':
            subprocess.run(['python3', 'build.py'], cwd=werk, check=True)
            bestanden = [(werk / f'boerenlab-{deel}.html',
                          Path(f'aardrijkskunde/boerenlab-{deel}.html'))
                         for deel in ('sahel', 'groningen')]
        else:
            subprocess.run(['sh', 'build.sh'], cwd=werk, check=True)
            bestanden = [(werk / 'uit/spijsverteringslab.html',
                          Path('biologie/spijsvertering/spijsverteringslab.html'))]
        for bron, rel in bestanden:
            tekst = bron.read_text()
            if app == 'boerenlab':
                regels = tekst.splitlines()
                regels = [r for r in regels if 'fonts.gstatic.com' not in r
                          and 'rel="preconnect"' not in r]
                regels = ['<link rel="stylesheet" href="../gedeeld/lettertypen.css">'
                          if 'fonts.googleapis.com' in r else r for r in regels]
                tekst = '\n'.join(regels) + '\n'
                tekst = tekst.replace('</body>',
                    '\n<script src="../terug.js" data-plek="linksonder" defer></script>\n</body>')
            elif app == 'spijsverteringslab':
                tekst = tekst.replace('href="/biologie"', 'href="../../index.html#biologie"')
                tekst = tekst.replace("href:'/biologie'", "href:'../../index.html#biologie'")
                tekst = tekst.replace('</body>',
                    '<script src="../../terug.js" defer></script>\n</body>')
            elif app in ('rekenmachine', 'verkeerslab'):
                tekst = tekst.replace('defer></script></body></html>',
                                      'defer></script>\n</body></html>')
            doel = uitvoer / rel
            doel.parent.mkdir(parents=True, exist_ok=True)
            doel.write_text(tekst)
            print(doel)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('app', choices=APPS)
    parser.add_argument('--uit', type=Path, required=True)
    args = parser.parse_args()
    if args.uit.resolve().is_relative_to(ROOT / 'site'):
        parser.error('Bouw eerst buiten site/ en vergelijk de uitvoer.')
    bouw(args.app, args.uit)
