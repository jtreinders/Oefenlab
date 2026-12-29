import sys
# Hoogteprofiel per weg, terrein G (1 m) en tunnelmasker. Leest net.json, schrijft app2/net.json en terrein.npz
import json,numpy as np,cv2,glob,os,math,collections as C
from shapely.geometry import Point,LineString
from shapely.strtree import STRtree
from hoogte import laad,lees,mm,zacht
from gebied import X0,X1,Y0,Y1
from net import bgt,polys
D,B=laad();W_,H_=X1-X0,Y1-Y0
S=mm('S') if os.path.exists('h_S.npy') else lees('dsm','S')
def vul(Z,sig):
  m=np.isfinite(Z).astype(np.float32);v=np.where(m>0,Z,0).astype(np.float32);return cv2.GaussianBlur(v,(0,0),sig)/np.maximum(cv2.GaussianBlur(m,(0,0),sig),1e-6),cv2.GaussianBlur(m,(0,0),sig)
if os.path.exists('hs.klaar'):Hr=mm('Hr');Hd=mm('Hd');Hs=mm('Hs')
else:
 Hr=mm('Hr','w');Hd=mm('Hd','w');Hs=mm('Hs','w')
 for y in range(0,H_,500):Hr[y:y+500]=zacht(D[y:y+500].astype(np.float32)-B[y:y+500],1.);Hd[y:y+500]=zacht(S[y:y+500].astype(np.float32)-B[y:y+500],1.)
 def _vak(q_):
  y,x=q_;y0,x0=max(0,y-170),max(0,x-170);q=np.array(Hr[y0:y+1670,x0:x+1670],np.float32)
  if not np.isfinite(q).any():return
  h_,m=vul(q,1.3)
  for sig in(4,14,40):
    a,b=vul(q,sig);h_=np.where(m<.12,a,h_);m=np.where(m<.12,b,m)
  h_=np.nan_to_num(h_);h_[np.abs(h_)<.12]=0;Hs[y:y+1500,x:x+1500]=h_[y-y0:y-y0+1500,x-x0:x-x0+1500];Hs.flush()
 from multiprocessing import Pool
 cv2.setNumThreads(1);Hr.flush()
 with Pool(4) as p_:p_.map(_vak,[(y,x) for y in range(0,H_,1500) for x in range(0,W_,1500)],1)
 cv2.setNumThreads(4)
 Hr.flush();Hd.flush();Hs.flush();open('hs.klaar','w').write('1')
px=lambda x,y:(int(min(W_-1,max(0,x-X0))),int(min(H_-1,max(0,Y1-y))))
O=bgt();NU=[(k,h,g) for k,h,g in O if h!=0 and k in('asfalt','klinkers','fiets','stoep','spoor','parkeer','inrit','groen')];NT=STRtree([g for _,_,g in NU]);NTL=STRtree([g for _,h,g in NU if h<0] or [Point(9e6,9e6)])
N=json.load(open('net.json'))
import sys
def hz(w,e):return w['zz'][e]/10 if w.get('zz') else 0.
E=[w for w in N['wegen'] if w.get('nieuw')];tun=[];FIX={}
for w in N['wegen']:
  if not w.get('nieuw'):FIX[w['a']]=hz(w,0);FIX[w['b']]=hz(w,-1)
print('nieuwe wegen',len(E),'vaste knopen met nieuwe armen',sum(1 for k in {q for w in E for q in(w['a'],w['b'])} if k in FIX))
import gzip
OW=[]
for e in json.load(open('osm/laag.json'))['elements']:
  t=e['tags']
  if t['highway'] in('steps','platform','construction','proposed'):continue
  try:la=int(t.get('layer',1 if t.get('bridge','no')!='no' else -1 if t.get('tunnel','no')!='no' else 0))
  except ValueError:continue
  if t.get('bridge','no')=='no' and t.get('tunnel','no')=='no':continue
  if t.get('tunnel') in('building_passage','covered','no') and t.get('bridge','no')=='no':continue # poort onder een gebouw: de straat blijft gewoon op maaiveld
  R=1/298.257;la0=52.15517440;fo=[]
  ms=t.get('maxspeed','');OW.append((la,e['geometry'],t.get('highway'),int(ms) if ms.isdigit() else 0))
