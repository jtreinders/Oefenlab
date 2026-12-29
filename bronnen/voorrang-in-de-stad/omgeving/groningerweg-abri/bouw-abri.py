"""One source-confirmed Groningerweg abri, append-only immutable custom scenery.
Geometry/material data follows existing Gebouwen (d/p/u/c/k, weg=[]). No new
rules, route, collision, atlas, protected ad content, or shared runtime change.
"""
import argparse,collections,copy,gzip,hashlib,json,math
from pathlib import Path
import numpy as np
from shapely.geometry import Polygon, Point, shape
from shapely.ops import unary_union
BASE='59bf37260b5f8d5a6b72e83a5c809a304fd3c80f881cba02e8cc24355c19efe4';ANCHOR=(234220.593,584738.73);ORIGIN=(233500,582500);Z=.10;NAME='Abri Groningerweg (bronbewezen, illustratief detail)';ID='P0020.646e5477633c40a38d7315c35229799b';ROOF_ID='P0020.5188bcdc386443d68ddf8f07dd60d26b';sha=lambda b:hashlib.sha256(b).hexdigest()
class Model:
 def __init__(self):self.d=collections.defaultdict(lambda:{'p':[],'u':[],'c':[],'k':[]})
 def tri(self,m,k,P):
  D=self.d[m];
  if k not in D['k']:D['k'].append(k)
  for x,y,z in P:D['p'] += [round(x*100),round(y*100),round(z*100)];D['u'] += [round(x*100),round(z*100)]
  D['c'].append(D['k'].index(k))
 def quad(self,m,k,p):self.tri(m,k,[p[0],p[1],p[2]]);self.tri(m,k,[p[0],p[2],p[3]])
 def prism(self,m,k,P,z0,z1):
  P=list(P)
  if sum(a[0]*b[1]-a[1]*b[0] for a,b in zip(P,P[1:]+P[:1]))<0:P.reverse()
  for a,b in zip(P,P[1:]+P[:1]):self.quad(m,k,[(*a,z0),(*b,z0),(*b,z1),(*a,z1)])
  self.quad(m,k,[(*a,z1) for a in P]);self.quad(m,k,[(*a,z0) for a in P[::-1]])
 def box(self,m,k,u,v,z,w,d,h):self.prism(m,k,[UV(a,b) for a,b in [(u-w/2,v-d/2),(u+w/2,v-d/2),(u+w/2,v+d/2),(u-w/2,v+d/2)]],z,z+h)
 def beam(self,m,k,a,b,z0,z1,width):
  a=np.array(a);b=np.array(b);d=b-a;l=np.linalg.norm(d);n=np.array([-d[1],d[0]])/l*width/2;P=[a-n,b-n,b+n,a+n];self.prism(m,k,P,z0,z1)
