"""Retro-bureau voor het Rekenhuis, naar het Blender-voorbeeld van JT's zoon.

Vaste camera: orthografisch, 2:1-dimetrie (vloerranden onder 26,57 graden),
precies gelijk aan project(x,y) in site/wiskunde/rekenhuis/world.mjs.
1 Blender-eenheid = 1 vloertegel. Spel-as x = Blender +X, spel-as y = Blender -Y.
Uitvoer: vier richtingen (0-3), transparant, plus metadata (anker en maat).
"""
import bpy, bmesh, math, json, sys
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view

OUT = sys.argv[sys.argv.index('--out') + 1] if '--out' in sys.argv else '/tmp/bureau'
SAMPLES = int(sys.argv[sys.argv.index('--samples') + 1]) if '--samples' in sys.argv else 96
RES = 1400

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.render.engine = 'CYCLES'
scene.cycles.device = 'CPU'
scene.cycles.samples = SAMPLES
scene.cycles.use_denoising = True
scene.render.film_transparent = True
scene.render.resolution_x = scene.render.resolution_y = RES
scene.render.image_settings.file_format = 'PNG'
scene.render.image_settings.color_mode = 'RGBA'
scene.view_settings.view_transform = 'AgX'
scene.view_settings.exposure = -.15
try:
    scene.view_settings.look = 'AgX - Medium High Contrast'
except Exception:
    pass

# ---------- materialen ----------
def mat(name, color, rough=.5, metal=0., coat=0.):
    m = bpy.data.materials.new(name); m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*color, 1)
    b.inputs['Roughness'].default_value = rough
    b.inputs['Metallic'].default_value = metal
    if 'Coat Weight' in b.inputs: b.inputs['Coat Weight'].default_value = coat
    return m

def walnut():
    m = bpy.data.materials.new('Notenhout'); m.use_nodes = True
    nt = m.node_tree; b = nt.nodes['Principled BSDF']
    tc = nt.nodes.new('ShaderNodeTexCoord'); mp = nt.nodes.new('ShaderNodeMapping')
    mp.inputs['Scale'].default_value = (1.2, 18, 1)          # nerf in de lengte (X)
    nz = nt.nodes.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = 3.0
    nz.inputs['Detail'].default_value = 9; nz.inputs['Distortion'].default_value = 2.2
    wave = nt.nodes.new('ShaderNodeTexWave'); wave.wave_type = 'BANDS'; wave.bands_direction = 'Y'
    wave.inputs['Scale'].default_value = 1.4; wave.inputs['Distortion'].default_value = 6
    wave.inputs['Detail'].default_value = 4
    mix = nt.nodes.new('ShaderNodeMix'); mix.data_type = 'FLOAT'; mix.inputs[0].default_value = .45
    ramp = nt.nodes.new('ShaderNodeValToRGB')
    ramp.color_ramp.elements[0].color = (.045, .018, .008, 1)
    ramp.color_ramp.elements[1].color = (.16, .07, .032, 1)
    L = nt.links.new
    L(tc.outputs['Object'], mp.inputs['Vector']); L(mp.outputs['Vector'], nz.inputs['Vector'])
    L(mp.outputs['Vector'], wave.inputs['Vector'])
    L(nz.outputs['Fac'], mix.inputs[2]); L(wave.outputs['Fac'], mix.inputs[3])
    L(mix.outputs[0], ramp.inputs['Fac']); L(ramp.outputs['Color'], b.inputs['Base Color'])
    b.inputs['Roughness'].default_value = .38
    if 'Coat Weight' in b.inputs: b.inputs['Coat Weight'].default_value = .35
    return m

M_WOOD = walnut()
M_TEAL = mat('Petrol', (.010, .075, .062), .42, 0, .2)
M_GAP = mat('Donkere voeg', (.012, .03, .028), .6)
M_CREAM = mat('Crème lade', (.80, .70, .55), .45, 0, .15)
M_BRASS = mat('Messing', (.78, .58, .26), .28, 1.0)
M_LEG = mat('Messing pootjes', (.55, .40, .17), .3, .9)

