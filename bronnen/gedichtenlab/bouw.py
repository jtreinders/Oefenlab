#!/usr/bin/env python3
"""Bouwt het lab 'Stijlfiguren in gedichten' uit fragmenten.py en de gedichten in de Tekstenbank.

Schrijft:
- site/nederlands/stijlfiguren-in-gedichten/data.js  (fragmenten: origineel + moderne spelling + vragen)
- site/nederlands/tekstenbank/data/gedichten-spelling.json  (alleen de moderne spelling, per gedicht-ID en strofe)
Met --check wordt alleen gecontroleerd of beide bestanden actueel zijn.
"""
import difflib, glob, json, os, re, sys, unicodedata
sys.path.insert(0, os.path.dirname(__file__))
from fragmenten import FRAGMENTEN

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
SITE = os.path.join(ROOT, 'site')
UIT_LAB = os.path.join(SITE, 'nederlands', 'stijlfiguren-in-gedichten', 'data.js')
UIT_BANK = os.path.join(SITE, 'nederlands', 'tekstenbank', 'data', 'gedichten-spelling.json')
STAPPEN = {'beeld', 'regel', 'figuur'}


def laad_bank():
    d = {}
    for f in sorted(glob.glob(os.path.join(SITE, 'nederlands', 'tekstenbank', 'data', 'gedichten-[0-9]*.json'))):
        for b in json.load(open(f, encoding='utf-8'))['bundels']:
            for g in b['teksten']:
                d[g['id']] = (b, g)
    return d


def kern(t):
    """Vergelijkbare vorm van een regel: alleen letters, kleine letters, zonder accenten."""
    t = unicodedata.normalize('NFKD', t.lower())
    return re.sub(r'[^a-z]', '', t)


def maak():
    bank, fout, uit, spelling, ids = laad_bank(), [], [], [], set()
    for f in FRAGMENTEN:
        naam = f['id']
        if naam in ids: fout.append(f'{naam}: dubbel id')
        ids.add(naam)
        gid = 'NL-gedicht-' + f['gedicht']
        if gid not in bank: fout.append(f'{naam}: gedicht {gid} staat niet in de Tekstenbank'); continue
        b, g = bank[gid]
        strofen = g['tekst'].split('\n\n')
        if not 0 <= f['strofe'] < len(strofen): fout.append(f'{naam}: strofe {f["strofe"]} bestaat niet'); continue
        orig = strofen[f['strofe']].split('\n')
        mod = f['modern']
        if len(orig) != len(mod): fout.append(f'{naam}: {len(orig)} regels in het origineel, {len(mod)} in de moderne spelling'); continue
        modern = []
        for o, m in zip(orig, mod):
            inspring = o[:len(o) - len(o.lstrip())]
            modern.append(inspring + m.strip())
            # alleen spelling: evenveel woorden en grotendeels dezelfde letters
            wo, wm = o.split(), m.split()
            if abs(len(wo) - len(wm)) > 1 or difflib.SequenceMatcher(None, kern(o), kern(m)).ratio() < .85:
                fout.append(f'{naam}: regel lijkt meer dan alleen spelling te veranderen:\n   {o}\n   {m}')
        for i, v in enumerate(f['vragen']):
            w = f'{naam} vraag {i + 1}'
            if v['stap'] not in STAPPEN: fout.append(f'{w}: onbekende stap')
            for r in v.get('markeer', []) + (v['goed'] if v['stap'] == 'regel' else []):
                if not 0 <= r < len(orig): fout.append(f'{w}: regel {r} bestaat niet')
            if v['stap'] == 'regel':
                if not v['goed'] or 'opties' in v: fout.append(f'{w}: regelvraag heeft goed = lijst met regels en geen opties')
            elif v['goed'] not in v['opties'] or len(set(v['opties'])) != len(v['opties']) or len(v['opties']) < 3:
                fout.append(f'{w}: het goede antwoord moet één van minstens drie verschillende opties zijn')
            elif any(o not in v['opties'] or o == v['goed'] for o in v.get('ook', [])):
                fout.append(f'{w}: ook-goed moet een andere optie uit de lijst zijn')
            if not v.get('uitleg'): fout.append(f'{w}: uitleg ontbreekt')
        uit.append({'id': naam, 'gedicht': gid, 'strofe': f['strofe'], 'titel': g['titel'].rstrip('.').strip(), 'auteur': b['auteur'],
                    'bundel': b['bundel'], 'editie': b['editie'], 'bron': b['bron'], 'url': g['url'], 'bewijs': b['bewijs'],
                    'origineel': orig, 'modern': modern, 'woorden': [list(x) for x in f['woorden']], 'vragen': f['vragen']})
        spelling.append({'gedicht': gid, 'strofe': f['strofe'], 'tekst_modern': '\n'.join(modern)})
    lab = ('// Gemaakt door bronnen/gedichtenlab/bouw.py uit fragmenten.py. Niet met de hand bewerken.\n'
           '// Origineel uit de Tekstenbank (publiek domein); moderne spelling door Oefenlab, alleen de spelling is aangepast.\n'
           'export default ' + json.dumps(uit, ensure_ascii=False, indent=1) + ';\n')
    bankjson = json.dumps({'schema_versie': 1,
                           'toelichting': 'Moderne spelling van een aantal strofen uit gedichten-*.json, voor het lab Stijlfiguren in gedichten. '
                                          'Alleen de spelling is aangepast door Oefenlab; woorden, woordvolgorde en ritme zijn gelijk gebleven. '
                                          'De originele tekst in gedichten-*.json blijft de bron.',
                           'fragmenten': spelling}, ensure_ascii=False, indent=1) + '\n'
    return fout, lab, bankjson, uit


def main():
    fout, lab, bankjson, uit = maak()
    if fout:
        print('\n'.join('FOUT ' + x for x in fout)); sys.exit(1)
    n = {s: sum(1 for f in uit for v in f['vragen'] if v['stap'] == s) for s in sorted(STAPPEN)}
    if '--check' in sys.argv:
        oud = [open(p, encoding='utf-8').read() if os.path.exists(p) else '' for p in (UIT_LAB, UIT_BANK)]
        if oud != [lab, bankjson]: print('Gedichtenlab niet actueel: draai python3 bronnen/gedichtenlab/bouw.py'); sys.exit(1)
        print(f'Gedichtenlab actueel: {len(uit)} fragmenten, vragen per stap {n}.'); return
    os.makedirs(os.path.dirname(UIT_LAB), exist_ok=True)
    open(UIT_LAB, 'w', encoding='utf-8').write(lab)
    open(UIT_BANK, 'w', encoding='utf-8').write(bankjson)
    print(f'Gedichtenlab gebouwd: {len(uit)} fragmenten, vragen per stap {n}.')


if __name__ == '__main__':
    main()
