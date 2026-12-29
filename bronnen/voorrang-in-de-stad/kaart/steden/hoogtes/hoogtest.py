# hoogtest.py <map> : hoogtesprongen in knopen (>=1 m tussen uiteinden) en steile wegvakken (>15 %)
import json,gzip,sys,math,collections as C,numpy as np
import os
D=json.load(open(sys.argv[2])) if len(sys.argv)>2 else json.load(gzip.open('/tmp/site.AT8z/voorrang-in-de-stad/'+sys.argv[1]+'net.bin'));W=D['wegen'];K=D['knopen']
print(sys.argv[1] or 'g',{k:(len(v) if hasattr(v,'__len__') else v) for k,v in D.items()},list(W[0].keys()),K[0])
def z(w,s):return (w['zz'][0] if s==0 else w['zz'][-1])/10 if w.get('zz') else 0
n=C.Counter();sp=[]
for i,k in enumerate(K):
  h=[(z(W[a[0]],a[1]),a[0]) for a in k[4]]
  if not h:continue
  d=max(h)[0]-min(h)[0]
  if d>=.5:sp.append((round(d,1),i,[(a,round(b,1),W[a]['n'],W[a]['t']) for b,a in h]))
sp.sort(reverse=True,key=lambda q:q[0]);print('knopen >=.5',len(sp),'>=1',sum(q[0]>=1 for q in sp),'>=2',sum(q[0]>=2 for q in sp))
for q in sp[:14]:print(q,K[q[1]][:2])
st=[]
for i,w in enumerate(W):
  if not w.get('zz'):continue
  p=np.array(w['p']).reshape(-1,2)/10;zz=np.array(w['zz'])/10;c=np.r_[0,np.cumsum(np.hypot(*np.diff(p,axis=0).T))]
  if len(zz)!=len(c):n['lengte']+=1;continue
  b=0
  for a in range(len(c)):
    e=a+1
    while e<len(c)-1 and c[e]-c[a]<4:e+=1
    if e<len(c) and c[e]-c[a]>1:b=max(b,abs(zz[e]-zz[a])/(c[e]-c[a]) if abs(zz[e]-zz[a])>=.3 else 0)
  if b>.15:st.append((round(b*100),i,w['n'],w['t'],round(c[-1]),[int(v) for v in w['zz'][::max(1,len(zz)//10)]],tuple(p[0])))
st.sort(reverse=True,key=lambda q:q[0]);print('steil',len(st),C.Counter(q[3] for q in st),n)
for q in st[:14]:print(q)
json.dump([sp,st],open('/tmp/kijk/hoogtest_%s%s.json'%('n' if len(sys.argv)>2 else '',sys.argv[1][:1] or 'g'),'w'),default=float)