from pyproj import Transformer
from gebied import OX,OY
TF=Transformer.from_crs(4326,28992,always_xy=True)
OW=[(l,LineString([(x-OX,y-OY) for x,y in zip(*TF.transform([p['lon'] for p in g],[p['lat'] for p in g]))]),h,m) for l,g,h,m in OW if len(g)>1];OTR=STRtree([o[1] for o in OW])
SN=[(lambda q:max(q) if isinstance(q,list) and q else (q or 0))(w.get('sn')) for w in E]
SNW={'motorway','trunk','motorway_link','trunk_link'};HRN=False
AUW={'motorway','trunk','primary','secondary','tertiary','motorway_link','trunk_link','primary_link','secondary_link','tertiary_link','residential','unclassified','service','busway','living_street'}
def laag(P,i,br,fp,sn=0):
  # eigen laag en hoogste laag van iets dat hier dwars overheen gaat
  x,y=P[i];a,b=P[max(0,i-1)],P[min(len(P)-1,i+1)];h=math.atan2(b[1]-a[1],b[0]-a[0]);p=Point(x,y);mijn=None;d0=9;bo=-9;sn_hr=HRN
  for q in OTR.query(p.buffer(10)):
    l,g,hw,ms=OW[q];d=g.distance(p);s_=g.project(p);u,w_=g.interpolate(max(0,s_-2)),g.interpolate(min(g.length,s_+2));k=abs(math.sin(math.atan2(w_.y-u.y,w_.x-u.x)-h))
    if k<.35 and not(sn and ms and abs(sn-ms)>=20 and l>0) and d<br/2+2 and d<d0 and 0<s_<g.length and ((hw in AUW if not fp else hw not in AUW or d<1.5 and hw not in SNW) and (sn_hr or hw not in SNW)):d0=d;mijn=l
    elif k>=.35 and d<(9 if hw in AUW else 3) and 0<s_<g.length:bo=max(bo,l)
  return mijn,bo
