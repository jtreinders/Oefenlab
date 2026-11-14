"""Bouwt de publicatiekopie in site/aardrijkskunde/weerlab/.
Kopieert html, css en de modules; .mjs wordt .js (Plesk geeft .mjs het verkeerde type).
Tests en documentatie gaan niet mee (tijdelijke triggertest). Geen npm, geen bundel: wat hier staat, komt zo online.

Gebruik: python3 build.py [--check]
--check bouwt in een tijdelijke map, vergelijkt bytegewijs met site/ en schrijft niets."""
from pathlib import Path
import shutil
import sys
import tempfile

SRC = Path(__file__).resolve().parent
DST = SRC.parents[1] / 'site/aardrijkskunde/weerlab'
MAPPEN = ['', 'kern', 'beeld', 'didactiek']


def bouw(doel_map):
    for map_ in MAPPEN:
        for p in sorted((SRC / map_).glob('*')):
            if p.suffix not in ('.html', '.css', '.mjs'):
                continue
            doel = doel_map / map_ / (p.stem + '.js' if p.suffix == '.mjs' else p.name)
            doel.parent.mkdir(parents=True, exist_ok=True)
            doel.write_text(p.read_text(encoding='utf-8').replace('.mjs', '.js'), encoding='utf-8')
    shutil.copytree(SRC / 'beeld/assets', doel_map / 'beeld/assets')


def controleer():
    tmp = Path(tempfile.mkdtemp(prefix='weerlab-check-'))
    try:
        gebouwd = tmp / 'weerlab'
        bouw(gebouwd)
        bestanden = sorted(p.relative_to(gebouwd) for p in gebouwd.rglob('*') if p.is_file())
        meldingen = []
        for rel in bestanden:
            site = DST / rel
            pad = f'site/aardrijkskunde/weerlab/{rel.as_posix()}'
            if not site.is_file():
                meldingen.append(f'ONTBREEKT: {pad} (wel gegenereerd door de bron)')
            elif (gebouwd / rel).read_bytes() != site.read_bytes():
                meldingen.append(f'AFWIJKEND: {pad} (inhoud verschilt van de bouwuitvoer)')
    finally:
        shutil.rmtree(tmp, ignore_errors=True)
    if meldingen:
        print('Weerlab-controle MISLUKT:')
        for m in meldingen:
            print('  ' + m)
        print(f'{len(meldingen)} afwijking(en) van {len(bestanden)} gegenereerde bestanden. '
              'Onderzoek eerst de oorzaak (bron of site gewijzigd?) voordat je "python3 bronnen/weerlab/build.py" draait.')
        return 1
    print(f'Weerlab-controle geslaagd: {len(bestanden)} gegenereerde bestanden zijn bytegelijk aan site/.')
    return 0


if __name__ == '__main__':
    args = sys.argv[1:]
    if args == ['--check']:
        sys.exit(controleer())
    if args:
        sys.exit('Gebruik: python3 build.py [--check]')
    if DST.exists():
        shutil.rmtree(DST)
    bouw(DST)
    print('Weerlab gebouwd:', DST)
