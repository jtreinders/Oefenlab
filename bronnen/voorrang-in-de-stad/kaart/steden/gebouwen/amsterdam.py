import sys,json;sys.path.insert(0,'/tmp/kijk');sys.path.insert(0,'/tmp/kijk/geb')
from pandbouw import *
import groningen as GR
S='amsterdam';P0=json.load(open('/tmp/kijk/plek_a.json'));P0.update({'100012171850':[121843,487322],'100012168045':[121355,486689],'100012240311':[121860,487988],'100012181906':[122206,487238]})
LEI='#4a5058';WIT='#ece8dc';ZS='#cfc4ac';op='#352e27';GOUD='#d4a937';BAK='#a0543f'
def st(naam,i,r=1500):p=P0[i];return nieuw(S,naam,p[0],p[1],r)
def top3(i,B,h,rel=True):
  A,G,_=zoek(S,i,B.rx,B.ry);zg=A['b3_h_maaiveld'] or 0;V=[p for t,R in G for p in R[0]];m=max(p[2] for p in V);T=[p for p in V if (p[2]>zg+h if rel else p[2]>m-h)];x=[p[0] for p in T];y=[p[1] for p in T];return (min(x)+max(x))/2-B.rx,(min(y)+max(y))/2-B.ry
def simpel(naam,i,muur,dak,plat,raam,r=1800,**k):B=st(naam,i,r);pand(B,i,muur,dak,plat,raam,**k);return B
HER=dict(w=1.4,h=2.8,vh=4.6,sill=1.1,pitch=3.1,roede=1,dwars=3,kozijn='#efe9da')
SP=dict(GR.SPITS)
def bol(B,m,k,x,y,z,r,h,n=12): # koepel of bolle spits: straal r onder, hoogte h
  L=[(math.cos(t*math.pi/2/6)*r,z+math.sin(t*math.pi/2/6)*h) for t in range(7)]
  for (a,z0),(b,z1) in zip(L,L[1:]):
    if b<.08:B.spits(m,k,nhoek(x,y,a,n,0),z0,(x,y),z1)
    else:B.schuin(m,k,nhoek(x,y,a,n,0),z0,nhoek(x,y,b,n,0),z1)
def paleis():
  i='100012168052';B=simpel('Koninklijk Paleis',i,('steen','#b9ae99'),('pan','#565d62'),('metaal','#7d8385'),[(5,dict(w=1.3,h=2.,vh=30,sill=1.4,pitch=3.6,z0=0)),(99,dict(w=1.6,h=3.8,vh=10,sill=1.2,z0=5.2,pitch=3.6,roede=1,dwars=4,kozijn='#efe9da'))],2500,lijst=[(5,.5,'#d3c9b3'),(14.2,.6,'#d3c9b3'),(24.4,.9,'#d3c9b3')],tot=33)
  A=hoek(B,i);x,y=top3(i,B,3,False)
  trap(B,x,y,8,A[0],[dict(z0=26,z1=33,r=5.2,k='#c4b9a2',lijst=(.6,.6,ZS)),dict(z0=33,z1=42,r=4.4,k='#c4b9a2',open=('boog',1.7,6.5,1,1.2,op),kader=ZS,lijst=(.7,.7,ZS))]);bol(B,'metaal','#5d6a70',x,y,42,4.6,5.5)
  trap(B,x,y,8,A[0],[dict(z0=47,z1=50.5,r=1.2,m='verf',k=WIT),dict(z0=50.5,z1=53.5,r=1.4,r1=.05,m='metaal',k='#5d6a70'),dict(z0=53,z1=53.5,r=.1,m='metaal',k=GOUD,pin=(2.4,GOUD))]);klok(B,x,y,4.45,A[0],40.6,1.6,n=8);return B
