#!/usr/bin/env python3
"""Bouwt de wiskundelabs uit bronnen/wiskundelab naar site/wiskunde/<id>.html.

Per lab staat in labs/<id>/:
  meta.json   {"titel", "ondertitel", "beschrijving", "beeldnaam"}, optioneel "paginatitel" (titel in tabblad en zoekmachines)
  docent.html de inhoud van het blok "Voor de docent"
  lab.js      het object LAB en de vragen (gebruikt motor.js)
  lab.css     (mag ontbreken) extra opmaak voor dit lab
  hulp.js     (mag ontbreken) `const HULP={…}`: hulpteksten bij de uitlegstappen (zet HULP in LAB en geef elke stap een id)
  "scripts" in meta.json (mag ontbreken): losse scripts naast het lab in site/wiskunde/, bijvoorbeeld uitlegbeeld.js voor de animaties in hulp.js
  "delen" in meta.json: gedeelde stukken uit delen/<naam>.js en .css (bijv. driehoek)

Gebruik:
  python3 bronnen/wiskundelab/bouw.py            alles bouwen
  python3 bronnen/wiskundelab/bouw.py <id>       één lab bouwen
  python3 bronnen/wiskundelab/bouw.py --check    controleren of site/ gelijk is aan de bron
"""
import html
import sys as _sys_over; from pathlib import Path as _P_over  # blok 'Over dit onderdeel' (tools/over_onderdeel.py)
_sys_over.path[:0] = [str(p / 'tools') for p in [_P_over(__file__).resolve().parents[2], *[_P_over.cwd(), *_P_over.cwd().parents]] if (p / 'tools/over_onderdeel.py').is_file()][:1]
from over_onderdeel import voeg_toe as over_onderdeel
import json
import sys
from pathlib import Path

BRON = Path(__file__).resolve().parent
ROOT = BRON.parent.parent
SITE = ROOT / 'site' / 'wiskunde'


def bouw(lab_id: str) -> str:
    map_ = BRON / 'labs' / lab_id
    meta = json.loads((map_ / 'meta.json').read_text(encoding='utf-8'))
    delen = meta.get('delen', [])
    css = '\n'.join([(BRON / 'delen' / f'{d}.css').read_text(encoding='utf-8').strip() for d in delen if (BRON / 'delen' / f'{d}.css').exists()]
                     + ([(map_ / 'lab.css').read_text(encoding='utf-8').strip()] if (map_ / 'lab.css').exists() else []))
    js_delen = ''.join((BRON / 'delen' / f'{d}.js').read_text(encoding='utf-8') for d in delen)
    # hulp.js (mag ontbreken): hulpteksten bij de uitlegstappen; de knoppen komen uit site/gedeeld/uitleghulp.js
    hulp = (map_ / 'hulp.js').read_text(encoding='utf-8') if (map_ / 'hulp.js').exists() else ''
    vervang = {
        '{{ID}}': lab_id,
        '{{PAGINATITEL}}': html.escape(meta.get('paginatitel', meta['titel'])),
        '{{TITEL}}': html.escape(meta['titel']),
        '{{ONDERTITEL}}': html.escape(meta['ondertitel']),
        '{{BESCHRIJVING}}': html.escape(meta['beschrijving']),
        '{{BEELDNAAM}}': html.escape(meta.get('beeldnaam', 'Het beeld')),
        '{{CSS}}': css,
        '{{DOCENT}}': (map_ / 'docent.html').read_text(encoding='utf-8').rstrip(),
        '{{MOTOR}}': (BRON / 'motor.js').read_text(encoding='utf-8').rstrip(),
        '{{HULPSCRIPT}}': ('\n<script src="../gedeeld/uitleghulp.js"></script>' if hulp else '') + ''.join(f'\n<script src="{x}"></script>' for x in meta.get('scripts', [])),
        '{{LAB}}': (js_delen + hulp + (map_ / 'lab.js').read_text(encoding='utf-8')).rstrip(),
    }
    uit = (BRON / 'sjabloon.html').read_text(encoding='utf-8')
    for k, v in vervang.items():
        uit = uit.replace(k, v)
    return uit


def main(argv):
    check = '--check' in argv
    ids = [a for a in argv if not a.startswith('--')] or sorted(p.name for p in (BRON / 'labs').iterdir() if p.is_dir())
    fout = 0
    for lab_id in ids:
        doel = SITE / f'{lab_id}.html'
        nieuw = over_onderdeel(f'wiskunde/{lab_id}.html', bouw(lab_id))
        if check:
            if not doel.exists() or doel.read_text(encoding='utf-8') != nieuw:
                print(f'AFWIJKING  {doel.relative_to(ROOT)} is niet gelijk aan de bron. Draai bouw.py {lab_id}.')
                fout += 1
            else:
                print(f'ok  {doel.relative_to(ROOT)}')
        else:
            doel.write_text(nieuw, encoding='utf-8')
            print(f'gebouwd  {doel.relative_to(ROOT)}')
    return 1 if fout else 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
