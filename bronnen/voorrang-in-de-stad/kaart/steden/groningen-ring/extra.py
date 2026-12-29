import sys,re
s=open('/home/claude/extra2.py').read().split("BG,BU=")[0].replace("G='/home/claude/osm/'","G='/home/claude/ring/osm/'")
exec(s)
b=(222500,569000,244700,591700);wfs(b,G+'m_')
F=[]
for c in('GM1969','GM1966','GM1979','GM1952','GM0014','GM1730','GM1699','GM1680'):q=J(f"https://data.ndw.nu/api/rest/static-road-data/traffic-signs/v4/current-state?countyCode={c}",h={'Accept':'application/geo+json'});F+=q['features'];print(c,len(q['features']))
json.dump({'type':'FeatureCollection','features':F},open(G+'signs.json','w'))
for c in('vegetatieobject_punt','paal_punt'):pass
u=f"https://api.pdok.nl/lv/bgt/ogc/v1/collections?f=json";print([x['id'] for x in J(u)['collections']])
