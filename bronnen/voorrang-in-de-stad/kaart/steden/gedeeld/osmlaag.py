import urllib.request,urllib.parse,json,sys,time
B={'g':(53.155,6.45,53.27,6.68),'u':(52.03,5.02,52.15,5.20),'a':(52.29,4.75,52.44,5.05)}
for s in sys.argv[1:]:
  b=','.join(map(str,B[s]));q=f'[out:json][timeout:120];(way[highway][bridge]({b});way[highway][tunnel]({b});way[highway][layer]({b}););out tags geom;'
  for h in('https://overpass-api.de/api/interpreter','https://overpass.kumi.systems/api/interpreter','https://maps.mail.ru/osm/tools/overpass/api/interpreter'):
    try:
      r=urllib.request.Request(h,data=urllib.parse.urlencode({'data':q}).encode(),headers={'User-Agent':'Mozilla/5.0 (compatible; kaart-download)'});d=json.load(urllib.request.urlopen(r,timeout=150));json.dump(d,open(f'/tmp/kijk/osmlaag/{s}.json','w'));print(s,len(d['elements']));break
    except Exception as e:print(h,e);time.sleep(5)
