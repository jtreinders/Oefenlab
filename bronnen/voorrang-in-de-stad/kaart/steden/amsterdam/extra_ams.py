# wegen, borden, snelheden, bomen, lichten, zebra's en vaarwegen voor Amsterdam
import sys,json,os,glob,zipfile,sqlite3,struct,urllib.request
from concurrent.futures import ThreadPoolExecutor
A='/home/claude/ams/osm/';B=(110000,478000,128500,494000);UA={'User-Agent':'Mozilla/5.0 (compatible; kaart-download)'}
def J(u,h={},n=4):
  import time
  for i in range(n):
    try:return json.load(urllib.request.urlopen(urllib.request.Request(u,headers={**UA,**h}),timeout=200))
    except Exception as e:print('opnieuw',u[:120],e,flush=True);time.sleep(3)
  raise SystemExit('mislukt '+u)
def nwb(q):
  x,y=q;k=0
  while 1:
    d=J(f"https://service.pdok.nl/rws/nationaal-wegenbestand-wegen/wfs/v1_0?service=WFS&version=2.0.0&request=GetFeature&typeNames=wegvakken&outputFormat=application/json&count=1000&startIndex={k}&srsName=EPSG:28992&bbox={x},{y},{x+1300},{y+1300},EPSG:28992");json.dump(d,open(f'{A}m_{x}_{y}_{k}.json','w'));k+=1000
    if len(d['features'])<1000:return
with ThreadPoolExecutor(8) as p:list(p.map(nwb,[(x,y) for x in range(B[0],B[2],1300) for y in range(B[1],B[3],1300)]))
P={}
for f in glob.glob(A+'m_*.json'):
  for e in json.load(open(f))['features']:P[str(int(e['properties']['wvkId']))]=int(e['properties'].get('gmeId') or 0)
gm=sorted(set(P.values())-{0});print('wegvakken',len(P),'gemeenten',gm,flush=True)
def bord(c):return J(f"https://data.ndw.nu/api/rest/static-road-data/traffic-signs/v4/current-state?countyCode=GM{c:04d}",{'Accept':'application/geo+json'})['features']
def borden():
  F=sum(map(bord,gm),[]);json.dump({'features':F},open(A+'signs.json','w'));print('borden',len(F),flush=True)
def laag(naam,uit):
  d=J(f"https://maps.amsterdam.nl/open_geodata/geojson_lnglat.php?KAARTLAAG={naam}&THEMA={uit[1]}");json.dump(d,open(A+uit[0],'w'));print(naam,len(d.get('features',[])),str(d['features'][:1])[:500],flush=True)
def snel():
  os.makedirs('/tmp/snela',exist_ok=True);urllib.request.urlretrieve("https://downloads.rijkswaterstaatdata.nl/wkd/geogegevens/Geopackage/Maximum%20Snelheden/01-12-2026.zip",'/tmp/snela/s.zip');zipfile.ZipFile('/tmp/snela/s.zip').extractall('/tmp/snela')
  c=sqlite3.connect(glob.glob('/tmp/snela/**/Snelheden.gpkg',recursive=True)[0]);V={}
  for i,m,a,b in c.execute(f"select WVK_ID,MAXSHD,VAN,NAAR from Snelheden where GME_ID in ({','.join(map(str,gm))})"):V.setdefault(str(int(i)),[]).append((m,(b or 0)-(a or 0)))
  json.dump(V,open(A+'snelheid.json','w'));print('snelheid',len(V),flush=True)
def zebra():
  os.makedirs('/tmp/vopa',exist_ok=True);urllib.request.urlretrieve('https://downloads.rijkswaterstaatdata.nl/wkd/geogegevens/Geopackage/Voetgangersoversteekplaatsen/01-01-2026.zip','/tmp/vopa/z.zip');zipfile.ZipFile('/tmp/vopa/z.zip').extractall('/tmp/vopa');F=[]
  for w,g in sqlite3.connect(glob.glob('/tmp/vopa/**/*.gpkg',recursive=True)[0]).execute('select WVK_ID,geom from WKD_VOP'):
    if str(int(w)) in P:n=8+[0,32,48,48,64][(g[3]>>1)&7];F.append({'geometry':{'coordinates':list(struct.unpack('<2d',g[n+5:n+21]))}})
  json.dump({'features':F},open(A+'vop.json','w'));print('zebra',len(F),flush=True)
def vaar():
  d=J(f"https://service.pdok.nl/rws/nwbvaarwegen/wfs/v1_0?request=GetFeature&service=WFS&version=2.0.0&typeName=nwbvaarwegen:vaarwegvakken&outputFormat=json&srsName=EPSG:28992&bbox={','.join(map(str,B))},EPSG:28992");json.dump(d,open('/home/claude/vaar_amsterdam.json','w'))
  import collections;print('vaar',len(d['features']),collections.Counter(f['properties']['vwgNaam'] for f in d['features']).most_common(80),flush=True)
def bomen(k):
  x,y=k;F=[];u=f"https://api.data.amsterdam.nl/v1/wfs/bomen/?SERVICE=WFS&VERSION=2.0.0&REQUEST=GetFeature&TYPENAMES=stamgegevens&OUTPUTFORMAT=geojson&SRSNAME=urn:ogc:def:crs:EPSG::28992&COUNT=20000&BBOX={x},{y},{x+1000},{y+1000},urn:ogc:def:crs:EPSG::28992"
  d=J(u);json.dump(d,open(f'{A}ab_{x}_{y}.json','w'));return len(d['features'])
def alleb():
  with ThreadPoolExecutor(5) as p:print('bomen',sum(p.map(bomen,[(x,y) for x in range(B[0],B[2],1000) for y in range(B[1],B[3],1000)])),flush=True)
def veilig(f):
  try:f()
  except BaseException as e:print('MISLUKT',getattr(f,'__name__',f),repr(e)[:300],flush=True)
with ThreadPoolExecutor(6) as p:list(p.map(veilig,[borden,snel,zebra,vaar,alleb,lambda:laag('VERKEERSLICHTEN',('vri.json','verkeerslichten')),lambda:laag('VERKEERSLICHTEN',('vri2.json','verkeer'))]))
print('EXTRAKLAAR')
