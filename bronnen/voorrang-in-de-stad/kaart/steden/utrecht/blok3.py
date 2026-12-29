import collections as CC,json,glob,math,gzip,struct,os,sys,cv2,pickle,numpy as np,mapbox_earcut as ec
from multiprocessing import Pool
from shapely.geometry import box,Polygon,Point,LineString
from shapely.ops import unary_union
from shapely.strtree import STRtree
from shapely.prepared import prep
from net import bgt,polys,OX,OY
from gebied import X0 as XM,X1,Y0 as YO,Y1 as YM,VAK
from hoogte import mm
WW,HH=X1-XM,YM-YO
X0,Y0,S=134000,453000,500
HG={'tot 6 m.':4.5,'6 tot 9 m.':7.5,'9 tot 12 m.':10.5,'12 tot 15 m.':13.5,'15 tot 18 m.':16.5,'18 tot 24 m.':20,'24 m. en hoger':25}
def init():
  global GG,MM,BB,WZ,DP,DT,NI,NIT
  GG,MM,BB=mm('G'),mm('M'),mm('B');global HD;HD=mm('Hd');Hs_=mm('Hs');WZ=pickle.load(open('wegz.pkl','rb'))
  DP=[(x,y,z,s,w['w']) for w in WZ for (x,y),z,s in zip(w['P'],w['z'],w['so'])];DT={k:STRtree([Point(p[0],p[1]) if p[3]==k else Point(9e6,9e6) for p in DP]) for k in('dek','tunnel')}
  NI=[(k,h,g) for k,h,g in bgt() if h!=0];NIT=STRtree([g for _,_,g in NI])
  oprit_()
  global WZL,WZT;WZL=pickle.load(open('waterz.pkl','rb'));WZT=STRtree([p for p,_ in WZL])
  global RL,RLT,TF,TFT,GT
  RL=[];sn_=set()
  for f in glob.glob('stad/*_spoor_*.json'):
    for e in json.load(open(f))['features']:
      if e['id'] in sn_ or e['properties'].get('eind_registratie') or e['properties'].get('relatieve_hoogteligging') or e['geometry']['type']!='LineString':continue
      sn_.add(e['id']);RL.append(LineString([(x[0]-OX,x[1]-OY) for x in e['geometry']['coordinates']]))
  RLT=STRtree(RL)
  import cv2
  c_=[p for k,h,g in NI if h<0 for p in polys(g) if len(DT['tunnel'].query(p.buffer(3),predicate='intersects'))];GA=[]
  for w in WZ: # overdekte stukken zonder eigen tunnelvlak in de BGT: strook langs de weg
    so,P_=w['so'],w['P'];i=0
    while i<len(so):
      if so[i]!='tunnel':i+=1;continue
      j=i
      while j+1<len(so) and so[j+1]=='tunnel':j+=1
      a=[((P_[i][0]+P_[i-1][0])/2,(P_[i][1]+P_[i-1][1])/2)] if i>0 else [];b=[((P_[j][0]+P_[j+1][0])/2,(P_[j][1]+P_[j+1][1])/2)] if j+1<len(so) else [];Q=a+[tuple(q) for q in P_[i:j+1]]+b
      if len(Q)>1:
        g=LineString(Q)
        if g.length>1.5:GA.append(g.buffer(w['w']/2+3.2,cap_style=2))
      i=j+1
  TF=[p for p in polys(unary_union([p.buffer(5.5) for p in c_]+[p.buffer(5.5,join_style=2) for p in GA]).buffer(-5.45)) if p.area>12];TFT=STRtree(TF);global GAA;GAA=GA
  if not os.path.exists('h_GT.npy'):
    GP=[(x,y,z,w['w']) for w in WZ for i,((x,y),z,q) in enumerate(zip(w['P'],w['z'],w['so'])) if q in('grond','onder') and 'tunnel' not in w['so'][max(0,i-9):i+10]];GPT=STRtree([Point(g[:2]) for g in GP])
    o=mm('GT_','w');o[:]=Hs_
    for p in TF:
      a,b,c,d=p.bounds;i0,i1=max(0,int(a-XM)-9),min(WW,int(c-XM)+10);j0,j1=max(0,int(YM-d)-9),min(HH,int(YM-b)+10)
      if i1<=i0 or j1<=j0:continue
      mk=np.zeros((j1-j0,i1-i0),np.uint8);h_=np.array(Hs_[j0:j1,i0:i1])
      for q in TF:
        if q.bounds[0]<c+9 and q.bounds[2]>a-9 and q.bounds[1]<d+9 and q.bounds[3]>b-9:cv2.fillPoly(mk,[np.round([[x-XM-i0,YM-y-j0] for x,y in q.exterior.coords]).astype(np.int32)],1)
      g=np.where(mk>0,cv2.dilate(np.where(mk>0,h_,-20).astype(np.float32),np.ones((11,11),np.uint8)),h_);k5=np.ones((5,5),np.uint8);g=np.where(cv2.dilate(mk,k5)>0,np.maximum(g,cv2.dilate(np.where(mk>0,g,-20).astype(np.float32),k5)),g);o[j0:j1,i0:i1]=np.maximum(o[j0:j1,i0:i1],g)
    for p in TF:
      a,b,c,d=p.bounds;i0,i1=max(0,int(a-XM)-9),min(WW,int(c-XM)+10);j0,j1=max(0,int(YM-d)-9),min(HH,int(YM-b)+10)
      if i1<=i0 or j1<=j0:continue
      q=p.buffer(3);R_=[]
      for t in GPT.query(q,predicate='intersects'):R_.append(GP[t])
      if not R_:continue
      h_=np.array(o[j0:j1,i0:i1]);me=float(np.median([r[2] for r in R_]));mk=np.zeros(h_.shape,np.uint8);cv2.fillPoly(mk,[np.round([[x-XM-i0,YM-y-j0] for x,y in p.exterior.coords]).astype(np.int32)],1);h_[(mk>0)&(h_<me-1.5)]=me
      for x,y,z,w in sorted(R_,key=lambda r:r[2]):cv2.circle(h_,(int(x-XM)-i0,int(YM-y)-j0),max(1,int(round(w/2+1))),float(z),-1)
      o[j0:j1,i0:i1]=h_
    o.flush();os.rename('h_GT_.npy','h_GT.npy')
  GT=mm('GT')
  global DKB,DKT;DKB=[]
  for w in WZ:
    if w['t'] not in('HR','VW') and not(w['t']=='RB' and w['w']>=6.5):continue
    P_=w['P'];g=LineString(P_)
    for t in TFT.query(g,predicate='intersects'):
      q=TF[t].buffer(.6).intersection(g)
      if q.is_empty or q.length<1.5:continue
      m_=q.interpolate(.5,normalized=True) if q.geom_type=='LineString' else q.representative_point();i=min(range(len(P_)),key=lambda i:(P_[i][0]-m_.x)**2+(P_[i][1]-m_.y)**2)
      if w['so'][i]=='tunnel':continue
      DKB+=polys(q.buffer(w['w']/2-.2,cap_style=2))
  DKT=STRtree(DKB)
  global O,TR,BO,BT,LA,LT,LN,LNT
  O=[(k,h,g) for k,h,g in bgt() if h==0];TR=STRtree([g for _,_,g in O])
  BO=[(f['geometry']['coordinates'][0]-OX,f['geometry']['coordinates'][1]-OY,f['properties']['BOOMHOOGTE'],f['properties']['BOOMSOORT'] or '') for f in json.load(open('osm/g_Bomen.json'))['features']];BT=STRtree([Point(b[:2]) for b in BO])
  LA=[(f['geometry']['coordinates'][0]-OX,f['geometry']['coordinates'][1]-OY) for f in json.load(open('osm/g_Lichtmasten.json'))['features'] if f['properties']['LICHTPUNT_SOORT']=='Lichtmast'];LT=STRtree([Point(b) for b in LA])
  N=json.load(open('net.json'));LN=[(LineString([(w['p'][i]/10,w['p'][i+1]/10) for i in range(0,len(w['p']),2)]),w['w']/2) for w in N['wegen']];LNT=STRtree([l for l,_ in LN])
