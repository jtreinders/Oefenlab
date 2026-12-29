# afmaak.py: net.bin voor de grotere kaart van Groningen (net2.json + dorpen, scholen en kaartstukken)
import json,gzip,os,sys
from pyproj import Transformer
T=Transformer.from_crs(4326,28992,always_xy=True);S='/tmp/site.r/voorrang-in-de-stad/'
from gebied import OX,OY,binnen,inkern,RING,KERN
D=json.load(open('app2/net2.json'));n=0
for w in D['wegen']:w.pop('nieuw',None)
D['blok']=sorted(f'{i}_{j}' for i,j in RING|KERN)
B=[list(b) for b in json.load(gzip.open('core.bin'))['buurt']]
for e in sorted(json.load(open('osm/plaatsen.json'))['elements'],key=lambda e:{'town':0,'village':1}.get(e['tags']['place'],2)):
  x,y=T.transform(e['lon'],e['lat']);x-=OX;y-=OY
  if e['tags']['place']!='hamlet' and binnen(x,y,0) and not inkern(x,y,0) and e['tags'].get('name') not in {b[0] for b in B}:B.append([e['tags']['name'],round(x),round(y)]);n+=1
D['buurt']=B;P=json.load(gzip.open('core.bin'))['school'];m=len(P)
for e in json.load(open('osm/scholen.json'))['elements']:
  q=e.get('center',e);x,y=T.transform(q['lon'],q['lat']);x-=OX;y-=OY
  if binnen(x,y,0) and all((x-a)**2+(y-b)**2>3600 for a,b in P):P.append([round(x),round(y)])
D['school']=P
f=S+'net.bin'
if os.path.exists(f):os.remove(f)
open(f,'wb').write(gzip.compress(json.dumps(D,separators=(',',':'),ensure_ascii=False).encode(),9));print('dorpen',n,[b[0] for b in B[-n:]],'scholen',m,'->',len(P),'net',os.path.getsize(f)//1000,'kB')