def rijks():return simpel('Rijksmuseum','100012237298',('steen','#a2553e'),('pan','#525b63'),('metaal','#7f888c'),dict(w=1.7,h=3.6,vh=6.5,sill=2,pitch=4.,roede=1,dwars=3,kozijn='#dccfae',soort='boog'),2600,lijst=[(k,.4,'#dccfae') for k in(1.2,6,9.5,12.8,16.2)])
def cs():
  B=st('Amsterdam Centraal','100012240311',2600);pand(B,'100012240311',('steen','#a4563f'),('metaal','#59666d'),('metaal','#818b8f'),dict(w=1.6,h=3,vh=5.6,sill=1.6,pitch=3.1,roede=1,dwars=2,kozijn='#dccfae',soort='boog'),[(k,.4,'#dccfae') for k in(1.2,6.4,11.6,16.8)]);return B
def westerkerk():
  i='100012174221';B=simpel('Westerkerk',i,('steen','#96543f'),('pan',LEI),('metaal','#6f777b'),dict(SP,soort='boog',w=2.4,h=9,sill=5,pitch=6.4),2600,lijst=[(0,.7,'#8e8674'),(16.5,.7,ZS)],tot=33);x,y=top3(i,B,40);a=hoek(B,i)[0]
  trap(B,x,y,4,a,[dict(z0=0,z1=31,r=5,k='#96543f',open=('boog',1.8,4,1,22,op),kader=ZS,galm=1,lijst=(1,.7,ZS),hek=(1.4,ZS)),
   dict(z0=31,z1=43,r=4.2,k='#cfc4ac',open=('boog',2.2,7.5,1,1.6,op),kader='#e4dbc6',galm=1,lijst=(.9,.7,'#e4dbc6'),hek=(1.2,'#e4dbc6')),
   dict(z0=43,z1=56,r=3.5,m='verf',k='#d8cfba',open=('boog',1.9,8,1,2,op),kader='#efe8d6',galm=1,lijst=(.8,.6,'#efe8d6')),
   dict(z0=56,z1=68,r=2.8,m='verf',k='#d8cfba',open=('boog',1.6,7,1,2,op),kader='#efe8d6',lijst=(.7,.6,'#efe8d6')),
   dict(z0=68,z1=71,n=8,r=2.4,m='verf',k='#d8cfba'),dict(z0=71,z1=74,n=8,r=2.6,r1=3.1,m='verf',k='#2f5fae'),dict(z0=74,z1=76.5,n=8,r=3.1,r1=2.,m='verf',k='#2f5fae'),dict(z0=76.5,z1=78.2,n=8,r=1.9,r1=.5,m='verf',k=GOUD),dict(z0=78.2,z1=81,r=.3,m='metaal',k=GOUD,pin=(4,GOUD))])
  klok(B,x,y,3.55,a,53,2.8,'#1c2740');return B
def oudekerk():
  i='100012178469';B=simpel('Oude Kerk',i,('steen','#93604b'),('pan',LEI),('metaal','#6f777b'),dict(SP,w=2.4,h=8.5,pitch=5.4),2300,lijst=[(0,.7,'#8e8674')],tot=26);x,y=top3(i,B,3,False);a=hoek(B,i)[0]
  trap(B,x,y,4,a,[dict(z0=0,z1=35,r=5,k='#93604b',open=('spits',1.7,11,2,20,op),kader=ZS,galm=1,lijst=(.8,.6,ZS),hek=(1.4,ZS)),dict(z0=35,z1=46,n=8,r=3.6,m='verf',k='#8f9a94',open=('boog',1.4,7.4,1,1.6,op),kader=WIT,lijst=(.6,.6,WIT)),dict(z0=46,z1=49,n=8,r=3.9,r1=2.2,m='metaal',k=LEI),dict(z0=49,z1=56,n=8,r=2,m='verf',k='#8f9a94',open=('boog',.9,4.8,1,1,op),kader=WIT,lijst=(.5,.5,WIT)),dict(z0=56,z1=58.5,n=8,r=2.3,r1=1,m='metaal',k=LEI),dict(z0=58.5,z1=66,n=8,r=.95,r1=.05,m='metaal',k=LEI),dict(z0=65.8,z1=66,r=.1,m='metaal',k=GOUD,pin=(3,GOUD))]);klok(B,x,y,5.05,a,32.3,2.6);return B
