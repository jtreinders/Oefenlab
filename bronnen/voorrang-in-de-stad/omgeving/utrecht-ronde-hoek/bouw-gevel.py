"""Small public facade treatment only. Uses source wall segments, no net or tile edits."""
from pathlib import Path
import math,json,gzip,hashlib
import numpy as np
from shapely.geometry import Polygon,box,Point,shape
from shapely.ops import triangulate
import argparse
B=Path(__file__).parent
PARSER=argparse.ArgumentParser(description=__doc__)
PARSER.add_argument('--base',type=Path,default=B.parent/'route-audit/utrecht-biltstraat/data/utrecht/gebouwen.bin')
PARSER.add_argument('--bron',type=Path,default=B.parent/'utrecht-biltstraat-omgeving')
PARSER.add_argument('--out',type=Path,default=B/'gebouwen-kandidaat.bin')
PARSER.add_argument('--rapport',type=Path,default=B/'bouw-proef.json')
args=PARSER.parse_args();src=args.bron;data=args.base
required={'3dbag-0344100000080665.json':'c128caee0c332ae05eb9806521be6f3b72001df1b93495ade584efe7535fd26a','3dbag-0344100000076321.json':'2662bd86527a012434f9bcdba4f793d3741ff39a75046dcb14c90b8731b22f8e','hoek-BAG-selectie.json':'4bbcaaf1983d0befd72192320c8090258e2ff8aef5a73a833c24f158b70d7ff2'}
for name,h in required.items():assert hashlib.sha256((src/name).read_bytes()).hexdigest()==h,name
assert args.out.resolve()!=data.resolve(),'never overwrite baseline'
old=data.read_bytes();assert hashlib.sha256(old).hexdigest()=='6d4aafffdc2751cbbb7caa7d4d1ec6497d8d392d769de8d7e5bee214a9762c26'
records=json.loads(gzip.decompress(old));assert len(records)==35
ids={'0344100000080665':[9,48,49,12,45,15,14,31,56,58,34],'0344100000076321':[33,1,3,44,10,8,11,105,104,9,2,12,13,14]}
G=json.loads((src/'hoek-BAG-selectie.json').read_text())['features'];pands={f['properties']['identificatie']:shape(f['geometry']) for f in G}
origin=[137446,456357];origin_game=[946,857];segments=[];end=None;s=0
for k,js in ids.items():
 d=json.loads((src/('3dbag-'+k+'.json')).read_text());a=d['feature'];m=d['metadata']['transform'];p=np.array(a['vertices'])*np.array(m['scale'])+np.array(m['translate']);g=a['CityObjects']['NL.IMBAG.Pand.'+k+'-0']['geometry'][-1]
 for i in js:
  assert g['semantics']['surfaces'][g['semantics']['values'][0][i]]['type']=='WallSurface'
  q=p[g['boundaries'][0][i][0]];xy=list(dict.fromkeys(tuple(x[:2]) for x in q));assert len(xy)==2,(i,xy)
  if end and math.dist(end,xy[1])<math.dist(end,xy[0]):xy=xy[::-1]
  assert end is None or math.dist(end,xy[0])<.001
  L=math.dist(*xy);dx=(xy[1][0]-xy[0][0])/L;dy=(xy[1][1]-xy[0][1])/L;nx,ny=dy,-dx
  h0=float(min(q[:,2]));poly=Polygon([(s+(x-xy[0][0])*dx+(y-xy[0][1])*dy,z-h0)for x,y,z in q]).buffer(0)
  segments.append({'BAG':k,'surface':i,'s0':s,'s1':s+L,'xy0':xy[0],'xy1':xy[1],'dir':[dx,dy],'normal':[nx,ny],'shape':poly,'z0':h0,'maxz':float(q[:,2].max()-h0)})
  end=xy[1];s+=L
assert 25<s<26
# Shared miter joins for continuous treatment: no uncovered brown seams at convex facets.
# Bounded projection on exact source edge; both adjacent faces share identical endpoints.
joins=[segments[0]['normal']]
for a,b in zip(segments,segments[1:]):
 n,m=np.array(a['normal']),np.array(b['normal']);v=n+m;d=1+float(n@m)
 if d<.2: j=(n+m)/2
 else:j=v/d
 if np.linalg.norm(j)>2:j=j/np.linalg.norm(j)*2
 joins.append(j.tolist())
joins.append(segments[-1]['normal'])
for i,a in enumerate(segments):a['miter0']=joins[i];a['miter1']=joins[i+1]
P=[];C=[];K=[];U=[]
def paint(poly,color,off):
 if color not in K:K.append(color)
 c=K.index(color)
 for a in segments:
  v=poly.intersection(a['shape'])
  if v.is_empty:continue
  for g in ([v] if v.geom_type=='Polygon' else getattr(v,'geoms',[])):
   if g.geom_type!='Polygon' or g.area<.00005:continue
   for t in triangulate(g):
    if t.area<.00005 or not g.buffer(1e-8).covers(t):continue
    V=[]
    for q,z in list(t.exterior.coords)[:3]:
     l=q-a['s0'];f=l/(a['s1']-a['s0']);j=(1-f)*np.array(a['miter0'])+f*np.array(a['miter1']);x=a['xy0'][0]+a['dir'][0]*l+j[0]*off;y=a['xy0'][1]+a['dir'][1]*l+j[1]*off
     V.append([round((x-origin[0])*100),round((y-origin[1])*100),round(z*100)])
    if len(set(map(tuple,V)))<3:continue
    v0,v1,v2=np.array(V);n=np.cross(v1-v0,v2-v0)
    if np.dot(n[:2],a['normal'])<0:V=[V[0],V[2],V[1]]
    P.extend(z for v in V for z in v);C.append(c);U.extend([0]*6)
