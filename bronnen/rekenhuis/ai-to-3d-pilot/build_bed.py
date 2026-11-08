"""Rekenhuis gamingbed: één bewerkbaar Blender-model, vier kwartslagen.

Run: blender -b --python bronnen/rekenhuis/ai-to-3d-pilot/build_bed.py -- --out /tmp/rekenhuis-bed
No production assets or saves are modified. This is a geometry-first pilot, not an approved render.
"""
import bpy
import math
import os
import sys
import json
import time
import hashlib
started = time.monotonic()
from pathlib import Path
from mathutils import Vector

args = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
out = Path(args[args.index('--out') + 1]) if '--out' in args else Path('/tmp/rekenhuis-bed')
out.mkdir(parents=True, exist_ok=True)

bpy.ops.object.select_all(action='SELECT')
bpy.ops.object.delete(use_global=False)

# All dimensions are pilot assumptions in metres, NOT game footprints.
# X = width, Y = bed length, Z = height; bed head at positive Y.
COLORS = {
    'frame': (0.035, 0.038, 0.046, 1),
    'sheet': (0.095, 0.100, 0.112, 1),
    'stripe': (0.16, 0.17, 0.19, 1),
    'head': (0.048, 0.051, 0.060, 1),
    'red': (0.48, 0.012, 0.025, 1),
    'legs': (0.17, 0.065, 0.028, 1),
    'stitch': (0.21, 0.22, 0.24, 1),
}

def material(name, roughness=0.78):
    m = bpy.data.materials.new(name)
    m.diffuse_color = COLORS[name]
    m.use_nodes = True
    bsdf = m.node_tree.nodes.get('Principled BSDF')
    bsdf.inputs['Base Color'].default_value = COLORS[name]
    bsdf.inputs['Roughness'].default_value = roughness
    if name in ('sheet', 'red', 'head', 'stripe'):
        noise = m.node_tree.nodes.new('ShaderNodeTexNoise')
        noise.inputs['Scale'].default_value = 190
        noise.inputs['Detail'].default_value = 2
        bump = m.node_tree.nodes.new('ShaderNodeBump')
        bump.inputs['Strength'].default_value = .20
        bump.inputs['Distance'].default_value = .009
        m.node_tree.links.new(noise.outputs['Fac'], bump.inputs['Height'])
        m.node_tree.links.new(bump.outputs['Normal'], bsdf.inputs['Normal'])
    return m

mats = {name: material(name, 0.55 if name in ('legs', 'frame') else 0.82) for name in COLORS}

# Every mesh is parented to a single pivot so the four views share geometry.
pivot = bpy.data.objects.new('bed-pivot-floor-origin', None)
bpy.context.collection.objects.link(pivot)

def rounded_box(name, location, scale, mat, radius=0.06, segments=4):
    bpy.ops.mesh.primitive_cube_add(size=1, location=location)
    obj = bpy.context.object
    obj.name = name
    obj.dimensions = scale
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    bevel = obj.modifiers.new('soft-edge', 'BEVEL')
    bevel.width = radius
    bevel.segments = segments
    obj.modifiers.new('weighted-normals', 'WEIGHTED_NORMAL')
    obj.data.materials.append(mats[mat])
    obj.parent = pivot
    return obj

rounded_box('low-bed-frame', (0, 0, .245), (1.62, 2.15, .19), 'frame', .045)
rounded_box('mattress', (0, -.02, .435), (1.50, 2.03, .23), 'sheet', .085)
rounded_box('headboard', (0, 1.04, .67), (1.65, .14, 1.02), 'head', .045)
# Separate upholstered panels, matching the reference's stitched headboard.
for x in (-.60, -.20, .20, .60):
    rounded_box('headboard-panel', (x, .955, .72), (.392, .045, .86), 'head', .025)
for x, mat in ((-.40, 'red'), (.40, 'head')):
    obj = rounded_box('pillow-' + mat, (x, .65, .615), (.64, .48, .19), mat, .085, 8)
    obj.rotation_euler.x = math.radians(12)
for x in (-.68, .68):
    for y in (-.91, .88):
        rounded_box('bed-leg', (x, y, .10), (.13, .14, .20), 'legs', .012)

