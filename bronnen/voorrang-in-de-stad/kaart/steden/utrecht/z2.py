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
Hr=mm('Hr','w');Hd=mm('Hd','w');Hs=mm('Hs','w')
for y in range(0,H_,500):Hr[y:y+500]=zacht(D[y:y+500]-B[y:y+500],1.);Hd[y:y+500]=zacht(S[y:y+500]-B[y:y+500],1.)
for y in range(0,H_,1500):
  for x in range(0,W_,1500):
    y0,x0=max(0,y-170),max(0,x-170);q=np.array(Hr[y0:y+1670,x0:x+1670])
    if not np.isfinite(q).any():continue
    h_,m=vul(q,1.3)
    for sig in(4,14,40):
      a,b=vul(q,sig);h_=np.where(m<.12,a,h_);m=np.where(m<.12,b,m)
    h_=np.nan_to_num(h_);h_[np.abs(h_)<.12]=0;Hs[y:y+1500,x:x+1500]=h_[y-y0:y-y0+1500,x-x0:x-x0+1500]
px=lambda x,y:(int(min(W_-1,max(0,x-X0))),int(min(H_-1,max(0,Y1-y))))
O=bgt();NU=[(k,h,g) for k,h,g in O if h!=0 and k in('asfalt','klinkers','fiets','stoep','spoor','parkeer','inrit','groen')];NT=STRtree([g for _,_,g in NU])
N=json.load(open('net.json'));E=N['wegen'];tun=[]
import gzip
NB='/tmp/site.AT8z/voorrang-in-de-stad/utrecht/net.bin'
OW=[]
for e in json.load(open('/tmp/kijk/osmlaag/u.json'))['elements']:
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
SN=[(lambda q:max(q) if isinstance(q,list) and q else (q or 0))(w.get('sn')) for w in json.loads(gzip.open(NB).read())['wegen']]
AUW={'motorway','trunk','primary','secondary','tertiary','motorway_link','trunk_link','primary_link','secondary_link','tertiary_link','residential','unclassified','service','busway','living_street'}
def laag(P,i,br,fp,sn=0):
  # eigen laag en hoogste laag van iets dat hier dwars overheen gaat
  x,y=P[i];a,b=P[max(0,i-1)],P[min(len(P)-1,i+1)];h=math.atan2(b[1]-a[1],b[0]-a[0]);p=Point(x,y);mijn=None;d0=9;bo=-9
  for q in OTR.query(p.buffer(10)):
    l,g,hw,ms=OW[q];d=g.distance(p);s_=g.project(p);u,w_=g.interpolate(max(0,s_-2)),g.interpolate(min(g.length,s_+2));k=abs(math.sin(math.atan2(w_.y-u.y,w_.x-u.x)-h))
    if k<.35 and not(sn and ms and abs(sn-ms)>=20 and l>0) and d<br/2+2 and d<d0 and 0<s_<g.length and ((hw in AUW)==(not fp) or d<1.5):d0=d;mijn=l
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
for nr,w in enumerate(E):
  w['nr']=nr;P=[(w['p'][i]/10,w['p'][i+1]/10) for i in range(0,len(w['p']),2)];w['P']=P;z=[];lv=[]
  for x,y in P:
    p=Point(x,y);l=[NU[q][1] for q in NT.query(p) if NU[q][2].buffer(.6).contains(p)];lv.append((max(l),min(l)) if l else (0,0));v=med(Hr,x,y) if not l else None;z.append(v if v is not None else np.nan)
  LA_=[laag(P,i,w['w'],w['t']=='FP',SN[nr]) for i in range(len(P))];er=np.array([l_[0]>0 and eronder(w['nr'],i) for i,l_ in enumerate(lv)]);ond=np.array([b>(m or 0) and (l_[0]>0 or (m or 0)<0 or not any(q[0]>0 for q in lv[max(0,i_-7):i_+8])) for i_,(l_,(m,b)) in enumerate(zip(lv,LA_))])|er;mijn=np.where(er,0,[m or 0 for m,b in LA_])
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
# knopen gelijk trekken en gaten vullen
kn=C.defaultdict(list)
for i,w in enumerate(E):kn[w['a']].append((i,0));kn[w['b']].append((i,-1))
Zk={}
for r in range(12):
  for k,A in kn.items():
    v=[E[i]['hp'][s] for i,s in A if np.isfinite(E[i]['hp'][s])]
    if v:Zk[k]=float(np.median(v))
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
pickle_=[(k,round(Zk[k],2)) for k in(965,978,979,987,989,1395,1412,1413) if k in Zk];print(pickle_)
for k in(989,1412,1395):print(k,[(E[i]["t"],i,s_,E[i]["lv"][s_],round(float(E[i]["hp"][s_]),1),bool(E[i]["ond"][s_]),bool(E[i]["lang"][s_])) for i,s_ in kn[k]])
print('sprongen bij knopen',raar,'wegen met hoogte',sum(np.abs(w['hp']).max()>.1 for w in E))
# terrein
G=np.array(Hs);M=np.zeros(G.shape,np.uint8);ew=[LineString(w['P']) for w in E];ET=STRtree(ew);DK=np.zeros(G.shape,np.uint8)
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
for kk_,L in AK.items():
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
      if ronde==0 and E[o]['t']=='FP' or t<.7 or (t>2 if E[o]['so'][ok_] in('tunnel','onder') else abs(eis-t)>1.2):continue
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
  o_=mm(n_,'w',A_.dtype);o_[:]=A_;o_.flush()
import pickle;pickle.dump([dict(P=w['P'],z=np.asarray(w['hp']),so=w['so'],w=w['w'],t=w['t'],top=[min(3.,max(2.4,(float(Hs[px(*p)[1],px(*p)[0]]) if s=='tunnel' else 9)-.2-float(z))) for p,s,z in zip(w['P'],w['so'],w['hp'])]) for w in E],open('wegz.pkl','wb'))
for w in E:
  if np.abs(w['hp']).max()>.1:w['zz']=[int(round(v*10)) for v in w['hp']]
  if 'tunnel' in w['so']:
    l=[i for i,q in enumerate(w['so']) if q=='tunnel'];n=max(1,len(w['so'])-1);w['tu']=[round((l[0]-.7)/n,4),round((l[-1]+.7)/n,4)]
  for k in('P','hp','so','lv','ok','ds','lang','ond','mijn','nr'):w.pop(k,None)
for b in N['borden']:
  x,y=px(b[1],b[2]);v=round(float(G[y,x]),1)
  if v:b.append(v)
json.dump(N,open('uit/net2.json','w'),separators=(',',':'),ensure_ascii=False)
v=G[::8,::8];im=np.full(v.shape+(3,),255,np.uint8);p=np.clip(v/6,0,1);n=np.clip(-v/4,0,1);im[...,0]=255*(1-p);im[...,1]=255*(1-np.maximum(p,n));im[...,2]=255*(1-n);im[M[::8,::8]>0]=(255,0,255);cv2.imwrite('g.jpg',im)
