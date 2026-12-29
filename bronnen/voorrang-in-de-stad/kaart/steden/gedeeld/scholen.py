# scholen.py : scholen uit OpenStreetMap (ODbL) als punten in net.bin (school: [[x,y],...] in meters)
import json,gzip,os,subprocess,pyproj
T=pyproj.Transformer.from_crs(4326,28992,always_xy=True);S='/tmp/site.AT8z/voorrang-in-de-stad/'
for st,c,OX,OY,bb in(('','gr',233500,582500,'53.13,6.42,53.29,6.72'),('utrecht/','ut',136500,455500,'51.99,4.93,52.17,5.27'),('amsterdam/','am',121500,487000,'52.25,4.68,52.46,5.08')):
  f=f's_{c}.json'
  for _ in range(4):
    if os.path.exists(f) and open(f).read(1)=='{':break
    subprocess.run(['curl','-s','-m','90','-A','Mozilla/5.0 (compatible; kaart-download)','-o',f,'--data-urlencode',f'data=[out:json][timeout:60];nwr[amenity=school]({bb});out center tags;','https://maps.mail.ru/osm/tools/overpass/api/interpreter'])
  P=[]
  for e in json.load(open(f))['elements']:
    q=e.get('center',e);x,y=T.transform(q['lon'],q['lat']);x-=OX;y-=OY
    if all((x-a)**2+(y-b)**2>3600 for a,b in P):P.append([round(x),round(y)])
  J=json.loads(gzip.open(S+st+'net.bin').read());J['school']=P;open(S+st+'net.bin','wb').write(gzip.compress(json.dumps(J,separators=(',',':'),ensure_ascii=False).encode(),9));print(c,len(P),P[:2],os.path.getsize(S+st+'net.bin'))
