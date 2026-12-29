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
def med(A,x,y,r=1):
  i,j=px(x,y);q=A[max(0,j-r):j+r+1,max(0,i-r):i+r+1];return float(np.nanmedian(q)) if np.isfinite(q).any() else None
for w in E:
  P=[(w['p'][i]/10,w['p'][i+1]/10) for i in range(0,len(w['p']),2)];w['P']=P;z=[];lv=[]
  for x,y in P:
    p=Point(x,y);l=[NU[q][1] for q in NT.query(p) if NU[q][2].buffer(.6).contains(p)];lv.append((max(l),min(l)) if l else (0,0));v=med(Hr,x,y) if not l else None;z.append(v if v is not None else np.nan)
  z=np.array(z,float);w['lv']=lv;ok=np.isfinite(z);n=len(z);w['ok']=ok.copy()
  ds=np.array([med(Hd,x,y) if med(Hd,x,y) is not None else np.nan for x,y in P],float) if (~ok).any() else None;w['ds']=ds
  lang=np.zeros(n,bool);i=0;stp=np.hypot(*(np.diff(np.array(P),axis=0).T)).mean()
  while i<n:
    if lv[i][0]>0:
      j=i
      while j<n and lv[j][0]>0:j+=1
      if (j-i)*stp>36:lang[i:j]=True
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
      if lv[i][0]>0 and np.isfinite(ds[i]) and ds[i]>1 and (abs(ds[i]-L[i])<(1.6 if far<9 else 3.2)):L[i]=ds[i]
      elif i<ix[0] or i>ix[-1]:L[i]=np.nan
    z=L
  elif sum(l[0]>0 for l in lv)>.6*n and w['t']=='HR':z=np.where(np.isfinite(ds),ds,np.nan)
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
print('sprongen bij knopen',raar,'wegen met hoogte',sum(np.abs(w['hp']).max()>.1 for w in E))
# terrein
G=np.array(Hs);M=np.zeros(G.shape,np.uint8);ew=[LineString(w['P']) for w in E];ET=STRtree(ew);DK=np.zeros(G.shape,np.uint8)
def soort(w,i): # dek, onder of tunnel op meetpunt i
  if w['ok'][i]:return 'grond'
  if w['lang'][i]:return 'dek'
  h=w['lv'][i];d=w['ds'][i] if w['ds'] is not None else np.nan
  if h==(0,0):return 'grond'
  if np.isfinite(d) and w['hp'][i]<d-2:return 'tunnel' if h[1]<0 or h[0]<=0 else 'onder'
  return 'dek' if h[0]>0 else 'grond'
for w in E:w['so']=[soort(w,i) for i in range(len(w['P']))]
# genoeg doorrijhoogte: weg onder een tunnel of viaduct zo nodig iets dieper leggen
ver=0
for w in E:
  if not any(s in('tunnel','onder') for s in w['so']):continue
  z=w['hp'];n=len(z);st=math.dist(w['P'][0],w['P'][1]) if n>1 else 3;doel=np.full(n,99.)
  for i,s in enumerate(w['so']):
    x,y=px(*w['P'][i]);d=w['ds'][i] if w['ds'] is not None else np.nan
    if s=='tunnel':doel[i]=max(z[i]-1.6,(max(float(Hs[y,x]),d if np.isfinite(d) and d<9 else -9))-3.2)
    if s=='onder' and np.isfinite(d) and d<9:doel[i]=max(z[i]-1.6,d-.85-(3.4 if w['t']!='FP' else 2.8))
  k=np.array([min(doel[j]+.085*st*abs(i-j) for j in range(max(0,i-14),min(n,i+15))) for i in range(n)]);q=np.minimum(z,k)
  if w['so'][0]=='grond':q[0]=z[0]
  if w['so'][-1]=='grond':q[-1]=z[-1]
  if np.abs(q-z).max()>.05:ver+=1
  w['hp']=q
print('verdiept',ver)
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
M=cv2.dilate(M,np.ones((7,7),np.uint8));G[np.abs(G)<.08]=0
for n_,A_ in(('G',G),('M',M)):
  o_=mm(n_,'w',A_.dtype);o_[:]=A_;o_.flush()
import pickle;pickle.dump([dict(P=w['P'],z=np.asarray(w['hp']),so=w['so'],w=w['w'],t=w['t'],top=[min(3.,max(2.4,(float(Hs[px(*p)[1],px(*p)[0]]) if s=='tunnel' else 9)-.2-float(z))) for p,s,z in zip(w['P'],w['so'],w['hp'])]) for w in E],open('wegz.pkl','wb'))
for w in E:
  if np.abs(w['hp']).max()>.1:w['zz']=[int(round(v*10)) for v in w['hp']]
  if 'tunnel' in w['so']:
    l=[i for i,q in enumerate(w['so']) if q=='tunnel'];n=max(1,len(w['so'])-1);w['tu']=[round((l[0]-.7)/n,4),round((l[-1]+.7)/n,4)]
  for k in('P','hp','so','lv','ok','ds','lang'):w.pop(k,None)
for b in N['borden']:
  x,y=px(b[1],b[2]);v=round(float(G[y,x]),1)
  if v:b.append(v)
json.dump(N,open('app2/net.json','w'),separators=(',',':'),ensure_ascii=False)
v=G[::8,::8];im=np.full(v.shape+(3,),255,np.uint8);p=np.clip(v/6,0,1);n=np.clip(-v/4,0,1);im[...,0]=255*(1-p);im[...,1]=255*(1-np.maximum(p,n));im[...,2]=255*(1-n);im[M[::8,::8]>0]=(255,0,255);cv2.imwrite('g.jpg',im)
