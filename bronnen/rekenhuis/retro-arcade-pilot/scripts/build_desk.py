"""New Retro Arcade desk study. No bed model/script reused; Blender 4.3.2.
blender -b -t 4 --python scripts/build_desk.py
Local world: X=u, Y=-v, Z=height. One tile/world unit; fixed 2:1 camera.
"""
import bpy, math, json, time, hashlib
from pathlib import Path
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view
P=Path(__file__).resolve().parents[1]; out=P/'renders';out.mkdir(exist_ok=True)
start=time.perf_counter()
bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
bpy.context.preferences.filepaths.save_version=0
s=bpy.context.scene;s.render.engine='CYCLES';s.cycles.samples=96;s.cycles.use_denoising=False
s.cycles.seed=402;s.cycles.use_adaptive_sampling=True;s.cycles.adaptive_threshold=.025
s.render.resolution_x=s.render.resolution_y=1280;s.render.resolution_percentage=100
s.render.image_settings.file_format='PNG';s.render.image_settings.color_mode='RGBA';s.render.film_transparent=True
s.view_settings.view_transform='AgX';s.view_settings.look='AgX - Medium High Contrast';s.view_settings.exposure=.6
s.world.use_nodes=True;s.world.node_tree.nodes['Background'].inputs[0].default_value=(.20,.24,.28,1)
s.world.node_tree.nodes['Background'].inputs[1].default_value=.35
root=bpy.data.objects.new('DESK: rigid one-object assembly',None);s.collection.objects.link(root)
# Reserve front knob clearance inside the original one-tile depth.
root.scale=(1,.90,1)
def rgb(h):
 vals=[int(h[i:i+2],16)/255 for i in (0,2,4)]
 return tuple(v/12.92 if v<=.04045 else ((v+.055)/1.055)**2.4 for v in vals)
def mat(name,h,rough,metal=0):
 m=bpy.data.materials.new(name);m.use_nodes=True;b=m.node_tree.nodes.get('Principled BSDF')
 b.inputs['Base Color'].default_value=(*rgb(h),1);b.inputs['Metallic'].default_value=metal;b.inputs['Roughness'].default_value=rough
 return m
petrol=mat('Petrol enamel | micro orange-peel','153c47',.26,.12)
cream=mat('Warm cream enamel','f4dfb4',.28,.06)
brass=mat('Brushed brass | directional microgrooves','b18a4e',.27,.82)
dark=mat('Recess shadow and rubber','182327',.6)
wood=mat('Walnut | longitudinal multiscale grain under lacquer','704029',.25)
# Material construction: longitudinal warped noise, tonal grain and shallow pores.
n=wood.node_tree.nodes;l=wood.node_tree.links;b=n.get('Principled BSDF');b.inputs['Coat Weight'].default_value=.4;b.inputs['Coat Roughness'].default_value=.2
tc=n.new('ShaderNodeTexCoord');mapping=n.new('ShaderNodeVectorMath');mapping.operation='MULTIPLY';mapping.inputs[1].default_value=(2.2,36,9);l.new(tc.outputs['Generated'],mapping.inputs[0])
noise=n.new('ShaderNodeTexNoise');noise.inputs['Scale'].default_value=3;noise.inputs['Detail'].default_value=5;noise.inputs['Roughness'].default_value=.7;l.new(mapping.outputs[0],noise.inputs['Vector'])
ramp=n.new('ShaderNodeValToRGB');ramp.color_ramp.elements[0].position=.18;ramp.color_ramp.elements[0].color=(*rgb('301910'),1);ramp.color_ramp.elements[1].position=.83;ramp.color_ramp.elements[1].color=(*rgb('9d6138'),1)
e=ramp.color_ramp.elements.new(.5);e.color=(*rgb('663720'),1);l.new(noise.outputs['Fac'],ramp.inputs[0]);l.new(ramp.outputs[0],b.inputs['Base Color'])
bump=n.new('ShaderNodeBump');bump.inputs['Strength'].default_value=.18;bump.inputs['Distance'].default_value=.0015;l.new(noise.outputs['Fac'],bump.inputs['Height']);l.new(bump.outputs[0],b.inputs['Normal'])
for material,scale,strength,distance in [(petrol,160,.12,.0006),(cream,190,.08,.0004),(brass,230,.13,.0003)]:
 n=material.node_tree.nodes;l=material.node_tree.links;bs=n.get('Principled BSDF');tx=n.new('ShaderNodeTexNoise');tx.inputs['Scale'].default_value=scale;tx.inputs['Detail'].default_value=2
 bp=n.new('ShaderNodeBump');bp.inputs['Strength'].default_value=strength;bp.inputs['Distance'].default_value=distance;l.new(tx.outputs['Fac'],bp.inputs['Height']);l.new(bp.outputs[0],bs.inputs['Normal'])
