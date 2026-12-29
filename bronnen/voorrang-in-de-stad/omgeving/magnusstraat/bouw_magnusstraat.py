"""Rebuild 25 verified LoD2.2 volumes, preserving other snapshot members.
Facade appearance is an illustrative rendering, not surveyed window/material detail.
Roof atlas derived only from CC-BY 2026 PDOK licensed orthophoto, masked to roofs.
"""
import argparse, collections, gzip, hashlib, json, math, sys
from pathlib import Path
import numpy as np
from PIL import Image,ImageDraw
from shapely.geometry import Polygon, Point, shape, box
from shapely.ops import unary_union, nearest_points
from shapely.prepared import prep
from shapely.affinity import translate
ROOT=Path(__file__).parent
try: from bouwsel import Bouw
except ImportError:
 sys.path.insert(0,str(Path(__file__).resolve().parents[2]/'kaart/steden/gebouwen'));from bouwsel import Bouw
from analyse_panden import begin,features,footprint,roofxy,heights,O
import analyse_panden as ap
ORIGIN=[233500,582500]
BBOX=[229510,583555,229655,583675]
ATLAS='gebouwen/magnusstraat-dakatlas.webp'
EXPECTED_BASE='d78daed82e9fb9d6fd57bf4c054b8490f2ae04617f8c6607c889acdf7600c36c'
COLORS=['#aa8873','#b09a83','#a78b79','#b99b87','#9b8374','#b1a08f']
TRIM=['#ded9ce','#cfcfc5','#d7d0c3','#c8c0b4']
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
def rectangle(W,u,z,br,ho,d):
 return [W(u,z,d),W(u+br,z,d),W(u+br,z+ho,d),W(u,z+ho,d)]
