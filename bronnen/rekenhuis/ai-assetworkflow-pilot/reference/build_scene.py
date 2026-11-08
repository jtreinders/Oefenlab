"""Original procedural chair; Blender 4.3.2. No external meshes/textures.
blender -b -t 3 --python .../build_scene.py -- --output /tmp/pilot [--views 0,1,2,3] [--samples 96]
"""
import bpy, math, json, time, argparse, sys
from pathlib import Path
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view
P=Path(__file__).resolve().parent
ap=argparse.ArgumentParser();ap.add_argument('--output',default=str(P/'renders'));ap.add_argument('--views',default='0,1,2,3');ap.add_argument('--samples',type=int,default=96)
a=ap.parse_args(sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else [])
out=Path(a.output);out.mkdir(parents=True,exist_ok=True); start=time.perf_counter()
bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
bpy.context.preferences.filepaths.save_version=0
scene=bpy.context.scene
scene.render.engine='CYCLES';scene.cycles.device='CPU';scene.cycles.samples=a.samples;scene.cycles.use_denoising=False;scene.cycles.seed=117;scene.cycles.use_adaptive_sampling=True;scene.cycles.adaptive_threshold=.03;scene.cycles.adaptive_min_samples=8
scene.render.resolution_x=scene.render.resolution_y=1280;scene.render.resolution_percentage=100
scene.render.image_settings.file_format='PNG';scene.render.image_settings.color_mode='RGBA';scene.render.image_settings.color_depth='8';scene.render.film_transparent=True
scene.view_settings.view_transform='AgX';scene.view_settings.look='AgX - Medium High Contrast';scene.view_settings.exposure=0.5
scene.world.color=(.22,.22,.22)
def material(name,col,rough=.4,metal=0,grain=False):
 m=bpy.data.materials.new(name);m.diffuse_color=(*col,1);m.use_nodes=True;n=m.node_tree.nodes;l=m.node_tree.links;b=n.get('Principled BSDF');b.inputs['Base Color'].default_value=(*col,1);b.inputs['Roughness'].default_value=rough;b.inputs['Metallic'].default_value=metal
 if grain:
  tex=n.new('ShaderNodeTexNoise');tex.inputs['Scale'].default_value=260;tex.inputs['Detail'].default_value=2;tex.inputs['Roughness'].default_value=.72
  bump=n.new('ShaderNodeBump');bump.inputs['Strength'].default_value=.16;bump.inputs['Distance'].default_value=.0007;l.new(tex.outputs['Fac'],bump.inputs['Height']);l.new(bump.outputs['Normal'],b.inputs['Normal'])
  ramp=n.new('ShaderNodeMapRange');ramp.inputs['To Min'].default_value=rough-.06;ramp.inputs['To Max'].default_value=rough+.06;l.new(tex.outputs['Fac'],ramp.inputs[0]);l.new(ramp.outputs[0],b.inputs['Roughness'])
 return m
leather=material('Antraciet kunstleer — fijne nerf',(.032,.038,.044),.39,grain=True)
insert=material('Mat gestoffeerd middenpaneel',(.021,.026,.031),.56,grain=True)
red=material('Dieprood kunstleer',(.29,.009,.016),.48,grain=True)
redThread=material('Rood stikgaren',(.58,.035,.039),.65)
thread=material('Grijs stikgaren',(.19,.21,.22),.72)
steel=material('Geborsteld aluminium',(.26,.30,.34),.26,.85)
black=material('Zwart gepoedercoat staal',(.018,.022,.027),.31,.5)
rubber=material('Rubber wielen',(.012,.015,.019),.65)
plastic=material('Armsteun PU',(.027,.032,.036),.55,grain=True)
root=bpy.data.objects.new('CHAIR — pivot vloercentrum',None);scene.collection.objects.link(root);root.scale=(.9,.9,.9)
def finish(o,name,mat,parent=True):
 o.name=name;o.data.materials.append(mat)
 if parent:o.parent=root
 if o.type=='MESH':
  for p in o.data.polygons:p.use_smooth=True
 return o
def tube(name,pts,r,mat,closed=False):
 c=bpy.data.curves.new(name,'CURVE');c.dimensions='3D';c.resolution_u=16;c.bevel_depth=r;c.bevel_resolution=3;s=c.splines.new('POLY');s.points.add(len(pts)-1)
 for p,co in zip(s.points,pts):p.co=(*co,1)
 s.use_cyclic_u=closed;o=bpy.data.objects.new(name,c);scene.collection.objects.link(o);return finish(o,name,mat)
