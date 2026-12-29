"""Losse stappen die in de chat met de hand zijn uitgevoerd, hier verzameld.
Gebruik: python3 aanvullend.py <stap> [doelmap]
  kern      grenzen van de bebouwde kom (CBS) -> kern_<stad>.json
  vaar      vaarwegen (NWB) -> vaar_<stad>.json
  gebied    gebied.py per stad (grenzen en lijst blokken), na kern
  groningen bomen, lichtmasten en verkeerslichten van de gemeente Groningen -> osm/g_*.json
  zebra     oversteekplaatsen (WKD) voor Utrecht -> ut/osm/vop.json, na extra2.py
  labels    wijknamen Maarssen en Maarssenbroek in ut/uit/net.json
  bin       net.json en water.json inpakken tot .bin
  uitpakken net.bin en water.bin terug naar .json (voor de tests)
"""
import sys,os,json,gzip,math,glob,struct,sqlite3,zipfile,urllib.request
stap=sys.argv[1];W=os.path.dirname(os.path.abspath(__file__));D=sys.argv[2] if len(sys.argv)>2 else W
haal=lambda u:json.load(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0 (compatible; kaart-download)'}),timeout=300))
crs='http://www.opengis.net/def/crs/EPSG/0/28992'
KERN={'groningen':'224000,574000,246000,590000','utrecht':'124000,448000,146000,464000'};BB={'groningen':'223400,569900,244100,591100','utrecht':'122900,445400,146600,468100'}
CF={'groningen':dict(d=D,X0=231500,Y0=580500,OX=233500,OY=582500),'utrecht':dict(d=D+'/ut',X0=134000,Y0=453000,OX=136500,OY=455500)}
if stap=='kern':
  for s,b in KERN.items():F=haal(f'https://api.pdok.nl/cbs/bevolkingskernen-2021/ogc/v1/collections/bevolkingskernen/items?f=json&limit=500&bbox={b}&bbox-crs={crs}&crs={crs}')['features'];json.dump(F,open(f'{D}/kern_{s}.json','w'));print(s,len(F))
elif stap=='vaar':
  for s,b in BB.items():F=haal(f'https://service.pdok.nl/rws/nwbvaarwegen/wfs/v1_0?request=GetFeature&service=WFS&version=2.0.0&typeName=nwbvaarwegen:vaarwegvakken&outputFormat=json&srsName=EPSG:28992&bbox={b},EPSG:28992');json.dump(F,open(f'{D}/vaar_{s}.json','w'));print(s,len(F['features']))
elif stap=='gebied':
  from haal2 import lijst
  for st,c in CF.items():
    S,_=lijst(st);i0,i1=min(i for i,_ in S),max(i for i,_ in S);j0,j1=min(j for _,j in S),max(j for _,j in S);X0=c['X0']+i0*500-c['OX'];X1=c['X0']+(i1+1)*500-c['OX'];Y0=c['Y0']+j0*500-c['OY'];Y1=c['Y0']+(j1+1)*500-c['OY']
    open(c['d']+'/gebied.py','w').write(f"BX,BY={c['X0']},{c['Y0']}\nOX,OY={c['OX']},{c['OY']}\nX0,X1,Y0,Y1={X0},{X1},{Y0},{Y1}\nVAK={set(S)!r}\ndef binnen(x,y,m=15):return all((int((x+a+OX-BX)//500),int((y+b+OY-BY)//500)) in VAK for a in(-m,m) for b in(-m,m))\n");print(st,len(S))
elif stap=='groningen':
  os.makedirs(D+'/osm',exist_ok=True)
  for n in('Bomen','Lichtmasten','Verkeerslichten'):q=haal(f'https://maps.groningen.nl/geoserver/geo-data/ows?service=WFS&version=2.0.0&request=GetFeature&typeNames=geo-data:{n}%20gemeente%20Groningen&outputFormat=application/json&srsName=EPSG:28992&bbox={BB["groningen"]},EPSG:28992');json.dump(q,open(f'{D}/osm/g_{n}.json','w'));print(n,len(q['features']))
elif stap=='zebra':
  z='/tmp/vop.zip';urllib.request.urlretrieve('https://downloads.rijkswaterstaatdata.nl/wkd/geogegevens/Geopackage/Voetgangersoversteekplaatsen/01-01-2026.zip',z);zipfile.ZipFile(z).extractall('/tmp/vopd')
  E={str(int(e['properties']['wvkId'])) for f in glob.glob(W+'/ut/osm/m_*.json') for e in json.load(open(f))['features']};F=[]
  for w,g in sqlite3.connect(glob.glob('/tmp/vopd/**/*.gpkg',recursive=True)[0]).execute('select WVK_ID,geom from WKD_VOP'):
    if str(int(w)) in E:n=8+[0,32,48,48,64][(g[3]>>1)&7];F.append({'geometry':{'coordinates':list(struct.unpack('<2d',g[n+5:n+21]))}})
  os.makedirs(D+'/ut/osm',exist_ok=True);json.dump({'features':F},open(D+'/ut/osm/vop.json','w'));print('zebra',len(F))
elif stap=='labels':
  p=D+'/ut/uit/net.json';d=json.load(open(p))
  for n,x,y in(('Maarssen',131200,461500),('Maarssenbroek',130100,460300)):x-=136500;y-=455500;w=min(d['wegen'],key=lambda w:math.hypot(w['p'][0]/10-x,w['p'][1]/10-y));d['buurt']=[b for b in d['buurt'] if b[0]!=n]+[[n,w['p'][0]//10,w['p'][1]//10]]
  json.dump(d,open(p,'w'),separators=(',',':'),ensure_ascii=False)
elif stap in('bin','uitpakken'):
  for m in('app2','ut/uit'):
    for n in('net','water'):
      a,b=f'{D}/{m}/{n}.json',f'{D}/{m}/{n}.bin'
      if stap=='bin':open(b,'wb').write(gzip.compress(open(a,'rb').read(),9))
      else:open(a,'wb').write(gzip.decompress(open(b,'rb').read()))
else:print(__doc__)
