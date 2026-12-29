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
F=[]
for f in glob.glob('osm/b_*.json'):
  for e in json.load(open(f)).get('features',[]):
    if not e['geometry']:continue
    x,y=e['geometry']['coordinates'][:2];p=e['properties'];h=hoog(x,y);j=p.get('plantjaar') or 1990;s=min(20,4+(2026-j)*.32) if j>1700 else 9
    h=s*.8 if h is None or h<2.2 else min(h,max(26,s));F.append({'geometry':{'coordinates':[x,y]},'properties':{'BOOMHOOGTE':round(float(np.clip(h,3,28)),1),'BOOMSOORT':p.get('Nederlands'),'BUURT':p.get('Buurtnaam')}})
json.dump({'features':F},open('osm/g_Bomen.json','w'));print('bomen',len(F),np.percentile([f['properties']['BOOMHOOGTE'] for f in F],[10,50,90]))
L=[];s=set()
for f in glob.glob('stad/*_paal_*.json'):
  for q in json.load(open(f))['features']:
    if q['id'] in s or q['properties'].get('plus_type')!='lichtmast' or q['properties'].get('eind_registratie'):continue
    s.add(q['id']);L.append({'geometry':q['geometry'],'properties':{'LICHTPUNT_SOORT':'Lichtmast'}})
json.dump({'features':L},open('osm/g_Lichtmasten.json','w'));print('lantaarns',len(L))
