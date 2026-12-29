import urllib.request,urllib.parse,json,time
q='[out:json][timeout:90];node[highway=traffic_signals](53.095,6.32,53.315,6.70);out;'
for h in('https://maps.mail.ru/osm/tools/overpass/api/interpreter','https://overpass.kumi.systems/api/interpreter','https://overpass-api.de/api/interpreter'):
  try:
    d=json.load(urllib.request.urlopen(urllib.request.Request(h,data=urllib.parse.urlencode({'data':q}).encode(),headers={'User-Agent':'Mozilla/5.0 (compatible; kaart-download)'}),timeout=50));json.dump(d,open('osm/signaal.json','w'));print(len(d['elements']));break
  except Exception as e:print(h,e)