WLN=[LineString([(w['p'][i]/10,w['p'][i+1]/10) for i in range(0,len(w['p']),2)]) for w in E];WTR=STRtree(WLN)
KN=C.defaultdict(set)
for w in E:KN[w['a']].add(w['t']);KN[w['b']].add(w['t'])
def eronder(n,i):
  # gewone weg die pal onder (en langs) een ring of snelweg ligt: staat in het platte vlak op dezelfde plek
  w=E[n]
  L=WLN[n];p=Point(w['p'][2*i]/10,w['p'][2*i+1]/10);a,b=max(0,i-1),min(len(w['p'])//2-1,i+1);h=math.atan2(w['p'][2*b+1]-w['p'][2*a+1],w['p'][2*b]-w['p'][2*a])
  for q in WTR.query(p.buffer(12)):
    v=E[q]
    if v['t']!='HR' or (w['t']=='HR' and (not(KN[w['a']]|KN[w['b']])&{'NRB'} or (KN[v['a']]|KN[v['b']])&{'NRB'})) or {w['a'],w['b']}&{v['a'],v['b']} or 'zz_' in v:continue
    g=WLN[q];d=g.distance(p);s_=g.project(p)
    if d>v['w']/2+(5 if w['t']=='HR' and (KN[w['a']]|KN[w['b']])&{'NRB'} else .5):continue
    u,x=g.interpolate(max(0,s_-2)),g.interpolate(min(g.length,s_+2));k=abs(math.sin(math.atan2(x.y-u.y,x.x-u.x)-h))
    if k<.35:return True
  return False
def med(A,x,y,r=1):
  i,j=px(x,y);q=A[max(0,j-r):j+r+1,max(0,i-r):i+r+1];return float(np.nanmedian(q)) if np.isfinite(q).any() else None
import pickle as _p
sys.path.insert(0,'/tmp/kijk')
BE=json.load(open('besch.json')) if os.path.exists('besch.json') else [];BW=C.defaultdict(list)
for b_ in BE:BW[b_[0]].append((b_[2],b_[3],b_[4],b_[5]));BW[b_[1]].append((b_[2],b_[3],b_[5],b_[4]))
def bes(nr,P,i,j):return any(math.hypot(q[0]-b[0],q[1]-b[1])<25 for b in BW.get(nr,()) for q in P[max(0,i-1):j+1])
MAP='gr'
VLAK={'ams':{'Sarphatistraat','Weesperstraat','Rhijnspoorplein','Metrostation Waterlooplein'},'ut2':{'Berlijnplein','Wenenpromenade','Berlijnweg','Hogeweidebaan','Bratislavapromenade','Ljubljanapromenade'},'gr':set()}[MAP]
TUN={'ams':{'IJ-tunnel':(8,None),'Spaarndammertunnel':(6.5,None),'Michiel de Ruijtertunnel':(5.5,(.2,.92))},'ut2':{'Stadsbaantunnel':(5.5,None)},'gr':{}}[MAP]
LAC=_p.load(open('laag3.pkl','rb')) if os.path.exists('laag3.pkl') else None;LAN=[]
for nr,w in enumerate(E):
  w['nr']=nr;P=[(w['p'][i]/10,w['p'][i+1]/10) for i in range(0,len(w['p']),2)];w['P']=P;z=[];lv=[]
  for x,y in P:
    p=Point(x,y);l=[NU[q][1] for q in NT.query(p) if NU[q][2].buffer(.6).contains(p)];lv.append((max(l),min(l)) if l else (0,0));v=med(Hr,x,y) if not l else None;z.append(v if v is not None else np.nan)
  HRN=w['t']=='HR' or (w.get('sn') or 0 if not isinstance(w.get('sn'),list) else max(w['sn'] or [0]))>=70
  LA_=LAC[nr] if LAC else [laag(P,i,w['w'],w['t']=='FP',SN[nr]) for i in range(len(P))];LAN.append(LA_);er=np.array([l_[0]>0 and eronder(w['nr'],i) for i,l_ in enumerate(lv)]);ond=np.array([b>(m or 0) and (l_[0]>0 or (m or 0)<0 or not any(q[0]>0 for q in lv[max(0,i_-7):i_+8])) for i_,(l_,(m,b)) in enumerate(zip(lv,LA_))])|er;mijn=np.where(er,0,[m or 0 for m,b in LA_])
  # 'tunnel' in OpenStreetMap is vaak gewoon onder een viaduct door: dan ligt daar een dek en wordt er niet gegraven
  i=0
  while i<len(P):
    j=i
    while j<len(P) and mijn[j]<0:j+=1
    if j>i and any(l_[0]>0 for l_ in lv[max(0,i-4):j+4]):
      ond[i:j]=[l_[0]>0 for l_ in lv[i:j]];mijn[i:j]=0
    i=max(j,i+1)
  i=0 # geen tunnel: talud
  while i<len(P):
    j=i
    while j<len(P) and mijn[j]<0:j+=1
    if j>i:
      d_=[v for v in(med(Hd,*q) for q in P[i:j]) if v is not None];u_=[med(Hr,*P[q]) if 0<=q<len(P) else None for q in(i-2,j+1)]
      if d_ and np.median(d_)>1.8 and all(v is not None and abs(v-np.median(d_))<1.6 for v in u_):mijn[i:j]=0;ond[i:j]=False;print('talud',nr,w['n'],[round(q) for q in P[i]],round(float(np.median(d_)),1))
    i=max(j,i+1)
  i=0 # poort: er staat een gebouw boven (hoogtekaart meet een dak), dus de straat duikt niet weg
  while i<len(P):
    j=i
    while j<len(P) and mijn[j]<0:j+=1
    if j>i and w['t'] not in('HR','VW') and math.dist(P[i],P[j-1])<90:
      d_=[v for v in(med(Hd,*q) for q in P[i:j]) if v is not None];u_=[med(Hr,*P[q]) for q in(max(0,i-3),min(len(P)-1,j+2))]
      if d_ and np.mean(np.array(d_)>4.2)>.5 and all(v is None or v>-1.2 for v in u_):mijn[i:j]=0;ond[i:j]=False;print('poort',nr,w['n'],w['t'],[round(q) for q in P[i]],round(float(np.median(d_)),1))
    i=max(j,i+1)
  # bewijs voor een duik: een lager vlak in de BGT, een zichtbare bak in de hoogtekaart, een eigen tunnel in OSM, of een kruisende weg erboven
  i=0
  while i<len(P):
    j=i
    while j<len(P) and (mijn[j]<0 or ond[j]):j+=1
    if j>i:
      q0,q1=max(0,i-4),min(len(P),j+4)
      boven=any(l_[0]>0 for l_ in lv[q0:q1]);eigen=(np.asarray(mijn[i:j])<0).any();bak=[v for v in(med(Hr,*q) for q in P[max(0,i-9):j+9]) if v is not None];bk=len(bak)>0 and min(bak)<-1.1
      Q_=P[max(0,i-1):j+1];L_=LineString(Q_) if len(Q_)>1 else None;lg=L_.length if L_ is not None else 0
      kr=L_ is not None and any(WLN[q].crosses(L_) and not {w['a'],w['b']}&{E[q]['a'],E[q]['b']} for q in map(int,WTR.query(L_)) if q!=w['nr'])
      if boven:
        d_=[v for v in(med(Hd,*q) for q in P[q0:q1]) if v is not None];g_=[v for v in(med(Hr,*q) for q in P[max(0,i-9):j+9]) if v is not None];g_=float(np.median(g_)) if g_ else 0.;hoog_=bool(d_) and np.percentile(d_,75)-g_>2.2
        weg_=not bes(w['nr'],P,i,j) and not(hoog_ or bk or eigen or kr or w['t']=='HR' and er[i:j].any())
      else:
        sp=L_ is not None and len(NTL.query(L_.buffer(2),predicate='intersects'))>0
        weg_=not bes(w['nr'],P,i,j) and not(kr or eigen and (bk or sp or lg>45))
      if weg_:mijn[i:j]=0;ond[i:j]=False;print('geen duik',w['nr'],w['n'],w['t'],[round(q) for q in P[i]],round(lg),'brug' if boven else '')
    i=max(j,i+1)
  # onder een tunnelbuis door de grond meet de hoogtekaart de weg erboven
  # op- of afrit naar een rotonde: loopt onder de ring door zolang de hoogtekaart daar gewoon grond meet
  if w['t']!='NRB' and len(P)>5:
    for k_,rij in((w['a'],range(len(P))),(w['b'],range(len(P)-1,-1,-1))):
      if 'NRB' not in KN[k_]:continue
      vz=None;gez=False
      for n_,i in enumerate(rij):
        if lv[i][0]<=0:break
        g_,d_=med(Hr,*P[i]),med(Hd,*P[i])
        if g_ is None:
          if n_<3:ond[i]=True;mijn[i]=0;continue
          break
        if d_ is not None and d_-g_<2.6 or vz is not None and abs(g_-vz)>.5:break
        ond[i]=True;mijn[i]=0;vz=g_
  hr_=lambda p_:(lambda a,b:np.nan if a is None or (b is not None and b>2.5 and a>b-2.6) else a)(med(Hr,*p_),med(Hd,*p_))
  z=[np.nan if m<0 else (hr_(p_) if o else q) for m,q,o,p_ in zip(mijn,z,ond,P)];z=[np.nan if q is None else q for q in z];w['ond']=ond;w['mijn']=mijn
  z=np.array(z,float);w['lv']=lv;ok=np.isfinite(z);n=len(z);w['ok']=ok.copy()
  ds=np.array([med(Hd,x,y) if med(Hd,x,y) is not None else np.nan for x,y in P],float) if (~ok).any() else None;w['ds']=ds
  lang=np.zeros(n,bool);i=0;stp=np.hypot(*(np.diff(np.array(P),axis=0).T)).mean()
  while i<n:
    if lv[i][0]>0:
      j=i
      while j<n and lv[j][0]>0:j+=1
      if (j-i)*stp>36:lang[i:j]=True;lang[i:j][ond[i:j]|((mijn[i:j]<=0)&ond[i:j].any())]=False
      i=j
    else:i+=1
  w['lang']=lang
  if lang.any():
    q=ds.copy();
    for i in np.where(lang)[0]:
      v=ds[max(0,i-3):i+4];v=v[np.isfinite(v)];z[i]=np.median(v) if len(v) else np.nan
    ok=np.isfinite(z)
  if ok.sum()>=2 or (ok.any() and n<4):
    ix=np.where(ok)[0];L=np.interp(range(n),ix,z[ix])
    for i in np.where(~ok)[0]:
      far=np.min(np.abs(ix-i));
      if not ond[i] and lv[i][0]>0 and np.isfinite(ds[i]) and ds[i]>1 and (abs(ds[i]-L[i])<(1.6 if far<9 else 3.2)):L[i]=ds[i]
      elif i<ix[0] or i>ix[-1]:L[i]=np.nan
    z=L
  elif sum(l[0]>0 for l in lv)>.6*n and w['t']=='HR':z=np.where(np.isfinite(ds)&~ond,ds,np.nan)
  else:z=np.full(n,np.nan)
  w['hp']=z
if not LAC:_p.dump(LAN,open('laag3.pkl','wb'))
# knopen gelijk trekken en gaten vullen
kn=C.defaultdict(list)
for i,w in enumerate(E):kn[w['a']].append((i,0));kn[w['b']].append((i,-1))
Zk={}
for r in range(12):
  for k,A in kn.items():
    v=[E[i]['hp'][s] for i,s in A if np.isfinite(E[i]['hp'][s])]
    if k in FIX:Zk[k]=FIX[k]
    elif v:Zk[k]=float(np.median(v))
  klaar=True
  for w in E:
    z=w['hp']
    if np.isfinite(z).all():continue
    if not np.isfinite(z[0]) and w['a'] in Zk:z[0]=Zk[w['a']]
    if not np.isfinite(z[-1]) and w['b'] in Zk:z[-1]=Zk[w['b']]
    ix=np.where(np.isfinite(z))[0]
    if len(ix)and(np.isfinite(z[0])and np.isfinite(z[-1]) or r>8):w['hp']=np.interp(range(len(z)),ix,z[ix])
    else:klaar=False
  if klaar:break
raar=0
for w in E:
  z=np.nan_to_num(w['hp'].astype(float));n=len(z);st=3
  for _ in range(3 if np.abs(z).max()>.3 else 1):z=np.convolve(np.pad(z,2,'edge'),[.1,.22,.36,.22,.1],'valid')
  a=Zk.get(w['a'],z[0])-z[0];b=Zk.get(w['b'],z[-1])-z[-1]
  if max(abs(a),abs(b))>1.2:raar+=1
  k=min(n-1,max(4,int(max(abs(a),abs(b))*5)));t=np.arange(n);z=z+a*np.clip(1-t/k,0,1)+b*np.clip(1-(n-1-t)/k,0,1)
  for _ in range(60): # maximale helling 9 %
    d=np.diff(z);e=np.clip(np.abs(d)-.09*st*1.05,0,None)*np.sign(d)
    if np.abs(e).max()<.02:break
    z[:-1]+=e*.5*(np.arange(n-1)>0);z[1:]-=e*.5*(np.arange(1,n)<n-1)
  z[np.abs(z)<.06]=0;w['hp']=z
pickle_=[];0 and [(k,round(Zk[k],2)) for k in(965,978,979,987,989,1395,1412,1413) if k in Zk];print(pickle_)
print('sprongen bij knopen',raar,'wegen met hoogte',sum(np.abs(w['hp']).max()>.1 for w in E))
# bruggen die nieuwer zijn dan de hoogtekaart: bovenste weg optillen, met hellingen door naar de aansluitende wegen
import heapq
LL=[LineString(w['P']) for w in E];LT_=STRtree(LL);op=0
def bij(n,p):
  s_=LL[n].project(p);q=E[n]['P'];return min(range(len(q)),key=lambda k:math.dist(q[k],(p.x,p.y)))
for ronde in range(2):
  for i,l in enumerate(LL):
    for j in map(int,LT_.query(l,predicate='crosses')):
      a,b=E[i],E[j]
      if j<=i or {a['a'],a['b']}&{b['a'],b['b']}:continue
      p=l.intersection(LL[j]).representative_point();x,y=bij(i,p),bij(j,p);la,lb=(a['mijn'][x]-.5*bool(a['ond'][x])),(b['mijn'][y]-.5*bool(b['ond'][y]))
      if la==lb:continue
      (o,ok_),(h,hk)=((i,x),(j,y)) if la<lb else ((j,y),(i,x));eis=(4.6 if E[o]['t']!='FP' else 3.2);t=eis-(E[h]['hp'][hk]-E[o]['hp'][ok_])
      if ronde==0 and E[o]['t']=='FP' or t<.7 or abs(eis-t)>1.2:continue
      if E[o]['mijn'][ok_]<0 and max(q[0] for q in E[o]['lv'])<=0:continue
      op+=1;hel=.05 if E[h]['t']!='FP' else .065;D_={};Q=[]
      def til(n,k0,t0):
        z=E[n]['hp'];P=E[n]['P'];c=np.r_[0,np.cumsum([math.dist(P[k],P[k+1]) for k in range(len(P)-1)])];r=np.clip(t0-hel*np.maximum(0,np.abs(c-c[k0])-4),0,None);return r
      R_={h:til(h,hk,t)}
      Q=[(-R_[h][0],E[h]['a'],h),(-R_[h][-1],E[h]['b'],h)];K_={}
      heapq.heapify(Q)
      while Q:
        g,k,van=heapq.heappop(Q);g=-g
        if g<.05 or K_.get(k,0)>=g:continue
        K_[k]=g
        for n,s_ in kn[k]:
          if n==o:continue
          r=til(n,0 if s_==0 else len(E[n]['P'])-1,g);R_[n]=np.maximum(R_.get(n,0),r);e_=-1 if s_==0 else 0;Q.append((-r[e_],E[n]['b'] if s_==0 else E[n]['a'],n));heapq.heapify(Q)
      for n,r in R_.items():E[n]['hp']=E[n]['hp']+r
      print('opgetild',round(t,1),E[h]['t'],E[h]['n'],'over',E[o]['t'],E[o]['n'],[int(p.x),int(p.y)],len(R_),'wegen')
  pass
# terrein
G=np.array(Hs,np.float32);M=np.zeros(G.shape,np.uint8);ew=[LineString(w['P']) for w in E];ET=STRtree(ew);DK=np.zeros(G.shape,np.uint8)
def soort(w,i): # dek, onder of tunnel op meetpunt i
  if w['ond'][i] or w['mijn'][i]<0:return 'onder' if w['lv'][i][0]>0 else 'tunnel'
  if w['ok'][i]:return 'grond'
  if w['lang'][i]:return 'dek'
  h=w['lv'][i];d=w['ds'][i] if w['ds'] is not None else np.nan
  if h==(0,0):return 'grond'
  if np.isfinite(d) and w['hp'][i]<d-2:return 'tunnel' if h[1]<0 or h[0]<=0 else 'onder'
  return 'dek' if h[0]>0 else 'grond'
for w in E:w['so']=[soort(w,i) for i in range(len(w['P']))]
# op- of afrit die op het dek uitkomt: het laatste stuk ligt dan zelf ook op het dek en niet eronder
AK=C.defaultdict(list)
for w in E:AK[w['a']].append((w,0));AK[w['b']].append((w,-1))
for kn,L in AK.items():
  for w,e in L:
    if w['t'] in('FP','NRB') or w['so'][e] not in('onder','tunnel'):continue
    an=[(v['so'][f_],float(v['hp'][f_])) for v,f_ in L if v is not w and v['t']!='FP']
    if not an or any(q!='dek' for q,_ in an):continue
    zd=max(z for _,z in an);n=len(w['P']);r=range(n) if e==0 else range(n-1,-1,-1);k=next((q for q,i in enumerate(r) if w['so'][i]=='grond' and w['hp'][i]>1.2 or q>30),None)
    if k is None or k>30:continue
    print('oprit op dek',w['nr'],w.get('n'),n,k,zd);z0=float(w['hp'][r[k]])
    for q in range(k):i=r[q];w['hp'][i]=zd+(z0-zd)*q/k;w['so'][i]='dek';w['ond'][i]=False;w['mijn'][i]=0
# genoeg doorrijhoogte: weg onder een tunnel of viaduct zo nodig iets dieper leggen
ver=0
for w in E:
  if not any(s in('tunnel','onder') for s in w['so']):continue
  z=w['hp'];n=len(z);st=math.dist(w['P'][0],w['P'][1]) if n>1 else 3;doel=np.full(n,99.);DM=[np.nanmax(q) if np.isfinite(q:=(w['ds'][max(0,i-3):i+4] if w['ds'] is not None else np.array([np.nan]))).any() else np.nan for i in range(n)]
  for i,s in enumerate(w['so']):
    x,y=px(*w['P'][i]);d=w['ds'][i] if w['ds'] is not None else np.nan
    if s=='tunnel':doel[i]=max(z[i]-4.6,(max(float(Hs[y,x]),d if np.isfinite(d) and d<9 else -9))-3.2)
    if s=='onder' and w['ond'][i]:d=DM[i]
    if s=='onder' and np.isfinite(d) and d<9:doel[i]=max(z[i]-(4.6 if w['ond'][i] else 1.6),d-.85-(3.4 if w['t']!='FP' else 2.8))
  k=np.array([min(doel[j]+.085*st*abs(i-j) for j in range(max(0,i-20),min(n,i+21))) for i in range(n)]);q=np.minimum(z,k)
  if w['so'][0]=='grond':q[0]=z[0]
  if w['so'][-1]=='grond':q[-1]=z[-1]
  if np.abs(q-z).max()>.05:ver+=1
  w['hp']=q
print('verdiept',ver)
for w in E:
  z=w['hp'];n=len(z);c_=np.r_[0,np.cumsum([math.dist(w['P'][k],w['P'][k+1]) for k in range(n-1)])]
  if w['n'] in VLAK and w['t']!='HR':
    m_=z<-.6
    if m_.any():z=np.where(m_,0,z);w['so']=['grond' if q else s for q,s in zip(m_,w['so'])];w['hp']=z
  if MAP=='ams' and w['n']=='Burgemeester Stramanweg':w['hp']=z=np.interp(c_,[0,c_[-1]],[z[0],z[-1]]) if abs(z).max()>8 else z;w['so']=['grond']*n
  if w['n'] in TUN and c_[-1]>150:
    D_,f_=TUN[w['n']];l=[i for i,q in enumerate(w['so']) if q=='tunnel']
    if f_ and w['P'][0][0]<w['P'][-1][0]:f_=(1-f_[1],1-f_[0])
    if f_:i0,i1=int(f_[0]*n),int(f_[1]*n)
    elif l:i0,i1=l[0],l[-1]
    else:continue
    s_=c_[i0:i1+1]-c_[i0];pr=np.maximum(-D_,np.maximum(min(z[i0],0)-.06*s_,min(z[i1],0)-.06*(s_[-1]-s_)));z=z.copy();z[i0:i1+1]=pr;z[:i0]=np.minimum(z[:i0],pr[0]+.07*(c_[i0]-c_[:i0]));z[i1+1:]=np.minimum(z[i1+1:],pr[-1]+.07*(c_[i1+1:]-c_[i1]));w['hp']=z
    for i in range(i0,i1+1):w['so'][i]='tunnel' if z[i]<-2.4 else 'grond'
    print('lange tunnel',w['nr'],w['n'],round(c_[i1]-c_[i0]))
# beschermde kruisingen: de weg die eerst hoger (of lager) lag houdt daar die hoogte
for w in E:
  for x,y,z0,z1 in BW.get(w['nr'],()):
    z=w['hp'];d_=np.array([math.hypot(q[0]-x,q[1]-y) for q in w['P']])
    for zz_,om in((z0,1 if z0>z1 else -1),):
      if om*zz_<=.3:continue
      g=zz_-om*.07*np.maximum(0,d_-6);m_=(om*(g-z)>.05)&(om*g>0);z=np.where(m_,g,z)
      for i in np.flatnonzero(m_&(d_<14)):w['so'][i]='dek' if om>0 else 'onder' if z1>.8 else 'tunnel'
    w['hp']=z
# knopen: alle armen op dezelfde hoogte. Een verdiepte arm trekt de rest mee omlaag, een arm op een dek trekt de rest mee omhoog; steeds met een gewone helling.
import heapq
def cum(w):return np.r_[0,np.cumsum([math.dist(w['P'][k],w['P'][k+1]) for k in range(len(w['P'])-1)])]
CU=[cum(w) for w in E];AR=C.defaultdict(list)
for i,w in enumerate(E):AR[w['a']].append((i,0));AR[w['b']].append((i,-1))
def trek(start,doel,om):
  H=[(0 if om<0 else 0,start,doel)];gz={}
  while H:
    _,k,zn=heapq.heappop(H)
    if k in gz and om*(gz[k]-zn)>=0:continue
    gz[k]=zn
    if k in FIX and k!=start:continue
    for i,e in AR[k]:
      w=E[i];z=w['hp'];s=CU[i] if e==0 else CU[i][-1]-CU[i];hl=.08 if w['t']!='FP' else .09
      g=zn-om*hl*s;n=np.maximum(z,g) if om>0 else np.minimum(z,g)
      if np.abs(n-z).max()<.02:continue
      w['hp']=n;v=-1 if e==0 else 0;kk=w['b'] if e==0 else w['a']
      if abs(n[v]-z[v])>.02:heapq.heappush(H,(float(s[v]),kk,float(n[v])))
for ronde in range(4):
  t_=0
  for k,A in AR.items():
    h=[(float(E[i]['hp'][e]),i,e) for i,e in A]
    if k in FIX:
      if max(abs(q[0]-FIX[k]) for q in h)>.12:t_+=1;trek(k,FIX[k],1);trek(k,FIX[k],-1)
      continue
    if max(h)[0]-min(h)[0]<.12:continue
    t_+=1;lo,hi=min(h),max(h);so_=lambda q:E[q[1]]['so'][q[2]];dek=any(so_(q)=='dek' and q[0]>hi[0]-.5 for q in h) or hi[0]>2.2;tn=so_(lo) in('tunnel','onder') and lo[0]<-.5
    if ronde==0 and hi[0]-lo[0]>1:print('knoop',k,[(round(q[0],1),E[q[1]]['n'],so_(q)) for q in h],'omhoog' if dek and not tn else 'omlaag')
    gm=[q[0] for q in h if E[q[1]]['so'][q[2]]=='grond' and E[q[1]]['ok'][q[2]]];g2=[q[0] for q in h if so_(q)=='grond'];gm=gm or(g2 if len(g2)>1 else [])
    if gm:zt=float(np.median(gm));trek(k,zt,1);trek(k,zt,-1)
    elif dek and not(tn and hi[0]<2.2):trek(k,hi[0],1)
    else:trek(k,lo[0],-1)
  print('ronde',ronde,'knopen gelijkgetrokken',t_)
# hoogte van een dek (of tunnel) die niet haalbaar is vanaf de gemeten grond: dat was een dak, geen weg
nk=0
for w,c in zip(E,CU):
  z=w['hp'];A_=[i for i,q in enumerate(w['so']) if q=='grond' and w['ok'][i] or i in(0,len(z)-1)]
  if len(z)<3 or np.abs(z).max()<1 or w['nr'] in BW:continue
  m_=.105 if w['t']!='FP' else .13;D_=np.abs(c[:,None]-c[A_][None])*m_;hi=(z[A_][None]+D_).min(1);lo=(z[A_][None]-D_).max(1);n=np.where((lo<=hi)&(z>6.5),np.minimum(z,hi),z)
  if np.abs(n-z).max()>1.5:nk+=1;print('geen weghoogte',w['nr'],w['n'],w['t'],round(float(z.max()),1),round(float(z.min()),1),'->',round(float(n.max()),1),round(float(n.min()),1))
  w['hp']=n
# resterende steile stukken op de grond afvlakken
for w,c in zip(E,CU):
  z=w['hp']
  if len(z)<3 or w['n'] in TUN or w['nr'] in BW or abs(z[0]-z[-1])>.12*c[-1]:continue
  hl=.13 if w['t']!='FP' else .2
  w['hp']=np.minimum(np.maximum(z,np.maximum(z[0]-hl*c,z[-1]-hl*(c[-1]-c))),np.maximum(z,0))
for w,c in zip(E,CU):
  z=w['hp'].copy();d_=np.diff(c)
  if len(z)<3 or np.abs(np.diff(z)/np.maximum(d_,.3)).max()<.12:continue
  vast=np.array([q in('dek','tunnel') for q in w['so']]);vast[0]=vast[-1]=True
  for _ in range(400):
    d=np.diff(z);e=np.clip(np.abs(d)-.085*d_,0,None)*np.sign(d)
    if np.abs(e).max()<.01:break
    z[:-1]+=e*.5*(~vast[:-1]);z[1:]-=e*.5*(~vast[1:])
  w['hp']=z
ns=0
for w,c in zip(E,CU):   # naad met de bestaande stad: precies dezelfde hoogte
  for e,k in((0,w['a']),(-1,w['b'])):
    if k not in FIX:continue
    d=FIX[k]-float(w['hp'][e])
    if abs(d)<.03:continue
    s_=c if e==0 else c[-1]-c;ns+=abs(d)>1;w['hp']=w['hp']+d*np.clip(1-s_/max(3,min(c[-1],abs(d)*14)),0,1)
print('naad bijgetrokken, meer dan 1 m:',ns)
if os.environ.get('SNEL'):
  for w in E:
    if np.abs(w['hp']).max()>.1:w['zz']=[int(round(v*10)) for v in w['hp']]
    for k in('P','hp','so','lv','ok','ds','lang','ond','mijn','nr'):w.pop(k,None)
  json.dump(N,open(os.environ['SNEL'],'w'));sys.exit()
print(C.Counter(s for w in E for s in w['so']))
for k,h,g in NU:
  if h<1:continue
  for p in polys(g):
    m_=np.zeros(1,np.uint8);x0,y0,x1,y1=p.bounds;a,b=px(x0-3,y1+3);c,d=px(x1+3,y0-3)
    if c<=a or d<=b:continue
    ma=np.zeros((d-b+1,c-a+1),np.uint8);cv2.fillPoly(ma,[np.round([[x-X0-a,Y1-y-b] for x,y in p.exterior.coords]).astype(np.int32)],1);DK[b:d+1,a:c+1]|=ma
from collections import defaultdict
LG=defaultdict(list)
for w in E:
  for i,q in enumerate(w['so']):
    if q=='onder':x,y=px(*w['P'][i]);LG[(x//100,y//100)].append((x,y,int(w['w']/2+3),float(w['hp'][i])))
kern=np.ones((5,5),np.uint8);n_,lab,sta,_=cv2.connectedComponentsWithStats(DK)
for k in range(1,n_):
  x0,y0,bw,bh=sta[k][:4];a0,b0=max(0,y0-3),max(0,x0-3);sl_=(slice(a0,y0+bh+3),slice(b0,x0+bw+3));mk=(lab[sl_]==k).astype(np.uint8);ring=(cv2.dilate(mk,kern)>0)&(DK[sl_]==0);h_=np.array(Hs[sl_]);lo=float(np.percentile(h_[ring],8)) if ring.any() else 0.
  low=np.full(mk.shape,lo,np.float32)
  for gx in range((b0-20)//100,(x0+bw+20)//100+1):
    for gy in range((a0-20)//100,(y0+bh+20)//100+1):
      for x,y,r,z in LG.get((gx,gy),()):cv2.circle(low,(x-b0,y-a0),r,z,-1)
  g_=G[sl_];g_[mk>0]=low[mk>0]
del lab
KR=[]
for w in E:
  z=w['hp'];P=w['P']
  for i in range(len(P)-1):
    a,b=w['so'][i],w['so'][i+1]
    for t in(0,.34,.67):
      x=P[i][0]+(P[i+1][0]-P[i][0])*t;y=P[i][1]+(P[i+1][1]-P[i][1])*t;zz=float(z[i]+(z[i+1]-z[i])*t);q=px(x,y);s=a if t<.5 else b
      if s=='tunnel':KR.append((zz,q,max(1,int(w['w']/2+.3))))
      if s in('grond','onder'):
        if abs(zz)>.05 or abs(G[q[1],q[0]])>.05:
          if not(s=='grond' and DK[q[1],q[0]]):KR.append((zz,q,max(1,int(round(w['w']/2+(2.6 if any('tunnel'==u for u in w['so'][max(0,i-9):i+10]) else .7))))))
      if s=='tunnel':cv2.circle(M,q,int(w['w']/2+2),1,-1)
for zz,q,r in sorted(KR,key=lambda k:-k[0]):cv2.circle(G,q,r,zz,-1)
# onder een dek ligt ook de stoep en de berm naast de weg laag, tot aan de landhoofden
for w in E:
  if 'onder' not in w['so']:continue
  for i,(p_,z_) in enumerate(zip(w['P'],w['hp'])):
    if 'onder' not in w['so'][max(0,i-3):i+4]:continue
    x,y=px(*p_);r=int(w['w']/2+5);a,b=max(0,y-r),max(0,x-r);g_=G[a:y+r+1,b:x+r+1];d_=DK[a:y+r+1,b:x+r+1];yy,xx=np.ogrid[a:a+g_.shape[0],b:b+g_.shape[1]];m_=(d_>0)&((yy-y)**2+(xx-x)**2<=r*r)&(g_>z_+.9);g_[m_]=z_
M=cv2.dilate(M,np.ones((7,7),np.uint8));G[np.abs(G)<.08]=0
for n_,A_ in(('G',G),('M',M)):
  o_=mm(n_,'w',np.uint8 if n_=='M' else np.float16);o_[:]=A_;o_.flush()
import pickle;pickle.dump([dict(P=w['P'],z=np.asarray(w['hp']),so=w['so'],w=w['w'],t=w['t'],top=[min(3.,max(2.4,(float(Hs[px(*p)[1],px(*p)[0]]) if s=='tunnel' else 9)-.2-float(z))) for p,s,z in zip(w['P'],w['so'],w['hp'])]) for w in E],open('wegz.pkl','wb'))
for w in E:
  if np.abs(w['hp']).max()>.1:w['zz']=[int(round(v*10)) for v in w['hp']]
  if 'tunnel' in w['so']:
    l=[i for i,q in enumerate(w['so']) if q=='tunnel'];n=max(1,len(w['so'])-1);w['tu']=[round((l[0]-.7)/n,4),round((l[-1]+.7)/n,4)]
  for k in('P','hp','so','lv','ok','ds','lang','ond','mijn','nr'):w.pop(k,None)
for b in N['borden']:
  if len(b)>4:continue
  x,y=px(b[1],b[2]);v=round(float(G[y,x]),1)
  if v:b.append(v)
json.dump(N,open('app2/net2.json','w'),separators=(',',':'),ensure_ascii=False)
v=G[::8,::8];im=np.full(v.shape+(3,),255,np.uint8);p=np.clip(v/6,0,1);n=np.clip(-v/4,0,1);im[...,0]=255*(1-p);im[...,1]=255*(1-np.maximum(p,n));im[...,2]=255*(1-n);im[M[::8,::8]>0]=(255,0,255);cv2.imwrite('g.jpg',im)
