import gzip,json,glob,math,collections as C,numpy as np,sys,pickle,os
from shapely.geometry import shape,LineString,Point,box,MultiPolygon
from shapely.ops import unary_union
from shapely.affinity import translate
from shapely.strtree import STRtree
from bordcode import bordcode
from gebied import OX,OY,VAK,RING,KERN,BX,BY,binnen,inkern,X0,Y0
# Bij de losse stadsarchieven: kopieer ook kaart/gebied/dekking.py naar de werkmap.
from dekking import ontbrekende_blokken
def polys(g):
  if g.is_empty:return []
  return [g] if g.geom_type=='Polygon' else [p for p in getattr(g,'geoms',[]) if p.geom_type=='Polygon']
# --- BGT
def bgt(soort=None,alles=False):
  # ring: de per tegel bewaarde vlakken; kern: de vlakken van de bestaande stad
  if soort is None and not alles and os.path.exists('bgt.pkl'):return pickle.load(open('bgt.pkl','rb'))
  O=[];seen=set()
  for f in sorted(glob.glob('bgt/*.pkl')):
    for c,i,p,g in pickle.load(open(f,'rb')):
      if (c,i) in seen:continue
      seen.add((c,i));h=p.get('relatieve_hoogteligging') or 0;fn=p.get('functie') or '';fy=p.get('fysiek_voorkomen') or ''
      k='groen' if c in('begroeidterreindeel','ondersteunendwegdeel') else 'water' if c=='waterdeel' else 'weg' if fn.startswith('rijbaan') or fn in('OV-baan','overweg') else 'fiets' if fn=='fietspad' else 'parkeer' if fn=='parkeervlak' else 'inrit' if fn=='inrit' else 'spoor' if fn=='spoorbaan' else 'stoep'
      if k=='weg':k='asfalt' if 'gesloten' in fy else 'klinkers'
      if soort and k not in soort:continue
      O.append((k,h,translate(shape(g).buffer(0),-OX,-OY)))
  sl=lambda k,g:(k,round(g.centroid.x,1),round(g.centroid.y,1),round(g.area)) if g.area>0 else None
  n=len(O);al={sl(k,g) for k,h,g in O};rand=STRtree([box(BX+i*500-OX,BY+j*500-OY,BX+i*500-OX+500,BY+j*500-OY+500) for i,j in RING])
  for k,h,g in pickle.load(open('/home/claude/gr/bgt.pkl','rb')):
    if (not soort or k in soort) and (alles or len(rand.query(g.buffer(60)))) and sl(k,g) not in al:O.append((k,h,g))
  print('ring',n,'kern bij de naad',len(O)-n);return O
