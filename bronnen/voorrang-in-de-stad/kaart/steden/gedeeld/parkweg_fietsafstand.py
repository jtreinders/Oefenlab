#!/usr/bin/env python3
"""Schrijf een *aparte* kandidaat van Groningen net.bin na exact bronmatch.

Vereist eerst runtime-ondersteuning voor het optionele `fietsAfstand` veld.
Geen hoogte, weg-ID, geometrie of rijrichting wordt gewijzigd.
"""
import argparse
import gzip
import hashlib
import json
from pathlib import Path

ORIGIN = [233500, 582500]
GEOMETRIE = '79805e73f22e94a12e4a1103013d0dceb952a46be72cbc417a0fd4fd074a6c6c'
VELD = [4.15, None]


def pas_toe(net):
    if net.get('o') != ORIGIN:
        raise ValueError('parkwegcorrectie alleen voor Groningen')
    kandidaten = [(i, w) for i, w in enumerate(net['wegen'])
                  if w.get('n') == 'Parkweg' and
                  hashlib.sha256(json.dumps(w.get('p'), separators=(',', ':')).encode()).hexdigest() == GEOMETRIE]
    if len(kandidaten) != 1:
        raise ValueError('Parkweg-geometrie niet eenduidig; opnieuw inmeten, niets aanpassen')
    nummer, weg = kandidaten[0]
    if weg.get('a') != 977 or weg.get('b') != 967 or weg.get('w') != 14 or not weg.get('fi'):
        raise ValueError('wegmetadata gewijzigd; opnieuw inmeten, niets aanpassen')
    bestaand = weg.get('fietsAfstand')
    if bestaand is not None and bestaand != VELD:
        raise ValueError('andere fietsAfstand bestaat; niets overschrijven')
    weg['fietsAfstand'] = list(VELD)
    return nummer


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('bron', type=Path, help='originele gzip net.bin, uitsluitend lezen')
    p.add_argument('kandidaat', type=Path, help='nieuw gzipbestand, niet dezelfde weg')
    a = p.parse_args()
    if a.bron.resolve() == a.kandidaat.resolve() or a.kandidaat.exists():
        p.error('doel moet een nieuw afzonderlijk bestand zijn')
    data = a.bron.read_bytes()
    net = json.loads(gzip.decompress(data))
    nummer = pas_toe(net)
    uit = gzip.compress(json.dumps(net, ensure_ascii=False, separators=(',', ':')).encode(), compresslevel=9, mtime=0)
    with a.kandidaat.open('xb') as f:
        f.write(uit)
    print(json.dumps({'wegvak': nummer, 'bron_sha256': hashlib.sha256(data).hexdigest(),
                      'kandidaat_sha256': hashlib.sha256(uit).hexdigest(), 'fietsAfstand': VELD}, indent=2))


if __name__ == '__main__':
    main()
