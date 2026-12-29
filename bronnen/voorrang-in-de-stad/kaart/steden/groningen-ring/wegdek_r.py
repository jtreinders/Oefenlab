# Belijning, pijlen, puntstukken, portalen, wegwijzers, matrixborden, lantaarns en vangrails van rijkswegen (RWS, geografische areaalregistratie)
# python3 wegdek.py <g|u|a> <net.bin> <uitvoer wegdek.bin>. Hoogte komt van de weg waar het op ligt, zodat het altijd op het wegdek past.
import json,gzip,sys,math,re,os,collections as C,numpy as np
from shapely.geometry import LineString,Point,Polygon,box
from shapely.strtree import STRtree
s,nf,uit=sys.argv[1:4];o=lambda f:gzip.decompress(open(f,'rb').read()) if f.endswith('.bin') else open(f,'rb').read()
N=json.loads(o(nf));OX,OY=N['o'];BL={tuple(map(int,b.split('_'))) for b in N['blok']};BX,BY=OX-2000 if s!='u' else 134000,OY-2000 if s!='u' else 453000
if s=='a':BX,BY=119000,484500
bin_=lambda x,y:(math.floor((x+OX-BX)/500),math.floor((y+OY-BY)/500)) in BL
W=[]
for i,w in enumerate(N['wegen']):
  P=np.array(w['p'],float).reshape(-1,2)/10;z=np.array(w.get('zz') or [0]*len(P),float)/10
  if len(z)!=len(P):z=np.interp(np.linspace(0,1,len(P)),np.linspace(0,1,len(z)),z)
  W.append((LineString(P),w,P,np.r_[0,np.cumsum(np.hypot(*np.diff(P,axis=0).T))],z))
A=[i for i,q in enumerate(W) if q[1]['au']];T=STRtree([W[i][0] for i in A])
def weg(x,y,h=None,mx=3.,vrij=False,ruim=True): # beste weg onder een punt; h = richting (rad) of None
  b=None;p=Point(x,y)
  for q in T.query(p.buffer(26)):
    i=A[q];l,w,P,c,z=W[i];d=l.distance(p)-w['w']/2
    if d>mx+(11 if ruim and w['w']>=13.9 and w['f']<=2 else 0):continue
    t=l.project(p);k=min(len(P)-2,max(0,np.searchsorted(c,t)-1));r=math.atan2(P[k+1][1]-P[k][1],P[k+1][0]-P[k][0]);f=0 if h is None else abs(math.sin(h-r))
    if f>.45 and not vrij:continue
    sc=max(d,-1)+f*6
    if b is None or sc<b[0]:b=(sc,i,t,r,float(np.interp(t,c,z)))
  return b
R=lambda v:int(round(v*100));L_=lambda g:g['coordinates'] if g['type'][0]=='M' else [g['coordinates']];D=lambda l:json.load(open(f'/tmp/kijk/gar/{s}_{l}.json'))
def loop(c,stap=7.):
  l=LineString([(q[0]-OX,q[1]-OY) for q in c]).simplify(.03);n=[]
  if l.length<.2:return []
  for a,b in zip(l.coords,l.coords[1:]):
    d=math.dist(a,b);k=max(1,int(math.ceil(d/stap)))
    n+=[(a[0]+(b[0]-a[0])*t/k,a[1]+(b[1]-a[1])*t/k) for t in range(k)]
  return n+[l.coords[-1]]
def metz(P,mx=3.,h0=None):
  z=[]
  for i,p in enumerate(P):
    a,b=P[max(0,i-1)],P[min(len(P)-1,i+1)];q=weg(*p,math.atan2(b[1]-a[1],b[0]-a[0]) if h0 is None else h0,mx);z.append((q[4],q[1]) if q else None)
  return z
