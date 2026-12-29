# kruishoogte.py <net.json|net.bin>: kruisende wegen zonder gedeeld kruispunt, met te weinig ruimte ertussen
import sys,json,gzip,collections as C
from shapely.geometry import LineString;from shapely.strtree import STRtree
f=sys.argv[1];D=json.load(gzip.open(f) if f.endswith('bin') else open(f));W=D['wegen'];L=[LineString([(w['p'][i]/10,w['p'][i+1]/10) for i in range(0,len(w['p']),2)]) for w in W];T=STRtree(L)
def z(i,p):
  w=W[i]
  if not w.get('zz'):return 0
  q=w['p'];k=min(range(len(q)//2),key=lambda k:(q[2*k]/10-p.x)**2+(q[2*k+1]/10-p.y)**2);return w['zz'][k]/10
n=C.Counter();R=[]
A,B=T.query(L,predicate='crosses')
for i,j in zip(A,B):
  if i>=j or {W[i]['a'],W[i]['b']}&{W[j]['a'],W[j]['b']}:continue
  p=L[i].intersection(L[j]).representative_point();d=abs(z(i,p)-z(j,p));k='gelijk' if d<1 else 'krap' if d<2.6 else 'goed';n[k]+=1
  if k!='goed':R.append((k,round(d,1),W[i]['n'],W[i]['t'],W[j]['n'],W[j]['t'],round(p.x),round(p.y),int(i),int(j)))
print(f,dict(n));json.dump(R,open(sys.argv[2],'w')) if len(sys.argv)>2 else 0
