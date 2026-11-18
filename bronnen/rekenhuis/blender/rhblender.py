"""Gedeelde Blender-basis voor Rekenhuis-meubels.

Vaste orthografische camera (X 60°, Z 45°): vloerranden onder 26,57°, gelijk aan
project(x,y) in site/wiskunde/rekenhuis/world.mjs. 1 Blender-eenheid = 1 vloertegel.
Spel-as x = Blender +X, spel-as y = Blender -Y. Voorkant van een model = Blender -Y.
Richting r draait het model r kwartslagen; de camera draait nooit.
Uitvoer per richting: transparante WebP (5 px per scene-eenheid) + anker en maat.
"""
import bpy, bmesh, math, json
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view

RES = 1000
ORTHO = 4.2
SCENE_PX = 4          # beeldpixels per scene-eenheid (zoals de bestaande proefbeelden)


def reset(samples=56):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s = bpy.context.scene
    s.render.engine = 'CYCLES'; s.cycles.device = 'CPU'; s.cycles.samples = samples
    s.cycles.use_denoising = True; s.cycles.use_adaptive_sampling = True
    s.render.film_transparent = True
    s.render.resolution_x = s.render.resolution_y = RES
    s.render.image_settings.file_format = 'PNG'; s.render.image_settings.color_mode = 'RGBA'
    s.view_settings.view_transform = 'AgX'
    try: s.view_settings.look = 'AgX - Medium High Contrast'
    except Exception: pass
    s.view_settings.exposure = 0
    w = bpy.data.worlds.new('Wereld'); s.world = w; w.use_nodes = True
    bg = w.node_tree.nodes['Background']; bg.inputs['Color'].default_value = (.9, .9, .92, 1); bg.inputs['Strength'].default_value = .35
    for name, loc, power, size, col in [('Hoofdlicht', (.8, -2.2, 9), 1100, 2.5, (1, .95, .88)),
                                        ('Vullicht', (-7, -3, 3.5), 300, 5, (.88, .93, 1)),
                                        ('Strijklicht', (5, 5, 6), 420, 3, (1, 1, 1))]:
        bpy.ops.object.light_add(type='AREA', location=loc)
        o = bpy.context.object; o.name = name; o.data.energy = power; o.data.size = size; o.data.color = col
        o.rotation_euler = (Vector((0, 0, .5)) - o.location).to_track_quat('-Z', 'Y').to_euler()
        if name != 'Hoofdlicht': o.data.use_shadow = False
    # schaduwvanger: alleen de schaduw op de vloer komt in het beeld
    bpy.ops.mesh.primitive_plane_add(size=12, location=(0, 0, 0))
    bpy.context.object.name = 'Schaduwvanger'; bpy.context.object.is_shadow_catcher = True
    return s


# ---------- materialen ----------
def lin(c):
    """Kleuren in dit script zijn sRGB (zoals in een tekenprogramma); Blender wil lineair."""
    return tuple(x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4 for x in c)


def mat(name, color, rough=.5, metal=0., coat=0., emit=None):
    color = lin(color)
    m = bpy.data.materials.new(name); m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*color, 1)
    b.inputs['Roughness'].default_value = rough
    b.inputs['Metallic'].default_value = metal
    if coat and 'Coat Weight' in b.inputs: b.inputs['Coat Weight'].default_value = coat
    if emit:
        b.inputs['Emission Color'].default_value = (*lin(emit[0]), 1); b.inputs['Emission Strength'].default_value = emit[1]
    return m