def decor(B,R,fp,others,road,color,trim,ground,bouwlagen,rank):
 # Exact source exterior wall plane. Openings are representative typology only,
 # never a claim of the real door/window layout.
 r=R[0];rel=r-np.array([B.x+O[0],B.y+O[1],0]);n=np.cross(rel-rel[0],np.roll(rel-rel[0],-1,axis=0)).sum(0)
 length=np.linalg.norm(n)
 if length<.1:return 0
 n/=length
 if abs(n[2])>.12:return 0
 norm=n[:2]/np.linalg.norm(n[:2]);mid=np.mean(r[:,:2],axis=0)
 P=Point(*mid);plus=Point(*(mid+norm*.3));minus=Point(*(mid-norm*.3))
 if fp.buffer(.03).covers(plus) and not fp.buffer(.03).covers(minus):norm=-norm;plus=minus
 elif not fp.buffer(.03).covers(minus) or fp.buffer(.03).covers(plus):return 0
 # Party/shared walls must not get decorative openings.
 if others.buffer(.025).covers(plus):return 0
 close=nearest_points(P,road)[1];bearing=np.array([close.x-mid[0],close.y-mid[1]])
 front=float(bearing@norm)/max(1,np.linalg.norm(bearing))
 if front<.35:return 0
 h=np.array([-norm[1],norm[0]]);p0=rel[0,:2];U=lambda p:float((p[:2]-p0)@h)
 P=Polygon([(U(p),p[2]) for p in rel],[[(U(p),p[2]) for p in (q-np.array([B.x+O[0],B.y+O[1],0]))] for q in R[1:]]).buffer(0)
 if P.is_empty or P.area<5:return 0
 u0,z0,u1,z1=P.bounds;usable=P.buffer(-.16)
 if u1-u0<2.8 or usable.is_empty:return 0
 # All rectangles must lie fully on measured wall. Low annexes stay plain.
 if z1-ground<3.6:return 0
 W=lambda u,z,d:(p0[0]+h[0]*u+norm[0]*d,p0[1]+h[1]*u+norm[1]*d,z)
 count=0;L=u1-u0
 # Modern semidetached typology: broad glazing, narrower upper floor.
 # Mirror relative position for paired homes; no real window location claim.
 for floor in range(min(3,max(1,bouwlagen))):
  sill=ground+(.82 if floor==0 else .9+2.75*floor)
  height=1.55 if floor==0 else 1.28 if floor==1 else 1.05
  if floor==0 and L>3.8:
   door_u=u0+(.35 if rank%2 else L-1.25)
   # Generic doorway, no house number, private details or photographic texture.
   if usable.covers(box(door_u,ground+.12,door_u+.95,ground+2.2)):
    B.vlak('verf',trim,rectangle(W,door_u,ground+.12,.95,2.08,.025))
    B.vlak('verf','#4d514f',rectangle(W,door_u+.07,ground+.16,.81,2.0,.045))
    count+=1
  else:door_u=None
  nwin=max(1,min(3,int(L//2.6)))
  if floor==0 and L<5.5:nwin=1
  for k in range(nwin):
   u=u0+L*(k+1)/(nwin+1)
   br=min(2.05 if floor==0 else 1.55,L/(nwin+1)*.86)
   if door_u is not None and abs(u-door_u-.475)<br/2+.63:
    u=u0+L*(.33 if rank%2==0 else .67)
   left=u-br/2
   if door_u is not None and left<door_u+1 and left+br>door_u-.05:continue
   if not usable.covers(box(left,sill,left+br,sill+height)):continue
   B.vlak('verf',trim,rectangle(W,left,sill,br,height,.025))
   B.vlak('glas','#3b505b',rectangle(W,left+.075,sill+.075,br-.15,height-.15,.05))
   if br>1.3:B.vlak('verf',trim,rectangle(W,u-.03,sill+.05,.06,height-.1,.065))
   count+=1
 return count
def main():
 sel=json.load(open(ROOT/'pand-selectie-25.json'))['ids'];analysis={r['id']:r for r in json.load(open(ROOT/'source/analyse-25.json'))};old=begin('archive');current=begin('current')
 basepath=BASEPATH
 if sha(basepath)!=EXPECTED_BASE:raise SystemExit('base gebouwen changed, do not overwrite')
 baseline=json.load(gzip.open(basepath,'rt'))
 roads=json.load(open(ROOT/'NWB-wegvakken.geojson'))['features'];road=unary_union([shape(r['geometry']) for r in roads if r['properties']['wvk_id']==459567008]);assert not road.is_empty
 ids=[x['bag_id'] for x in sel];now={i:features(current[i]) for i in ids};prev={i:features(old[i]) for i in ids};fpp={i:footprint(now[i][1]) for i in ids}
 allfp={i:footprint(features(f)[1]) for i,f in current.items()}
 # Detect pairs by contiguous polygons; use shared brick palette across a pair.
 clusters=[];remaining=set(ids)
 while remaining:
  i=min(remaining);group={i};remaining.remove(i)
  grew=True
  while grew:
   add={j for j in remaining if any(fpp[j].distance(fpp[k])<.12 for k in group)};grew=bool(add);group|=add;remaining-=add
  clusters.append(sorted(group))
 colors={};trims={}
 for k,pair in enumerate(sorted(clusters,key=lambda c:sum(fpp[i].centroid.x for i in c)/len(c))):
  for i in pair:colors[i]=COLORS[k%len(COLORS)];trims[i]=TRIM[k%len(TRIM)]
 image=Image.open(ROOT/'source/roof-ortho-2026.jpg').convert('RGB');assert image.size==(1450,1200)
 mask=roofmask(image,[p for i in ids for p in now[i][1]])
 outdir=ROOT/'staged';(outdir/'gebouwen').mkdir(exist_ok=True,parents=True)
 atlas=Image.new('RGB',image.size,'#77797a');atlas.paste(image,(0,0),mask);atlas.save(outdir/ATLAS,'WEBP',quality=84,method=6)
 # Group 6–7 nearby volumes; shared atlas and material instances, four LOD groups.
 order=sorted(ids,key=lambda i:(fpp[i].centroid.x,fpp[i].centroid.y))
 groups=[];records=[]
 for gn in range(1,5):
  L=order[(gn-1)*len(order)//4:gn*len(order)//4];u=unary_union([fpp[i] for i in L]);cx,cy=(round(u.centroid.x),round(u.centroid.y));B=Bouw(f'Magnusstraat 3DBAG proef {gn}',int(cx-O[0]),int(cy-O[1]),0,620)
  masks=[]
  for rank,i in enumerate(L):
   A,S=now[i];arc,Sold=prev[i];r=analysis[i];zg,h,_=heights(A,S);off=r['game_z_offset'];assert r['roof_matches']==r['roof_vertices'] and abs(off)<.03
   assert r['existing_overlay_overlap_m2']<.01 and r['current_archive_iou']>.97
   others=unary_union([p for j,p in allfp.items() if j!=i]);wallN=roofN=detail=0;st0=sum(len(x['c']) for x in B.d.values());starts={k:len(v['c']) for k,v in B.d.items()}
   for sem,R in S:
    t=sem['type'];local=[Q-np.array([cx,cy,zg-off]) for Q in R]
    if t=='GroundSurface':continue
    if t=='RoofSurface':
     B.vlak('dakfoto',tone(image,R),local[0],gat=local[1:]);roofN+=1
    else:
     B.vlak('steen',colors[i],local[0],gat=local[1:]);wallN+=1
     # Decor takes global RD XY and game-relative Z, not NAP.
     globalGame=[Q-np.array([0,0,zg-off]) for Q in R]
     detail+=decor(B,globalGame,fpp[i],others,road,colors[i],trims[i],off,int(A.get('b3_bouwlagen') or 2),rank)
   oldmask=footprint(Sold).union(roofxy(Sold));masks.append(oldmask)
   record={'bag_id':i,'group':gn,'footprint_iou_current_bgt':r['current_bgt_iou'],'current_archive_iou':r['current_archive_iou'],
    'archive_peak_game_m':r['archive_relative_peak']+off,'current_peak_game_m':h+off,'game_ground_offset_m':off,'roof_faces':roofN,'wall_faces':wallN,
    'illustrative_facade_details':detail,'triangle_count':sum(len(x['c']) for x in B.d.values())-st0,'material_ranges':{k:[starts.get(k,0),len(v['c'])] for k,v in B.d.items() if len(v['c'])>starts.get(k,0)},
    'facade_status':'illustrative typology, no verified street-level imagery','roof_status':'exact 3DBAG v20261215 LoD2.2 + masked PDOK 2026 roof atlas'}
   records.append(record)
  # Use very tight archive mask, not Bouw.json's generic .45m expansion.
  g=unary_union(masks).buffer(.015,join_style=2)
  # Runtime footprint predicate handles simple outer polygons; assert no holes.
  assert all(not p.interiors for p in polys(g))
  # Bouw.json requires footprints; override after serialization to precision mask.
  B.weg=[[(a-O[0],b-O[1]) for a,b in q.exterior.coords[:-1]] for q in polys(g)]
  obj=B.json();obj['weg']=[[[round(a-O[0],3),round(b-O[1],3)] for a,b in q.exterior.coords[:-1]] for q in polys(g)]
  obj['foto']={'pad':ATLAS,'bbox':[int(BBOX[0]-O[0]),int(BBOX[1]-O[1]),int(BBOX[2]-O[0]),int(BBOX[3]-O[1])],'bron':'PDOK / Samenwerkingsverband Beeldmateriaal 2026_orthoHR CC BY 4.0, roof-only mask'}
  obj['bron']={'geometrie':'3DBAG v20261215 LoD2.2 (CC BY 4.0)','ids':L,'gevel':'illustratieve typologie; geen gemeten raamposities'}
  groups.append(obj)
 result=baseline+groups
 # deterministic gzip, preserving every old JSON object byte-equivalent structurally.
 newpath=outdir/'gebouwen.bin';newpath.write_bytes(gzip.compress(json.dumps(result,separators=(',',':'),ensure_ascii=False).encode(),9,mtime=0))
 check=json.load(gzip.open(newpath,'rt'));assert check[:len(baseline)]==baseline and len(check)==len(baseline)+4
 manifest={'schema':1,'base_gebouwen_sha256':sha(basepath),'after_gebouwen_sha256':sha(newpath),
  'before_objects':len(baseline),'after_objects':len(result),'new_groups':len(groups),'updated_building_volumes':len(records),
  'atlas_sha256':sha(outdir/ATLAS),'atlas_bytes':(outdir/ATLAS).stat().st_size,'atlas_bbox_rd':BBOX,'atlas_resolution':[1450,1200],
  'before_bytes':basepath.stat().st_size,'after_bytes':newpath.stat().st_size,
  'source_archive_sha256':sha(ROOT/'source/3dbag-tight-archive.json'),'source_current_sha256':sha(ROOT/'source/3dbag-tight-current.json'),'source_photo_sha256':sha(ROOT/'source/roof-ortho-2026.jpg'),
  'volumes':records,'note':'No road/net/wegdek/water/bundle changes. 6 public BGT elements verified unchanged. O17 current source BGT discrepancy no unsupported added volume.'}
 (outdir/'MANIFEST.json').write_text(json.dumps(manifest,indent=2,ensure_ascii=False))
 print('built',len(records),'volumes',len(groups),'groups','triangles',sum(r['triangle_count'] for r in records),'approx facade elements',sum(r['illustrative_facade_details'] for r in records),'bytes delta',manifest['after_bytes']-manifest['before_bytes'],'atlas',manifest['atlas_bytes'])
if __name__=='__main__':
 q=argparse.ArgumentParser(description=__doc__);q.add_argument('--work',required=True,type=Path);q.add_argument('--base-gebouwen',required=True,type=Path);args=q.parse_args()
 ROOT=args.work.resolve();ap.ROOT=ROOT;BASEPATH=args.base_gebouwen.resolve();main()
