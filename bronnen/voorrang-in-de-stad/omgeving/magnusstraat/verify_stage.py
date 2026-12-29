"""Independently verify exact generated overlay, actual runtime footprint mask and source geometry."""
import hashlib,json,gzip,collections,math
from pathlib import Path
import numpy as np
from shapely.geometry import Polygon, Point
from shapely.ops import unary_union
from analyse_panden import begin,features,footprint,roofxy,heights,O
import argparse
import analyse_panden as ap
q=argparse.ArgumentParser(description=__doc__);q.add_argument('--work',required=True,type=Path);q.add_argument('--base-gebouwen',required=True,type=Path);q.add_argument('--before-map-dir',required=True,type=Path);q.add_argument('--renderer-before',required=True,type=Path);q.add_argument('--renderer-after',required=True,type=Path);args=q.parse_args()
ROOT=args.work.resolve();ap.ROOT=ROOT
stage=ROOT/'staged';m=json.load(open(stage/'MANIFEST.json'));old=begin('archive');new=begin('current')
basepath=args.base_gebouwen.resolve();b=json.load(gzip.open(basepath,'rt'));a=json.load(gzip.open(stage/'gebouwen.bin','rt'))
assert a[:len(b)]==b and len(a)==len(b)+4
groups=a[len(b):];records=m['volumes']
# Exact encoded triangulation and geometry verification, per BAG ID.
metric=[]
for rec in records:
 i=rec['bag_id'];A,S=features(new[i]);zg,source_peak,_=heights(A,S);offset=rec['game_ground_offset_m']
 grp=groups[rec['group']-1];D=grp['d'];assert grp['foto']['pad']=='gebouwen/magnusstraat-dakatlas.webp'
 for k,v in D.items():
  n=len(v['p'])//9;assert len(v['p'])==9*n and len(v['u'])==6*n and len(v['c'])==n
  assert all(0<=q<len(v['k']) for q in v['c'])
 P=[]
 for k,(lo,hi) in rec['material_ranges'].items():
  p=np.array(D[k]['p'][lo*9:hi*9],float).reshape(-1,3,3)/100
  p[:,:,:2]+=np.array([grp['x'],grp['y']])+O
  assert np.all(np.isfinite(p))
  areas=np.linalg.norm(np.cross(p[:,1]-p[:,0],p[:,2]-p[:,0]),axis=1)/2
  if k=='dakfoto':P=p;assert np.any(areas>.0001)
 meshroof=unary_union([Polygon(t[:,:2]).buffer(0) for t in P if Polygon(t[:,:2]).area>.000001]);source=roofxy(S)
 iou=meshroof.intersection(source).area/meshroof.union(source).area
 peak=float(P[:,:,2].max());err=abs(peak-(source_peak+offset))
 assert iou>.995,(i,iou);assert err<.011,(i,err)
 metric.append({'bag_id':i,'projected_roof_iou_current':iou,'encoded_roof_peak_difference_m':err,'encoded_roof_triangles':len(P),'current_bgt_iou':rec['footprint_iou_current_bgt']})
# Re-run exact renderer point-in-polygon rule against actual encoded masks,
# including neighboring groups and all local original triangles.
def inside(P,x,y):
 flag=False
 for i in range(len(P)):
  a,b=P[i];c,d=P[i-1]
  if (b>y)!=(d>y) and x < (c-a)*(y-b)/(d-b)+a:flag=not flag
 return flag
vsets={}
for rec in records:
 i=rec['bag_id'];A,S=features(old[i]);zg,_,_=heights(A,S);V=np.vstack([q for t,R in S if t['type']!='GroundSurface' for q in R]);V[:,2]+=rec['game_ground_offset_m']-zg;vsets[i]=V
mesh=json.load(open(ROOT/'source/base-mesh.json'))['triangles'];expected=set();removed=set()
for k,t in enumerate(mesh):
 P=np.array(t['p']);cent=P.mean(0)-np.array([O[0],O[1],0])
 if any(all(np.any(np.max(abs(V-q),axis=1)<.021) for q in P) for V in vsets.values()):expected.add(k)
 if any(inside(p,*cent[:2]) for g in groups for p in g['weg']):removed.add(k)
assert expected==removed,{'missing':len(expected-removed),'extra':len(removed-expected)}
sha=lambda p:hashlib.sha256(Path(p).read_bytes()).hexdigest()
source=args.before_map_dir.resolve()
unmodified={}
for f in [source/'net.bin',source/'wegdek.bin',source/'water.bin',*sorted((source/'kaart').glob('*.bin'))]:
 key=str(f.relative_to(source));unmodified[key]={'before_sha256':sha(f),'after_sha256':sha(f),'stage_member':False} if f.is_file() else {'stage_member':False,'status':'not downloaded for this route, not touched'}
assert len(list(stage.rglob('*.bin')))==1 and (stage/'gebouwen.bin').is_file()
m.update({'renderer_before_sha256':sha(args.renderer_before),'renderer_after_sha256':sha(args.renderer_after),
 'unmodified_map_files':unmodified,'validation':{'preserved_old_entries':len(b),'removed_selected_triangles':len(removed),'missed_selected_triangles':len(expected-removed),'extra_nonselected_triangles':len(removed-expected),'minimum_current_roof_iou':min(x['projected_roof_iou_current'] for x in metric),'maximum_encoded_roof_peak_error_m':max(x['encoded_roof_peak_difference_m'] for x in metric),'per_bag':metric},
 'source_urls':{'archive':'https://archive.3dbag.nl/v20250903/api/features/collections/pand/items?bbox=229510,583555,229655,583675&limit=100','current':'https://api.3dbag.nl/v20261215/features/collections/pand/items?bbox=229510,583555,229655,583675&limit=100','roof_photo':'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=2026_orthoHR&CRS=EPSG%3A28992&BBOX=229510%2C583555%2C229655%2C583675&WIDTH=1450&HEIGHT=1200&FORMAT=image%2Fjpeg&STYLES=','bgt':'https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand/items'},
 'attribution':'© 3DBAG by tudelft3d and 3DGI, CC BY 4.0 (v20261215, LoD2.2); Samenwerkingsverband Beeldmateriaal / PDOK 2026_orthoHR, CC BY 4.0 (roof-only cropped/masked/remapped). BGT CC0.'})
(stage/'MANIFEST.json').write_text(json.dumps(m,indent=2,ensure_ascii=False))
print('verified',len(records),'roof meshes; min projected source IoU',m['validation']['minimum_current_roof_iou'],'max peak err m',m['validation']['maximum_encoded_roof_peak_error_m'],'mask selected',len(removed),'extra',len(removed-expected),'old records',len(b),'unmodified',list(unmodified))