def wood(name, dark, light, scale=(1.2, 16, 1), rough=.42, coat=.25, axis='X'):
    """Procedurele houtnerf langs de lengteas (X of Y van het object)."""
    m = bpy.data.materials.new(name); m.use_nodes = True
    nt = m.node_tree; b = nt.nodes['Principled BSDF']; L = nt.links.new
    tc = nt.nodes.new('ShaderNodeTexCoord'); mp = nt.nodes.new('ShaderNodeMapping')
    mp.inputs['Scale'].default_value = scale if axis == 'X' else (scale[1], scale[0], scale[2])
    nz = nt.nodes.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = 3.0
    nz.inputs['Detail'].default_value = 9; nz.inputs['Distortion'].default_value = 2.0
    wv = nt.nodes.new('ShaderNodeTexWave'); wv.wave_type = 'BANDS'; wv.bands_direction = 'Y' if axis == 'X' else 'X'
    wv.inputs['Scale'].default_value = 1.6; wv.inputs['Distortion'].default_value = 6; wv.inputs['Detail'].default_value = 4
    mix = nt.nodes.new('ShaderNodeMix'); mix.data_type = 'FLOAT'; mix.inputs[0].default_value = .45
    ramp = nt.nodes.new('ShaderNodeValToRGB')
    ramp.color_ramp.elements[0].color = (*lin(dark), 1); ramp.color_ramp.elements[1].color = (*lin(light), 1)
    L(tc.outputs['Object'], mp.inputs['Vector']); L(mp.outputs['Vector'], nz.inputs['Vector']); L(mp.outputs['Vector'], wv.inputs['Vector'])
    L(nz.outputs['Fac'], mix.inputs[2]); L(wv.outputs['Fac'], mix.inputs[3]); L(mix.outputs[0], ramp.inputs['Fac'])
    L(ramp.outputs['Color'], b.inputs['Base Color'])
    b.inputs['Roughness'].default_value = rough
    if 'Coat Weight' in b.inputs: b.inputs['Coat Weight'].default_value = coat
    return m


def fabric(name, color, rough=.85, scale=180):
    """Stof met fijne weefstructuur (bump)."""
    m = mat(name, color, rough); nt = m.node_tree; b = nt.nodes['Principled BSDF']
    tex = nt.nodes.new('ShaderNodeTexNoise'); tex.inputs['Scale'].default_value = scale; tex.inputs['Detail'].default_value = 2
    bump = nt.nodes.new('ShaderNodeBump'); bump.inputs['Strength'].default_value = .25
    nt.links.new(tex.outputs['Fac'], bump.inputs['Height']); nt.links.new(bump.outputs['Normal'], b.inputs['Normal'])
    if 'Sheen Weight' in b.inputs: b.inputs['Sheen Weight'].default_value = .4
    return m


# ---------- vormen ----------
_parts = []


def _keep(o, material, smooth=True):
    if material: o.data.materials.append(material)
    if smooth and o.type == 'MESH':
        for p in o.data.polygons: p.use_smooth = True
    _parts.append(o); return o


def bevel(o, width, segments=3, angle=None):
    b = o.modifiers.new('Rand', 'BEVEL'); b.width = width; b.segments = segments
    if angle is not None: b.limit_method = 'ANGLE'; b.angle_limit = math.radians(angle)
    return o


def rounded_rect(L, D, r, n=10):
    r = min(r, L / 2 - 1e-4, D / 2 - 1e-4); pts = []
    for cx, cy, a0 in [(L/2-r, D/2-r, 0), (-L/2+r, D/2-r, 90), (-L/2+r, -D/2+r, 180), (L/2-r, -D/2+r, 270)]:
        for i in range(n + 1):
            a = math.radians(a0 + 90 * i / n); pts.append((cx + r * math.cos(a), cy + r * math.sin(a)))
    return pts


def prism(name, L, D, r, z0, z1, material, edge=.008, at=(0, 0)):
    """Afgeronde rechthoek (hoekstraal r) tussen hoogte z0 en z1, midden op at."""
    bm = bmesh.new(); pts = rounded_rect(L, D, r)
    bot = [bm.verts.new((at[0] + x, at[1] + y, z0)) for x, y in pts]
    top = [bm.verts.new((at[0] + x, at[1] + y, z1)) for x, y in pts]
    bm.faces.new(top); bm.faces.new(list(reversed(bot)))
    for i in range(len(pts)):
        j = (i + 1) % len(pts); bm.faces.new((bot[i], bot[j], top[j], top[i]))
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    o = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(o)
    if edge: bevel(o, edge, 3, 50)
    return _keep(o, material)


def box(name, size, loc, material, edge=.006, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc, rotation=rot)
    o = bpy.context.object; o.name = name; o.scale = size; bpy.ops.object.transform_apply(scale=True)
    if edge: bevel(o, edge, 3)
    return _keep(o, material, smooth=False)


def soft(name, size, loc, material, round_=.35, rot=(0, 0, 0)):
    """Kussen/matras: kubus met subdivision en sterke afronding."""
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc, rotation=rot)
    o = bpy.context.object; o.name = name; o.scale = size; bpy.ops.object.transform_apply(scale=True)
    m = min(size) * round_; bevel(o, m, 4)
    s = o.modifiers.new('Zacht', 'SUBSURF'); s.levels = 2; s.render_levels = 2
    return _keep(o, material)


