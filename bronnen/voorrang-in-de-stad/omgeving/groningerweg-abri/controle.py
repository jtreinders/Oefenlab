"""Independent immutable object diff and source geometry checks, read-only."""
import argparse,gzip,json,hashlib,math
from pathlib import Path
from shapely.geometry import shape,Point,Polygon
from shapely.ops import unary_union
p=argparse.ArgumentParser()
for k in ['base','candidate','roof','weg','terrain']:p.add_argument('--'+k,type=Path,required=True)
a=p.parse_args();sha=lambda p:hashlib.sha256(p.read_bytes()).hexdigest();assert sha(a.base)=='59bf37260b5f8d5a6b72e83a5c809a304fd3c80f881cba02e8cc24355c19efe4';assert sha(a.candidate)=='b4b7c410a7edda60c34ea40cb029f2504c733919a4f65dbea3ba043c200b709e';B=json.load(gzip.open(a.base,'rt'));C=json.load(gzip.open(a.candidate,'rt'));assert len(B)==32 and len(C)==33 and B==C[:-1];n=C[-1];assert n['weg']==[] and 'autos' not in n and set(n['d'])=={'metaal','glas','verf'} and n['z']==.1
roof=shape(next(f for f in json.loads(a.roof.read_text())['features'] if f['properties']['lokaal_id']=='P0020.5188bcdc386443d68ddf8f07dd60d26b')['geometry']);assert abs(roof.area-6.350981)<.001;assert abs(n['x']+233500-234220.593)<1e-6 and abs(n['y']+582500-584738.73)<1e-6
v=[];counts={}
for k,d in n['d'].items():
 assert len(d['p'])%9==0 and len(d['p'])*2==len(d['u'])*3 and min(d['c'])>=0 and max(d['c'])<len(d['k']);counts[k]=len(d['p'])//9
 for x,y,z in zip(d['p'][::3],d['p'][1::3],d['p'][2::3]):
  pt=Point(n['x']+233500+x/100,n['y']+582500+y/100);assert roof.buffer(.06).covers(pt);v.append([pt.x,pt.y,z/100+n['z']])
road=[];path=[]
for f in json.loads(a.weg.read_text())['features']:
 q=f['properties']
 if q.get('relatieve_hoogteligging')!=0:continue
 if q.get('functie')=='voetpad':path.append(shape(f['geometry']))
 elif q.get('functie') in ['rijbaan regionale weg','fietspad','parkeervlak']:road.append(shape(f['geometry']))
assert roof.intersection(unary_union(road)).area<1e-6 and roof.difference(unary_union(path)).area<1e-6
T=json.loads(a.terrain.read_text());stoep=unary_union([Polygon([v[:2]for v in t['vertices']]).buffer(0) for t in T if t['kind']=='stoep']);assert roof.difference(stoep).area<1e-6;assert sum(counts.values())==324
print(json.dumps({'unchanged_records':len(B),'new_records':1,'triangle_counts':counts,'bytes_extra':a.candidate.stat().st_size-a.base.stat().st_size,'object_bounds_game_z_m':[[min(p[k] for p in v),max(p[k] for p in v)] for k in range(3)],'min_BGT_traffic_distance_m':roof.distance(unary_union(road)),'no_road_intersection':True,'exact_BGT_platform_and_model_stoep':True},indent=2))
