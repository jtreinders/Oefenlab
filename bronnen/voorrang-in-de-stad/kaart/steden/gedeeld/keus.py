import json,random,sys
sys.path.insert(0,'/home/claude')
from shapely.geometry import shape,box
from shapely.ops import unary_union
random.seed(4)
import re
for st,bx,by,g in(('groningen',231500,580500,'/home/claude/gebied.py'),('utrecht',134000,453000,'/home/claude/ut/gebied.py')):
  n={};exec(open(g).read(),n);V=n['VAK']
  U=unary_union([box(bx+i*500,by+j*500,bx+i*500+500,by+j*500+500) for i,j in V]);B=U.buffer(5000)
  a,b,c,d=B.bounds;R=[]
  for i in range(int((a-bx)//500),int((c-bx)//500)+1):
    for j in range(int((b-by)//500),int((d-by)//500)+1):
      if (i,j) not in V and B.contains(box(bx+i*500,by+j*500,bx+i*500+500,by+j*500+500).centroid):R.append((i,j))
  K=unary_union([shape(f['geometry']).buffer(0) for f in json.load(open(f'/home/claude/kern_{st}.json'))]);kb=K.bounds
  t=[box(bx+i*500,by+j*500,bx+i*500+500,by+j*500+500) for i,j in R]
  sh=[K.intersection(q).area/250000 for q in t];sv=K.intersection(U).area/U.area
  print(st,'bestaand',len(V),'kern-aandeel',round(sv,2),'ring',len(R),'bebouwd aandeel',round(sum(sh)/len(sh),3),'blok-eq',round(sum(sh)),'kernbounds',[int(q) for q in kb],'ringbounds',[int(q) for q in B.bounds])
  json.dump(R,open(f'/tmp/kijk/ring_{st}.json','w'))
