import struct,json,gzip,numpy as np,glob,collections,sys,os,random,zlib,cv2
def lees(f):
  b=open(f,'rb').read();n,m=struct.unpack('<II',b[:8]);r=gzip.decompress(b[8:8+n]);k=struct.unpack('<I',r[:4])[0];h=json.loads(r[4:4+k].rstrip(b'\0'));return h,r,(4+k+3)//4*4,b[8+n:8+n+m]
# (sleutel, volgnummer) -> type, stap
def vorm(k,i,v):
  I,U,L='<i2','<u2','<u4'
  if k in('v','dk'):return [(I,2),(L if v[2] else U,3),None,(I,1)][i]
  if k=='wat':return [(I,2),(L if v[2] else U,3),None,(I,1)][i]
  if k in('gr','pla'):return [(I,3),(U,3)][i]
  if k in('gevel','muur'):return [(I,3),(I,1),('u1',1)][i]
  return {'dak':(I,3),'rand':(I,4),'rz':(I,2),'rail':(I,6),'ker':(I,7),'tun':(I,8),'kade':(I,9),'bomen':(I,5),'lamp':(I,2),'pk':(I,3)}.get(k,(I,1))
def delta(a,s):
  a=a.astype(np.int64);d=a.copy();d[s:]=a[s:]-a[:-s];return d
def codeer(a,t,s,hw=False):
  n=np.dtype(t).itemsize;raw=a.astype(t).tobytes();best=(len(zlib.compress(raw,6)),raw,0,0)
  if n==1 or len(a)<8 and not hw:return best
  U={2:np.uint16,4:np.uint32}[n];W=[]
  if hw: # hoogste nummer tot nu toe min index: bijna altijd klein
    a=a.astype(np.int64);h=np.maximum.accumulate(np.r_[-1,a[:-1]]);W=[(9,h+1-a)];best=(1e9,)
  else:
    for st in {s,3*s,1}:
      if st<len(a):d=delta(a,st);W.append((st,((d<<1)^(d>>63))&((1<<8*n)-1)))
  for st,z in W:
    w=z.astype(U);p=w.view(np.uint8).reshape(-1,n).T
    for v,q in((3 if hw else 1,p.tobytes()),(2,np.concatenate([w.reshape(-1,s)[:,c].copy().view(np.uint8).reshape(-1,n).T.ravel() for c in range(s)]).tobytes() if not hw and len(a)%s==0 and s>1 else None)):
      if q is None:continue
      l=len(zlib.compress(q,6))
      if l<best[0]*.98:best=(l,q,st,v)
  return best
def hernummer(V,I):
  """punten op volgorde van eerste gebruik; V = lijst arrays (n,k)"""
  u,eerst,inv=np.unique(I,return_index=True,return_inverse=True);o=np.argsort(eerst);r=np.empty(len(u),np.int64);r[o]=np.arange(len(u));return [v[u[o]] for v in V],r[inv]
def buren(I):
  """driehoeken op volgorde van aangrenzendheid, zodat gedeelde punten dicht bij elkaar staan"""
  T_=I.reshape(-1,3);n=len(T_)
  if n<3:return I
  E=collections.defaultdict(list)
  for t,(a,b,c) in enumerate(T_.tolist()):
    for x,y in((a,b),(b,c),(c,a)):E[(x,y) if x<y else (y,x)].append(t)
  seen=np.zeros(n,bool);out=[];L=T_.tolist()
  for s in range(n):
    if seen[s]:continue
    st=[s]
    while st:
      t=st.pop()
      if seen[t]:continue
      seen[t]=True;a,b,c=L[t]
      # draai zodat de gedeelde zijde voorop staat
      if out:
        p=out[-1]
        for q in((a,b,c),(b,c,a),(c,a,b)):
          if q[0] in p and q[1] in p:a,b,c=q;break
      out.append((a,b,c))
      for x,y in((a,b),(c,a),(b,c)):
        for u in E[(x,y) if x<y else (y,x)]:
          if not seen[u]:st.append(u)
  return np.array(out,np.int64).ravel()
