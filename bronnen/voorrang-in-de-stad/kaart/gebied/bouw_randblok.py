#!/usr/bin/env python3
"""Bouw één ontbrekend renderblok met de bestaande tegelbouwer, zonder netwijziging.

Gebruik een lokaal, geverifieerd landnet. De opgegeven werkmap moet leeg zijn of
exact dezelfde aanvraag bevatten. Publiceer nooit het tussentijdse net: dit
bevat uitsluitend de wegstukken voor de berekening van het tegelterrein.
"""
import argparse
import gzip
import hashlib
import json
from pathlib import Path
import shutil
import subprocess
import sys

from dekking import _raakt_rechthoek

HERE = Path(__file__).resolve().parent


def lokale_wegen(net, i, j, marge=80):
    x0, y0 = net.get('x0', [-2000, -2000]); x, y = x0 + i * 500, y0 + j * 500
    def raakt(w):
        p = list(zip(w['p'][::2], w['p'][1::2])); p = [(a / 10, b / 10) for a,b in p]
        return any(_raakt_rechthoek(a,b,x-marge,y-marge,x+500+marge,y+500+marge) for a,b in zip(p,p[1:]))
    return [w for w in net['wegen'] if raakt(w)]


def hoofd():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('werkmap', type=Path); p.add_argument('net', type=Path); p.add_argument('i', type=int); p.add_argument('j', type=int)
    a = p.parse_args(); W = a.werkmap.resolve(); i,j = a.i,a.j
    data = a.net.read_bytes(); N = json.loads(gzip.decompress(data)); x0,y0 = N.get('x0',[-2000,-2000]); OX,OY = N['o']; k=f'{i}_{j}'
    if k in N['blok']: p.error('blok is al in de bronkaart geregistreerd; deze route is alleen voor ontbrekende blokken')
    werkconfig = {'x':OX+x0+i*500,'y':OY+y0+j*500,'breed':1,'hoog':1,'nulpunt':N['o'],'gridlokalehoek':[x0,y0]}
    aanvraag = {'bron_sha256':hashlib.sha256(data).hexdigest(),'blok':k,**werkconfig}
    manifest=W/'randblok-aanvraag.json'
    if W.exists() and any(W.iterdir()) and (not manifest.is_file() or json.loads(manifest.read_text())!=aanvraag):
        p.error('werkmap niet leeg of andere aanvraag; kies een nieuwe map')
    W.mkdir(parents=True,exist_ok=True); manifest.write_text(json.dumps(aanvraag,indent=2)+'\n')
    for sub in ('stad','osm','app2/blok','uit/pak','uit/kaart'): (W/sub).mkdir(parents=True,exist_ok=True)
    (W/'gebied.json').write_text(json.dumps(werkconfig))
    for script in HERE.glob('*.py'):
        if script.name not in ('bouw.py','bouw_randblok.py'): shutil.copyfile(script,W/script.name)
    # De oorspronkelijke weggeometrie en maten zijn nodig voor het renderterrein.
    wegen = lokale_wegen(N,i,j)
    if not wegen: p.error('geen echte wegen in de randtegel; controleer selectie')
    N={'o':N['o'],'wegen':wegen,'borden':[],'knopen':N['knopen'],'blok':[k], 'x0':[x0,y0]}
    (W/'net.json').write_text(json.dumps(N,ensure_ascii=False,separators=(',',':')))
    # Zoals de korte bouwer: gemeente-eigen boomgegevens optioneel; vegetatie
    # wordt ook rechtstreeks uit AHN/BGT opgebouwd. Geen commerciële bron.
    for name in ('g_Bomen','g_Verkeerslichten'):
        f=W/f'osm/{name}.json'
        if not f.exists():f.write_text('{"type":"FeatureCollection","features":[]}')
    stappen=[('haal.py',),('veg.py',),('lamp.py',),('z.py',),('blok3.py',k),('pak.py','app2/blok','uit/pak'),('bundel.py','uit/pak','uit/kaart')]
    for n, args in enumerate(stappen):
        klaar=W/f'rand-klaar-{n}'; log=W/f'rand-{n}-{args[0]}.log'
        if klaar.exists():continue
        print('randblok',k,'stap',args[0],flush=True)
        with log.open('w') as f: r=subprocess.run([sys.executable,*args], cwd=W,stdout=f,stderr=subprocess.STDOUT)
        if r.returncode or 'MIS ' in log.read_text():
            print(log.read_text()[-1600:],file=sys.stderr);sys.exit(f'onvolledige stap {args[0]}: {log}')
        klaar.touch()
    pak=W/'uit/pak'/f'{k}.bin';assert pak.is_file() and pak.stat().st_size>8
    print(json.dumps({**aanvraag,'status':'renderkandidaat','wegen_brondataset':len(wegen),'lid':str(pak),'sha256':hashlib.sha256(pak.read_bytes()).hexdigest()},indent=2))

if __name__=='__main__':hoofd()
