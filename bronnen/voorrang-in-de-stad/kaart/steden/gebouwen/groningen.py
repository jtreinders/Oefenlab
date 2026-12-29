import sys;sys.path.insert(0,'/tmp/kijk');sys.path.insert(0,'/tmp/kijk/geb')
from pandbouw import *
import pandbouw
S='groningen'
def top3(i,B,h,rel=True):
  A,G,_=zoek(S,i,B.rx,B.ry);zg=A['b3_h_maaiveld'] or 0;V=[p for t,R in G for p in R[0]];m=max(p[2] for p in V);T=[p for p in V if (p[2]>zg+h if rel else p[2]>m-h)];x=[p[0] for p in T];y=[p[1] for p in T];return (min(x)+max(x))/2-B.rx,(min(y)+max(y))/2-B.ry
def wis(B,i,uit=.3):
  A,G,V=zoek(S if B.st==S else B.st,i,B.rx,B.ry);F=[]
  for t,R in G:
    if t=='GroundSurface':q=Polygon([(p[0]-B.rx,p[1]-B.ry) for p in R[0]]);F.append(q if q.is_valid else q.buffer(0))
  u=unary_union([f.buffer(uit) for f in F])
  for q in polys_(u.simplify(.15)):B.weg.append([(a+B.x,b+B.y) for a,b in q.exterior.coords[:-1]])
  return u,(A.get('b3_h_maaiveld') or 0)
ZAND='#c2a67c';LEI='#4a5058';KOPER='#6f9c86';BAK='#a4553c';BAK2='#8f4a36';WIT='#ece8dc'
def martinitoren():
  B=nieuw(S,'Martinitoren',233870,582060,2600);u,_=wis(B,'100010924795',.5);c=u.centroid;x,y,a=c.x,c.y,20.3;S1='#b59a72';S2='#a58a66';op='#3b332a'
  trap(B,x,y,4,a,[
   dict(z0=0,z1=20,r=8.1,k=S1,open=('spits',4.2,13.5,1,2.5,op),kader='#8f7a58',lijst=(.6,.45,'#cbb68f')),
   dict(z0=20,z1=38,r=7.8,k=S1,open=('spits',1.9,13,3,2.2,op),kader='#8f7a58',galm=1,lijst=(.8,.7,'#cbb68f'),hek=(1.5,'#b59a72')),
   dict(z0=38,z1=55,r=6.4,k=S2,open=('spits',1.9,11.5,2,2.4,op),kader='#8f7a58',galm=1,lijst=(.8,.7,'#cbb68f'),hek=(1.4,'#b59a72')),
   dict(z0=55,z1=68.5,n=8,r=4.9,k=S1,open=('spits',1.5,8.5,1,2,op),kader='#8f7a58',galm=1,lijst=(.6,.6,'#cbb68f'),hek=(1.2,KOPER)),
   dict(z0=68.5,z1=71,n=8,r=4.4,r1=3.1,m='metaal',k=KOPER),
   dict(z0=71,z1=78,n=8,r=2.9,m='metaal',k=KOPER,open=('boog',1.2,5,1,.8,'#2c3a35'),kader='#557a69',lijst=(.4,.5,'#86b09b')),
   dict(z0=78,z1=80.4,n=8,r=3.1,r1=1.7,m='metaal',k=KOPER),
   dict(z0=80.4,z1=85,n=8,r=1.6,m='metaal',k=KOPER,open=('boog',.7,3.2,1,.6,'#2c3a35'),kader='#557a69',lijst=(.3,.35,'#86b09b')),
   dict(z0=85,z1=87.6,n=8,r=1.9,r1=.8,m='metaal',k=KOPER),
   dict(z0=87.6,z1=93,n=8,r=.7,r1=.05,m='metaal',k=KOPER),
   dict(z0=92.8,z1=93,r=.1,m='metaal',k='#d4a937',pin=(3.8,'#d4a937'))])
  klok(B,x,y,6.45,a,50.8,3.2,'#1d2a4a')
  for i in range(4): # pinakels op de omlopen
    for r,z,h in((8.1,38,5),(6.7,55,4.2)):
      t=math.radians(a+45+90*i);q=(x+r*1.38*math.cos(t),y+r*1.38*math.sin(t));B.blok('steen',S1,nhoek(*q,.55,4,a),z,z+h*.55);B.spits('steen',S1,nhoek(*q,.65,4,a),z+h*.55,q,z+h)
  return B
SPITS=dict(soort='spits',w=1.9,h=7.5,vh=30,sill=3.2,pitch=4.6,marge=1.,roede=2,dwars=3,kozijn='#d8cdb2',glas='#39454b',lmin=3.4,ztop=.4)
def kerk(naam,i,x,y,muur,dak=LEI,raam=SPITS,**k):
  B=nieuw(S,naam,x,y,1600);pand(B,i,('steen',muur),('pan',dak),('metaal',dak),raam,[(0,.6,'#8e8674')],**k);return B