def _br(e):return breedte(e)
if __name__=='__main__':
  O=bgt({'klinkers','asfalt','fiets','stoep','inrit'});print('bgt',len(O),C.Counter((k,h) for k,h,_ in O).most_common(20))
  RD=[g for k,h,g in O if k in('klinkers','asfalt','fiets') and h>=0];RK=[k for k,h,g in O if k in('klinkers','asfalt','fiets') and h>=0];RT=STRtree(RD)
  ST=[g for k,h,g in O if k in('stoep','inrit') and h>=0];SK=[k for k,h,g in O if k in('stoep','inrit') and h>=0];STT=STRtree(ST);del O
  S={}
  for f in glob.glob('osm/m_*.json'):
    for e in json.load(open(f))['features']:S[e['properties']['wvkId']]=e
  E=[];pos={};randwegen=[]
  for w,e in S.items():
    p=e['properties'];b=p['bstCode']
    if b not in('RB','NRB','MRB','GRB','FP','VBW','VBD','ERF','HR','OPR','AFR','TRB'):continue
    g=e['geometry'];c=g['coordinates'][0] if g['type']=='MultiLineString' else g['coordinates'];c=[(x[0]-OX,x[1]-OY) for x in c]
    if len(c)<2:continue
    if not all(binnen(*q) for q in(c[0],c[-1])) or all(inkern(*q) for q in(c[0],c[-1])):continue
    buiten=ontbrekende_blokken(c,VAK,BX-OX,BY-OY)
    if buiten:
      randwegen.append((w,p.get('sttNaam'),sorted(buiten)));continue
    if os.environ.get('TEST') and not any(os.path.exists(f'bgt/{int((q[0]+OX-BX)//500)}_{int((q[1]+OY-BY)//500)}.pkl') for q in(c[0],c[-1])):continue
    L=LineString(c).length
    if L<.3:continue
    d=p['rijrichtng'];a,z=p['jteIdBeg'],p['jteIdEnd']
    if d=='T':c=c[::-1];a,z=z,a
    pos[a]=c[0];pos[z]=c[-1]
    E.append({'w':int(w),'a':a,'b':z,'c':c,'L':L,'t':'NRB' if b in('NRB','MRB','GRB','TRB') else b if b in('FP','ERF') else 'HR' if b in('HR','OPR','AFR','VBW','VBD') else 'RB','een':d in'HT' and d!='','naam':p['sttNaam'],'frc':int(p['frc'])})
  print('NWB-randwegen buiten volledige kaartcorridor',len(randwegen),randwegen[:20],flush=True)
  VAST={n for n in pos if inkern(*pos[n])};print('edges',len(E),'vast aan de kern',len(VAST))
  F=[]
  for f in json.load(open('osm/signs.json'))['features']:F.append(f)
  from pyproj import Transformer
  T=Transformer.from_crs(4326,28992,always_xy=True);B=[]
  for f in F:
    x,y=T.transform(*f['geometry']['coordinates'][:2]);x-=OX;y-=OY
    if binnen(x,y,0):p=f['properties'];B.append((p['rvvCode'],x,y,p))
  # autoverbod en fiets-tegenrichting
  bysec=C.defaultdict(list)
  for s in B:bysec[s[3].get('roadSectionId')].append(s)
  for e in E:
    q=bysec.get(e['w'],[]);codes={s[0] for s in q}
    e['auto']=e['t']!='FP' and not codes&{'C12','C1'}
    uit=any(s[0] in('C2','C3','C4','C5') and any('uitgezonderd' in (t.get('text') or '').lower() for t in s[3]['textSigns']) for s in q)
    e['fietsT']=e['een'] and e['t']=='RB' and uit
    e['fiets']=not codes&{'C14','C15'} and e['t']!='HR'
  # fietspad naast rijbaan -> geen fietsers op de rijbaan
  fp=[LineString(e['c']) for e in E if e['t']=='FP'];ft=STRtree(fp)
  for e in E:
    if e['t']!='RB':continue
    ls=LineString(e['c']);n=0;m=max(3,int(e['L']//10))
    for i in range(m):
      s=(i+.5)*e['L']/m;p=ls.interpolate(s);q=ls.interpolate(min(e['L'],s+2));h=math.atan2(q.y-p.y,q.x-p.x)
      for j in ft.query(p.buffer(13)):
        l=fp[j]
        if l.distance(p)<13:
          t=l.project(p);u=l.interpolate(t);v=l.interpolate(t+2) if t+2<l.length else u;u=l.interpolate(max(0,t-2)) if v is u else u
          if v.distance(u)>.5 and abs(math.sin(math.atan2(v.y-u.y,v.x-u.x)-h))<.35:n+=1;break
    if n/m>.6:e['fiets']=False
  # knopen samenvoegen
  par={n:n for n in pos}
  def fnd(x):
    while par[x]!=x:par[x]=par[par[x]];x=par[x]
    return x
  ring={n for e in E if e['t']=='NRB' for n in(e['a'],e['b'])};mem={n:[n] for n in pos}
  for e in sorted(E,key=lambda e:e['L']):
    if e['L']>15 or e['a'] in ring or e['b'] in ring or e['a'] in VAST or e['b'] in VAST:continue
    a,b=fnd(e['a']),fnd(e['b'])
    if a==b:continue
    m=mem[a]+mem[b]
    if max(math.dist(pos[u],pos[v]) for u in m for v in m)>32:continue
    par[b]=a;mem[a]=m
  kn=C.defaultdict(list)
  E=[e for e in E if fnd(e['a'])!=fnd(e['b']) or e['L']>60]
  for e in E:e['A'],e['B']=fnd(e['a']),fnd(e['b'])
  # doorgaande knopen (twee gelijke wegvakken) aaneenrijgen
  inc=C.defaultdict(set)
  for i,e in enumerate(E):inc[e['A']].add(i);inc[e['B']].add(i)
  for n in list(inc):
    if len(inc[n])!=2 or n in VAST:continue
    i,j=inc[n];e,f=E[i],E[j]
    if e['A']==e['B'] or f['A']==f['B'] or e['t']!=f['t'] or e['t']=='NRB' or e['een']!=f['een'] or e['auto']!=f['auto'] or e['fiets']!=f['fiets'] or e['fietsT']!=f['fietsT']:continue
    if e['een']:
      if e['B']==n and f['A']==n:pass
      elif f['B']==n and e['A']==n:e,f,i,j=f,e,j,i
      else:continue
    else:
      if e['A']==n:e['c']=e['c'][::-1];e['A'],e['B']=e['B'],e['A']
      if f['B']==n:f['c']=f['c'][::-1];f['A'],f['B']=f['B'],f['A']
    if f['B']==e['A']:continue
    e['c']=e['c']+f['c'][1 if math.dist(e['c'][-1],f['c'][0])<.5 else 0:];e['naam']=e['naam'] if e['L']>=f['L'] else f['naam'];e['frc']=min(e['frc'],f['frc']);e['L']=LineString(e['c']).length;e['B']=f['B'];f['weg']=1
    inc[f['B']].discard(j);inc[f['B']].add(i);inc[n]=set()
  E=[e for e in E if 'weg' not in e]
  print('na samenvoegen',len(E),'knopen',len({n for e in E for n in(e['A'],e['B'])}))
  # hartlijn, breedte, stoep
  def iv(g,p,tx,ty,far):
    s=LineString([(p.x+ty*far,p.y-tx*far),(p.x-ty*far,p.y+tx*far)]).intersection(g);o=[]   # t>0 = links van de rijrichting
    for h in getattr(s,'geoms',[s]):
      if h.geom_type=='LineString' and h.length>.3:
        t=[(X-p.x)*-ty+(Y-p.y)*tx for X,Y in h.coords];o.append((min(t),max(t)))
    return sorted(o)
  def breedte(e):
    ls=LineString(e['c']);L=e['L']=ls.length;bf=ls.buffer(16);q=RT.query(bf);kd=box(*ls.buffer(17).bounds)
    al=unary_union([RD[j].intersection(kd) for j in q if e['t']!='FP' or RK[j]=='fiets' or 1]).buffer(.05);rb=unary_union([RD[j].intersection(kd) for j in q if RK[j]!='fiets']).buffer(.03)
    fo=unary_union([RD[j].intersection(kd) for j in q if RK[j]=='fiets']).buffer(.03)
    stq=STT.query(bf);so=unary_union([ST[j].intersection(kd) for j in stq]).buffer(.05)
    n=max(3,int(round(L/3))+1);P=[]
    for i in range(n):
      s=L*i/(n-1);p=ls.interpolate(s);u=ls.interpolate(max(0,s-1.2));v=ls.interpolate(min(L,s+1.2));m=math.hypot(v.x-u.x,v.y-u.y) or 1;tx,ty=(v.x-u.x)/m,(v.y-u.y)/m
      pick=lambda g:next((z for z in iv(g,p,tx,ty,12) if z[0]-1<0<z[1]+1),None)
      z=pick(fo) if e['t']=='FP' else None;w=z or pick(al);P.append((p.x,p.y,tx,ty,w,pick(rb) if e['t']!='FP' else None,iv(so,p,tx,ty,13)))
    k0,k1=(n//4,max(n//4+1,n-n//4));W=[q[4][1]-q[4][0] for q in P[k0:k1] if q[4]] or [q[4][1]-q[4][0] for q in P if q[4]] or [3 if e['t']=='FP' else 5];W=float(np.median(W));W=max(2,min(W,14))
    Wr=[q[5][1]-q[5][0] for q in P[k0:k1] if q[5]];Wr=float(np.median(Wr)) if Wr else W
    m=[((q[4][0]+q[4][1])/2 if q[4] and abs(q[4][1]-q[4][0]-W)<1.3 else None) for q in P];ix=[i for i,x in enumerate(m) if x is not None]
    m=np.interp(range(n),ix,[m[i] for i in ix]) if ix else np.zeros(n);m=np.clip(np.convolve(np.pad(m,2,'edge'),np.ones(5)/5,'valid'),-4,4)
    e['p']=[(q[0]-q[3]*d,q[1]+q[2]*d) for q,d in zip(P,m)];e['W']=W;e['Wr']=Wr;e['fs']=W-Wr>1.6 and e['t']=='RB' and not e['een']
    h=[]
    for q,d in zip(P,m):h.append(min(W/2,max(.8,min(d-q[4][0],q[4][1]-d))) if q[4] else W/2)
    e['h']=[min(h[max(0,i-1):i+2]) for i in range(n)]
    e['s']=[]
    for sd in(1,-1):
      l=[]
      for q,d in zip(P,m):
        best=None
        for a,b in q[6]:
          a,b=(a-d,b-d) if sd>0 else (d-b,d-a)
          if b-a>1.1 and b>W/2+.8:
            a=max(a,W/2);c=min(a+1.5,(a+b)/2) if a<W/2+1 else min(a+.9,(a+b)/2)
            if c-W/2<8 and (best is None or c<best):best=c
        l.append(best)
      ix=[i for i,x in enumerate(l) if x is not None]
      if len(ix)<max(2,.6*n):e['s'].append(0);continue
      md=float(np.median([l[i] for i in ix]));e['s'].append(round(md,2))
    # uitrit: hartlijn ligt aan een uiteinde op stoep of inrit
    e['uit']=[]
    for side in(0,1):
      bad=0
      for d in np.arange(1.5,min(14,L/2),1):
        p=ls.interpolate(d if side==0 else L-d)
        if not al.contains(p) and any(ST[j].contains(p) for j in stq):bad+=1
      e['uit'].append(bad>=2)
    return e
  globals()['breedte']=breedte
  from multiprocessing import Pool
  with Pool(int(os.environ.get('N',3))) as P_:E=P_.map(_br,E,60)
  # vastmaken aan het bestaande net: zoek bij elke vaste knoop de knoop van de kern, of splits de weg waar hij op uitkomt
  D0=json.load(gzip.open('core.bin'));K0,W0=D0['knopen'],D0['wegen'];NK,NW=len(K0),len(W0);kt=STRtree([Point(k[0],k[1]) for k in K0]);wl=[LineString([(w['p'][i]/10,w['p'][i+1]/10) for i in range(0,len(w['p']),2)]) for w in W0];VB={};ver=[];naast=[];spl=0
  inc=C.defaultdict(list)
  for e in E:
    for s in 'AB':
      if e[s] in VAST:inc[e[s]].append(e)
  def splits(i,s):
    w=W0[i];n=len(w['p'])//2;P=[Point(w['p'][2*q]/10,w['p'][2*q+1]/10) for q in range(n)];l=wl[i];m=min(range(1,n-1),key=lambda q:abs(l.project(P[q])-s));a=dict(w);b=dict(w);j=len(W0);k=len(K0);d=l.project(P[m])
    a['p'],b['p']=w['p'][:2*m+2],w['p'][2*m:]
    for f in('h','zz'):
      if len(w.get(f,[]))==n:a[f],b[f]=w[f][:m+1],w[f][m:]
    for f in('bn','tu'):
      if f in w:print('let op, gesplitste weg heeft',f,i,w['n']);a.pop(f);b.pop(f)
    a['z']=[z for z in w['z'] if z<d-4];b['z']=[round(z-d,1) for z in w['z'] if z>d+4];a['b']=k;b['a']=k
    for q in K0[w['b']][4]:
      if q[0]==i and q[1]==1:q[0]=j
    K0.append([w['p'][2*m]/10,w['p'][2*m+1]/10,'geen',0,[[i,1,1,0,0],[j,0,1,0,0]]]);W0[i]=a;W0.append(b);wl[i]=LineString([(a['p'][q]/10,a['p'][q+1]/10) for q in range(0,len(a['p']),2)]);wl.append(LineString([(b['p'][q]/10,b['p'][q+1]/10) for q in range(0,len(b['p']),2)]));return k
  for n in inc:
    x,y=pos[n];P0=Point(x,y);nm={e['naam'] for e in inc[n]};nt={e['t']=='FP' for e in inc[n]}
    c=[(P0.distance(Point(K0[q][0],K0[q][1]))+(0 if any(W0[a[0]]['n'] in nm for a in K0[q][4]) else 3)+(0 if any((W0[a[0]]['t']=='FP') in nt for a in K0[q][4]) else 2),q) for q in kt.query(P0.buffer(18))]
    c=min(c,default=(99,0));d=min(((l.distance(P0)+(0 if W0[i]['n'] in nm else 2)+(0 if (W0[i]['t']=='FP') in nt else 1.5),i) for i,l in enumerate(wl) if l.distance(P0)<9),default=(99,0))
    if c[0]<6 or c[0]<16 and c[0]<d[0]+6:VB[n]=int(c[1])
    elif d[0]<9:
      i=d[1];s=wl[i].project(P0)
      if s<7 or s>wl[i].length-7 or len(W0[i]['p'])<6:VB[n]=W0[i]['a' if s<wl[i].length/2 else 'b']
      else:VB[n]=splits(i,s);spl+=1
    else:ver.append((round(x),round(y),sorted(nm),round(c[0],1),round(d[0],1)))
  print('vastgemaakt',len(VB),'waarvan weg gesplitst',spl,'niet gevonden',len(ver),ver[:12])
  # uiteinde van de nieuwe weg netjes op de knoop laten eindigen
  for e in E:
    for s,q in(('A',0),('B',-1)):
      if e[s] in VB:
        k=K0[VB[e[s]]];d=math.dist(e['p'][q],k[:2])
        if .3<d<20:naast.append(round(d,1));dx,dy=k[0]-e['p'][q][0],k[1]-e['p'][q][1];l=LineString(e['p']);L=l.length;t=0;R=min(L*.8,max(12,d*4));o=[]
        else:continue
        for a,b in zip([(0,0)]+e['p'],e['p']):
          if a!=(0,0):t+=math.dist(a,b)
          u=t if q==0 else L-t;f=max(0,1-u/R);f=f*f*(3-2*f);o.append((b[0]+dx*f,b[1]+dy*f))
        e['p']=o
  print('verschoven einden',len(naast),'grootste',sorted(naast)[-5:])
  # buren in de kern tellen mee als arm van de vaste knopen
  XK=len(E);meek={}
  for n,q in VB.items():
    for a in K0[q][4]:
      if a[0] in meek:continue
      w=W0[a[0]];meek[a[0]]=len(E);E.append({'w':-1,'A':('k',w['a']),'B':('k',w['b']),'p':[(w['p'][i]/10,w['p'][i+1]/10) for i in range(0,len(w['p']),2)],'W':w['w'],'t':w['t'],'een':bool(w['e']),'naam':w['n'],'frc':w['f'],'s':w['s'],'uit':[False,False],'auto':bool(w['au']),'kern':a[0]})
  for e in E[:XK]:
    for s in 'AB':
      if e[s] in VB:e[s]=('k',VB[e[s]])
  # armen per knoop
  N=C.defaultdict(list)
  for i,e in enumerate(E):N[e['A']].append((i,0));N[e['B']].append((i,1))
  lines=[LineString(e['p']) for e in E]
  def at(i,s,d):
    l=lines[i];return l.interpolate(d if s==0 else l.length-d)
  vl=json.load(open('/home/claude/gr/osm/g_Verkeerslichten.json'))['features'];VL=[(f['geometry']['coordinates'][0]-OX,f['geometry']['coordinates'][1]-OY,f['properties']['LICHTPUNT_SOORT']) for f in vl]
  # lichten van het Rijk staan niet in de gemeentelijke bestanden
  for a_,g_ in json.load(open('/tmp/kijk/gar/g_meubilair_punt.json')):
    if a_.get('type')=='Verkeerslantaarn':
      x_,y_=g_['coordinates'][0]-OX,g_['coordinates'][1]-OY
      if not any(math.hypot(x_-v[0],y_-v[1])<2 for v in VL if v[2]=='Verkeerslicht'):VL.append((x_,y_,'Verkeerslicht'))
  VM=[v for v in VL if v[2]=='Verkeerslicht']
  OS=[T.transform(q['lon'],q['lat']) for q in json.load(open('osm/signaal.json'))['elements']];OS=[Point(x-OX,y-OY) for x,y in OS];OST=STRtree(OS)
  K=[];kid={}
  for n,A in N.items():
    kid[n]=len(K);ar=[]
    cen=np.mean([(at(i,s,0).x,at(i,s,0).y) for i,s in A],0)
    for i,s in A:
      q,p=at(i,s,min(16,lines[i].length*.5)),at(i,s,min(3,lines[i].length*.2));ar.append({'e':i,'s':s,'h':math.atan2(q.y-p.y,q.x-p.x)})
    for a in ar:
      e=E[a['e']];mx=min(26,lines[a['e']].length*.42);d=1.
      oth=[(LineString([at(b['e'],b['s'],t) for t in np.linspace(0,min(35,lines[b['e']].length*.6),14)]),E[b['e']]['W']/2) for b in ar if b is not a and abs(math.sin((b['h']-a['h'])/2))>.27]
      while d<mx:
        p=at(a['e'],a['s'],d)
        if all(l.distance(p)>w+(2.6 if e['t']!='FP' else 1.3) for l,w in oth):break
        d+=.5
      a['stop']=min(d,mx);a['rang']='gelijk';a['b6']=0
    ar.sort(key=lambda a:a['h']);K.append({'x':cen[0],'y':cen[1],'ar':ar,'n':n})
  KT=STRtree([Point(k['x'],k['y']) for k in K])
  # voorrangsborden
  mis=0
  for c,x,y,p in B:
    if c not in('B1','B3','B4','B5','B6','B7'):continue
    P0=Point(x,y);best=None
    for ki in KT.query(P0.buffer(38)):
      k=K[ki]
      for a in k['ar']:
        l=lines[a['e']];d=l.distance(P0);t=l.project(P0);t=t if a['s']==0 else l.length-t
        if d>E[a['e']]['W']/2+5 or t>a['stop']+14 or t>l.length*.6:continue
        q=at(a['e'],a['s'],t);side=(x-q.x)*-math.sin(a['h'])+(y-q.y)*math.cos(a['h'])  # links van uitgaande richting = rechts voor nadering
        sc=d+abs(t-a['stop'])*.35+(0 if p['roadName']==E[a['e']]['naam'] else 5)+(0 if side>0 else 2)+(0 if (E[a['e']]['t']=='FP')==('ietspad' in (p['roadName'] or '')) else 3)
        if best is None or sc<best[0]:best=(sc,a,ki)
    if best and best[0]<16:
      if c in('B6','B7'):best[1]['b6']+=1
      else:best[1]['b3']=1
    else:mis+=1
  print('borden zonder arm',mis)
  Z=[]
  for c,x,y,p in B:
    if c!='L2':continue
    P0=Point(x,y);best=None
    for i in STRtree(lines).query(P0.buffer(11)) if 0 else [i for i in LT.query(P0.buffer(11))] if 'LT' in globals() else []:pass
  LT=STRtree(lines);ze=C.defaultdict(list)
  for c,x,y,p in B:
    if c!='L2':continue
    P0=Point(x,y);q=[(lines[i].distance(P0)+(0 if E[i]['naam']==p['roadName'] else 4),i) for i in LT.query(P0.buffer(11)) if E[i]['t']=='RB']
    q=[z for z in q if z[0]<11]
    if q:i=min(q)[1];ze[i].append(lines[i].project(P0))
  nz=0
  for i,v in ze.items():
    v.sort();g=[[v[0]]]
    for s in v[1:]:
      if s-g[-1][-1]<7:g[-1].append(s)
      else:g.append([s])
    e=E[i];e['z']=[]
    if 'kern' in e:continue
    if not(e['s'][0] and e['s'][1]):continue
    for q in g:
      s=float(np.mean(q));L=lines[i].length
      if len(q)<2 and len(g)>3:continue
      for side in(0,1):
        a=next(a for k in(K[kid[e['A' if side==0 else 'B']]],) for a in k['ar'] if a['e']==i and a['s']==side);d=s if side==0 else L-s
        if d<a['stop']+9:
          d=max(d,a['stop']+.4);a['stop']=min(d+3.0,L*.45);s=d if side==0 else L-d;break
      if 5<s<L-5 and all(abs(s-t)>7 for t in e['z']):e['z'].append(round(s,1));nz+=1
  print('zebra',nz)
  ct=C.Counter()
  for k in K:
    ar=k['ar'];T_={E[a['e']]['t'] for a in ar};auto=[a for a in ar if E[a['e']]['t']!='FP'];n6=[a for a in ar if a['b6']];near=[v for v in VM if math.hypot(v[0]-k['x'],v[1]-k['y'])<30]
    k['zeker']=0
    if 'NRB' in T_:
      k['t']='rotonde'
      for a in ar:a['rang']='hoofd' if E[a['e']]['t']=='NRB' else 'zij'
      k['zeker']=int(len(ar)==3 and 'FP' not in T_)
    elif len(ar)>2 and len(auto)>1 and (len(near)>=3 or len(OST.query(Point(k['x'],k['y']).buffer(24),predicate='intersects'))):k['t']='licht'
    elif len(ar)<3:k['t']='geen'
    else:
      ui=[a for a in ar if E[a['e']]['uit'][a['s']]]
      for a in n6:a['rang']='zij'
      if n6 or ui:
        for a in ui:a['rang']='zij'
        # tegenoverliggende arm zonder bord: waarschijnlijk hetzelfde
        for a in ar:
          if a['rang']!='zij' and E[a['e']]['t']=='FP':
            pr=[b for b in auto if min(abs(math.sin((b['h']-a['h'])/2)),1)<.26]
            if pr and all(b['rang']=='zij' for b in pr):a['rang']='zij'
        for a in ar:
          if a['rang']!='zij':a['rang']='hoofd'
        if all(a['rang']=='zij' for a in ar):
          for a in ar:a['rang']='gelijk'
          k['t']='gelijk'
        else:
          k['t']='borden';ho=[a for a in ar if a['rang']=='hoofd'];zi=[a for a in ar if a['rang']=='zij']
          ok=len(ho)==2 and abs(abs(math.sin((ho[0]['h']-ho[1]['h'])/2))-1)<.12 and not ui and T_=={'RB'} and len(ar) in(3,4)
          k['zeker']=int(ok)
      else:
        k['t']='gelijk';fr=[E[a['e']]['frc'] for a in ar]
        k['zeker']=int(T_=={'RB'} and len(ar) in(3,4) and max(fr)==min(fr) and min(fr)>=5 and not any(a.get('b3') for a in ar) and max(E[a['e']]['W'] for a in ar)<9 and min(E[a['e']]['W'] for a in ar)>3.2)
        if any(a.get('b3') for a in ar):
          for a in ar:
            if a.get('b3'):
              for b in ar:
                if b is a or abs(abs(math.sin((b['h']-a['h'])/2))-1)<.12:b['rang']='hoofd'
          for b in ar:
            if b['rang']!='hoofd':b['rang']='zij'
          k['t']='borden'
    ct[(k['t'],k['zeker'],len(ar))]+=1
  print(sorted(ct.items(),key=lambda q:-q[1])[:30])
  RG={'gelijk':0,'hoofd':1,'zij':2};ik=lambda i:E[i]['kern'] if 'kern' in E[i] else NW1+i;NW1=len(W0);kern2={('k',q) for q in VB.values()}
  nr={};KN=[list(k) for k in K0]
  for k in K:
    n=k['n']
    if isinstance(n,tuple):nr[n]=n[1]
    else:nr[n]=len(KN);KN.append(None)
  aan=0
  for k in K:
    n=k['n'];A=[[ik(a['e']),a['s'],round(a['stop'],1),RG[a['rang']],int(a['rang']=='zij' and (a['b6']>0 or k['t']=='rotonde'))] for a in k['ar']]
    if isinstance(n,tuple):
      if n not in kern2:continue
      o=K0[n[1]];oud={(a[0],a[1]):a for a in o[4]}
      if len(o[4])>2 and o[2]!='geen':      # bestaand kruispunt: regeling houden, alleen armen erbij
        ho=any(a[3]==1 for a in o[4])
        A=[oud.get((a[0],a[1])) or [a[0],a[1],a[2],a[3] if a[3]==2 else (1 if ho else 0),a[4]] for a in A];KN[n[1]]=[o[0],o[1],o[2],0,A]
      else:KN[n[1]]=[o[0],o[1],k['t'],k['zeker'],A]
      aan+=1
    else:KN[nr[n]]=[round(k['x'],1),round(k['y'],1),k['t'],k['zeker'],A]
  print('kernknopen bijgewerkt',aan)
  WG=W0+[{'a':nr[e['A']],'b':nr[e['B']],'n':e['naam'],'t':e['t'],'e':int(e['een']),'ft':int(e['fietsT']),'au':int(e['auto']),'fi':int(e['fiets']),'fs':int(e['fs']),'w':round(e['W'],1),'wr':round(e['Wr'],1),'f':e['frc'],'p':[int(round(v*10)) for q in e['p'] for v in q],'h':[int(round(v*10)) for v in e['h']],'s':e['s'],'z':e.get('z',[]),'nieuw':1} for e in E[:XK]]
  for i,w in enumerate(WG):
    for s,q in(('a',0),('b',1)):assert any(a[0]==i and a[1]==q for a in KN[w[s]][4]),(i,w['n'],s)
  D={'o':[OX,OY],'knopen':KN,'wegen':WG}
  bl=[]
  for c,x,y,p in B:
    if inkern(x,y,0):continue
    k_='L2' if c=='L2' else bordcode(p)
    if k_:bl.append([k_,round(x,1),round(y,1),int(p.get('bearing') or 0)])
  D['borden']=D0['borden']+bl;D['blok']=sorted(f'{i}_{j}' for i,j in VAK)
  D['buurt']=D0['buurt'];D['school']=D0['school']
  print('borden',len(bl))
  json.dump(D,open('net_test.json' if os.environ.get('TEST') else 'net.json','w'),separators=(',',':'),ensure_ascii=False);print(os.path.getsize('net_test.json' if os.environ.get('TEST') else 'net.json')//1000,'kB')
  pickle.dump((B,VL),open('punten.pkl','wb'))
