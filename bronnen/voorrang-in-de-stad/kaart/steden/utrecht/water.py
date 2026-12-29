# Vaarwegennet uit NWB-Vaarwegen + BGT-water: water.json (voor de app) en waterz.pkl (waterhoogte voor de blokken)
import sys,os,json,pickle,math,base64,gzip,numpy as np,cv2,collections as C
stad=sys.argv[1];CF={'utrecht':dict(map='/home/claude/ut2',pkl='utr',bb='134000,453000,139000,458000',uit='uit',std=.58,peil={'Amsterdam-Rijnkanaal':-.4,'Vecht':-.4,'Industriehaven te Utrecht':-.4,'Oude Rijn':-.4,'Merwedekanaal noord':-.4,'Leidsche Rijn':-.4,'Verbindingskanaal te Maarssen':-.4,'Uraniumkanaal':-.4,'Werkspoorhaven':-.4,'Rijkshaven Utrecht':-.4,'Energiehaven':-.4,'Kernhaven':-.4,'Mesonhaven':-.4,'Protonhaven':-.4,'Polderplas':-.4},
  mee={'Vaartsche Rijn','Oude Gracht','Stadsbuitengracht','Kromme Rijn','Nieuwegracht','Kromme Nieuwegracht','Kruisvaart Utrecht','Utrecht, haven te','Weerdsingel','Merwedekanaal','Leidse Rijn','Veilinghaven'},zak=.1,kano={'Nieuwegracht','Kromme Nieuwegracht','Kruisvaart Utrecht'},haven={'Utrecht, haven te','Veilinghaven'},groot=set(),sn=4.5),
 'amsterdam':dict(map='/home/claude/ams',pkl='ams',bb='110000,478000,128500,494000',uit='uit',std=-.4,peil={},
  mee={'Kostverlorenvaart','Singelgracht','Prinsengracht','Keizersgracht','Herengracht','Singel','Brouwersgracht','Amstel','Nieuwe Herengracht','Nieuwe Keizersgracht','Nieuwe Prinsengracht','Nieuwe Achtergracht','Leidsegracht','Leidsegracht','Reguliersgracht','Lijnbaansgracht','Lijnbaansgracht III','Oudezijds Voorburgwal','Oudezijds Achterburgwal','Kloveniersburgwal','Geldersekade','Oude Schans','Zwanenburgwal','Uilenburgergracht','Waalseilandgracht','Oosterdok','Oosterdokhaven','Open Havenfront','Nieuwe Vaart','Entrepotdok','Plantage Muidergracht','Lozingskanaal','Jacob van Lennepkanaal','Da Costagracht','Bilderdijkgracht','Hugo de Grootgracht','Egelantiersgracht','Bloemgracht','Lauriergracht','Looiersgracht','Kattensloot','Westerkanaal','Zoutkeetsgracht','Westerdok','Boerenwetering','Amstelkanaal','Noorder Amstelkanaal','Zuideramstelkanaal','Schinkel','Admiralengracht','Postjeswetering','Kattenburgervaart','Wittenburgervaart','Oostenburgervaart','Dijksgracht','Voormalige Oosterdoksluis','Realengracht','Prinseneilandsgracht','Bickersgracht','Groenburgwal','Raamgracht','Rechtboomssloot','Kromme Waal','Krom Boomssloot','Oudezijds Kolk','Rokin','Binnen-Amstel','Smallepadsgracht','Nieuwe Meer','Oude Houthaven','Stadiongracht'},zak=.1,kano=set(),haven={'Westerdok','Oosterdokhaven'},groot={'Amstel','Kostverlorenvaart','Schinkel','Nieuwe Vaart'},sn=6),
 'groningen':dict(map='/home/claude',pkl='gro',bb='230000,580000,236000,586000',uit='app2',std=.53,peil={'Hoendiep':-.93,'Van Starkenborghkanaal':-.93,'Boterdiep':-.93,'Oosterhamrikkanaal':-.93},
  mee={'Verbindingskanaal','Woonwijk Rietdiep','Reitdiep','Stadsjachthaven Rietdiep Groningen','Schuitendiep','Noorderhaven Groningen','Zuiderhaven te Groningen','A','Oosterhaven','Eemskanaal','Noord-Willemskanaal','Oude Winschoterdiep te Groningen','Winschoterdiep','Finse Haven','Zweedse Haven','Deense Haven'},zak=.5,kano=set(),haven={'Stadsjachthaven Rietdiep Groningen','Woonwijk Rietdiep','Zuiderhaven te Groningen','Finse Haven','Zweedse Haven','Deense Haven'},groot={'Eemskanaal','Winschoterdiep'},sn=6)}[stad]