U=dict(l=[],v=[],p=[],po=[],w=[],m=[],la=[],ra=[]);dek=C.defaultdict(float);LW=[];tel=C.Counter()
# Boven een tunnel ligt het dek soms iets hoger dan de weglijn: daar volgt de belijning het dek.
_w={'r':'/home/claude/ring','g':'/home/claude/gr','a':'/home/claude/ams','u':'/home/claude/utr'}[s]
if os.path.exists(_w+'/h_G.npy') and os.path.exists(_w+'/gebied.py'):
  _q={};exec(open(_w+'/gebied.py').read(),_q);XM_,YM_=_q['X0'],_q['Y1'];GT_=np.load(_w+'/h_G.npy',mmap_mode='r');GG_=np.load(_w+'/h_G.npy',mmap_mode='r')
  def bijdek(x,y,r=5):
    i,j=int(x-XM_),int(YM_-y);a,b,c,d=max(0,j-r),j+r+1,max(0,i-r),i+r+1;return a<b<=GT_.shape[0] and c<d<=GT_.shape[1] and bool((GT_[a:b,c:d]-GG_[a:b,c:d]>1.3).any())
  def dekz(x,y,z):
    if z is None or not bijdek(x,y,6):return z
    i,j=int(x-XM_),int(YM_-y);t=float(GT_[max(0,j-1):j+2,max(0,i-1):i+2].max());return (t+.02,)+tuple(z[1:]) if 0<t-z[0]<.6 else z
  def dicht(P): # extra punten vlak bij een dek
    n=[]
    for a,b in zip(P,P[1:]):
      d=math.dist(a,b);k=max(1,int(math.ceil(d/2))) if d>2.5 and (bijdek(*a,8) or bijdek(*b,8)) else 1
      n+=[(a[0]+(b[0]-a[0])*t/k,a[1]+(b[1]-a[1])*t/k) for t in range(k)]
    return n+[P[-1]]
else:
  dekz=lambda x,y,z:z;dicht=lambda P:P
def patroon(t,x):
  t=t or '';m=re.search(r'([\d,]+)\s*-\s*([\d,]+)\s+(\d+) cm',t);b=re.search(r'(\d+) cm',t);br=int(b[1]) if b else 15
  if m:a,c=[float(v.replace(',','.')) for v in m.groups()[:2]];return a,c,int(m[3])
  if 'lok' in t:return (.45 if '0,45' in t else .5 if '0,50' in t else .3),(1. if '1,00' in t else .5 if '0,50/0,50' in t else 1.),30 if 'treep' in t else 50
  if 'Onder' in t:return 3,9,15
  if 'riehoe' in t:return -1,0,50
  if 'alibr' in t or 'winnen' in t:return None
  return 0,0,br
for a,g in D('markering_lijn'):
  k=patroon(a.get('type'),a)
  if not k:continue
  for c in L_(g):
    P=loop(c)
    if len(P)<2 or not any(bin_(*p) for p in P):continue
    P=dicht(P);z=metz(P,3.4) if k[0]>=0 and LineString(P).length>6 else [((q[4],q[1]) if q else None) for q in (weg(*p,None,3.4,True) for p in P)] if k[0]<0 or 'lok' in (a.get('type') or '') and (a.get('niveau') or 'Maaiveld')=='Maaiveld' else metz(P,3.4)
    z=[dekz(*p,q) for p,q in zip(P,z)]
    # stukken waar een weg onder ligt
    i=0
    while i<len(P):
      if z[i] is None or not bin_(*P[i]):i+=1;continue
      j=i
      while j+1<len(P) and z[j+1] is not None and bin_(*P[j+1]) and abs(z[j+1][0]-z[j][0])<1.2:j+=1
      if j>i:
        U['l'].append([k[2],round(k[0]*100),round(k[1]*100)]+[v for q in range(i,j+1) for v in(R(P[q][0]),R(P[q][1]),R(z[q][0]))])
        for q in range(i,j):dek[z[q][1]]+=math.dist(P[q],P[q+1])
        LW.append(C.Counter(z[q][1] for q in range(i,j)).most_common(1)[0][0])
        tel['lijn']+=1
      i=j+1
