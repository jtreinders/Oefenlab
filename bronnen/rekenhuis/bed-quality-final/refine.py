"""One final refinement of the actual saved PR398 scene; no per-view geometry edits."""
import bpy, math, json, time, hashlib
from pathlib import Path
from mathutils import Vector
ROOT=Path(__file__).resolve().parents[3]
OUT=Path(__file__).resolve().parent/'renders'
OUT.mkdir(exist_ok=True)
start=time.monotonic()
src=ROOT/'bronnen/rekenhuis/ai-to-3d-pilot/renders/gaming-bed.blend'
bpy.ops.wm.open_mainfile(filepath=str(src))
s=bpy.context.scene
p=bpy.data.objects['bed-pivot-floor-origin']
p.rotation_euler.z=0
if 'stitch' not in bpy.data.materials:
 m=bpy.data.materials.new('stitch'); m.diffuse_color=(.16,.17,.18,1); m.use_nodes=True; m.node_tree.nodes.get('Principled BSDF').inputs['Base Color'].default_value=m.diffuse_color
# One global proportional change: retain construction and four grounded legs.
for ob in list(p.children):
 ob.location.x*=1.12; ob.location.z*=.86
 ob.scale.x*=1.12; ob.scale.z*=.86
 if ob.name.startswith(('continuous-duvet','wide-grey','pillow')):
  bpy.data.objects.remove(ob,do_unlink=True)
# Reusable procedural woven cloth, not a projected reference photograph.
for name in ['sheet','head','stripe','red']:
 m=bpy.data.materials[name]; nt=m.node_tree; bs=nt.nodes.get('Principled BSDF')
 bs.inputs['Roughness'].default_value=.88
 bs.inputs['Sheen Weight'].default_value=.25
 for node in list(nt.nodes):
  if node.type not in ('BSDF_PRINCIPLED','OUTPUT_MATERIAL'): nt.nodes.remove(node)
 tex=nt.nodes.new('ShaderNodeTexCoord')
 noise=nt.nodes.new('ShaderNodeTexNoise'); noise.inputs['Scale'].default_value=145; noise.inputs['Detail'].default_value=3
 nt.links.new(tex.outputs['Object'],noise.inputs['Vector'])
 wave=nt.nodes.new('ShaderNodeTexWave'); wave.wave_type='BANDS'; wave.bands_direction='X'; wave.inputs['Scale'].default_value=240; wave.inputs['Distortion'].default_value=3
 nt.links.new(tex.outputs['Object'],wave.inputs['Vector'])
 mix=nt.nodes.new('ShaderNodeMixRGB'); mix.blend_type='MULTIPLY'; mix.inputs[0].default_value=.65
 nt.links.new(noise.outputs['Fac'],mix.inputs[1]); nt.links.new(wave.outputs['Color'],mix.inputs[2])
 bump=nt.nodes.new('ShaderNodeBump'); bump.inputs['Strength'].default_value=.24; bump.inputs['Distance'].default_value=.003
 nt.links.new(mix.outputs[0],bump.inputs['Height']); nt.links.new(bump.outputs[0],bs.inputs['Normal'])
 ramp=nt.nodes.new('ShaderNodeValToRGB'); c=tuple(m.diffuse_color)
 ramp.color_ramp.elements[0].color=tuple(v*.72 for v in c[:3])+(1,)
 ramp.color_ramp.elements[1].color=tuple(min(1,v*1.3) for v in c[:3])+(1,)
 nt.links.new(noise.outputs['Fac'],ramp.inputs[0]); nt.links.new(ramp.outputs[0],bs.inputs['Base Color'])

def mesh(name,vs,fs,mat):
 me=bpy.data.meshes.new(name); me.from_pydata(vs,[],fs); me.update()
 ob=bpy.data.objects.new(name,me); bpy.context.collection.objects.link(ob); ob.parent=p; ob.data.materials.append(bpy.data.materials[mat])
 for f in me.polygons:f.use_smooth=True
 return ob

def line(name,points,mat,r=.002,cyclic=False):
 cu=bpy.data.curves.new(name,'CURVE'); cu.dimensions='3D'; cu.bevel_depth=r; cu.bevel_resolution=2
 sp=cu.splines.new('POLY'); sp.points.add(len(points)-1)
 for v,co in zip(sp.points,points):v.co=(*co,1)
 sp.use_cyclic_u=cyclic
 ob=bpy.data.objects.new(name,cu); bpy.context.collection.objects.link(ob); ob.parent=p; cu.materials.append(bpy.data.materials[mat]);return ob

def surface(u,v):
 y=-1.09+1.46*v
 # Rounded plan corners, side drape and foot drape meet smoothly.
 corner=max(0,(abs(v-.5)-.40)/.10)
 half=.932-.07*(1-math.sqrt(max(0,1-corner*corner)))
 x=half*u
 side=max(0,(abs(x)-.745)/.19)
 foot=max(0,(-y-.88)/.21)
 drop=.18*(1-math.sqrt(max(0,1-min(.995,side)**2)))+.10*foot**2
 folds=.004*math.sin(7*x+5*y)+.003*math.sin(13*y-4*x)
 # Local irregular folds, diminishing away from pinch points; no periodic ribbing.
 for cx,cy,amp,ang,spread in [(-.65,-.7,.028,.5,.25),(.62,-.3,.022,-.9,.22),(-.3,.24,.018,.2,.3),(.38,-.91,.021,1.2,.2)]:
  dx=x-cx;dy=y-cy
  folds+=amp*math.exp(-(dx*dx+dy*dy)/spread)*math.sin(20*(dx*math.cos(ang)+dy*math.sin(ang)))*math.exp(-abs(dx)*2)
 return (x,y,.558-drop+folds)
