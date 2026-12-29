import urllib.request
G=lambda u,t=100:urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0 (compatible; kaart-download)'}),timeout=t).read()
