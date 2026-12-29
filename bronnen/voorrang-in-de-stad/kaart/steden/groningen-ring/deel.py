# deel.py <bron> <doel> <x0> <x1> <y0> <y1> (kern-eenheden van 500 m, tot en met) : werkmap voor blok3 met alleen dit stuk van de rasters (float32)
import sys,os,re,json,pickle,numpy as np
from shapely.geometry import box
B,D=map(os.path.abspath,sys.argv[1:3]);i0,i1,j0,j1=map(int,sys.argv[3:7]);sys.path.insert(0,B);os.chdir(B)
import gebied as g;from hoogte import mm
x0,x1,y0,y1=max(g.X0,-2000+i0*500-600),min(g.X1,-2000+(i1+1)*500+600),max(g.Y0,-2000+j0*500-600),min(g.Y1,-2000+(j1+1)*500+600)
os.makedirs(D+'/app2/blok',exist_ok=True)
for f in('stad','osm','net.json'):
  if not os.path.lexists(f'{D}/{f}'):os.symlink(f'{B}/{f}',f'{D}/{f}')
for f in('net.py','blok3.py','bordcode.py','gaten.py'):open(f'{D}/{f}','w').write(open(f'{B}/{f}').read())
s=open('gebied.py').read();open(D+'/gebied.py','w').write(re.sub(r"X0,X1,Y0,Y1=.*",f"X0,X1,Y0,Y1={x0},{x1},{y0},{y1}",s))
open(D+'/hoogte.py','w').write(open('/home/claude/proef/hoogte.py').read())
for n in('G','B','Hd','Hs','M'):
  A=mm(n);np.save(f'{D}/h_{n}.npy',np.array(A[g.Y1-y1:g.Y1-y0,x0-g.X0:x1-g.X0],np.uint8 if n=='M' else np.float32))
b=box(x0,y0,x1,y1)
from net import bgt
O=[q for q in bgt() if q[2].intersects(b)];pickle.dump(O,open(D+'/bgt.pkl','wb'))
W=[w for w in pickle.load(open('wegz.pkl','rb')) if any(x0<=x<=x1 and y0<=y<=y1 for x,y in w['P'])];pickle.dump(W,open(D+'/wegz.pkl','wb'))
Z=[(p,h) for p,h in (pickle.load(open('waterz.pkl','rb')) if os.path.exists('waterz.pkl') else []) if p.intersects(b)];pickle.dump(Z,open(D+'/waterz.pkl','wb'));print(D,(x0,x1,y0,y1),'vlakken',len(O),'wegen',len(W),'water',len(Z))
