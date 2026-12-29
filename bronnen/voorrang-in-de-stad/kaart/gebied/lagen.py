# Wegen (NWB), verkeersborden (NDW) en maximumsnelheden (WKD, Rijkswaterstaat) voor het gebied.
import json,os,sys,time,shutil,zipfile,sqlite3,glob,urllib.request
from gebied import *
UA={'User-Agent':'Mozilla/5.0 (compatible; kaart-download)'}
WKD='https://downloads.rijkswaterstaatdata.nl/wkd/geogegevens/Geopackage/Maximum%20Snelheden/01-12-2026.zip' # nieuwere maand: datum aanpassen
def J(u,h={}):
  for i in range(4):
    try:return json.load(urllib.request.urlopen(urllib.request.Request(u,headers={**UA,**h}),timeout=300))
    except Exception as e:print('opnieuw',u[:110],e,flush=True);time.sleep(4)
  sys.exit('ophalen mislukt: '+u[:160])
a,c,d,e=X0+OX-700,Y0+OY-700,X1+OX+700,Y1+OY+700;gem=set()
for x in range(a,d,2600):
  for y in range(c,e,2600):
    k=0
    while 1:
      q=J(f"https://service.pdok.nl/rws/nationaal-wegenbestand-wegen/wfs/v1_0?service=WFS&version=2.0.0&request=GetFeature&typeNames=wegvakken&outputFormat=application/json&count=1000&startIndex={k}&srsName=EPSG:28992&bbox={x},{y},{min(d,x+2600)},{min(e,y+2600)},EPSG:28992")
      json.dump(q,open(f'osm/m_{x}_{y}_{k}.json','w'));k+=1000;gem|={int(f['properties']['gmeId']) for f in q['features'] if f['properties'].get('gmeId')}
      if len(q['features'])<1000:break
print('gemeenten',sorted(gem));F=[]
for g in sorted(gem):q=J(f"https://data.ndw.nu/api/rest/static-road-data/traffic-signs/v4/current-state?countyCode=GM{g:04d}",{'Accept':'application/geo+json'});F+=q['features'];print('borden',g,len(q['features']),flush=True)
json.dump({'type':'FeatureCollection','features':F},open('osm/signs.json','w'))
os.makedirs('snel',exist_ok=True)
with urllib.request.urlopen(urllib.request.Request(WKD,headers=UA),timeout=300) as r,open('snel/s.zip','wb') as f:shutil.copyfileobj(r,f)
zipfile.ZipFile('snel/s.zip').extractall('snel');V={}
for i,m,p,q in sqlite3.connect(glob.glob('snel/**/Snelheden.gpkg',recursive=True)[0]).execute(f"select WVK_ID,MAXSHD,VAN,NAAR from Snelheden where GME_ID in ({','.join(map(str,sorted(gem)))})"):V.setdefault(str(int(i)),[]).append((m,(q or 0)-(p or 0)))
json.dump(V,open('osm/snelheid.json','w'));print('snelheden',len(V));shutil.rmtree('snel')
# Verkeerslichten en bomen met buurtnaam verschillen per gemeente. Heb je ze (GeoJSON, punten in RD), zet ze dan zelf in osm/; anders blijven ze leeg.
for n in('g_Verkeerslichten','g_Bomen'):
  if not os.path.exists(f'osm/{n}.json'):json.dump({'type':'FeatureCollection','features':[]},open(f'osm/{n}.json','w'))
