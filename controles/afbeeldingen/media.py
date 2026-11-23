"""Controleer site/media/catalogus.json: video's en draaiers. Wordt aangeroepen door controleer.py."""
import json, re
from pathlib import Path

def controleer_media(SITE):
    fouten = []
    cat = json.loads((SITE / 'media/catalogus.json').read_text())
    vereist = {'id', 'soort', 'titel', 'onderwerp', 'categorie', 'beschrijving', 'bijschrift', 'zoektermen',
               'onderwijsniveau', 'geschikte_labs', 'gebruikt_in', 'status', 'goedkeuring', 'licentie',
               'licentiestatus', 'breedte', 'hoogte'}
    ids, gebruikt = set(), set()
    veilig = lambda p: isinstance(p, str) and re.fullmatch(r'media/[a-z0-9/.-]+', p) and '..' not in p.split('/')
    for m in cat:
        n = m.get('id', '?')
        f = lambda t: fouten.append(f'media {n}: {t}')
        if vereist - m.keys(): f('ontbrekende velden: ' + ', '.join(sorted(vereist - m.keys()))); continue
        if n in ids: f('dubbele ID')
        ids.add(n)
        if m['status'] not in {'goedgekeurd', 'controle_nodig', 'afgekeurd'}: f('ongeldige status')
        if m['status'] == 'goedgekeurd' and not m['goedkeuring']: f('goedkeuring niet onderbouwd')
        if m['status'] != 'goedgekeurd' and m['gebruikt_in']: f('ongecontroleerd item is gekoppeld')
        if m['soort'] == 'video':
            for veld, kop in (('pad', None), ('poster', b'RIFF')):
                p = m.get(veld)
                if not veilig(p): f(f'onveilig pad in {veld}'); continue
                if not (SITE / p).is_file(): f(f'{veld} ontbreekt'); continue
                gebruikt.add(p)
            if veilig(m.get('pad')) and (SITE / m['pad']).is_file():
                data = (SITE / m['pad']).read_bytes()[:12]
                if data[4:8] != b'ftyp': f('geen MP4-bestand')
            if m.get('geluid') is not False: f('video moet zonder geluid zijn vastgelegd')
        elif m['soort'] == 'draaier':
            if not veilig(m.get('map')): f('onveilige map'); continue
            d = SITE / m['map']
            verwacht = {f'{i:02d}.webp' for i in range(1, m['aantal'] + 1)}
            aanwezig = {p.name for p in d.glob('*.webp')} if d.is_dir() else set()
            if aanwezig != verwacht: f(f'draaierfoto\'s kloppen niet met aantal {m["aantal"]}')
            gebruikt |= {f'{m["map"]}/{x}' for x in aanwezig}
        else:
            f('onbekende soort')
    bestanden = {str(p.relative_to(SITE)) for p in (SITE / 'media').rglob('*') if p.is_file() and p.name != 'catalogus.json'}
    if bestanden - gebruikt: fouten.append('Mediabestanden zonder catalogusregel: ' + ', '.join(sorted(bestanden - gebruikt))[:300])
    return len(cat), fouten
