"""One evidence-limited rounded advertisement column; immutable scenery only."""
import collections, gzip, hashlib, json, math, sys
from pathlib import Path
from shapely.geometry import Point, Polygon, shape
from shapely.ops import unary_union
BASE='b0816f75c2057d8afc5955a9e1af25f56c8face06906877efcec284a1f59154d'; ID='G0363.1ac4385eb5864315a35d106b4bcef398'; P=(121435.995,487762.802); ORIGIN=(121500,487000); NAME='Reclamezuil Nieuwezijds Voorburgwal (illustratief detail)'; sha=lambda b:hashlib.sha256(b).hexdigest()
class Mesh:
 def __init__(self):self.d=collections.defaultdict(lambda:{'p':[],'u':[],'k':[],'c':[]})
 def tri(self,k,c,a,b,d):
  g=self.d[k];
  if c not in g['k']:g['k'].append(c)
  for x,y,z in [a,b,d]:g['p'] += [round(x*100),round(y*100),round(z*100)];g['u'] += [round(x*100),round(z*100)]
  g['c'].append(g['k'].index(c))
 def ring(self,r,z,s=24):return [(r*math.cos(2*math.pi*i/s),r*math.sin(2*math.pi*i/s),z) for i in range(s)]
 def shell(self,k,c,r0,z0,r1,z1,s=24):
  l=self.ring(r0,z0,s);h=self.ring(r1,z1,s)
  for i in range(s):j=(i+1)%s;self.tri(k,c,l[i],l[j],h[j]);self.tri(k,c,l[i],h[j],h[i]);
 def cap(self,k,c,r,z,s=24):
  h=self.ring(r,z,s)
  for i in range(s):self.tri(k,c,(0,0,z),h[i],h[(i+1)%s])
def main(base,source,roads,terrain,out,report):
 b=base.read_bytes();assert sha(b)==BASE;old=json.loads(gzip.decompress(b));f=next(f for f in json.loads(source.read_text())['features'] if f['properties']['lokaal_id']==ID);assert tuple(f['geometry']['coordinates'])==P and f['properties']['plus_type']=='reclamezuil' and f['properties']['status']=='bestaand' and f['properties']['eind_registratie'] is None
 assert not any(math.hypot(x['x']-(P[0]-ORIGIN[0]),x['y']-(P[1]-ORIGIN[1]))<3 for x in old)
 disk=Point(*P).buffer(1,quad_segs=48);roadsB=[];foot=[]
 for f in json.loads(roads.read_text())['features']:
  q=f['properties'];g=shape(f['geometry']);
  if q.get('relatieve_hoogteligging')!=0:continue
  if q.get('functie')=='voetpad':foot.append(g)
  elif q.get('functie') in ['rijbaan lokale weg','OV-baan','fietspad','parkeervlak']:roadsB.append(g)
 assert disk.difference(unary_union(foot)).area<1e-6 and disk.intersection(unary_union(roadsB)).area<1e-6
 tri=json.loads(terrain.read_text());groups=collections.defaultdict(list)
 for t in tri:groups[t['kind']].append(Polygon([v[:2]for v in t['vertices']]).buffer(0))
 assert disk.difference(unary_union(groups['stoep'])).area<1e-5
 assert all(disk.intersection(unary_union(groups[k])).area<1e-6 for k in ('dak','asfalt','fiets','klinkers','wat','parkeer') if k in groups)
 assert all(abs(v[2])<.001 for t in tri if t['kind']=='stoep' and disk.intersects(Polygon([v[:2]for v in t['vertices']]).buffer(0)) for v in t['vertices'])
 m=Mesh(); # actual pale round roof from 2025/26 imagery, body typology C
 m.shell('metaal','#656968',.79,0,.79,.13);m.shell('metaal','#737878',.79,.13,.74,.18)
 m.shell('verf','#b0b3ac',.74,.18,.74,2.29)
 # Narrow neutral metal divisions, no fabricated logo, lettering or readable ads.
 for z in (.22,2.19):m.shell('metaal','#737878',.751,z,.751,z+.055)
 for i in range(3):
  a=2*math.pi*i/3;u=(math.cos(a),math.sin(a)); v=(-u[1],u[0]);
  q=lambda o,z:(u[0]*.752+v[0]*o,u[1]*.752+v[1]*o,z)
  m.tri('metaal','#777d79',q(-.016,.26),q(.016,.26),q(.016,2.19));m.tri('metaal','#777d79',q(-.016,.26),q(.016,2.19),q(-.016,2.19))
 m.shell('verf','#dce0dc',.75,2.29,.98,2.34);m.shell('verf','#dce0dc',.98,2.34,.98,2.41);m.shell('verf','#e3e5e2',.98,2.41,.86,2.47);m.cap('verf','#e7e8e4',.86,2.47)
 model={'naam':NAME,'x':P[0]-ORIGIN[0],'y':P[1]-ORIGIN[1],'z':.1,'r':400,'weg':[],'d':dict(m.d)};assert 'autos' not in model
 for g in model['d'].values():assert len(g['p'])%9==0 and len(g['u'])==len(g['p'])/3*2 and len(g['c'])==len(g['p'])/9;assert all(math.hypot(x,y)<=100 for x,y in zip(g['p'][::3],g['p'][1::3]))
 c=gzip.compress(json.dumps(old+[model],ensure_ascii=False,separators=(',',':')).encode(),9,mtime=0);assert json.loads(gzip.decompress(c))[:-1]==old;out.write_bytes(c)
 r={'base_sha':BASE,'candidate_sha':sha(c),'objects_before':len(old),'objects_after':len(old)+1,'object_id':ID,'anchor_rd':P,'radius_m_C':.98,'height_m_C':2.47,'game_surface_z':.1,'triangles':{k:len(g['c']) for k,g in model['d'].items()},'before_bytes':len(b),'after_bytes':len(c),'exact_prior_objects_preserved':True,'entire_footpath_BGT_and_model':True,'road_intersection_m2':0,'min_road_distance_BGT':disk.distance(unary_union(roadsB)),'source_sha':sha(source.read_bytes()),'roads_sha':sha(roads.read_bytes()),'terrain_sha':sha(terrain.read_bytes()),'limitations':'Actual BGT point and round white cap in both ortho years; radius and height estimate only; body neutral typology, no protected ad text, no road/physics/runtime edits.'};report.write_text(json.dumps(r,indent=2));print(json.dumps(r,indent=2))
if __name__=='__main__':main(*map(Path,sys.argv[1:]))
