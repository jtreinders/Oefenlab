import urllib.request,zipfile,sqlite3,glob,json,shutil
D='/home/claude/ring/snel';r=urllib.request.Request("https://downloads.rijkswaterstaatdata.nl/wkd/geogegevens/Geopackage/Maximum%20Snelheden/01-12-2026.zip",headers={'User-Agent':'Mozilla/5.0 (compatible; kaart-download)'})
with urllib.request.urlopen(r,timeout=200) as a,open(D+'/s.zip','wb') as b:shutil.copyfileobj(a,b)
zipfile.ZipFile(D+'/s.zip').extractall(D);c=sqlite3.connect(glob.glob(D+'/**/Snelheden.gpkg',recursive=True)[0]);V={}
for i,m,a,b in c.execute("select WVK_ID,MAXSHD,VAN,NAAR from Snelheden where GME_ID in (1969,1966,1979,1952,14,1730,1699,1680)"):V.setdefault(str(int(i)),[]).append((m,(b or 0)-(a or 0)))
json.dump(V,open('osm/snelheid.json','w'));print(len(V));shutil.rmtree(D)
