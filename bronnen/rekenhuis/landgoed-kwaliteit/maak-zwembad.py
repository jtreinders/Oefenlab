"""Reproduceer alle 16 SVG's uit het 2:1-spelraster (80 × 40 pixels per tegel)."""
from pathlib import Path
import sys
import math,random
target=Path(sys.argv[1])
target.mkdir(parents=True,exist_ok=True)
for stage in range(1,5):
 for r in range(4):
  rng=random.Random(3107)
  svg=[f'<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="768" viewBox="-512 -240 1024 768" role="img" aria-label="Zwembad, bouwfase {stage}, aanzicht {r+1}">']
  svg.append('''<defs>
<linearGradient id="stone" x2=".8" y2="1"><stop stop-color="#f9edd4"/><stop offset=".52" stop-color="#ded0ab"/><stop offset="1" stop-color="#9d916d"/></linearGradient>
<linearGradient id="water" x1="20%" y1="0%" x2="95%" y2="85%"><stop stop-color="#67e0da"/><stop offset=".30" stop-color="#20b5c4"/><stop offset=".72" stop-color="#157ca2"/><stop offset="1" stop-color="#124d76"/></linearGradient>
<linearGradient id="earth" x2=".75" y2="1"><stop stop-color="#ccb490"/><stop offset=".57" stop-color="#a48162"/><stop offset="1" stop-color="#775b45"/></linearGradient>
<radialGradient id="shade"><stop stop-color="#1f3829" stop-opacity=".40"/><stop offset="1" stop-color="#233a2d" stop-opacity="0"/></radialGradient>
</defs>''')
  def p(q):
   x,y,*zs=q;z=zs[0] if zs else 0
   u,v=((x,y),(6-y,x),(8-x,6-y),(y,8-x))[r]
   return f'{(u-v)*40:.1f},{(u+v)*20-z:.1f}'
  def poly(coords,fill,attr=''):
   return f'<polygon points="{" ".join(map(p,coords))}" fill="{fill}" {attr}/>'
  def rect(x0,y0,x1,y1,z=0): return [(x0,y0,z),(x1,y0,z),(x1,y1,z),(x0,y1,z)]
  def line(coords,c,w,op=1):
   return f'<polyline points="{" ".join(map(p,coords))}" fill="none" stroke="{c}" stroke-width="{w}" opacity="{op}" stroke-linecap="round" stroke-linejoin="round"/>'
  def el(x,y,z,rx,ry,c,op=1):
   a,b=p((x,y,z)).split(',');return f'<ellipse cx="{a}" cy="{b}" rx="{rx}" ry="{ry}" fill="{c}" opacity="{op}"/>'
  def block(x,y,w,d,z0,z1,top,left,right):
   a=rect(x,y,x+w,y+d,z1);b=rect(x,y,x+w,y+d,z0)
   ix=[(1,2),(2,3),(3,0),(0,1)][r];j=[(2,3),(3,0),(0,1),(1,2)][r]
   return poly([a[ix[0]],a[ix[1]],b[ix[1]],b[ix[0]]],right)+poly([a[j[0]],a[j[1]],b[j[1]],b[j[0]]],left)+poly(a,top)
  svg.append(el(4,3,-4,276,127,'url(#shade)'))
  svg.append(block(.07,.08,7.86,5.83,-7,0,'url(#earth)','#7e634f','#695241'))
  if stage==1:
   for _ in range(275):
    x=rng.uniform(.15,7.8);y=rng.uniform(.15,5.8)
    svg.append(el(x,y,0,rng.uniform(.7,3.8),rng.uniform(.4,1.9),rng.choice(['#f8deb4','#66523f','#b2a183']),.21))
   for y in [1.01,1.17,4.90,5.06]:
    svg.append(line([(x,y,1) for x in [.18,1,2,3,4,5,6,7,7.8]],'#634b3b',1.2,.62))
   svg.append(poly(rect(.52,.61,6.1,5.39,1),'none','stroke="#f3ce8d" stroke-width="2.4" stroke-dasharray="9 7"'))
   for x,y in [(.52,.61),(.52,5.39),(6.1,.61),(6.1,5.39)]:
    svg.append(line([(x,y,0),(x,y,12)],'#785035',4))
  else:
   if stage>=3:
    svg.append(block(.1,.1,7.8,5.8,0,6,'#a46b46','#865436','#68472e'))
    for i in range(25):
     x=.15+i*.307; z=6.2
     svg.append(poly(rect(x,.16,x+.290,5.84,z),rng.choice(['#c28a57','#ba7c4f','#cc995f','#d4a36a','#c38e5e','#b88154'])))
     svg.append(line([(x+.008,.19,z),(x+.008,5.81,z)],'#f5cd94',.8,.58))
     for _ in range(7):
      y=rng.uniform(.22,5.61);u=x+rng.uniform(.053,.21);l=rng.uniform(.03,.2)
      svg.append(line([(u,y,z+.03),(u+.016,y+l*.4,z+.03),(u,y+l,z+.03)],rng.choice(['#754924','#efd0a0']),.48,.41))
   # The stone rim and water share one positioned mesh. Rim is laid in the same project in every rotation.
   z=stage>=3 and 10 or 7
   x0,y0,x1,y1=.48,.53,5.94,5.45
   a,b,c,d=x0+.20,y0+.20,x1-.20,y1-.20
   svg.append(block(x0,y0,x1-x0,y1-y0,z-8,z,'url(#stone)','#9b896d','#8b8068'))
   surf=rect(a,b,c,d,z-4)
   svg.append('<clipPath id="basin">'+poly(surf,'white')+'</clipPath>')
   svg.append(poly(surf,'url(#water)','stroke="#12516a" stroke-width="1.7"'))
   svg.append('<g clip-path="url(#basin)">')
   # Shallow steps, tile grouting and broken, interlacing sun reflections follow the plane.
   for i in range(3):
    y=b+.03+i*.20
    svg.append(poly(rect(a+.11,y,a+1.26,y+.16,z-3),['#cff3df','#94d6cb','#6bbfc0'][i],f'opacity="{.64-i*.09}"'))
    svg.append(line([(a+.11,y,z-3),(a+1.26,y,z-3)],'#fff9e0',1,.47))
   for i in range(13):
    x=a+i*.4
    svg.append(line([(x,b,z-4),(x,d,z-4)],'#a5ecea',.6,.24))
   for i in range(12):
    y=b+i*.4
    svg.append(line([(a,y,z-4),(c,y,z-4)],'#a5ecea',.6,.27))
   for j in range(104):
    x=rng.uniform(a-.3,c);y=rng.uniform(b,d)
    n=rng.uniform(.10,.56);amp=rng.uniform(.015,.070)
    coords=[(x+n*i/5,y+amp*math.sin(i*1.1+j),z-3.8) for i in range(6)]
    svg.append(line(coords,rng.choice(['#d9fff0','#c1fff8','#0f6e96','#9aedec']),rng.uniform(.55,1.65),rng.uniform(.17,.48)))
   svg.append('</g>')
   svg.append(poly(rect(a,b,c,d,z-4),'none','stroke="#12516a" stroke-width="1.8"'))
   svg.append(line([(a,b,z),(c,b,z),(c,d,z),(a,d,z),(a,b,z)],'#fff4dc',2.4,.88))
   for side in [b-.1,d+.1]:
    for i in range(17):
     x=a+i*(c-a)/17; svg.append(line([(x,side-.08,z+.08),(x,side+.07,z+.08)],'#aa9b85',.75,.65))
   if stage==4:
    def chair(x,y,color):
     svg.append(el(x+.3,y+.67,6,32,14,'#483225',.29))
     for u in [x,x+.59]:
      svg.append(line([(u,y+.02,7),(u,y+.03,22),(u,y+.50,15),(u,y+1.23,15),(u,y+1.24,7)],'#624637',3))
     corners=[(x,y+.03,24),(x+.59,y+.03,24),(x+.59,y+.53,15),(x,y+.53,15)]
     svg.append(poly(corners,color,'stroke="#dad1ba" stroke-width="1.35"'))
     svg.append(poly(rect(x,y+.51,x+.59,y+1.24,15),color,'stroke="#c7bca4" stroke-width="1.2"'))
     svg.append(poly(rect(x+.08,y+.87,x+.51,y+1.20,16),'#a77458','opacity=".88"'))
    def parasol(x,y):
     svg.append(el(x+.14,y+.13,6,38,19,'#342615',.28))
     svg.append(line([(x,y,7),(x,y,72)],'#73503a',4))
     for j in range(10):
      u=j*2*math.pi/10;v=(j+1)*2*math.pi/10
      svg.append(poly([(x,y,76),(x+.85*math.cos(u),y+.85*math.sin(u),53),(x+.85*math.cos(v),y+.85*math.sin(v),53)],['#fae6b9','#d6ae77','#ecd3a2','#fff1d2'][j%4],'stroke="#be9d71" stroke-width=".7"'))
     svg.append(el(x,y,76,3,2,'#ac8660'))
    # Painter's order of the individual terrace pieces follows the rotated depth.
    furnishings=[(6.26,3.38,lambda:chair(6.24,3.29,'#f3e7d0')),(7.01,3.58,lambda:chair(7.03,3.49,'#dedbc0')),(6.91,1.69,lambda:parasol(6.91,1.69))]
    for x,y,draw in sorted(furnishings,key=lambda part:float(p(part[:2]).split(',')[1])):draw()
  svg.append('</svg>')
  (target/f'zwembad-{stage}-{r}.svg').write_text(''.join(svg),encoding='utf-8')
