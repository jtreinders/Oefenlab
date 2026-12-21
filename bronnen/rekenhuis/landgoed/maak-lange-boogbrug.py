"""Reproduceer orthografische brugbeelden: blender -b -t 6 -P maak-lange-boogbrug.py -- uitvoermap."""
import bpy, math, sys, json, random
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view
from pathlib import Path
PI=math.pi
OUT=Path(sys.argv[sys.argv.index('--')+1]);OUT.mkdir(exist_ok=True,parents=True)
S=780
PX=3*32*math.sqrt(2)
random.seed(47)

def mat(name,c,rough=.45,metal=0,trans=0,grain=None):
    m=bpy.data.materials.new(name);m.diffuse_color=(*c,1);m.use_nodes=True
    n=m.node_tree.nodes; l=m.node_tree.links; p=n.get('Principled BSDF')
    p.inputs['Base Color'].default_value=(*c,1);p.inputs['Roughness'].default_value=rough
    p.inputs['Metallic'].default_value=metal
    if grain:
        t=n.new('ShaderNodeTexCoord');v=n.new('ShaderNodeVectorMath');v.operation='MULTIPLY';v.inputs[1].default_value=grain
        f=n.new('ShaderNodeTexNoise');f.inputs['Scale'].default_value=4.2;f.inputs['Detail'].default_value=3
        r=n.new('ShaderNodeValToRGB'); r.color_ramp.elements[0].position=.25;r.color_ramp.elements[0].color=(*[x*.55 for x in c],1)
        r.color_ramp.elements[1].position=.78;r.color_ramp.elements[1].color=(*[min(1,x*1.35) for x in c],1)
        l.new(t.outputs['Generated'],v.inputs[0]);l.new(v.outputs[0],f.inputs['Vector']);l.new(f.outputs['Fac'],r.inputs['Fac']);l.new(r.outputs['Color'],p.inputs['Base Color'])
    if trans:
        g=n.new('ShaderNodeBsdfTransparent'); mix=n.new('ShaderNodeMixShader');mix.inputs[0].default_value=trans
        l.new(p.outputs[0],mix.inputs[1]);l.new(g.outputs[0],mix.inputs[2]);l.new(mix.outputs[0],n.get('Material Output').inputs[0])
    return m

oak=mat('honingkleurig eiken',(.50,.225,.069),.36,grain=(6,.6,12))
wood=mat('donker kopshout',(.28,.11,.041),grain=(13,7,.6))
lightwood=mat('kopse jaarringen',(.67,.35,.13),grain=(2,2,.5))
stone=[mat('ronde riviersteen '+str(i),c,.78,grain=(3,3,3)) for i,c in enumerate([(.30,.30,.27),(.40,.37,.31),(.49,.44,.38),(.29,.33,.32),(.40,.40,.37)])]
black=mat('mat antraciet',(.028,.039,.043),.3,.26)

def setmat(o,m):
 o.data.materials.append(m);return o
def cube(loc,sz,m,b=.035):
 bpy.ops.mesh.primitive_cube_add(size=1,location=loc);o=bpy.context.object;o.scale=sz
 bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
 if b:
  mod=o.modifiers.new('afgeronde randen','BEVEL');mod.width=b;mod.segments=3
  mod=o.modifiers.new('gewogen normalen','WEIGHTED_NORMAL')
 return setmat(o,m)
def ell(loc,sz,m,ico=False):
 if ico:bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2,radius=1,location=loc)
 else:bpy.ops.mesh.primitive_uv_sphere_add(segments=24,ring_count=12,radius=1,location=loc)
 o=bpy.context.object;o.scale=sz
 for p in o.data.polygons:p.use_smooth=True
 return setmat(o,m)
def clear():
 bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
def point(o,target):
 o.rotation_euler=(Vector(target)-o.location).to_track_quat('-Z','Y').to_euler()