def gtop(x,y):
  return GT[np.clip(YM-np.asarray(y),0,HH-1).astype(int),np.clip(np.asarray(x)-XM,0,WW-1).astype(int)]
def gz_(x,y): # terreinhoogte, bilineair
  u=np.clip(np.asarray(x)-XM-.5,0,WW-1.1);v=np.clip(YM-np.asarray(y)-.5,0,HH-1.1);i=u.astype(int);j=v.astype(int);a=u-i;b=v-j
  return GG[j,i]*(1-a)*(1-b)+GG[j,i+1]*a*(1-b)+GG[j+1,i]*(1-a)*b+GG[j+1,i+1]*a*b
def oprit_(): # weg vlak voor en na een brugdek: daar houdt het maaiveld de hoogte van de weg
  global AP,APT,DKN;AP=[];DKN=STRtree([g for _,h,g in NI if h>0] or [Point(9e6,9e6)]);import shapely
  for w in WZ:
    so=w['so']
    if 'dek' not in so:continue
    P_=w['P'];z=w['z'];nr=[i for i,q in enumerate(so) if q=='dek'];ok=np.zeros(len(P_),bool)
    for i in nr:ok[max(0,i-4):i+5]=True
    for i in range(len(P_)-1):
      if ok[i] and ok[i+1] and so[i]!='tunnel' and so[i+1]!='tunnel':
        m=Point((P_[i][0]+P_[i+1][0])/2,(P_[i][1]+P_[i+1][1])/2)
        if len(DKN.query(m,predicate='intersects')):continue
        AP.append((LineString([P_[i],P_[i+1]]),float(z[i]),float(z[i+1]),w['w']/2+12))
  APT=STRtree([a[0] for a in AP] or [Point(9e6,9e6)])
def gz(x,y):
  import shapely
  z=np.array(gz_(x,y),float);sc=z.ndim==0;z=np.atleast_1d(z);X=np.atleast_1d(np.asarray(x,float));Y=np.atleast_1d(np.asarray(y,float))
  if len(AP) and len(X):
    if len(X)>3:
      if not len(APT.query(box(X.min()-20,Y.min()-20,X.max()+20,Y.max()+20))):return z
    q=shapely.points(X,Y);I_,J_=APT.query(q,predicate='dwithin',distance=24)
    if not len(I_):return z[0] if sc else z
    I_,J_=np.asarray(I_),np.asarray(J_);S_=np.array([[*AP[k][0].coords[0],*AP[k][0].coords[1],AP[k][1],AP[k][2],AP[k][3]] for k in J_],float)
    dx,dy=S_[:,2]-S_[:,0],S_[:,3]-S_[:,1];L_=np.hypot(dx,dy)+1e-9;dx,dy=dx/L_,dy/L_;u,v=X[I_]-S_[:,0],Y[I_]-S_[:,1];al=u*dx+v*dy;la=np.abs(u*dy-v*dx)
    t=np.clip(al/L_,0,1);h=S_[:,4]+(S_[:,5]-S_[:,4])*t;ok=(al>-4)&(al<L_+4)&(la<S_[:,6])&(h>z[I_]+.12)
    if ok.any():
      I_,h,dx,dy=I_[ok],h[ok],dx[ok],dy[ok];d_=DKN.geometries;un=np.zeros(len(X),bool);a_,_b=DKN.query(q,predicate='within')
      for p_,g_ in zip(a_,_b):
        if d_[g_].exterior.distance(q[p_])>.12:un[p_]=True
      by=np.zeros(len(I_),bool)
      for r in(-9,-5,-2,-.5,.5,2,5,9):
        a_,_=DKN.query(shapely.points(X[I_]+dx*r,Y[I_]+dy*r),predicate='within');by[a_]=True
      for i,v,b in zip(I_,h,by):
        if b and not un[i] and v>z[i]:z[i]=v
  return z[0] if sc else z