# ---------- vormen ----------
def rounded_rect(L, D, r, n=10):
    pts = []
    for cx, cy, a0 in [(L/2-r, D/2-r, 0), (-L/2+r, D/2-r, 90), (-L/2+r, -D/2+r, 180), (L/2-r, -D/2+r, 270)]:
        for i in range(n + 1):
            a = math.radians(a0 + 90 * i / n)
            pts.append((cx + r * math.cos(a), cy + r * math.sin(a)))
    return pts

def prism(name, L, D, r, z0, z1, material, edge=.006):
    bm = bmesh.new()
    pts = rounded_rect(L, D, r)
    bot = [bm.verts.new((x, y, z0)) for x, y in pts]
    top = [bm.verts.new((x, y, z1)) for x, y in pts]
    bm.faces.new(top); bm.faces.new(list(reversed(bot)))
    for i in range(len(pts)):
        j = (i + 1) % len(pts)
        bm.faces.new((bot[i], bot[j], top[j], top[i]))
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    for p in me.polygons: p.use_smooth = True
    o = bpy.data.objects.new(name, me); scene.collection.objects.link(o)
    o.data.materials.append(material)
    if edge:
        b = o.modifiers.new('Rand', 'BEVEL'); b.width = edge; b.segments = 3; b.limit_method = 'ANGLE'
        b.angle_limit = math.radians(50)
    o.modifiers.new('Glad', 'WEIGHTED_NORMAL') if hasattr(bpy.types, 'WeightedNormalModifier') else None
    return o

def box(name, size, loc, material, edge=.004):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc)
    o = bpy.context.object; o.name = name; o.scale = size
    bpy.ops.object.transform_apply(scale=True)
    o.data.materials.append(material)
    b = o.modifiers.new('Rand', 'BEVEL'); b.width = edge; b.segments = 3
    return o

parts = []
# Maten (tegels). Footprint 2 x 1; iets binnen de tegels voor lucht.
L, D, H = 1.84, .84, 1.08
TOP_T = .055
APRON_TOP, APRON_BOT = H - TOP_T, H - TOP_T - .24
LEG_TOP = APRON_BOT + .02

# Blad met afgeronde hoeken
parts.append(prism('Blad', L, D, .085, H - TOP_T, H, M_WOOD, edge=.016))
# Donkere kern van de ombouw
parts.append(prism('Kern', L - .09, D - .09, .06, APRON_BOT, APRON_TOP, M_GAP, edge=0))
# Vijf petrol ribbels rondom
n, gap = 5, .012
rib = ((APRON_TOP - APRON_BOT) - (n - 1) * gap) / n
for k in range(n):
    z0 = APRON_BOT + k * (rib + gap)
    parts.append(prism(f'Ribbel {k+1}', L - .06, D - .06, .075, z0, z0 + rib, M_TEAL, edge=.009))
# Crème lade in het midden van de voorkant (voorkant = -Y, naar de kijker bij richting 0)
DRAWER_W = .58
front_y = -(D - .06) / 2
parts.append(box('Lade', (DRAWER_W, .03, APRON_TOP - APRON_BOT - .012),
                 (0, front_y - .004, (APRON_TOP + APRON_BOT) / 2), M_CREAM, edge=.006))
for sx in (-.15, .15):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=.022, location=(sx, front_y - .03, (APRON_TOP + APRON_BOT) / 2), segments=24, ring_count=12)
    o = bpy.context.object; o.name = 'Knop'; o.data.materials.append(M_BRASS)
    for p in o.data.polygons: p.use_smooth = True
    parts.append(o)

