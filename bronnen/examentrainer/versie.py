#!/usr/bin/env python3
"""Zet een versie (?v=<hash>) achter de eigen bestanden van de examentrainer, zodat een browser na een
update nooit een oude kern.js of trainer.js uit zijn cache gebruikt (gebeurde op 30-11-2026: oude kern.js +
nieuwe data = formules als $…$).

Gebruik:  python3 bronnen/examentrainer/versie.py          (bijwerken)
          python3 bronnen/examentrainer/versie.py --check  (alleen controleren; foutcode 1 als iets niet klopt)
Draai dit na elke wijziging aan site/examentrainer/*.js, *.css, vormen/, facet/ of lib/.
"""
import hashlib, os, re, sys

MAP = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'site', 'examentrainer')
# volgorde: eerst de bestanden die naar andere verwijzen pas na die andere
VORMEN = sorted('vormen/' + f for f in os.listdir(os.path.join(MAP, 'vormen')) if f.endswith('.json'))
VERWIJZINGEN = [
    ('trainer.js', ['lib/katex/katex.min.js']),
    ('word.js', ['lib/docx.iife.js', 'lib/katex/katex.min.js']),
    ('index.html', ['examentrainer.css', 'lib/katex/katex.min.css', 'kern.js', 'word.js', 'trainer.js']),
    ('digitaal.js', ['lib/katex/katex.min.js', *VORMEN, 'facet/nask1-kb.json']),
    ('digitaal.html', ['examentrainer.css', 'digitaal.css', 'lib/katex/katex.min.css', 'kern.js', 'digitaal-vormen.js', 'digitaal-slot.js', 'digitaal-facet.js', 'digitaal-teken.js', 'digitaal.js']),
]


def h(rel):
    return hashlib.sha256(open(os.path.join(MAP, rel), 'rb').read()).hexdigest()[:10]


def main(check):
    fout = []
    for bestand, doelen in VERWIJZINGEN:
        pad = os.path.join(MAP, bestand)
        tekst = open(pad, encoding='utf-8').read()
        nieuw = tekst
        for doel in doelen:
            patroon = re.compile(r'(["\'])' + re.escape(doel) + r'(\?v=[0-9a-f]*)?\1')
            if not patroon.search(nieuw):
                fout.append(f'{bestand}: verwijzing naar {doel} niet gevonden')
                continue
            nieuw = patroon.sub(lambda m: m.group(1) + doel + '?v=' + h(doel) + m.group(1), nieuw)
        if nieuw != tekst:
            if check:
                fout.append(f'{bestand}: versie achter een bestand klopt niet (draai bronnen/examentrainer/versie.py)')
            else:
                open(pad, 'w', encoding='utf-8').write(nieuw)
                print('bijgewerkt:', bestand)
    for f in fout:
        print('FOUT', f)
    if check and not fout:
        print('versies kloppen')
    return 1 if fout else 0


if __name__ == '__main__':
    sys.exit(main('--check' in sys.argv))
