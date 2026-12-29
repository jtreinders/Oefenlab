#!/usr/bin/env python3
"""Gecontroleerde waternet-proef in het schema van kaart/steden/*/water.py.
Geen vaaradvies, bathymetrie of publicatie: output heet water-proef.bin.
BGT en NWB zijn brongeometrie, niet bevaarbaarheidsbewijs; waterpeil is streefpeil.
"""
import argparse, base64, gzip, hashlib, json, math
from pathlib import Path
import cv2
import numpy as np
from pyproj import Transformer
from shapely import make_valid
from shapely.geometry import shape, box, LineString, Point, mapping
from shapely.ops import transform, unary_union, substring

def readjson(p):
    p=Path(p);b=p.read_bytes()
    if p.suffix=='.gz':b=gzip.decompress(b)
    return json.loads(b)

def lines(g):
    if g.geom_type=='LineString':return [g]
    return [l for v in getattr(g,'geoms',[]) for l in lines(v)]

def polygons(g):
    if g.geom_type=='Polygon':return [g]
    return [p for v in getattr(g,'geoms',[]) for p in polygons(v)]

def validate_config(c):
    a,b,d,e=c['bbox_rd']
    assert all(v%500==0 for v in (a,b,d,e)) and 0<d-a<=2500 and 0<e-b<=2500, 'Afgebakende 500m-proef vereist'
    assert isinstance(c['waterpeil_nap_m'],(float,int)) and math.isfinite(c['waterpeil_nap_m'])
    assert c['bron_peil'].startswith('https://') and c['bron_nwb'].startswith('https://')
    assert c['status']=='ontwikkelproef' and c['diepte_bekend'] is False
    assert isinstance(c['nwb_vwk_ids'],list) and c['nwb_vwk_ids'] and all(isinstance(v,int) for v in c['nwb_vwk_ids'])
    assert c['origin_rd']==[233500,582500], 'Huidige korte builder gebruikt dit nulpunt'
    return a,b,d,e

def polydata(doc,cols):
    assert doc['type']=='FeatureCollection' and '28992' in doc.get('crs',{}).get('properties',{}).get('name',''), 'BGT moet expliciet in EPSG:28992 zijn'
    G=[]
    for f in doc['features']:
        p=f['properties']
        if p.get('eindRegistratie') or p.get('objectEindTijd') or p.get('bgt-status','bestaand')!='bestaand':continue
        if cols and p.get('relatieveHoogteligging',0)!=0:continue
        if f['geometry']:G+=polygons(make_valid(shape(f['geometry'])))
    return unary_union(G)

def raster(g,a,b,d,e):
    rs=np.zeros((e-b,d-a),np.uint8)
    def ring(r):return np.round([[(x-a-.5)*16,(e-y-.5)*16] for x,y in r.coords]).astype(np.int32)
    for p in polygons(g):
        cv2.fillPoly(rs,[ring(p.exterior)],1,shift=4)
        for h in p.interiors:cv2.fillPoly(rs,[ring(h)],0,shift=4)
    return rs