# Taps toelopende, schuin uitstaande poten
def leg(x, y):
    top = Vector((x, y, LEG_TOP)); out = Vector((x, y, 0)).normalized() * 0 + Vector((math.copysign(.075, x), math.copysign(.06, y), 0))
    foot = Vector((x, y, 0)) + out
    length = (top - foot).length
    bpy.ops.mesh.primitive_cone_add(vertices=32, radius1=.027, radius2=.038, depth=length, location=(top + foot) / 2)
    o = bpy.context.object; o.name = 'Poot'
    o.rotation_euler = (top - foot).to_track_quat('Z', 'Y').to_euler()
    o.data.materials.append(M_LEG)
    for p in o.data.polygons: p.use_smooth = True
    b = o.modifiers.new('Rand', 'BEVEL'); b.width = .004; b.segments = 2
    return o
for sx in (-1, 1):
    for sy in (-1, 1):
        parts.append(leg(sx * (L / 2 - .2), sy * (D / 2 - .16)))

root = bpy.data.objects.new('Bureau', None); scene.collection.objects.link(root)
for p in parts: p.parent = root

# ---------- licht ----------
def area(name, loc, power, size, color=(1, 1, 1)):
    bpy.ops.object.light_add(type='AREA', location=loc)
    o = bpy.context.object; o.name = name; o.data.energy = power; o.data.size = size; o.data.color = color
    o.rotation_euler = (Vector((0, 0, .5)) - o.location).to_track_quat('-Z', 'Y').to_euler()
area('Hoofdlicht', (2.5, -6, 6), 900, 4, (1, .96, .9))
area('Vullicht', (-6, -2.5, 3), 260, 5, (.9, .95, 1))
area('Strijklicht', (4, 4, 5), 300, 3)
world = bpy.data.worlds.new('Wereld'); scene.world = world; world.use_nodes = True
world.node_tree.nodes['Background'].inputs['Color'].default_value = (.85, .85, .85, 1)
world.node_tree.nodes['Background'].inputs['Strength'].default_value = .55

# ---------- vaste camera (2:1) ----------
target = Vector((0, 0, .45))
bpy.ops.object.camera_add(location=target + Vector((6, -6, 6 * math.sqrt(2) * math.tan(math.radians(30)))))
cam = bpy.context.object; scene.camera = cam
cam.rotation_euler = (target - cam.location).to_track_quat('-Z', 'Y').to_euler()
cam.data.type = 'ORTHO'; cam.data.ortho_scale = 3.0

def px(v):
    q = world_to_camera_view(scene, cam, Vector(v))
    return (q.x * RES, (1 - q.y) * RES)

meta = {'model': 'retro-bureau naar voorbeeld zoon JT', 'blender': bpy.app.version_string,
        'camera': {'type': 'ORTHO', 'rotationDeg': [round(math.degrees(a), 4) for a in cam.rotation_euler], 'orthoScale': 3.0},
        'footprint': [2, 1], 'views': []}
# Richting r: spelfootprint (w,d) = (2,1) bij r even, (1,2) bij r oneven.
# Voorkant: r0 -> +spel-y (Blender -Y), r1 -> +spel-x (Blender +X), r2 -> -spel-y, r3 -> -spel-x.
for r in range(4):
    w, d = (2, 1) if r % 2 == 0 else (1, 2)
    root.location = (w / 2, -d / 2, 0)                   # midden van de footprint, hoek op (0,0)
    root.rotation_euler = (0, 0, [0, math.pi / 2, math.pi, -math.pi / 2][r])
    bpy.context.view_layer.update()
    scene.render.filepath = f'{OUT}/bureau-{r}.png'
    bpy.ops.render.render(write_still=True)
    o, ex, ey = px((0, 0, 0)), px((1, 0, 0)), px((0, -1, 0))
    meta['views'].append({'rotation': r, 'origin': o, 'gameX': [ex[0] - o[0], ex[1] - o[1]], 'gameY': [ey[0] - o[0], ey[1] - o[1]],
                          'up': [px((0, 0, 1))[0] - o[0], px((0, 0, 1))[1] - o[1]]})
json.dump(meta, open(f'{OUT}/meta.json', 'w'), indent=1)
print('KLAAR')
