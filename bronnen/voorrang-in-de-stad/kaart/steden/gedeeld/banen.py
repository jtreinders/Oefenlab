# banen.py [schrijf] : waar liggen de rijstroken op wegen met een rijrichting (70 km/u of meer)? Uit dezelfde strepen die het spel tekent.
# w.bn = [n, z] of [n0,z0,n1,z1,...] per 10 m vanaf het begin: aantal rijstroken en plek van het midden van de rechterstrook, in dm rechts van de weglijn
import json,gzip,math,sys,collections as C,numpy as np
S='/tmp/site.AT8z/voorrang-in-de-stad/'
for st in('','utrecht/','amsterdam/'):
  J=json.loads(gzip.open(S+st+'net.bin').read());D=json.loads(gzip.open(S+st+'wegdek.bin').read());eig=set(D['wg']);ST={q[0]:q for q in D['st']};G=C.defaultdict(list)
  for q in D['l']:
    if q[1]<0:continue
    P=[(q[3]/100,q[4]/100)]
    for i in range(6,len(q)-2,3):P.append((P[-1][0]+q[i]/100,P[-1][1]+q[i+1]/100))
    for a,b in zip(P,P[1:]):
      l=math.dist(a,b)
      if l<.05:continue
      h=((b[0]-a[0])/l,(b[1]-a[1])/l)
      for k in range(int(l//2)+1):
        t=min(1,k*2/l);x=a[0]+(b[0]-a[0])*t;y=a[1]+(b[1]-a[1])*t;G[int(x//10),int(y//10)].append((x,y,h[0],h[1],q[0]==30))
  n=0;T=C.Counter();km=C.Counter()
  for wi,w in enumerate(J['wegen']):
    w.pop('bn',None);i=w.get('i',wi);lim=w.get('sn') or 50
    if not w.get('e') or not w.get('au',1) or w['t'] not in('HR','RB') or lim<70:continue
    p=np.array(w['p'],float).reshape(-1,2)/10;d=np.r_[0,np.cumsum(np.hypot(*np.diff(p,axis=0).T))];L=d[-1]
    if L<12:continue
    if i in eig:
      R=[]
      for s in np.arange(0,L+5,10):
        s=min(s,L);k=max(1,min(len(d)-1,np.searchsorted(d,s)));t=(p[k]-p[k-1])/max(.01,d[k]-d[k-1]);x,y=p[k-1]+t*(s-d[k-1]);O=[]
        for a in range(int(x//10)-2,int(x//10)+3):
          for b in range(int(y//10)-2,int(y//10)+3):
            for X,Y,hx,hy,bl in G.get((a,b),()):
              if abs(hx*t[0]+hy*t[1])<.985:continue
              u=(X-x)*t[0]+(Y-y)*t[1];v=(X-x)*t[1]-(Y-y)*t[0]
              if abs(u)<7 and abs(v)<13:O.append((v,bl))
        O.sort();M=[]
        for v,bl in O:
          if M and v-M[-1][0]<.7:M[-1][2].append(v);M[-1][0]=v;M[-1][1]|=bl
          else:M.append([v,bl,[v]])
        E=[(sum(c)/len(c),bl) for _,bl,c in M];K=[];cur=[]
        for (a,ba),(b,bb) in zip(E,E[1:]):
          if cur and ba:K.append(cur);cur=[]
          if 2.5<b-a<4.6:cur.append((a+b)/2)
          else:
            if cur:K.append(cur)
            cur=[]
        if cur:K.append(cur)
        hb=(w.get('wr') or w['w'])/2+.3;K=[[z for z in c if abs(z)<hb-1] for c in K];K=[c for c in K if c]
        R.append(max(K,key=lambda c:(len(c),-abs(np.mean(c)))) if K else None)
      ok=[k for k,r in enumerate(R) if r]
      if len(ok)<.5*len(R):T['geen']+=1;continue
      nn=[len(R[min(ok,key=lambda q:abs(q-k))]) for k in range(len(R))];z=np.interp(range(len(R)),ok,[R[k][-1] for k in ok])
      f=lambda v,m:[sorted(v[max(0,k-m):k+m+1])[len(v[max(0,k-m):k+m+1])//2] for k in range(len(v))]
      z=f(list(z),2);nn=[min(nn[max(0,k-2):k+3]) for k in range(len(nn))];z=[float(np.mean(z[max(0,k-2):k+3])) for k in range(len(z))]
      w['bn']=[int(round(v)) for a,b in zip(nn,z) for v in(a,b*10)] if len(z)>1 else [nn[0],round(z[0]*10)];T['gemeten']+=1
    else:
      br=w.get('wr') or w['w'];br=br if br<100 else br/10;q=ST.get(i);k=q[1]+q[2] if q else max(1,min(4,round((br-.8)/3.3)))
      if not k or k*2.4>br:T['smal']+=1;continue
      b=min(3.5,max(2.6,(br-.7)/k));w['bn']=[k,round((k*b/2-b/2)*10)];T['breedte']+=1
    km[w['bn'][0]]+=L/1000
  print(st or 'groningen',dict(T),{k:round(v,1) for k,v in km.items()})
  if len(sys.argv)>1:open(S+st+'net.bin','wb').write(gzip.compress(json.dumps(J,separators=(',',':'),ensure_ascii=False).encode(),9))
