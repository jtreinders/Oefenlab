# haalkort.py <werkmap> <blokken.json>: alleen wat blok3 per tegel nodig heeft als bgt.pkl er al is
import sys,os,json;W,f=sys.argv[1:3];os.chdir(W);sys.path.insert(0,W)
import haal,gebied;from haal import get,pag,crs;from concurrent.futures import ThreadPoolExecutor
S=500;X0,Y0=getattr(gebied,'BX',haal.X0),getattr(gebied,'BY',haal.Y0)
def b(q):
  i,j=q;x,y=X0+i*S,Y0+j*S;B=f"{x},{y},{x+S},{y+S}";n=f'stad/{i}_{j}'
  pag(f"https://api.pdok.nl/lv/bgt/ogc/v1/collections/spoor/items?f=json&limit=1000&bbox={B}&bbox-crs={crs}&crs={crs}",f'{n}_spoor')
  pag(f"https://archive.3dbag.nl/v20250903/api/features/collections/pand/items?bbox={B}&limit=100",f'{n}_bag')
  for c in('dsm_05m','dtm_05m'):get(f"https://service.pdok.nl/rws/ahn/wcs/v1_0?service=WCS&version=2.0.1&request=GetCoverage&coverageId={c}&format=image/tiff&subset=x({x},{x+S})&subset=y({y},{y+S})",f'{n}_{c}.tif')
  get(f"https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0?service=WMS&version=1.3.0&request=GetMap&layers=Actueel_orthoHR&styles=&crs=EPSG:28992&bbox={B}&width=2048&height=2048&format=image/jpeg",f'{n}.jpg');print('ok',q,flush=True)
with ThreadPoolExecutor(10) as p:list(p.map(b,json.load(open(f))))
print('ALLES')
