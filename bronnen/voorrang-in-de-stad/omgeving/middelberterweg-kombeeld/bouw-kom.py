"""Append-only visual H1/H2 faces using exact existing canvas appearance quantized onto cm scenery triangles. No net/legal data."""
import collections,gzip,hashlib,json,math,sys
from pathlib import Path
from PIL import Image
from shapely.geometry import Point,Polygon
from shapely.ops import unary_union
BASE='b4b7c410a7edda60c34ea40cb029f2504c733919a4f65dbea3ba043c200b709e';ORIGIN=(233500,582500);sha=lambda b:hashlib.sha256(b).hexdigest();W=(238177.487,583129.124);E=(238185.386,583131.053)
IDS=[('07e3eccf-04c8-4b8d-aee1-6c46bd34de47','H2',0,(238177.465,583129.071)),('adaa2275-6fd7-439e-9d7e-bd3e4ee70dd8','H1',180,(238177.509,583129.177)),('d0b9eb78-9071-4923-aea5-85c64dc94c6a','H1',180,E)]
PAL=[('#0a4a9c',(10,74,156)),('#ffffff',(255,255,255)),('#c1121c',(193,18,28))];WCM,HCM=100,28
class Model:
 def __init__(self):self.d=collections.defaultdict(lambda:{'p':[],'u':[],'k':[],'c':[]})
 def tri(self,k,c,a,b,d):
  g=self.d[k];
  if c not in g['k']:g['k'].append(c)
  for x,y,z in [a,b,d]:g['p'] += [round(x*100),round(y*100),round(z*100)];g['u'] += [round(x*100),round(z*100)]
  g['c'].append(g['k'].index(c));assert len(set(tuple(round(v*100)for v in p)for p in (a,b,d)))==3
 def quad(self,k,c,p):self.tri(k,c,p[0],p[1],p[2]);self.tri(k,c,p[0],p[2],p[3])
 def post(self):
  # Existing runtime geometry .03m radius and 2.7m post; illustration dimensions not field measurement.
  for i in range(6):
   a,b=2*math.pi*i/6,2*math.pi*(i+1)/6;p=(.035*math.cos(a),.035*math.sin(a));q=(.035*math.cos(b),.035*math.sin(b));self.quad('metaal','#9aa0a4',[(*p,0),(*q,0),(*q,2.7),(*p,2.7)])
 def face(self,art,bearing,back=False):
  # Native borden.js .72*1.9 plane aspect. Narrower 1m plate to stay wholly off ditch in this source/model verge, C scale.
  im=Image.open(art).convert('RGBA').crop((2,62,254,192)).resize((WCM,HCM),Image.Resampling.LANCZOS);grid=[]
  for y in range(HCM):
   row=[]
   for x in range(WCM):
    p=im.getpixel((x,y));row.append(None if p[3]<128 else '#8b9094' if back else min(PAL,key=lambda c:sum((c[1][i]-p[i])**2 for i in range(3)))[0])
   grid.append(row)
  # Adjacent same-colour rows merged into rectangles, no per-pixel meshes and no texture dependency.
  rect=[];active={}
  for y,row in enumerate(grid+[[]]):
   runs=[];x=0
   while x<len(row):
    j=x+1
    while j<len(row) and row[j]==row[x]:j+=1
    if row[x] is not None:runs.append((x,j,row[x]))
    x=j
   now=set(runs)
   for k,v in list(active.items()):
    if k not in now:rect.append((*k,v,y));del active[k]
   for k in runs:active.setdefault(k,y)
  # Bearing 0 front normal south, 180 front north, identical to native sign renderer h=-bearing.
  s=1 if bearing==0 else -1;faceY=-s*.05
  q=lambda x,y:(s*(x-WCM/2)/100,faceY,2.4+(HCM/2-y)/100)
  for x0,x1,c,y0,y1 in rect:self.quad('verf',c,[q(x0,y0),q(x1,y0),q(x1,y1),q(x0,y1)])
  return len(rect)

