import urllib.request,urllib.parse,json,time,sys
bb='53.095,6.32,53.315,6.70'
Q={'plaatsen':f'node[place~"^(town|village|hamlet)$"]({bb});out;','scholen':f'nwr[amenity=school]({bb});out center tags;','strook':f'way[highway~"^(motorway|trunk|primary|secondary|tertiary|unclassified|residential|busway)"][lanes]({bb});out tags geom;'}
for n,q in Q.items():
  for h in('https://maps.mail.ru/osm/tools/overpass/api/interpreter','https://overpass.kumi.systems/api/interpreter','https://overpass-api.de/api/interpreter'):
    try:
      d=json.load(urllib.request.urlopen(urllib.request.Request(h,data=urllib.parse.urlencode({'data':'[out:json][timeout:90];'+q}).encode(),headers={'User-Agent':'Mozilla/5.0 (compatible; kaart-download)'}),timeout=35));json.dump(d,open(f'osm/{n}.json','w'));print(n,len(d['elements']),[e['tags'].get('name') for e in d['elements'][:40]] if n=='plaatsen' else '');break
    except Exception as e:print(h,e)
