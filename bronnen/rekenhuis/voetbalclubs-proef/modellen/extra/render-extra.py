"""Originele, merkloze voetbalaccessoires: vier views per één spelvak."""
import sys
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parent))
from basis import *
from math import cos,sin,pi,exp,sqrt
here=Path(__file__).resolve().parent
RES=570
ids=dict.fromkeys(('groningen','heerenveen','ajax','feyenoord'),(1,1))
def render(kind,width,depth):
 s=setup();s.cycles.samples=38;s.cycles.adaptive_threshold=.055;s.cycles.use_denoising=False
 s.render.resolution_x=s.render.resolution_y=RES
 root=bpy.data.objects.new(kind,None);s.collection.objects.link(root)
 green=mat('Donkergroen geweven katoen',(.024,.199,.084),.80)
 white=mat('Warm wit garen',(.79,.78,.70),.75)
 red=mat('Donkerrood',(.53,.040,.043),.57)
 blue=mat('Diepblauw',(.023,.126,.42),.50)
 black=mat('Matzwart staal',(.040,.049,.054),.39,.58,.10)
 gold=mat('Verouderd messing',(.56,.31,.095),.29,.75,.19)
 clear=mat('Zacht mat witpolymeer',(.71,.74,.72),.42,0,.15)
 oak=mat('Oliegewreven hout',(.28,.144,.059),.48,0,.17)
 light_blue=mat('Vergrijsd lichtblauw',(.31,.44,.60),.46)
 def bump(m,scale,amt):
   n=m.node_tree.nodes;l=m.node_tree.links
   tex=n.new('ShaderNodeTexNoise');tex.inputs['Scale'].default_value=scale;tex.inputs['Detail'].default_value=3
   b=n.new('ShaderNodeBump');b.inputs['Strength'].default_value=amt;b.inputs['Distance'].default_value=.012
   l.new(tex.outputs['Fac'],b.inputs['Height']);l.new(b.outputs['Normal'],n['Principled BSDF'].inputs['Normal'])
 for m,scale in [(green,102),(white,175),(red,127),(blue,148)]:bump(m,scale,.28)
 def f(o,m):
    o.parent=root;o.data.materials.append(m)
    for p in getattr(o.data,'polygons',[]):p.use_smooth=True
    return o
 def box(name,dim,pos,m,bevel=.014,rot=None):
    bpy.ops.mesh.primitive_cube_add(size=1,location=pos);o=bpy.context.object;o.name=name;o.scale=dim;bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    if bevel:
      b=o.modifiers.new('Ronding','BEVEL');b.width=bevel;b.segments=4;o.modifiers.new('Vlakke vlakken','WEIGHTED_NORMAL')
    if rot:o.rotation_euler=rot
    return f(o,m)
 def cyl(name,a,b,h,p,m,be=.013):
    bpy.ops.mesh.primitive_cone_add(vertices=44,radius1=a,radius2=b,depth=h,location=p);o=bpy.context.object;o.name=name
    if be:
      w=o.modifiers.new('Rand','BEVEL');w.width=be;w.segments=4;o.modifiers.new('Normals','WEIGHTED_NORMAL')
    return f(o,m)
 def ball(name,dim,p,rot,m):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=1,segments=22,ring_count=15,location=p);o=bpy.context.object;o.name=name;o.scale=dim;o.rotation_euler=rot;return f(o,m)
 def line(name,points,r,m,loop=False):
    c=bpy.data.curves.new(name,'CURVE');c.dimensions='3D';c.bevel_depth=r;c.bevel_resolution=3
    sp=c.splines.new('POLY');sp.points.add(len(points)-1);sp.use_cyclic_u=loop
    for p,v in zip(sp.points,points):p.co=(*v,1)
    o=bpy.data.objects.new(name,c);s.collection.objects.link(o);return f(o,m)
 def ring(name,c,d,r,m):
    return line(name,[(c[0]+d*math.cos(j*2*math.pi/88),c[1]+d*math.sin(j*2*math.pi/88),c[2]) for j in range(88)],r,m,True)
 def rod(p,q,rr,m):
    a,b=Vector(p),Vector(q);v=b-a
    o=cyl('Steun',rr,rr,v.length,(a+b)/2,m,min(.003,rr/3));o.rotation_euler=v.to_track_quat('Z','Y').to_euler()
    return o
 feet=[]
 def legs(dx,dy,top,m,rad=.037):
   for x in (-dx,dx):
      for y in (-dy,dy):
        box('Poot',(2*rad,2*rad,top),(x,y,top/2),m,.010);feet.append((x,y,0.))
 def mesh(name,verts,faces,materials,indices=None,gentle=True,thickness=0):
  m=bpy.data.meshes.new(name);m.from_pydata(verts,[],faces);m.update()
  o=bpy.data.objects.new(name,m);s.collection.objects.link(o);o.parent=root
  for mat0 in materials:m.materials.append(mat0)
  for i,face in enumerate(m.polygons):
   face.use_smooth=gentle
   if indices is not None:face.material_index=indices[i]
  if thickness:
   md=o.modifiers.new('Zachte dikte','SOLIDIFY');md.thickness=thickness
  return o
 if kind=='groningen':
  for x in (-.356,.356):
   box('Geolied afgerond voetstuk',(.14,.46,.085),(x,0,.0425),oak,.024)
   feet.append((x,0,0))
   rod((x,0,.078),(x,0,1.121),.029,black)
   ball('Donkergroen houten knop bovenaan',(.045,.044,.048),(x,0,1.167),(0,0,0),green)
  rod((-.357,0,1.116),(.357,0,1.116),.031,oak)
  box('Smalle opberglat',(.76,.112,.046),(0,.045,.36),oak,.012)
  for side in (-1,1):
   def surface(u,t):
    # Twee kanten van een afgewerkte, fijn geribbelde textielbaan over één stang.
    xx=.012+.409*u+.015*sin(pi*t*1.65+.55)
    yy=side*(.041+.029*sin(pi*t/2)+.014*cos(5.2*pi*u+6*t))
    zz=1.145-(.60 if side==-1 else .38)*t+(.014*cos(10*u+side*t)+.014*sin(3*u))*t**4
    return xx,yy,zz
   w,h=32,40
   verts=[surface(ix/w-.5,j/h) for j in range(h+1) for ix in range(w+1)]
   faces=[];indices=[]
   for j in range(h):
    for i in range(w):
     a=j*(w+1)+i;faces.append((a,a+1,a+w+2,a+w+1))
     indices.append(int(j in range(10,15) or j in range(25,29) or j in [36,37]))
   mesh('Dubbelgevouwen groene supportsjaal',verts,faces,[green,white],indices,thickness=.011)
   for i in (-.47,.47):
    line('Omgestikte zijzoom',[surface(i,j/25) for j in range(26)],.008,white)
   for j in range(19):
    x,y,z=surface(j/18-.5,1)
    line('Losse katoenen franje',[(x,y,z),(x+.005*sin(j),y+side*.008,z-.028),(x+.008*sin(j),y+side*.017,z-.050-.004*cos(j*2.7))],.0053,green if j%2 else white)
 if kind=='heerenveen':
  legs(.327,.248,.082,black,.029)
  box('Berkenhouten compacte dekenkist',(.85,.658,.47),(0,0,.297),blue,.063)
  box('Witte dekselrand',(.878,.685,.084),(0,0,.557),clear,.038)
  box('Geprofileerd lichtblauw inlegblad',(.76,.561,.039),(0,0,.61),light_blue,.023)
  box('Wit gelakt verdiept voorpaneel',(.739,.022,.298),(0,-.331,.307),clear,.042)
  for i in range(5):box('Afwisselende blauwe baan',(.057,.025,.279),(-.303+i*.153,-.347,.307),blue,.013)
  for x in (-.212,0,.212):
   pts=[]
   for i in range(45):
    v=i*2*pi/45
    pts.append((x+.036*cos(v)+.012*sin(2*v),-.366,.29+.059*sin(v)+.013*cos(2*v+.13)))
   mesh('Eigen kleine rode blaadjes als inleg',pts,[tuple(range(len(pts)))],[red],gentle=False,thickness=.008)
   line('Fijne geborstelde messing bladnerf',[(x-.021,-.373,.245),(x-.008,-.374,.283),(x+.014,-.374,.338)],.003,gold)
  for x in (-.275,.275):
   box('Messing detail aan bovenzijde',(.047,.100,.019),(x,.228,.633),gold,.007)
  for side in (-1,1):
   for j in (-1,1):
    rod((side*.421,j*.136,.27),(side*.453,j*.124,.28),.012,black)
   line('Donker zijhandvat',[(side*.452,-.123,.281),(side*.461,-.067,.229),(side*.461,.069,.229),(side*.452,.123,.281)],.016,black)
 if kind=='ajax':
  box('Donker hoekig voetplateau',(.716,.669,.071),(0,0,.0355),black,.025);feet.append((0,0,0))
  box('Licht sculpturaal displaypodium',(.61,.555,.724),(0,0,.421),clear,.075)
  box('Brede rode middenbaan aan voor- en achterzijde',(.273,.020,.621),(0,-.279,.43),red,.017)
  box('Brede rode strook aan achterzijde',(.273,.020,.621),(0,.279,.43),red,.017)
  box('Mat aluminium deksel met middeninleg',(.632,.574,.068),(0,0,.789),clear,.031)
  box('Rode strook loopt door op het blad',(.273,.561,.018),(0,0,.833),red,.009)
  cyl('Verzonken messing houder',.151,.147,.037,(0,.022,.854),gold,.012)
  # Kleine abstracte balvorm, zonder merk, logos, cijfers of teksten.
  ball('Glanzende voetbal',(.132,.132,.132),(0,.022,1.003),(0,0,.10),white)
  for j in range(5):
   a=2*pi*j/5
   pts=[(.139*sin(t*pi/16)*cos(a),.022+.139*sin(t*pi/16)*sin(a),1.003+.138*cos(t*pi/16)) for t in range(17)]
   line('Dunne gestikte naad bal',pts,.0045,black)
  ring('Dwarsnaad van merkloze bal',(0,.022,1.003),.138,.004,black)
 if kind=='feyenoord':
  for x in (-.344,.344):
   for y in (-.229,.229):
    box('Verzonken rubber voetje',(.088,.098,.032),(x,y,.016),black,.009);feet.append((x,y,0.))
    rod((x,y,.031),(x*.95,y*.93,.432),.042,black)
   for z in (.115,.388):rod((x,-.232,z),(x,.232,z),.026,black)
  for y in (-.244,.244):rod((-.372,y,.415),(.372,y,.415),.038,black)
  box('Zwarte afgeronde kuipbasis',(.831,.548,.079),(0,0,.449),black,.027)
  for x,m in ((-.202,red),(.202,white)):
   # Werkelijke afzonderlijke kussens met contrastbies.
   box('Half rood, half wit gevormd zitkussen',(.394,.503,.149),(x,0,.547),m,.067)
   line('Rondlopende doorgestikte zwarte rand',[(x-.158,-.2,.6),(x+.158,-.2,.6),(x+.171,-.161,.61),(x+.171,.16,.61),(x+.152,.20,.6),(x-.15,.20,.6),(x-.171,.16,.61),(x-.171,-.16,.61)],.006,black,True)
  for z in (.165,.207):rod((-.323,.164,z),(.323,.164,z),.015,black)
  for x in [-.29,-.16,-.03,.10,.23]:
   box('Stalen opslagrooster onder de bank',(.023,.406,.022),(x,0,.16),black,.004)
 setup_light(s)
 tar=Vector((.45,-.54,.50))
 bpy.ops.object.camera_add(location=tar+Vector((6,-6,6*math.sqrt(2)*math.tan(math.pi/6))))
 cam=bpy.context.object;s.camera=cam;cam.rotation_euler=(tar-cam.location).to_track_quat('-Z','Y').to_euler();cam.data.type='ORTHO';cam.data.ortho_scale=3.85
 bpy.context.view_layer.update()
 def xy(v):
    q=world_to_camera_view(s,cam,Vector(v));return(q.x*RES,(1-q.y)*RES)
 o=xy((0,0,0));vx=[b-a for a,b in zip(o,xy((1,0,0)))];vy=[b-a for a,b in zip(o,xy((0,-1,0)))]
 assert abs(vx[1]/vx[0]-.5)<1e-5 and abs(vy[1]/vy[0]+.5)<1e-5
 meta=[];out=here/'out'/kind;out.mkdir(exist_ok=True,parents=True)
 for r in range(4):
    w,d=(width,depth) if not r%2 else (depth,width)
    root.location=(w/2,-d/2,0);root.rotation_euler=(0,0,r*math.pi/2);bpy.context.view_layer.update()
    contact=[]
    for f0 in feet:
        q=root.matrix_world@Vector(f0);assert abs(q.z)<1e-6 and 0<q.x<w and 0<-q.y<d
        contact.append([q.x,-q.y])
    meta.append(dict(rotation=r,footprint=[w,d],origin=o,gameX=vx,gameY=vy,contact_points_tiles=contact))
    s.render.filepath=str(out/f'{kind}-{r}.png');bpy.ops.render.render(write_still=True)
    if r==0:bpy.ops.wm.save_as_mainfile(filepath=str(out/f'{kind}.blend'),compress=True)
 (out/'meta.json').write_text(json.dumps(meta,indent=2))
for kind,(w,d) in ids.items():
 if "--" not in sys.argv or kind in sys.argv[sys.argv.index("--")+1:]:render(kind,w,d)