for a,g in D('markering_vlak'):
  t=a.get('type') or ''
  so=1 if 'Punt' in t or 'erdrijf' in t else 2 if 'oetgang' in t or 'V.O.P' in t else 3 if 'fiets' in t or 'F.O.P' in t else 0
  if so not in(1,):continue   # oversteekplaatsen tekent het spel zelf
  for c in (g['coordinates'] if g['type']=='MultiPolygon' else [g['coordinates']]):
    p=Polygon([(q[0]-OX,q[1]-OY) for q in c[0]]).buffer(0).simplify(.05)
    for p in getattr(p,'geoms',[p]):
      if p.area<.6 or not bin_(*p.centroid.coords[0]):continue
      m=p.minimum_rotated_rectangle.exterior.coords;e=max(((math.dist(m[i],m[i+1]),math.atan2(m[i+1][1]-m[i][1],m[i+1][0]-m[i][0])) for i in(0,1)));P=[q for q in p.exterior.segmentize(8).coords][:-1];z=[weg(*q,e[1],6) or weg(*q,None,6,True) for q in P]
      if any(q is None for q in z):tel['vlak mis']+=1;continue
      U['v'].append([round(math.degrees(e[1]))]+[v for q,k in zip(P,z) for v in(R(q[0]),R(q[1]),R(k[4]))]);tel['vlak']+=1
PIJL=[('echtdoor en rechts','RL'),('echtdoor/rechts','DR'),('echtdoor + rechts','DR'),('echtdoor/links','DL'),('echtdoor + links','DL'),('echtsaf en links','LR'),('erdrijfpijl naar r','VR'),('erdrijfpijl r','VR'),('erdrijfpijl naar l','VL'),('erdrijfpijl l','VL'),('echtsaf','R'),('inksaf','L'),('echtdoor','D'),('pijl RA','R'),('pijl LA','L'),('arschuwingsdriehoek','T')]
for a,g in D('markering_punt'):
  t=a.get('type') or '';so=next((v for k,v in PIJL if k in t),None)
  if not so:continue
  x,y=g['coordinates'][0]-OX,g['coordinates'][1]-OY
  if not bin_(x,y):continue
  h=math.radians(90-float(a.get('rotatie') or 0));q=weg(x,y,h,2.5) or weg(x,y,None,2.5,True)
  if not q:tel['pijl mis']+=1;continue
  w=W[q[1]][1];r=q[3]
  if not w['e']and abs(math.sin(h-r))<.5:r=r if math.cos(h-r)>0 else r+math.pi
  elif not w['e']: # rechts van de as
    l=W[q[1]][0];p=l.interpolate(q[2]);r=r if (x-p.x)*math.sin(r)-(y-p.y)*math.cos(r)>0 else r+math.pi
  U['p'].append([so,R(x),R(y),R(q[4]),round(math.degrees(r))%360,75 if '7,5' in t or 'oorsort' in t else 50 if '5,0' in t else 80 if so=='T' else 60]);tel['pijl']+=1
PO=[]
for a,g in D('meubilair_lijn'):
  if (a.get('type') or '') not in('Verkeersportaal','Portaal (half)'):continue
  for c in L_(g):
    P=[(q[0]-OX,q[1]-OY) for q in c];p,q=max(((u,v) for u in P for v in P),key=lambda k:math.dist(*k));l=math.dist(p,q);m=((p[0]+q[0])/2,(p[1]+q[1])/2)
    if l<(5 if 'half' in a['type'] else 3) or l>75 or not bin_(*m):continue
    r=math.atan2(q[1]-p[1],q[0]-p[0])+math.pi/2;ws=[k for k in (weg(p[0]+(q[0]-p[0])*t/8,p[1]+(q[1]-p[1])*t/8,r,1.) for t in range(9)) if k]
    if not ws:tel['portaal mis']+=1;continue
    if any(math.dist(m,k['m'])<2.5 for k in PO):continue
    PO.append(dict(a=p,b=q,m=m,l=l,h=r,z=float(np.median([k[4] for k in ws])),half='half' in a['type'],km=a.get('infox3') or '',nr=a.get('rwsnummer')));tel['portaal']+=1
