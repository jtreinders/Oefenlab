#!/usr/bin/env python3
"""Koppel officiële FIS/VNDS-beschrijvingen aan waterproef GEEN dieptekaart of legaliteitsclaim."""
import argparse,gzip,json,hashlib
from pathlib import Path
from shapely.geometry import shape,Point
from shapely.ops import transform,unary_union
from pyproj import Transformer
def read(p):return json.load(gzip.open(p,'rt'))
def main():
 p=argparse.ArgumentParser(description=__doc__);p.add_argument('proef');p.add_argument('fis');p.add_argument('routeid',type=int);p.add_argument('output');x=p.parse_args()
 data=read(x.proef);assert data['preview']['status']=='ontwikkelproef-niet-publiceren'
 T=Transformer.from_crs(4326,28992,always_xy=True).transform
 OX,OY=233500,582500;points=[Point(w['p'][i]/10+OX,w['p'][i+1]/10+OY) for w in data['wegen'] for i in range(0,len(w['p']),2)]
 R={'status':'bronverkenning-geen-vaaradvies','routeid':x.routeid,'punt_aantal':len(points),'bronnen':{}}
 for meta in sorted(Path(x.fis).glob('*.meta.json')):
  n=meta.name.removesuffix('.meta.json');m=json.loads(meta.read_text());f=meta.with_name(n+'.geojson.gz')
  assert m['sha256']==hashlib.sha256(f.read_bytes()).hexdigest()
  eligible=[j for j in read(f)['features'] if j['properties'].get('routeid')==x.routeid and j['geometry']]
  result={'ophaalstatus':m['status'],'records_in_bbox_query':m['features'],'records_met_routeid':len(eligible),'bron':m['bron'],'sha256':m['sha256']}
  if eligible:
   G=unary_union([transform(T,shape(j['geometry'])) for j in eligible]);dist=[q.distance(G) for q in points];result.update(max_geometrische_afstand_m=round(max(dist),3),punten_binnen_15m=sum(v<=15 for v in dist),records=[{'id':j['id'],'eigenschappen':j['properties']} for j in eligible])
   result['volledige_ruimtelijke_match']=m['status']=='volledig' and max(dist)<=15
  else:result['volledige_ruimtelijke_match']=False
  R['bronnen'][n]=result
 # Diepteregistraties zijn routewaarden in eigen referentiepeil, geen actuele peilingen.
 # Ook volledige match heft de diepteleemte van het raster niet op.
 R['diepte_bekend_per_locatie']=False;R['toegang_bevestigd']=False
 Path(x.output).write_text(json.dumps(R,indent=2,ensure_ascii=False))
 for n,j in R['bronnen'].items():print(n,j['records_in_bbox_query'],j['records_met_routeid'],j.get('punten_binnen_15m','-'),j.get('max_geometrische_afstand_m','-'),j['volledige_ruimtelijke_match'])
if __name__=='__main__':main()
