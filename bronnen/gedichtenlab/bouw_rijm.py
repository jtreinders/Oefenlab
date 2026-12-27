#!/usr/bin/env python3
"""Bouwt het lab 'Rijm en vorm in gedichten' uit rijm.py en de gedichten in de Tekstenbank.

Schrijft site/nederlands/rijm-en-vorm/data.js. Met --check wordt alleen gecontroleerd of het bestand actueel is.
"""
import difflib, json, os, re, sys
sys.path.insert(0, os.path.dirname(__file__))
from bouw import SITE, laad_bank, kern
from rijm import G

UIT = os.path.join(SITE, 'nederlands', 'rijm-en-vorm', 'data.js')


def canoniek(s):
    """Letters in volgorde van eerste voorkomen: 'baab' wordt 'abba'."""
    m = {}
    return ''.join(m.setdefault(c, 'abcdefgh'[len(m)]) for c in s)


def maak():
    bank, fout, uit, ids = laad_bank(), [], [], set()
    for g in G:
        naam = g['id']
        if naam in ids: fout.append(f'{naam}: dubbel id')
        ids.add(naam)
        gid = 'NL-gedicht-' + g['gedicht']
        if gid not in bank: fout.append(f'{naam}: gedicht {gid} staat niet in de Tekstenbank'); continue
        b, t = bank[gid]
        alle = t['tekst'].split('\n\n')
        if not (len(g['strofen']) == len(g['modern']) == len(g['schema'])):
            fout.append(f'{naam}: strofen, modern en schema zijn niet even lang'); continue
        strofen = []
        for k, (nr, mod, schema) in enumerate(zip(g['strofen'], g['modern'], g['schema'])):
            if not 0 <= nr < len(alle): fout.append(f'{naam}: strofe {nr} bestaat niet'); continue
            orig = alle[nr].split('\n')
            if len(orig) != len(mod): fout.append(f'{naam} strofe {nr}: {len(orig)} regels in het origineel, {len(mod)} modern'); continue
            if len(schema) != len(orig) or not re.fullmatch('[a-h]+', schema):
                fout.append(f'{naam} strofe {nr}: schema {schema} past niet bij {len(orig)} regels')
            if naam != 'sonnet' and canoniek(schema) != schema: fout.append(f'{naam} strofe {nr}: schema {schema} begint niet bij a')
            modern = []
            for o, m in zip(orig, mod):
                modern.append(o[:len(o) - len(o.lstrip())] + m.strip())
                # alleen spelling: ongeveer evenveel woorden en grotendeels dezelfde letters
                if abs(len(o.split()) - len(m.split())) > 2 or difflib.SequenceMatcher(None, kern(o), kern(m)).ratio() < .85:
                    fout.append(f'{naam}: regel lijkt meer dan alleen spelling te veranderen:\n   {o}\n   {m}')
            br = g.get('beginrijm', {}).get(k, [])
            if any(not 0 <= r < len(orig) for r in br): fout.append(f'{naam}: beginrijm in een regel die niet bestaat')
            strofen.append({'nr': nr, 'origineel': orig, 'modern': modern, 'schema': schema, 'beginrijm': br})
        heel = g['strofen'] == list(range(len(alle)))
        uit.append({'id': naam, 'gedicht': gid, 'titel': (lambda x: x.capitalize() if x.isupper() else x)(t['titel'].rstrip('.').strip()), 'auteur': b['auteur'], 'bundel': b['bundel'],
                    'editie': b['editie'], 'bron': b['bron'], 'url': t['url'], 'heel': heel, 'strofen': strofen,
                    'woorden': [list(x) for x in g['woorden']]})
    tekst = ('// Gemaakt door bronnen/gedichtenlab/bouw_rijm.py uit rijm.py. Niet met de hand bewerken.\n'
             '// Origineel uit de Tekstenbank (publiek domein); moderne spelling door Oefenlab, alleen de spelling is aangepast.\n'
             'export default ' + json.dumps(uit, ensure_ascii=False, indent=1) + ';\n')
    return fout, tekst, uit


def main():
    fout, tekst, uit = maak()
    if fout:
        print('\n'.join('FOUT ' + x for x in fout)); sys.exit(1)
    st = [s for g in uit for s in g['strofen']]
    tel = {k: sum(1 for s in st if s['schema'] == k) for k in ('aabb', 'abab', 'abba')}
    samen = f'{len(uit)} gedichten, {len(st)} strofen, schema\'s {tel}, {sum(1 for s in st if s["beginrijm"])} met beginrijm'
    if '--check' in sys.argv:
        oud = open(UIT, encoding='utf-8').read() if os.path.exists(UIT) else ''
        if oud != tekst: print('Rijm en vorm niet actueel: draai python3 bronnen/gedichtenlab/bouw_rijm.py'); sys.exit(1)
        print('Rijm en vorm actueel: ' + samen + '.'); return
    os.makedirs(os.path.dirname(UIT), exist_ok=True)
    open(UIT, 'w', encoding='utf-8').write(tekst)
    print('Rijm en vorm gebouwd: ' + samen + '.')


if __name__ == '__main__':
    main()
