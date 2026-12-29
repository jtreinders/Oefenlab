import haal,json,glob
from haal import pag,crs
from concurrent.futures import ThreadPoolExecutor
from gebied import *
def f(q):
  i,j=q;x,y=BX+i*500,BY+j*500
  pag(f"https://api.pdok.nl/lv/bgt/ogc/v1/collections/vegetatieobject_punt/items?f=json&limit=1000&bbox={x},{y},{x+500},{y+500}&bbox-crs={crs}&crs={crs}",f'stad/{i}_{j}_veg')
with ThreadPoolExecutor(4) as p:list(p.map(f,VAK))
n=0;t={}
for g in glob.glob('stad/*_veg_*.json'):
  for e in json.load(open(g))['features']:n+=1;k=e['properties'].get('plus_type') or e['properties'].get('type');t[k]=t.get(k,0)+1
print(n,t)
