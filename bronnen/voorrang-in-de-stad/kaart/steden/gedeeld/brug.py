# Bruggen boven het vaarwater: elk stuk hartlijn dat onder een BGT-vlak ligt dat geen water is. Schrijft 'br' (meters langs de lijn) in water.bin.
import pickle,gzip,json,sys
import numpy as np
from shapely import STRtree,points
m,uit,schrijf=sys.argv[1],sys.argv[2],len(sys.argv)>3
B=pickle.load(open(m+'/bgt.pkl','rb'));P=[b[2] for b in B if 'water' not in b[0]];S=[b[0] for b in B if 'water' not in b[0]];T=STRtree(P)
f=uit+'water.bin';b=open(f,'rb').read();gz=b[:2]==b'\x1f\x8b';d=json.loads(gzip.decompress(b) if gz else b);import collections as C;c=C.Counter();tot=0;vrij=[]
for w in d['wegen']:
  p=np.array(w['p']).reshape(-1,2)/10;l=np.r_[0,np.cumsum(np.hypot(*np.diff(p,axis=0).T))];s=np.arange(0,l[-1],1.);q=np.c_[np.interp(s,l,p[:,0]),np.interp(s,l,p[:,1])];I=T.query(points(q),predicate='within')
  for i in I[1]:c[S[i]]+=1
  o=sorted(set(I[0].tolist()));br=[]
  for x in o:
    if br and x-br[-1][1]<=3:br[-1][1]=x
    else:br.append([x,x])
  w['br']=[v for r in br for v in r];tot+=len(br);g=[0]+w['br']+[int(l[-1])]
  if w['w']>=18:
    for a,z in zip(g[::2],g[1::2]):
      if z-a>=110:vrij.append((z-a,str(w['n']),w['w']))
vrij.sort(key=lambda x:-x[0]);print(m,'bruggen',tot,c.most_common(6));print(len(vrij),round(sum(v[0] for v in vrij)),vrij[:16])
if schrijf:
  o=json.dumps(d,separators=(',',':'),ensure_ascii=False).encode();open(f,'wb').write(gzip.compress(o,9,mtime=0) if gz else o);print(len(b),'->',len(open(f,'rb').read()))
