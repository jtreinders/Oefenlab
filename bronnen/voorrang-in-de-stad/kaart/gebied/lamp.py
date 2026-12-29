# lantaarns: BGT-lichtmasten plus een schatting langs straten met huizen eraan
import json,glob,math,pickle
from shapely.geometry import LineString,Point,shape
from shapely.strtree import STRtree
from gebied import *
P=[];s=set()
for g in glob.glob('stad/*_paal_*.json'):
  for e in json.load(open(g))['features']:
    if e['properties'].get('plus_type')=='lichtmast' and e['id'] not in s:s.add(e['id']);P.append(tuple(e['geometry']['coordinates'][:2]))
pt=[]
for g in glob.glob('stad/*_bag_*.json'):
  T=json.load(open(g));tr=T.get('metadata',{}).get('transform') or T.get('transform')
  for f in T.get('features',[]):
    v=f.get('vertices') or []
    if v:pt.append(Point(v[0][0]*tr['scale'][0]+tr['translate'][0]-OX,v[0][1]*tr['scale'][1]+tr['translate'][1]-OY))
ST=STRtree(pt);print('panden',len(pt),pt[:1])
L=[Point(x-OX,y-OY) for x,y in P];n=0
for w in json.load(open('net.json'))['wegen']:
  if w['t'] in('FP','NRB') :continue
  l=LineString([(w['p'][i]/10,w['p'][i+1]/10) for i in range(0,len(w['p']),2)]);d=14;k=0
  while d<l.length-8:
    a=l.interpolate(d)
    if len(ST.query(a.buffer(38)))>=3:
      b=l.interpolate(d+.5);h=math.atan2(b.y-a.y,b.x-a.x);z=1 if k%2 else -1;q=Point(a.x-math.sin(h)*z*(w['w']/2+.7),a.y+math.cos(h)*z*(w['w']/2+.7))
      if not any(q.distance(o)<14 for o in L[-60:]):L.append(q);n+=1
      k+=1;d+=30
    else:d+=12
json.dump({'type':'FeatureCollection','features':[{'type':'Feature','geometry':{'type':'Point','coordinates':[round(p.x+OX,2),round(p.y+OY,2)]},'properties':{'LICHTPUNT_SOORT':'Lichtmast'}} for p in L]},open('osm/g_Lichtmasten.json','w'));print('bgt',len(P),'geschat',n)
pickle.dump([],open('waterz.pkl','wb'))
