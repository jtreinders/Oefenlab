# koppelt uitgesneden borden aan een plek: 1) hectometercode op de tekening = nummer in de areaalregistratie, 2) portaal met dezelfde hectometer, 3) RD-punt op tekening, 4) RD-punt in de lijst
import cv2,json,re,sys,csv,os,collections as C,math
s=sys.argv[1];T={}
for f in sys.argv[2:]:T.update({k[:9]:v for k,v in json.load(open(f)).items()})
ids={f[:9] for _,f in json.load(open(f'/tmp/kijk/bw/lijst_{s}.json'))}
W={r[0]+r[1]:r for r in csv.reader(open('/tmp/kijk/bw/WW.TXT',encoding='latin1')) if len(r)>5}
XY={r[0]+r[3]:(float(r[1]),float(r[2])) for r in csv.reader(open('/tmp/kijk/bw/wwxy.csv')) if len(r)>3 and r[1][:1].isdigit()}
def code(t):
  m=re.search(r'([ANRO0])\s?[O0]?(\d{2,3})\s?[-–—~]\s?(\d{1,3})[.,]\s?(\d{1,3})\s?([a-zA-Z]?)\s?[-–—~]*\s?(Re|Li|RE|LI|Ri|L1)\s?[-–—~]?\s?(\d)?',t)
  if not m:return None
  w=int(re.sub(r'\D','',m[2]));km=float(m[3]+'.'+(m[4]+'00')[:3]);return (w,km,m[6][:2].lower().replace('ri','re').replace('l1','li'),int(m[7] or 0))
G=[]
for a,g in json.load(open(f'/tmp/kijk/gar/{s}_meubilair_punt.json')):
  if a.get('type') in('Wegwijzer','Naambord','Aankondigingsbord'):
    c=code(a.get('rwsnummer') or '');
    if c:G.append((c,g['coordinates'][:2],a))
P=[]
for a,g in json.load(open(f'/tmp/kijk/gar/{s}_meubilair_lijn.json')):
  if 'ortaal' in (a.get('type') or ''):
    c=g['coordinates'] if g['type'][0]!='M' else g['coordinates'][0];m=re.search(r'([AN])\s?(\d+)\s+km\.?\s*(\d+)[.,](\d+)\s*(.*)',a.get('infox3') or '');P.append((c[0][:2],c[-1][:2],(int(m[2]),float(m[3]+'.'+m[4]),m[5].lower()) if m else None))
def maat(i,t):
  p=f'/tmp/kijk/bw/bord/{i}.png'
  if not os.path.exists(p):return None
  h,w=cv2.imread(p,-1).shape[:2];v=h/w;br=None
  m=re.search(r'(\d[ .]?\d{3})\s?[x×X*]\s?(\d[ .]?\d{3})',t)
  if m:
    a,b=[int(re.sub(r'\D','',q)) for q in m.groups()]
    if 500<=a<=14000 and 300<=b<=9000 and .5<(b/a)/v<2:br=a/1000
  return br,v
U=[];n=C.Counter()
for i in sorted(ids&set(T)|{i for i in ids if os.path.exists(f'/tmp/kijk/bw/bord/{i}.png')}):
  t=T.get(i,'');m=maat(i,t)
  if not m:n['geen plaatje']+=1;continue
  if re.search(r'vervallen|verwijder|niet geplaatst',t,re.I):n['vervallen']+=1;continue
  c=code(t);xy=None;hoe=None;ty=W.get(i[:8],['']*5)[4]
  if c:
    k=[q for q in G if q[0][0]==c[0] and abs(q[0][1]-c[1])<.03 and q[0][2]==c[2]]
    k=[q for q in k if q[0][3]==c[3]] or (k if len(k)==1 else [])
    if k:xy=k[0][1];hoe='nummer'
  if not xy:
    r=re.search(r'X\s?=?\s?(\d{6})',t);y=re.search(r'Y\s?=?\s?(\d{6})',t)
    if r and y:xy=(int(r[1]),int(y[1]));hoe='tekening'
  if not xy and i[:8] in XY:xy=XY[i[:8]];hoe='lijst'
  if not xy:n['geen plek']+=1;continue
  lh=re.search(r'(\d{2,3})\s?/\s?\d{2,3}',t);U.append(dict(id=i,x=xy[0],y=xy[1],br=m[0],v=m[1],hoe=hoe,ty=ty,code=c,boven=ty[:2] in('VR','WR') or ty[-1:] in 'PU' or 'ortaal' in t));n[hoe]+=1;n['br' if m[0] else 'br?']+=1
print(s,len(U),dict(n),'met code',sum(1 for i in T if code(T[i])));json.dump(U,open(f'/tmp/kijk/bw/ruw_{s}.json','w'))
# ---- kiezen en plaatsen
import numpy as np
from shapely.geometry import LineString,Point
MT=json.load(open(sys.argv[2].replace('r0','maat_'+s))) if os.path.exists(sys.argv[2].replace('r0','maat_'+s)) else {}
PL=[LineString([a,b]) for a,b,_ in P if math.dist(a,b)>5];B=[];rang={'nummer':0,'tekening':1,'lijst':2}
U=[u for u in U if not re.match('[WTNP]',u['ty'] or 'V') or u['ty'][:2]=='WR']
def goed(u):
  v=u['v'];return .1<v<2.4
bez=[]
for u in sorted((u for u in U if goed(u)),key=lambda u:(rang[u['hoe']],-int(u['id'][5:8]))):
  p=Point(u['x'],u['y']);n_=min(PL,key=p.distance) if PL else None;d=n_.distance(p) if n_ is not None else 1e9;br=u['br'] or (3.4 if u['v']>.75 else 4.8 if u['v']>.4 else 7. if u['boven'] else 3.2)
  if not u['boven']:br=min(br,3.8 if u['v']>.5 else 4.6)
  br=min(br,11.);port=d<(9 if u['hoe']!='lijst' else 45) and u['boven']
  zelf=u['boven'] and not port;n['eigen portaal']+=zelf
  if port:
    t=n_.project(p);L=n_.length;t=min(max(t,br/2+.4),max(br/2+.4,L-br/2-.4));k=PL.index(n_);vrij=[q for q in bez if q[0]==k]
    if any(abs(q[1]-t)<(q[2]+br)/2-.25 for q in vrij):
      # al iets op die plek: zoek het dichtstbijzijnde vrije stuk van de balk
      o=[c for c in np.arange(br/2+.3,L-br/2-.2,.5) if all(abs(q[1]-c)>=(q[2]+br)/2 for q in vrij)];o=[c for c in o if abs(c-t)<(4 if u['hoe']!='nummer' else 7)]
      if not o:n['geen ruimte']+=1;continue
      t=min(o,key=lambda c:abs(c-t))
    bez.append((k,t,br));q=n_.interpolate(t);x,y=q.x,q.y
  else:
    if not zelf and any(q[0]==-1 and math.dist((u['x'],u['y']),q[1])<12 for q in bez):n['dubbel naast weg']+=1;continue
    bez.append((-1,(u['x'],u['y']),br));x,y=u['x'],u['y']
  B.append(dict(id=u['id'],x=round(x,2),y=round(y,2),br=round(br,2),ho=round(br*u['v'],2),port=port,zelf=bool(zelf),hoe=u['hoe']))
print(s,len(B),'waarvan aan portaal',sum(b['port'] for b in B),dict(n));json.dump(B,open(f'/tmp/kijk/bw/borden_{s}.json','w'));json.dump([b['id'] for b in B],open(f'/tmp/kijk/bw/keus_{s}.json','w'))
