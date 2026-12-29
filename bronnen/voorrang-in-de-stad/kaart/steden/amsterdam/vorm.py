# Bomen (hoogte uit AHN) en lantaarns in dezelfde vorm als Groningen
from gebied import VAK,BX,BY
import json,glob,cv2,numpy as np,os,collections as C
os.environ['OPENCV_LOG_LEVEL']='SILENT'
H={}
def hoog(x,y,r=5):
  i,j=int((x-BX)//500),int((y-BY)//500)
  if (i,j) not in VAK:return None
  if (i,j) not in H:
    a,b=[cv2.imread(f'stad/{i}_{j}_{c}_05m.tif',-1).astype(np.float32) for c in('dsm','dtm')];b[b>1e30]=np.nan;b=np.where(np.isnan(b),np.nanmedian(b),b);a=np.where(a>1e30,0,a);H[(i,j)]=np.clip(a-b,0,35)
  q=H[(i,j)];u=int((x-BX-i*500)*2);v=int((BY+(j+1)*500-y)*2);w=q[max(0,v-r):v+r+1,max(0,u-r):u+r+1];return float(np.percentile(w,85)) if w.size else None
# bomenbestand van de gemeente Amsterdam: hoogteklasse, soort en buurt; wijknaam erbij voor de kaart
import re
from shapely.geometry import shape,Point
from shapely.strtree import STRtree
WK=[(f['properties']['naam'],shape(f['geometry'])) for f in json.load(open('/tmp/kijk/wijken.json'))['features'] if not f['properties'].get('eindGeldigheid')];WT=STRtree([g for _,g in WK])
F=[];gezien=set()
for f in glob.glob('osm/ab_*.json'):
  for e in json.load(open(f)).get('features',[]):
    p=e['properties']
    if not e['geometry'] or p['id'] in gezien or 'erwijder' in (p.get('type_object') or ''):continue
    gezien.add(p['id']);x,y=e['geometry']['coordinates'][:2]
    if (int((x-BX)//500),int((y-BY)//500)) not in VAK:continue
    k=[float(v) for v in re.findall(r'\d+',p.get('boomhoogteklasse_actueel') or '')];kl=sum(k)/len(k) if k else 7;h=hoog(x,y)
    h=kl*.9 if h is None or h<2.2 or h>kl*1.9+3 else h
    w=[WK[i][0] for i in WT.query(Point(x,y),predicate='within')]
    F.append({'geometry':{'coordinates':[x,y]},'properties':{'BOOMHOOGTE':round(float(np.clip(h,3,28)),1),'BOOMSOORT':p.get('soortnaam'),'BUURT':w[0] if w else None}})
json.dump({'features':F},open('osm/g_Bomen.json','w'));print('bomen',len(F),np.percentile([f['properties']['BOOMHOOGTE'] for f in F],[10,50,90]))
L=[];s=set()
for f in glob.glob('stad/*_paal_*.json'):
  for q in json.load(open(f))['features']:
    if q['id'] in s or q['properties'].get('plus_type')!='lichtmast' or q['properties'].get('eind_registratie'):continue
    s.add(q['id']);L.append({'geometry':q['geometry'],'properties':{'LICHTPUNT_SOORT':'Lichtmast'}})
json.dump({'features':L},open('osm/g_Lichtmasten.json','w'));print('lantaarns',len(L))
