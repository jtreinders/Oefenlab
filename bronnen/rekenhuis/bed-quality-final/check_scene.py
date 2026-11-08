import bpy, math, json, hashlib, sys
from pathlib import Path
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view
s=bpy.context.scene;p=bpy.data.objects['bed-pivot-floor-origin'];obs=list(p.children)
view=s.camera.rotation_euler.to_quaternion()@Vector((0,0,-1));elev=math.degrees(math.asin(abs(view.z)))
assert s.camera.data.type=='ORTHO' and abs(elev-30)<.001
assert abs(abs(view.x)-abs(view.y))<1e-5
legs=[o for o in obs if o.name.startswith('bed-leg')];assert len(legs)==4
for ob in legs:assert abs(min((ob.matrix_world@Vector(c)).z for c in ob.bound_box))<1e-6
hashes=[];anchors=[];bounds=[]
for yaw in [0,90,180,270]:
 p.rotation_euler.z=math.radians(yaw);bpy.context.view_layer.update();dep=bpy.context.evaluated_depsgraph_get();data=[];pts=[]
 for ob in sorted(obs,key=lambda x:x.name):
  ev=ob.evaluated_get(dep);me=ev.to_mesh();tr=p.matrix_world.inverted()@ev.matrix_world
  vv=[tuple(round(c,5) for c in tr@v.co) for v in me.vertices];data.append([ob.name,vv]);pts.extend(vv);ev.to_mesh_clear()
 hashes.append(hashlib.sha256(json.dumps(data).encode()).hexdigest())
 q=world_to_camera_view(s,s.camera,Vector((0,0,0)));anchors.append([q.x*1280,(1-q.y)*1280])
 bounds.append([[min(v[i] for v in pts),max(v[i] for v in pts)] for i in range(3)])
assert len(set(hashes))==1 and all(a==anchors[0] for a in anchors)
# Isotropic map from this double bed to unchanged one-tile width.
b=bounds[0];width=b[0][1]-b[0][0];length=b[1][1]-b[1][0]
report={'passed':True,'objects':len(obs),'legs_on_floor':4,'geometry_sha256_per_yaw':hashes,'floor_anchor_1280':anchors,'camera_elevation':elev,'floor_slope':abs(view.z),'bounds_in_model_space':b,'footprint':{'catalogue':[1,2],'metres_per_tile':width,'occupied_tiles':[1,length/width],'length_coverage':length/width/2,'uniform_fit_possible':length/width<=2,'caveat':'Fits isotropically, but double-bed proportions leave unused length. No production registration.'},'limitations':['No complete cloth self-intersection test.','Four legs exist; occlusion means not all four are visible from every yaw.']}
Path(sys.argv[sys.argv.index('--')+1]).write_text(json.dumps(report,indent=2))
print(json.dumps(report))
