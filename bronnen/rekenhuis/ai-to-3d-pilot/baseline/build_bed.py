"""Rekenhuis gamingbed: één bewerkbaar Blender-model, vier kwartslagen.

Run: blender -b --python bronnen/rekenhuis/ai-to-3d-pilot/build_bed.py -- --out /tmp/rekenhuis-bed
No production assets or saves are modified. This is a geometry-first pilot, not an approved render.
"""
import bpy
import math
import os
import sys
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
    'legs': (0.10, 0.105, 0.12, 1),
    'stitch': (0.21, 0.22, 0.24, 1),
}

def material(name, roughness=0.78):
    m = bpy.data.materials.new(name)
    m.diffuse_color = COLORS[name]
    m.use_nodes = True
    bsdf = m.node_tree.nodes.get('Principled BSDF')
    bsdf.inputs['Base Color'].default_value = COLORS[name]
    bsdf.inputs['Roughness'].default_value = roughness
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

rounded_box('low-bed-frame', (0, 0, 0.19), (1.62, 2.15, 0.32), 'frame', .075)
rounded_box('mattress', (0, -.02, .39), (1.50, 2.03, .19), 'sheet', .085)
rounded_box('duvet', (0, -.23, .505), (1.48, 1.51, .11), 'sheet', .055)
rounded_box('headboard', (0, 1.04, .60), (1.65, .14, .93), 'head', .065)
rounded_box('headboard-inset', (0, .955, .64), (1.40, .035, .65), 'sheet', .025)
for x in (-.45, .45):
    rounded_box('red-pillow', (x, .66, .54), (.47, .39, .16), 'red', .08)
    rounded_box('dark-pillow', (x, .85, .52), (.50, .25, .14), 'head', .06)
for x in (-.68, .68):
    for y in (-.91, .88):
        rounded_box('bed-leg', (x, y, .075), (.10, .11, .15), 'legs', .018)
for y in (-.73, -.47, -.21):
    rounded_box('duvet-fabric-band', (0, y, .564), (1.40, .095, .009), 'stripe', .005)
for x in (-.65, .65):
    rounded_box('seam-line', (x, -.18, .568), (.009, 1.37, .009), 'stitch', .003)

# Fixed orthographic camera and fixed lighting; rotate only the bed pivot.
bpy.ops.object.camera_add(location=(4.4, -5.8, 4.7))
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
scene.cycles.samples = 32
scene.cycles.use_denoising = False
scene.render.resolution_x = 640
scene.render.resolution_y = 640
scene.render.resolution_percentage = 100
scene.render.film_transparent = True
scene.render.image_settings.file_format = 'PNG'
scene.render.image_settings.color_mode = 'RGBA'
scene.world.color = (0.23, 0.23, 0.23)

# Save a neutral scene at yaw zero, then render all quarter-turns.
pivot.rotation_euler.z = 0
bpy.ops.wm.save_as_mainfile(filepath=str(out / 'gaming-bed.blend'))
for index in range(4):
    pivot.rotation_euler.z = math.radians(index * 90)
    scene.render.filepath = str(out / f'bed-view-{index}.png')
    bpy.ops.render.render(write_still=True)
print(f'Wrote one Blender scene and four quarter-turn PNG renders to {out}')