T=collections.Counter();T0=collections.Counter();KZ=collections.Counter()
def herpak(f,uit=None,q=36,px=1024):
  h,r,o,j=lees(f);buf=[];off=0;lst=[]
  def schrijf(x,t,s,naam,hw=False):
    nonlocal off
    l,b,st,m=codeer(x,t,s,hw);T0[naam]+=len(zlib.compress(x.astype(t).tobytes(),6));T[naam]+=l;e=[off,len(x)]+([st,m,s] if m else []);b+=b'\0'*(-len(b)%4);buf.append(b);off+=len(b);return e
  def arr(a,k,i,v):
    t,s=vorm(k,i,v);return np.frombuffer(r,t,a[1],o+a[0]),t,s
  def vlak(k,v): # [punten, index, groot, hoogte?]
    P,_,_=arr(v[0],k,0,v);I,ti,_=arr(v[1],k,1,v);Z=arr(v[3],k,3,v)[0] if len(v)>3 else None
    (V),I=hernummer([P.reshape(-1,2)]+([Z.reshape(-1,1)] if Z is not None else []),buren(I.astype(np.int64)))
    u=[schrijf(V[0].ravel(),'<i2',2,k+'0'),schrijf(I,ti,3,k+'1',True),v[2]]
    if Z is not None:u.append(schrijf(V[1].ravel(),'<i2',1,k+'3'))
    return u
  def soep(k,v): # losse driehoeken: punten samenvoegen
    P=arr(v[0],k,0,v)[0].reshape(-1,3);u,inv=np.unique(P,axis=0,return_inverse=True);(V,),I=hernummer([u],inv.ravel());g=len(V)>65535;return [schrijf(V.ravel(),'<i2',3,k+'0'),schrijf(I,'<u4' if g else '<u2',3,k+'i',True),int(g)]
  for s in h['subs']:
    for k,v in list(s.items()):
      if k in('c','dun') or v is None:continue
      if k in('v','dk'):s[k]={n:vlak(k,w) for n,w in v.items()}
      elif k=='wat':s[k]=vlak(k,v)
      elif k in('gr','pla'):
        P=arr(v[0],k,0,v)[0].reshape(-1,3);I=arr(v[1],k,1,v)[0]
        (V,),I=hernummer([P],I.astype(np.int64));s[k]=[schrijf(V.ravel(),'<i2',3,k+'0'),schrijf(I,'<u2',3,k+'1',True)]
      elif k=='dak':s[k]=soep(k,v)
      elif k in('gevel','muur'):s[k]=soep(k,v)+[schrijf(arr(v[1],k,1,v)[0],'<i2',1,k+'u'),schrijf(arr(v[2],k,2,v)[0],'u1',1,k+'k')]
      else:x,t,st=arr(v,k,0,v);s[k]=schrijf(x,t,st,k)
  h['p']=2;hd=json.dumps(h,separators=(',',':')).encode();raw=struct.pack('<I',len(hd))+hd+b'\0'*(-(4+len(hd))%4)+b''.join(buf);gz=gzip.compress(raw,9)
  im=cv2.imdecode(np.frombuffer(j,np.uint8),1);w=cv2.imencode('.webp',cv2.resize(im,(px,px),interpolation=cv2.INTER_AREA),[cv2.IMWRITE_WEBP_QUALITY,q])[1].tobytes()
  if uit:open(uit,'wb').write(struct.pack('<II',len(gz),len(w))+gz+w)
  return len(gz),len(w),os.path.getsize(f)
def doe(a):
  return herpak(*a)
if __name__=='__main__':
  from multiprocessing import Pool
  bron,doel=sys.argv[1:3];os.makedirs(doel,exist_ok=True);L=[(bron+'/'+f,doel+'/'+f) for f in sorted(os.listdir(bron)) if not os.path.exists(doel+'/'+f)]
  with Pool(2) as p:R=np.array(p.map(doe,L,4),float)
  print(len(L),(R.sum(0)/1e6).round(1),'MB')
