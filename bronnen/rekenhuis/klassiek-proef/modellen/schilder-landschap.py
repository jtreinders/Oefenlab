from PIL import Image,ImageDraw,ImageFilter
from random import Random
from math import sin,exp
from pathlib import Path
r=Random(471)
p=Image.new('RGB',(480,270),'#cfb482')
d=ImageDraw.Draw(p)
for y in range(166):
 c=tuple(int(a+(b-a)*y/165) for a,b in zip((112,140,151),(238,198,133)))
 d.line((0,y,480,y),fill=c)
for x,y,n in [(46,40,130),(329,67,140),(227,91,100)]:
 for i in range(170):
  a=x+r.gauss(0,n*.34);b=y+r.gauss(0,5);w=r.uniform(9,43)
  d.ellipse((a-w,b-1,a+w,b+r.uniform(1,4)),fill=r.choice(['#c9bb9a','#d7c6a6','#bdd0c2','#e1cfa6']))
for j,(base,col) in enumerate([(158,'#97957b'),(171,'#777c63'),(195,'#707454'),(227,'#6a7449'),(251,'#545d35')]):
 poly=[(x,base+12*sin(x*.02+j)+8*sin(x*.045-j)+r.gauss(0,1.8)) for x in range(0,485,3)]
 d.polygon(poly+[(480,270),(0,270)],fill=col)
d.polygon([(279,181),(300,188),(254,206),(286,228),(414,248),(459,270),(196,270),(188,249),(238,229),(228,207),(267,193)],fill='#9d9b73')
for i in range(1200):
 y=r.randrange(182,270);c=min(abs(y-211),49);x=253+(.055*(y-218)**2 if y>215 else 0)+r.uniform(-1,1)*(7+(.48 if y>218 else .19)*c)
 d.line((x,y,x+r.randint(1,10),y),fill=r.choice(['#9ca790','#b2ac7a','#bcb58e','#dec69a','#718471']))
for X,Y,h in [(63,254,144),(104,233,104),(133,222,72),(396,219,94),(446,244,119),(352,193,35)]:
 d.line((X,Y,X+6,Y-h),fill='#4e4130',width=max(2,h//23))
 for i in range(h*6):
  x=X+5+r.gauss(0,h*.125);y=Y-.79*h+r.gauss(0,h*.135);w=r.uniform(1,4)
  d.ellipse((x,y,x+w*2,y+w), fill=r.choice(['#3e4c33','#5b6643','#697349','#818357','#a18e57']))
p=p.filter(ImageFilter.GaussianBlur(.31));p.save(Path(__file__).with_name('landschap.png'))
