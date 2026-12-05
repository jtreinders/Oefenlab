from PIL import Image
from pathlib import Path
import numpy as np,json
from scipy.ndimage import map_coordinates
base=Path(__file__).resolve().parent
src=Image.open(base/'refs/lege-kamer.png').convert('RGB'); n,h=src.size
old=np.array([[627,646],[1145,835],[627,1104],[110,835]],float)
mid=627.; D=518.; k=240/D
new=np.array([[627,646],[1145,905],[627,1164],[109,905]],float)
sx=np.array([D/(old[0,0]-old[3,0]),D/(old[1,0]-old[0,0])])
sy=(new[2,1]-new[0,1])/(old[2,1]-old[0,1])
bias=np.array([new[3,1]-(new[0,1]+sy*(old[3,1]-old[0,1])),new[1,1]-(new[0,1]+sy*(old[1,1]-old[0,1]))])
def forward(x,y):
 i=int(x>=mid);xx=mid+(x-mid)*sx[i];return [xx,new[0,1]+sy*(y-old[0,1])+bias[i]*abs((xx-mid)/D)]
assert np.max(np.abs(np.asarray([forward(*p) for p in old])-new))<1e-8
X,Y=np.meshgrid(np.arange(n),np.arange(h))
origx=mid+(X-mid)/np.where(X<mid,sx[0],sx[1]);origy=old[0,1]+(Y-new[0,1]-np.where(X<mid,bias[0],bias[1])*abs((X-mid)/D))/sy
A=np.asarray(src,dtype=np.float32);new_pixels=np.stack([map_coordinates(A[:,:,i],[origy,origx],order=1,mode='nearest',prefilter=False) for i in range(3)],axis=2)
Image.fromarray(np.rint(new_pixels).astype('uint8'),'RGB').save(base/'proef/assets/room.webp',quality=90,method=6)
horo={'x':300-mid*k,'y':100-new[0,1]*k,'width':n*k,'height':h*k}
points=[[horo['x']+a*k,horo['y']+b*k] for a,b in new]
err=np.max(np.abs(np.array(points)-[[300,100],[540,220],[300,340],[60,220]]));assert err<1e-8
(base/'kamervloer.json').write_text(json.dumps({'imageBox':horo,'sourceCorners':old.tolist(),'registeredCorners':new.tolist(),'worldCorners':points,'maxCornerError':float(err)},indent=2))
(base/'proef/architectuur.mjs').write_text('export const box='+json.dumps(horo)+';\n')
print(f'Vier hoekankers: afwijking {err:g} spelpx.')

corners=[[146,491],[225,386],[527,242],[609,326],[609,491],[549,591],[219,718],[146,646]]
polygon=[forward(*p) for p in corners]
world=[[horo['x']+a*k,horo['y']+b*k] for a,b in polygon]
(base/'proef/raamvlak.mjs').write_text('export const raamvlak='+json.dumps(world)+';\n')

# Gebiedsvlakken en opening zijn afzonderlijk geregistreerd, ook vóór aankoop.
floor=[[300,100],[540,220],[300,340],[60,220]]
raw_outline=[[627,114],[1155,380],[101,378]]
t=[forward(*pt) for pt in raw_outline]
a,b,c=[[horo['x']+a*k,horo['y']+b*k] for a,b in t]
surface=dict(floor=floor,left=[c,a,floor[0],floor[3]],right=[a,b,floor[1],floor[0]])
(base/'proef/afwerkingsvlakken.mjs').write_text('export const afwerkingsvlakken='+json.dumps(surface)+';\n')