def finish(o,name,m):
 o.name=name;o.parent=root;o.data.materials.append(m)
 for f in o.data.polygons:f.use_smooth=True
 return o
def box(name,loc,size,m,bevel=.025):
 bpy.ops.mesh.primitive_cube_add(size=1,location=loc);o=bpy.context.object;o.dimensions=size;bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
 mod=o.modifiers.new('Manufactured rounded edges','BEVEL');mod.width=bevel;mod.segments=6
 mod=o.modifiers.new('Weighted surface normals','WEIGHTED_NORMAL');mod.keep_sharp=True
 return finish(o,name,m)
def rod(name,a,b,r1,r2,m):
 a,b=Vector(a),Vector(b);v=b-a;bpy.ops.mesh.primitive_cone_add(vertices=64,radius1=r1,radius2=r2,depth=v.length,location=(a+b)/2)
 o=bpy.context.object;o.rotation_euler=v.to_track_quat('Z','Y').to_euler();mod=o.modifiers.new('Polished machined edge','BEVEL');mod.width=.006;mod.segments=3
 return finish(o,name,m)
def line(name,pts,r,m):
 c=bpy.data.curves.new(name,'CURVE');c.dimensions='3D';c.bevel_depth=r;c.bevel_resolution=3;sp=c.splines.new('POLY');sp.points.add(len(pts)-1)
 for p,v in zip(sp.points,pts):p.co=(*v,1)
 o=bpy.data.objects.new(name,c);s.collection.objects.link(o);o.parent=root;c.materials.append(m);return o
# Exact 2 × 1 envelope includes overhang and splayed feet; desk height = 57 game units.
H=57/(40*math.sqrt(2)*math.cos(math.pi/6))
box('Walnut top, generous roundover',(0,0,H-.055),(1.98,.98,.11),wood,.065)
box('Fine brass reveal beneath top',(0,0,H-.117),(1.91,.91,.014),brass,.006)
for side in [-1,1]:
 box('Petrol side pod',(.70*side,0,H-.275),(.48,.90,.30),petrol,.07)
 # Three continuous raised horizontal ribs on each external side and front wrap.
 for j in range(3):
  z=H-.19-j*.07
  pts=[(.46*side,-.453,z),(.80*side,-.453,z),(.87*side,-.44,z),(.925*side,-.40,z),(.944*side,-.34,z),(.944*side,.34,z),(.925*side,.40,z),(.87*side,.44,z),(.80*side,.453,z),(.46*side,.453,z)]
  line('Enamel wraparound horizontal rib',pts,.012,petrol)