def cyl(name,center,r,depth,mat,axis=(0,0,1)):
 bpy.ops.mesh.primitive_cylinder_add(vertices=48,radius=r,depth=depth,location=center);o=bpy.context.object;o.rotation_euler=Vector(axis).to_track_quat('Z','Y').to_euler();b=o.modifiers.new('Gefreesde rand','BEVEL');b.width=.004;b.segments=3;return finish(o,name,mat)
def bar(name,p,q,r,mat):
 v=Vector(q)-Vector(p);return cyl(name,(Vector(p)+Vector(q))/2,r,v.length,mat,v)
def pillow(name,center,size,mat,p=.45,rotation=0):
 # Superellipsoid with a true inflated surface, no beveled block or flat top.
 verts=[];faces=[];nu=64;nv=32
 def sp(x):return math.copysign(abs(x)**p,x)
 for j in range(nv+1):
  v=-math.pi/2+math.pi*j/nv
  for i in range(nu):
   u=2*math.pi*i/nu;verts.append((size[0]/2*sp(math.cos(v))*sp(math.cos(u)),size[1]/2*sp(math.cos(v))*sp(math.sin(u)),size[2]/2*sp(math.sin(v))))
 for j in range(nv):
  for i in range(nu):faces.append((j*nu+i,j*nu+(i+1)%nu,(j+1)*nu+(i+1)%nu,(j+1)*nu+i))
 m=bpy.data.meshes.new(name);m.from_pydata(verts,[],faces);m.update();o=bpy.data.objects.new(name,m);scene.collection.objects.link(o);o.location=center;o.rotation_euler.x=rotation;return finish(o,name,mat)
# Five tapered curved aluminium spokes, paired wheels and inset hubs.
cyl('Voethub',(0,0,.155),.068,.075,black)
for k in range(5):
 t=2*math.pi*k/5+.18;u=Vector((math.cos(t),math.sin(t),0));v=Vector((-math.sin(t),math.cos(t),0))
 pts=[tuple(u*d+Vector((0,0,z))) for d,z in [(.035,.172),(.12,.16),(.23,.118),(.32,.10)]]
 tube('Stervoet gebogen aluminium',pts,.022,steel)
 tube('Boveninleg stervoet',[tuple(u*d+Vector((0,0,z+.018))) for d,z in [(.075,.17),(.16,.145),(.25,.118),(.30,.107)]],.007,black)
 c=u*.325+Vector((0,0,.052));bar('Wielvork',tuple(u*.32+Vector((0,0,.11))),c,.014,black)
 for side in [-1,1]:
  cc=c+v*side*.022;cyl('Dubbel rubber zwenkwiel',cc,.045,.027,rubber,v);cyl('Verzonken wielnaaf',cc+v*side*.015,.020,.002,black,v)
cyl('Gasveer onder',(0,0,.232),.037,.16,black);cyl('Gasveer chroom',(0,0,.347),.023,.13,steel)
pillow('Zitmechanisme',(0,.01,.402),(.25,.28,.055),black)
bar('Verstelhendel',(.09,-.01,.40),(.24,-.07,.39),.009,steel);pillow('Verstelgreep',(.25,-.075,.39),(.07,.035,.027),plastic)
# Seat pan, waterfall cushion, raised red side bolsters and double piping.
pillow('Gevormde onderkuip',(0,0,.463),(.54,.54,.105),black,p=.42)
pillow('Zitkussen — afgeronde waterval',(0,-.035,.515),(.40,.49,.105),leather,p=.48)
for side in [-1,1]:
 o=pillow('Rode zittingbolster',(side*.225,.005,.535),(.105,.49,.13),red,p=.56);o.rotation_euler.y=-side*.16
 pts=[(side*.18,-.25+.46*j/60,.54+.014*math.sin(math.pi*j/60)) for j in range(61)];tube('Naad zitting',pts,.0013,thread)
# Back is a sculpted loft with shoulder wings, waist and recline. Front faces -Y.
profile=[(.0,.205),(.08,.235),(.22,.21),(.42,.205),(.62,.255),(.73,.278),(.83,.25),(.95,.195),(1,.165)]
def width(t):
 for (t0,w0),(t1,w1) in zip(profile,profile[1:]):
  if t0<=t<=t1:
   f=(t-t0)/(t1-t0);f=f*f*(3-2*f);return w0+(w1-w0)*f
 return profile[-1][1]
def backpoint(t,angle,offset=0):
 # cross section with softly squared depth, extra forward sweep at wings
 w=width(t);cx=math.cos(angle);sy=math.sin(angle)
 x=w*math.copysign(abs(cx)**.72,cx)
 y=.203+t*.14+(.065+offset)*math.copysign(abs(sy)**.7,sy)
 z=.55+t*.795
 return (x,y,z)
verts=[];faces=[];nu=96;nv=80
for j in range(nv+1):
 for i in range(nu):verts.append(backpoint(j/nv,2*math.pi*i/nu))