def rand_(x,y,tu): # maaiveld sluit vlak naast het deksel aan op het deksel
  z=np.array(gz(x,y),float)
  if not len(z) or tu is None:return z
  import shapely
  t=np.array(gtop(x,y),float);d=t-z;m=(d>0)&(d<1.3)
  if m.any():
    i=np.where(m)[0];q=shapely.distance(shapely.points(np.asarray(x)[i],np.asarray(y)[i]),tu);w=np.clip((6-q)/5,0,1);z[i]+=d[i]*w
  m=d>=1.3 # vlak naast het deksel, onder een kruisende weg: nooit in de tunnelbak zakken
  if m.any():
    i=np.where(m)[0];q=shapely.points(np.asarray(x)[i],np.asarray(y)[i]);b=[DKB[k] for k in DKT.query(tu.buffer(4))] if len(DKB) else []
    if b:
      n=(shapely.distance(q,tu)<2.5)&(shapely.distance(q,unary_union(b))<3);z[i[n]]=t[i[n]]
  return z
def relief(x0,y0,x1,y1):
  a,b=int(max(0,x0-XM-2)),int(min(WW,x1-XM+3));c,d=int(max(0,YM-y1-2)),int(min(HH,YM-y0+3));q=GG[c:d,a:b];return q.size and np.abs(q).max()>.15
def steil(x0,y0,x1,y1): # keermuur of steil talud: hoogteverschil van meer dan 1,2 m binnen een driehoek
  a,b=int(max(0,x0-XM)),int(min(WW,x1-XM+1));c,d=int(max(0,YM-y1)),int(min(HH,YM-y0+1));q=GG[c:d,a:b];return q.size and float(q.max())-float(q.min())>1.2
def fijn(P,T,cx,cy,mx=3.): # splits driehoeken waar het terrein niet vlak is
  P=[tuple(p) for p in P];mid={};uit=[];st=[tuple(t) for t in T]
  def m(a,b):
    k=(a,b) if a<b else (b,a)
    if k not in mid:mid[k]=len(P);P.append(((P[a][0]+P[b][0])/2,(P[a][1]+P[b][1])/2))
    return mid[k]
  while st:
    a,b,c=st.pop();q=[P[a],P[b],P[c]];d=[math.dist(q[0],q[1]),math.dist(q[1],q[2]),math.dist(q[2],q[0])];l=max(d)
    bb=(min(p[0] for p in q)+cx,min(p[1] for p in q)+cy,max(p[0] for p in q)+cx,max(p[1] for p in q)+cy)
    if l>mx and relief(*bb) or 1.3<l<=mx and steil(*bb):
      i=d.index(l);v=(a,b,c);x,y,z=v[i],v[(i+1)%3],v[(i+2)%3];n=m(x,y);st+=[(x,n,z),(n,y,z)]
    else:uit.append((a,b,c))
  return np.array(P),np.array(uit)
