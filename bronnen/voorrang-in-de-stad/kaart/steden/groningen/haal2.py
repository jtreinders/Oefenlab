import sys,json,os,time
from shapely.geometry import shape,box
from concurrent.futures import ThreadPoolExecutor
import haal
from haal import get,pag,crs
C={'amsterdam':('/home/claude/ams',119000,484500,'wegdeel begroeidterreindeel waterdeel ondersteunendwegdeel spoor paal'),'groningen':('/home/claude',231500,580500,'wegdeel begroeidterreindeel waterdeel ondersteunendwegdeel paal'),'utrecht':('/home/claude/ut',134000,453000,'wegdeel begroeidterreindeel waterdeel ondersteunendwegdeel spoor paal')}
def lijst(st):
  X0,Y0=C[st][1:3];g=max((shape(f['geometry']) for f in json.load(open(f'/home/claude/kern_{st}.json'))),key=lambda g:g.area);a,b,c,d=g.bounds
  S={(i,j) for i in range(int((a-X0)//500),int((c-X0)//500)+1) for j in range(int((b-Y0)//500),int((d-Y0)//500)+1) if g.intersection(box(X0+i*500,Y0+j*500,X0+i*500+500,Y0+j*500+500)).area>25000}
  oud={tuple(map(int,f[:-4].split('_'))) for f in os.listdir('/home/claude/app2/blok' if st=='groningen' else '/home/claude/ut/uit/blok')} if not os.path.exists(f'/home/claude/oud_{st}.json') else {tuple(q) for q in json.load(open(f'/home/claude/oud_{st}.json'))}
  if not os.path.exists(f'/home/claude/oud_{st}.json'):json.dump(sorted(oud),open(f'/home/claude/oud_{st}.json','w'))
  S|=oud
  for _ in range(2):S|={(i+u,j+v) for i,j in S for u in(-1,0,1) for v in(-1,0,1) if sum((i+u+p,j+v+q) in S for p in(-1,0,1) for q in(-1,0,1) if p or q)>=5}
  return sorted(S),oud
def blok(a):
  st,i,j=a;D,X0,Y0,cs=C[st];x,y=X0+i*500,Y0+j*500;B=f"{x},{y},{x+500},{y+500}";n=f'{D}/stad/{i}_{j}'
  if os.path.exists(n+'.klaar'):return
  for c in cs.split():pag(f"https://api.pdok.nl/lv/bgt/ogc/v1/collections/{c}/items?f=json&limit=1000&bbox={B}&bbox-crs={crs}&crs={crs}",f'{n}_{c}')
  pag(f"https://archive.3dbag.nl/v20250903/api/features/collections/pand/items?bbox={B}&limit=100",f'{n}_bag')
  for c in('dsm_05m','dtm_05m'):get(f"https://service.pdok.nl/rws/ahn/wcs/v1_0?service=WCS&version=2.0.1&request=GetCoverage&coverageId={c}&format=image/tiff&subset=x({x},{x+500})&subset=y({y},{y+500})",f'{n}_{c}.tif')
  get(f"https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0?service=WMS&version=1.3.0&request=GetMap&layers=Actueel_orthoHR&styles=&crs=EPSG:28992&bbox={B}&width=2048&height=2048&format=image/jpeg",f'{n}.jpg')
  open(n+'.klaar','w').write('1');print(st,i,j,round(time.time()-T),flush=True)
T=time.time()
if __name__=='__main__':
  L=[]
  for st in('groningen','utrecht'):S,o=lijst(st);print(st,len(S),'nieuw',len(set(S)-o),flush=True);L+=[(st,*q) for q in S]
  with ThreadPoolExecutor(5) as p:list(p.map(blok,L))
  print('ALLES')
