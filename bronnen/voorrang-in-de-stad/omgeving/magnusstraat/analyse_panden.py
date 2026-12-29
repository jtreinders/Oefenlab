import json, math, collections, gzip
from pathlib import Path
import numpy as np
from shapely.geometry import Polygon,shape,Point
from shapely.ops import unary_union
from shapely.strtree import STRtree
ROOT=Path(__file__).parent
O=np.array([233500,582500])
def begin(n):
 d=json.load(open(ROOT/'source'/f'3dbag-tight-{n}.json'));t=d['metadata']['transform'];return {f['id'].split('.')[-1]:(f,t) for f in d['features']}
def features(ft):
 f,t=ft;V=np.array(f['vertices'])*t['scale']+t['translate'];attrs={};surfaces=[]
 for o in f['CityObjects'].values():
  attrs.update(o.get('attributes') or {})
  for g in o.get('geometry',[]):
   if g['lod']!='2.2':continue
   if g['type']!='Solid':raise ValueError(g['type'])
   for shell,sv in zip(g['boundaries'],g['semantics']['values']):
    for face,idx in zip(shell,sv):
     typ=g['semantics']['surfaces'][idx]
     surfaces.append((typ,[V[r] for r in face]))
 return attrs,surfaces
def footprint(surfaces):
 return unary_union([Polygon(r[0][:,:2],[x[:,:2] for x in r[1:]]).buffer(0) for t,r in surfaces if t['type']=='GroundSurface'])
def roofxy(surfaces):
 return unary_union([Polygon(r[0][:,:2],[x[:,:2] for x in r[1:]]).buffer(0) for t,r in surfaces if t['type']=='RoofSurface'])
def heights(A,S):
 zg=A.get('b3_h_maaiveld',A.get('b3_z_maaiveld'));r=np.vstack([q for t,R in S if t['type']=='RoofSurface' for q in R]);return zg,float(r[:,2].max()-zg),r
def unique_xy(r):
 return np.unique(np.round(r[:,:2],2),axis=0)
def old_offset(src,old):
 # Preserve baseline terrain normalization. Match roof vertices by projected XY
 # within 0.02m, then robustly recover game z offset from same archived mesh.
 a,s=src;zg,_,rv=heights(a,s);v=np.unique(np.round(rv,3),axis=0);cand=[]
 for p in v:
  near=old[np.max(np.abs(old[:,:2]-p[:2]),axis=1)<.021]
  if len(near):cand.extend((float(z-(p[2]-zg)),i) for i,z in enumerate(near[:,2]))
 if not cand:return None,0,0
 vals=[c[0] for c in cand];groups=collections.Counter(round(x,2) for x in vals);m,_=groups.most_common(1)[0];keep=[v for v in vals if abs(v-m)<.025];off=float(np.median(keep))
 matches=sum(any(abs(float(z-(p[2]-zg))-off)<.025 for z in old[np.max(np.abs(old[:,:2]-p[:2]),axis=1)<.021,2]) for p in v)
 return off,matches,len(v)
if __name__=='__main__':
 import argparse
 q=argparse.ArgumentParser(description=__doc__);q.add_argument('--work',required=True,type=Path);q.add_argument('--base-gebouwen',required=True,type=Path);args=q.parse_args();ROOT=args.work.resolve()
 sel=json.load(open(ROOT/'pand-selectie-25.json'))['ids'];old=begin('archive');new=begin('current')
 mesh=json.load(open(ROOT/'source/base-mesh.json'))['triangles'];rv=np.unique(np.array([p for t in mesh if t['t']=='dak' for p in t['p']]),axis=0)
 base=json.load(gzip.open(args.base_gebouwen,'rt'))
 existing=unary_union([Polygon(np.array(p)+O).buffer(0) for b in base for p in b['weg']])
 rows=[]
 for q in sel:
  i=q['bag_id'];a,s=features(old[i]);an,sn=features(new[i]);p=footprint(s);pn=footprint(sn);bgt=shape(q['footprint']);z0,h0,r0=heights(a,s);z1,h1,r1=heights(an,sn)
  # Roof 2D overlap and ground geometries.
  pi=p.intersection(bgt).area/p.union(bgt).area;pi2=pn.intersection(bgt).area/pn.union(bgt).area;ch=p.intersection(pn).area/p.union(pn).area
  off,k,n=old_offset((a,s),rv);ov=existing.intersection(pn).area
  row={'id':i,'bouwjaar':an['oorspronkelijkbouwjaar'],'archive_bgt_iou':pi,'current_bgt_iou':pi2,'current_archive_iou':ch,'archive_relative_peak':h0,'current_relative_peak':h1,'new_maaiveld_nap':z1,'archive_ground_nap':z0,'game_z_offset':off,'roof_matches':k,'roof_vertices':n,'existing_overlay_overlap_m2':ov,'archive_roof_area':roofxy(s).area,'current_roof_area':roofxy(sn).area,'b3_dak_type':an['b3_dak_type']}
  print(i[-5:], 'iou',round(pi2,3),'old→new',round(ch,3),'height',round(h0,2),'→',round(h1,2),'offset',None if off is None else round(off,3),f'{k}/{n}','overlap',round(ov,1));rows.append(row)
 (ROOT/'source/analyse-25.json').write_text(json.dumps(rows,indent=2))
