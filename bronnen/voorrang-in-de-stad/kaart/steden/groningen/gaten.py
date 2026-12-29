import blok3,json,sys
from shapely.ops import unary_union
from gebied import VAK
blok3.init();V=set()
for t in blok3.TF:
  d=t.difference(unary_union([blok3.O[i][2].buffer(.03) for i in blok3.TR.query(t,predicate='intersects')]+[blok3.NI[i][2].buffer(.03) for i in blok3.NIT.query(t,predicate='intersects') if blok3.NI[i][1]>0]))
  for p in blok3.polys(d):
    if p.area<.6 or p.buffer(-.12).is_empty:continue
    a,b,c,e=p.bounds
    for i in range(int((a+blok3.OX-blok3.X0)//500),int((c+blok3.OX-blok3.X0)//500)+1):
      for j in range(int((b+blok3.OY-blok3.Y0)//500),int((e+blok3.OY-blok3.Y0)//500)+1):
        if (i,j) in VAK:V.add((i,j))
print(len(V));json.dump(sorted(V),open('gat.json','w'))