def lamp(name,point_at,p,power,sz):
 bpy.ops.object.light_add(type='AREA',location=p);o=bpy.context.object;o.name=name;o.data.energy=power;o.data.shape='DISK';o.data.size=sz;point(o,point_at)

def longbridge():
 # App width follows world Y; four sturdy feet sit on the outer dry tile centres.
 def deck(y): return .19+.65*(1-(abs(y)/2.38)**2)
 for x in [-.79,.79]:
  for y in [-2,2]:
   cube((x,y,.11),(.34,.41,.22),stone[1],.035)
 for y in [-2.31+i*(4.62/24) for i in range(25)]:
  b=cube((0,y,deck(y)),(1.76,.18,.092),oak,.012)
  b.rotation_euler.x=math.atan((deck(y+.01)-deck(y-.01))/.02)
  for x in [-.78,.78]: 
   if round(y*100)%3==0: ell((x,y,deck(y)+.05),(.022,.022,.009),black)
 for x in [-.8,.8]:
  for i in range(24):
   a=-2.32+i*4.64/24;b=a+4.64/24
   for z,sz,material in [(-.09,(.12,.21,.17),wood),(.46,(.12,.21,.11),oak),(.23,(.055,.21,.05),wood)]:
    o=cube((x,(a+b)/2,(deck(a)+deck(b))/2+z),sz,material,.012)
    o.rotation_euler.x=math.atan((deck(b)-deck(a))/(b-a))
  for y in [-2.29,-1.7,-1.13,-.57,0,.57,1.13,1.7,2.29]:
   z=deck(y)
   cube((x,y,z+.21),(.13,.13,.56),wood,.015)
   cube((x,y,z+.498),(.177,.177,.055),lightwood,.012)
 for y in [-2.38,2.38]: cube((0,y,deck(y)-.04),(1.72,.13,.12),wood,.015)

spec=[('landgoed-lange-boogbrug','Lange houten boogbrug',5,2,170,'landgoed-erf','buitenbouw','outdoor',longbridge)]
meta={}
for key,name,w,d,price,style,category,zone,builder in spec:
 clear();builder(); objects=list(bpy.context.scene.objects); root=bpy.data.objects.new('Rotatie',None);bpy.context.collection.objects.link(root)
 for o in objects:o.parent=root
 s=bpy.context.scene;s.render.engine='CYCLES';s.cycles.samples=40;s.cycles.use_denoising=False;s.cycles.transparent_max_bounces=12
 s.render.resolution_x=S;s.render.resolution_y=S;s.render.resolution_percentage=100;s.render.film_transparent=True
 s.world.color=(.29,.29,.29);s.view_settings.view_transform='AgX';s.render.image_settings.file_format='PNG';s.render.image_settings.color_mode='RGBA'
 bpy.ops.object.camera_add(location=(6.12,6.12,5.75));cam=bpy.context.object;point(cam,(0,0,.75));cam.data.type='ORTHO';cam.data.ortho_scale=S/PX;s.camera=cam
 lamp('daglicht',(0,0,.5),(1.6,-4.5,6.4),510,4.0)
 lamp('invullicht',(0,0,.6),(-3.1,2,4.2),240,3.8)
 lamp('tegenlicht',(0,0,.4),(1.8,4.1,4.8),390,3.2)
 a={'name':name,'width':w,'depth':d,'price':price,'style':style,'category':category,'zone':zone,'px':PX,'views':[]}
 for r in range(4):
  root.rotation_euler.z=r*PI/2;bpy.context.view_layer.update()
  ww,dd=(w,d) if r%2==0 else (d,w)
  av=world_to_camera_view(s,cam,Vector((-dd/2,-ww/2,0)))
  a['views'].append([av.x*S,(1-av.y)*S]);s.render.filepath=str(OUT/f'{key}-{r}.png');bpy.ops.render.render(write_still=True)
 meta[key]=a;(OUT/'render-data.json').write_text(json.dumps(meta,indent=2,ensure_ascii=False))

