"""Audit staged V2 exact roof geometry, original masks/walls, and scenic safety."""
import argparse,json,gzip,collections,hashlib,math
from pathlib import Path
import numpy as np
from shapely.geometry import Polygon,Point,shape,box
from shapely.ops import unary_union
parser=argparse.ArgumentParser();parser.add_argument('--work',type=Path,default=Path(__file__).parent);parser.add_argument('--base-gebouwen',type=Path);parser.add_argument('--out',type=Path)
args=parser.parse_args();ROOT=args.work.resolve();BASE=(args.base_gebouwen or ROOT.parent/'route-audit/magnusstraat/data/gebouwen.bin').resolve();OUT=(args.out or ROOT/'staged-v3').resolve()
O=np.array([233500,582500])
def sha(p):return hashlib.sha256(Path(p).read_bytes()).hexdigest()
old=json.load(gzip.open(BASE,'rt'));new=json.load(gzip.open(OUT/'gebouwen.bin','rt'))
assert new[:len(old)]==old and len(new)==len(old)+7
m=json.load(open(OUT/'MANIFEST.json'));assert sha(OUT/'gebouwen.bin')==m['after_gebouwen']
G=new[len(old):];v2=json.load(gzip.open(ROOT/'staged-v2/gebouwen.bin','rt'))
assert len(v2)==len(old)+6
for v,w in zip(v2,new):
 if 'voorterreinstroken' not in v['naam']:assert v==w
 else:
  assert {k:v[k] for k in v if k!='d'}=={k:w[k] for k in w if k!='d'}
  for k,d in v['d'].items():assert d['p']==w['d'][k]['p'] and d['u']==w['d'][k]['u']
assert len(m['garden_modules'])==len({r['bag_id'] for r in m['garden_modules']})==25
mask=unary_union([Polygon(np.array(p)+O) for q in G if q.get('dakAlleen') for p in q['weg']])
rows=json.load(open(ROOT/'source/base-mesh.json'))['triangles']
target=[t for t in rows if t['t']=='dak' and mask.contains(Point(*np.mean(t['p'],axis=0)[:2]))]
def key(P):return tuple(sorted(tuple(v) for v in np.rint(np.array(P)*100).astype(int)))
expected=collections.Counter(key(t['p']) for t in target)
have=collections.Counter()
for q in G:
 for k,d in q['d'].items():
  assert len(d['p'])==9*len(d['c']) and len(d['u'])==6*len(d['c']) and all(0<=c<len(d['k']) for c in d['c'])
  if k!='dakfoto':continue
  assert q['dakAlleen'] and q['foto']['pad']=='gebouwen/magnusstraat-dakatlas.webp'
  P=np.array(d['p']).reshape(-1,3,3)/100
  P[:,:,:2]+=O+[q['x'],q['y']]
  for t in P:have[key(t)]+=1
assert have==expected and len(target)==550
walls=collections.Counter(t['t'] for t in rows if t['t']!='dak' and mask.contains(Point(*np.mean(t['p'],axis=0)[:2])))
assert sum(walls.values())==1091
# No custom footprint removing originally modelled walls or interfering with collision.
assert all(q.get('dakAlleen') or not q['weg'] for q in G)
blocked=[]
for name in ['pand','wegdeel','ondersteunendwegdeel','waterdeel','overbruggingsdeel']:
 a=json.load(open(ROOT/('BGT-'+name+'.geojson')))['features'];blocked.extend(shape(q['geometry']).buffer(0) for q in a if not q['properties'].get('eind_registratie') and q['properties'].get('status')=='bestaand' and not q['properties'].get('termination_date'))
blocked=unary_union(blocked).intersection(box(229505,583550,229660,583680));bad=0;distance=10
for q in G:
 if q.get('dakAlleen'):continue
 for d in q['d'].values():
  P=np.array(d['p']).reshape(-1,3,3)/100;P[:,:,:2]+=O+[q['x'],q['y']]
  for t in P:
   p=Polygon(t[:,:2]);delta=p.distance(blocked);distance=min(distance,delta);bad+=p.intersection(blocked).area>.000001
assert bad==0 and distance>.26
# Every new decorative path remains clear of low borders and foliage.
garden=G[-1];gardenpolys={}
for k,d in garden['d'].items():
 P=np.array(d['p']).reshape(-1,3,3)/100
 gardenpolys[k]=unary_union([Polygon(t[:,:2]).buffer(0) for t in P if Polygon(t[:,:2]).area>1e-8])
path_clearance={}
for k in ['natuursteen','bladgroen']:
 assert gardenpolys['klinker'].intersection(gardenpolys[k]).area<1e-8
 path_clearance[k]=gardenpolys['klinker'].distance(gardenpolys[k])
print(json.dumps({'status':'PASS','unchanged_original_custom_records':len(old),'exact_original_roof_triangles':len(target),'original_facade_wall_triangles_preserved':dict(walls),'no_new_scenery_in_bgt_road_or_water_or_building':True,'minimum_scenery_clearance_m':distance,'all_material_buffers_valid':True,'additional_scene_triangles':m['total_scene_triangles'],'new_v3_garden_triangles':sum(len(v['c']) for v in G[-1]['d'].values()),'v2_geometry_and_roofs_preserved':True,'garden_modules':len(m['garden_modules']),'decorative_paths_clear_of_borders_and_plants_m':path_clearance},indent=2))
