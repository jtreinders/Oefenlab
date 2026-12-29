import sys
sys.path.insert(0,'.')
from gebied import OX,OY
UIT=sys.argv[1]
import json,glob,collections as C
from shapely.geometry import LineString,Point
from shapely.strtree import STRtree
V=json.load(open('osm/snelheid.json'));S={}
for f in glob.glob('osm/m_*.json'):
  for e in json.load(open(f))['features']:
    g=e['geometry'];q=g['coordinates'][0] if g['type']=='MultiLineString' else g['coordinates'];S[str(int(e['properties']['wvkId']))]=(LineString([(x[0]-OX,x[1]-OY) for x in q]),e['properties']['sttNaam'])
K=[k for k in S if k in V];T=STRtree([S[k][0] for k in K]);N=json.load(open(UIT));ct=C.Counter()
for w in [q for q in N['wegen'] if q.get('nieuw')]:
  l=LineString([(w['p'][i]/10,w['p'][i+1]/10) for i in range(0,len(w['p']),2)]);v=C.Counter()
  for t in(.1,.3,.5,.7,.9):
    p=l.interpolate(t,normalized=True);r=sorted((S[K[j]][0].distance(p)+(0 if S[K[j]][1]==w['n'] else 5),K[j]) for j in T.query(p.buffer(9)))
    if r and r[0][0]<9:
      m=max(V[r[0][1]],key=lambda q:q[1])[0]
      try:v[int(m)]+=1
      except(TypeError,ValueError):pass
  if v and w['t']!='FP':w['sn']=v.most_common(1)[0][0]
  ct[(w['t'],w.get('sn'))]+=1
print(ct.most_common(14));json.dump(N,open(UIT,'w'),separators=(',',':'),ensure_ascii=False)
