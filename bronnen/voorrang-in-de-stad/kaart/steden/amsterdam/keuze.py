import json
from shapely.geometry import shape,box
from shapely.ops import unary_union
BX,BY,OX,OY=119000,484500,121500,487000
k=unary_union([shape(f['geometry']).buffer(0) for f in json.load(open('/tmp/kijk/kern_ams.json'))['features'] if f['properties']['naam_2021']=='Groot - Amsterdam'])
g=unary_union([shape(f['geometry']).buffer(0) for f in json.load(open('/tmp/kijk/gem.json'))['features'] if f['properties']['naam'] in('Amsterdam','Diemen','Ouder-Amstel')]).intersection(k)
a,b,c,d=g.bounds;S={(i,j) for i in range(int((a-BX)//500),int((c-BX)//500)+1) for j in range(int((b-BY)//500),int((d-BY)//500)+1) if g.intersection(box(BX+i*500,BY+j*500,BX+i*500+500,BY+j*500+500)).area>25000}
for _ in range(2):S|={(i+u,j+v) for i,j in S for u in(-1,0,1) for v in(-1,0,1) if sum((i+u+p,j+v+q) in S for p in(-1,0,1) for q in(-1,0,1) if p or q)>=5}
# losse eilandjes laten vallen
R=set();st=[(4,5)]
while st:
  q=st.pop()
  if q in S and q not in R:R.add(q);st+=[(q[0]+u,q[1]+v) for u,v in((1,0),(-1,0),(0,1),(0,-1))]
print('los',len(S-R));S=R
i0,i1=min(i for i,_ in S),max(i for i,_ in S);j0,j1=min(j for _,j in S),max(j for _,j in S)
r=(BX-OX+i0*500,BX-OX+i1*500+500,BY-OY+j0*500,BY-OY+j1*500+500)
open('/home/claude/ams/gebied.py','w').write(f"BX,BY={BX},{BY}\nOX,OY={OX},{OY}\nX0,X1,Y0,Y1={','.join(map(str,r))}\nVAK={S!r}\ndef binnen(x,y,m=15):return all((int((x+a+OX-BX)//500),int((y+b+OY-BY)//500)) in VAK for a in(-m,m) for b in(-m,m))\n")
print(len(S),'blokken',round(len(S)/4),'km2',r,'RD',r[0]+OX,r[2]+OY,r[1]+OX,r[3]+OY)