# Northfront top capped: leave the original dormer window/upper details untouched.
# Curved facade's source-proven blank wall above cornice follows original silhouette.
paint(box(0,.01,12.39,9.12),'#e1ddd2',.065)
paint(box(12.39,.01,s,13),'#e1ddd2',.065)
paint(box(0,.02,s,.43),'#858680',.075)
paint(box(0,.43,s,.53),'#a7a79e',.085)
for lo,hi,col,dep in [(4.18,4.27,'#aaa89f',.075),(4.27,4.43,'#eae6db',.10),(4.43,4.51,'#b7b6ac',.085),(8.64,8.75,'#adaca4',.075),(8.75,8.92,'#eae6db',.105),(8.92,9.01,'#b4b1a6',.085)]:
 paint(box(0,lo,s,hi),col,dep)
for z in [1.01,1.56,2.14,2.72,3.30,3.88]:paint(box(0,z,s,z+.012),'#d5d0c4',.066)
def roundtop(cx,w,lo,hi,r):
 l=cx-w/2;rr=cx+w/2;pts=[(l,lo),(rr,lo),(rr,hi-r)]
 for a in np.linspace(0,math.pi/2,5)[1:]:pts.append((rr-r+r*math.cos(a),hi-r+r*math.sin(a)))
 for a in np.linspace(math.pi/2,math.pi,5):pts.append((l+r+r*math.cos(a),hi-r+r*math.sin(a)))
 pts.append((l,hi-r));return Polygon(pts)
# Tall upright rounded-corner fenestration follows public historical example as illustrative.
bays=[(2.55,1.16),(4.67,1.13),(7.22,1.22),(9.63,1.13),(11.64,1.05),(14.25,1.30),(17.36,1.28),(20.08,1.28),(23.60,1.24)]
for j,(x,w) in enumerate(bays):
 for row,(lo,hi) in enumerate([(.77,3.88),(4.88,8.10)]):
  door=(row==0 and j==1);l=.12 if door else lo
  paint(roundtop(x,w+.25,l-.045,hi+.09,.22),'#e8e4da',.088)
  paint(roundtop(x,w+.11,l,hi,.18),'#9d9c94',.105)
  paint(roundtop(x,w,l+.06,hi-.055,.15),'#ebe8de',.12)
  glass=roundtop(x,w-.13,l+.15,hi-.13,.12)
  if door:
   paint(glass,'#594e43',.135);paint(roundtop(x,w-.19,2.45,hi-.19,.10),'#576974',.145);paint(box(x-w/2+.11,.35,x+w/2-.11,.47),'#a49a87',.145)
  else:
   paint(glass,'#576975',.135);paint(glass.intersection(box(x-w,lo+.18,x+w,lo+1.40)),'#667d87',.144);paint(glass.intersection(box(x-.027,lo+.18,x+.027,hi-1.10)),'#d9d8d1',.151)
  paint(glass.intersection(box(x-w,hi-1.085,x+w,hi-1.025)),'#d5d4cb',.153)
  if not door:paint(box(x-w/2-.155,l-.09,x+w/2+.155,l-.025),'#dbd8cb',.12)
obj={'naam':'Biltstraat-Kruisstraat historische hoek — gevelbeeld','x':origin_game[0],'y':origin_game[1],'z':0,'r':165,'weg':[],'d':{'verf':{'k':K,'p':P,'c':C,'u':U}}}
assert len(P)==9*len(C) and len(U)==6*len(C)
allr=records+[obj];raw=json.dumps(allr,separators=(',',':'),ensure_ascii=False).encode();out=gzip.compress(raw,compresslevel=9,mtime=0)
assert json.loads(gzip.decompress(out))[:-1]==records
args.out.write_bytes(out)
args.rapport.write_text(json.dumps({'baseline':hashlib.sha256(old).hexdigest(),'candidate':hashlib.sha256(out).hexdigest(),'bytes_before':len(old),'bytes_after':len(out),'records_before':len(records),'records_after':len(allr),'tris':len(C),'max_normal_offset_m':.153,'max_miter_vector_multiplier':max(float(np.linalg.norm(j))for j in joins),'path_length_m':s,'segments':[{k:v for k,v in a.items()if k!='shape'}for a in segments],'historical_appearance_illustrative':True,'weg':[],'no_runtime_or_tile_changes':True,'material':'verf'},indent=2))
print(args.rapport.read_text()[:600])