for j in range(nv):
 for i in range(nu):faces.append((j*nu+i,j*nu+(i+1)%nu,(j+1)*nu+(i+1)%nu,(j+1)*nu+i))
faces.append(tuple(reversed(range(nu))));faces.append(tuple(nv*nu+i for i in range(nu)))
m=bpy.data.meshes.new('Kuip loft');m.from_pydata(verts,[],faces);m.update();o=bpy.data.objects.new('Ergonomische rugkuip',m);scene.collection.objects.link(o);finish(o,o.name,leather)
bev=o.modifiers.new('Zachte kuiprand','BEVEL');bev.width=.012;bev.segments=3
# Separate red upholstered wings follow the waist and shoulder curve.
for side in [-1,1]:
 verts=[];faces=[];nr=56;ns=32
 for j in range(nr+1):
  t=.035+.925*j/nr;w=width(t);taper=math.sin(math.pi*j/nr)**.35
  for i in range(ns):
   u=2*math.pi*i/ns
   verts.append((side*(w-.039+ .048*taper*math.cos(u)),.181+t*.14+.063*taper*math.sin(u),.55+t*.795))
 for j in range(nr):
  for i in range(ns):faces.append((j*ns+i,j*ns+(i+1)%ns,(j+1)*ns+(i+1)%ns,(j+1)*ns+i))
 mesh=bpy.data.meshes.new('Bolster');mesh.from_pydata(verts,[],faces);mesh.update();ob=bpy.data.objects.new('Rode gevormde rugbolster',mesh);scene.collection.objects.link(ob);finish(ob,ob.name,red)
 pts=[]
 for j in range(101):
  t=.07+.85*j/100;pts.append((side*(width(t)-.062),.117+t*.14,.55+t*.795))
 tube('Bolster — dubbele stiknaad',pts,.0018,redThread)
# Four softly pillowed centre panels, curved/reclined as a set.
for j,(t,h,w) in enumerate([(.17,.19,.325),(.40,.165,.32),(.61,.15,.34),(.81,.125,.29)]):
 z=.55+t*.795; y=.125+t*.14
 pillow('Gestoffeerd middenpaneel '+str(j),(0,y,z),(w,.07,h),insert if j in [1,2] else leather,p=.48,rotation=-.175)
 # Actual small individual stitch dashes along both vertical panel edges.
 for side in [-1,1]:
  for k in range(10):
   zz=z-h*.36+k*h*.072;yy=y-.037+(zz-z)*.175
   tube('Verzonken paneelstiksel',[(side*w*.445,yy,zz),(side*w*.445,yy+.0005,zz+.004)],.00065,thread)
# Independent head and lumbar pillows: piping and pull creases.
pillow('Lendenkussen',(0,.093,.705),(.335,.108,.135),leather,p=.60,rotation=-.10)
pillow('Hoofdkussen',(0,.225,1.237),(.275,.105,.115),leather,p=.60,rotation=-.175)
for z,y,w,h in [(.705,.040,.295,.094),(1.237,.171,.235,.078)]:
 pts=[]
 for i in range(101):
  t=2*math.pi*i/100;pts.append((w/2*math.copysign(abs(math.cos(t))**.45,math.cos(t)),y+.004*abs(math.cos(t)),z+h/2*math.copysign(abs(math.sin(t))**.5,math.sin(t))))
 tube('Kussen bies',pts,.0013,thread,True)
# Rear seam spine, strap and side hinge plates visible in back views.
for side in [-1,1]:
 tube('Achternaad',[(side*width(t)*.65,.271+t*.14,.55+t*.795) for t in [j/80 for j in range(3,77)]],.0015,thread)
 pillow('Rugband',(side*.11,.305,.82),(.025,.018,.29),black,p=.35,rotation=-.175)
 cyl('Rugscharnier',(side*.265,.17,.52),.047,.023,black,(1,0,0));cyl('Scharnierbout',(side*.28,.17,.52),.014,.005,steel,(1,0,0))
 # Height-adjustable steel arm stems and sculpted PU pads.
 bar('Armsteun verticaal',(side*.29,.045,.465),(side*.29,.045,.72),.017,black)
 cyl('Armstelring',(side*.29,.045,.62),.022,.028,steel)
 pillow('Armsteun drager',(side*.29,-.02,.728),(.082,.27,.026),black)
 pillow('Zachte PU armlegger',(side*.29,-.04,.756),(.111,.295,.056),plastic,p=.48)
 tube('Armlegger rand',[(side*.29+.044*math.cos(t),-.04+.127*math.sin(t),.755) for t in [j*2*math.pi/100 for j in range(100)]],.001,thread,True)