def nieuwekerk():return simpel('Nieuwe Kerk','100012169079',('steen','#a08c74'),('pan',LEI),('metaal','#6f777b'),dict(SP,w=2.6,h=10,pitch=5.4,vh=40),2000,lijst=[(0,.7,'#8e8674')])
def zuider():
  i='100012171559';B=simpel('Zuiderkerk',i,('steen','#96543f'),('pan',LEI),('metaal','#6f777b'),dict(SP,soort='boog',w=2.2,h=6.5,sill=4,pitch=5.6),2200,lijst=[(0,.7,'#8e8674')],tot=25);x,y=top3(i,B,3,False);a=hoek(B,i)[0]
  trap(B,x,y,4,a,[dict(z0=0,z1=27,r=4.2,k='#96543f',open=('boog',1.6,4,1,19,op),kader=ZS,galm=1,lijst=(.9,.6,ZS),hek=(1.3,ZS)),dict(z0=27,z1=40,n=8,r=3.7,k='#c8bda6',open=('boog',1.5,8,1,2,op),kader='#e4dbc6',galm=1,lijst=(.8,.6,'#e4dbc6'),hek=(1.1,'#e4dbc6')),dict(z0=40,z1=50,n=8,r=2.8,m='verf',k='#d8cfba',open=('boog',1.2,6,1,1.6,op),kader=WIT,lijst=(.6,.5,WIT)),dict(z0=50,z1=53,n=8,r=2.9,r1=1.6,m='metaal',k=LEI),dict(z0=53,z1=59,n=8,r=1.5,m='verf',k='#d8cfba',open=('boog',.7,4,1,1,op),lijst=(.4,.4,WIT)),dict(z0=59,z1=66,n=8,r=1.7,r1=.05,m='metaal',k=LEI),dict(z0=65.8,z1=66,r=.1,m='metaal',k=GOUD,pin=(2.6,GOUD))]);klok(B,x,y,4.25,a,24.6,2.4);return B
def munt():
  i='100012168045';B=st('Munttoren',i,1700);GR_w(B,i);trap(B,0,0,8,0,[dict(z0=0,z1=15,r=4.2,k='#96543f',open=('boog',1.2,2.6,1,8,op),kader=ZS,lijst=(.8,.7,ZS)),dict(z0=15,z1=19.5,r=3.9,k='#cfc4ac',lijst=(.6,.5,'#e4dbc6'),hek=(1,'#e4dbc6')),dict(z0=19.5,z1=28,r=2.9,m='verf',k='#cfc4ac',open=('boog',1.3,6,1,1.2,op),kader=WIT,lijst=(.6,.6,WIT)),dict(z0=28,z1=31,r=3.1,r1=1.7,m='metaal',k=LEI),dict(z0=31,z1=35.5,r=1.5,m='verf',k='#cfc4ac',open=('boog',.7,3,1,.8,op),kader=WIT,lijst=(.4,.4,WIT)),dict(z0=35.5,z1=40,r=1.7,r1=.05,m='metaal',k=LEI),dict(z0=39.8,z1=40,r=.1,m='metaal',k=GOUD,pin=(2.4,GOUD))]);klok(B,0,0,3.95,0,17.2,2.1,n=8);return B
def montel():
  i='100012181906';B=st('Montelbaanstoren',i,1700);GR_w(B,i);trap(B,0,0,8,0,[dict(z0=0,z1=15,r=5,k='#96543f',open=('recht',1.1,1.9,1,5,op),kader=ZS,lijst=(.5,.5,ZS),hek=(1.2,ZS)),dict(z0=15,z1=26,r=4.2,k='#a35f48',open=('boog',1.4,5.5,1,3.4,op),kader=ZS,lijst=(.8,.7,ZS),hek=(1.1,ZS)),dict(z0=26,z1=34,r=2.8,m='verf',k='#d8cfba',open=('boog',1.3,5.6,1,1.2,op),kader=WIT,lijst=(.6,.5,WIT)),dict(z0=34,z1=37,r=3,r1=1.6,m='metaal',k=LEI),dict(z0=37,z1=41,r=1.5,m='verf',k='#d8cfba',open=('boog',.7,2.8,1,.6,op),lijst=(.4,.4,WIT)),dict(z0=41,z1=47,r=1.6,r1=.05,m='metaal',k=LEI),dict(z0=46.8,z1=47,r=.1,m='metaal',k=GOUD,pin=(2.4,GOUD))]);klok(B,0,0,4.25,0,24,2,n=8);return B
