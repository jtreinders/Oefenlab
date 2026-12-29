import json,numpy as np,collections
from shapely.geometry import Polygon,Point
from shapely.ops import unary_union
from shapely.prepared import prep
from analyse_panden import begin,features,footprint,roofxy,ROOT,heights
import argparse,os
from pathlib import Path
import analyse_panden as ap
q=argparse.ArgumentParser();q.add_argument('--work',required=True,type=Path);args=q.parse_args();ap.ROOT=args.work.resolve();os.chdir(ap.ROOT)
D=json.load(open('pand-selectie-25.json'))['ids'];old=begin('archive');new=begin('current');R=json.load(open('source/analyse-25.json'));idx={r['id']:r for r in R}
mesh=json.load(open('source/base-mesh.json'))['triangles']
# Assign actual rendered triangles to source building vertices. Old builder is
# centimeter quantized; tolerate 2cm XY/Z to account for translation and rounding.
vsets={}
for i in [x['bag_id'] for x in D]:
 a,S=features(old[i]);zg,_,_=heights(a,S);off=idx[i]['game_z_offset'];V=np.vstack([q for t,R in S if t['type']!='GroundSurface' for q in R]);V[:,2]+=off-zg
 vsets[i]=V
expected={};ambig=0
for k,t in enumerate(mesh):
 P=np.array(t['p']);seen=[]
 for i,V in vsets.items():
  if all(np.any(np.max(abs(V-q),axis=1)<.021) for q in P):seen.append(i)
 if seen:expected[k]=seen
 if len(seen)>1:ambig+=1
print('expected selected triangles',len(expected),'by type',collections.Counter(mesh[k]['t'] for k in expected),'ambiguous shared',ambig)
for m in [.015,.025,.04,.06,.10,.15,.25,.45]:
 masks=unary_union([footprint(features(old[i])[1]).union(roofxy(features(old[i])[1])) for i in vsets]).buffer(m,join_style=2);p=prep(masks)
 removed=set(k for k,t in enumerate(mesh) if p.contains(Point(*np.mean(t['p'],axis=0)[:2])))
 missed=set(expected)-removed;extra=removed-set(expected)
 print('buffer',m,'removed',len(removed),'missed',len(missed),collections.Counter(mesh[k]['t'] for k in missed),'extra',len(extra),collections.Counter(mesh[k]['t'] for k in extra))
 if m==.025:
  for k in list(sorted(extra))[:5]:print('extra',mesh[k]['t'],np.mean(mesh[k]['p'],axis=0))
