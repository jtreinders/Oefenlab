"""Reproduceer A4a-assets uit drie gedownloade bronnen. Alleen ontwikkelgereedschap.
Gebruik: python3 bronnen/weerlab/tests/maak-werelddata.py /pad/naar/downloads
Benodigd: numpy, Pillow, rasterio, netCDF4. Zie fase-a4a/BRONNEN.md.
"""
from pathlib import Path
import sys,json,hashlib,calendar
import numpy as np
import rasterio
from netCDF4 import Dataset,num2date
from PIL import Image
D=Path(sys.argv[1]); ROOT=Path(__file__).resolve().parents[3]; SRC=ROOT/'bronnen/weerlab'
kleuren=['#459878','#dfb46e','#a9bd79','#91b9c8','#c6c3d8']
regen_kleuren=['#f3e8c3','#d5deb5','#9acbbd','#5aa8b9','#347b9e','#28506f']
def rgb(s):return tuple(bytes.fromhex(s[1:]))
with rasterio.open(D/'Beck_KG_V1_present_0p5.tif') as f:
 kg=f.read(1);assert kg.shape==(360,720)
classes=['','Af','Am','Aw','BWh','BWk','BSh','BSk','Csa','Csb','Csc','Cwa','Cwb','Cwc','Cfa','Cfb','Cfc','Dsa','Dsb','Dsc','Dsd','Dwa','Dwb','Dwc','Dwd','Dfa','Dfb','Dfc','Dfd','ET','EF']
out=np.zeros((360,720,4),dtype=np.uint8)
for k in range(1,31):out[kg==k]=(*rgb(kleuren['ABCDE'.index(classes[k][0])]),255)
Image.fromarray(out).save(SRC/'beeld/assets/wereld-klimaat.png',optimize=True)
with Dataset(D/'precip.nc') as f:
 dates=num2date(f['time'][:],f['time'].units)
 indices=[i for i,d in enumerate(dates) if 1991<=d.year<=2020];assert len(indices)==360
 weights=np.array([calendar.monthrange(dates[i].year,dates[i].month)[1] for i in indices])
 # mm/dag * dagen/maand, som over alle maanden, delen door 30 jaren.
 values=np.ma.sum(f['precip'][indices,:,:]*weights[:,None,None],axis=0)/30
 assert not np.ma.getmaskarray(values).any()
 assert np.all(np.diff(f['lat'][:])>0) and abs(f['lat'][0]+88.75)<.001
 values=values[::-1] # zuid-noord naar noord-zuid
 assert abs(f['lon'][0]-1.25)<.001
 values=np.roll(values,72,axis=1) # 0..360 naar -180..180
regen=np.zeros((72,144,3),dtype=np.uint8)
for i,c in enumerate(regen_kleuren):regen[np.digitize(values,[250,500,1000,2000,3000])==i]=rgb(c)
Image.fromarray(regen).save(SRC/'beeld/assets/wereld-neerslag.png',optimize=True)
land=json.loads((D/'land.json').read_text())
def ring(r):
 return 'M'+'L'.join(f'{(p[0]+180)*4:.2f},{(90-p[1])*4:.2f}' for p in r)+'Z'
paths=[]
for feature in land['features']:
 g=feature['geometry'];polys=[g['coordinates']] if g['type']=='Polygon' else g['coordinates']
 for poly in polys:paths.append(''.join(ring(r) for r in poly))
# RLE bewaart alle 30 codes voor later subtypegebruik, zonder dubbele rasterdata.
flat=kg.ravel().tolist();rle=[];last=flat[0];count=0
for v in flat:
 if v==last:count+=1
 else:rle.extend([count,last]);last=v;count=1
rle.extend([count,last])
data={'land':paths,'koppenRLE':rle,'typen':classes,'regen':np.round(values,2).tolist(),'regenKleuren':regen_kleuren,'periode':'1991–2020','eenheid':'mm/jaar','bronHashes':{n:hashlib.sha256((D/n).read_bytes()).hexdigest() for n in ['land.json','Beck_KG_V1_present_0p5.tif','precip.nc']}}
(SRC/'beeld/werelddata.mjs').write_text('// Gegenereerd met tests/maak-werelddata.py; zie overdracht/weerlab/fase-a4a/BRONNEN.md.\nexport const WERELDDATA = '+json.dumps(data,separators=(',',':'))+';\n')
print('Werelddata: 720×360 Köppen, 144×72 neerslag,',len(paths),'landpolygonen')
