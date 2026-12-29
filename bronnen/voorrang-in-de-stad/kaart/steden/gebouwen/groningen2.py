import sys;sys.path.insert(0,'/tmp/kijk');sys.path.insert(0,'/tmp/kijk/geb')
from groningen import *
from pandbron import rond
S='groningen'
def assen(B,i):
  a,(x,y),l,b=hoek(B,i);c,s=math.cos(math.radians(a)),math.sin(math.radians(a));return a,l,b,lambda u,v:(x+c*u-s*v,y+s*u+c*v)
def nieuwekerk(): # kruiskerk (1665): rode baksteen, hoge paren rondboogramen, zandstenen banden, klokkentorentje op het midden van het kruis
  i='100010921060';B=nieuw(S,'Nieuwe Kerk',233440,582489,1700)
  pand(B,i,('steen','#9c5340'),('metaal','#7d8784'),('metaal','#7d8784'),[(99,dict(soort='boog',w=2.3,h=11,rijen=[5.6],pitch=5.2,marge=1.6,roede=2,dwars=6,lmin=5,kozijn='#d9cdb2',ztop=1.5))],[(0,1,'#8e8674'),(4.6,.4,'#d5c6a4'),(13.6,.35,'#d5c6a4')],tot=24)
  x,y=top3(i,B,24)
  trap(B,x,y,8,22.5,[dict(z0=17,z1=25.5,r=2.4,m='verf',k='#cfc7b0',lijst=(.4,.5,WIT)),dict(z0=25.5,z1=31,r=2.,m='verf',k='#cfc7b0',open=('boog',1.1,4,1,.7,'#3a3f3c'),kader=WIT,lijst=(.5,.5,WIT)),dict(z0=31,z1=33,r=2.3,r1=1.1,m='metaal',k=LEI),dict(z0=33,z1=36,r=.9,m='verf',k='#cfc7b0',open=('boog',.45,2.1,1,.4,'#3a3f3c'),kader=WIT,lijst=(.25,.3,WIT)),dict(z0=36,z1=39,r=1.1,r1=.05,m='metaal',k=LEI),dict(z0=38.8,z1=39,r=.1,m='metaal',k='#d4a937',pin=(2,'#d4a937'))]);klok(B,x,y,2.5,22.5,22.5,1.6,n=8);return B
def korenbeurs(): # tempelfront met zuilen aan de Vismarkt
  i='100010923298';B=nieuw(S,'Korenbeurs',233567,581766,1500);K='#cbbd9c'
  pand(B,i,('steen','#8d4b3b'),('pan','#565c60'),('metaal','#7f888c'),dict(w=1.5,h=3,vh=5,sill=1.3,pitch=3.6,roede=1,dwars=2,kozijn='#d9ceb2',glas='#22303a'),[(0,1.1,'#9a917c'),(10.6,1.3,K)])
  a,l,b,T=assen(B,i);e=1 if T(1,0)[0]>T(-1,0)[0] else -1;u=e*(l/2+.2)
  for k in range(6):v=(k-2.5)*3.1;P=T(u+e*1.6,v);B.blok('verf',K,Bouw.ring(*P,.55,10),1.2,10.1);B.doos('verf',K,*P,10.1,1.5,1.5,.5,a);B.doos('verf',K,*P,1.,1.5,1.5,.3,a)
  B.doos('verf','#b3a88e',*T(u+e*1.1,0),0,3.4,19,1.,a);B.doos('verf',K,*T(u+e*1.1,0),10.6,3.2,19,1.4,a,True)
  q=u+e*2.7;p=[(*T(q,-9.7),12),(*T(q,9.7),12),(*T(q,0),15.4)];r=[(*T(u-e*.5,-9.7),12),(*T(u-e*.5,9.7),12),(*T(u-e*.5,0),15.4)];B.vlak('verf','#e0d6bd',p if e>0 else p[::-1]);B.vlak('metaal','#7f888c',[p[0],p[2],r[2],r[0]]);B.vlak('metaal','#7f888c',[p[1],r[1],r[2],p[2]]);return B