# Transparent AO receiver: finite-distance raytraced contact shadows, no infinite
# noisy catcher or post-export alpha erasure. Lighting of chair remains Cycles.
bpy.ops.mesh.primitive_plane_add(size=4,location=(0,0,0));floor=bpy.context.object;floor.name='Vaste transparante contactschaduw'
mat=bpy.data.materials.new('Contact AO — afstand 18 cm');mat.use_nodes=True;n=mat.node_tree.nodes;n.clear();l=mat.node_tree.links
output=n.new('ShaderNodeOutputMaterial');mix=n.new('ShaderNodeMixShader');transparent=n.new('ShaderNodeBsdfTransparent');dark=n.new('ShaderNodeEmission');dark.inputs['Color'].default_value=(.022,.025,.03,1)
ao=n.new('ShaderNodeAmbientOcclusion');ao.inputs['Distance'].default_value=.18;ao.samples=16
invert=n.new('ShaderNodeMath');invert.operation='SUBTRACT';invert.inputs[0].default_value=1
strength=n.new('ShaderNodeMath');strength.operation='MULTIPLY';strength.inputs[1].default_value=.65
l.new(ao.outputs['AO'],invert.inputs[1]);l.new(invert.outputs[0],strength.inputs[0]);l.new(strength.outputs[0],mix.inputs[0]);l.new(transparent.outputs[0],mix.inputs[1]);l.new(dark.outputs[0],mix.inputs[2]);l.new(mix.outputs[0],output.inputs[0]);floor.data.materials.append(mat)
def area(name,pos,power,size,color):
 bpy.ops.object.light_add(type='AREA',location=pos);o=bpy.context.object;o.name=name;o.data.energy=power;o.data.shape='DISK';o.data.size=size;o.data.color=color;o.rotation_euler=(Vector((0,0,.65))-o.location).to_track_quat('-Z','Y').to_euler()
area('Key — zacht linksboven',(-2.5,-3.5,5),380,3.0,(1,.91,.83))
area('Fill — koel',(3,-1,3),170,2.5,(.78,.87,1))
area('Rim — materiaalrand',(.5,3,3.5),250,2.0,(1,.88,.81))
# 2:1 dimetric ground projection, identical to game's 80 x 40 diamond.
bpy.ops.object.camera_add(location=(6,-6,4.898979485566+0.57735026919));camera=bpy.context.object;camera.name='Vaste orthografische 80x40 camera';target=Vector((0,0,.57735026919));camera.rotation_euler=(target-camera.location).to_track_quat('-Z','Y').to_euler();camera.data.type='ORTHO';camera.data.ortho_scale=4;scene.camera=camera
# Save canonical view zero, without volatile output path.
root.rotation_euler.z=0;scene.render.filepath='//source-0.png';bpy.ops.wm.save_as_mainfile(filepath=str(out/'gaming-chair.blend'))
meta={'generator':'chair-pilot-1.0','blender':bpy.app.version_string,'samples':a.samples,'seed':117,'renderSettings':{'adaptive':True,'adaptiveThreshold':.03,'minimumSamples':8,'denoiser':False,'viewTransform':'AgX','look':'AgX - Medium High Contrast','exposure':.5,'transparentFilm':True,'threadsCommand':3},'engine':'CYCLES CPU','sourceSize':[1280,1280],'logicalSize':[320,320],'anchor':[160,180],'floorCenter':[160,200],'pivot':[0,0,0],'footprint':[1,1],'camera':{'position':list(camera.location),'rotation':list(camera.rotation_euler),'orthoScale':4,'groundRatio':2},'objectScale':[.9,.9,.9],'lighting':'stationary key/fill/rim; raytraced AO contact receiver, distance .18, opacity .65; no cast room shadow','projectionBasis':{name:[float(q.x*320),float((1-q.y)*320)] for name,point in [('origin',(0,0,0)),('x',(1,0,0)),('y',(0,1,0))] for q in [world_to_camera_view(scene,camera,Vector(point))]},'buildSeconds':time.perf_counter()-start,'views':[]}
for r in map(int,a.views.split(',')):
 root.rotation_euler.z=-r*math.pi/2;bpy.context.view_layer.update();t=time.perf_counter();scene.render.filepath=str(out/f'source-{r}.png');bpy.ops.render.render(write_still=True)
 p=world_to_camera_view(scene,camera,Vector((0,0,0)));meta['views'].append({'rotation':r,'radians':-r*math.pi/2,'floorCenter':[round(p.x*320,6),round((1-p.y)*320,6)],'camera':{'position':list(camera.location),'rotation':list(camera.rotation_euler),'orthoScale':camera.data.ortho_scale},'renderSeconds':time.perf_counter()-t})
(out/'scene-metadata.json').write_text(json.dumps(meta,indent=2)+'\n')