os.chdir(CF['map']);sys.path.insert(0,'.')
from shapely.geometry import LineString,Point,Polygon,box
from shapely.ops import unary_union,substring
from shapely.affinity import translate
from shapely.strtree import STRtree
from shapely.prepared import prep
from hoogte import mm
from gebied import X0,X1,Y0,Y1,VAK,BX,BY
from net import bgt,polys,OX,OY
B=mm('B');HD=mm('Hd')
px=lambda x,y:(int(np.clip(x-X0,0,X1-X0-1)),int(np.clip(Y1-y,0,Y1-Y0-1)))
at=lambda A,x,y:float(A[px(x,y)[1],px(x,y)[0]])
HERNOEM={'Noorderhaven Groningen':'Noorderhaven','Oude Gracht':'Oudegracht','Zuiderhaven te Groningen':'Zuiderhaven','Oude Winschoterdiep te Groningen':'Oude Winschoterdiep','Stadsjachthaven Rietdiep Groningen':'Reitdiephaven','Woonwijk Rietdiep':'Reitdiephaven','Utrecht, haven te':'Haven','Kruisvaart Utrecht':'Kruisvaart'}
V=[];VC={}
for e in json.load(open(f'/home/claude/vaar_{stad}.json'))['features']:
  p=e['properties']
  if p['vwgNaam']=='Vecht' and p['stLengthshape']<100:p['vwgNaam']='Weerdsingel'
  if p['vwgNaam'].startswith('Merwedekanaal'):
    bb=e['bbox'];p['vwgNaam']='Merwedekanaal noord' if bb[3]>455490 else 'Merwedekanaal zuid' if bb[1]<452700 else 'Merwedekanaal'
  if p['vrtNaam']=='Eendrachtskanaal en Hoendiep':p['vwgNaam']='Hoendiep'
  l=LineString([(c[0]-OX,c[1]-OY) for c in e['geometry']['coordinates'][0]]);nm=p['vwgNaam'];g=l.intersection(box(X0+3,Y0+3,X1-3,Y1-3))
  for l in getattr(g,'geoms',[g]):
    if l.geom_type=='LineString' and l.length>5:V.append((nm,l));VC[l.wkb]=p['vrtCode']
T=STRtree([l for _,l in V])
U=unary_union([g for k,h,g in bgt() if k=='water' and h==0 and g.area>3 and len(T.query(g,predicate='dwithin',distance=90))]).intersection(box(X0,Y0,X1,Y1))
PU=polys(U);print('water',len(PU),flush=True)
# waterpeil per watervlak
WC=[]
for p in PU:
  i=[k for k in T.query(p) if p.intersects(V[k][1])]
  if not i:continue
  # grote aaneengesloten vlakken kunnen over een sluis heen lopen: per vak toewijzen
  WC.append((p,i))
def peil(x,y):
  k=int(T.nearest(Point(x,y)));return CF['peil'].get(V[k][0],CF['std'])
zw=lambda x,y:peil(x,y)-CF['zak']-at(B,x,y)
stuk=[]
for p,i in WC:
  h={CF['peil'].get(V[k][0],CF['std']) for k in i}
  if len(h)==1:stuk.append((p,h.pop()));continue
  p=p.simplify(.02);pp=prep(p)
  # splits op een raster van 10 m naar het dichtstbijzijnde vak
  a,b,c,d=p.bounds;G=C.defaultdict(list)
  for x in np.arange(a,c,10):
    for y in np.arange(b,d,10):
      r=box(x,y,x+10,y+10)
      if pp.intersects(r):G[peil(x+5,y+5)].append(r)
  for h,l in G.items():
    for r in polys(unary_union(l).intersection(p)):stuk.append((r,h))