N,M=128,144
vs=[surface(-1+2*i/N,j/M) for j in range(M+1) for i in range(N+1)]
fs=[(j*(N+1)+i,j*(N+1)+i+1,(j+1)*(N+1)+i+1,(j+1)*(N+1)+i) for j in range(M) for i in range(N)]
ob=mesh('rounded-continuous-duvet',vs,fs,'head')
ob.data.materials.append(bpy.data.materials['stripe'])
for poly in ob.data.polygons:
 cy=sum(ob.data.vertices[k].co.y for k in poly.vertices)/4
 poly.material_index=1 if -.80<cy<-.43 else 0
sol=ob.modifiers.new('soft-hem-thickness','SOLIDIFY');sol.thickness=.012
# Real geometric piping on the duvet and stitches on both band boundaries.
edge=[surface(-1+2*i/N,0) for i in range(N+1)]+[surface(1,j/M) for j in range(1,M+1)]+[surface(1-2*i/N,1) for i in range(1,N+1)]+[surface(-1,1-j/M) for j in range(1,M)]
line('duvet-rounded-hem',edge,'head',.006,True)
for y in [-.788,-.444]:
 v=(y+1.09)/1.46
 for k in range(100):
  u=-.985+k*.0197
  pts=[surface(u,v),surface(u+.009,v)]
  line('band-stitch',[(x,yy,z+.005) for x,yy,z in pts],'stitch',.0012)
# Soft cushion surface with a pinched sewn perimeter and asymmetrical loft.
for idx,(cx,mat) in enumerate([(-.45,'red'),(.45,'head')]):
 vs=[];fs=[]; n=80; rings=32
 def point(t,r,top):
  a=math.cos(t);b=math.sin(t)
  x=.38*math.copysign(abs(a)**.55,a)*r
  y=.255*math.copysign(abs(b)**.55,b)*r
  loft=.09*max(0,1-r*r)**.6*(1+.10*math.sin(3*t+idx))
  z=.565+(.012+loft if top else -.012-loft*.45)+.08*y
  z+=.006*math.sin(24*t+idx)*r**8
  return (cx+x,.66+y,z)
 for top in [True,False]:
  base=len(vs)
  for j in range(rings+1):
   for i in range(n):vs.append(point(2*math.pi*i/n,j/rings,top))
  for j in range(rings):
   for i in range(n):
    a=base+j*n+i;b=base+j*n+(i+1)%n;c=b+n;d=a+n
    fs.append((a,b,c,d) if top else (d,c,b,a))
 base=(rings+1)*n
 for i in range(n): fs.append((rings*n+i,rings*n+(i+1)%n,base+rings*n+(i+1)%n,base+rings*n+i))
 mesh('soft-pillow-'+mat,vs,fs,mat)
 line('pillow-piping-'+mat,[point(2*math.pi*i/n,1,True) for i in range(n)],mat,.005,True)
# Headboard panel seams: rounded lines, no invented back decoration.
for ob in list(p.children):
 if ob.name.startswith('headboard-panel'):
  x=ob.location.x;z=ob.location.z;w=ob.dimensions.x/2-.015;h=ob.dimensions.z/2-.02
  line('headboard-sewn-edge',[(x-w,.925,z-h),(x-w,.925,z+h),(x+w,.925,z+h),(x+w,.925,z-h)],'stitch',.0016,True)
# 2:1 floor projection: azimuth 45 degrees, sin(elevation)=1/2.
cam=s.camera;target=Vector((0,0,.31));cam.location=(5,-5,.31+math.sqrt(50)/math.sqrt(3));cam.rotation_euler=(target-cam.location).to_track_quat('-Z','Y').to_euler();cam.data.ortho_scale=3.85
s.render.resolution_x=s.render.resolution_y=1280
s.cycles.samples=48;s.cycles.seed=399;s.cycles.use_denoising=False
s.render.film_transparent=True;s.render.image_settings.color_mode='RGBA';s.render.image_settings.color_depth='8'
s.view_settings.view_transform='AgX';s.view_settings.look='AgX - Medium High Contrast'
# A real Cycles shadow catcher, exported separately with camera-invisible meshes.
bpy.ops.mesh.primitive_plane_add(size=200,location=(0,0,-.001));floor=bpy.context.object;floor.name='separate-floor-shadow';floor.is_shadow_catcher=True
floor.hide_render=True
bpy.ops.wm.save_as_mainfile(filepath=str(OUT/'gaming-bed.blend'))
timings=[]
for i in range(4):
 p.rotation_euler.z=math.radians(i*90)
 t=time.monotonic();s.render.filepath=str(OUT/f'bed-view-{i}.png');bpy.ops.render.render(write_still=True)
 timings.append({'view':i,'object_seconds':time.monotonic()-t})
 floor.hide_render=False
 for ob in p.children:ob.visible_camera=False
 t=time.monotonic();s.render.filepath=str(OUT/f'shadow-view-{i}.png');bpy.ops.render.render(write_still=True)
 timings[-1]['shadow_seconds']=time.monotonic()-t
 floor.hide_render=True
 for ob in p.children:ob.visible_camera=True
p.rotation_euler.z=0
(OUT/'render-times.json').write_text(json.dumps({'seconds':time.monotonic()-start,'views':timings,'input_blend_sha256':hashlib.sha256(src.read_bytes()).hexdigest(),'script_sha256':hashlib.sha256(Path(__file__).read_bytes()).hexdigest(),'camera_elevation':30,'projection':'2:1','samples':48,'seed':399},indent=2))