def GR_w(B,i):GR.wis(B,i,.4)
def waag():return simpel('De Waag','100012171850',('steen','#93604b'),('pan',LEI),('metaal','#6f777b'),dict(w=1.,h=1.9,vh=4.4,sill=1.5,pitch=3.4,roede=1,dwars=2),lijst=[(0,.8,'#a59b88')])
def gooyer():i='100012169758';B=st('De Gooyer',i,2200);GR_w(B,i);molen(B,0,0,235,6.6,14.5,26,4.6,26.6,('#96543f','#6b5a3e','#4a4236'));return B
def rembrandt():return simpel('Rembrandttoren','100012113758',('steen','#8e6a57'),('metaal','#7f888c'),('verf','#8b8d8e'),dict(w=1.9,h=2.1,vh=3.6,sill=.8,pitch=2.5,roede=0,kozijn=None,glas='#33505f'),4500)
def adam():return simpel("A'DAM Toren",'100012071204',('verf','#d5d9da'),('verf','#cdd2d3'),('verf','#b9bfc1'),dict(w=2.3,h=1.6,vh=3.5,sill=1,pitch=2.7,roede=0,kozijn=None,glas='#33464f'),3500)
def eye():return simpel('EYE Filmmuseum','100012237838',('verf','#eef0ee'),('verf','#f2f3f1'),('verf','#eceeec'),None,2600)
def nemo():return simpel('NEMO','100012164988',[(4.5,('steen','#8a5a48')),(99,('metaal','#5f9a86'))],('metaal','#6aa58f'),('steen','#a98a72'),dict(soort='strook',w=9,h=1.,vh=9,sill=2,pitch=2.,marge=2,kozijn=None,glas='#2f4a4c'),2600)
def oba():return simpel('OBA Oosterdok','100012164964',('steen','#cfc3ad'),('verf','#b8b3a6'),('verf','#a9a599'),dict(w=2.2,h=2.6,vh=4.4,sill=1,pitch=2.8,roede=0,kozijn=None,glas='#33464f'),2200)
def beurs():return simpel('Beurs van Berlage','100012171966',('steen','#a4563f'),('pan','#575f63'),('metaal','#777'),dict(w=1.4,h=2.6,vh=4.8,sill=1.4,pitch=3.,roede=1,dwars=2,kozijn='#dccfae'),2300,lijst=[(0,.8,'#a59b88'),(5,.3,'#dccfae')])
def scheepv():return simpel('Scheepvaartmuseum','100012170236',('verf','#d9cfb9'),('pan','#6e4a3c'),('glas','#8fa9b0'),dict(HER,h=2.4,vh=4.4),2300,lijst=[(17,.7,'#f0ead9')])
def scheephuis():return simpel('Scheepvaarthuis','100012244270',('steen','#7d4a3b'),('pan','#4b4a4c'),('metaal','#666'),dict(w=1.2,h=2.6,vh=4.,sill=.9,pitch=2.1,roede=1,dwars=3,kozijn='#c9b88f'),lijst=[(0,1.2,'#8e8674')])
def schreiers():return simpel('Schreierstoren','100012182530',('steen','#93604b'),('pan',LEI),('metaal','#6f777b'),dict(w=.9,h=1.6,vh=4,sill=1.6,pitch=3,roede=1,dwars=2))
def carre():return simpel('Koninklijk Theater Carre','100012165489',('steen','#b9a48a'),('metaal','#6e777a'),('metaal','#7f888c'),dict(w=1.6,h=3.3,vh=6,sill=1.6,pitch=3.4,soort='boog',roede=1,dwars=2),2000,lijst=[(6,.5,'#ece3cd'),(12.4,.7,'#ece3cd')])
def concert():return simpel('Concertgebouw','100012233435',('steen','#a65d45'),('pan','#5a6266'),('metaal','#7f888c'),dict(w=1.6,h=3.4,vh=6.4,sill=1.6,pitch=3.6,soort='boog',roede=1,dwars=2),2000,lijst=[(6,.5,'#e6dcc4'),(12.6,.6,'#e6dcc4')])
def tus():return simpel('Pathe Tuschinski','100012168188',('steen','#5f5a4c'),('pan','#4b4f50'),('metaal','#777'),dict(w=1.2,h=2.8,vh=4.6,sill=1.4,pitch=2.6,roede=1,dwars=3,kozijn='#a9925c'),lijst=[(5,.4,'#a9925c')])
def snoge():return simpel('Portugese Synagoge','100012170255',('steen','#8f4c3a'),('pan','#5d5a57'),('metaal','#777'),dict(w=2.,h=6.5,vh=12,sill=2.5,pitch=4.4,soort='boog',roede=2,dwars=5),lijst=[(16,.7,ZS)])
def amstel():return simpel('Amstel Hotel','100012165491',('verf','#d6c8a8'),('pan','#4f5a60'),('metaal','#7f888c'),HER,2200,lijst=[(5,.4,'#f1ead7'),(14,.7,'#f1ead7')])
def olymp():return simpel('Olympisch Stadion','100012076088',('steen','#a4604a'),('verf','#c9c6bb'),('verf','#bdbab0'),dict(w=1.4,h=1.6,vh=4,sill=1.4,pitch=3.4,roede=1,dwars=1),2500,lijst=[(0,.6,'#8e8674')])
def schouw():return simpel('Internationaal Theater Amsterdam','100012168738',('steen','#a4563f'),('pan','#525b63'),('metaal','#7f888c'),dict(HER,soort='boog',h=3.2,vh=5.4),lijst=[(k,.35,'#dccfae') for k in(1,5.4,10.8)])
def poort():return simpel('Haarlemmerpoort','100012171350',('verf','#ddd3bb'),('pan','#5a6266'),('metaal','#7f888c'),dict(w=1.3,h=2.6,vh=5,sill=1.2,pitch=3,roede=1,dwars=2),lijst=[(9,.6,'#f1ead7')])
def frank():return simpel('Prinsengracht 263-267','100012169587',('steen','#7c4a3a'),('pan','#4d5156'),('metaal','#777'),dict(w=1.2,h=2.3,vh=3.7,sill=.8,pitch=2.,roede=1,dwars=3),900)
def gogh():return simpel('Van Gogh Museum','100012211564',('steen','#b7b0a4'),('verf','#a9a59b'),('verf','#a19d94'),dict(soort='strook',w=9,h=1.6,vh=5,sill=2,pitch=2.4,kozijn=None,glas='#33464f'))
def stedelijk():
  B=simpel('Stedelijk Museum','100012077791',('steen','#a4563f'),('pan','#525b63'),('metaal','#7f888c'),dict(HER,vh=6),lijst=[(k,.35,'#dccfae') for k in(1,6,11)]);pand(B,'100012251804',('verf','#f1f3f3'),('verf','#eceeee'),('verf','#e3e6e6'),None);return B
def trippen():return simpel('Trippenhuis','100012171636',('steen','#a99c86'),('pan','#4d5156'),('metaal','#777'),dict(w=1.4,h=3.2,vh=5.2,sill=1.1,pitch=2.5,roede=1,dwars=3))
ALLE=[paleis,rijks,cs,westerkerk,oudekerk,nieuwekerk,zuider,munt,montel,waag,gooyer,rembrandt,adam,eye,nemo,oba,beurs,scheepv,scheephuis,schreiers,carre,concert,tus,snoge,amstel,olymp,schouw,poort,frank,gogh,stedelijk,trippen]
def maak():
  U=[]
  for f in ALLE:
    try:U.append(f())
    except Exception as e:print('MIS',f.__name__,repr(e)[:200])
  return U
if __name__=='__main__':L=[b for b in maak() if b.d];bewaar(L,sys.argv[1]);print([(b.naam[:12],sum(len(d['c']) for d in b.d.values())) for b in L])
