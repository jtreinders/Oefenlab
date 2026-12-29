import sys,json;sys.path.insert(0,'/tmp/kijk');sys.path.insert(0,'/tmp/kijk/geb')
from pandbouw import *
P0=json.load(open('/tmp/kijk/plek_u.json'));S='utrecht';NIEUWP=json.load(open('/tmp/kijk/plek_u2.json')) if __import__('os').path.exists('/tmp/kijk/plek_u2.json') else {}
P0.update(NIEUWP)
import groningen as GR
LEI='#4a5058';WIT='#ece8dc';ZS='#b9ab92';op='#352e27'
def st(naam,i,r=1500):p=P0[i];return nieuw(S,naam,p[0],p[1],r)
def wis(B,i,uit=.3):return GR.wis(B,i,uit)
def top3(i,B,h,rel=True):
  A,G,_=zoek(S,i,B.rx,B.ry);zg=A['b3_h_maaiveld'] or 0;V=[p for t,R in G for p in R[0]];m=max(p[2] for p in V);T=[p for p in V if (p[2]>zg+h if rel else p[2]>m-h)];x=[p[0] for p in T];y=[p[1] for p in T];return (min(x)+max(x))/2-B.rx,(min(y)+max(y))/2-B.ry
def simpel(naam,i,muur,dak,plat,raam,r=1800,**k):B=st(naam,i,r);pand(B,i,muur,dak,plat,raam,**k);return B
def domtoren():
  i='100000039864';B=st('Domtoren',i,2800);u,_=wis(B,i,.4);x,y=top3(i,B,60);a=hoek(B,i)[0];K='#a98f6e';K2='#b7a88b'
  trap(B,x,y,4,a,[
   dict(z0=0,z1=19,r=9.3,k='#a08767',open=('spits',5,14,1,.4,op),kader=ZS,lijst=(.6,.4,ZS)),
   dict(z0=19,z1=39.5,r=9.,k=K,open=('spits',2.1,14.5,3,2.6,op),kader=ZS,galm=1,lijst=(1,.7,ZS),hek=(1.5,ZS)),
   dict(z0=39.5,z1=69,r=7.2,k=K,open=('spits',2.1,22,2,4,op),kader=ZS,galm=1,lijst=(1,.7,ZS),hek=(1.5,ZS)),
   dict(z0=69,z1=96,n=8,r=5.2,k=K2,open=('spits',2.4,21.5,1,2.6,'#6d7f8a'),kader=ZS,lijst=(.8,.6,ZS),hek=(1.6,ZS)),
   dict(z0=96,z1=98.2,n=8,r=4.6,k=K2),
   dict(z0=98.2,z1=108,n=8,r=4.6,r1=.05,m='metaal',k='#565e63'),dict(z0=107.7,z1=108,r=.1,m='metaal',k='#d4a937',pin=(4.2,'#d4a937'))])
  for k in range(4):
    t=math.radians(a+45+90*k)
    for r,z,h in((9.,39.5,6),(7.2,69,7)):q=(x+r*1.36*math.cos(t),y+r*1.36*math.sin(t));B.blok('steen',ZS,nhoek(*q,.7,4,a),z,z+h*.5);B.spits('steen',ZS,nhoek(*q,.8,4,a),z+h*.5,q,z+h)
  for k in range(8):t=math.radians(a+22.5+45*k);q=(x+5.9*math.cos(t),y+5.9*math.sin(t));B.blok('steen',ZS,nhoek(*q,.35,4,a),92,97.4);B.spits('steen',ZS,nhoek(*q,.45,4,a),97.4,q,100.5)
  klok(B,x,y,7.25,a,64.5,4.4,'#1c2740')
  for q in('100000005581','100000039778','100000051237'):pand(B,q,('steen','#a35f45'),('pan','#55504c'),('verf','#8b8d8e'),{},tot=11) # naburige panden: hoogtemeting ving de toren mee
  return B
G_=dict(GR.SPITS)
def domkerk():
  B=st('Domkerk','100000069167',1700);pand(B,'100000069167',('steen','#a08d74'),('pan',LEI),('metaal','#6f777b'),dict(G_,w=2.6,h=15,vh=60,sill=6,pitch=6,dwars=5),[(0,.7,'#8e8674')])
  return B