def maak(ij):
  i,j=ij;uitf=f'uit/blok/{i}_{j}.bin';n=f'stad/{i}_{j}';bx,by=X0+i*S-OX,Y0+j*S-OY;buf=[];off=0;H={'subs':[]}
  def put(a,t):
    nonlocal off
    b=np.asarray(a).astype(t).tobytes();b+=b'\0'*(-len(b)%4);r=[off,len(np.asarray(a).ravel())];buf.append(b);off+=len(b);return r
  # panden
  P={};ZM={}
  for f in sorted(glob.glob(n+'_bag_*.json')):
    d=json.load(open(f))
    if not d.get('features') or 'transform' not in d.get('metadata',{}):continue
    T=d['metadata']['transform']
    for f in d['features']:
      vs=np.array(f['vertices'],float)*T['scale']+T['translate']-[OX,OY,0]
      if not len(vs):continue
      c=vs[:,:2].mean(0)
      if not(bx<=c[0]<bx+S and by<=c[1]<by+S):continue
      zg0=zg=min((v.get('attributes',{}).get('b3_h_maaiveld') for v in f['CityObjects'].values() if v.get('attributes',{}).get('b3_h_maaiveld') is not None),default=vs[:,2].min());vs[:,2]-=zg;bb=BB[int(np.clip(YM-c[1],0,HH-1)),int(np.clip(c[0]-XM,0,WW-1))];dd=zg-bb;ZM[f['id']]=float(np.sign(dd)*max(0,abs(dd)-1.)) if abs(dd)<14 else 0.
      P[f['id']]=(c,vs,f)
  im=cv2.imread(n+'.jpg');dsm=cv2.imread(n+'_dsm_05m.tif',-1).astype(np.float32);dtm=cv2.imread(n+'_dtm_05m.tif',-1).astype(np.float32)
  dtm[dtm>1e30]=np.nan;gr=np.nanmedian(dtm);dtm=np.where(np.isnan(dtm),gr,dtm);dsm=np.where(dsm>1e30,gr,dsm);h=np.clip(dsm-dtm,0,26);voet=[]
  for (c,vs,f) in P.values():
    for co in f['CityObjects'].values():
      for g in co.get('geometry',[]):
        if g['type']=='MultiSurface':
          for face in g['boundaries']:
            p=Polygon(vs[face[0]][:,:2]).buffer(0);voet+=polys(p)
  px=lambda p:np.round([[(x-bx)*2,(by+S-y)*2] for x,y in p.coords]).astype(np.int32);mask=np.zeros(h.shape,np.uint8)
  for p in voet:
    for q in polys(p.buffer(1.3)):cv2.fillPoly(mask,[px(q.exterior)],1)
  h[mask>0]=0;sm=cv2.GaussianBlur(h,(0,0),2);mx=cv2.dilate(sm,cv2.getStructuringElement(2,(13,13)));ys,xs=np.where((sm==mx)&(sm>3))
  VT=STRtree(voet) if voet else None
  for si in(0,1):
    for sj in(0,1):
      x0,y0=bx+si*250,by+sj*250;cx,cy=x0+125,y0+125;kl=box(x0,y0,x0+250,y0+250);sub={'c':[cx,cy]};V={}
      for q in TR.query(kl):
        k,hh,g=O[q];g=g.intersection(kl)
        if not g.is_empty:V.setdefault('parkeer' if k in('inrit','spoor') else k,[]).extend(polys(g));
      U={k:unary_union(v).buffer(.02).buffer(-.02) for k,v in V.items()}
      WA=[(WZL[q][0].intersection(kl),WZL[q][1]) for q in WZT.query(kl)];WA=[(p,hw_) for g,hw_ in WA for p in polys(g) if p.area>.5];WU=unary_union([p for p,_ in WA]).buffer(.01) if WA else None
      if WU is not None:
        for k in('water','groen','stoep','parkeer'):
          if k in U:U[k]=U[k].difference(WU)
        A,I,Z=[],[],[];ka=[]
        bz=lambda x,y:BB[np.clip((YM-np.asarray(y)).astype(int),0,BB.shape[0]-1),np.clip((np.asarray(x)-XM).astype(int),0,BB.shape[1]-1)]
        for p,hw_ in WA:
          p=p.simplify(.05)
          for p in polys(p):
            p=p.segmentize(25);R=[np.array(r.coords)[:-1] for r in [p.exterior]+list(p.interiors)];a=np.vstack(R);t=ec.triangulate_float64(a,np.cumsum([len(r) for r in R]).astype(np.uint32)).reshape(-1,3).astype(int)
            if not len(t):continue
            q1,q2,q3=a[t[:,0]],a[t[:,1]],a[t[:,2]];fl=((q2-q1)[:,0]*(q3-q1)[:,1]-(q2-q1)[:,1]*(q3-q1)[:,0])<0;t[fl]=t[fl][:,[0,2,1]]
            I.append(t+sum(map(len,A)));A.append(a-[cx,cy]);Z.append(hw_-bz(a[:,0],a[:,1]))
        if A:
          a=np.vstack(A);sub['wat']=[put(np.round(a*100),'<i2'),put(np.concatenate(I),'<u4' if len(a)>65535 else '<u2'),int(len(a)>65535),put(np.round(np.concatenate(Z)*100),'<i2')]
        gr_=U.get('groen');gr_=None if gr_ is None or gr_.is_empty else prep(gr_.buffer(.3))
        for hw_ in {hw_ for _,hw_ in WA}:
          for p in polys(unary_union([p for p,k_ in WA if k_==hw_]).buffer(.01)):
            for r in [p.exterior]+list(p.interiors):
              c=np.array(r.simplify(.05).coords)
              if (r is p.exterior)!=r.is_ccw:c=c[::-1]
              for a,b in zip(c,c[1:]):
                L_=math.dist(a,b)
                if L_<.05 or max(abs(a[0]-cx),abs(b[0]-cx))>124.9 and abs(a[0]-b[0])<.1 or max(abs(a[1]-cy),abs(b[1]-cy))>124.9 and abs(a[1]-b[1])<.1:continue
                n_=max(1,int(L_/5));nx,ny=(b[1]-a[1])/L_,-(b[0]-a[0])/L_
                for t in range(n_):
                  u=a+(b-a)*t/n_;v=a+(b-a)*(t+1)/n_;m=(u+v)/2;wu,wv=hw_-float(bz(*u)),hw_-float(bz(*v));zu,zv=float(gz(u[0]+nx*.9,u[1]+ny*.9)),float(gz(v[0]+nx*.9,v[1]+ny*.9))
                  ka.append([u[0]-cx,u[1]-cy,max(zu,wu+.15),wu-.4,v[0]-cx,v[1]-cy,max(zv,wv+.15),wv-.4,1 if gr_ is not None and gr_.contains(Point(m[0]+nx,m[1]+ny)) else 0])
        if ka:sub['kade']=put(np.round(np.array(ka)*[100]*8+[0]) if False else np.round(np.array(ka)*np.array([100]*8+[1])),'<i2')
        sub['dun']=1
      gt_=[TF[t] for t in TFT.query(kl)]
      if gt_: # gaten in de kaart boven een tunnel dichten
        g_=unary_union(gt_).intersection(kl).difference(unary_union([v.buffer(.03) for v in U.values()]+([WU] if WU is not None else [])+[NI[t][2].buffer(.03) for t in NIT.query(kl) if NI[t][1]>0]))
        g_=[p for p in polys(g_) if p.area>.6 and not p.buffer(-.12).is_empty]
        if g_:
          R_=unary_union([DKB[t].buffer(2.) for t in DKT.query(kl)]) if len(DKB) else Polygon()
          for k,v in(('asfalt',unary_union(g_).intersection(R_)),('groen',unary_union(g_).difference(R_))):
            if not v.is_empty:U[k]=unary_union([U.get(k,Polygon()),v.buffer(.03)])
      if 'asfalt' in U: # op het dek boven een tunnel loopt het asfalt van de weg door
        wg=[DKB[t] for t in DKT.query(kl)]
        if wg:
          R_=unary_union(wg).intersection(kl);er=[]
          for k in('fiets','stoep','groen','klinkers'):
            if k in U:
              q=U[k].intersection(R_)
              if not q.is_empty:er.append(q);U[k]=U[k].difference(R_)
          if er:U['asfalt']=unary_union([U['asfalt']]+er).buffer(.02).buffer(-.02)
          U={k:v for k,v in U.items() if not v.is_empty}
      rd=unary_union([U[k] for k in('asfalt','klinkers','fiets') if k in U]) if U else Polygon()
      sub['v']={}
      tf=[TF[t] for t in TFT.query(kl)];tu=unary_union(tf) if tf else None
      for k,g in U.items():
        if k in('water','groen','stoep') and not rd.is_empty:g=g.difference(rd)
        g=g.simplify(.08);A,I,TP=[],[],[]
        for p,tp in ([(p,0) for p in polys(g)] if tu is None else [(p,0) for p in polys(g.difference(tu))]+[(p,1) for p in polys(g.intersection(tu))]):
          if p.area<.4:continue
          R=[np.array(r.coords)[:-1]-[cx,cy] for r in [p.exterior]+list(p.interiors)];R=[r for r in R if len(r)>2];a=np.vstack(R);t=ec.triangulate_float64(a,np.cumsum([len(r) for r in R]).astype(np.uint32));I.append(t.astype(np.int64)+sum(map(len,A)));A.append(a);TP+=[tp]*(len(t)//3)
        if not A:continue
        a=np.vstack(A);ix=np.concatenate(I).reshape(-1,3);TP=np.array(TP);p,q,r=a[ix[:,0]],a[ix[:,1]],a[ix[:,2]];fl=((q-p)[:,0]*(r-p)[:,1]-(q-p)[:,1]*(r-p)[:,0])<0;ix[fl]=ix[fl][:,[0,2,1]]
        bol=bool(relief(x0,y0,x0+250,y0+250));za=None
        if bol:
          if TP.any():
            a0,i0=fijn(a,ix[TP==0],cx,cy) if (TP==0).any() else (a[:0],np.zeros((0,3),int));a1,i1=fijn(a,ix[TP==1],cx,cy);za=np.concatenate([rand_(a0[:,0]+cx,a0[:,1]+cy,tu),gtop(a1[:,0]+cx,a1[:,1]+cy)]);a=np.vstack([a0,a1]);ix=np.vstack([i0.reshape(-1,3),i1+len(a0)]).astype(int)
          else:a,ix=fijn(a,ix,cx,cy);za=gz(a[:,0]+cx,a[:,1]+cy)
          if k=='water':za=np.minimum(za,0)
          if np.abs(za).max()<.03:za=None
        sub['v'][k]=[put(np.round(a*100),'<i2'),put(ix,'<u4' if len(a)>65535 else '<u2'),int(len(a)>65535)]+([put(np.round(za*100),'<i2')] if za is not None else [])
      bol0=WU is not None or bool(relief(x0,y0,x0+250,y0+250));rv=unary_union([rd]+([U['parkeer']] if 'parkeer' in U else [])).simplify(.08);sg=[]
      for p in polys(rv):
        for r in [p.exterior]+list(p.interiors):
          c=np.array(r.coords)-[cx,cy];ccw=r.is_ccw
          if (r is p.exterior)!=ccw:c=c[::-1]
          for a,b in zip(c,c[1:]):
            if max(abs(a[0]),abs(b[0]))>124.9 and abs(a[0]-b[0])<.05 or max(abs(a[1]),abs(b[1]))>124.9 and abs(a[1]-b[1])<.05:continue
            n_=max(1,int(math.dist(a,b)/3)) if bol0 else 1
            for q_ in range(n_):sg.append([a[0]+(b[0]-a[0])*q_/n_,a[1]+(b[1]-a[1])*q_/n_,a[0]+(b[0]-a[0])*(q_+1)/n_,a[1]+(b[1]-a[1])*(q_+1)/n_])
      sub['rand']=put(np.round(np.array(sg or [[0,0,0,0]])*100),'<i2')
      if bol0:
        q_=np.array(sg or [[0,0,0,0]]);sub['rz']=put(np.round(np.column_stack([gz(q_[:,0]+cx,q_[:,1]+cy),gz(q_[:,2]+cx,q_[:,3]+cy)])*100),'<i2')
        # terrein: grof waar vlak, fijn waar het glooit
        gp,gi=[],[];idx={};tb=tu.buffer(2.2) if tu is not None else None
        def pt(x,y):
          k_=(x,y)
          if k_ not in idx:
            idx[k_]=len(gp);i_,j_=int(np.clip(x+cx-XM,1,WW-2)),int(np.clip(YM-(y+cy),1,HH-2));gp.append([x,y,float(GG[j_-1:j_+2,i_-1:i_+2].min())])
          return idx[k_]
        WP_=prep(WU) if WU is not None else None
        for a_ in range(-125,125,10):
          for b_ in range(-125,125,10):
            st_=2 if relief(cx+a_,cy+b_,cx+a_+10,cy+b_+10) else 10
            for u_ in range(a_,a_+10,st_):
              for v_ in range(b_,b_+10,st_):
                q=[pt(u_,v_),pt(u_+st_,v_),pt(u_+st_,v_+st_),pt(u_,v_+st_)];z_=[gp[w_][2] for w_ in q]
                if tu is not None and tb.contains(Point(u_+st_/2+cx,v_+st_/2+cy)):continue
                if WP_ is not None:
                  vk=box(u_+cx,v_+cy,u_+st_+cx,v_+st_+cy)
                  if WP_.intersects(vk):
                    if WP_.contains(vk):continue
                    for p in polys(vk.difference(WU)):
                      if p.area<.02:continue
                      R=[np.array(r.coords)[:-1] for r in [p.exterior]+list(p.interiors)];a=np.vstack(R);t=ec.triangulate_float64(a,np.cumsum([len(r) for r in R]).astype(np.uint32)).reshape(-1,3).astype(int);o_=len(gp)
                      if not len(t):continue
                      q1,q2,q3=a[t[:,0]],a[t[:,1]],a[t[:,2]];fl=((q2-q1)[:,0]*(q3-q1)[:,1]-(q2-q1)[:,1]*(q3-q1)[:,0])<0;t[fl]=t[fl][:,[0,2,1]]
                      gp+=[[x-cx,y-cy,float(gz(x,y))] for x,y in a];gi+=(t+o_).tolist()
                    continue
                gi+=[[q[0],q[1],q[2]],[q[0],q[2],q[3]]]
        sub['gr']=[put(np.round(np.array(gp)*100),'<i2'),put(np.array(gi),'<u2')]
      # dekken van viaducten en bruggen, en tunnels
      dk={};wand=[];ker=[];hek=[];lagen=CC.defaultdict(list)
      def dz(x,y,s_='dek'):
        t_=DT[s_].query_nearest(Point(x,y),max_distance=22,all_matches=False)
        if not len(t_):return None
        t_=[t for t in DT[s_].query(Point(x,y).buffer(math.hypot(DP[t_[0]][0]-x,DP[t_[0]][1]-y)+4)) if DP[t][3]==s_] or list(t_);w_=[1/(.4+math.hypot(DP[t][0]-x,DP[t][1]-y))**2 for t in t_];hi=(max if s_=='dek' else min)(DP[t][2] for t in t_);pr=[(w,DP[t][2]) for w,t in zip(w_,t_) if abs(DP[t][2]-hi)<1.8];return sum(w*z for w,z in pr)/sum(w for w,_ in pr)
      allen=[]
      for q in NIT.query(kl):
        k,hh,g=NI[q]
        if k in('water',):continue
        for p in polys(g.intersection(kl)):
          if p.area<.5:continue
          c=p.representative_point();s_='dek' if hh>0 else 'tunnel'
          if dz(c.x,c.y,s_) is None:
            if hh<0:continue
          lagen['parkeer' if k in('inrit','spoor') else k].append((p,s_));
          if hh>0:allen.append(p)
      def hoog(x,y,s_):
        z=dz(x,y,s_)
        if z is None:
          v=HD[int(np.clip(YM-y,0,HH-1)),int(np.clip(x-XM,0,WW-1))];z=float(v) if -3<v<14 else float(gz(x,y))
        return z
      for k,l in lagen.items():
        A,I,Z=[],[],[]
        for p,s_ in l:
          R=[np.array(r.coords)[:-1]-[cx,cy] for r in [p.exterior]+list(p.interiors)];a=np.vstack(R);t=ec.triangulate_float64(a,np.cumsum([len(r) for r in R]).astype(np.uint32)).reshape(-1,3)
          if not len(t):continue
          P_=[tuple(v) for v in a];st_=[tuple(v) for v in t];mid={};ui=[]
          while st_:
            v=st_.pop();e=[math.dist(P_[v[i]],P_[v[(i+1)%3]]) for i in range(3)];i=e.index(max(e))
            if e[i]>6:
              x_,y_,w_=v[i],v[(i+1)%3],v[(i+2)%3];kk=(min(x_,y_),max(x_,y_))
              if kk not in mid:mid[kk]=len(P_);P_.append(((P_[x_][0]+P_[y_][0])/2,(P_[x_][1]+P_[y_][1])/2))
              st_+=[(x_,mid[kk],w_),(mid[kk],y_,w_)]
            else:ui.append(v)
          a=np.array(P_);ix=np.array(ui);q1,q2,q3=a[ix[:,0]],a[ix[:,1]],a[ix[:,2]];fl=((q2-q1)[:,0]*(q3-q1)[:,1]-(q2-q1)[:,1]*(q3-q1)[:,0])<0;ix[fl]=ix[fl][:,[0,2,1]]
          I.append(ix+sum(map(len,A)));A.append(a);Z.append(np.array([hoog(x+cx,y+cy,s_) for x,y in a]))
        if A:a=np.vstack(A);dk[k]=[put(np.round(a*100),'<i2'),put(np.concatenate(I),'<u2'),0,put(np.round(np.concatenate(Z)*100),'<i2')]
      for p in polys(unary_union([p.buffer(.03) for p in allen])) if allen else []:
        for ri_,r in enumerate([p.exterior]+list(p.interiors)):
          c=np.array(r.simplify(.05).coords)
          if (ri_==0)!=r.is_ccw:c=c[::-1]
          for a,b in zip(c,c[1:]):
            L_=math.dist(a,b);n_=max(1,int(L_/6))
            if max(abs(a[0]-cx),abs(b[0]-cx))>124.9 and abs(a[0]-b[0])<.1 or max(abs(a[1]-cy),abs(b[1]-cy))>124.9 and abs(a[1]-b[1])<.1:continue
            for t in range(n_):
              u=a+(b-a)*t/n_;v=a+(b-a)*(t+1)/n_;zu,zv=hoog(*u,'dek'),hoog(*v,'dek');m=(u+v)/2;nx,ny=(v-u)[1],-(v-u)[0];l_=math.hypot(nx,ny) or 1;val=min(zu,zv)-float(gz(m[0]+nx/l_*1.6,m[1]+ny/l_*1.6))
              
              if abs(val)<.6 and float(gz(m[0]+nx/l_*1.6,m[1]+ny/l_*1.6))>float(gz_(m[0]+nx/l_*1.6,m[1]+ny/l_*1.6))+.25 or len(APT.query(Point(m[0]+nx/l_*1.6,m[1]+ny/l_*1.6),predicate='dwithin',distance=1.5)) and abs(val)<.6:continue
              ker.append([u[0]-cx,u[1]-cy,zu,v[0]-cx,v[1]-cy,zv,1 if val>.9 else 0])
      pla=[[],[]]
      for p in tf:
        p=[r for r in polys(p.intersection(kl))]
        for r in p:
          c=np.array(r.simplify(.1).exterior.coords)
          def zt(x,y):
            v=dz(x,y,'tunnel');return v if v is not None else 0.
          def pl(x,y):return zt(x,y)+max(2.3,min(4.7,float(gtop(x,y))-zt(x,y)-.25))
          for a,b in zip(c,c[1:]):
            L_=math.dist(a,b)
            if L_<.05 or any(abs(a[k_]-e_)<.05 and abs(b[k_]-e_)<.05 for k_,e_ in((0,x0),(0,x0+250),(1,y0),(1,y0+250))):continue
            m=(a+b)/2;t_=DT['tunnel'].query_nearest(Point(*m),all_matches=False);t_=int(t_[0]);nb=[q for q in(t_-1,t_+1) if 0<=q<len(DP) and math.dist(DP[q][:2],DP[t_][:2])<6]
            if nb:u=np.array(DP[nb[-1]][:2])-np.array(DP[t_][:2])
            else:u=np.array([1.,0])
            par_=abs(np.dot(u,b-a))/(np.linalg.norm(u)*L_+1e-6)>.6;n_=max(1,int(L_/3))
            for t in range(n_):
              u1=a+(b-a)*t/n_;v1=a+(b-a)*(t+1)/n_
              if par_:wand.append([u1[0]-cx,u1[1]-cy,zt(*u1)-.15,pl(*u1)+.05,v1[0]-cx,v1[1]-cy,zt(*v1)-.15,pl(*v1)+.05])
              else:wand.append([u1[0]-cx,u1[1]-cy,pl(*u1),float(gtop(*u1))+.35,v1[0]-cx,v1[1]-cy,pl(*v1),float(gtop(*v1))+.35])
          a=c[:-1];t=ec.triangulate_float64(a,np.array([len(a)],np.uint32)).reshape(-1,3).astype(int);o_=sum(map(len,pla[0]))
          q1,q2,q3=a[t[:,0]],a[t[:,1]],a[t[:,2]];fl=((q2-q1)[:,0]*(q3-q1)[:,1]-(q2-q1)[:,1]*(q3-q1)[:,0])>0;t[fl]=t[fl][:,[0,2,1]]
          pla[0].append(np.array([[x-cx,y-cy,pl(x,y)] for x,y in a]));pla[1].append(t+o_)
      if pla[0]:sub['pla']=[put(np.round(np.vstack(pla[0])*100),'<i2'),put(np.vstack(pla[1]),'<u2')]
      ra=[]
      for q in RLT.query(kl):
        g=RL[q].intersection(kl)
        for l_ in getattr(g,'geoms',[g]):
          if l_.geom_type!='LineString' or l_.length<.05:continue
          n_=max(1,int(l_.length/6));p_=[l_.interpolate(t/n_,normalized=True) for t in range(n_+1)]
          for a,b in zip(p_,p_[1:]):ra.append([a.x-cx,a.y-cy,float(gz(a.x,a.y)),b.x-cx,b.y-cy,float(gz(b.x,b.y))])
      if ra:sub['rail']=put(np.round(np.array(ra)*100),'<i2')
      if dk:sub['dk']=dk
      if ker:sub['ker']=put(np.round(np.array(ker)*100),'<i2')
      if wand:sub['tun']=put(np.round(np.array(wand)*100),'<i2')
      ro,ge,mu=[],[],[]
      for (c,vs,f) in P.values():
        if not(x0<=c[0]<x0+250 and y0<=c[1]<y0+250):continue
        zo=ZM.get(f['id'],0);vs=vs+[0,0,zo];ki=(int(c[0]//9)*73+int(c[1]//9)*151)%5;w=vs-[cx,cy,0]
        for co in f['CityObjects'].values():
          g=next((g for g in co.get('geometry',[]) if g['lod']=='2.2'),None)
          if not g:continue
          for sh,sv in zip(g['boundaries'],g['semantics']['values']):
            for face,s in zip(sh,sv):
              ty=g['semantics']['surfaces'][s]['type']
              if ty=='GroundSurface':continue
              R=[w[r] for r in face];r=R[0];nr=np.cross(r,np.roll(r,-1,0)).sum(0);l=np.linalg.norm(nr)
              if l<.1:continue
              nr/=l;ax=int(np.argmax(abs(nr)));keep=[k for k in range(3) if k!=ax];al=np.vstack(R);t=ec.triangulate_float64(al[:,keep],np.cumsum([len(q) for q in R]).astype(np.uint32)).reshape(-1,3)
              if not len(t):continue
              tr=al[t];fl=(np.cross(tr[:,1]-tr[:,0],tr[:,2]-tr[:,0])@nr)<0;tr[fl]=tr[fl][:,[0,2,1]]
              if ty=='RoofSurface':ro.append(tr.reshape(-1,3));continue
              hh=np.array([-nr[1],nr[0],0.]);hh/=np.linalg.norm(hh) or 1;a0=al@hh;lo,br=a0.min(),np.ptp(a0);top=al[:,2].max();q=tr.reshape(-1,3);u=q@hh-lo;vol=top>3.6 and br>2.2
              u=u/br*max(1,round(br/3))/4 if vol else u/2.4;(ge if vol else mu).append(np.column_stack([q*100,u*400,np.full(len(q),ki)]))
      for nm,l in(('dak',ro),('gevel',ge),('muur',mu)):
        if not l:continue
        a=np.vstack(l)
        if nm=='dak':sub[nm]=[put(np.clip(np.round(a*100),-32000,32000),'<i2')]
        else:sub[nm]=[put(np.clip(np.round(a[:,:3]),-32000,32000),'<i2'),put(np.clip(np.round(a[:,3]),-32000,32000),'<i2'),put(a[::3,4],'u1')]
      vrij=lambda x,y,m:not any(LN[q][0].distance(Point(x,y))<LN[q][1]+m for q in LNT.query(Point(x,y).buffer(9)))
      # een boomkroon hangt vaak over het water: de stam hoort op de kant
      def onderdek(x,y,r=2.):
        p=Point(x,y).buffer(r);return any(NI[t][1]>0 for t in NIT.query(p,predicate='intersects'))
      def droog(x,y,m=.9):
        if onderdek(x,y):return None # geen bomen onder of door een viaduct
        p=Point(x,y)
        if WU is None or WU.is_empty or not WU.buffer(m*.6).contains(p):return x,y
        r=WU.boundary;q=r.interpolate(r.project(p));d=p.distance(q)
        if not WU.contains(p):ux,uy=(x-q.x),(y-q.y)
        else:
          if d>6:return None
          ux,uy=(q.x-x),(q.y-y)
        l=math.hypot(ux,uy) or 1;n_=Point(q.x+ux/l*m,q.y+uy/l*m)
        return (n_.x,n_.y) if not WU.contains(n_) and vrij(n_.x,n_.y,.1) else None
      bo=[]
      for q in BT.query(kl):
        x,y,hh,so=BO[q]
        if not vrij(x,y,.1):continue
        p_=droog(x,y)
        if p_ is None:continue
        x,y=p_
        smal=any(s in so.lower() for s in('zuil','italiaanse','fastigiata'));naald=any(s in so.lower() for s in('den','spar','ceder','taxus','cipres'))
        bo.append([x-cx,y-cy,hh,hh*(.16 if smal else .3),2 if naald else 1 if smal else 0])
      gem=[(b[0]+cx,b[1]+cy) for b in bo];gt=STRtree([Point(g) for g in gem]) if gem else None
      for yy,xx in zip(ys,xs):
        x,y=bx+xx/2+.25,by+S-yy/2-.25
        if not(x0<=x<x0+250 and y0<=y<y0+250) or gt is not None and len(gt.query(Point(x,y).buffer(4.5)))or not vrij(x,y,1):continue
        if not rd.is_empty and rd.contains(Point(x,y)):continue
        p_=droog(x,y)
        if p_ is None:continue
        x,y=p_;hh=float(h[max(0,yy-2):yy+3,max(0,xx-2):xx+3].max());bo.append([x-cx,y-cy,hh,min(3.6,hh*.32),0])
      bz=[float(gz(b[0]+cx,b[1]+cy)) for b in bo]
      if any(abs(z)>.04 for z in bz):sub['bz']=put(np.round(np.array(bz)*100),'<i2')
      sub['bomen']=put(np.round(np.array(bo or [[0,0,0,0,0]])*[100,100,10,10,1]),'<i2')
      la=[[LA[q][0]-cx,LA[q][1]-cy] for q in LT.query(kl) if vrij(*LA[q],.15) and not onderdek(*LA[q],.6)] or [[0,-999/8]];sub['lamp']=put(np.round(np.array(la)*100),'<i2')
      lz=[(lambda x,y:dz(x,y) if any(p.contains(Point(x,y)) for p in allen) and dz(x,y) is not None else float(gz(x,y)))(l[0]+cx,l[1]+cy) for l in la]
      if any(abs(z)>.04 for z in lz):sub['lz']=put(np.round(np.array(lz)*100),'<i2')
      pc=[];rng=np.random.default_rng((i*99+j*7+si*2+sj)%100003)
      for p in polys(unary_union([g for k,g in ((O[q][0],O[q][2].intersection(kl)) for q in TR.query(kl)) if k=='parkeer' and not g.is_empty])) :
        if p.area<9:continue
        m=p.minimum_rotated_rectangle
        if m.geom_type!='Polygon':continue
        c=list(m.exterior.coords);e=sorted([(math.dist(c[a],c[a+1]),c[a],c[a+1]) for a in(0,1)],key=lambda z:-z[0]);L,a_,b_=e[0];wd=e[1][0];tx,ty=(b_[0]-a_[0])/L,(b_[1]-a_[1])/L;C=m.centroid;dw=wd>3.9
        if wd>7:continue
        st=2.55 if dw else 5.7
        for t in range(int(L//st)):
          if rng.random()<.3:continue
          d=(t+.5)*st-L/2+(L%st)/2;x,y=C.x+tx*d,C.y+ty*d
          if p.buffer(.4).contains(Point(x,y)) and vrij(x,y,.7):pc.append([x-cx,y-cy,math.atan2(ty,tx)+(math.pi/2 if dw else 0)])
      sub['pk']=put(np.round(np.array(pc or [[0,-124,9]])*[100,100,1000]),'<i2') if pc else None
      pz=[float(gz(p[0]+cx,p[1]+cy)) for p in pc]
      if any(abs(z)>.04 for z in pz):sub['pz']=put(np.round(np.array(pz)*100),'<i2')
      H['subs'].append(sub)
  hd=json.dumps(H,separators=(',',':')).encode();raw=struct.pack('<I',len(hd))+hd+b'\0'*(-(4+len(hd))%4)+b''.join(buf);gzb=gzip.compress(raw,9)
  jp=cv2.imencode('.jpg',cv2.resize(im,(1280,1280),interpolation=cv2.INTER_AREA),[1,72])[1].tobytes()
  open(uitf,'wb').write(struct.pack('<II',len(gzb),len(jp))+gzb+jp);return ij,len(gzb)//1000,len(jp)//1000,len(raw)//1000
if __name__=='__main__':
  L=[tuple(map(int,a.split('_'))) for a in sys.argv[1:]] or sorted(VAK)
  if not os.path.exists('bgt.pkl'):bgt()
  init()
  import gc;gc.collect();gc.freeze()
  with Pool(4) as p:
    for r in p.imap_unordered(maak,L):print(*r,flush=True)