BO=json.load(open('/tmp/kijk/bw/borden_%s.json'%s)) if os.path.exists('/tmp/kijk/bw/borden_%s.json'%s) else []
MTB=json.load(open('/tmp/kijk/bw/keus_%s_maat.json'%s)) if BO else {}
BO=[b for b in BO if isinstance(MTB.get(b['id']),list)]
PT=STRtree([LineString([k['a'],k['b']]) for k in PO]) if PO else None
gebruikt=set();ZE=[]
for b in BO: # {id,x,y,h?,br,ho,pos}
  x,y=b['x']-OX,b['y']-OY
  if not bin_(x,y):continue
  j=int(PT.nearest(Point(x,y))) if PT is not None else None;pt=PO[j] if j is not None and LineString([PO[j]['a'],PO[j]['b']]).distance(Point(x,y))<b.get('tol',4) else None
  q=weg(x,y,pt['h'] if pt else None,4.)
  if not q:tel['bord mis']+=1;continue
  w=W[q[1]][1];r=q[3]
  if not w['e']:
    l=W[q[1]][0];p=l.interpolate(q[2]);r=r if (x-p.x)*math.sin(r)-(y-p.y)*math.cos(r)>0 else r+math.pi
  if b.get('port') and not pt:continue
  if b.get('zelf'):
    if w['f']>6 and w['w']<6:tel['zelf te klein']+=1;continue
    ZE.append((q[1],r,q[2],b,x,y));continue
  if not b.get('port'):pt=None
  if pt:gebruikt.add(j)
  else:
    l=W[q[1]][0];p=l.interpolate(q[2]);d=l.distance(Point(x,y));m=w['w']/2+b['br']/2+1.1
    if d<m: # rechts van de rijbaan
      x,y=p.x+math.sin(r)*m,p.y-math.cos(r)*m
      if weg(x,y,None,-.2,True,False):tel['bord op andere weg']+=1;continue
  U['w'].append([b['id'],R(x),R(y),R(pt['z'] if pt else q[4]),round(math.degrees(pt['h'] if pt and math.cos(pt['h']-r)>0 else pt['h']+math.pi if pt else r))%360,R(b['br']),R(b['ho']),j if pt else -1]);tel['wegwijzer']+=1
# borden boven de weg waarvan het portaal niet bij het Rijk bekend is: eigen halfportaal vanaf de rechterberm
GR=C.defaultdict(list)
for i,r,t,b,x,y in ZE:GR[(i,round(math.cos(r-W[i][3+0][0]*0),0) if 0 else r>0,round(t/14))].append((r,t,b,x,y))
for (i,_,_),L in GR.items():
  l,w,_,c,zz=W[i];r,t=L[0][0],float(np.mean([q[1] for q in L]));p=l.interpolate(t);sx,sy=math.sin(r),-math.cos(r);lat=lambda q:(q[3]-p.x)*sx+(q[4]-p.y)*sy
  L.sort(key=lambda q:-lat(q));re=w['w']/2;li=-re if w['e'] else 0;som=sum(q[2]['br']+.15 for q in L)
  if som>re-li+2.5:L=L[:max(1,int((re-li+2.5)/(som/len(L))))];som=sum(q[2]['br']+.15 for q in L)
  cur=re-.1 if som>(re-li)*.6 else re-.1;k=len(PO);z=float(np.interp(t,c,zz));ein=cur
  if any(math.dist((p.x,p.y),q['m'])<9 for q in PO):tel['zelf bij portaal']+=1;continue
  for q in L:
    b=q[2];m=cur-b['br']/2;U['w'].append([b['id'],R(p.x+sx*m),R(p.y+sy*m),R(z),round(math.degrees(r))%360,R(b['br']),R(b['ho']),k]);cur-=b['br']+.15;tel['wegwijzer zelf']+=1
  a=(p.x+sx*(re+1.3),p.y+sy*(re+1.3));e=(p.x+sx*cur,p.y+sy*cur);PO.append(dict(a=a,b=e,m=((a[0]+e[0])/2,(a[1]+e[1])/2),l=math.dist(a,e),h=r,z=z,half=True,km='',nr=None));gebruikt.add(k);tel['portaal zelf']+=1
