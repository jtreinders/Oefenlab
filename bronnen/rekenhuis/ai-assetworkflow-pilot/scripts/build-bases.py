"""Original simple geometry controls, not a high-quality upholstery comparator.
blender -b -t 3 --python scripts/build-bases.py
"""
import bpy,math,time,json
from pathlib import Path
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view
P=Path(__file__).resolve().parents[1];out=P/'bases';out.mkdir(exist_ok=True);timings=[]
for obj in ['chair','desk','bed']:
 t=time.perf_counter();bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
 sc=bpy.context.scene;sc.render.engine='CYCLES';sc.cycles.samples=16;sc.cycles.seed=117;sc.cycles.use_denoising=False
 sc.render.resolution_x=sc.render.resolution_y=640;sc.render.resolution_percentage=100
 sc.render.image_settings.file_format='PNG';sc.render.image_settings.color_mode='RGBA';sc.render.film_transparent=True
 sc.view_settings.view_transform='AgX';sc.world.color=(.25,.25,.25)
 mats=[]
 for name,col,rough,metal in [('black',(.035,.042,.05),.55,0),('red',(.45,.015,.025),.5,0),('grey',(.24,.26,.29),.8,0),('screen',(.015,.05,.3),.2,.2),('steel',(.2,.23,.26),.28,.8)]:
  m=bpy.data.materials.new(name);m.diffuse_color=(*col,1);m.use_nodes=True;b=m.node_tree.nodes.get('Principled BSDF');b.inputs['Base Color'].default_value=(*col,1);b.inputs['Roughness'].default_value=rough;b.inputs['Metallic'].default_value=metal;mats.append(m)
 root=bpy.data.objects.new(obj,None);sc.collection.objects.link(root)
 def box(name,loc,size,mat=0,bevel=.025):
  bpy.ops.mesh.primitive_cube_add(size=1,location=loc);o=bpy.context.object;o.name=name;o.dimensions=size;bpy.ops.object.transform_apply(location=False,rotation=False,scale=True);o.data.materials.append(mats[mat]);o.parent=root
  mod=o.modifiers.new('rounded','BEVEL');mod.width=bevel;mod.segments=4;o.modifiers.new('normals','WEIGHTED_NORMAL');return o
 if obj=='chair':
  box('seat',(0,0,.52),(.55,.53,.12));box('back',(0,.22,.98),(.53,.12,.85))
  for x in [-.23,.23]:box('red bolster',(x,.13,1),(.08,.13,.78),1);box('armrest',(x*1.5,0,.75),(.09,.32,.08))
  box('head pillow',(0,.12,1.25),(.3,.12,.15));box('lumbar',(0,.1,.76),(.34,.12,.16))
  box('gaslift',(0,0,.28),(.07,.07,.4),4)
  for k in range(5):
   a=k*math.tau/5;o=box('spoke',(.17*math.cos(a),.17*math.sin(a),.08),(.36,.04,.04),4);o.rotation_euler.z=a
   box('caster',(.34*math.cos(a),.34*math.sin(a),.045),(.09,.07,.09))
 elif obj=='desk':
  box('tabletop',(0,0,.78),(1.8,.85,.08));box('red inset',(0,0,.825),(1.65,.72,.015),1)
  box('L return',(-.65,-.625,.78),(.5,.4,.08));box('red return',(-.65,-.60,.83),(.43,.40,.015),1)
  for x in [-.67,.67]:box('pedestal',(x,0,.38),(.38,.7,.75))
  for z in [.2,.4,.6]:box('drawer',(.67,-.36,z),(.33,.03,.17),1);box('handle',(.67,-.39,z+.04),(.15,.02,.02),4)
  for x,a in [(-.55,-.25),(0,0),(.55,.25)]:
   box('monitor stand',(x,.15,.9),(.05,.06,.2));box('stand foot',(x,.15,.84),(.23,.16,.025))
   o=box('monitor',(x,.22,1.17),(.53,.055,.36));o.rotation_euler.z=a
   o=box('screen',(x,.183,1.17),(.48,.015,.31),3);o.rotation_euler.z=a
  box('keyboard',(0,-.22,.85),(.45,.15,.025));box('mouse',(.37,-.22,.85),(.07,.12,.035))
 else:
  box('frame',(0,0,.25),(1.5,2,.25));box('mattress',(0,0,.43),(1.48,1.97,.22),2,.1)
  box('headboard',(0,.98,.6),(1.6,.12,.85));box('duvet',(0,-.23,.58),(1.52,1.55,.15),0,.09)
  for y in [-.4,-.65]:box('grey band',(0,y,.66),(1.52,.16,.035),2)
  for x,mat in [(-.38,1),(.38,0)]:box('pillow',(x,.65,.62),(.6,.45,.16),mat,.12)
  for x in [-.62,.62]:
   for y in [-.85,.85]:box('leg',(x,y,.08),(.12,.12,.16),4)
 for loc,power,size in [((-3,-4,6),500,4),((4,1,4),230,3)]:
  bpy.ops.object.light_add(type='AREA',location=loc);l=bpy.context.object;l.data.energy=power;l.data.size=size;l.rotation_euler=(Vector((0,0,.5))-l.location).to_track_quat('-Z','Y').to_euler()
 bpy.ops.object.camera_add(location=(6,-6,5.3989794856));cam=bpy.context.object;cam.rotation_euler=(Vector((0,0,.5))-cam.location).to_track_quat('-Z','Y').to_euler();cam.data.type='ORTHO';cam.data.ortho_scale=3.7;sc.camera=cam
 meta=dict(object=obj,buildSeconds=time.perf_counter()-t,camera=list(cam.location),orthoScale=3.7,groundRatio=2,views=[])
 for v in range(4):
  root.rotation_euler.z=-v*math.pi/2;bpy.context.view_layer.update();s=time.perf_counter();sc.render.filepath=str(out/f'{obj}-{v}.png');bpy.ops.render.render(write_still=True)
  q=world_to_camera_view(sc,cam,Vector((0,0,0)));meta['views'].append(dict(view=v,rotation=-v*math.pi/2,renderSeconds=time.perf_counter()-s,floorCenter=[q.x*640,(1-q.y)*640]))
 bpy.ops.wm.save_as_mainfile(filepath=str(out/f'{obj}.blend'));timings.append(meta)
(P/'measurements/base-renders.json').write_text(json.dumps(timings,indent=2))
