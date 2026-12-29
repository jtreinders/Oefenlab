#!/usr/bin/env python3
"""Tijdelijke uitsluiting in de exact gecontroleerde Utrecht-kaartsnapshot.

Hannie Schaftsingel, NWB 601651540: de actuele BGT bevat op de volledige
198-puntshartlijn geen wegdeel en de open 2026 luchtfoto toont bouwterrein.
De bestaande spelmesh heeft langs het volledige traject geen wegdriehoeken.
Niet automatisch opnieuw toepassen op latere builds: zodra werkelijk wegdek en
verkeersfunctie zijn bevestigd kan de weg weer worden opengesteld in het spel.
"""
import argparse
import gzip
import hashlib
import json
from pathlib import Path

BRON_SHA = 'ef59739c2d06b665c67ea005ecac77aa210c00890336f79ed74598e7e6cd865e'
GEOMETRIE = 'aa71ba6266cabd7bcd6708ca2f5a703f99f21da1746e47b97816da6f1805d1a2'


def pas_toe(net):
    if net.get('o') != [136500,455500]:raise ValueError('alleen Utrecht')
    kandidaten=[(i,w) for i,w in enumerate(net['wegen']) if w.get('n')=='Hannie Schaftsingel' and hashlib.sha256(json.dumps(w.get('p'),separators=(',',':')).encode()).hexdigest()==GEOMETRIE]
    if len(kandidaten)!=1:raise ValueError('geometrie niet eenduidig; niets wijzigen')
    i,w=kandidaten[0]
    if i!=6420 or w.get('a')!=5133 or w.get('b')!=5134:raise ValueError('wegmetadata gewijzigd')
    if net['knopen'][w['b']][4][0][0]!=i or len(net['knopen'][w['b']][4])!=1:raise ValueError('niet langer doodlopende tak')
    w.update(au=0,fi=0,ft=0);return i


def main():
    p=argparse.ArgumentParser(description=__doc__);p.add_argument('bron',type=Path);p.add_argument('kandidaat',type=Path);a=p.parse_args()
    if a.kandidaat.exists() or a.bron.resolve()==a.kandidaat.resolve():p.error('doel moet nieuw zijn')
    raw=a.bron.read_bytes()
    if hashlib.sha256(raw).hexdigest()!=BRON_SHA:p.error('andere kaartsnapshot; eerst actuele bron en berijdbaarheid opnieuw controleren')
    net=json.loads(gzip.decompress(raw));i=pas_toe(net);uit=gzip.compress(json.dumps(net,ensure_ascii=False,separators=(',',':')).encode(),mtime=0,compresslevel=9)
    with a.kandidaat.open('xb') as f:f.write(uit)
    print(json.dumps({'wegvak':i,'bron_sha256':BRON_SHA,'kandidaat_sha256':hashlib.sha256(uit).hexdigest(),'status':'tijdelijk-uit-routeaanbod-tot-gevalideerd-wegdek'},indent=2))

if __name__=='__main__':main()