def kerk(naam,i,muur,dak=LEI,raam=None,**k):return simpel(naam,i,('steen',muur),('pan',dak),('metaal',dak),raam or dict(G_),1500,lijst=[(0,.6,'#8e8674')],**k)
def buurkerk():return kerk('Buurkerk','100000046743','#9c6a50')
def janskerk():return kerk('Janskerk','100000078584','#a99c86',raam=dict(G_,soort='boog',w=1.5,h=4.4,sill=3.4,pitch=4.2))
def nicolai():return kerk('Nicolaikerk','100000014155','#a08a72')
def pieters():return kerk('Pieterskerk','100000023250','#a99c86',raam=dict(G_,soort='boog',w=1.3,h=3.4,sill=3,pitch=4.2))
KLAS=dict(w=1.4,h=2.7,vh=4.4,sill=1.1,pitch=3.1,roede=1,dwars=2,kozijn='#ece6d6')
def academie():return simpel('Academiegebouw','100000036005',('steen','#9d4a3a'),('pan','#4d5359'),('metaal','#6b7073'),dict(KLAS,h=3,vh=5.2,kozijn='#dcd2b8'),lijst=[(k,.35,'#d9ccaa') for k in(.9,2.6,4.6,6.4,9.2,11.2)])
def winkel():return simpel('Winkel van Sinkel','100000048188',('verf','#e6dfcd'),('pan','#5b5f62'),('metaal','#83888a'),dict(w=1.5,h=3.1,vh=5.2,sill=.9,pitch=3.4,roede=1,dwars=2,kozijn='#fbf8ef'),lijst=[(5.2,.45,'#f4efe2'),(10.8,.7,'#f4efe2')])
def neude():return simpel('Bibliotheek Neude','100000040699',('steen','#a9744e'),('pan','#5a4a44'),('metaal','#6f6a64'),dict(w=1.3,h=2.4,vh=4.2,sill=1.3,pitch=2.4,roede=1,dwars=3,kozijn='#d7cfbb'),lijst=[(0,1,'#77706a')])
def oudaen():return simpel('Stadskasteel Oudaen','100000042407',('steen','#8c7a68'),('pan','#4d5156'),('metaal','#777'),dict(w=1.3,h=2.8,vh=5,sill=1.6,pitch=3.6,roede=1,dwars=2,kozijn='#dfd7c3'))
def draken():return simpel('Huis Drakenburg','100000053509',('steen','#9a6a50'),('pan','#4d5156'),('metaal','#777'),dict(w=1.2,h=2.4,vh=4.4,sill=1.3,pitch=3.,roede=1,dwars=2))
def paus():return simpel('Paushuize','100000031458',('steen','#a1533f'),('pan','#4d5156'),('metaal','#777'),dict(w=1.3,h=2.5,vh=4.4,sill=1.2,pitch=3.,roede=1,dwars=3,kozijn='#e0d6bd'),lijst=[(k,.3,'#d9ccaa') for k in(1,2.2,3.4,4.6,5.8,7,8.2,9.4)])
def maliebaan():return simpel('Maliebaanstation','100000028153',('verf','#e9dfc4'),('pan','#4f5558'),('metaal','#8c9194'),dict(w=1.4,h=2.7,vh=5,sill=1.,pitch=2.9,soort='boog',roede=1,dwars=2,kozijn='#fbf7ea'),lijst=[(4.8,.35,'#fbf7ea')])
def schouwburg():return simpel('Stadsschouwburg','100000053440',('steen','#d9c7a4'),('verf','#cfc6b4'),('verf','#bdb6a6'),dict(w=1.7,h=4.6,vh=6.5,sill=1.4,pitch=2.7,roede=1,dwars=3,kozijn='#f6f1e2'))
def tivoli():
  kls=['#c9c0a8','#d4a23c','#3f4a52','#a8b4b8']
  return simpel('TivoliVredenburg','100000047923',[(9,('verf','#8d8f8c')),(13,('glas','#50616a')),(99,('metaal','#c3c6c4'))],('metaal','#b3b7b6'),('verf','#a9adab'),dict(soort='strook',w=9,h=1.1,vh=5.2,sill=2.6,pitch=2.4,marge=1.5,kozijn=None,glas='#3a4a52'),2200)