def martinikerk():return kerk('Martinikerk','100010953153',233910,582080,'#a35d42')
def aakerk():
  B=kerk('Der Aa-kerk','100010932088',233498,581735,'#b0623f',tot=26.5);x,y=top3('100010932088',B,30)
  G1='#e6c063';a=18.75 # gele houten barokspits
  trap(B,x,y,4,a,[dict(z0=0,z1=33,r=5.2,k='#b0623f',open=('spits',1.8,8,2,20,'#3b332a'),galm=1,lijst=(.8,.6,WIT),hek=(1.2,WIT)),
   dict(z0=33,z1=44,n=8,r=4.2,m='verf',k=G1,open=('boog',1.6,7,1,1.6,'#4a4636'),kader=WIT,lijst=(.7,.6,WIT)),dict(z0=44,z1=48,n=8,r=4.4,r1=2.5,m='metaal',k=LEI),
   dict(z0=48,z1=55,n=8,r=2.4,m='verf',k=G1,open=('boog',1.,4.6,1,1,'#4a4636'),kader=WIT,lijst=(.5,.5,WIT)),dict(z0=55,z1=58.5,n=8,r=2.7,r1=1.2,m='metaal',k=LEI),
   dict(z0=58.5,z1=62.5,n=8,r=1.1,m='verf',k=G1,open=('boog',.55,2.6,1,.6,'#4a4636'),kader=WIT),dict(z0=62.5,z1=68,n=8,r=1.4,r1=.05,m='metaal',k=LEI),dict(z0=67.8,z1=68,r=.1,m='metaal',k='#d4a937',pin=(4,'#d4a937'))])
  klok(B,x,y,5.25,a,29,2.8)
  return B
def jozef():
  B=kerk('Sint-Jozefkathedraal','100010941689',234202,581571,'#b8683f',tot=21);x,y=top3('100010941689',B,26);a=33.6;K='#b8683f'
  trap(B,x,y,6,a,[dict(z0=0,z1=26,r=3.9,k=K,open=('spits',1.,6,1,4,'#3b332a'),kader='#d9c9a6',lijst=(.6,.4,'#d9c9a6')),dict(z0=26,z1=48,r=3.6,k=K,open=('spits',1.3,15,1,3,'#3b332a'),kader='#d9c9a6',galm=1,lijst=(.8,.6,'#d9c9a6'),hek=(1.4,'#8f9a9a')),
   dict(z0=48,z1=58,r=2.9,m='metaal',k='#7d8a8c',open=('spits',1.2,7.6,1,1,'#2d3436'),kader='#a5b0b0',lijst=(.4,.4,'#a5b0b0')),dict(z0=58,z1=66,r=2.,m='metaal',k='#7d8a8c',open=('spits',.8,5.6,1,1,'#2d3436'),kader='#a5b0b0',lijst=(.3,.4,'#a5b0b0')),dict(z0=66,z1=76,r=1.7,r1=.05,m='metaal',k='#6c797b',),dict(z0=75.8,z1=76,r=.1,m='metaal',k='#d4a937',pin=(2.4,'#d4a937'))])
  return B
def stadhuis():
  B=nieuw(S,'Stadhuis',233803,581968,1500)
  pand(B,'100010934570',[(4.2,('steen','#b9ad97')),(99,('steen','#a5634a'))],('pan','#565a5e'),('metaal','#6b7073'),[(4.2,dict(w=1.1,h=1.7,sill=1.2,vh=30,pitch=3.4,z0=0)),(99,dict(w=1.35,h=3,vh=5,sill=1,z0=4.4,pitch=3.4,roede=1,dwars=2))],[(4,.5,WIT),(14.6,.9,WIT)])
  return B
def goudkantoor():
  B=nieuw(S,'Goudkantoor',233757,581964,900);pand(B,'100010938867',('steen','#b4553a'),('pan','#8a4a38'),('metaal','#777'),dict(w=1.6,h=2.6,vh=4.1,sill=.7,z0=.2,pitch=2.7,roede=1,dwars=3,kozijn='#e2c37e',ztop=.2),[(k*4.1-.35,.35,'#e2cfa2') for k in range(1,4)]);return B
