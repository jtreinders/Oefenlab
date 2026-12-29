import urllib.request,re,os,sys
from concurrent.futures import ThreadPoolExecutor
B='https://downloads.rijkswaterstaatdata.nl/bewegwijzering/';UA={'User-Agent':'Mozilla/5.0 (compatible; kaart-download)'}
def get(u):return urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=60).read()
def map_(kp):
  try:h=get(f'{B}{kp[:2]}000/{kp}/').decode('latin1')
  except Exception as e:return kp,[]
  return kp,re.findall(r'href="([^"/?]+\.(?:png|PNG|jpg|JPG|gif|GIF|pdf|PDF))"',h)
def haal(a):
  kp,f=a;p=f'/tmp/kijk/bw/img/{f}'
  if not os.path.exists(p):
    try:d=get(f'{B}{kp[:2]}000/{kp}/{f}');open(p,'wb').write(d)
    except Exception as e:print('MIS',f,e)
def alles(kn):
  with ThreadPoolExecutor(12) as p:L=[(k,f) for k,fs in p.map(map_,sorted(kn)) for f in fs];return L
