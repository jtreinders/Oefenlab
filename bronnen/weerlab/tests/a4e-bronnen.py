"""Herhaalbare primaire broncontrole; schrijft uitsluitend in /tmp/a4e-nasa."""
import urllib.request,json,hashlib,time
from pathlib import Path
coords={'amazone':(-64.75,-3.25),'sahara':(13.25,24.75),'griekenland':(22.75,37.75),'canada':(-105.25,58.75),'groenland':(-42.25,75.25)}
Path('/tmp/a4e-nasa').mkdir(parents=True,exist_ok=True)
rows=[]
for id,(lon,lat) in coords.items():
 url=f'https://power.larc.nasa.gov/api/temporal/monthly/point?parameters=T2M,PRECTOTCORR&community=AG&longitude={lon}&latitude={lat}&start=1991&end=2020&format=JSON'
 try:
  body=urllib.request.urlopen(url,timeout=45).read();d=json.loads(body);Path('/tmp/a4e-nasa/'+id+'.json').write_bytes(body)
  p=d['properties']['parameter'];means={}
  for name,series in p.items():
   for month in range(1,13):
    if sum(len(k)==6 and k.endswith(f'{month:02}') and v!=-999 for k,v in series.items())!=30:raise ValueError('Niet exact dertig geldige jaren voor '+name)
   means[name]=[round(sum(v for k,v in series.items() if len(k)==6 and k.endswith(f'{month:02}') and v!=-999)/sum(1 for k,v in series.items() if len(k)==6 and k.endswith(f'{month:02}') and v!=-999),3) for month in range(1,13)]
  rows.append(dict(id=id,coord=[lon,lat],url=url,sha256=hashlib.sha256(body).hexdigest(),header=d.get('header'),parameters=d.get('parameters'),geometry=d.get('geometry'),monthly_means=means))
 except Exception as e:rows.append(dict(id=id,url=url,error=str(e)))
 print(id,rows[-1].get('monthly_means',rows[-1].get('error')),flush=True)
Path('/tmp/a4e-nasa/summary.json').write_text(json.dumps(dict(utc=time.strftime('%Y-%m-%dT%H:%M:%SZ',time.gmtime()),period='1991-2020',results=rows),indent=2))

raise SystemExit(any("error" in r for r in rows))
