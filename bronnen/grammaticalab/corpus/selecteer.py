"""Lees docentbesluiten uit CSV; JSON levert uitsluitend de tokenanalyse."""
import csv
import gzip
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent
TOPICS = ('pv', 'wg', 'og', 'lv', 'mv', 'zn', 'lw', 'bn', 'vn')


def decisions(root):
    # Ook een open duplicaat van een lesmateriaalzin mag nooit online komen.
    with (root / '1-zinnen-uit-bron.csv').open(encoding='utf-8-sig', newline='') as f:
        denied = list(csv.DictReader(f, delimiter=';'))
    denied_ids = {r['id'] for r in denied}
    denied_texts = {r['zin'] for r in denied}
    rows = {}
    for path in sorted(root.glob('[2-5]-*.csv')):
        with path.open(encoding='utf-8-sig', newline='') as f:
            for row in csv.DictReader(f, delimiter=';'):
                rows.setdefault(row['id'], []).append(row)
    approved = {}
    for ident, copies in rows.items():
        # Dubbele regels moeten het eens zijn: een afwijzing mag niet verdwijnen.
        if ident in denied_ids or any(r['zin'] in denied_texts for r in copies):
            continue
        if any(r['beoordeling'].strip() != 'goed' or r['zin'] != copies[0]['zin'] for r in copies):
            continue
        suitable = set(TOPICS)
        for row in copies:
            suitable &= {t.strip() for t in row['geschikt_voor'].split(',')}
        approved[ident] = (copies[0]['zin'], suitable)
    return approved


def select(root=ROOT, per_cell=100):
    approved = decisions(root)
    candidates = []
    for name in ('zinnen.json', 'zinnen-tatoeba.json.gz'):
        path = root / name
        with (gzip.open(path, 'rt', encoding='utf-8') if name.endswith('.gz') else path.open(encoding='utf-8')) as f:
            for record in json.load(f)['records']:
                decision = approved.get(record['id'])
                if not decision or record['zin'] != decision[0]:
                    continue
                if record['set'] == 'bron' or not record['licentie'].startswith('CC '):
                    continue
                # Het corpus geeft geen deelzingrenzen. Toon daarom alleen enkelvoudige
                # zinnen: anders zou de app de hele zin als hoofdzin aanwijzen.
                rebuilt = ''.join((' ' if i and t['woordsoort'] != 'lt' else '') + t['tekst'] for i, t in enumerate(record['tokens']))
                if rebuilt != record['zin']:
                    continue
                k = record['kenmerken']
                if k['bijzin'] or k['nevenschikking']:
                    continue
                suitable = decision[1] & set(record['geschikt_voor'])
                if k['passief'] or k['gezegde'] != 'werkwoordelijk':
                    suitable -= {'pv', 'wg', 'og', 'lv', 'mv'}
                if record['niveau_indicatie'] == '1F':
                    for topic, role in [('lv', 'lijdend_voorwerp'), ('mv', 'meewerkend_voorwerp')]:
                        if not record['analyse_hoofdzin'][role]:
                            suitable.discard(topic)
                if suitable:
                    record['geschikt_voor'] = [t for t in TOPICS if t in suitable]
                    candidates.append(record)
    # Stabiele, gespreide deelverzameling, ongeacht CSV-volgorde. De volledige
    # voorraad blijft beschikbaar; niet iedere zin hoeft mee naar de browser.
    selected = {}
    for level in ('1F', '2F', '3F'):
        for topic in TOPICS:
            pool = sorted((r for r in candidates if r['niveau_indicatie'] == level and topic in r['geschikt_voor']), key=lambda r: (r['set'] not in ('open-aanbevolen', 'tatoeba-aanbevolen'), r['id']))
            for r in pool[:per_cell]:
                selected[r['id']] = r
    return sorted(selected.values(), key=lambda r: r['id'])


if __name__ == '__main__':
    print(json.dumps(select(), ensure_ascii=False, separators=(',', ':')))