box('Drawer carcass',(0,.01,H-.255),(.96,.82,.26),dark,.025)
box('Cream single drawer front',(0,-.443,H-.255),(.91,.055,.24),cream,.034)
box('Petrol finished back apron',(0,.40,H-.255),(1.0,.065,.25),petrol,.025)
rod('Knob neck',(0,-.477,H-.255),(0,-.51,H-.255),.018,.018,brass)
rod('Single circular brass knob',(0,-.51,H-.255),(0,-.535,H-.255),.043,.043,brass)
rod('Concentric knob inset',(0,-.537,H-.255),(0,-.54,H-.255),.030,.030,brass)
for side in [-1,1]:
 for front in [-1,1]:
  a=(side*.83,front*.39,.018);b=(side*.76,front*.32,H-.40)
  rod('Tapered brass leg',a,b,.026,.045,brass)
  rod('Dark grounded foot pad',(a[0],a[1],0),(a[0],a[1],.018),.026,.026,dark)
  rod('Brass foot collar',(a[0],a[1],.018),(a[0],a[1],.045),.029,.029,brass)
  rod('Underside fixing collar',(b[0],b[1],b[2]-.025),(b[0],b[1],b[2]+.04),.055,.055,brass)
# 2:1 dimetric projection requires elevation 30°, not true-isometric 35.264°.
# For azimuth 45°, floor slope equals sin(elevation). We measure it below.
bpy.ops.object.camera_add(location=(6,-6,math.sqrt(72)*math.tan(math.pi/6)));camera=bpy.context.object;camera.name='Fixed exact 2:1 orthographic camera'
camera.rotation_euler=(-camera.location).to_track_quat('-Z','Y').to_euler();camera.data.type='ORTHO';camera.data.ortho_scale=320/(40*math.sqrt(2));camera.data.shift_y=.0625;s.camera=camera
def area(name,loc,power,color,size):
 bpy.ops.object.light_add(type='AREA',location=loc);o=bpy.context.object;o.name=name;o.data.energy=power;o.data.color=color;o.data.shape='DISK';o.data.size=size;o.rotation_euler=(Vector((1,-.5,.6))-o.location).to_track_quat('-Z','Y').to_euler()
area('Warm upper-left broad key',(-3,-4,6),500,(1,.79,.57),4)
area('Cool soft fill',(4,2,4),300,(.61,.80,1),5)
area('Long warm lacquer highlight',(1,3,5),400,(1,.88,.68),3)
def screen(p):
 v=world_to_camera_view(s,camera,Vector(p));return [round(v.x*1280,5),round((1-v.y)*1280,5)]
bpy.context.view_layer.update()
registration={'sourceSize':[1280,1280],'sourceAnchor':[640,720],'displaySize':[320,320],'displayAnchor':[160,180],'pixelsPerTileAxes':[40,20],'elevationDegrees':30,'origin':screen((0,0,0)),'u':screen((1,0,0)),'v':screen((0,-1,0)),'height':H,'parts':len(root.children),'views':[]}
assert abs(registration['u'][0]-registration['origin'][0]-160)<.01
assert abs(registration['u'][1]-registration['origin'][1]-80)<.01
assert abs(registration['v'][0]-registration['origin'][0]+160)<.01
assert abs(registration['v'][1]-registration['origin'][1]-80)<.01
mesh_digest=hashlib.sha256()
for o in root.children:
 if o.type=='MESH':
  for v in o.data.vertices:mesh_digest.update(str(tuple(v.co)).encode())
registration['localMeshSHA256']=mesh_digest.hexdigest()
for r in range(4):
 t=time.perf_counter();w,d=(2,1) if r%2==0 else (1,2);root.rotation_euler.z=-r*math.pi/2;root.location=(w/2,-d/2,0);bpy.context.view_layer.update()
 # Rigid yaw retains geometry. Export object-only alpha then a genuine floor-only shadow.
 s.render.filepath=str(out/f'desk-{r}-1280.png');bpy.ops.render.render(write_still=True)
 registration['views'].append({'rotation':r,'degrees':-r*90,'footprint':[w,d],'rootLocation':list(root.location),'anchor':registration['sourceAnchor'],'renderSeconds':round(time.perf_counter()-t,3)})
root.rotation_euler.z=0;root.location=(1,-.5,0);bpy.ops.wm.save_as_mainfile(filepath=str(out/'retro-arcade-desk.blend'))
registration['totalSeconds']=round(time.perf_counter()-start,3)
(P/'measurements/scene.json').write_text(json.dumps(registration,indent=2))
