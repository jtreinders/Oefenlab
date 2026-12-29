# Tramsporen aaneenrijgen tot lange rijlijnen, rijrichting bepalen (rechts rijden) en in uit/net.json zetten.
# Bij wissels loopt een lijn door over het spoor waar hij op uitkomt, zodat trams niet midden op straat verdwijnen.
import sys;sys.path.insert(0,'.')
from gebied import X0,X1,Y0,Y1,OX,OY
from hoogte import mm
import json,glob,math,collections as C,numpy as np
from shapely.geometry import LineString,Point
from shapely.strtree import STRtree
hd=lambda a,b:math.atan2(b[1]-a[1],b[0]-a[0]);nm=lambda a:math.atan2(math.sin(a),math.cos(a))
S={}
for f in glob.glob('stad/*_spoor_*.json'):
  for e in json.load(open(f))['features']:
    p=e['properties']
    if p.get('functie') in('tram','sneltram') and not p.get('eind_registratie') and e['geometry']['type']=='LineString':S[e['id']]=[(x[0]-OX,x[1]-OY) for x in e['geometry']['coordinates']]
L=[c for c in S.values() if LineString(c).length>.4];print('delen',len(L),'km',round(sum(LineString(c).length for c in L)/1000,1))
def kop(c,e):
  l=LineString(c);n=min(6,l.length*.5);q=l.interpolate(n if e==0 else l.length-n);p=c[0] if e==0 else c[-1];return p,math.atan2(p[1]-q.y,p[0]-q.x)
K=[(i,e,*kop(c,e)) for i,c in enumerate(L) for e in(0,1)];T=STRtree([Point(k[2]) for k in K]);PR=[]
for a,k in enumerate(K):
  for b in T.query(Point(k[2]).buffer(4)):
    if b<=a or K[b][0]==k[0]:continue
    d=math.dist(k[2],K[b][2]);t=abs(nm(k[3]-K[b][3]-math.pi))
    if d<4 and t<.35:PR.append((d+t*12,a,int(b)))
maat={};ouder=list(range(len(L)))
def top(i):
  while ouder[i]!=i:i=ouder[i]
  return i
for s,a,b in sorted(PR):
  if a in maat or b in maat or top(K[a][0])==top(K[b][0]):continue
  maat[a]=b;maat[b]=a;ouder[top(K[a][0])]=top(K[b][0])
R=[];ged=set()
for a in range(len(K)):
  if a in maat or K[a][0] in ged:continue
  c=[];k=a
  while 1:
    i,e=K[k][:2];ged.add(i);d=L[i] if e==0 else L[i][::-1];c+=d[1 if c and math.dist(c[-1],d[0])<.3 else 0:];u=maat.get(k^1)
    if u is None:break
    k=u
  R.append(LineString(c))
R=[l for l in R if l.length>25];print('sporen',len(R),'km',round(sum(l.length for l in R)/1000,1),sorted((round(l.length) for l in R),reverse=True)[:25])
# rijrichting: het buurspoor hoort links te liggen
def stem(l,T,G):
  v=0
  for t in np.arange(6,l.length-4,12):
    p=l.interpolate(t);q=l.interpolate(t+2);h=hd((p.x,p.y),(q.x,q.y));best=None
    for j in T.query(p.buffer(6)):
      m=G[j]
      if m is l:continue
      d=m.distance(p)
      if 2.2<d<6 and(best is None or d<best[0]):
        r=m.interpolate(m.project(p));r2=m.interpolate(min(m.length,m.project(p)+2));r1=m.interpolate(max(0,m.project(p)-2))
        if abs(math.sin(hd((r1.x,r1.y),(r2.x,r2.y))-h))<.3:best=(d,math.cos(h)*(r.y-p.y)-math.sin(h)*(r.x-p.x))
    if best:v+=1 if best[1]>0 else -1
  return v
T=STRtree(R);W=[];onz=[]
for l in R:
  v=stem(l,T,R);W.append(l if v>=0 else LineString(list(l.coords)[::-1]));onz.append(v==0)
