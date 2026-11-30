#!/usr/bin/env python3
"""Zet de afbeeldingen van de examentrainer om van PNG naar WebP (besluit JT 30-11-2026: 430 MB -> ca. 125 MB).

Gebruik, direct na scripts/export_web.py van de Toetsenbank:
    python3 bronnen/examentrainer/webp.py site/examentrainer/data

Wat het doet, per vakbestand in index.json:
- elke afbeelding afbeeldingen/<Bron-ID>/<naam>.png wordt <naam>.webp (kwaliteit 85; breedte en hoogte blijven gelijk);
- in vraagtekst, correctievoorschrift en context wordt {img:<naam>.png} vervangen door {img:<naam>.webp};
- bytes en sha256 in index.json worden bijgewerkt; de PNG wordt verwijderd;
- onderaan wijzigingen.txt komt een regel dat de afbeeldingen zijn omgezet.
Verder verandert er niets aan de tekst. Opnieuw draaien is veilig (al omgezette bestanden worden overgeslagen).
"""
import hashlib, json, os, re, sys
from PIL import Image

KWALITEIT = 85


def main(map_):
    idx_pad = os.path.join(map_, 'index.json')
    idx = json.load(open(idx_pad, encoding='utf-8'))
    voor = na = n = 0
    for vak in idx['vakken']:
        pad = os.path.join(map_, vak['bestand'])
        bank = json.load(open(pad, encoding='utf-8'))
        namen = set()

        def vervang(t, ex):
            def r(m):
                naam = m.group(1).strip()
                if naam.lower().endswith('.png'):
                    namen.add((ex, naam))
                    return '{img:' + naam[:-4] + '.webp}'
                return m.group(0)
            return re.sub(r'\{img:([^}]+)\}', r, t or '')

        for q in bank['vragen']:
            q['tekst'] = vervang(q['tekst'], q['ex'])
            q['cv'] = vervang(q['cv'], q['ex'])
        for k, c in bank['contexten'].items():
            c['tekst'] = vervang(c['tekst'], k.split('|')[0])
        for ex, naam in sorted(namen):
            png = os.path.join(map_, 'afbeeldingen', ex, naam)
            webp = png[:-4] + '.webp'
            if os.path.exists(webp) and not os.path.exists(png):
                continue
            im = Image.open(png)
            if im.mode not in ('RGB', 'RGBA', 'L', 'LA'):
                im = im.convert('RGBA')
            im.save(webp, 'WEBP', quality=KWALITEIT, method=6)
            voor += os.path.getsize(png); na += os.path.getsize(webp); n += 1
            os.remove(png)
        raw = json.dumps(bank, ensure_ascii=False, separators=(',', ':')).encode('utf-8')
        open(pad, 'wb').write(raw)
        vak['bytes'] = len(raw)
        vak['sha256'] = hashlib.sha256(raw).hexdigest()
    open(idx_pad, 'w', encoding='utf-8').write(json.dumps(idx, ensure_ascii=False, separators=(',', ':')))
    regel = f'\nAfbeeldingen omgezet naar WebP (kwaliteit {KWALITEIT}) met bronnen/examentrainer/webp.py: {n} bestanden, {voor/1e6:.1f} MB -> {na/1e6:.1f} MB\n'
    w = os.path.join(map_, 'wijzigingen.txt')
    if os.path.exists(w) and n:
        open(w, 'a', encoding='utf-8').write(regel)
    print(regel.strip())


if __name__ == '__main__':
    main(sys.argv[1])