def main(base,ndw_rd,ndw_current,terrain,road,water,net,out,report):
 raw=base.read_bytes();assert sha(raw)==BASE;old=json.loads(gzip.decompress(raw));assert not any(any(math.hypot(b['x']-(p[0]-ORIGIN[0]),b['y']-(p[1]-ORIGIN[1]))<3 for p in (W,E))for b in old)
 r={f['id']:f for f in json.loads(ndw_rd.read_text())['features']};c={f['id']:f for f in json.loads(ndw_current.read_text())['features']}
 for id,k,b,p in IDS:
  assert tuple(r[id]['geometry']['coordinates'])==p
  for f in (r[id],c[id]):q=f['properties'];assert (q['rvvCode'],q['bearing'],q['blackCode'],q['placement'])==(k,b,'Groningen','ALONG')
 n=json.loads(gzip.decompress(net.read_bytes()));assert tuple(n['o'])==ORIGIN
 for p in W,E:assert not any(math.hypot(b[1]-(p[0]-ORIGIN[0]),b[2]-(p[1]-ORIGIN[1]))<30 for b in n['borden'])
 ts=json.loads(terrain.read_text());groups=collections.defaultdict(list)
 for t in ts:groups[t['kind']].append(Polygon([v[:2]for v in t['vertices']]).buffer(0))
 union={k:unary_union(v)for k,v in groups.items()};rd=unary_union([Polygon() if not f['geometry'] else __import__('shapely').geometry.shape(f['geometry']) for f in json.loads(road.read_text())['features'] if f['properties'].get('functie')=='rijbaan lokale weg' and f['properties'].get('relatieve_hoogteligging')==0]);wa=unary_union([__import__('shapely').geometry.shape(f['geometry'])for f in json.loads(water.read_text())['features']])
 A=[];meshes=[]
 for name,P,faces in [('West',W,[('H2',0,False),('H1',180,False)]),('Oost',E,[('H1',180,False),('H1',0,True)])]:
  # 1.00m x .1m panel plan polygon at height; exact analytical clear from model/BGT water and road.
  p=Point(*P);post=p.buffer(.035);panel=Polygon([(P[0]-.5,P[1]-.05),(P[0]+.5,P[1]-.05),(P[0]+.5,P[1]+.05),(P[0]-.5,P[1]+.05)])
  assert post.difference(union['grond']).area<1e-8;assert all(panel.intersection(union[k]).area<1e-8 for k in ('asfalt','water') if k in union);assert post.intersection(union['groen']).area<1e-8;assert panel.intersection(rd).area<1e-8 and panel.intersection(wa).area<1e-8
  assert all(abs(q[2])<.001 for t in ts if t['kind']=='grond' and Polygon([v[:2]for v in t['vertices']]).intersects(post)for q in t['vertices'])
  m=Model();m.post();rects=[m.face(Path(__file__).parent/(k+'.png'),b,z) for k,b,z in faces];M={'naam':'Middelberterweg kombeeld '+name+' (visuele bronproef)','x':P[0]-ORIGIN[0],'y':P[1]-ORIGIN[1],'z':-.09,'r':400,'weg':[],'d':dict(m.d)};meshes.append(M);A.append({'cluster':name,'rd':P,'faces':faces,'rectangles':rects,'triangle_counts':{k:len(v['c'])for k,v in M['d'].items()},'road_distance_panel_BGT':panel.distance(rd),'water_distance_panel_BGT':panel.distance(wa),'road_distance_panel_game':panel.distance(union['asfalt']),'water_distance_panel_game':panel.distance(union['water']),'raw_mesh_ground_z':0,'native_rendered_ground_z':-.09,'panel_over_green_plan_m2':panel.intersection(union['groen']).area,'pole_over_green_m2':post.intersection(union['groen']).area})
 cand=gzip.compress(json.dumps(old+meshes,ensure_ascii=False,separators=(',',':')).encode(),9,mtime=0);assert json.loads(gzip.decompress(cand))[:-2]==old;out.write_bytes(cand);report.write_text(json.dumps({'base_sha':BASE,'candidate_sha':sha(cand),'before_bytes':len(raw),'after_bytes':len(cand),'objects_before':len(old),'objects_after':len(old)+2,'source_hashes':{f.name:sha(f.read_bytes())for f in [ndw_rd,ndw_current,terrain,road,water,net]},'source_record_ids':IDS,'clusters':A,'limitations':'Visual only from exact existing H1/H2 artwork, raster adapted into cm geometry; two poles, three sign faces, east grey back, no fabricated H2/A1/A2, no changes to net/legal/physics. Source type/name/direction verified, size and layout illustrative, full legal context missing: hold publication pending traffic review.'},indent=2));print(report.read_text())
if __name__=='__main__':main(*map(Path,sys.argv[1:]))
