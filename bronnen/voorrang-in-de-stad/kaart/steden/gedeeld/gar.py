import json,sys,time,os,collections as C
from concurrent.futures import ThreadPoolExecutor
from probe_g import G
W="https://geo.rijkswaterstaat.nl/services/ogc/gdr/geografische_areaalregistratie/ows?service=WFS&version=2.0.0&request=GetFeature&outputFormat=application/json&srsName=EPSG:28992"
R={'g':(228400,574900,239100,586100),'u':(127900,450400,141600,463100),'a':(110000,478000,128500,494000)}
L='markering_lijn markering_punt markering_vlak meubilair_lijn meubilair_punt verharding_vlak breuklijn licht_punt geleideconstructie'.split()
K='type type_2 niveau rotatie infox1 infox3 infox4 lengte lichtpunthoogte globalid datum_mutatie datum_inwinning datumaanleg functie breedte hoogte nummer rwsnummer opkunstwerk overigkenmerk'.split()
def h(a):
  s,l,x,y=a;b=R[s]
  for i in range(4):
    try:
      F=json.loads(G(f"{W}&typeNames=geografische_areaalregistratie:{l}&count=50000&bbox={x},{y},{min(x+1500,b[2])},{min(y+1500,b[3])},EPSG:28992",120))['features']
      return s,l,[({k:f['properties'].get(k) for k in K if f['properties'].get(k) not in(None,'','Geen informatie','Niet van toepassing','7777-01-01T00:00:00+01:00')},f['geometry'],f['id']) for f in F]
    except Exception as e:q=e
  print('MIS',a,str(q)[:80],flush=True);return s,l,[]
for s in sys.argv[1:]:
  b=R[s];T=[(s,l,x,y) for l in L for x in range(b[0],b[2],1500) for y in range(b[1],b[3],1500)];U={};t=time.time()
  with ThreadPoolExecutor(12) as p:
    for _,l,F in p.map(h,T):
      for a,g,i in F:U.setdefault(l,{})[i]=(a,g)
  for l,d in U.items():
    json.dump(list(d.values()),open(f'gar/{s}_{l}.json','w'));print(s,l,len(d),C.Counter(a.get('type') for a,_ in d.values()).most_common(14),flush=True)
  print(s,round(time.time()-t),'s',flush=True)
