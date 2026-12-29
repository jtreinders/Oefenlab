import gzip,urllib.request,json,os,sys,time
from concurrent.futures import ThreadPoolExecutor
X0,Y0,NX,NY,S=231500,580500,8,8,500
crs='http://www.opengis.net/def/crs/EPSG/0/28992'
def get(u,f,tries=5):
  if os.path.exists(f) and os.path.getsize(f)>0:return f
  for i in range(tries):
    try:
      r=urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0 (compatible; kaart-download)','Accept-Encoding':'gzip'}),timeout=120);d=r.read();d=gzip.decompress(d) if r.headers.get('Content-Encoding')=='gzip' else d;open(f+'.t','wb').write(d);os.rename(f+'.t',f);return f
    except Exception as e:
      if i==tries-1:print('MIS',f,e,flush=True);return None
      time.sleep(3*(i+1))
def pag(u,b):
  i=0
  while u:
    f=get(u,f'{b}_{i}.json');i+=1
    if not f:return
    d=json.load(open(f));u=next((l['href'] for l in d.get('links',[]) if l['rel']=='next'),None)
    if u:u=u.replace('http://','https://') if u.startswith('http://archive') or u.startswith('http://api') else u
def blok(ij):
  i,j=ij;x,y=X0+i*S,Y0+j*S;B=f"{x},{y},{x+S},{y+S}";n=f'stad/{i}_{j}'
  for c in 'wegdeel begroeidterreindeel waterdeel ondersteunendwegdeel paal'.split():
    pag(f"https://api.pdok.nl/lv/bgt/ogc/v1/collections/{c}/items?f=json&limit=1000&bbox={B}&bbox-crs={crs}&crs={crs}",f'{n}_{c}')
  pag(f"https://archive.3dbag.nl/v20250903/api/features/collections/pand/items?bbox={B}&limit=100",f'{n}_bag')
  for c in('dsm_05m','dtm_05m'):get(f"https://service.pdok.nl/rws/ahn/wcs/v1_0?service=WCS&version=2.0.1&request=GetCoverage&coverageId={c}&format=image/tiff&subset=x({x},{x+S})&subset=y({y},{y+S})",f'{n}_{c}.tif')
  get(f"https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0?service=WMS&version=1.3.0&request=GetMap&layers=Actueel_orthoHR&styles=&crs=EPSG:28992&bbox={B}&width=2048&height=2048&format=image/jpeg",f'{n}.jpg')
  open(f'{n}.klaar','w').write('1');print('klaar',ij,round(time.time()-T),flush=True)
T=time.time()
if __name__=='__main__':
  L=sorted(((i,j) for i in range(NX) for j in range(NY)),key=lambda q:(q[0]-2.5)**2+(q[1]-6)**2)
  with ThreadPoolExecutor(4) as p:list(p.map(blok,L))
  print('ALLES')