def veld(rs,a,b,d,e,origin):
    # Dit is afstand tot de grens van het ontwikkelvlak, NIET waterdiepte.
    pad=np.pad(rs,1);D=cv2.distanceTransform(pad,cv2.DIST_L2,5)[1:-1,1:-1]
    F=np.clip(np.round(D*12),0,255).astype(np.uint8);T=64;ht,bt=-(-F.shape[0]//T),-(-F.shape[1]//T)
    ix=np.zeros((ht,bt),np.uint16);bl=[]
    for i in range(ht):
        for j in range(bt):
            q=F[i*T:(i+1)*T,j*T:(j+1)*T]
            if q.any():
                t=np.zeros((T,T),np.uint8);t[:q.shape[0],:q.shape[1]]=q;bl.append(t);ix[i,j]=len(bl)
    enc=gzip.compress(ix.astype('<u2').tobytes()+b''.join(t.tobytes() for t in bl),mtime=0)
    return dict(x=a-origin[0],y=e-origin[1],b=bt,h=ht,t=T,gz=base64.b64encode(enc).decode()),D

def bouw(c,bgt,nwb,brug,base=None):
    a,b,d,e=validate_config(c);OX,OY=c['origin_rd']
    bbox=box(a,b,d,e)
    # Bron-GeoJSON is RD voor BGT, WGS84 voor NWB (geen ongedocumenteerde CRS-gok).
    W=polydata(bgt,True).intersection(bbox)
    U=polydata(brug,False).intersection(bbox)
    if W.is_empty:raise ValueError('Geen echte BGT-wateroppervlakken in proefgebied')
    assert nwb['type']=='FeatureCollection' and (not nwb.get('crs') or '4326' in nwb['crs'].get('properties',{}).get('name','') or 'CRS84' in nwb['crs'].get('properties',{}).get('name','')), 'NWB moet WGS84 GeoJSON zijn'
    tf=Transformer.from_crs(4326,28992,always_xy=True).transform
    candidates=[]
    ids=set(c['nwb_vwk_ids'])
    for f in nwb['features']:
        p=f['properties'];wid=p['vwk_id']
        if wid not in ids:continue
        for line in lines(transform(tf,shape(f['geometry'])).intersection(bbox.buffer(-8))):
            if line.length>20:candidates.append((wid,p['vwg_naam'],line))
    if not candidates:raise ValueError('Geen aangewezen NWB-lijnen binnen proefgebied')
    # Geen bruggen of sluizen zonder geverifieerde doorvaart. Mijd bekende BGT brugvlakken ruim.
    # De corridor is louter een begrensd ontwikkelvlak en geen toegangs- of dieptekaart.
    corridor=unary_union([L.buffer(55) for _,_,L in candidates]).intersection(W).difference(U.buffer(15)).intersection(bbox.buffer(-4))
    safe=corridor.buffer(-7);P=[]
    for wid,name,L in candidates:
        for seg in lines(L.intersection(safe)):
            if seg.length<45:continue
            # Echte bronlijnen behouden; geen automatische verplaatsing naar hypothetische geulen.
            # Segmenteren op 3m en 170m volgens oorspronkelijke schema.
            seg=seg.segmentize(3)
            P.append((wid,name,seg))
    if not P:raise ValueError('Geen conservatieve NWB-corridor binnen BGT water, buiten bruggen')
    # Alleen water rondom de behouden bruikbare bronsegmenten; niet het volledige meer vrijgeven.
    S=corridor.intersection(unary_union([L.buffer(35) for _,_,L in P]))
    V,D=veld(raster(S,a,b,d,e),a,b,d,e,(OX,OY))
    has_base=base is not None
    if has_base:assert base.shape==(e-b,d-a) and np.isfinite(base).all(),'Basisraster ongeldig of verkeerd gebied'
    roads=[];nodes=[];nodeids={};details=[]
    def node(x,y):
        key=(round((x-OX)*10),round((y-OY)*10))
        if key not in nodeids:nodeids[key]=len(nodes);nodes.append([key[0]/10,key[1]/10,'geen',0,[]])
        return nodeids[key]
    def hoogte(x,y):
        z=c['waterpeil_nap_m']
        if has_base:z-=float(base[min(e-b-1,max(0,int(e-y))),min(d-a-1,max(0,int(x-a)))])
        return round(z*10)
    for wid,name,L in P:
        N=max(1,math.ceil(L.length/170));segments=[substring(L,L.length*i/N,L.length*(i+1)/N) for i in range(N)]
        for seg in segments:
            if seg.length<20:continue
            coords=[(round((x-OX)*10)/10+OX,round((y-OY)*10)/10+OY) for x,y in seg.coords]
            # Dedup rounding, and require complete corridor including small vessel margins.
            coords=[p for j,p in enumerate(coords) if j==0 or p!=coords[j-1]]
            if len(coords)<2:continue
            l=LineString(coords)
            if not S.covers(l.buffer(3.5)):continue
            hf=[min(25,Point(x,y).distance(S.boundary)) for x,y in coords]
            if min(hf)<3.5:continue
            h=[int(math.floor(v*10)) for v in hf];width=round(2*min(hf),1)
            u,v=node(*coords[0]),node(*coords[-1]);idx=len(roads)
            r=dict(a=u,b=v,n=name,t='VW',p=[round((q[k]-(OX,OY)[k])*10) for q in coords for k in (0,1)],w=width,h=h,z=[],s=[0,0],zz=[hoogte(*p) for p in coords],e=0,f=6,sn=0,tt=[],kn=1)
            # KANO-only conservatieve technische preview, géén claim over lokaal recht of toegankelijkheid.
            roads.append(r);st=round(min(1.5,l.length*.2),1);nodes[u][4].append([idx,0,st,0,0]);nodes[v][4].append([idx,1,st,0,0])
            details.append({'nwb_vwk_id':wid,'naam':name,'lengte_m':round(l.length,2),'min_geometrische_marge_m':round(min(hf),2)})
    if not roads:raise ValueError('Geen gevalideerde kandidaat in watercorridor')
    # Een proef heeft GEEN afgeleide voorrangsregels, snelheden, brugdoorvaart of diepte.
    doc=dict(water=1,knopen=nodes,wegen=roads,borden=[],veld=V,
      preview=dict(status='ontwikkelproef-niet-publiceren',diepte_bekend=False,bron_peil=c['bron_peil'],peil_nap_m=c['waterpeil_nap_m'],
      basis='relatief-aan-korte-builder' if has_base else 'absolute-NAP-niet-op-runtime-aangesloten',
      bevaarbaarheid='onbevestigd; geometrische watercorridor, niet navigatieadvies'))
    return doc,S,details

def main():
    p=argparse.ArgumentParser(description=__doc__);p.add_argument('config');p.add_argument('bgt_water');p.add_argument('nwb');p.add_argument('bruggen');p.add_argument('output')
    p.add_argument('--basis',help='Alleen h_B.npy van origineel kaartbouw-gebied met exact dezelfde bbox')
    p.add_argument('--gebied',help='gebied.json direct van originele bouwer; verplicht bij --basis')
    x=p.parse_args();c=readjson(x.config);a,b,d,e=validate_config(c)
    if x.basis:
        assert x.gebied,'Bij relatieve runtimebasis gebied.json verplicht'
        z=readjson(x.gebied);assert [z['x'],z['y'],z['x']+500*z['breed'],z['y']+500*z['hoog']]==c['bbox_rd'] and z['nulpunt']==c['origin_rd']
    doc,S,det=bouw(c,readjson(x.bgt_water),readjson(x.nwb),readjson(x.bruggen),np.load(x.basis,allow_pickle=False) if x.basis else None)
    out=Path(x.output);out.mkdir(parents=True,exist_ok=True)
    (out/'water-proef.bin').write_bytes(gzip.compress(json.dumps(doc,separators=(',',':'),ensure_ascii=False).encode(),mtime=0))
    (out/'water-oppervlak-rd.geojson').write_text(json.dumps({'type':'FeatureCollection','crs':{'type':'name','properties':{'name':'EPSG:28992'}},'features':[{'type':'Feature','properties':{'peil_nap_m':c['waterpeil_nap_m'],'status':'ontwikkelvlak'},'geometry':mapping(S)}]}))
    report={'config':c,'basis':doc['preview']['basis'],'netwerkdelen':len(doc['wegen']),'knopen':len(doc['knopen']),'lengte_m':round(sum(v['lengte_m'] for v in det),2),'oppervlak_m2':round(S.area,2),'delen':det,'sha256_bronnen':{k:hashlib.sha256(Path(v).read_bytes()).hexdigest() for k,v in vars(x).items() if k in ('config','bgt_water','nwb','bruggen','basis','gebied') and v}}
    (out/'validatie.json').write_text(json.dumps(report,indent=2,ensure_ascii=False));print(json.dumps(report,indent=2,ensure_ascii=False))

if __name__=='__main__':main()
