#!/usr/bin/env python3
"""Voeg uitsluitend gevalideerde ontbrekende renderblokleden toe in *staging*.

Behoud alle bestaande leden byte-identiek. Pas de blokcatalogus pas aan wanneer
ieder nieuw geometrie-/fotolid daadwerkelijk aanwezig is en bij de opgegeven
RD-grid past. Uitkomst: alleen aangepaste pakketten, apart net.bin, bronhashes.
"""
import argparse
import gzip
import hashlib
import json
from pathlib import Path
import struct


def sha(data): return hashlib.sha256(data).hexdigest()


def valideer_lid(lid, i, j, x0, y0):
    if len(lid)<8:raise ValueError('te kort bloklid')
    gz,jpg=struct.unpack_from('<II',lid)
    if gz<10 or jpg<4 or 8+gz+jpg!=len(lid):raise ValueError('ongeldige bloklidlengte')
    raw=gzip.decompress(lid[8:8+gz]); hl,=struct.unpack_from('<I',raw)
    if hl<2 or 4+hl>len(raw):raise ValueError('ongeldige geometrieheader')
    H=json.loads(raw[4:4+hl]); subs=H.get('subs',[])
    verwacht=[[x0+i*500+a,y0+j*500+b] for a in (125,375) for b in (125,375)]
    if [q.get('c') for q in subs]!=verwacht or any(not isinstance(q.get('v'),dict) for q in subs):
        raise ValueError(f'blok {i}_{j}: subtegels, RD-grid of vlakcatalogus ongeldig')
    foto=lid[8+gz:]
    if H.get('p')==2:
        if foto[:4]!=b'RIFF' or foto[8:12]!=b'WEBP':raise ValueError('p2 vereist WebP')
    elif foto[:2]!=b'\xff\xd8':raise ValueError('p1 vereist JPEG')
    return H


def lees_pakket(data, a, b):
    if len(data)<4:raise ValueError('te korte pakketheader')
    n,=struct.unpack_from('<I',data)
    if n<1 or n>4 or len(data)<4+12*n:raise ValueError('ongeldige lidcount')
    leden={};ranges=[]
    for k in range(n):
        i,j,o,l=struct.unpack_from('<hhII',data,4+k*12)
        q=(i,j)
        if q in leden or (i>>1,j>>1)!=(a,b) or o<4+12*n or l<8 or o+l>len(data):raise ValueError('ongeldig bestaand bloklid')
        leden[q]=data[o:o+l];ranges.append((o,o+l))
    ranges.sort()
    if any(v[0]<u[1] for u,v in zip(ranges,ranges[1:])):raise ValueError('overlappende blokleden')
    return leden


def pakket_bytes(leden):
    if not 1<=len(leden)<=4:raise ValueError('ongeldig aantal leden')
    head=struct.pack('<I',len(leden));body=b'';o=4+12*len(leden)
    for (i,j),lid in sorted(leden.items()):
        head+=struct.pack('<hhII',i,j,o+len(body),len(lid));body+=lid
        body+=b'\0'*(-len(body)%4)
    return head+body


def maak(bron, bestaande, nieuwe, doel):
    net=json.loads(gzip.decompress(bron)); blok=set(net['blok']); x0,y0=net.get('x0',[-2000,-2000]); groepen={}
    for (i,j),data in nieuwe.items():
        if f'{i}_{j}' in blok:raise ValueError('geen bestaande blokken vervangen')
        valideer_lid(data,i,j,x0,y0);groepen.setdefault((i>>1,j>>1),{})[(i,j)]=data
    writes={};details=[]
    for (a,b),toe in groepen.items():
        naam=f'{a}_{b}.bin';p=bestaande/naam
        geregistreerd={(i,j) for i in (2*a,2*a+1) for j in (2*b,2*b+1) if f'{i}_{j}' in blok}
        ond=p.read_bytes() if p.exists() else None
        leden=lees_pakket(ond,a,b) if ond is not None else {}
        if not geregistreerd<=set(leden):raise ValueError(f'bestaand pakket {naam} ontbreekt of mist geregistreerde leden')
        if set(leden)&set(toe):raise ValueError(f'pakket {naam} bevat het nieuwe blok al; niet overschrijven')
        for (i,j),lid in leden.items():valideer_lid(lid,i,j,x0,y0)
        uit=pakket_bytes({**leden,**toe});her=lees_pakket(uit,a,b)
        if any(her[k]!=v for k,v in leden.items()):raise ValueError('bestaande bytes gewijzigd')
        writes[naam]=uit;details.append({'pakket':naam,'bron_sha256':sha(ond) if ond else None,'kandidaat_sha256':sha(uit),'behouden_leden':len(leden),'nieuwe_leden':[f'{i}_{j}' for i,j in toe]})
    if doel.exists():raise ValueError('kandidaatdoel moet een nieuwe map zijn')
    net['blok']=sorted(blok|{f'{i}_{j}' for i,j in nieuwe}); kandidaat=gzip.compress(json.dumps(net,ensure_ascii=False,separators=(',',':')).encode(),mtime=0,compresslevel=9)
    doel.mkdir();(doel/'kaart').mkdir()
    for naam,data in writes.items():(doel/'kaart'/naam).write_bytes(data)
    (doel/'net.bin').write_bytes(kandidaat)
    manifest={'bron_net_sha256':sha(bron),'kandidaat_net_sha256':sha(kandidaat),'toegevoegd':len(nieuwe),'pakketten':details,'status':'staging-niet-gepubliceerd'}
    (doel/'manifest.json').write_text(json.dumps(manifest,indent=2)+'\n');return manifest


def main():
    p=argparse.ArgumentParser(description=__doc__);p.add_argument('bron',type=Path);p.add_argument('bestaande_kaart',type=Path);p.add_argument('doel',type=Path);p.add_argument('--lid',nargs=3,metavar=('I','J','BESTAND'),action='append',required=True);a=p.parse_args()
    leden={(int(i),int(j)):Path(f).read_bytes() for i,j,f in a.lid}
    if len(leden)!=len(a.lid):p.error('dubbel lid')
    print(json.dumps(maak(a.bron.read_bytes(),a.bestaande_kaart,leden,a.doel),indent=2))

if __name__=='__main__':main()
