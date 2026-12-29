"""Vervangt de borden in een bestaande net.bin door de volledige reeks uit bordcode.py. Gebruik: borden_erbij.py <signs.json> <gebied.py> <net.bin in> <net.bin uit>"""
import sys,json,gzip,math,collections as C
from pyproj import Transformer
from bordcode import bordcode
sg,geb,van,naar=sys.argv[1:];G={};exec(open(geb).read(),G);OX,OY=G['OX'],G['OY']
N=json.loads(gzip.decompress(open(van,'rb').read()));T=Transformer.from_crs(4326,28992,always_xy=True)
R=C.defaultdict(list) # hoogte van de weg, per vak van 20 m
for w in N['wegen']:
  z=w.get('zz')
  for i in range(0,len(w['p']),2):x,y=w['p'][i]/10,w['p'][i+1]/10;R[(x//20,y//20)].append((x,y,z[i//2]/10 if z else 0,w['w']))
def hoogte(x,y):
  b=None
  for u in(-1,0,1):
    for v in(-1,0,1):
      for a,c,z,w in R.get((x//20+u,y//20+v),()):
        d=math.hypot(a-x,c-y)
        if b is None or d<b[0]:b=(d,z)
  return b[1] if b and b[0]<18 else 0
oud={(b[0][:2],round(b[1]),round(b[2])):b[4] for b in N['borden'] if len(b)>4};B=[b for b in N['borden'] if b[0]=='L2'];gezien={(round(b[1]),round(b[2])) for b in B};n0=len(N['borden'])
for f in json.load(open(sg))['features']:
  p=f['properties'];c=bordcode(p)
  if not c:continue
  x,y=T.transform(*f['geometry']['coordinates'][:2]);x-=OX;y-=OY
  if not G['binnen'](x,y,0) or c=='L2' and (round(x),round(y)) in gezien:continue
  z=oud.get((c[:2],round(x),round(y)));z=round(hoogte(x,y),1) if z is None else z;B.append([c,round(x,1),round(y,1),int(p.get('bearing') or 0)]+([z] if z else []))
N['borden']=B;open(naar,'wb').write(gzip.compress(json.dumps(N,separators=(',',':'),ensure_ascii=False).encode(),9));print(n0,'->',len(B),C.Counter(b[0] for b in B).most_common(8))