def academie():
  B=nieuw(S,'Academiegebouw',233523,582067,1700);x,y=top3('100010960215',B,3,False)
  pand(B,'100010960215',('steen','#a65a43'),('pan','#4d5257'),('metaal','#6b7073'),dict(w=1.5,h=3.1,vh=5.4,sill=1.4,pitch=3.1,roede=1,dwars=2,kozijn='#e8e0cb'),[(1,.4,'#d9cfb6'),(5.6,.35,'#d9cfb6'),(11,.4,'#d9cfb6')],tot=30)
  trap(B,x,y,4,-66.2,[dict(z0=24,z1=34,r=3.,k='#a65a43',lijst=(.5,.5,'#d9cfb6'),open=('boog',1.4,3.4,1,4.4,'#3b332a')),dict(z0=34,z1=38,r=3.3,r1=1.8,m='metaal',k=LEI),dict(z0=38,z1=44,n=8,r=1.7,m='metaal',k=KOPER,open=('boog',.7,4,1,.8,'#2c3a35'),lijst=(.3,.4,KOPER)),dict(z0=44,z1=54,n=8,r=1.9,r1=.05,m='metaal',k=LEI),dict(z0=53.8,z1=54,r=.1,m='metaal',k='#d4a937',pin=(3,'#d4a937'))]);klok(B,x,y,3.05,-66.2,31.9,2.2)
  return B
def station():
  B=nieuw(S,'Hoofdstation',233623,581122,1500);pand(B,'100010938997',('steen','#b05a3c'),('pan','#5a5f63'),('metaal','#6f7477'),dict(w=1.5,h=3.3,vh=5.6,sill=1.1,pitch=2.9,soort='boog',roede=1,dwars=2,kozijn='#eadfc4'),[(.8,.4,'#e3d5b3'),(5.5,.4,'#e3d5b3'),(10.8,.4,'#e3d5b3')]);return B
def museum():
  # drie paviljoens in het water: goudgele toren in het midden, zilveren ronde zaal op baksteen, en het blauwrode dak van Coop Himmelb(l)au
  B=nieuw(S,'Groninger Museum',233749,581273,2200)
  def kl(nx,ny,mx,my,h):
    if h>24:return dict(muur=('verf','#d9b23c'))
    u=mx*math.cos(math.radians(4.8))+my*math.sin(math.radians(4.8))
    return dict(muur=[(5.5,('steen','#a8553c')),(99,('metaal','#b9c0c4'))]) if u<-22 else dict(muur=('verf','#5b8bb0')) if u>30 else dict(muur=('verf','#d8a7a0'))
  pand(B,'100010910697',('verf','#d8a7a0'),('metaal','#9d3b35'),('metaal','#8d9396'),None,gevel=kl,z0=1.2);return B
def forum():
  B=nieuw(S,'Forum Groningen',233900,581990,2200)
  pand(B,'100022188313',('steen','#cfc3ae'),('steen','#c6baa5'),('verf','#a9a399'),dict(w=2.6,h=1.5,vh=5.2,sill=2,pitch=6.4,roede=0,kozijn=None,glas='#4c93a8',ztop=1.5));return B
def gasunie():
  B=nieuw(S,'Gasuniegebouw',232792,580013,3500)
  pand(B,'100010929941',('steen','#a2583f'),('glas','#3d7d8f'),('verf','#8c6a58'),dict(w=1.5,h=1.5,vh=3.55,sill=1,pitch=2.5,roede=0,kozijn='#e6dccb',glas='#2e4550'));return B
def tasman():
  B=nieuw(S,'Tasmantoren',234865,581787,2600);pand(B,'100010982621',('steen','#4a4543'),('verf','#5a5654'),('verf','#5a5654'),dict(w=1.7,h=1.8,vh=3.05,sill=.8,pitch=2.7,roede=1,kozijn='#d9d9d4',glas='#2f3d45'));return B
def simpel(naam,i,x,y,muur,dak,plat,raam,r=2000,**k):B=nieuw(S,naam,x,y,r);pand(B,i,muur,dak,plat,raam,**k);return B
ALLE=[martinitoren,martinikerk,aakerk,jozef,stadhuis,goudkantoor,academie,station,museum,forum,gasunie,tasman]
def meer():
  yield lambda:simpel('Oosterkerk','100010951956',234250,582750,('steen','#6f4a3c'),('pan','#4b4440'),('metaal','#555'),dict(w=1.4,h=5,vh=9,soort='boog',pitch=4,roede=2,dwars=3))
  yield lambda:simpel('Kempkensberg','100022187068',234500,580200,('verf','#e8e9e6'),('verf','#e0e1de'),('verf','#c9cbc9'),dict(soort='strook',w=9,h=1.75,vh=3.6,sill=1.,pitch=1.8,marge=.5,kozijn=None,glas='#33454e'),3500)
  yield lambda:simpel('DOT','100022188109',233750,582750,('glas','#54686f'),('metaal','#9aa3a6'),('metaal','#8c9598'),None)
def maak():
  U=[]
  for f in ALLE+list(meer()):
    try:U.append(f())
    except Exception as e:print('MIS',getattr(f,'__name__','x'),repr(e)[:200])
  return U
if __name__=='__main__':
  L=[b for b in maak() if b.d];bewaar(L,sys.argv[1])
