"""Run with blender -b gaming-bed.blend --python check_scene.py -- report.json."""
import bpy
import sys
import math
import json
import hashlib
from pathlib import Path
from mathutils import Vector

scene = bpy.context.scene
pivot = bpy.data.objects['bed-pivot-floor-origin']
meshes = list(pivot.children)
assert len(meshes) == 15, len(meshes)
assert all(o.type == 'MESH' for o in meshes)
assert scene.camera.data.type == 'ORTHO'
view = scene.camera.rotation_euler.to_quaternion() @ Vector((0, 0, -1))
elevation = math.degrees(math.asin(abs(view.z)))
assert abs(elevation - 35.26438968) < .001
assert abs(abs(view.x) - abs(view.y)) < .00001
legs = [o for o in meshes if o.name.startswith('bed-leg')]
assert len(legs) == 4
for leg in legs:
    bottom = min((leg.matrix_world @ Vector(c)).z for c in leg.bound_box)
    assert abs(bottom) < 1e-6, bottom
# Vertex coordinates after each evaluated modifier stack, returned to bed space.
# A changing object count or deformation would change this signature.
def signature():
    dep = bpy.context.evaluated_depsgraph_get()
    data = []
    inv = pivot.matrix_world.inverted()
    for obj in sorted(meshes, key=lambda o: o.name):
        evaluated = obj.evaluated_get(dep)
        mesh = evaluated.to_mesh()
        transform = inv @ evaluated.matrix_world
        data.append((obj.name, len(mesh.polygons), [tuple(round(n, 5) for n in transform @ v.co) for v in mesh.vertices]))
        evaluated.to_mesh_clear()
    return hashlib.sha256(json.dumps(data).encode()).hexdigest()
hashes=[]
anchors=[]
for yaw in (0, 90, 180, 270):
    pivot.rotation_euler.z = math.radians(yaw)
    bpy.context.view_layer.update()
    hashes.append(signature())
    from bpy_extras.object_utils import world_to_camera_view
    p=world_to_camera_view(scene, scene.camera, Vector((0,0,0)))
    anchors.append([round(p.x*640,4), round((1-p.y)*640,4)])
assert len(set(hashes)) == 1, hashes
assert all(a == anchors[0] for a in anchors)
report={'passed':True, 'mesh_objects':len(meshes), 'legs_on_floor':4,
        'isometric_elevation_degrees':elevation, 'geometry_sha256_per_yaw':hashes,
        'floor_origin_pixels_top_left':anchors,
        'limitations':['Floor origin is a source-scene anchor; game footprint registration is not established.',
                       'This checks rotation invariance, not cloth self-intersection or aesthetic quality.']}
Path(sys.argv[sys.argv.index('--')+1]).write_text(json.dumps(report,indent=2)+'\n')
print(json.dumps(report,indent=2))