def gezusters(): # panden van De Drie Gezusters aan de zuidkant van de Grote Markt
  B=nieuw(S,'De Drie Gezusters',233885,581935,1100);R=dict(w=1.25,h=2.3,vh=3.7,sill=.8,z0=4.2,pitch=2.,roede=1,dwars=2)
  for i,m,d in(('100010923283','#a5553f','#5b4038'),('100010906600','#e5ddc8','#4c5156'),('100010913535','#8c4636','#6e4a3c'),('100010913536','#e9e3d3','#4c5156')):
    pand(B,i,[(4,('verf','#2f4a3d')),(99,('verf' if m[1]=='e' else 'steen',m))],('pan',d),('metaal','#6b7073'),[(4,dict(w=1.9,h=2.6,vh=30,sill=.6,z0=0,pitch=2.5,roede=0,kozijn='#d9c48c',lmin=2.4)),(99,R)],[(3.8,.4,'#d9c48c')])
  return B
def pelster(): # hofje met wit gepleisterde poort en kapel
  return simpel('Pelstergasthuis','100010906546',233788,581651,('steen','#a86a4e'),('pan','#a4553c'),('metaal','#6b7073'),dict(w=1.2,h=1.9,vh=3.3,sill=.8,pitch=2.4,roede=1,dwars=2),1000,lijst=[(0,.5,'#8e8674')])