print('vlakken',len(stuk),'ha',round(sum(p.area for p,_ in stuk)/1e4,1),C.Counter(h for _,h in stuk))
pickle.dump([(p,h-CF['zak']) for p,h in stuk],open('waterz.pkl','wb'))
WG=unary_union([p for p,h in stuk if h==CF['std']]).buffer(.05);WP=prep(WG);WK=polys(WG);WT=STRtree(WK)
rs=np.zeros((Y1-Y0,X1-X0),np.uint8)
for p in WK:cv2.fillPoly(rs,[np.round([[(x-X0)*16-8,(Y1-y)*16-8] for x,y in r.coords]).astype(np.int32) for r in [p.exterior]+list(p.interiors)],1,shift=4)
dist=cv2.distanceTransform(rs,cv2.DIST_L2,5)
# netwerk
key=lambda c:(round(c[0]),round(c[1]))
LAND=unary_union([box(BX+i*500-OX,BY+j*500-OY,BX+i*500+500-OX,BY+j*500+500-OY) for i,j in VAK]).buffer(-6);E=[]
for n,l in V:
  if n not in CF['mee']:continue
  g=l.intersection(LAND)
  for q in getattr(g,'geoms',[g]):
    if q.geom_type=='LineString' and q.length>20:E.append((n,q));VC[q.wkb]=VC[l.wkb]
graad=C.Counter(key(c) for _,l in E for c in(l.coords[0],l.coords[-1]))
def knoop(c):
  x,y=c;i,j=px(x,y);r=12;s=dist[max(0,j-r):j+r+1,max(0,i-r):i+r+1];q=np.unravel_index(np.argmax(s-np.hypot(*np.mgrid[-r:s.shape[0]-r,-r:s.shape[1]-r])*.35),s.shape) if s.size else (r,r)
  return (max(0,i-r)+q[1]+X0+.5,Y1-(max(0,j-r)+q[0])-.5)
KN={k:knoop(k) for k in graad}
WL=[None,None]
def lokaal(P):WL[0]=WG.intersection(LineString(P).buffer(48));WL[1]=prep(WL[0])
def straal(x,y,nx,ny,mx=30):
  l=LineString([(x,y),(x+nx*mx,y+ny*mx)]);r=l.intersection(WL[0]) if WL[1].intersects(l) else None
  if r is None or r.is_empty:return 0
  for g in getattr(r,'geoms',[r]):
    if g.distance(Point(x,y))<.2:return g.length
  return 0
def glad(v,s):
  n=int(s*3);k=np.exp(-np.arange(-n,n+1)**2/2/s/s);k/=k.sum();return np.convolve(np.pad(v,n,'edge'),k,'valid')
lijnen=[]
for n,l in E:
  a,b=KN[key(l.coords[0])],KN[key(l.coords[-1])];N=max(4,round(l.length/3));P=np.array([l.interpolate(i/N,normalized=True).coords[0] for i in range(N+1)])
  P[0]=a;P[-1]=b;lokaal(P)
  for rnd in range(5):
    t=np.gradient(P,axis=0);t/=np.linalg.norm(t,axis=1)[:,None]+1e-9;nx,ny=-t[:,1],t[:,0]
    L=np.array([straal(*P[i],nx[i],ny[i]) for i in range(N+1)]);R=np.array([straal(*P[i],-nx[i],-ny[i]) for i in range(N+1)])
    s=np.clip((np.minimum(L,24)-np.minimum(R,24))/2,-9,9)
    for i in np.where((L+R)<.5)[0]:   # punt ligt buiten het water: naar het dichtstbijzijnde water
      k=int(WT.nearest(Point(P[i])));from shapely.ops import nearest_points;w=nearest_points(WK[k],Point(P[i]))[0];d=np.array(w.coords[0])-P[i];s[i]=float(np.clip(d@np.array([nx[i],ny[i]])*1.3,-15,15))
    s=glad(s,2.2);f=np.clip(np.minimum(np.arange(N+1),N-np.arange(N+1))/5,0,1);P=P+np.stack([nx,ny],1)*(s*f*.8)[:,None]
    for d in(0,1):q=glad(P[:,d],1.6);q[0],q[-1]=P[0,d],P[-1,d];P[:,d]=q
  lijnen.append((n,P,key(l.coords[0]),key(l.coords[-1]),VC[l.wkb]))
