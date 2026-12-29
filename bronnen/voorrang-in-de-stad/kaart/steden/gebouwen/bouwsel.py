# Bouwdoos voor herkenbare gebouwen. Alles in meters, x = oost, y = noord, z = hoogte boven het maaiveld, t.o.v. het midden van het gebouw.
import math,json,gzip,numpy as np,collections as C
import mapbox_earcut as ec
class Bouw:
  def __init__(s,naam,x,y,z=0,r=900):s.naam,s.x,s.y,s.z,s.r=naam,x,y,z,r;s.d=C.defaultdict(lambda:dict(p=[],u=[],c=[],k=[]));s.weg=[];s.autos=[]
  def kl(s,m,k):
    D=s.d[m]['k']
    if k not in D:D.append(k)
    return D.index(k)
  def vlak(s,m,k,P,U=None,gat=()): # veelhoek in de ruimte, met gaten; U = richting (3d) waarlangs het patroon loopt
    R=[np.array(P,float)]+[np.array(g,float) for g in gat];r=R[0];n=np.cross(r,np.roll(r,-1,0)).sum(0);l=np.linalg.norm(n)
    if l<1e-6:return
    n/=l;h=np.array(U,float) if U is not None else np.array([-n[1],n[0],0.]);h=h if np.linalg.norm(h)>1e-3 else np.array([1.,0,0]);h/=np.linalg.norm(h);v=np.cross(n,h);v=v if v[2]>=0 else -v
    A=np.vstack(R);q=np.column_stack([A@h,A@v]);t=ec.triangulate_float64(q,np.cumsum([len(a) for a in R]).astype(np.uint32)).reshape(-1,3);D=s.d[m];c=s.kl(m,k);tr=A[t];f=(np.cross(tr[:,1]-tr[:,0],tr[:,2]-tr[:,0])@n)<0;t[f]=t[f][:,[0,2,1]]
    for a in t.ravel():D['p']+=[int(round(w*100)) for w in A[a]];D['u']+=[int(round(q[a][0]*100)),int(round(q[a][1]*100))]
    D['c']+=[c]*len(t)
  def doos(s,m,k,x,y,z,l,b,h,a=0,onder=False): # midden x,y; onderkant z; a = draaiing in graden
    c,q=math.cos(math.radians(a)),math.sin(math.radians(a));P=[(x+c*u-q*v,y+q*u+c*v) for u,v in((-l/2,-b/2),(l/2,-b/2),(l/2,b/2),(-l/2,b/2))];s.blok(m,k,P,z,z+h,onder)
  def blok(s,m,k,P,z0,z1,onder=False,dak=True): # recht blok op een plattegrond (tegen de klok in)
    P=s.ccw(P)
    for a,b in zip(P,P[1:]+P[:1]):s.vlak(m,k,[(*a,z0),(*b,z0),(*b,z1),(*a,z1)])
    if dak:s.vlak(m,k,[(*p,z1) for p in P])
    if onder:s.vlak(m,k,[(*p,z0) for p in P[::-1]])
  @staticmethod
  def ccw(P):P=[tuple(p[:2]) for p in P];return P if sum(a[0]*b[1]-a[1]*b[0] for a,b in zip(P,P[1:]+P[:1]))>0 else P[::-1]
  def spits(s,m,k,P,z0,top,z1): # piramide van een plattegrond naar een punt
    P=s.ccw(P)
    for a,b in zip(P,P[1:]+P[:1]):s.vlak(m,k,[(*a,z0),(*b,z0),(*top,z1)])
  def schuin(s,m,k,P,z0,Q,z1,dak=False): # tussen twee plattegronden met evenveel punten
    P,Q=s.ccw(P),s.ccw(Q)
    for i in range(len(P)):
      j=(i+1)%len(P);a,b,c,d=(*P[i],z0),(*P[j],z0),(*Q[j],z1),(*Q[i],z1);s.vlak(m,k,[a,b,c]);s.vlak(m,k,[a,c,d])
    if dak:s.vlak(m,k,[(*p,z1) for p in Q])
  @staticmethod
  def ring(x,y,r,n=16,a=0,ry=None):return [(x+r*math.cos(math.radians(a)+i*2*math.pi/n),y+(ry or r)*math.sin(math.radians(a)+i*2*math.pi/n)) for i in range(n)]
  # Muur met ramen en deuren: a,b = voet (van buiten gezien links en rechts), top = lijst (u,z) van links naar rechts, open = [(soort,u,z,breed,hoog,kleur)]
  def muur(s,k,a,b,top,open=(),z0=0,m='steen',kozijn='#f2f0ea',diep=.12):
    ax,ay=a;l=math.dist(a,b);tx,ty=(b[0]-ax)/l,(b[1]-ay)/l;nx,ny=ty,-tx;W=lambda u,z,d=0:(ax+tx*u+nx*d,ay+ty*u+ny*d,z)
    top=[(0,top),(l,top)] if isinstance(top,(int,float)) else top;G=[]
    for o in open:
      so,u,z,br,ho=o[:5];kl=o[5] if len(o)>5 else None;R=[(u,z),(u+br,z),(u+br,z+ho),(u,z+ho)]
      if so=='boog':n=8;R=[(u,z),(u+br,z)]+[(u+br/2+br/2*math.cos(i*math.pi/n),z+ho-br/2+br/2*math.sin(i*math.pi/n)) for i in range(n+1)]
      G.append([W(*q) for q in R])
      for i in range(len(R)):q,w=R[i],R[(i+1)%len(R)];s.vlak('verf',kozijn,[W(*q),W(*w),W(*w,-diep),W(*q,-diep)])
      if so in('raam','boog','raam1','roede'):
        s.vlak('glas',kl or '#2b3a44',[W(*q,-diep) for q in R]);e=.07;ho_=ho-(br/2 if so=='boog' else 0)
        for u0,u1,z_0,z_1 in [(u,u+e,z,z+ho_),(u+br-e,u+br,z,z+ho_),(u,u+br,z,z+e)]+([(u,u+br,z+ho-e,z+ho)] if so!='boog' else [])+([(u+br/2-e/2,u+br/2+e/2,z,z+ho)] if so in('raam','roede','boog') and br>.9 else [])+([(u,u+br,z+ho*q-.02,z+ho*q+.02) for q in(.33,.66)] if so=='roede' else []):s.vlak('verf',kozijn,[W(u0,z_0,-diep+.04),W(u1,z_0,-diep+.04),W(u1,z_1,-diep+.04),W(u0,z_1,-diep+.04)])
        s.vlak('verf','#8f8a82',[W(u-.05,z-.05,.05),W(u+br+.05,z-.05,.05),W(u+br+.05,z,.05),W(u-.05,z,.05)])
      elif so=='deur':
        s.vlak('verf',kl or '#22372f',[W(*q,-diep) for q in R]);s.vlak('glas','#39474f',[W(u+br*.25,z+ho*.55,-diep+.02),W(u+br*.75,z+ho*.55,-diep+.02),W(u+br*.75,z+ho*.88,-diep+.02),W(u+br*.25,z+ho*.88,-diep+.02)])
      elif so=='garage':
        s.vlak('hout',kl or '#e6e4de',[W(*q,-diep) for q in R],U=(tx,ty,0))
    s.vlak(m,k,[W(0,z0),W(l,z0)]+[W(*q) for q in reversed(top)],gat=G)
  def json(s):
    from shapely.geometry import Polygon
    from shapely.ops import unary_union
    g=unary_union([Polygon(p).buffer(.02) for p in s.weg]).buffer(.45,join_style=2);W=[[[round(a,2),round(b,2)] for a,b in q.exterior.coords[:-1]] for q in getattr(g,'geoms',[g])] # iets ruimer, zodat ook de muren op de rand wegvallen
    return dict(naam=s.naam,x=s.x,y=s.y,z=s.z,r=s.r,weg=W,d={k:v for k,v in s.d.items() if v['p']},**(dict(autos=s.autos) if s.autos else {}))
def bewaar(L,f):
  b=gzip.compress(json.dumps([q.json() for q in L],separators=(',',':'),ensure_ascii=False).encode(),9);open(f,'wb').write(b);print(f[-30:],len(L),'gebouwen',len(b)//1000,'kB',sum(len(d['c']) for q in L for d in q.d.values()),'driehoeken')
