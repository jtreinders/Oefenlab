import json,urllib.request as R,urllib.parse as P,sys
from concurrent.futures import ThreadPoolExecutor as T
G={'r':(222400,568900,244600,591600)}
def h(a):
  s,dienst,l=a;x=G[s];q=dict(SERVICE='WFS',VERSION='2.0.0',REQUEST='GetFeature',TYPENAMES=l,OUTPUTFORMAT='application/json',SRSNAME='EPSG:28992',BBOX=','.join(map(str,x))+',EPSG:28992',COUNT=20000)
  try:
    d=R.urlopen(R.Request(f'https://geo.rijkswaterstaat.nl/services/ogc/gdr/{dienst}/ows?'+P.urlencode(q),headers={'User-Agent':'Mozilla/5.0 (compatible; kaart-download)'}),timeout=70).read();j=json.loads(d)
    n=l.split(':')[1];json.dump(j,open(f'/tmp/kijk/vaar/{s}_{n}.json','w'));return s,n,len(j['features'])
  except Exception as e:return s,l,str(e)[:90],
L=[x for x in sys.argv[1:]]
for r in T(5).map(h,[(s,l.split(':')[0],l) for l in L for s in G]):print(r)
