import urllib.request,urllib.parse,json,sys,time
B={'g':(53.155,6.45,53.27,6.68),'u':(52.03,5.02,52.15,5.20),'a':(52.29,4.75,52.44,5.05)}
for s in sys.argv[1:]:
  b=','.join(map(str,B[s]));q=f'[out:json][timeout:120];way[highway~"^(motorway|trunk|primary|secondary|tertiary|unclassified|residential|busway)"][lanes]({b});out tags geom;'
  for h in('https://overpass.kumi.systems/api/interpreter','https://maps.mail.ru/osm/tools/overpass/api/interpreter','https://overpass-api.de/api/interpreter'):
    try:
      r=urllib.request.Request(h,data=urllib.parse.urlencode({'data':q}).encode(),headers={'User-Agent':'Mozilla/5.0 (compatible; kaart-download)'});d=json.load(urllib.request.urlopen(r,timeout=100));json.dump(d,open(f'/tmp/kijk/osmlaag/{s}_strook.json','w'));print(s,len(d['elements']),sum('turn:lanes' in e['tags'] or 'turn:lanes:forward' in e['tags'] for e in d['elements']));break
    except Exception as e:print(h,e);time.sleep(4)
