# Hoogte van rijkswegen uit de geografische areaalregistratie van Rijkswaterstaat over het AHN heen leggen (h_D en h_S).
# Nodig omdat het AHN hier en daar tijdens de bouw is gevlogen. Draaien na hoogte.laad(), voor z.py.
import json,sys,os,numpy as np,cv2,mapbox_earcut as ec,collections as C
from scipy.interpolate import LinearNDInterpolator
from hoogte import laad,lees,mm
from gebied import X0,X1,Y0,Y1,OX,OY
st=sys.argv[1];G='/tmp/kijk/gar/'+st+'_'
D,B=laad();S=mm('S') if os.path.exists('h_S.npy') else lees('dsm','S')
W_,H_=X1-X0,Y1-Y0
def ringen(g):
  for p in (g['coordinates'] if g['type']=='MultiPolygon' else [g['coordinates']]):
    R=[np.array(r,float)[:-1] for r in p];R=[r-[OX,OY,0] for r in R if len(r)>2]
    if R:yield R
def teken(A,V,F): # driehoeken met hoogte in een raster van 1 m
  for t in F:
    q=V[t];x0,y0=np.floor(q[:,:2].min(0)).astype(int)-1;x1,y1=np.ceil(q[:,:2].max(0)).astype(int)+1
    x0,x1=max(X0,x0),min(X1-1,x1);y0,y1=max(Y0+1,y0),min(Y1-1,y1)
    if x1<=x0 or y1<=y0:continue
    a,b,c=q;d=(b[0]-a[0])*(c[1]-a[1])-(c[0]-a[0])*(b[1]-a[1])
    if abs(d)<1e-4:continue
    X,Y=np.meshgrid(np.arange(x0,x1)+.5,np.arange(y0,y1)+.5);u=((X-a[0])*(c[1]-a[1])-(c[0]-a[0])*(Y-a[1]))/d;v=((b[0]-a[0])*(Y-a[1])-(X-a[0])*(b[1]-a[1]))/d;e=.02
    m=(u>=-e)&(v>=-e)&(u+v<=1+e)
    if not m.any():continue
    z=a[2]+u*(b[2]-a[2])+v*(c[2]-a[2]);iy=(Y1-Y-.5).astype(int)[m];ix=(X-X0-.5).astype(int)[m];A[iy,ix]=z[m]
gr=np.full((H_,W_),np.nan,np.float32);dk=np.full((H_,W_),np.nan,np.float32);ond=np.full((H_,W_),np.nan,np.float32);pt=[];n=C.Counter()
# alleen vlakken waarvan de inwinning of aanleg recent is: daar kan het AHN verouderd zijn
for a,g in json.load(open(G+'verharding_vlak.json')):
  if not g:continue
  jaar=max(str(a.get(k,''))[:4] if str(a.get(k,''))[:4] not in('7777','9999') else '' for k in('datum_mutatie','datum_inwinning','datumaanleg'));niv=a.get('niveau') or 'Maaiveld'
  for R in ringen(g):
    V=np.vstack(R)
    if V[:,2].min()<-12 or V[:,2].max()>40:n['z raar']+=1;continue
    if (V[:,2]==0).all():continue
    F=ec.triangulate_float64(V[:,:2],np.cumsum([len(r) for r in R]).astype(np.uint32)).reshape(-1,3)
    if 'Min' in niv:teken(ond,V,F);n['onder',jaar]+=1
    elif niv=='Maaiveld' and a.get('opkunstwerk')!='ja':teken(gr,V,F);n['grond',jaar]+=1;pt.append(V)
    else:teken(dk,V,F);n['dek',jaar]+=1
for f in('breuklijn','markering_lijn','geleideconstructie'):
  for a,g in json.load(open(G+f+'.json')):
    if not g or (a.get('niveau') or 'Maaiveld')!='Maaiveld':continue
    for r in (g['coordinates'] if g['type'][0]=='M' else [g['coordinates']]):
      if r and len(r[0])>2:
        r=np.array(r,float);r=r[(r[:,2]>-12)&(r[:,2]<40)&(r[:,2]!=0)]-[OX,OY,0]
        if f=='breuklijn':pt.append(r)
m=np.isfinite(ond)&~np.isfinite(gr);gr[m]=np.where(np.isfinite(dk[m]),dk[m],ond[m]);print('onder dek',int((m&np.isfinite(dk)).sum()),'open',int((m&~np.isfinite(dk)).sum()))
print({k:sum(v for q,v in n.items() if q[0]==k) for k in('grond','dek','onder')})
v=gr-np.array(D);ok=np.isfinite(v);q=np.abs(v[ok]);print('grond',ok.sum(),'m2; verschil met AHN mediaan',np.median(q).round(3),'p90',np.percentile(q,90).round(2),'p99',np.percentile(q,99).round(2),'>.5m:',(q>.5).sum())
if '--toon' in sys.argv:
  m=(ok&(np.abs(np.nan_to_num(v))>.5)).astype(np.uint8);k,l,s,c=cv2.connectedComponentsWithStats(cv2.dilate(m,np.ones((41,41),np.uint8)))
  for i in sorted(range(1,k),key=lambda i:-(m[l==i].sum()))[:14]:
    u=v[(l==i)&(m>0)];print([round(c[i][0]+X0),round(Y1-c[i][1])],m[l==i].sum(),'m2',np.percentile(u,[5,50,95]).round(1))
  sys.exit()
# waar het verschil groot is, ook de berm ertussen vervangen door een vlak door de gemeten punten
gm=cv2.dilate((ok&(np.abs(np.nan_to_num(v))>.45)).astype(np.uint8),cv2.getStructuringElement(2,(51,51)))
P=np.vstack(pt);D=np.array(D);N=D.copy();N[ok]=gr[ok];k,l,s,_=cv2.connectedComponentsWithStats(gm);t=0
for i in range(1,k):
  x,y,w,h=s[i][:4];sl=(slice(y,y+h),slice(x,x+w));mk=(l[sl]==i)&~ok[sl]
  if not mk.any():continue
  q=P[(P[:,0]>x+X0-30)&(P[:,0]<x+w+X0+30)&(P[:,1]>Y1-y-h-30)&(P[:,1]<Y1-y+30)]
  if len(q)<9:continue
  j,ii=np.where(mk);jit=q[:,:2]+np.random.RandomState(1).uniform(-1e-3,1e-3,(len(q),2));z=LinearNDInterpolator(jit,q[:,2])(ii+x+X0+.5,Y1-(j+y)-.5)
  # het AHN blijft gelden als het maar weinig afwijkt van het vlak
  o=D[sl][j,ii];z=np.where(np.isfinite(z)&((np.abs(o-z)>.8)|~np.isfinite(o)),z,o);N[sl][j,ii]=z;t+=int((np.abs(np.nan_to_num(o,nan=99)-z)>.1).sum())
print('berm vervangen',t,'m2')
o=mm('D','r+') if False else np.lib.format.open_memmap('h_D.npy',mode='r+');o[:]=N;o.flush()
Sx=np.array(S);m=np.isfinite(dk);Sx[m]=dk[m];Sx[ok&~m]=gr[ok&~m];o=np.lib.format.open_memmap('h_S.npy',mode='r+');o[:]=Sx;o.flush();print('dek',m.sum(),'m2')
