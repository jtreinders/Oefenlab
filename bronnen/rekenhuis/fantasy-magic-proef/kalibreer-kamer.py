from PIL import Image
from pathlib import Path
import numpy as np,json
from scipy.ndimage import map_coordinates
base=Path(__file__).resolve().parent
src=Image.open(base/'refs/lege-kamer.png').convert('RGB'); n,h=src.size
old=np.array([[627,689],[1154,880],[627,1136],[101,879]],float)
mid=627.; D=526.; k=240/D
new=np.array([[627,689],[1153,952],[627,1215],[101,952]],float)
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

corners=[[267,471],[278,413],[304,353],[340,294],[387,252],[427,232],[472,259],[514,306],[549,372],[560,643],[269,737]]
polygon=[forward(*p) for p in corners]
world=[[horo['x']+a*k,horo['y']+b*k] for a,b in polygon]
(base/'proef/raamvlak.mjs').write_text('export const raamvlak='+json.dumps(world)+';\n')