def stadskantoor():return simpel('Stadskantoor','100000135173',('verf','#eef0ef'),('verf','#e2e4e3'),('verf','#cdd1d0'),dict(w=1.75,h=1.75,vh=3.6,sill=.9,pitch=3.,roede=0,kozijn=None,glas='#33444d'),4000)
def rabo():
  B=st('Rabotoren','100000018495',4500);T=lambda nx,ny,mx,my,h:None
  pand(B,'100000018495',('glas','#5b7482'),('metaal','#a7b0b4'),('verf','#a9aeb0'),dict(soort='strook',w=9,h=1.5,vh=3.7,sill=1.2,pitch=1.9,marge=.4,kozijn=None,glas='#2f4550'));return B
def centraal():
  return simpel('Utrecht Centraal','100000139915',('glas','#5d7681'),('metaal','#dfe3e4'),('metaal','#d5dadb'),dict(soort='strook',w=9,h=2.4,vh=6,sill=1.8,pitch=2.4,marge=.5,kozijn=None,glas='#3c515b'),2500)
def galgenwaard():return simpel('Stadion Galgenwaard','100000056854',[(7,('verf','#54606a')),(10,('glas','#8ba0a8')),(99,('metaal','#c4c9cb'))],('metaal','#dadddd'),('metaal','#bfc4c6'),dict(soort='strook',w=9,h=1.6,vh=4.2,sill=1.3,pitch=2.2,marge=.6,kozijn=None,glas='#2f3f48'),2500)
def schroder():
  B=st('Rietveld Schroderhuis','100000059839',700);i='100000059839';a=hoek(B,i)[0]
  pand(B,i,('verf','#f0f0ec'),('verf','#e2e2de'),('verf','#d4d4cf'),dict(w=2.2,h=1.5,vh=2.9,sill=.9,pitch=3,roede=1,dwars=0,kozijn='#2a2a2a',glas='#51646c',lmin=2.6))
  hk,(cx,cy),l,b=hoek(B,i);c,s=math.cos(math.radians(hk)),math.sin(math.radians(hk));W=lambda u,v:(cx+c*u-s*v,cy+s*u+c*v)
  for u,v,z,L,b_,h,k in((-l*.2,-b/2-.6,3.,4.6,1.3,.14,'#dcdcd8'),(l*.28,-b/2-.5,3.,3,1.2,.14,'#dcdcd8'),(-l*.2,-b/2-1.2,3.1,4.6,.08,.9,'#e8e8e4'),(l/2+.6,0,3.,1.2,4,.14,'#8f9694'),(0,b/2+.5,6.,l,1.2,.14,'#e8e8e4')):q=W(u,v);B.doos('verf',k,*q,z,L,b_,h,hk,True)
  for u,v,h,k in((-l*.45,-b/2-1.15,6.4,'#c8281e'),(l*.42,-b/2-1.05,6.2,'#1f3f96'),(l/2+1.1,b*.2,6.,'#e8bf1c'),(-l*.05,-b/2-1.2,5.6,'#22262a')):q=W(u,v);B.doos('verf',k,*q,0,.12,.12,h,hk)
  return B
def rijnzon():
  i='100000005128';B=st('Molen Rijn en Zon',i,1800);wis(B,i,.4);molen(B,0,0,215,5.9,10.5,24,4.2,25.2,('#8a4a35','#8a4a35','#4a463d'),True);return B
def watertoren(naam,i,H,rb,rt,kl,stijl):
  B=st(naam,i,1800);wis(B,i,.4);n=12 if stijl!='vier' else 8;hv=H*.66
  D=[dict(z0=0,z1=2,n=n,r=rb+.35,k='#7c766d'),dict(z0=2,z1=hv,n=n,r=rb,r1=rb*.86,k=kl),dict(z0=hv,z1=hv+2.2,n=n,r=rb*.86,r1=rt,k='#c9bb9a'),dict(z0=hv+2.2,z1=H*.93,n=n,r=rt,k=kl,open=('boog',.8,2.2,1,2.4,'#2f2a26'),kader='#c9bb9a',lijst=(.5,.35,'#c9bb9a'))]
  D+=[dict(z0=H*.93,z1=H,n=n,r=rt+.1,r1=.4,m='pan',k='#4c5257')] if stijl!='kanteel' else [dict(z0=H*.93,z1=H*.96,n=n,r=rt+.1,k=kl)]
  trap(B,0,0,n,0,D)
  if stijl=='kanteel':
    for k in range(16):t=math.pi*2*k/16;B.doos('steen',kl,(rt)*math.cos(t),(rt)*math.sin(t),H*.96,.6,1.1,H*.04,math.degrees(t))
  for z in(6,11,16,21):
    if z<hv-1:r=rb*(1-.14*(z-2)/(hv-2))+.05;B.blok('verf','#c9bb9a',nhoek(0,0,r,n,0),z,z+.3,True)
  return B
