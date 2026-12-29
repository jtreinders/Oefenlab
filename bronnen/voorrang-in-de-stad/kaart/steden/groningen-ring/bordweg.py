# haalt onleesbare of vervallen wegwijzers uit wegdek.bin en snijdt witte randen bij
import gzip,json,os
from PIL import Image
S='/tmp/site.r/voorrang-in-de-stad/';W=S+'wegwijzer/'
X={'09612004S','09612052S','70377001S','72176009S','74486006S','74486008S','74486012S'}
U=json.loads(gzip.decompress(open(S+'wegdek.bin','rb').read()));n=len(U['w']);U['w']=[w for w in U['w'] if w[0] not in X]
open(S+'wegdek.bin','wb').write(gzip.compress(json.dumps(U,separators=(',',':'),ensure_ascii=False).encode(),9))
import numpy as np
for i in('75521012S','75521013S','72176003S'):
  a=Image.open(W+i+'.webp').convert('RGB');q=np.asarray(a).astype(int);b=((q[:,:,2]>q[:,:,0]+60)).mean(1)>.5;r=np.nonzero(b)[0];a.crop((0,r[0],a.width,r[-1]+1)).save(W+i+'.webp',quality=82);print(i,a.size,r[0],r[-1])
I={w[0] for w in U['w']}
print(n,len(U['w']),'mist',[i for i in I if not os.path.exists(W+i+'.webp')])
