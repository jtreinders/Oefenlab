# haalring.py: ring van 5 km om Groningen. BGT per tegel klein bewaard (bgt/i_j.pkl), panden, palen, bomen, spoor en luchtfoto in stad/. Hoogtes komen later per deel.
import sys,os,json,pickle,time
sys.path.insert(0,'/home/claude/proef');import haal
from haal import get,pag,crs
from concurrent.futures import ThreadPoolExecutor
S=500;X0,Y0=231500,580500;T=time.time()
D=json.load(open('delen.json'));L=[tuple(q) for k in('mz','oz','on','mn','wn','wz') for q in D[k]]
def b(q):
  i,j=q;n=f'stad/{i}_{j}';x,y=X0+i*S,Y0+j*S;B=f"{x},{y},{x+S},{y+S}";u=lambda c:f"https://api.pdok.nl/lv/bgt/ogc/v1/collections/{c}/items?f=json&limit=1000&bbox={B}&bbox-crs={crs}&crs={crs}"
  try:
    if not os.path.exists(f'bgt/{i}_{j}.pkl'):
      O=[]
      for c in 'wegdeel begroeidterreindeel waterdeel ondersteunendwegdeel'.split():
        pag(u(c),f'{n}_{c}');k=0
        while os.path.exists(f:=f'{n}_{c}_{k}.json'):
          for e in json.load(open(f))['features']:
            p=e['properties']
            if p.get('eind_registratie'):continue
            O.append((c,e['id'],{a:p.get(a) for a in('relatieve_hoogteligging','functie','fysiek_voorkomen','plus_functie','plus_fysiek_voorkomen','type','plus_type')},e['geometry']))
          k+=1
        if not k:raise OSError(c)
        for m in range(k):os.remove(f'{n}_{c}_{m}.json')
      pickle.dump(O,open(f'bgt/{i}_{j}.t','wb'));os.rename(f'bgt/{i}_{j}.t',f'bgt/{i}_{j}.pkl')
    for c,a in(('spoor','spoor'),('paal','paal'),('vegetatieobject_punt','veg')):pag(u(c),f'{n}_{a}')
    pag(f"https://archive.3dbag.nl/v20250903/api/features/collections/pand/items?bbox={B}&limit=100",f'{n}_bag')
    get(f"https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0?service=WMS&version=1.3.0&request=GetMap&layers=Actueel_orthoHR&styles=&crs=EPSG:28992&bbox={B}&width=2048&height=2048&format=image/jpeg",f'{n}.jpg');print('ok',q,round(time.time()-T),flush=True)
  except Exception as e:print('MIS',q,repr(e)[:100],flush=True)
if __name__=='__main__':
  with ThreadPoolExecutor(8) as p:list(p.map(b,L))
  print('ALLES')