MX=[]
for a,g in D('meubilair_punt'):
  if a.get('type')!='Matrixbord' or PT is None:continue
  x,y=g['coordinates'][0]-OX,g['coordinates'][1]-OY
  if not bin_(x,y) or any(math.dist((x,y),k)<1.6 for k in MX):continue
  j=int(PT.nearest(Point(x,y)));k=PO[j];l=LineString([k['a'],k['b']])
  if l.distance(Point(x,y))>2.5:tel['matrix los']+=1;continue
  q=weg(x,y,k['h'],1.)
  if not q:continue
  w=W[q[1]][1];r=q[3];h=k['h'] if math.cos(k['h']-r)>0 else k['h']+math.pi;p=l.interpolate(l.project(Point(x,y)));MX.append((x,y));gebruikt.add(j);U['m'].append([R(p.x),R(p.y),R(k['z']),round(math.degrees(h))%360,j]);tel['matrix']+=1
for w in U['w']: # hangt er een matrixbord op dezelfde plek, dan zit de wegwijzer erboven
  h=math.radians(w[4]);w.append(int(w[7]>=0 and any(m[4]==w[7] and math.cos(math.radians(m[3])-h)>0 and abs((m[0]-w[1])*math.sin(h)-(m[1]-w[2])*math.cos(h))<w[5]/2+70 for m in U['m'])));tel['boven matrix']+=w[-1]
for k in PO:
  if k['half']:
    d=[(lambda q:q[0] if q else 9)(weg(*k[s_],None,9.,True)) for s_ in 'ab']
    if d[1]>d[0]:k['a'],k['b']=k['b'],k['a']
U['po']=[[R(k['a'][0]),R(k['a'][1]),R(k['b'][0]),R(k['b'][1]),R(k['z']),int(k['half']),int(i in gebruikt)] for i,k in enumerate(PO)]
LA=[]
bz=[]
for a,g in D('licht_punt'):
  t=a.get('type') or ''
  if not('mast' in t or t=='Verlichtingsobject') or 'tunnel' in (a.get('type_2') or ''):continue
  x,y=g['coordinates'][0]-OX,g['coordinates'][1]-OY
  if bin_(x,y):bz.append((0 if 'mast' in t else 1,x,y,a))
