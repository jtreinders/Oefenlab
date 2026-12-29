# kruisingen die nu ruimte hebben en in de proefberekening niet meer: beschermen
import json,sys,gzip
from shapely.geometry import LineString;from shapely.strtree import STRtree
m=sys.argv[1];o={'gr':'','ut2':'_u','ams':'_a'}[m]
O=json.load(gzip.open('/tmp/site.AT8z/voorrang-in-de-stad/'+{'gr':'','ut2':'utrecht/','ams':'amsterdam/'}[m]+'net.bin'))['wegen']
old={(q[8],q[9]) for q in json.load(open('kr_%s.json'%o[1:]))}
import os
f=f'/home/claude/{m}/besch.json';B=json.load(open(f)) if os.path.exists(f) else []
h={(b[0],b[1]) for b in B}
def z(w,x,y):
  if not w.get('zz'):return 0
  q=w['p'];k=min(range(len(q)//2),key=lambda k:(q[2*k]/10-x)**2+(q[2*k+1]/10-y)**2);return w['zz'][k]/10
for q in json.load(open(f'krn_{m}.json')):
  i,j=q[8],q[9]
  if (i,j) in old or (i,j) in h:continue
  if (q[1]>=2.2):continue
  a,b=z(O[i],q[6],q[7]),z(O[j],q[6],q[7]);B.append([i,j,q[6],q[7],a,b]);print(m,'beschermd',q[2],q[4],a,b)
json.dump(B,open(f,'w'))