def wt_amst():return watertoren('Watertoren Amsterdamsestraatweg','100000029262',42,5.2,6.2,'#a05a42','rond')
def wt_heuv():return watertoren('Watertoren Heuveloord','100000127759',39.5,5.8,7.,'#a4614a','rond')
def drift():return simpel('Universiteitsbibliotheek','100000069856',('verf','#e4dcc6'),('pan','#4d5156'),('metaal','#777'),dict(w=1.4,h=2.7,vh=4.6,sill=1,pitch=3,roede=1,dwars=2),lijst=[(9,.5,'#f4efe2')])
def catharijne():return simpel('Catharijneconvent','100000068483',('steen','#96604a'),('pan','#4d5156'),('metaal','#777'),dict(w=1.3,h=2.6,vh=4.6,sill=1.2,pitch=3.4,roede=1,dwars=3))
def centraalm():return simpel('Centraal Museum','100000029906',('steen','#96604a'),('pan','#55504a'),('metaal','#777'),dict(w=1.3,h=2.6,vh=4.6,sill=1.2,pitch=3.4,roede=1,dwars=3))
def duitse():return simpel('Duitse Huis','100000030631',('verf','#ddd6c4'),('pan','#4d5156'),('metaal','#777'),dict(w=1.3,h=2.4,vh=4.2,sill=1.2,pitch=3.2,roede=1,dwars=2))
def renswoude():return simpel('Fundatie van Renswoude','100000004952',('steen','#a1553f'),('pan','#4d5156'),('metaal','#777'),dict(w=1.4,h=2.9,vh=4.8,sill=1.1,pitch=2.9,roede=1,dwars=3),lijst=[(4.6,.35,'#e3d9bf'),(9.4,.6,'#e3d9bf')])
def paarden():return simpel('Paardenkathedraal','100000065526',('steen','#9c5a44'),('pan','#4d5156'),('metaal','#777'),dict(soort='boog',w=1.5,h=3,vh=6,sill=1.5,pitch=3.6,roede=1,dwars=2))
def inktpot():return simpel('De Inktpot','100000012848',('steen','#7d4c3a'),('pan','#4a3f3a'),('metaal','#6b6560'),dict(w=1.3,h=2.1,vh=3.9,sill=1.1,pitch=2.3,roede=1,dwars=3,kozijn='#d9d0ba'),2600)
def stadhuis():return simpel('Stadhuis','100000016958',('verf','#ddd4bd'),('pan','#4d5156'),('metaal','#777'),dict(w=1.4,h=2.8,vh=4.8,sill=1,pitch=3.1,roede=1,dwars=2,kozijn='#f7f2e4'),1500,lijst=[(4.7,.35,'#efe7d2'),(13.5,.8,'#efe7d2')])
def jacobi():return kerk('Jacobikerk','100000027479','#96604a')
ALLE=[inktpot,stadhuis,jacobi,domtoren,domkerk,buurkerk,janskerk,nicolai,pieters,academie,winkel,neude,oudaen,draken,paus,maliebaan,schouwburg,tivoli,stadskantoor,rabo,centraal,galgenwaard,schroder,rijnzon,wt_amst,wt_heuv,drift,catharijne,centraalm,duitse,renswoude,paarden]
def maak():
  U=[]
  for f in ALLE:
    try:U.append(f())
    except Exception as e:print('MIS',f.__name__,repr(e)[:200])
  return U
if __name__=='__main__':L=[b for b in maak() if b.d];bewaar(L,sys.argv[1]);[print(b.naam,sum(len(d['c']) for d in b.d.values())) for b in L]