bz.sort(key=lambda q:q[0]);G=C.defaultdict(list)
for _,x,y,a in bz:
  c=(int(x//4),int(y//4))
  if any(math.dist((x,y),k)<3.5 for i in(-1,0,1) for j in(-1,0,1) for k in G[(c[0]+i,c[1]+j)]):continue
  q=weg(x,y,None,9.,True)
  if not q:tel['lamp ver van weg']+=1;continue
  if W[q[1]][0].distance(Point(x,y))<W[q[1]][1]['w']/2-.1:tel['lamp op weg']+=1;continue
  G[c].append((x,y));l=W[q[1]][0];p=l.interpolate(l.project(Point(x,y)));H=float(a.get('lichtpunthoogte') or a.get('lengte') or 0);H=H if 3<H<25 else 10 if W[q[1]][1]['f']<=3 else 8
  U['la'].append([R(x),R(y),R(q[4]),round(math.degrees(math.atan2(p.y-y,p.x-x)))%360,round(H*10),2 if 'ubbele' in (a.get('type_2') or '') else 0 if 'aaltop' in (a.get('type_2') or '') else 1]);tel['lamp']+=1
for a,g in D('geleideconstructie'):
  t=(a.get('type') or '')+(a.get('type_2') or '');so=1 if 'arrier' in t or 'beton' in t else 0
  for c in L_(g):
    P=loop(c,8.);P=[P[0]]+[p for i,p in enumerate(P[1:-1]) if True]+[P[-1]] if len(P)>1 else []
    z=metz(P,5.);i=0
    while i<len(P):
      if z[i] is None or not bin_(*P[i]):i+=1;continue
      j=i
      while j+1<len(P) and z[j+1] is not None and bin_(*P[j+1]) and abs(z[j+1][0]-z[j][0])<1.2:j+=1
      # een rail mag niet op de rijbaan liggen
      if j>i:
        m=P[(i+j)//2];q=weg(*m,None,-.35,True,False)
        if q is None:U['ra'].append([so]+[v for q in range(i,j+1) for v in(R(P[q][0]),R(P[q][1]),R(z[q][0]))]);tel['rail']+=1
        else:tel['rail op weg']+=1
      i=j+1
# scheepvaartborden: hoofdborden, met de aanvullingen (F.1 boven, F.2 opzij, F.3/F.4 onder) van dezelfde paal erbij
VA=json.load(open(f'/tmp/kijk/vaar/{s}_scheepvaartverkeerstekens.json'))['features'];VL=[]
for f in json.load(open(f'/tmp/kijk/vaar/{s}_vaarwegvak.json'))['features']+json.load(open(f'/home/claude/vaar_{dict(r="groningen",g="groningen",u="utrecht",a="amsterdam")[s]}.json'))['features']:
  g=f['geometry']
  for c in L_(g):VL.append(LineString([(q[0]-OX,q[1]-OY) for q in c]))
VT=STRtree(VL);AW=STRtree([w[0] for w in W]);HB=[];AV=[]
tk=lambda p:'' if (p['tekenopschrift'] or '') in('Geen informatie','Onbekend','Niet van toepassing') else p['tekenopschrift'].strip()[:60]
for f in VA:
  p=f['properties'];x,y=f['geometry']['coordinates'][:2];x-=OX;y-=OY;c=(p['code_rvs'] or '').split(' ')[0]
  if not bin_(x,y) or c[:2] in('N.','J.','G.') or not c:continue
  (AV if c[0]=='F' else HB).append(dict(x=x,y=y,c=c,t=tk(p),k=p['oeverzijde_plaatsing_code']=='Kunstwerk',s=p['stroomrichting_code'],b='',o='',l=None,r=None))
KENT={'A.1','A.2','A.4','A.5','A.6','A.7','A.9','A.10_L','A.10_R','B.1.a','B.1.a_L','B.1.a_R','B.1.b','B.3.b','B.5','B.6','B.8','B.9.a','B.11.a','B.11.b','C.1','C.2','C.3','C.4','C.5','D.1.a','D.1.b','D.1.c','D.2_L','D.2_R','E.2','E.5','E.5.1','E.5.3','E.5.8','E.5.12','E.5.13','E.5.14','E.7','E.7.1','E.8','E.9.b','E.9.c','E.11','E.13','E.16','E.23','E.25','H.1.a'}
for h in HB:
  if h['c'] not in KENT:tel['vaar onbekend']+=1
HB=[h for h in HB if h['c'] in KENT and (h['t'] or h['c'] not in('B.6','H.1.a','E.5.1','C.5'))]
for a in AV:
  d=min(HB,key=lambda h:math.dist((h['x'],h['y']),(a['x'],a['y'])),default=None)
  if d is None or math.dist((d['x'],d['y']),(a['x'],a['y']))>3:
    if a['c'].startswith('F.3') and a['t']:HB.append(dict(a,c='',o=a['t']))
    else:tel['vaar los']+=1
    continue
  if a['c']=='F.1':d['b']=d['b'] or a['t']
  elif a['c'].startswith('F.2'):d['l' if a['c'].endswith('L') else 'r']=a['t'][:6]
  elif not d['o']:d['o']=a['t'] or ''
U['vb']=[];al=C.Counter()
for h in HB:
  x,y=h['x'],h['y'];p=Point(x,y);i=int(VT.nearest(p));l=VL[i];t=l.project(p);q=l.interpolate(t);a_,b_=l.interpolate(max(0,t-15)),l.interpolate(min(l.length,t+15));r=math.atan2(b_.y-a_.y,b_.x-a_.x)
  ups=AW.query(p.buffer(16));brug=[float(np.interp(W[k][0].project(p),W[k][3],W[k][4])) for k in ups if W[k][0].distance(p)<W[k][1]['w']/2+5 and abs(float(np.interp(W[k][0].project(p),W[k][3],W[k][4])))>1.2];op=h['k'] or l.distance(p)<4
  naar=math.atan2(q.y-y,q.x-x) # van het bord naar het midden van het water
  if op: # aan een brug: van het midden van de brug af
    if not brug:tel['vaar zonder brug']+=1;z=None
    else:z=max(brug)-.9
    m=min((W[k][0].interpolate(W[k][0].project(p)) for k in ups),key=lambda c:c.distance(p),default=q);f_=r if (x-m.x)*math.cos(r)+(y-m.y)*math.sin(r)>0 else r+math.pi
    if z is None:continue
  else:
    z=min([v for v in brug] or [0]) if False else 0.
    if h['c'].startswith(('E.5','E.7','A.5','A.7','E.13','E.25','A.6','H.1')):f_=naar # ligplaats: haaks op het water
    else: # voor wie stuurboordwal houdt staat het bord rechts; het bord kijkt die schipper aan
      f_=r+math.pi if math.sin(naar-r)>0 else r
      f_+=math.atan2(math.sin(naar-f_),math.cos(naar-f_))*.25
  k=(round(x),round(y),round(math.degrees(f_)/40))
  z+=0 if op else 1.15*al[k]*0
  if al[k]:x+=math.cos(f_+math.pi/2)*1.5*al[k];y+=math.sin(f_+math.pi/2)*1.5*al[k]
  al[k]+=1;U['vb'].append([R(x),R(y),R(z),round(math.degrees(f_))%360,0 if op else 1,h['c'],h['t'],h['b'],h['o'],h['l'],h['r']]);tel['vaarbord']+=1
def klein(l,k):return l[:k]+l[k:k+3]+[l[i]-l[i-3] for i in range(k+3,len(l))]
U['l']=[klein(q,3) for q in U['l']];U['v']=[klein(q,1) for q in U['v']];U['ra']=[klein(q,1) for q in U['ra']]
# Aantal rijstroken en voorsorteervakken uit OpenStreetMap, voor wegen waar het Rijk geen belijning van heeft
from pyproj import Transformer
TFM=Transformer.from_crs(4326,28992,always_xy=True);SO=[]
for e in json.load(open(f'/tmp/kijk/osmlaag/{s}_strook.json'))['elements']:
  g=e['geometry'];x,y=TFM.transform([p['lon'] for p in g],[p['lat'] for p in g])
  try:SO.append((LineString([(a-OX,b-OY) for a,b in zip(x,y)]),e['tags'],int(e['tags']['lanes'])))
  except ValueError:pass
ST_=STRtree([q[0] for q in SO]);KA={'motorway','trunk'}
def strook(i):
  l,w,P,c,z=W[i];V=C.defaultdict(float);n=max(3,min(12,int(l.length/12)))
  for q in range(n):
    t=l.length*(q+.5)/n;p=l.interpolate(t);k=min(len(P)-2,max(0,np.searchsorted(c,t)-1));h=math.atan2(P[k+1][1]-P[k][1],P[k+1][0]-P[k][0]);b=None
    for j in ST_.query(p.buffer(9)):
      g,tg,la=SO[j];d=g.distance(p)
      if d>9:continue
      m=g.project(p);u,v=g.interpolate(max(0,m-2)),g.interpolate(min(g.length,m+2));r=math.cos(math.atan2(v.y-u.y,v.x-u.x)-h);ow=tg.get('oneway') in('yes','1') or tg['highway'].startswith('motorway')
      if abs(r)<.9 or ow!=bool(w['e']) or ow and r<0:continue
      ms=tg.get('maxspeed','');d+=3 if ms.isdigit() and w.get('sn') and abs(int(ms)-(max(w['sn']) if isinstance(w['sn'],list) else w['sn']))>=20 else 0
      if b is None or d<b[0]:b=(d,j,r>0)
    if b:V[b[1],b[2]]+=1
  if not V:return None
  (j,mee),m=max(V.items(),key=lambda q:q[1])
  if m<n*.3:return None
  g,tg,la=SO[j];
  if tg.get('lane_markings')=='no':la=min(la,1)
  if w['e']:v,a=la,0;tl=tg.get('turn:lanes','');tb=''
  else:
    f=lambda q,d:int(tg[q]) if tg.get(q,'').isdigit() else d
    v=f('lanes:forward',None);a=f('lanes:backward',None);v=v if v is not None else la-a if a is not None else (la+1)//2;a=a if a is not None else la-v;tl,tb=tg.get('turn:lanes:forward',''),tg.get('turn:lanes:backward','')
    if not mee:v,a,tl,tb=a,v,tb,tl
  return [i,v,a,tl if tl.count('|')==v-1 else '',tb if tb.count('|')==a-1 else '']
ST=[q for q in (strook(i) for i in A) if q and q[1]+q[2]>0];NST={q[0]:q for q in ST}
wg={i for i,m in dek.items() if m>(.5*(NST[i][1]+NST[i][2]+1) if i in NST else .6 if W[i][1]['w']<9 else 1.4)*W[i][0].length}
U['wg']=sorted(wg);nl=len(U['l']);U['l']=[q for q,i in zip(U['l'],LW) if i in wg or q[1]<0 or W[i][1]['t']=='NRB' or q[0]>=30];tel['losse lijn weg']=nl-len(U['l'])
# pijlen op de voorsorteervakken
PM={'through':'D','left':'L','right':'R','slight_right':'R','slight_left':'L','sharp_left':'L','sharp_right':'R','left;through':'DL','through;right':'DR','through;slight_right':'DR','slight_left;through':'DL','left;right':'LR','merge_to_left':'VL','merge_to_right':'VR'}
hp=STRtree([Point(q[1]/100,q[2]/100) for q in U['p']]) if U['p'] else None;np_=0
for i,v,a,tl,tb in ST:
  l,w,P,c,z=W[i]
  if i in wg or l.length<24 or not (tl or tb):continue
  br=w.get('wr') or w['w'];n=v+a;b=min(3.5,max(2.75,(br-.2)/n));tot=n*b
  st=w.get('st') or w.get('stop') or [8,8]
  for kant,tx in((0,tl),(1,tb)):
    if not tx:continue
    for q,t in enumerate(tx.split('|')):
      so=PM.get(t)
      if not so:continue
      off=(-tot/2+a*b+(q+.5)*b) if kant==0 else (-tot/2+a*b-(q+.5)*b)
      for voor in((14,) if l.length<55 else (14,44)):
        m=l.length-voor if kant==0 else voor;k=min(len(P)-2,max(0,np.searchsorted(c,m)-1));h=math.atan2(P[k+1][1]-P[k][1],P[k+1][0]-P[k][0]);p=l.interpolate(m);x,y=p.x+math.sin(h)*off,p.y-math.cos(h)*off
        if hp is not None and len(hp.query(Point(x,y).buffer(12))):continue
        U['p'].append([so,R(x),R(y),R(float(np.interp(m,c,z))),round(math.degrees(h+(math.pi if kant else 0)))%360,50]);np_+=1
# het wegenbestand heeft soms twee wegen op dezelfde plek (zelfde richting): maar een keer strepen trekken
dub=set()
for i in A:
  l,w=W[i][:2]
  if not w['e'] or l.length<15:continue
  for q in T.query(l.buffer(2)):
    j=A[q]
    if j==i or j in dub or not W[j][1]['e']:continue
    pt=[l.interpolate(t*l.length) for t in(.1,.3,.5,.7,.9)];g=W[j][0]
    if sum(g.distance(p)<1.8 for p in pt)>=4 and max(abs(np.interp(g.project(p),W[j][3],W[j][4])-np.interp(l.project(p),W[i][3],W[i][4])) for p in pt)<1.5:dub.add(i);break
tel['dubbele weg']=len(dub);ST=[q for q in ST if q[0] not in dub]+[[i,0,0] for i in sorted(dub-wg)]
U['st']=[q[:3] for q in ST];tel['stroken OSM']=len(ST);tel['pijlen OSM']=np_
b=gzip.compress(json.dumps(U,separators=(',',':')).encode(),9);open(uit,'wb').write(b);print(s,len(b)//1000,'kB',dict(tel),'wegen met eigen belijning',len(U['wg']))
