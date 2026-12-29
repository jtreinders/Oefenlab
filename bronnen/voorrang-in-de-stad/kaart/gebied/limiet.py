import json,gzip,re,glob
from shapely.geometry import LineString,Point
from shapely.strtree import STRtree
s=open('lamp.py').read();exec(s[s.index("import json"):s.index("L=[Point")])
N=json.load(open('uit/net.json'));n=0;R=[]
for w in N['wegen']:
  if w['t']!='RB' or w.get('sn')!=30:continue
  l=LineString([(w['p'][i]/10,w['p'][i+1]/10) for i in range(0,len(w['p']),2)])
  if l.length>60 and len(ST.query(l.buffer(35),predicate='intersects'))/l.length<1/45:w['sn']=60;n+=1;R.append((round(l.length),round(l.interpolate(.5,normalized=True).x),round(l.interpolate(.5,normalized=True).y),w['n']))
print('buiten de kom',n,sorted(R)[-6:]);D='uit/'
for f,o in(('net.bin',N),('wegdek.bin',None),('gebouwen.bin',[])):json.dump(o,gzip.open(D+f,'wt'),separators=(',',':'))
