import json,os,urllib.request,urllib.parse,sys,zipfile,sqlite3,time
def J(u,t=300,h={}):
  for i in range(4):
    try:return json.load(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0 (compatible; kaart-download)',**h}),timeout=t))
    except Exception as e:
      print('opnieuw',u[:110],e,flush=True);time.sleep(4)
  return {'features':[]}
G='/home/claude/osm/';U='/home/claude/ut/osm/'
def wfs(b,naam):
  a,c,d,e=b;n=0
  for x in range(a,d,2600):
    for y in range(c,e,2600):
      k=0
      while 1:
        q=J(f"https://service.pdok.nl/rws/nationaal-wegenbestand-wegen/wfs/v1_0?service=WFS&version=2.0.0&request=GetFeature&typeNames=wegvakken&outputFormat=application/json&count=1000&startIndex={k}&srsName=EPSG:28992&bbox={x},{y},{min(d,x+2600)},{min(e,y+2600)},EPSG:28992");json.dump(q,open(f'{naam}{x}_{y}_{k}.json','w'));n+=len(q['features']);k+=1000
        if len(q['features'])<1000:break
  print('nwb',naam,n,flush=True)
BG,BU=(223400,569900,244100,591100),(122900,445400,146600,468100)
for f in os.listdir(G):
  if f.startswith(('m_','n_')):os.remove(G+f)
for f in os.listdir(U):
  if f.startswith('m_'):os.remove(U+f)
wfs(BG,G+'m_');wfs(BU,U+'m_')
b=','.join(map(str,BG))
for n in('Bomen','Lichtmasten','Verkeerslichten'):
  q=J(f"https://maps.groningen.nl/geoserver/geo-data/ows?service=WFS&version=1.0.0&request=GetFeature&typeName=geo-data:{n}%20gemeente%20Groningen&maxFeatures=1000000&outputFormat=application/json&srsName=EPSG:28992&bbox={b}&format_options=id_policy:reference_no=false");print(n,len(q['features']),flush=True)
  if q['features']:json.dump(q,open(G+f'g_{n}.json','w'))
import glob as _g
def gem(D):
  R=set()
  for f in _g.glob(D+'m_*.json'):
    for e in json.load(open(f))['features']:
      if e['properties'].get('gmeId'):R.add(int(e['properties']['gmeId']))
  return sorted(R)
GM={'g':gem(G),'u':gem(U)};print(GM,flush=True)
S={k:[f'GM{v:04d}' for v in GM[k]] for k in GM}
for k,D in(('g',G),('u',U)):
  F=[]
  for c in S[k]:q=J(f"https://data.ndw.nu/api/rest/static-road-data/traffic-signs/v4/current-state?countyCode={c}",h={'Accept':'application/geo+json'});F+=q['features'];print(c,len(q['features']),flush=True)
  json.dump({'type':'FeatureCollection','features':F},open(D+'signs.json','w'))
k=0;[os.remove(U+f) for f in os.listdir(U) if f.startswith('b_')]
while 1:
  q=J(f"https://services-eu1.arcgis.com/SMnoOtmU2UWf0vRp/arcgis/rest/services/bomenkaart_2026/FeatureServer/0/query?where=1%3D1&geometry={BU[0]},{BU[1]},{BU[2]},{BU[3]}&geometryType=esriGeometryEnvelope&inSR=28992&spatialRel=esriSpatialRelIntersects&outFields=Nederlands,plantjaar,Buurtnaam,Wijknaam&orderByFields=OBJECTID&resultOffset={k}&resultRecordCount=2000&f=geojson&outSR=28992");json.dump(q,open(U+f'b_{k}.json','w'));k+=2000
  if len(q.get('features',[]))<2000:break
print('bomen utrecht',k,flush=True)
for h in("https://geodata.provincie-utrecht.nl/geoserver/ows","https://services.geodata-utrecht.nl/geoserver/ows"):
  try:
    q=json.load(urllib.request.urlopen(f"{h}?service=WFS&version=2.0.0&request=GetFeature&typeNames=v01_1_mobiliteit:Schwung_VRIs&outputFormat=application/json&srsName=EPSG:28992",timeout=60));F=[f for f in q['features'] if BU[0]<f['geometry']['coordinates'][0]<BU[2] and BU[1]<f['geometry']['coordinates'][1]<BU[3]];json.dump(F,open(U+'schwung.json','w'));print('schwung',len(F),flush=True);break
  except Exception as e:print(h,e)
os.makedirs('/tmp/snel',exist_ok=True);urllib.request.urlretrieve("https://downloads.rijkswaterstaatdata.nl/wkd/geogegevens/Geopackage/Maximum%20Snelheden/01-12-2026.zip",'/tmp/snel/s.zip');zipfile.ZipFile('/tmp/snel/s.zip').extractall('/tmp/snel')
import glob
c=sqlite3.connect(glob.glob('/tmp/snel/**/Snelheden.gpkg',recursive=True)[0])
for D,gs in((G,tuple(GM['g'])),(U,tuple(GM['u']))):
  V={}
  for i,m,a,b in c.execute(f"select WVK_ID,MAXSHD,VAN,NAAR from Snelheden where GME_ID in {gs}"):V.setdefault(str(int(i)),[]).append((m,(b or 0)-(a or 0)))
  json.dump(V,open(D+'snelheid.json','w'));print('snelheid',len(V),flush=True)
import shutil;shutil.rmtree('/tmp/snel');print('EXTRAKLAAR')
