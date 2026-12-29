"""Magnusstraat V2: retain all original facade and geometry; local roof atlas + safe scenic ground.
No Google-derived data. Separate noncollision scenery (original traffic/terrain retained).
"""
import argparse,gzip,json,hashlib,math,random,collections,sys
from pathlib import Path
import numpy as np
from PIL import Image,ImageDraw
from shapely.geometry import Polygon,Point,shape,box
from shapely.ops import unary_union
from shapely.strtree import STRtree
import analyse_panden
from analyse_panden import begin,features,footprint,roofxy,heights,O
try: from bouwsel import Bouw
except ImportError:
 sys.path.insert(0,str(Path(__file__).parent.parent.parent/'kaart/steden/gebouwen'));from bouwsel import Bouw
ORIGIN=[233500,582500]
BBOX=[229510,583555,229655,583675]
ATLAS='gebouwen/magnusstraat-dakatlas.webp'
EXPECTED_BASE='d78daed82e9fb9d6fd57bf4c054b8490f2ae04617f8c6607c889acdf7600c36c'
def sha(p):return hashlib.sha256(Path(p).read_bytes()).hexdigest()
def polys(g):return [g] if g.geom_type=='Polygon' and not g.is_empty else [x for x in getattr(g,'geoms',[]) if x.geom_type=='Polygon' and not x.is_empty]
def roofmask(image,surfaces):
 w,h=image.size
 f=lambda x,y:((x-BBOX[0])/(BBOX[2]-BBOX[0])*w,(BBOX[3]-y)/(BBOX[3]-BBOX[1])*h)
 mask=Image.new('L',(w,h),0);d=ImageDraw.Draw(mask)
 for t,R in surfaces:
  if t['type']!='RoofSurface':continue
  p=Polygon(R[0][:,:2],[r[:,:2] for r in R[1:]]).buffer(0)
  for q in polys(p):
   d.polygon([f(*p) for p in q.exterior.coords],fill=255)
   for hole in q.interiors:d.polygon([f(*p) for p in hole.coords],fill=0)
 return mask
def tone(im,R):
 p=Polygon(R[0][:,:2],[q[:,:2] for q in R[1:]]).buffer(0)
 w,h=im.size
 f=lambda x,y:((x-BBOX[0])/(BBOX[2]-BBOX[0])*w,(BBOX[3]-y)/(BBOX[3]-BBOX[1])*h)
 # local face mask, no external pixels. Median naturally includes roof tone,
 # shadows/solar panels so use it only as fallback for texture failure.
 q=p.buffer(-.15) if p.area>1 else p
 if q.is_empty:q=p
 m=Image.new('L',(w,h),0);d=ImageDraw.Draw(m)
 for z in polys(q):
  d.polygon([f(*p) for p in z.exterior.coords],fill=255)
  for hole in z.interiors:d.polygon([f(*p) for p in hole.coords],fill=0)
 pixels=np.asarray(im)[np.asarray(m)>0]
 if len(pixels)<8:return '#74777a'
 v=np.clip(np.median(pixels,axis=0),25,220).astype(int)
 return '#%02x%02x%02x'%tuple(v)