# Source oriented rectangle ~4.329x1.496; axes u NE along roadway, v SE (=rear/bike side).
H=math.radians(39.99015);U=np.array([math.sin(H),math.cos(H)]);V=np.array([math.cos(H),-math.sin(H)]);CENTER=np.array(ANCHOR)
def UV(u,v):return tuple(U*u+V*v)
def fby(p,id):return next(f for f in json.loads(p.read_text())['features'] if f['properties']['lokaal_id']==id)
def build(base,bgt_abri,bgt_roof,bgt_weg,terrain,out,report):
 assert out.resolve()!=base.resolve() and report.resolve()!=base.resolve() and out.resolve()!=report.resolve();
 assert sha(bgt_abri.read_bytes())=='18d8bfa58e9015eeb964dca37b4f9a9eb4ac3456f9528a0ee1aa1db7afe20a3a' and sha(bgt_roof.read_bytes())=='4f97f6bce4616a6bcef0183c40751c86f5bfc57d9a70e6007729f3496a276967' and sha(bgt_weg.read_bytes())=='a74014807a473e928b1732dbe8b89c183fdb52e42842ef2fd7f101f325cec13b' and sha(terrain.read_bytes())=='47f06d34adc7d96acfa3841d8af6a992a4eb966525d1a458dea82e0dd650b840','source hashes';
 raw=base.read_bytes();assert sha(raw)==BASE,'exact approved-later V3 candidate base guard';old=json.loads(gzip.decompress(raw));assert isinstance(old,list) and not any(b.get('naam')==NAME for b in old)
 f=fby(bgt_abri,ID);assert f['properties']['plus_type']=='abri' and f['properties']['relatieve_hoogteligging']==0;assert tuple(f['geometry']['coordinates'])==ANCHOR
 rf=fby(bgt_roof,ROOF_ID);assert rf['properties']['type']=='overkapping' and rf['properties']['relatieve_hoogteligging']==1 and rf['properties']['version']=='2c2787c4-d341-d191-40ee-fd6fef99c883';roof=shape(rf['geometry']);assert abs(roof.area-6.350981)<.001;P=[tuple(np.array(p)-CENTER) for p in list(roof.exterior.coords)[:-1]];assert len(P)==4
 # Actual BGT road and cycle polygons remain entirely clear; entire roof over recorded voetpad platform.
 roads=[];foot=[]
 for w in json.loads(bgt_weg.read_text())['features']:
  g=shape(w['geometry']);q=w['properties'];
  if q.get('relatieve_hoogteligging')!=0:continue
  if q.get('functie')=='voetpad':foot.append(g)
  elif q.get('functie') in ('rijbaan regionale weg','fietspad','parkeervlak'):roads.append(g)
 assert roof.intersection(unary_union(roads)).area<1e-6 and roof.difference(unary_union(foot)).area<1e-6
 tri=json.loads(terrain.read_text());groups=collections.defaultdict(list)
 for t in tri:groups[t['kind']].append(Polygon([v[:2]for v in t['vertices']]).buffer(0))
 assert 'dak' not in groups or roof.intersection(unary_union(groups['dak'])).area<1e-6
 assert roof.difference(unary_union(groups['stoep'])).area<1e-6
 for k in ('asfalt','fiets','parkeer','water','wat'):assert k not in groups or roof.intersection(unary_union(groups[k])).area<1e-6
 # Existing tile stoep surface z=.10 at entire footprint; ground geometry identical.
 assert all(abs(v[2])<.001 for t in tri if t['kind']=='stoep' and roof.intersects(Polygon([v[:2]for v in t['vertices']]).buffer(0)) for v in t['vertices'])
 m=Model();steel='#404a4c';rail='#596264';footc='#656b6b';height=2.36 # C approximate; AHN transparent roof yields unreliable roof height.
 # 2025 orthophoto shows glass/metal frame. Preserve transparent sightlines with open frame; renderer glas is opaque, no false glass wall.
 # Thin roof exact BGT plan; understated pale roof as illustrative proxy for transparent roof.
 m.prism('glas','#8da4a7',P,height-.055,height)
 for a,b in zip(P,P[1:]+P[:1]):m.beam('metaal',steel,a,b,height-.105,height,.055)
 for u in (-2.02,0,2.02):
  for v in (-.59,.59):
   # rear and ends, open front center (avoid fictitious interior post in boarding space)
   if u==0 and v<0:continue
   m.box('metaal',rail,u,v,0,.065,.065,height-.10);m.box('metaal',footc,u,v,0,.12,.12,.035)
 for u in (-2.02,2.02):
  m.box('metaal',steel,u,0,.97,.055,1.18,.045)
 for v in (.59,):m.box('metaal',steel,0,v,.95,4.04,.04,.055);m.box('metaal',steel,0,v,.1,4.04,.04,.05)
 # Actual visible dark end panel (2025 image at NE end). Unreadable/blank, no fabricated brand or ad content.
 m.box('metaal','#45494a',1.99,0,.15,.11,1.16,1.98);m.box('verf','#3a4143',1.927,0,.24,.012,1.03,1.79);m.box('verf','#43494b',2.052,0,.24,.012,1.03,1.79)
 # Narrow waiting seat is typology illustration; exact make unknown. Behind the open road-facing side.
 for u in (-1.25,.25):m.box('metaal',steel,u,.34,.03,.045,.30,.42)
 m.box('verf','#757d7d',-.50,.34,.44,1.75,.34,.055)
 # Back window frames open, no opaque wall; a few narrow pale strips signify glazing edges.
 for u in (-1.0,1.0):m.box('metaal',rail,u,.59,.22,.025,.025,1.93)
 model={'naam':NAME,'x':ANCHOR[0]-ORIGIN[0],'y':ANCHOR[1]-ORIGIN[1],'z':Z,'r':400,'weg':[],'d':dict(m.d)};assert len(model['d'])<=4
 for k,v in model['d'].items():assert len(v['p'])%9==0 and len(v['u'])==len(v['p'])//3*2 and len(v['c'])==len(v['p'])//9 and max(v['c'])<len(v['k'])
 # Every plan vertex inside exact roof polygon buffer 5cm accounting for rounded cm and fascia. No road-visible shape outside source footprint.
 for key,v in model['d'].items():
  for X,Y,z in zip(v['p'][::3],v['p'][1::3],v['p'][2::3]):assert roof.buffer(.06).covers(Point(ANCHOR[0]+X/100,ANCHOR[1]+Y/100)),(key,X,Y)
 candidate=gzip.compress(json.dumps(old+[model],ensure_ascii=False,separators=(',',':')).encode(),9,mtime=0);assert json.loads(gzip.decompress(candidate))[:-1]==old;out.parent.mkdir(parents=True,exist_ok=True);out.write_bytes(candidate)
 evidence={'baseline_sha':BASE,'candidate_sha':sha(candidate),'objects_before':len(old),'objects_after':len(old)+1,'object_id':ID,'roof_id':ROOF_ID,'roof_A_m2':roof.area,'anchor_rd':ANCHOR,'orientation_deg':39.99015,'roof_height_m_C':height,'game_surface_z':Z,'triangle_counts':{k:len(v['p'])//9 for k,v in model['d'].items()},'before_bytes':len(raw),'after_bytes':len(candidate),'unchanged_existing_objects':True,'roof_intersection_road_m2':roof.intersection(unary_union(roads)).area,'roof_inside_BGT_footpath':True,'all_underlying_model_stoep':True,'min_actual_road_distance_m':roof.distance(unary_union(roads)),'source_abri_sha':sha(bgt_abri.read_bytes()),'source_roof_sha':sha(bgt_roof.read_bytes()),'source_road_sha':sha(bgt_weg.read_bytes()),'terrain_sha':sha(terrain.read_bytes()),'scope':'One scenery object only; glass side planes omitted because existing glas material opaque. Roof and opaque side panel physical existence supported, exact finish/height/type of ad not verified, no text/logos.'};report.write_text(json.dumps(evidence,indent=2));print(json.dumps(evidence,indent=2))
if __name__=='__main__':
 p=argparse.ArgumentParser();
 for k in ['base','bgt-abri','bgt-roof','bgt-weg','terrain','out','report']:p.add_argument('--'+k,type=Path,required=True)
 a=p.parse_args();build(a.base,a.bgt_abri,a.bgt_roof,a.bgt_weg,a.terrain,a.out,a.report)