NU=[(h,g) for k,h,g in bgt() if h>0 and k in('asfalt','klinkers','fiets','stoep','spoor','parkeer','inrit','groen')];NT=STRtree([g for _,g in NU])
knopen=[];kid={};wegen=[]
# bruggen waarvan Rijkswaterstaat weet dat ze open kunnen of minstens 1 m vrij laten: daar mag een sloep altijd door
FB=[]
for f in json.load(open('/tmp/kijk/vaar/%s_opening.json'%stad[0]))['features']+json.load(open('/tmp/kijk/vaar/%s_brug.json'%stad[0]))['features']:
  c=f['geometry']['coordinates'];q=f['properties']
  while isinstance(c[0],list):c=c[0]
  if q.get('canopen')=='Yes' or (q.get('heightclosed') or 0)>=1:FB.append((c[0]-OX,c[1]-OY))
def kn(k,x,y):
  if k not in kid:kid[k]=len(knopen);knopen.append([round(x,1),round(y,1),'geen',0,[]])
  return kid[k]
laag=C.Counter();dz=[]
for n,P,ka,kb,cd in lijnen:
  c=np.r_[0,np.cumsum(np.hypot(*np.diff(P,axis=0).T))];M=max(1,round(c[-1]/170));sn=[0]+[int(np.argmin(abs(c-c[-1]*i/M))) for i in range(1,M)]+[len(P)-1]
  for m,(i,j) in enumerate(zip(sn,sn[1:])):
    if j-i<1:continue
    Q=P[i:j+1];lokaal(Q);a=kn(ka,*Q[0]) if i==0 else kn((ka,kb,n,i),*Q[0]);b=kn(kb,*Q[-1]) if j==len(P)-1 else kn((ka,kb,n,j),*Q[-1])
    t=np.gradient(Q,axis=0);t/=np.linalg.norm(t,axis=1)[:,None]+1e-9
    h=np.array([min(straal(*Q[k],-t[k,1],t[k,0]),straal(*Q[k],t[k,1],-t[k,0])) for k in range(len(Q))]);h=np.clip(h,1.2,25);h=np.minimum(h,glad(h,2)+1)
    zz=[zw(*q) for q in Q];tt=[];laag_=False
    ln=LineString(Q);wd=float(np.median(h)*2)
    for k in NT.query(ln,predicate='intersects'):
      g=NU[k][1].intersection(ln)
      for s in getattr(g,'geoms',[g]):
        if s.length<.5:continue
        u=sorted(ln.project(Point(q)) for q in(s.coords[0],s.coords[-1]));tt.append(u);mm=s.interpolate(.5,normalized=True);i_,j_=px(mm.x,mm.y);v=HD[max(0,j_-1):j_+2,max(0,i_-1):i_+2];v=v[np.isfinite(v)]
        if len(v):
          if float(np.median(v))-.4-zw(mm.x,mm.y)<.62 and not any(math.dist(q_,(mm.x,mm.y))<30 for q_ in FB):laag_=True
          dz.append((round(float(np.median(v))-.4-zw(mm.x,mm.y),2),HERNOEM.get(n,n),round(mm.x),round(mm.y)))
    tt.sort();mr=[]
    for u in tt:
      if mr and u[0]-mr[-1][1]<3:mr[-1][1]=max(mr[-1][1],u[1])
      else:mr.append(list(u))
    if laag_:print('te laag:',n,Q[len(Q)//2].round());continue
    e=len(wegen);w=dict(p=[int(round(v*10)) for q in Q for v in q],t='VW',n=HERNOEM.get(n,n),w=round(wd,1),h=[int(round(v*10)) for v in h],z=[],s=[0,0],a=a,b=b,zz=[int(round(v*10)) for v in zz],e=0,f=3 if wd>14 else 6,sn=0 if cd in('060','013','226','020') else CF['sn'],tt=[[round(x,1) for x in u] for u in mr])
    if n in CF['kano']:w['kn']=1
    if n in CF['groot']:w['gr']=1
    if n in CF['haven']:w['hv']=1
    wegen.append(w);knopen[a][4].append([e,0]);knopen[b][4].append([e,1])
ov=[i for i,k in enumerate(knopen) if k[4]];mp={o:i for i,o in enumerate(ov)};knopen=[knopen[i] for i in ov]
for w in wegen:w['a']=mp[w['a']];w['b']=mp[w['b']]
for k in knopen:
  A=[]
  for e,s in k[4]:
    w=wegen[e];L=LineString(np.array(w['p']).reshape(-1,2)/10);and_=[wegen[x]['w'] for x,_ in k[4] if x!=e];st=min(L.length*.42,min(20,max(5,max(and_)/2+3))) if len(k[4])>2 else min(1.5,L.length*.2)
    A.append([e,s,round(st,1),0,0])
  if len(A)>2:
    k[2]='gelijk';k[3]=1;hv=[bool(wegen[a[0]].get('hv')) for a in A]
    if any(hv) and not all(hv):
      for a,x in zip(A,hv):a[3]=2 if x else 1
  k[4]=A
print('vakken',len(wegen),'km',round(sum(LineString(np.array(w['p']).reshape(-1,2)/10).length for w in wegen)/1000,1),'knopen',C.Counter(len(k[4]) for k in knopen))
for k in knopen:
  if len(k[4])>2:print(k[0],k[1],[(wegen[a[0]]['n'],wegen[a[0]]['w'],a[2],a[3]) for a in k[4]])
BR=[]
for z,n,x,y in sorted(dz,key=lambda q:-q[0]):
  for b in BR:
    if math.dist(b[2:4],(x,y))<22:b[4]=min(b[4],z);break
  else:BR.append([z,n,x,y,z])
print('bruggen',len(BR));[print('  ',*b) for b in sorted(BR) if b[0]<1.6]
bk=WG.intersection(unary_union([LineString(P) for _,P,*_ in lijnen]).buffer(70));mk=np.zeros_like(rs)
for p in polys(bk):cv2.fillPoly(mk,[np.round([[x-X0-.5,Y1-y-.5] for x,y in p.exterior.coords]).astype(np.int32)],1)
F=np.clip(np.round(dist*mk*12),0,255).astype(np.uint8);T_=64;ht,bt=-(-F.shape[0]//T_),-(-F.shape[1]//T_);ix=np.zeros((ht,bt),np.uint16);bl=[]
for a in range(ht):
  for b in range(bt):
    q=F[a*T_:a*T_+T_,b*T_:b*T_+T_]
    if q.any():
      t=np.zeros((T_,T_),np.uint8);t[:q.shape[0],:q.shape[1]]=q;bl.append(t);ix[a,b]=len(bl)
z=gzip.compress(ix.astype('<u2').tobytes()+b''.join(t.tobytes() for t in bl),9);print('veld tegels',len(bl),len(z)//1000,'kB')
os.makedirs(CF['uit'],exist_ok=True)
json.dump(dict(water=1,**(dict(toeter=[159, 458]) if stad=='utrecht' else {}),knopen=knopen,wegen=wegen,borden=[],veld=dict(x=int(X0),y=int(Y1),b=bt,h=ht,t=T_,gz=base64.b64encode(z).decode())),open(CF['uit']+'/water.json','w'),separators=(',',':'),ensure_ascii=False)
im=np.full((rs.shape[0]//4,rs.shape[1]//4,3),255,np.uint8);im[rs[::4,::4][:im.shape[0],:im.shape[1]]>0]=(230,200,150)
for w in wegen:
  a=np.array(w['p']).reshape(-1,2)/10;cv2.polylines(im,[np.round(np.c_[a[:,0]-X0,Y1-a[:,1]]/4).astype(np.int32)],False,(0,0,255) if not w.get('kn') else (0,160,0),2)
for k in knopen:cv2.circle(im,(int((k[0]-X0)/4),int((Y1-k[1])/4)),5 if len(k[4])>2 else 2,(0,120,0) if len(k[4])>2 else (90,90,90),-1)
cv2.imwrite(f'/home/claude/wn_{stad}.jpg',cv2.resize(im,None,fx=.45,fy=.45,interpolation=cv2.INTER_AREA))
