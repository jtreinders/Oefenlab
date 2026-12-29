# stationsweg.py [wegdek.bin]: belijning Stationsweg Groningen, overgetekend van de luchtfoto 2026 (PDOK, CC BY 4.0). Coordinaten zijn beeldpunten per foto-uitsnede van 110 x 70 m.
import json,gzip,sys,math
F=sys.argv[1] if len(sys.argv)>1 else '/tmp/site.AT8z/voorrang-in-de-stad/wegdek.bin';G=json.loads(gzip.open(F).read());N=json.loads(gzip.open(F.replace('wegdek','net')).read())
K=1800/110;O=dict(a=(455,270),b=(555,245),c=(655,235),d=(755,240),e=(855,260),f=(945,285));WG=[2169,2174,2198,2217,2218,2228,2248,5956,5974,5994,6003]
Z=[(N['wegen'][i]['p'][2*k]/10,N['wegen'][i]['p'][2*k+1]/10,z/10) for i in WG for k,z in enumerate(N['wegen'][i].get('zz') or [0]*(len(N['wegen'][i]['p'])//2))]
def m(s):
  R=[];f=None
  for t in s.split():
    if t in O:f=t;continue
    x,y=map(float,t.split(','));X,Y=O[f][0]-500+x/K,581000+O[f][1]-y/K-582500;R.append((X,Y,min(Z,key=lambda q:(q[0]-X)**2+(q[1]-Y)**2)[2]))
  return R
def dicht(P,st=4):
  R=[P[0]]
  for a,b in zip(P,P[1:]):
    n=max(1,int(math.dist(a[:2],b[:2])//st))
    for k in range(1,n+1):
      X,Y=a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n;R.append((X,Y,min(Z,key=lambda q:(q[0]-X)**2+(q[1]-Y)**2)[2]))
  return R
def pak(P):
  q=[round(v*100) for v in P[0]];R=list(q)
  for p in P[1:]:
    n=[round(v*100) for v in p];R+=[b-a for a,b in zip(q,n)];q=n
  return R
L=[];V=[];A=[]
def lijn(s,w=12,aan=0,los=0,P=None):L.append([w,aan,los]+pak(dicht(P or m(s))))
def dub(s):
  P=dicht(m(s))
  for d in(-.13,.13):
    Q=[]
    for i,p in enumerate(P):
      a,b=P[max(0,i-1)],P[min(len(P)-1,i+1)];l=math.dist(a[:2],b[:2]);Q.append((p[0]-(b[1]-a[1])/l*d,p[1]+(b[0]-a[0])/l*d,p[2]))
    L.append([12,0,0]+pak(Q))
def str_(s):lijn(s,12,100,290)
# west: drie stroken naar het westen
lijn('a 580,228 528,372',30);lijn('a 420,220 580,272 640,300');lijn('a 430,287 560,330 640,355')
str_('a 640,300 897,392 1022,437 1470,597 1725,687 b 343,377 550,446 800,533 1060,627 1315,717 1515,784')
str_('a 640,355 885,443 1011,488 1456,648 1583,693 b 343,425 610,521 678,545');dub('b 703,555 855,608');str_('b 913,629 1040,675 1168,720 1296,764')
dub('a 695,435 860,493 1060,562 1250,625 1470,690 1640,745 b 130,380 400,470');dub('b 685,600 855,653 1000,695 1200,752 1360,790')
lijn('b 1360,792 1480,803 1600,822 1800,855 c 160,692 330,707 500,712 640,713',90)
# midden: bus- en autostrook naar het oosten
lijn('b 670,655 705,664 770,688 900,730 1025,765 1155,800 1290,830 1420,860 1550,883 1685,903 1750,910 c 10,732 150,750 320,764 480,773',15,180,220);lijn('c 515,775 620,776 1040,766')
lijn('b 1000,813 1150,850 1350,895 1550,935 1800,965 c 165,800 330,815 540,828');lijn('c 998,712 1000,822',30);lijn('c 1068,705 1070,830',30)
lijn('c 95,622 165,635 330,652 500,650 740,637 920,630')
for s in('c 1365,697 1660,683 1660,728 1370,748 1365,697','c 1365,697 1660,728','c 1370,748 1660,683','d 188,752 425,727 428,772 190,800 188,752','d 188,752 428,772','d 190,800 425,727'):lijn(s)
# oost: middenstreep en twee busstroken
lijn('d 177,658 178,695',30);lijn('d 177,658 640,632 905,612');dub('d 430,693 650,675 830,665 1100,647 1400,628 1600,610 1800,585 e 164,912 320,877 440,850');lijn('d 430,718 700,680 830,667')
lijn('d 190,795 475,768 800,720 1000,700 1350,680 1600,660 1800,633 e 164,960 330,922 540,870 755,817');lijn('d 205,858 540,812 830,772 1000,755 1370,730 1600,711 1800,680 e 164,1007 330,980 540,927 717,878')
lijn('e 440,850 700,740 855,685 980,635 1200,550 1490,432');dub('e 888,720 1135,640 1270,575 1410,510')
V.append([20]+pak(m('e 440,848 700,742 830,697 780,752 740,768 600,803')))
str_('e 965,747 1095,700 1330,603 1520,525');lijn('e 1380,543 1395,580',30)
str_('e 1590,455 1655,430 f 310,820 370,785 545,690 665,635 783,588 903,540 1023,492');lijn('f 1080,470 1215,420 1330,373')
str_('f 268,893 392,834 512,767 625,712 741,660 861,611 980,565 1040,542');lijn('f 1095,520 1237,470');lijn('f 1230,412 1247,460',30);lijn('f 1350,420 1365,465',30)
def richt(X,Y):
  b=min(((math.hypot(P[k][0]-X,P[k][1]-Y),math.degrees(math.atan2(P[k+1][1]-P[k][1],P[k+1][0]-P[k][0]))) for q in ALL for P in[q] for k in range(len(P)-1)),key=lambda t:t[0]);return b[1]
ALL=[dicht(m(s)) for s in('a 695,435 1060,562 1640,745 b 400,470 685,600 1000,695 1360,790 1800,855 c 330,707 640,713 1040,766','d 430,693 1100,647 1800,585 e 440,850 888,720 1410,510 f 268,893 512,767 1237,470')]
def pijl(so,s,west):
  x,y,z=m(s)[0];h=(richt(x,y)+(180 if west else 0))%360;A.append([so,round(x*100),round(y*100),round(z*100),round(h),62])
for so,s in(('R','a 700,290'),('D','a 680,337'),('L','a 665,390'),('R','a 1335,520'),('D','a 1310,568'),('L','a 1290,615'),('R','a 1680,640'),('D','a 1655,695'),('L','a 1645,742'),('DR','b 845,522'),('L','b 830,570'),('L','b 815,612'),('L','e 1078,622')):pijl(so,s,True)
for so,s in(('D','c 880,743'),('L','e 1705,417'),('D','e 1720,460'),('L','f 645,615'),('D','f 665,660'),('R','f 680,708'),('L','f 1105,432'),('D','f 1120,480'),('R','f 1130,528')):pijl(so,s,False)
# het woord BUS, leesbaar voor wie eraan komt rijden
LT={'B':[[(0,0),(0,1),(.7,1),(1,.85),(1,.65),(.7,.5),(0,.5)],[(.7,.5),(1,.35),(1,.15),(.7,0),(0,0)]],'U':[[(0,1),(0,.15),(.3,0),(.7,0),(1,.15),(1,1)]],'S':[[(1,.85),(.7,1),(.3,1),(0,.85),(0,.65),(.3,.5),(.7,.5),(1,.35),(1,.15),(.7,0),(.3,0),(0,.15)]]}
def woord(s,west):
  x,y,z=m(s)[0];h=math.radians(richt(x,y)+(180 if west else 0));c,n=math.cos(h),math.sin(h)
  for k,l in enumerate('BUS'):
    for S in LT[l]:
      P=[]
      for u,v in S:
        r=(k-1)*.72+(u-.5)*.5;f=(v-.5)*1.7;P.append((x+f*c+r*n,y+f*n-r*c,z))
      L.append([13,0,0]+pak(P))
for s,w in(('b 1545,905',0),('c 435,800',0),('d 700,765',0),('d 1065,722',0),('d 1768,663',0),('e 130,988',0),('e 1120,603',1)):woord(s,w)
ids=set(WG);G['wg']=sorted(set(G['wg'])|ids)
def bij(x,y):return any(math.hypot(x/100-q[0],y/100-q[1])<8 for q in Z)
o=len(G['p']);G['p']=[p for p in G['p'] if not bij(p[1],p[2])]+A
if G.get('sw'):a,b=G['sw'];G['l']=G['l'][:a];G['v']=G['v'][:b]
G['sw']=[len(G['l']),len(G['v'])];G['l']+=L;G['v']+=V
open(F,'wb').write(gzip.compress(json.dumps(G,separators=(',',':'),ensure_ascii=False).encode(),9));print('Stationsweg:',len(L),'lijnen',len(A),'pijlen; oude pijlen weg',o-len(G['p'])+len(A))