def kvi():return simpel('Versnellerinstituut Zernike','100010922539',231001,585413,[(1,('verf','#8f8d86')),(99,('verf','#c8c3b6'))],('metaal','#8d9396'),('metaal','#8d9396'),dict(soort='strook',w=9,h=1.5,vh=3.5,sill=1.1,pitch=1.8,marge=.6,kozijn='#dfe0dc',glas='#35444c'),1600)
def crem():return simpel('Crematorium Selwerderhof','100010910926',232297,584142,('steen','#c0a183'),('metaal','#74807c'),('metaal','#8a908e'),dict(w=1.6,h=2.3,vh=30,sill=.5,z0=0,pitch=2.2,roede=0,kozijn='#5c5148',glas='#34434a'),1200)
def euroborg(): # stadion: winkels in de plint, tribunes en een vlak dak met een open midden
  B=nieuw(S,'Euroborg',235466,580618,3200);G='#0d8a4e';u=box(-88,-70,88,70);B.weg.append([(-103+B.x,-98+B.y),(103+B.x,-98+B.y),(103+B.x,98+B.y),(-103+B.x,98+B.y)])
  def ring(m,k,a,b,c,d,z0,z1,boven=True): # rechthoekige ring: buiten a x b, binnen c x d (halve maten)
    o=[(-a,-b),(a,-b),(a,b),(-a,b)];q=[(-c,-d),(c,-d),(c,d),(-c,d)]
    for p,w in zip(o,o[1:]+o[:1]):B.vlak(m,k,[(*p,z0),(*w,z0),(*w,z1),(*p,z1)])
    for p,w in zip(q[::-1],q[::-1][1:]+q[::-1][:1]):B.vlak(m,k,[(*p,z0),(*w,z0),(*w,z1),(*p,z1)])
    if boven:B.vlak(m,k,[(*p,z1) for p in o],gat=[[(*p,z1) for p in q[::-1]]]);B.vlak(m,k,[(*p,z0) for p in o[::-1]],gat=[[(*p,z0) for p in q]])
  O=[(-103.5,39.8),(-103.5,-39),(-99.1,-43.5),(-44.6,-98),(61.4,-98),(89.3,-70.1),(89.3,-21.5),(102.8,57.3),(61.4,98.8),(-44.6,98.8)];Q=[(-83,-62),(83,-62),(83,62),(-83,62)]
  B.blok('steen','#6d5a52',O,0,5.5,dak=False)
  for p,w in zip(O,O[1:]+O[:1]): # etalages
    L=math.dist(p,w);tx,ty=(w[0]-p[0])/L,(w[1]-p[1])/L;W=lambda s,z,e=.08:(p[0]+tx*s+ty*e,p[1]+ty*s-tx*e,z)
    for k in range(int(L//9)):s=4+k*9;B.vlak('glas','#2c3b43',[W(s,.4),W(s+7,.4),W(s+7,4.2),W(s,4.2)])
  B.vlak('verf','#a9a59d',[(*p,5.5) for p in O],gat=[[(*p,5.5) for p in Q[::-1]]])
  ring('metaal','#c9cdce',83,62,82,61,5.5,20.5,False)
  for p,w in zip(Q,Q[1:]+Q[:1]):
    L=math.dist(p,w);tx,ty=(w[0]-p[0])/L,(w[1]-p[1])/L;W=lambda s,z,e=.1:(p[0]+tx*s+ty*e,p[1]+ty*s-tx*e,z);B.vlak('glas','#3c5a52',[W(3,8),W(L-3,8),W(L-3,12),W(3,12)]);B.vlak('verf',G,[W(3,15.5),W(L-3,15.5),W(L-3,17),W(3,17)])
    for k in range(int(L//11)+1):s=2+k*11;B.vlak('verf','#e9ebea',[W(s,5.5,.2),W(s+.5,5.5,.2),W(s+.5,20.5,.2),W(s,20.5,.2)])
  ring('metaal','#dfe2e2',85,64,56,38,20.5,22) # dak
  T=[(-55,-36),(55,-36),(55,36),(-55,36)];U=[(-82,-61),(82,-61),(82,61),(-82,61)]
  for j in range(4):k=(j+1)%4;B.vlak('verf',G,[(*T[j],1.2),(*U[j],19),(*U[k],19),(*T[k],1.2)][::-1])
  B.vlak('verf','#3f8a3a',[(*p,.3) for p in T]) # veld
  for a,b in((-83,-62),(83,-62),(83,62),(-83,62)):B.doos('metaal','#e3e6e6',a*.98,b*.98,20,1.4,1.4,13);B.doos('verf','#f4f4ee',a*.96,b*.96,32,5,1,2.4,45 if a*b>0 else -45)
  return B
def molens():
  L=[]
  for naam,x,y,ho in(('Helpermolen',234573,579878,9.5),('Molen Wilhelmina',233866,584672,14)):
    c=sorted((q[0],k) for k,q in rond(S,x,y,25).items());B=nieuw(S,naam,x,y,2000);print(naam,c[:2])
    if c and c[0][0]<9:
      i=c[0][1][-12:];
      try:wis(B,i,.4)
      except Exception as e:print(e)
    molen(B,0,0,215,4.2 if ho<10 else 5.6,0 if ho<10 else 5.5,ho+2.5,3.2,20 if ho<12 else 23,('#94503c','#7b6a48','#57482f'));L.append(B)
  return L
if __name__=='__main__':
  import gzip,json;L=[]
  for f in(nieuwekerk,korenbeurs,gezusters,pelster,kvi,crem,euroborg):
    try:L.append(f())
    except Exception as e:import traceback;print('MIS',f.__name__,repr(e)[:300]);traceback.print_exc(limit=-2)
  L+=molens();p='/tmp/site.AT8z/voorrang-in-de-stad/gebouwen.bin';D=json.loads(gzip.open(p).read());n={b.naam for b in L};D=[d for d in D if d['naam'] not in n]+[json.loads(json.dumps(b.json())) for b in L]
  # maaiveld van het spel op die plek
  open(p,'wb').write(gzip.compress(json.dumps(D,separators=(',',':'),ensure_ascii=False).encode(),9));print(len(D),[(b.naam,sum(len(d['c']) for d in b.d.values())) for b in L])