def cyl(name, r, z0, z1, material, at=(0, 0), r2=None, verts=40, edge=.004):
    bpy.ops.mesh.primitive_cone_add(vertices=verts, radius1=r, radius2=r if r2 is None else r2, depth=z1 - z0,
                                    location=(at[0], at[1], (z0 + z1) / 2))
    o = bpy.context.object; o.name = name
    if edge: bevel(o, edge, 2, 50)
    return _keep(o, material)


def rod(name, a, b, r, material, r2=None, verts=28):
    a, b = Vector(a), Vector(b); n = (b - a)
    bpy.ops.mesh.primitive_cone_add(vertices=verts, radius1=r, radius2=r if r2 is None else r2, depth=n.length, location=(a + b) / 2)
    o = bpy.context.object; o.name = name; o.rotation_euler = n.to_track_quat('Z', 'Y').to_euler()
    return _keep(o, material)


def sphere(name, r, loc, material, scale=(1, 1, 1)):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r, location=loc, segments=32, ring_count=16)
    o = bpy.context.object; o.name = name; o.scale = scale
    return _keep(o, material)


# ---------- renderen ----------
def render(item_id, width, depth, out, prefix=None):
    """Rendert vier richtingen. width/depth = catalogusfootprint bij richting 0."""
    from PIL import Image
    s = bpy.context.scene
    root = bpy.data.objects.new(item_id, None); s.collection.objects.link(root)
    for p in _parts: p.parent = root
    target = Vector((0, 0, .8))
    bpy.ops.object.camera_add(location=target + Vector((8, -8, 8 * math.sqrt(2) * math.tan(math.radians(30)))))
    cam = bpy.context.object; s.camera = cam
    cam.rotation_euler = (target - cam.location).to_track_quat('-Z', 'Y').to_euler()
    cam.data.type = 'ORTHO'; cam.data.ortho_scale = ORTHO
    px = lambda v: (lambda q: (q.x * RES, (1 - q.y) * RES))(world_to_camera_view(s, cam, Vector(v)))
    prefix = prefix or item_id; views = []
    for r in range(4):
        w, d = (width, depth) if r % 2 == 0 else (depth, width)
        root.location = (w / 2, -d / 2, 0); root.rotation_euler = (0, 0, [0, math.pi / 2, math.pi, -math.pi / 2][r])
        t = Vector((w / 2, -d / 2, .8)); cam.location = t + Vector((8, -8, 8 * math.sqrt(2) * math.tan(math.radians(30))))
        bpy.context.view_layer.update()
        png = f'/tmp/rh-render/{prefix}-{r}.png'; s.render.filepath = png
        bpy.ops.render.render(write_still=True)
        o, ex = px((0, 0, 0)), px((1, 0, 0))
        k = 40 / (ex[0] - o[0])                     # scene-eenheden per renderpixel
        im = Image.open(png)
        im.putalpha(im.getchannel('A').point(lambda v: 0 if v < 12 else min(255, round((v - 12) * 255 / 243))))
        a = im.getchannel('A').point(lambda v: 255 if v > 20 else 0); bb = a.getbbox(); pad = 4
        if bb[0] < 2 or bb[1] < 2 or bb[2] > RES - 2 or bb[3] > RES - 2: raise SystemExit(f'{prefix}-{r}: model valt buiten beeld')
        bb = (bb[0] - pad, bb[1] - pad, bb[2] + pad, bb[3] + pad); c = im.crop(bb)
        sw, sh = c.width * k, c.height * k
        c.resize((round(sw * SCENE_PX), round(sh * SCENE_PX)), Image.LANCZOS).save(f'{out}/{prefix}-{r}.webp', 'WEBP', quality=90, method=6)
        views.append({'file': f'{prefix}-{r}.webp', 'size': {'width': round(sw, 3), 'height': round(sh, 3)},
                      'anchor': {'x': round((o[0] - bb[0]) * k, 3), 'y': round((o[1] - bb[1]) * k, 3)},
                      'source': 'blender', 'mirrored': False, 'footprint': [w, d]})
    json.dump(views, open(f'{out}/{prefix}.json', 'w'))
    return views
