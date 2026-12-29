import sys;sys.path.insert(0,'/tmp/kijk');sys.path.insert(0,'/tmp/kijk/geb')
from pandbouw import *
import gzip,json
from shapely.geometry import Polygon,LineString,box
def simp(S,naam,i,x,y,m,d,p,raam,r=1800,**k):B=nieuw(S,naam,x,y,r);pand(B,i,m,d,p,raam,**k);return B
def ccw(P):return P if Polygon(P).exterior.is_ccw else P[::-1]
# ---- Utrecht
def neude():return simp('utrecht','Neudeflat','100000048613',136544,456074,[(7.5,('glas','#4f6269')),(99,('verf','#cfc8b8'))],('verf','#9b978d'),('verf','#8f8c84'),dict(soort='strook',w=9,h=1.7,vh=3.55,sill=1.,pitch=1.9,marge=.5,kozijn='#8d8a80',glas='#33434b'),4000)
def lauwerhof():
  import utrecht as U;U.P0['100000031105']=[136595,456415];return U.watertoren('Watertoren Lauwerhof','100000031105',38.5,5.6,6.9,'#a05a42','rond')
def wonder():
  B=nieuw('utrecht','Wonderwoods',135699,455446,5000);pand(B,'100000151919',('verf','#eceae2'),('verf','#8fa07a'),('verf','#8fa07a'),dict(soort='strook',w=9,h=2.3,vh=3.4,sill=.5,pitch=2.6,marge=.4,kozijn='#7a5a40',glas='#3a4c50'))
  import random;random.seed(4)
  def toren(cx,cy,hk,l,b,z0,z1,wit,glas):
    c,s=math.cos(math.radians(hk)),math.sin(math.radians(hk));R=lambda l,b:ccw([(cx+c*u-s*v,cy+s*u+c*v) for u,v in((-l/2,-b/2),(l/2,-b/2),(l/2,b/2),(-l/2,b/2))])
    B.blok('glas',glas,R(l,b),z0,z1);z=z0;n=0
    while z<z1-1:
      B.blok('verf',wit,R(l+2.6,b+2.6),z-.15,z+.45,True);n+=1
      for k in range(12): # stukken gevel en bomen op de balkons, per laag verspringend
        f=((k+.5*(n%2))/12);t=f*2*(l+b);u,v,nx,ny=(t-l/2,-b/2,0,-1) if t<l else (l/2,t-l-b/2,1,0) if t<l+b else (l/2-(t-l-b),b/2,0,1) if t<2*l+b else (-l/2,b/2-(t-2*l-b),-1,0)
        W=lambda d:(cx+c*(u+nx*d)-s*(v+ny*d),cy+s*(u+nx*d)+c*(v+ny*d));h=hk+(0 if nx==0 else 90)
        if (k+n)%2:B.doos('verf',wit,*W(.1),z,1.7,.5,3.2,h)
        elif (k*7+n*3)%3:r=1.1+random.random()*.6;x,y=W(1.1);B.spits('verf',random.choice(['#4f7a3a','#5f8a44','#77903f','#3f6b38']),Bouw.ring(x,y,r,6,n*20),z+.5,(x,y),z+3.4+random.random()*1.8)
      z+=3.25
    B.blok('verf',wit,R(l+2.2,b+2.2),z1,z1+1.1,True);B.blok('metaal','#b9bdbd',R(l*.6,b*.45),z1+1,z1+4)
  toren(26.5,23,-41,43,22,47.5,99,'#f2f1ec','#6b5a49');toren(-27,-26,-39,30,26,46.5,66,'#d9d3c4','#48606a');return B
