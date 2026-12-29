# droog.py <kaartmap> [schrijf]: bomen in het water tellen en naar de dichtstbijzijnde oever zetten (of weghalen als ze midden in het water staan)
import sys,os,struct,gzip,json,math,numpy as np
from multiprocessing import Pool
from shapely.geometry import Polygon,Point
from shapely import polygons,area
from shapely.ops import unary_union
from shapely.strtree import STRtree
D=sys.argv[1];SCH=len(sys.argv)>2
def lees(raw,off,e,b,teken=False):
  o,n,st,m,s=(list(e)+[0,0,1])[:5] if len(e)>2 else (e[0],e[1],0,0,1);T={(1,0):'u1',(2,0):'<u2',(2,1):'<i2',(4,0):'<u4'}[(b,int(teken))]
  if not m:return np.frombuffer(raw,T,n,off+o).astype(np.int64)
  p=np.frombuffer(raw,np.uint8,n*b,off+o).astype(np.int64);w=np.zeros(n,np.int64)
  if m==2:
    p=p.reshape(s,b,n//s);v=sum(p[:,l]<<(8*l) for l in range(b));w=v.T.ravel()
  else:
    p=p.reshape(b,n);w=sum(p[l]<<(8*l) for l in range(b))
  if m==3:
    r=np.empty(n,np.int64);h=0
    for i,x in enumerate(w.tolist()):
      r[i]=h-x
      if x==0:h+=1
    return r
  d=np.where(w&1,-((w+1)>>1),w>>1);r=np.empty(n,np.int64)
  for k in range(st):r[k::st]=np.cumsum(d[k::st])
  r&=(1<<8*b)-1
  return np.where(r>=1<<(8*b-1),r-(1<<8*b),r) if teken else r
def driehoek(raw,off,v,c):
  P=lees(raw,off,v[0],2,True).reshape(-1,2)/100+c;I=lees(raw,off,v[1],4 if v[2] else 2).reshape(-1,3)
  if not len(I):return []
  g=polygons(P[I]);return [p.buffer(.01) for p in g[area(g)>1e-4]]
def blok(d):
  n,m=struct.unpack('<II',d[:8]);raw=gzip.decompress(d[8:8+n]);k=struct.unpack('<I',raw[:4])[0];h=json.loads(raw[4:4+k].rstrip(b'\0'));off=(4+k+3)//4*4;tel=[0,0,0,0]
  W=[];
  for s in h['subs']:
    if s.get('wat'):W+=driehoek(raw,off,s['wat'],s['c'])
  A=[];nieuw=b'';body=raw[off:]
  WU=unary_union(W) if W else None;Wt=STRtree(W) if W else None
  for s in h['subs']:
    if not s.get('bomen'):continue
    B=lees(raw,off,s['bomen'],2,True).reshape(-1,5);bz=lees(raw,off,s['bz'],2,True) if s.get('bz') else None;tel[0]+=(B[:,2]>0).sum()
    if not W:continue
    B=B.copy();houd=np.ones(len(B),bool);dirty=False;weg=None
    for i in range(len(B)):
      if B[i,2]<=0:continue
      x,y=B[i,0]/100+s['c'][0],B[i,1]/100+s['c'][1];p=Point(x,y)
      if not len(Wt.query(p.buffer(.55),'intersects')):continue
      inw=WU.contains(p);r=WU.boundary;q=r.interpolate(r.project(p));l=p.distance(q);tel[1]+=inw
      if not inw and l>=.5:continue
      dirty=True
      if inw and l>6 or l<1e-6:houd[i]=False;tel[3]+=1;continue
      t=-1 if inw else 1;nx,ny=q.x+t*(x-q.x)/l*.9,q.y+t*(y-q.y)/l*.9;np_=Point(nx,ny)
      if weg is None:
        L=[]
        for n_,v in s.get('v',{}).items():
          if n_.startswith(('asfalt','fiets','spoor','klinkers')) or n_ in('weg',):L+=driehoek(raw,off,v,s['c'])
        weg=STRtree(L) if L else 0
      if WU.contains(np_) or weg and len(weg.query(np_,'intersects')):houd[i]=False;tel[3]+=1;continue
      B[i,0]=round((nx-s['c'][0])*100);B[i,1]=round((ny-s['c'][1])*100);tel[2]+=1
    if dirty:
      if not houd.any():houd[0]=True;B[0]=0
      for naam,a in(('bomen',B[houd].ravel()),)+((('bz',bz[houd]),) if bz is not None and len(bz)==len(B) else ()):
        b=a.astype('<i2').tobytes();b+=b'\0'*(-len(b)%4);s[naam]=[len(body)+len(nieuw),len(a)];nieuw+=b
  if not nieuw:return d,tel
  hd=json.dumps(h,separators=(',',':')).encode();gz=gzip.compress(struct.pack('<I',len(hd))+hd+b'\0'*(-(4+len(hd))%4)+body+nieuw,9)
  return struct.pack('<II',len(gz),m)+gz+d[8+n:8+n+m],tel
def tegel(f):
  d=open(f'{D}/{f}','rb').read();n=struct.unpack('<I',d[:4])[0];o=4+12*n;h=struct.pack('<I',n);B=b'';T=np.zeros(4,int)
  for q in range(n):
    i,j,a,l=struct.unpack('<hhII',d[4+12*q:16+12*q]);b,t=blok(d[a:a+l]);T+=t;h+=struct.pack('<hhII',i,j,o+len(B),len(b));B+=b;B+=b'\0'*(-len(B)%4)
  if SCH and T[2]+T[3]:open(f'{D}/{f}','wb').write(h+B)
  return f,T
if __name__=='__main__':
  L=sorted(os.listdir(D));L=L if SCH or len(sys.argv)<3 else L
  with Pool(3) as p:R=p.map(tegel,L,2)
  S=sum(t for _,t in R);print(D[-20:],'bomen',S[0],'in het water',S[1],'verzet',S[2],'weggehaald',S[3],'tegels',sum(t[2]+t[3]>0 for _,t in R))