# zonder buurspoor: richting overnemen van het spoor waar het op aansluit
kh=lambda l,s:hd(l.interpolate(max(0,s-1.5)).coords[0],l.interpolate(min(l.length,s+1.5)).coords[0])
for _ in range(4):
  for i,l in enumerate(W):
    if not onz[i]:continue
    v=0
    for s in(0,l.length):
      p=l.interpolate(s)
      for j in T.query(p.buffer(2)):
        if j!=i and not onz[j] and W[j].distance(p)<1.6:v+=math.copysign(1,math.cos(kh(W[j],W[j].project(p))-kh(l,s))) if abs(math.sin(kh(W[j],W[j].project(p))-kh(l,s)))<.5 else 0
    if v:onz[i]=False;W[i]=l if v>0 else LineString(list(l.coords)[::-1])
print('zonder zekere richting',sum(onz),[round(l.length) for l,o in zip(W,onz) if o][:20])
# doortrekken over aansluitende sporen
from shapely.ops import substring
def door(l,i,voor,meer=1400):
  c=list(l.coords);tot=0;huidig=i;ged={i}
  while tot<meer:
    p=Point(c[-1] if voor else c[0]);h=hd(c[-2],c[-1]) if voor else hd(c[0],c[1]);best=None
    for j in T.query(p.buffer(3)):
      m=W[j]
      if j in ged:continue
      s=m.project(p);d=m.distance(p);a=abs(nm(kh(m,s)-h));rest=m.length-s if voor else s
      if d<2.6 and a<.45 and rest>12 and(best is None or d+a*3-min(rest,300)/200<best[0]):best=(d+a*3-min(rest,300)/200,j,s,rest)
    if not best:break
    _,j,s,rest=best;n=min(rest,meer-tot);m=W[j];ged.add(j);q=substring(m,s+min(2,rest/3),s+n) if voor else substring(m,s-n,s-min(2,rest/3));c=c+list(q.coords) if voor else list(q.coords)+c;tot+=n
  return LineString(c)
D=[door(door(l,i,True),i,False) for i,l in enumerate(W)]
# korte stukken en lijnen die geheel in een andere zitten vallen weg
O=sorted(range(len(D)),key=lambda i:-D[i].length);HL=[]
for i in O:
  l=D[i]
  if l.length<250:continue
  eigen=W[i];mid=[eigen.interpolate(t,normalized=True) for t in(.1,.3,.5,.7,.9)]
  if any(all(m.distance(p)<.7 for p in mid) and abs(nm(kh(m,m.project(mid[2]))-kh(eigen,eigen.length/2)))<1 for m in HL):continue
  HL.append(l)
print('rijlijnen',len(HL),'km',round(sum(l.length for l in HL)/1000,1))
G=mm('G');uit=[];sch=0
for c in HL:
  n=int(c.length//2);P=[c.interpolate(k*2) for k in range(n+1)];A=np.array([(p.x,p.y) for p in P])
  for _ in range(2):A[1:-1]=A[1:-1]*.5+(A[:-2]+A[2:])*.25
  h=np.unwrap(np.arctan2(*np.diff(A,axis=0).T[::-1]));sch=max(sch,float(np.abs(np.diff(h)).max()))
  z=np.array([G[int(np.clip(Y1-y,0,Y1-Y0-1)),int(np.clip(x-X0,0,X1-X0-1))] for x,y in A]);z=np.convolve(np.pad(z,4,'edge'),np.ones(9)/9,'valid')
  uit.append({'p':[int(round(q*10)) for a in A for q in a],'z':[int(round(q*10)) for q in z]})
print('scherpste knik per 2 m',round(math.degrees(sch)))
if __name__=='__main__':
  if len(sys.argv)<2:
    N=json.load(open('uit/net.json'));N['tram']=uit;json.dump(N,open('uit/net.json','w'),separators=(',',':'),ensure_ascii=False)