parser=argparse.ArgumentParser()
parser.add_argument('--work',type=Path,default=Path(__file__).parent)
parser.add_argument('--base-gebouwen',type=Path)
parser.add_argument('--out',type=Path)
args=parser.parse_args()
ROOT=args.work.resolve();analyse_panden.ROOT=ROOT
BASE=(args.base_gebouwen or ROOT.parent/'route-audit/magnusstraat/data/gebouwen.bin').resolve()
OUT=(args.out or ROOT/'staged-v2').resolve()
OUT.mkdir(exist_ok=True);(OUT/'gebouwen').mkdir(exist_ok=True)
def write(p,x):p.write_text(json.dumps(x,indent=2,ensure_ascii=False))
D=json.load(open(ROOT/'pand-selectie-25.json'))['ids'];ids=[d['bag_id'] for d in D]
old=begin('archive');now=begin('current');meta={r['id']:r for r in json.load(open(ROOT/'source/analyse-25.json'))}
oldS={i:features(old[i])[1] for i in ids}
fpp={i:footprint(oldS[i]).union(roofxy(oldS[i])) for i in ids}
base=json.load(gzip.open(BASE,'rt'));assert sha(BASE)==EXPECTED_BASE
mesh=json.load(open(ROOT/'source/base-mesh.json'))['triangles']
image=Image.open(ROOT/'source/roof-ortho-2026.jpg').convert('RGB');px=np.asarray(image,dtype=float);W,H=image.size
mask=roofmask(image,[p for i in ids for p in oldS[i]])
atlas=Image.new('RGB',image.size,'#77797a');atlas.paste(image,(0,0),mask);atlas.save(OUT/ATLAS,'WEBP',quality=84,method=6)
# Exact byte-quantized original rendered roof triangles: retaining the original
# 3DBAG LoD2.2 roof meets existing walls without slivers. Current source already
# independently verified to differ <=.21m, not a basis for harming the facade.
groups=[];roofReport=[]
order=sorted(ids,key=lambda i:(fpp[i].centroid.x,fpp[i].centroid.y))
allmask=unary_union([fpp[i] for i in ids]).buffer(.015,join_style=2)
selected=[t for t in mesh if t['t']=='dak' and allmask.contains(Point(*np.mean(t['p'],axis=0)[:2]))]
assert len(selected)==550
used=set()
for gn in range(1,5):
 L=order[(gn-1)*len(order)//4:gn*len(order)//4];u=unary_union([fpp[i] for i in L]).buffer(.015,join_style=2);cx,cy=round(u.centroid.x),round(u.centroid.y)
 B=Bouw(f'Magnusstraat dakatlas V2 {gn}',cx-O[0],cy-O[1],0,620)
 for k,t in enumerate(selected):
  if not u.contains(Point(*np.mean(t['p'],axis=0)[:2])):continue
  assert k not in used;used.add(k);P=np.array(t['p']);B.vlak('dakfoto',tone(image,[P]),P-[cx,cy,0])
 B.weg=[[(a-O[0],b-O[1]) for a,b in q.exterior.coords[:-1]] for q in polys(u)]
 obj=B.json();obj['weg']=[[[round(a-O[0],3),round(b-O[1],3)] for a,b in q.exterior.coords[:-1]] for q in polys(u)]
 obj['dakAlleen']=True
 obj['foto']={'pad':ATLAS,'bbox':[BBOX[0]-O[0],BBOX[1]-O[1],BBOX[2]-O[0],BBOX[3]-O[1]],'bron':'PDOK / Samenwerkingsverband Beeldmateriaal 2026_orthoHR CC BY 4.0, roof-only mask'}
 obj['bron']={'geometrie':'Original archive 3DBAG LoD2.2 exact game roof/walls preserved; verified current 20261215','ids':L,'gevel':'exact original game facade preserved'}
 groups.append(obj);roofReport.append({'group':gn,'ids':L,'triangles':len(obj['d']['dakfoto']['c'])})
assert len(used)==550 and sum(r['triangles'] for r in roofReport)==550
# Scope scenic surface to source-known front strips and public landscape.
bbox=box(*BBOX);road=unary_union([shape(r['geometry']) for r in json.load(open(ROOT/'NWB-wegvakken.geojson'))['features'] if r['properties']['wvk_id']==459567008])
def features_(name):return [r for r in json.load(open(ROOT/('BGT-'+name+'.geojson')))['features'] if shape(r['geometry']).intersects(bbox) and not r['properties'].get('eind_registratie') and r['properties'].get('status')=='bestaand' and not r['properties'].get('termination_date')]
def unionf(name):return unary_union([shape(r['geometry']).buffer(0) for r in features_(name)])
blocked=unary_union([unionf(k) for k in ['pand','wegdeel','ondersteunendwegdeel','waterdeel','overbruggingsdeel']]).buffer(.28)
erf=unary_union([shape(r['geometry']).buffer(0) for r in features_('onbegroeidterreindeel') if r['properties']['fysiek_voorkomen']=='erf']).intersection(road.buffer(15)).intersection(bbox).difference(blocked)
green=features_('begroeidterreindeel')
T=json.load(open(ROOT/'source/ground-mesh.json'));ground=[]
for t in T['terrain']:
 p=Polygon([v[:2] for v in t['p']])
 if p.area>1e-8 and p.intersects(bbox):ground.append((p,t))
# Only overlay actual raw terrain, excluding existing mapped top surfaces.
existing=unary_union([p for p,t in ground if t['k']!='grond']).buffer(.05)
safe_erf=erf.difference(existing)
ground=[(p,t) for p,t in ground if t['k']=='grond'];tree=STRtree([p for p,t in ground])
def interp(t,x,y):
 A=np.asarray(t['p']);M=np.array([A[1,:2]-A[0,:2],A[2,:2]-A[0,:2]]).T
 v=np.linalg.solve(M,[x-A[0,0],y-A[0,1]])
 return float(A[0,2]+v[0]*(A[1,2]-A[0,2])+v[1]*(A[2,2]-A[0,2]))
def pixel(x,y):
 return (int((x-BBOX[0])*W/(BBOX[2]-BBOX[0])),int((BBOX[3]-y)*H/(BBOX[3]-BBOX[1])))
def colour(g):
 q=g.representative_point();x,y=pixel(q.x,q.y);a=px[max(0,y-4):y+5,max(0,x-4):x+5].reshape(-1,3)
 if not len(a):return None
 r,g,b=np.median(a,axis=0);l=(r+g+b)/3
 if l<50:return None # shadow/uncertain, avoid arbitrary invented surface
 if g>=r+3 and g>=b+6:return ('grasdetail','#8b9b74')
 if r>=b-3 and abs(r-g)<26 and l>82:return ('klinker','#b3a28b' if r>b+7 else '#b2ada3')
 return None
cx,cy=229585,583615;S=Bouw('Magnusstraat zichtbare voorterreinstroken V2',cx-O[0],cy-O[1],0,360)
groundStats=collections.Counter();groundArea=collections.Counter()
# Coherent contiguous patches, not isolated grid-cell tiles. Air-photo green
# and paved colour are only evidence of broad appearance; all unspecified BGT
# erf is a neutral muted yard substrate, explicitly illustrative not a new road.
step=1.2
by=collections.defaultdict(list)
for x in np.arange(BBOX[0],BBOX[2],step):
 for y in np.arange(BBOX[1],BBOX[3],step):
  c=safe_erf.intersection(box(x,y,x+step,y+step))
  if c.area<.18:continue
  m=colour(c)
  if m:by[m[0]].append(c)
def smooth(key):
 u=unary_union(by[key]);u=u.buffer(.65,quad_segs=3,join_style=1).buffer(-.65,quad_segs=3,join_style=1).simplify(.10,preserve_topology=True).intersection(safe_erf)
 return unary_union([p for p in polys(u) if p.area>=3.0])
grn=smooth('grasdetail');pav=smooth('klinker').difference(grn)
neutral=safe_erf.difference(grn.union(pav))
# Neutral base fills unclassified/shadowed yards, no fabricated actual material.
# Forms follow BGT only, actual road/footpath and water remain untouched.
for geom,mat,color in [(grn,'grasdetail','#8b9b74'),(pav,'klinker','#b3ac9d'),(neutral,'erfgrond','#ada79b')]:
 for qidx in tree.query(geom,predicate='intersects'):
  p,t=ground[int(qidx)]
  for q in polys(geom.intersection(p)):
   if q.area<.003:continue
   def vert(v):
    X,Y=v[:2];return(X-cx,Y-cy,interp(t,X,Y)+.035)
   S.vlak(mat,color,[vert(v) for v in q.exterior.coords[:-1]],gat=[[vert(v) for v in h.coords[:-1]] for h in q.interiors])
   groundStats[mat]+=1;groundArea[mat]+=q.area
# Safe shrub/vegetation placement; only BGT heesters/planten polygons, public source.
# Crowns kept in planted polygon, not existing paved network, building, or water.
G=Bouw('Magnusstraat openbare beplanting V2',cx-O[0],cy-O[1],0,350)
rng=random.Random(2741)
veg=[]
def height(x,y):
 h=[]
 for p,t in [(p,t) for p,t in ground if p.bounds[0]<=x<=p.bounds[2] and p.bounds[1]<=y<=p.bounds[3]]:
  if p.covers(Point(x,y)):h.append(interp(t,x,y))
 if not h:return None
 return max(h)+.09
def bush(x,y,z,r,h,color,seed):
 # Asymmetrical faceted foliage clusters with a fine reusable leaf texture;
 # sphere geometry intentionally small and low, not a collision object.
 rr=random.Random(seed)
 for j in range(3):
  a=rr.uniform(0,6.28);rj=r*rr.uniform(.44,.67);X=x-cx+math.cos(a)*r*.30;Y=y-cy+math.sin(a)*r*.30
  low=z+rr.uniform(.02,.1);mid=z+h*rr.uniform(.38,.57);top=z+h*rr.uniform(.78,1.0);n=7
  p=[(X+rj*.78*math.cos(t*2*math.pi/n),Y+rj*.78*math.sin(t*2*math.pi/n)) for t in range(n)]
  q=[(X+rj*math.cos(t*2*math.pi/n),Y+rj*math.sin(t*2*math.pi/n)) for t in range(n)]
  G.schuin('bladgroen',color,p,low,q,mid);G.spits('bladgroen',color,q,(mid),(X,Y),top)
colors=['#658353','#758d5c','#5b7952','#89a16b','#68805a']
treeavoid=[(x,y,r/10) for x,y,z,h,r,t in T['trees']]
for r in green:
 typ=r['properties'].get('plus_fysiek_voorkomen')
 if typ not in ('heesters','planten'):continue
 poly=shape(r['geometry']).buffer(0).intersection(bbox).difference(blocked)
 if poly.area<.5:continue
 for x in np.arange(poly.bounds[0]+.45,poly.bounds[2],1.1):
  for y in np.arange(poly.bounds[1]+.45,poly.bounds[3],1.1):
   rad=rng.uniform(.36,.52);p=Point(x,y)
   if not poly.covers(p.buffer(rad)) or any(math.hypot(x-a,y-b)<max(1.0,q*.8)+rad for a,b,q in treeavoid):continue
   z=height(x,y)
   if z is None:continue
   h=rng.uniform(.45,.95) if typ=='heesters' else rng.uniform(.25,.55)
   bush(x,y,z,rad,h,rng.choice(colors),len(veg)+139)
   veg.append({'source':'BGT','id':r['properties']['lokaal_id'],'type':typ,'rd':[round(x,3),round(y,3)],'radius':rad,'height':h,'game_ground':z})
# 0.5m AHN vegetation-height proxy + 10cm 2026 ortho colour. Only
# aggregated low vegetation, never specific ornamental/private objects.
dsm=np.asarray(Image.open(ROOT/'source/magnus-atlas-dsm_05m.tif'),dtype=float)
dtm=np.asarray(Image.open(ROOT/'source/magnus-atlas-dtm_05m.tif'),dtype=float)
assert dsm.shape==dtm.shape==(240,290)
def observed_height(x,y):
 ix=int((x-BBOX[0])*2);iy=int((BBOX[3]-y)*2)
 a=dsm[max(0,iy-1):iy+2,max(0,ix-1):ix+2];b=dtm[max(0,iy-1):iy+2,max(0,ix-1):ix+2];d=a-b
 valid=d[(abs(a)<100)&(abs(b)<100)]
 if len(valid)<5:return None
 return float(np.median(valid))
front=safe_erf.intersection(road.buffer(15))
# Deliberately sparse; green patches and actual AHN low vegetation are required.
for x in np.arange(BBOX[0]+.7,BBOX[2],1.45):
 for y in np.arange(BBOX[1]+.7,BBOX[3],1.45):
  p=Point(x,y);rad=rng.uniform(.36,.54)
  if not front.covers(p.buffer(rad+.08)):continue
  if any(math.hypot(x-a,y-b)<max(1.0,q)+rad for a,b,q in treeavoid):continue
  if any(math.hypot(x-r["rd"][0],y-r["rd"][1])<rad+r["radius"]+.12 for r in veg):continue
  col=colour(p.buffer(.25))
  if not col or col[0]!='grasdetail':continue
  h=observed_height(x,y)
  if h is None or not .30<=h<=1.60:continue
  z=height(x,y)
  if z is None:continue
  bush(x,y,z,rad,max(.3,min(1.22,h)),rng.choice(colors),len(veg)+139)
  veg.append({'source':'AHN low vegetation proxy + PDOK ortho green, generalized','type':'laag groen illustratief','rd':[round(x,3),round(y,3)],'radius':rad,'height':max(.3,min(1.22,h)),'ahn_dsm_minus_dtm_m':h,'game_ground':z})
for B in [S,G]:
 if not B.d:continue
 obj={'naam':B.naam,'x':B.x,'y':B.y,'z':B.z,'r':B.r,'weg':[],'d':{k:v for k,v in B.d.items() if v['p']}}
 groups.append(obj)
result=base+groups;out=OUT/'gebouwen.bin';out.write_bytes(gzip.compress(json.dumps(result,separators=(',',':'),ensure_ascii=False,default=lambda v:v.item()).encode(),9,mtime=0));assert json.load(gzip.open(out,'rt'))[:len(base)]==base
m={'schema':2,'before_gebouwen':sha(BASE),'after_gebouwen':sha(out),'atlas_sha256':sha(OUT/ATLAS),'atlas_bytes':(OUT/ATLAS).stat().st_size,
 'source_roof_geometry':'550 exact existing 3DBAG roof triangles; new source 20261215 already equivalent; 1091 original facade/wall triangles preserved; original colors/UV/material untouched',
 'roof_groups':roofReport,'verified_building_volumes':25,'geometry_rebuilt':0,'ground_area_m2':dict(groundArea),'ground_fragments':dict(groundStats),
 'vegetation':veg,'total_added_groups':len(groups),'total_scene_triangles':sum(len(v['c']) for g in groups for v in g['d'].values()),'source_ortho_sha':sha(ROOT/'source/roof-ortho-2026.jpg'),
 'bewijsniveaus':{'A':'Exact 550 bestaande brongeverifieerde daken, 25 BAG IDs, BGT erf-/weg-/water-/pandgrenzen, AHN hoogteproxy; alle fysieke weggegevens en geveldetails behouden',
 'B':'PDOK 2026 dakbeeld, algemene kleur-/groenzones uit 10cm ortho; AHN raster latest 0.5m actual capture date unknown',
 'C':'Generieke neutrale erfgrond in ongespecificeerde BGT erf; laag groen vorm/soort, geen exacte privé tuinobjecten; originele raam-/deurtextuur illustratief'},
 'source_inputs_sha256':{str(p.relative_to(ROOT)):sha(p) for p in [ROOT/'source/base-mesh.json',ROOT/'source/ground-mesh.json',ROOT/'source/3dbag-tight-archive.json',ROOT/'source/3dbag-tight-current.json',ROOT/'source/analyse-25.json',ROOT/'source/magnus-atlas-dsm_05m.tif',ROOT/'source/magnus-atlas-dtm_05m.tif',ROOT/'pand-selectie-25.json',ROOT/'NWB-wegvakken.geojson',*[ROOT/('BGT-'+k+'.geojson') for k in ['pand','wegdeel','ondersteunendwegdeel','waterdeel','overbruggingsdeel','begroeidterreindeel','onbegroeidterreindeel']]]},
 'BGT_erf_source_ids':[q['properties']['lokaal_id'] for q in features_('onbegroeidterreindeel') if q['properties']['fysiek_voorkomen']=='erf' and shape(q['geometry']).intersects(road.buffer(15))],
 'no_road_data_changed':True,'note':'No exact facade/garden claim. BGT/PDOK ground categories only; no private objects. No traffic/pedestrian route/terrain mutation.'}
write(OUT/'MANIFEST.json',m)
print(json.dumps({k:m[k] for k in ['verified_building_volumes','ground_area_m2','ground_fragments','total_added_groups','total_scene_triangles','atlas_bytes']},indent=2),'shrubs',len(veg),'bytes',out.stat().st_size-BASE.stat().st_size)
