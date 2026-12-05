"""Modelleer katoenen stof als een doorlopend mesh onder de bestaande bedcamera."""
from math import cos,sin,pi,exp,copysign
import bpy
from mathutils import Vector

def install(s,root,mat,club,base_dark,base_light,eye):
 def make_material(label,dark,light,grain,rough):
    m=mat(label,dark,rough);n=m.node_tree.nodes;l=m.node_tree.links
    bs=n['Principled BSDF'];bs.inputs['Sheen Weight'].default_value=.21
    tc=n.new('ShaderNodeTexCoord')
    patches=n.new('ShaderNodeTexNoise');patches.inputs['Scale'].default_value=7.6;patches.inputs['Detail'].default_value=3.1;patches.inputs['Roughness'].default_value=.61
    l.new(tc.outputs['Object'],patches.inputs['Vector'])
    ramp=n.new('ShaderNodeValToRGB');ramp.color_ramp.elements[0].position=.16;ramp.color_ramp.elements[0].color=(*dark,1);ramp.color_ramp.elements[1].position=.83;ramp.color_ramp.elements[1].color=(*light,1)
    l.new(patches.outputs['Fac'],ramp.inputs[0]);l.new(ramp.outputs[0],bs.inputs['Base Color'])
    micro=n.new('ShaderNodeTexNoise');micro.inputs['Scale'].default_value=grain;micro.inputs['Detail'].default_value=2.3;l.new(tc.outputs['Object'],micro.inputs['Vector'])
    bump=n.new('ShaderNodeBump');bump.inputs['Strength'].default_value=.26;bump.inputs['Distance'].default_value=.011
    l.new(micro.outputs['Fac'],bump.inputs['Height']);l.new(bump.outputs['Normal'],bs.inputs['Normal'])
    return m
 dyed=make_material('Hoofdstof met zichtbare vezels',base_dark,base_light,214,.79)
 cotton=make_material('Warm ivoorkatoen, fijne vezels',(.43,.48,.52),(.88,.85,.77),232,.87)
 folded=make_material('Gekleurde voering',tuple(v*.63 for v in base_dark),tuple(v*.63 for v in base_light),187,.90)
 vivid=make_material('Accenten van garenverf',tuple(v*.52 for v in eye),eye,210,.81)
 thread=mat('Ingewerkt zichtbaar stiksel',tuple(min(1,v*.68+.07) for v in base_light),.88)
 tape=mat('Omgeboorde donker getinte rand',tuple(v*.77 for v in base_dark),.86)
 def mesh(n,vertices,faces,materials,indices=None):
  data=bpy.data.meshes.new(n);data.from_pydata(vertices,[],faces);data.update()
  o=bpy.data.objects.new(n,data);s.collection.objects.link(o);o.parent=root
  for m in materials:o.data.materials.append(m)
  for i,p in enumerate(data.polygons):
    p.use_smooth=True
    if indices:p.material_index=indices[i]
  return o
 def cord(n,points,r,m,loop=False):
  c=bpy.data.curves.new(n,'CURVE');c.dimensions='3D';c.resolution_u=1;c.bevel_depth=r;c.bevel_resolution=2
  p=c.splines.new('POLY');p.points.add(len(points)-1);p.use_cyclic_u=loop
  for pt,v in zip(p.points,points):pt.co=(*v,1)
  o=bpy.data.objects.new(n,c);s.collection.objects.link(o);o.parent=root;o.data.materials.append(m)
 def smooth(t):
  t=max(0,min(1,t));return t*t*(3-2*t)
 def cloth(u,v):
  # Zachte asymmetrische hoeken. De twee zijranden hangen zonder blokzijde.
  swing=.024*sin(7.5*v+.4)+.011*sin(16.1*v+.7)
  x=(.438-.047*abs(v)**13)*u+swing*abs(u)**3
  y=-.255+.687*v+.018*sin(3.1*u+.3)*v+.012*sin(8.7*u+.6)*abs(v)**8
  y+=.043*abs(u)**10*max(0,-v)**8
  e=abs(u)**11
  z=.509+.015*cos((u+.13)*2.8)+.016*sin(7.4*u+2.6*v)+.010*cos(11.9*v+1.9*u)
  z+=.014*sin(25*u+6*v)*e+.010*sin(17*v+.8)*e
  z-=e*(.123+.019*cos(10*v+u))
  z-=max(0,-v)**15*(.157+.019*sin(11*u+.4))*(1-.37*e)
  # Vier licht bolle banen met fijn ingelegde stiknaden.
  for seam in (-.64,-.25,.17,.57):
   path=seam+.024*sin(3.4*u+seam)
   z-=.010*exp(-((v-path)/.023)**2)*(1-.55*e)
  z+=.020*exp(-((v-.935)/.066)**2)*(1-.64*e)
  if abs(u)>.77 and -.91<y<.49:
   clearance=.411+.025*smooth((.465-z)/.112)
   x=copysign(abs(x)+max(0,clearance-abs(x))*smooth((.470-z)/.019),u)
  return (x,y,z)
 # Het pompeblêd is een vaag scheef, langgerekt waterlelieblad met een duidelijke
 # hoekige inkeping, twee ongelijke lobben en een zachte punt, geen gestippeld hart.
 def leaf_outline():
  nodes=[((0,-1),(.29,-.77),(.91,-.26),(.97,.28)),
         ((.97,.28),(1.05,.86),(.64,1.14),(.27,.94)),
         ((.27,.94),(.13,.86),(.10,.74),(.015,.54)),
         ((.015,.54),(-.13,.77),(-.24,.92),(-.44,.95)),
         ((-.44,.95),(-.97,1.04),(-1.11,.57),(-.94,.13)),
         ((-.94,.13),(-.81,-.32),(-.27,-.78),(0,-1))]
  out=[]
  for a,b,c,d in nodes:
   for i in range(10):
    t=i/10; r=1-t
    out.append(tuple(r**3*x+3*r*r*t*y+3*r*t*t*z+t**3*w for x,y,z,w in zip(a,b,c,d)))
  return out
 def inside_leaf(x,y,poly):
  if abs(x)>1.1 or abs(y)>1.1:return False
  inside=False
  for (x0,y0),(x1,y1) in zip(poly,poly[1:]+poly[:1]):
   if (y0>y)!=(y1>y) and x<x0+(x1-x0)*(y-y0)/(y1-y0):inside=not inside
  return inside
 leaves=leaf_outline() if club=='heerenveen' else []
 # Drie lange witte banen; de zeven rode bladeren liggen in een 2-3-2-ritme.
 placements=[(-.57,.27),(-.57,-.39),(0,.57),(0,-.02),(0,-.60),(.57,.27),(.57,-.39)]
 bend=.42
 def heerenveen_leaf(u,v):
  for du,dv in placements:
   if abs(u-du)>.22 or abs(v-dv)>.23:continue
   x,y=(u-du)*.438,(v-dv)*.687
   a=x*cos(bend)+y*sin(bend); b=-x*sin(bend)+y*cos(bend)
   if inside_leaf(a/.061,b/.102,leaves):return True
  return False
 nu,nv=(190,230) if club=='heerenveen' else (76,130)
 vertices=[cloth(2*i/nu-1,2*j/nv-1) for j in range(nv+1) for i in range(nu+1)]
 faces=[];colors=[]
 for j in range(nv):
    for i in range(nu):
       q=j*(nu+1)+i;faces.append((q,q+1,q+nu+2,q+nu+1))
       u=2*(i+.5)/nu-1;v=2*(j+.5)/nv-1
       strip=v-.026*sin(3.7*u+.2)
       gu=u-.026*sin(3.88*v+.32)
       if club=='groningen':
           c=1 if .38<abs(gu)<.48 or abs(gu)>.83 else 0
       elif club=='heerenveen':
           c=1 if min(abs(gu-q) for q in (-.57,0,.57))<.198 else 0
           if c==1 and heerenveen_leaf(gu,v):c=3
       elif club=='ajax':
           c=0 if abs(gu)<.355 else 1
       else:
           c=0 if gu<0 else 1
           if v<-.870:c=2
       colors.append(c if v<.953 else 2)
 quilt=mesh('Doorlopend gedrapeerd dekbed met ingeweven eigen teambanen',vertices,faces,[dyed,cotton,folded,vivid],colors)
 q=quilt.modifiers.new('Dubbele dekenstof','SOLIDIFY');q.thickness=.014;q.offset=-.65
 def lift(p,z):return (*p[:2],p[2]+z)
 edge=[cloth(2*i/80-1,-1) for i in range(80)]+[cloth(1,2*i/80-1) for i in range(80)]+[cloth(1-2*i/80,1) for i in range(80)]+[cloth(-1,1-2*i/80) for i in range(80)]
 cord('Afgebiesde slingerende dekbedrand',[lift(p,.003) for p in edge],.008,tape,True)
 for j,v in enumerate((-.64,-.25,.17,.57)):
  def pts(u):
   return lift(cloth(u,v+.024*sin(3.4*u+v)),.0052)
  for k in range(30):
   a=-.91+1.82*k/30
   cord(f'Doorpitsteek {j}-{k}',[pts(a),pts(a+.023),pts(a+.038)],.0024,thread)
 # Zachte kussens met gebogen contour, dubbel genaaide rand en volume naar buiten.
 for ident,(x,y,angle,m) in enumerate([(-.194,.57,-.085,dyed if club in ('groningen','heerenveen','feyenoord') else cotton),(.195,.557,.14,cotton if club!='ajax' else dyed)]):
  def shape(r,a,top):
   sx=.171*copysign(abs(cos(a))**.61,cos(a))*r;sy=.174*copysign(abs(sin(a))**.63,sin(a))*r
   dx=cos(angle)*sx-sin(angle)*sy;dy=sin(angle)*sx+cos(angle)*sy
   wobble=.004*sin(5*a+ident)*r*r
   z=.489+.19*sy+wobble+(1-r**3.4)*(.075 if top else -.048)
   return (x+dx,y+dy,z)
  segments=48;bands=12
  vs=[shape(max(.0002,k/bands),2*pi*i/segments,top) for top in (True,False) for k in range(bands+1) for i in range(segments)]
  fs=[]
  for half in range(2):
   off=half*(bands+1)*segments
   for k in range(bands):
    for i in range(segments):
     ni=(i+1)%segments;p=off+k*segments
     face=(p+i,p+ni,p+segments+ni,p+segments+i)
     fs.append(face[::-1] if half==0 else face)
  mesh('Linnen kussen met ingedeukte afgeronde hoeken',vs,fs,[m])
  cord('Rondlopende kussenbies',[shape(1,2*pi*i/96,True) for i in range(96)],.0046,m,True)