# Continuous cloth surface over the mattress, with rounded side/foot drops.
# These are procedural folds, not image projection or a physical cloth simulation.
def cloth(name, y0, y1, material_name, offset=0):
    nx, ny = 96, 112
    verts, faces = [], []
    for j in range(ny + 1):
        y = y0 + (y1-y0)*j/ny
        for i in range(nx + 1):
            x = -.835 + 1.67*i/nx
            side = max(0, (abs(x)-.67)/.165)
            foot = max(0, (-y-.88)/.23)
            drop = .25*(1-math.sqrt(max(0, 1-side*side))) + .18*foot*foot
            folds = .009*math.sin(23*x+5*y) + .006*math.sin(37*y+8*x)
            z = .63 - drop + folds + offset
            verts.append((x,y,z))
    for j in range(ny):
        for i in range(nx):
            k=j*(nx+1)+i
            faces.append((k,k+1,k+nx+2,k+nx+1))
    mesh=bpy.data.meshes.new(name)
    mesh.from_pydata(verts,[],faces)
    mesh.update()
    obj=bpy.data.objects.new(name,mesh)
    bpy.context.collection.objects.link(obj)
    obj.parent=pivot
    obj.data.materials.append(mats[material_name])
    for poly in mesh.polygons: poly.use_smooth=True
    solid=obj.modifiers.new('cloth-thickness','SOLIDIFY')
    solid.thickness=.008
    return obj
cloth('continuous-duvet', -1.11, .36, 'head')
cloth('wide-grey-fabric-band', -.82, -.43, 'stripe', .012)

# Fixed orthographic camera and fixed lighting; rotate only the bed pivot.
bpy.ops.object.camera_add(location=(5, -5, 5.36))
camera = bpy.context.object
camera.name = 'fixed-isometric-camera'
point = Vector((0, 0, .36))
camera.rotation_euler = (point - camera.location).to_track_quat('-Z', 'Y').to_euler()
camera.data.type = 'ORTHO'
camera.data.ortho_scale = 3.75
bpy.context.scene.camera = camera

def area(name, location, energy, size):
    bpy.ops.object.light_add(type='AREA', location=location)
    obj = bpy.context.object
    obj.name = name
    obj.data.energy = energy
    obj.data.shape = 'DISK'
    obj.data.size = size
    obj.rotation_euler = (point - obj.location).to_track_quat('-Z', 'Y').to_euler()

area('large-softbox', (-3, -4, 6), 450, 5)
area('fill', (4, 2, 4), 180, 4)
scene = bpy.context.scene
scene.render.engine = 'CYCLES'
scene.cycles.samples = 64
scene.cycles.seed = 398
scene.cycles.use_denoising = False
scene.render.resolution_x = 640
scene.render.resolution_y = 640
scene.render.resolution_percentage = 100
scene.render.film_transparent = True
scene.render.image_settings.file_format = 'PNG'
scene.render.image_settings.color_mode = 'RGBA'
scene.world.color = (0.23, 0.23, 0.23)

scene.unit_settings.system = 'METRIC'
# Save a neutral scene at yaw zero, then render all quarter-turns.
pivot.rotation_euler.z = 0
bpy.ops.wm.save_as_mainfile(filepath=str(out / 'gaming-bed.blend'))
for index in range(4):
    pivot.rotation_euler.z = math.radians(index * 90)
    scene.render.filepath = str(out / f'bed-view-{index}.png')
    bpy.ops.render.render(write_still=True)
pivot.rotation_euler.z = 0
bpy.context.view_layer.update()
geometry = []
for obj in pivot.children:
    bounds = [obj.matrix_world @ Vector(v) for v in obj.bound_box]
    geometry.append({'name': obj.name, 'min_z': min(v.z for v in bounds),
                     'dimensions': list(obj.dimensions), 'vertices': len(obj.data.vertices)})
manifest = {'blender': bpy.app.version_string, 'seconds': time.monotonic()-started,
 'camera': {'location': list(camera.location), 'target': list(point), 'type': camera.data.type,
            'ortho_scale': camera.data.ortho_scale, 'elevation_degrees': 35.26438968},
 'yaw_degrees': [0,90,180,270], 'floor_origin': [0,0,0], 'dimensions_metres': [1.67,2.22,1.18],
 'samples': scene.cycles.samples, 'denoising': False, 'geometry': geometry,
 'source_sha256': hashlib.sha256(Path(__file__).read_bytes()).hexdigest(),
 'reference': 'bronnen/rekenhuis/ai-assetworkflow-pilot/raw/bed-main.png',
 'limitations': ['Procedural reconstruction; not automatic AI-to-3D.',
                 'Metres are assumptions; no validated mapping to game footprint 1x2.',
                 'No game integration or mobile acceptance.']}
(out / 'scene-manifest.json').write_text(json.dumps(manifest, indent=2)+'\n')
print(f'Wrote one Blender scene and four quarter-turn PNG renders to {out}')
