# Gebouw uit 3DBAG met eigen gevels: pand(B, stad, ids, ...). Plus torens, spitsen en molens uit losse vormen.
import math,sys,numpy as np
sys.path.insert(0,'/tmp/kijk')
from bouwsel import *
from pandbron import BR,blok
from shapely.geometry import Polygon,box
from shapely.ops import unary_union
O={'groningen':(233500,582500),'utrecht':(136500,455500),'amsterdam':(121500,487000)}
def zoek(st,i,x,y):
  bx,by=BR[st][:2]
  for a in(0,-1,1):
    for b in(0,-1,1):
      for k,v in blok(st,int((x-bx)//500)+a,int((y-by)//500)+b).items():
        if k.endswith(i):return v
  raise KeyError(i)
def nieuw(st,naam,x,y,r=1200,z=0):ox,oy=O[st];B=Bouw(naam,x-ox,y-oy,z,r);B.st,B.rx,B.ry=st,x,y;return B
VENSTER=dict(vh=3.6,sill=1.,w=1.1,h=1.8,pitch=2.6,marge=.7,kozijn='#f1efe8',glas='#26333c',soort='recht',roede=1,z0=.4,ztop=.5,lmin=1.8)
def raamvorm(so,u,v,w,h):
  if so=='boog':n=6;return [(u,v),(u+w,v)]+[(u+w/2+w/2*math.cos(i*math.pi/n),v+h-w/2+w/2*math.sin(i*math.pi/n)) for i in range(n+1)]
  if so=='spits':
    q=min(w*.9,h*.5);n=3;R=[(u,v),(u+w,v)]
    for i in range(n+1):t=i/n;R.append((u+w-(w/2)*t**1.7,v+h-q+q*math.sin(t*math.pi/2)))
    for i in range(n-1,-1,-1):t=i/n;R.append((u+(w/2)*t**1.7,v+h-q+q*math.sin(t*math.pi/2)))
    return R
  return [(u,v),(u+w,v),(u+w,v+h),(u,v+h)]
def vensters(B,W,P,L,u0,v0,v1,s,zg):
  Q=P.buffer(-.18);
  if Q.is_empty:return
  if s['soort']=='geen':return
  from shapely.prepared import prep
  pq=prep(Q);fl=s.get('rijen') or [zg+s['z0']+k*s['vh']+s['sill'] for k in range(60)]
  for r,v in enumerate(fl):
    if isinstance(v,(tuple,list)):v,s_=zg+v[0],{**s,**v[1]}
    else:s_=s;v=v+(zg if s.get('rijen') else 0)
    w,h=s_['w'],s_['h']
    if v+h>v1-s['ztop'] or v<v0:continue
    if s_['soort']=='strook':
      n=1;a=[(u0+s_['marge'],L-2*s_['marge'])]
    else:
      n=int((L-2*s_['marge']+s_['pitch']-w)//s_['pitch']);a=[(u0+L/2+(i-(n-1)/2)*s_['pitch']-w/2,w) for i in range(n)]
    for u,w_ in a:
      if w_<.3 or not pq.contains(box(u,v,u+w_,v+h)):continue
      R=raamvorm(s_['soort'],u,v,w_,h);k=.09 if h>1 else .06;kz=s_['kozijn']
      if kz:B.vlak('verf',kz,[W(a_,b_,.03) for a_,b_ in raamvorm(s_['soort'],u-k,v-k,w_+2*k,h+2*k)])
      B.vlak('glas',s_['glas'],[W(a_,b_,.05) for a_,b_ in R])
      if s_['soort']=='strook':
        for i in range(1,int(w_/s_['pitch'])):x=u+w_*i/int(w_/s_['pitch']);B.vlak('verf',kz or '#c9ced1',[W(x-.05,v,.07),W(x+.05,v,.07),W(x+.05,v+h,.07),W(x-.05,v+h,.07)])
      elif s_['roede']and kz:
        H=h-(w_*.5 if s_['soort']!='recht' else 0)
        for i in range(s_['roede']):x=u+w_*(i+1)/(s_['roede']+1);B.vlak('verf',kz,[W(x-.035,v,.07),W(x+.035,v,.07),W(x+.035,v+H,.07),W(x-.035,v+H,.07)])
        for i in range(s_.get('dwars',1)):y=v+H*((.62,) if s_.get('dwars',1)==1 else [(q+1)/(s_['dwars']+1) for q in range(s_['dwars'])])[i];B.vlak('verf',kz,[W(u,y-.035,.07),W(u+w_,y-.035,.07),W(u+w_,y+.035,.07),W(u,y+.035,.07)])
def pand(B,ids,muur=('steen','#b06a4c'),dak=('pan','#7a4a3a'),plat=('verf','#8b8d8e'),raam=None,lijst=None,zones=None,z0=None,gevel=None,tot=None,weg=True,zmin=None,ruit=None):
  """muur: (materiaal,kleur) of lijst [(tot hoogte,(m,k)),...]; raam: aanpassingen op VENSTER of lijst [(tot hoogte,raam)]; gevel(nx,ny,mx,my,h)->dict of None voor een andere gevel; tot: alles boven deze hoogte weglaten"""
  for i in([ids] if isinstance(ids,str) else ids):
    A,G,V=zoek(B.st,i,B.rx,B.ry);zg=z0 if z0 is not None else (A.get('b3_h_maaiveld') or 0);F=[]
    for t,R in G:
      R=[np.array([(p[0]-B.rx,p[1]-B.ry,p[2]-zg) for p in r]) for r in R];r=R[0]
      if len(r)<3:continue
      n=np.cross(r-r[0],np.roll(r-r[0],-1,0)).sum(0);l=np.linalg.norm(n)
      if l<1e-4:continue
      n=n/l
      if t=='GroundSurface':
        q=Polygon([p[:2] for p in r]);q=q if q.is_valid else q.buffer(0);F.append(q);continue
      if zmin is not None and r[:,2].max()<zmin+.05:continue
      if abs(n[2])<.12: # muur
        h=np.array([-n[1],n[0]]);h=h/np.linalg.norm(h);c=r[0][:2];nn=np.array([n[0],n[1]])/math.hypot(n[0],n[1]);u=lambda p:float((p[:2]-c)@h);W=lambda a,b,d=0.:(c[0]+h[0]*a+nn[0]*d,c[1]+h[1]*a+nn[1]*d,b)
        P=Polygon([(u(p),p[2]) for p in r],[[(u(p),p[2]) for p in q] for q in R[1:]]);P=P if P.is_valid else P.buffer(0)
        P=P.intersection(box(-1e4,-.3 if zmin is None else zmin,1e4,tot or 1e4))
        if P.is_empty or P.area<.05:continue
        m_=r.mean(0);o=(gevel(nn[0],nn[1],m_[0],m_[1],r[:,2].max()) if gevel else None) or {};mu=o.get('muur',muur);ra=o.get('raam',raam)
        mu=[(1e4,mu)] if isinstance(mu[0],str) else mu;b=-1e4
        for top,(m,k) in mu:
          for q in polys_(P.intersection(box(-1e5,b,1e5,top))):B.vlak(m,k,[W(*p) for p in q.exterior.coords[:-1]],gat=[[W(*p) for p in g.coords[:-1]] for g in q.interiors])
          b=top
        if ra is not None:
          b=-1e4
          for top,s in ([(1e4,ra)] if isinstance(ra,dict) else ra):
            for q in polys_(P.intersection(box(-1e5,b,1e5,top))):
              x0,y0,x1,y1=q.bounds;S={**VENSTER,**s}
              if x1-x0>=S['lmin']:vensters(B,W,q,x1-x0,x0,y0,y1,S,0)
            b=top
        ly=o.get('lijst',lijst)
        if ly:
          for hz,dk,kl in ly:
            for q in polys_(P.intersection(box(-1e5,hz,1e5,hz+dk))):
              x0,y0,x1,y1=q.bounds
              if x1-x0>.8 and y1-y0>dk*.7:B.vlak('verf',kl,[W(x0,y0,.12),W(x1,y0,.12),W(x1,y1,.12),W(x0,y1,.12)]);B.vlak('verf',kl,[W(x0,y1,0),W(x0,y1,.12),W(x1,y1,.12),W(x1,y1,0)])
      else:
        if tot and r[:,2].min()>tot-.2:continue
        m,k=(plat if n[2]>.985 else dak);k=k(r.mean(0)) if callable(k) else k;B.vlak(m,k,r,gat=R[1:],U=None if n[2]>.985 else (-n[1],n[0],0))
    if weg:
      for q in polys_(unary_union([f.buffer(.02) for f in F]).simplify(.15)):B.weg.append([(a+B.x,b+B.y) for a,b in q.exterior.coords[:-1]])
def polys_(g):return [q for q in getattr(g,'geoms',[g]) if q.geom_type=='Polygon' and q.area>.03] if not g.is_empty else []
def hoek(B,i): # draaiing (graden) van de langste zijde en het midden, lengte en breedte van een pand
  A,G,V=zoek(B.st,i,B.rx,B.ry);from shapely.geometry import MultiPoint
  m=MultiPoint([(a-B.rx,b-B.ry) for a,b in V]).minimum_rotated_rectangle;c=list(m.exterior.coords);a,b=(c[0],c[1]),(c[1],c[2]);la,lb=math.dist(*a),math.dist(*b);l=a if la>=lb else b
  return math.degrees(math.atan2(l[1][1]-l[0][1],l[1][0]-l[0][0])),(m.centroid.x,m.centroid.y),max(la,lb),min(la,lb)
def nhoek(x,y,r,n,a):return Bouw.ring(x,y,r/math.cos(math.pi/n),n,a+180/n) # r = halve breedte tussen twee vlakken
def trap(B,x,y,n,a,D):
  """Toren in lagen. D: dicts z0,z1,r(,r1),k,m(,open=(soort,w,h,aantal,sill,glas),lijst=(dik,uit,kleur),hek=(h,kleur),pin=(h,kleur))"""
  for d in D:
    n_=d.get('n',n);P=nhoek(x,y,d['r'],n_,a);m,k=d.get('m','steen'),d['k']
    if 'r1' in d:
      if d['r1']<.06:B.spits(m,k,P,d['z0'],(x,y),d['z1'])
      else:B.schuin(m,k,P,d['z0'],nhoek(x,y,d['r1'],n_,a),d['z1'],True)
    else:B.blok(m,k,P,d['z0'],d['z1'])
    if 'open' in d:
      so,w,h,c,si,gl=d['open'];P=B.ccw(P);r_=d['r']
      for p,q in zip(P,P[1:]+P[:1]):
        L=math.dist(p,q);tx,ty=(q[0]-p[0])/L,(q[1]-p[1])/L;W=lambda u,v,e=0.:(p[0]+tx*u+ty*e,p[1]+ty*u-tx*e,v)
        for i in range(c):
          u=L*(i+1)/(c+1)-w/2 if c>1 else L/2-w/2;R=raamvorm(so,u,d['z0']+si,w,h);B.vlak('verf',d.get('kader','#d9d2c2'),[W(s,t,.03) for s,t in raamvorm(so,u-.18,d['z0']+si-.15,w+.36,h+.33)]);B.vlak('verf',gl,[W(s,t,.07) for s,t in R])
          if d.get('galm') :
            for g in range(1,int(h/.8)):B.vlak('verf','#6d6457',[W(u+.08,d['z0']+si+g*.7,.1),W(u+w-.08,d['z0']+si+g*.7,.1),W(u+w-.08,d['z0']+si+g*.7+.16,.1),W(u+.08,d['z0']+si+g*.7+.16,.1)])
    if 'lijst' in d:dk,ui,kl=d['lijst'];B.blok('verf',kl,nhoek(x,y,d.get('r1',d['r'])+ui,n_,a),d['z1']-dk,d['z1'],True)
    if 'hek' in d:
      hh,kl=d['hek'];P=B.ccw(nhoek(x,y,d['r']+d.get('lijst',(0,0,0))[1]-.1,n_,a))
      for p,q in zip(P,P[1:]+P[:1]):
        L=math.dist(p,q);c=max(2,int(L/.7));e=lambda t:(p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t);B.vlak('verf',kl,[(*p,d['z1']+hh-.18),(*q,d['z1']+hh-.18),(*q,d['z1']+hh),(*p,d['z1']+hh)])
        for i in range(c+1):t=i/c;w=.11/L;s0,s1=e(max(0,t-w)),e(min(1,t+w));B.vlak('verf',kl,[(*s0,d['z1']),(*s1,d['z1']),(*s1,d['z1']+hh),(*s0,d['z1']+hh)])
    if 'pin' in d:h,kl=d['pin'];B.doos('metaal',kl,x,y,d['z1']-.2,.14,.14,h,a);B.doos('metaal',kl,x,y,d['z1']+h*.55,.9,.1,.12,a)
def klok(B,x,y,r,a,z,d=2.6,kl='#1c2230',wz='#e3b64a',n=4):
  P=B.ccw(nhoek(x,y,r,n,a))
  for p,q in zip(P,P[1:]+P[:1]):
    L=math.dist(p,q);tx,ty=(q[0]-p[0])/L,(q[1]-p[1])/L;W=lambda u,v,e:(p[0]+tx*(L/2+u)+ty*e,p[1]+ty*(L/2+u)-tx*e,z+v);C=[(d/2*math.cos(i*math.pi/10),d/2*math.sin(i*math.pi/10)) for i in range(20)]
    B.vlak('verf',wz,[W(u*1.08,v*1.08,.12) for u,v in C]);B.vlak('verf',kl,[W(u,v,.15) for u,v in C])
    for i in range(12):t=i*math.pi/6;c,s=math.cos(t),math.sin(t);e=.05*d/2.6;B.vlak('verf',wz,[W(c*d*.36-s*e,s*d*.36+c*e,.17),W(c*d*.36+s*e,s*d*.36-c*e,.17),W(c*d*.46+s*e,s*d*.46-c*e,.17),W(c*d*.46-s*e,s*d*.46+c*e,.17)])
    for t,l in((1.2,.4),(2.75,.27)):c,s=math.cos(t),math.sin(t);e=.07*d/2.6;B.vlak('verf',wz,[W(-s*e,c*e,.19),W(s*e,-c*e,.19),W(c*d*l+s*e,s*d*l-c*e,.19),W(c*d*l-s*e,s*d*l+c*e,.19)])
def molen(B,x,y,a,voet,stel,romp,kap,vlucht,kl=('#8a4a35','#6b5a3e','#3c3a30'),stenen=False):
  """voet = halve breedte onder, stel = hoogte stelling, romp = hoogte onderkant kap, kap = hoogte kap, vlucht in m, a = richting van de wieken"""
  k1,k2,k3=kl;f=lambda z:voet*(1-.42*z/romp);R=lambda z:nhoek(x,y,f(z),8 if not stenen else 16,0)
  if stel:B.schuin('steen',k1,R(0),0,R(stel),stel);B.schuin('steen' if stenen else 'pan',k1 if stenen else k2,R(stel),stel,R(romp),romp,True);B.blok('hout','#7b6a4d',nhoek(x,y,f(stel)+2.6,8,0),stel,stel+.2,True)
  else:B.schuin('steen' if stenen else 'pan',k1 if stenen else k2,R(0),0,R(romp),romp,True)
  if stel:
    P=nhoek(x,y,f(stel)+2.55,8,0)
    for p,q in zip(P,P[1:]+P[:1]):
      for h in(.55,1.05):B.vlak('verf','#e9e4d6',[(*p,stel+h),(*q,stel+h),(*q,stel+h+.1),(*p,stel+h+.1)])
      B.doos('verf','#e9e4d6',p[0],p[1],stel,.12,.12,1.2)
  g=f(romp);c,s=math.cos(math.radians(a)),math.sin(math.radians(a));T=lambda u,v:(x+c*u-s*v,y+s*u+c*v);K=[(T(g*1.15,-g*.8),T(g*1.15,g*.8)),(T(-g*1.25,-g*.9),T(-g*1.25,g*.9))]
  (p,q),(o,r)=K;t1,t2=T(g*1.05,0),T(-g*1.1,0);z=romp;zt=romp+kap
  for F in([(*o,z),(*p,z),(*t1,zt),(*t2,zt*1-.4)],[(*q,z),(*r,z),(*t2,zt-.4),(*t1,zt)]):B.vlak('pan',k3,F)
  B.vlak('verf','#2f5a43',[(*p,z),(*q,z),(*t1,zt)]);B.vlak('pan',k3,[(*r,z),(*o,z),(*t2,zt-.4)])
  ax=T(g*1.15+.9,0);za=romp+kap*.45;B.doos('verf','#7a2a22',*T(g*1.15+.3,0),za-.35,1.8,.6,.7,a)
  for i in range(4):
    t=math.radians(22+90*i);du,dz=math.cos(t),math.sin(t);H=vlucht/2;w=2.1;E=lambda l,b,d=0:(ax[0]-s*(du*l-dz*b)+c*d,ax[1]+c*(du*l-dz*b)+s*d,za+dz*l+du*b)
    B.vlak('verf','#5b2f22',[E(0,-.16),E(H,-.12),E(H,.12),E(0,.16)])
    for l in np.arange(H*.16,H,.55):B.vlak('verf','#8c7a5a',[E(l,0,.03),E(l+.07,0,.03),E(l+.07,w,.03),E(l,w,.03)])
    for b in(w*.33,w*.66,w):B.vlak('verf','#8c7a5a',[E(H*.16,b-.04,.04),E(H,b-.04,.04),E(H,b+.04,.04),E(H*.16,b+.04,.04)])