# ---- Amsterdam
def magere():
  B=nieuw('amsterdam','Magere Brug',121975.2,486298.2,1500);a=math.degrees(math.atan2(-687.5+715.3,522.5-427.8));c,s=math.cos(math.radians(a)),math.sin(math.radians(a));W=lambda u,v:(c*u-s*v,s*u+c*v);w='#f4f4f0';H=lambda u:1.3*max(0,1-(u/46)**2)
  # u langs de brug, v dwars; twee hameipoorten met balansen, kettingen en witte leuningen
  for e in(-1,1):
    u0=e*7.6;z=H(u0)
    for v in(-3.5,3.5):B.doos('verf',w,*W(u0,v),z-.5,.45,.45,8.3,a);B.doos('verf',w,*W(u0+e*1.,v),z,.25,.25,3.4,a)
    B.doos('verf',w,*W(u0,0),z+7.3,.5,8.4,.55,a,True);B.doos('verf',w,*W(u0,0),z+5.6,.3,7.2,.35,a,True)
    for v in(-2.9,2.9):
      p,q=W(u0-e*7.2,v),W(u0+e*5.4,v);za,zb=z+7.6,z+9.2 # balans: naar het midden iets omlaag
      for d0,d1 in((0,.45),):
        for k in(-.15,.15):
          P=[(p[0]-s*k,p[1]+c*k),(q[0]-s*k,q[1]+c*k)];F=[(*P[0],za),(*P[1],zb),(*P[1],zb+.45),(*P[0],za+.45)];B.vlak('verf',w,F if (k<0)==(e<0) else F[::-1])
        T=[(p[0]+s*.15,p[1]-c*.15),(q[0]+s*.15,q[1]-c*.15),(q[0]-s*.15,q[1]+c*.15),(p[0]-s*.15,p[1]+c*.15)];B.vlak('verf',w,[(*T[0],za+.45),(*T[1],zb+.45),(*T[2],zb+.45),(*T[3],za+.45)] if e<0 else [(*T[3],za+.45),(*T[2],zb+.45),(*T[1],zb+.45),(*T[0],za+.45)])
      B.doos('metaal','#8d9294',*W(u0-e*7.,v),H(.6)+.9,.09,.09,za-H(.6)-.9,a)
    B.doos('verf',w,*W(u0+e*5.2,0),z+9.0,1.,6.6,.9,a,True)
  for v in(-4.1,4.1):
    for k in range(-15,16):
      u=k*2.9;z=H(u);B.doos('verf',w,*W(u,v),z,.14,.14,1.15,a)
      if k<15:u=(k+.5)*2.9;z=H(u);[B.doos('verf',w,*W(u,v),z+d,2.95,.1,.1,a,True) for d in(.5,1.05)]
  return B
def schip():
  B=nieuw('amsterdam','Het Schip',120046,489305,1500);r=dict(w=1.9,h=1.5,vh=3.1,sill=1,pitch=2.6,roede=3,dwars=2,kozijn='#f2eee2')
  for i in('100012156813','100012131899'):pand(B,i,('steen','#b0683f'),('pan','#a4502f'),('pan','#7a4a36'),r,[(0,.8,'#5b4038'),(9.6,.35,'#7a3f2a')])
  x,y=17,-16;B.schuin('pan','#a4502f',nhoek(x,y,2.1,8,0),12,nhoek(x,y,.7,8,0),24);B.spits('pan','#a4502f',nhoek(x,y,.7,8,0),24,(x,y),31);B.doos('metaal','#c9a33a',x,y,31,.25,.25,1.2);return B
def stopera():
  B=simp('amsterdam','Stopera','100012186092',121885,486765,('steen','#a8644c'),('metaal','#a9b0b2'),('metaal','#9ca2a4'),dict(w=1.7,h=2.,vh=3.8,sill=1,pitch=2.7,roede=0,kozijn='#efefec'),2800,lijst=[(4.,.5,'#e4ded2')])
  P=[];cx,cy=-18,-52 # ronde voorkant van het muziektheater aan de Amstel
  return B
