#!/usr/bin/env python3
"""Kleine officiële FIS/VNDS-query voor één waterproefgebied; archiveert bronrecords, geen interpretatie."""
import argparse,hashlib,gzip,json,time
from pathlib import Path
from urllib.request import urlopen,Request
from urllib.parse import urlencode,urljoin,urlparse
from pyproj import Transformer
BASE='https://geo.rijkswaterstaat.nl/services/ogc/gdr/fis_vnds/ogc/features/v1/collections/'
LAYERS=('vaarwegdiepte','minst_gepeilde_diepte','streefpeil','waterstandstreefpeil','navigatiesnelheid','vaarwegstatus','uitsluiting_visuris','brug','opening','sluis','max_toegestane_afmeting')
def main():
 p=argparse.ArgumentParser(description=__doc__);p.add_argument('config');p.add_argument('output');x=p.parse_args();cfg=json.load(open(x.config));a,b,d,e=cfg['bbox_rd']
 assert 0<d-a<=2500 and 0<e-b<=2500
 T=Transformer.from_crs(28992,4326,always_xy=True);pts=[T.transform(i,j) for i in [a,d] for j in [b,e]]
 bbox=[min(v[0] for v in pts),min(v[1] for v in pts),max(v[0] for v in pts),max(v[1] for v in pts)]
 out=Path(x.output);out.mkdir(parents=True,exist_ok=True)
 for name in LAYERS:
  u=BASE+name+'/items?'+urlencode({'f':'json','bbox':','.join(map(str,bbox)),'limit':500})
  top=u;F=[];seen=set();status='volledig';err=None
  try:
   while u:
    assert urlparse(u).hostname=='geo.rijkswaterstaat.nl' and u not in seen and len(seen)<10
    seen.add(u)
    with urlopen(Request(u,headers={'User-Agent':'Oefenlab-kaartproef/1.0','Accept':'application/geo+json'}),timeout=30) as r:raw=r.read(15*1024*1024+1)
    assert len(raw)<=15*1024*1024
    j=json.loads(raw);assert j['type']=='FeatureCollection';F+=j['features']
    u=next((urljoin(top,k['href']) for k in j.get('links',[]) if k.get('rel')=='next'),None)
    if u:time.sleep(.4)
  except Exception as e:status='onvolledig';err=str(e)
  f=out/(name+'.geojson.gz');f.write_bytes(gzip.compress(json.dumps({'type':'FeatureCollection','features':F},ensure_ascii=False,separators=(',',':')).encode(),mtime=0))
  meta={'bron':top,'bbox_rd':cfg['bbox_rd'],'features':len(F),'pages':len(seen),'status':status,'error':err,'sha256':hashlib.sha256(f.read_bytes()).hexdigest()}
  (out/(name+'.meta.json')).write_text(json.dumps(meta,indent=2));print(name,meta['status'],len(F),err or '',flush=True);time.sleep(.4)
if __name__=='__main__':main()
