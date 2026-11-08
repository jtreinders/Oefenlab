"""Measure evaluated geometry, footprint, floor and fixed projection, not just image hashes."""
import bpy,math,json,hashlib
from pathlib import Path
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view
P=Path(__file__).resolve().parents[1];bpy.ops.wm.open_mainfile(filepath=str(P/'renders/retro-arcade-desk.blend'))
s=bpy.context.scene;root=bpy.data.objects['DESK: rigid one-object assembly'];dg=bpy.context.evaluated_depsgraph_get();result=[]
def point(v):
 p=world_to_camera_view(s,s.camera,Vector(v));return [p.x*1280,(1-p.y)*1280]
for r in range(4):
 w,d=(2,1) if r%2==0 else (1,2);root.rotation_euler.z=-r*math.pi/2;root.location=(w/2,-d/2,0);bpy.context.view_layer.update()
 digest=hashlib.sha256();pts=[];feet=[]
 for o in sorted(root.children,key=lambda o:o.name):
  ev=o.evaluated_get(dg);mesh=ev.to_mesh()
  for v in mesh.vertices:
   digest.update(str(tuple(v.co)).encode());pts.append(tuple(ev.matrix_world@v.co))
  if o.name.startswith('Dark grounded foot pad'):feet.append(min((ev.matrix_world@v.co).z for v in mesh.vertices))
  ev.to_mesh_clear()
 mins=[min(p[i] for p in pts) for i in range(3)];maxs=[max(p[i] for p in pts) for i in range(3)]
 assert mins[0]>=-1e-5 and maxs[0]<=w+1e-5
 assert mins[1]>=-d-1e-5 and maxs[1]<=1e-5
 assert len(feet)==4 and all(abs(z)<1e-5 for z in feet)
 result.append({'rotation':r,'footprint':[w,d],'worldMin':mins,'worldMax':maxs,'groundedFeet':feet,'evaluatedGeometrySHA256':digest.hexdigest()})
assert len(set(x['evaluatedGeometrySHA256'] for x in result))==1
a=point((0,0,0));u=point((1,0,0));v=point((0,-1,0))
assert max(abs(a[i]-[640,720][i]) for i in range(2))<.001
assert abs(u[0]-a[0]-160)<.001 and abs(u[1]-a[1]-80)<.001
assert abs(v[0]-a[0]+160)<.001 and abs(v[1]-a[1]-80)<.001
(P/'measurements/geometry-check.json').write_text(json.dumps({'passed':True,'projection':{'origin':a,'u':u,'v':v},'views':result},indent=2))
print('PASS: evaluated rigid geometry; four grounded feet; four footprint bounds; fixed source anchor; measured 2:1 axes')