def arena():
  # ovaal stadion met een schuifdak; hoogte uit de luchtlaserkaart
  B=nieuw('amsterdam','Johan Cruijff Arena',124626,480800,5500);from pandbron import rond
  A,G=next(v[1:3] for k,v in rond('amsterdam',124613,480794,140).items() if k.endswith('075730'));p=[q[0] for t,q in G if t=='RoofSurface'][0];B.weg.append([(x-121500,y-487000) for x,y,_ in p])
  g=Polygon([(x-124626,y-480800) for x,y,_ in p]).simplify(.8);a=170.6-180;c,s=math.cos(math.radians(a)),math.sin(math.radians(a));W=lambda u,v:(c*u-s*v,s*u+c*v);W_='#e8eaea'
  R=lambda a_,b_,e=2.6,n=48:[W(math.copysign(abs(math.cos(t))**(2/e),math.cos(t))*a_,math.copysign(abs(math.sin(t))**(2/e),math.sin(t))*b_) for t in(2*math.pi*k/n for k in range(n))]
  B.blok('verf','#b9b5ab',R(112,112),0,8);B.schuin('metaal',W_,R(98,86),8,R(104,92),27);B.schuin('glas','#506873',R(98.4,86.4),11,R(100.6,88.6),18)
  B.schuin('metaal','#dfe3e3',R(104,92),27,R(70,58),38);B.schuin('metaal','#cfd5d6',R(70,58),38,R(46,40),44)
  B.vlak('glas','#8ea7ad',[(*q,44) for q in R(46,40)]) # schuifdak
  for v in(-41,41): # twee grote bogen waar het dak aan hangt
    n=22;z=lambda u:27+27*(1-(u/92)**2)
    for k in range(n):
      u0,u1=-92+184*k/n,-92+184*(k+1)/n;q=[W(u0,v),W(u1,v)]
      for m in(-1.3,1.3):b0,b1=[(p[0]-s*m,p[1]+c*m) for p in q];F=[(*b0,z(u0)),(*b1,z(u1)),(*b1,z(u1)+3),(*b0,z(u0)+3)];B.vlak('metaal','#f4f5f5',F if m<0 else F[::-1])
      T=[(q[0][0]+s*1.3,q[0][1]-c*1.3),(q[1][0]+s*1.3,q[1][1]-c*1.3),(q[1][0]-s*1.3,q[1][1]+c*1.3),(q[0][0]-s*1.3,q[0][1]+c*1.3)];B.vlak('metaal','#f4f5f5',[(*t,z(u)+3) for t,u in zip(T,(u0,u1,u1,u0))])
  for k in range(8): # trappentorens
    t=math.radians(22.5+45*k);e=2/2.6;x,y=W(math.copysign(abs(math.cos(t))**e,math.cos(t))*104,math.copysign(abs(math.sin(t))**e,math.sin(t))*93);B.blok('verf','#d9d7cf',Bouw.ring(x,y,6,14),6,25)
  return B
def houten():return simp('amsterdam','Houten Huys','100012175498',121117,486918,('verf','#33302c'),('pan','#6b3f30'),('metaal','#555'),dict(w=1.1,h=1.7,vh=2.9,sill=.8,pitch=1.9,roede=1,dwars=3,kozijn='#f4f1e6',lmin=2.4),900)
if __name__=='__main__':
  for st,F in(('utrecht',(neude,lauwerhof,wonder)),('amsterdam',(magere,schip,stopera,arena,houten))):
    L=[]
    for f in F:
      try:L.append(f())
      except Exception as e:import traceback;print('MIS',f.__name__);traceback.print_exc(limit=-2)
    p=f'/tmp/site.AT8z/voorrang-in-de-stad/{st}/gebouwen.bin';D=json.loads(gzip.open(p).read());n={b.naam for b in L};D=[d for d in D if d['naam'] not in n]+[json.loads(json.dumps(b.json())) for b in L]
    open(p,'wb').write(gzip.compress(json.dumps(D,separators=(',',':'),ensure_ascii=False).encode(),9));print(st,len(D),[(b.naam,sum(len(d['c']) for d in b.d.values())) for b in L])
