"""Maakt van vrije automodellen (CC BY 4.0, zie bronnen.csv) lichte spelmodellen voor het verkeersspel.

Gebruik:  python bouw.py <map-met-glb> <uitvoermap> [naam ...]
Vraagt Python met de pakketten bpy (Blender) en Pillow. De glb-bestanden staan niet in Git.
Per auto: binnenwerk weg, twee detailniveaus, kleur en zachte schaduw in één plaatje. In dat plaatje
geeft de doorzichtigheid aan wat lak is; het spel kleurt die delen zelf.
"""
import csv, json, math, os, struct, sys
import bpy, numpy as np
from mathutils import Matrix, Vector
from mathutils.bvhtree import BVHTree
from PIL import Image

HIER = os.path.dirname(os.path.abspath(__file__))
MAAT = 512
# lengte in meters; voor = kant waar de neus zit; lak = materialen met lakkleur; kleur = lakkleur in een plaatje
# kop en achter = [hoogte, afstand tot het midden] van de lampen
AUTOS = {
    'hatchback': dict(lengte=4.04, voor='-x', glas=['GLASS'], lak=['MODERNHATCH_body'], kleur='licht', weg=['INTERIOR'], kop=[.85, .62], achter=[.78, .6], plaat=[.42, .79]),
    'bmw-320i': dict(lengte=4.53, voor='-y', glas=['glass'], lak=['material_0'], weg=['Text__0'], kop=[.65, .6], achter=[.8, .59], plaat=[.37, .72]),
    'audi-a4': dict(lengte=4.55, voor='-y', glas=['Glass.001'], lak=['hull.001'], kleur='textuur', weg=['Interior'], kop=[.63, .6], achter=[.83, .64], plaat=[.44, .77]),
    'peugeot-208': dict(lengte=4.06, vlak=.12, aolak=.15, drempel=.03, voor='-y', glas=[], lak=['Scene_-_Root'], kleur='textuur', alleen=['Plane.000', 'Circle.000', 'Sphere.001'], kop=[.77, .56], achter=[.94, .66], plaat=[.56, .45]),
    'passat-sedan': dict(lengte=4.70, voor='-y', glas=['glass'], lak=['paint'], weg=['interior_metal', 'plate'], kop=[.66, .62], achter=[.83, .65], plaat=[.4, .62]),
    'fiat-500': dict(lengte=2.97, voor='+y', glas=['finestrini'], lak=['carrozzeria', 'carrozzeria.bump'], kleur='alles', weg=['asfalto', 'targa'], kop=[.58, .42], achter=[.5, .47], plaat=[.3, .5]),
    'micra': dict(lengte=3.72, voor='-x', glas=['Material.002'], lak=['Material.001'], weg=['Material.015'], kop=[.68, .56], achter=[.74, .67], plaat=[.4, .73]),
    'sedan': dict(lengte=4.5, voor='-x', glas=['solar_glass'], lak=['solar_body'], weg=['solar_void'], kop=[.67, .68], achter=[.83, .6], plaat=[.52, .62]),
    'passat-variant': dict(lengte=4.77, voor='+y', glas=['.001'], lak=['.002'], weg=['Material'], lakdeel=True, kop=[.67, .62], achter=[.93, .6], plaat=[.35, .72]),
    'sprinter': dict(lengte=5.9, doel=8500, voor='-y', glas=[], lak=['material'], weg=[], kop=[.81, .8], achter=[.85, .9], plaat=[.42, .62]),
    'duster': dict(lengte=4.34, voor='+x', glas=['UV_glass_clear'], lak=['UV_body', 'UV_body_mir_cap'], kleur='textuur', weg=['UV_int'], kop=[.87, .6], achter=[1.07, .68], plaat=[.6, .87]),
    'suv': dict(lengte=4.67, voor='-y', glas=['Glass'], lak=['Body'], kleur='textuur', weg=['Shadow', 'Interior'], kop=[.78, .6], achter=[.97, .63], plaat=[.46, .96]),
}
DRAAI = {'+x': 0, '-x': math.pi, '+y': -math.pi / 2, '-y': math.pi / 2}


def actief(o):
    bpy.ops.object.select_all(action='DESELECT')
    o.select_set(True)
    bpy.context.view_layer.objects.active = o


def laden(pad, a):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=pad)
    deel = []
    for o in list(bpy.data.objects):
        if o.type != 'MESH' or not o.data.polygons:
            continue
        namen = [m.name for m in o.data.materials if m]
        if any(w in n for w in a.get('weg', []) for n in namen if w not in ('Material', 'material')) or any(n in a.get('weg', []) for n in namen):
            continue
        if a.get('alleen') and not any(o.name.startswith(x) for x in a['alleen']):
            continue
        deel.append(o)
    for o in deel:
        o.data = o.data.copy()
        o.data.transform(o.matrix_world)
        if o.matrix_world.determinant() < 0:
            o.data.flip_normals()
        o.parent = None
        o.matrix_world = Matrix()
        while len(o.data.uv_layers) > 1:
            o.data.uv_layers.remove(o.data.uv_layers[-1])
        if not o.data.uv_layers:
            o.data.uv_layers.new(name='oud')
        o.data.uv_layers[0].name = 'oud'
    if a.get('lakdeel'):  # velgen hebben hier hetzelfde materiaal als de lak
        top = max(v.co.z for o in deel for v in o.data.vertices)
        for o in deel:
            if max(v.co.z for v in o.data.vertices) < .55 * top:
                for i, m in enumerate(o.data.materials):
                    if m and m.name in a['lak']:
                        o.data.materials[i] = m.copy()
                        o.data.materials[i].name = 'velg'
    bpy.ops.object.select_all(action='DESELECT')
    for o in deel:
        o.select_set(True)
    bpy.context.view_layer.objects.active = deel[0]
    if len(deel) > 1:
        bpy.ops.object.join()
    o = bpy.context.view_layer.objects.active
    o.data.transform(Matrix.Rotation(DRAAI[a['voor']], 4, 'Z'))
    c = np.array([v.co for v in o.data.vertices])
    lo, hi = c.min(0), c.max(0)
    k = a['lengte'] / (hi[0] - lo[0])
    o.data.transform(Matrix.Scale(k, 4) @ Matrix.Translation((-(lo[0] + hi[0]) / 2, -(lo[1] + hi[1]) / 2, -lo[2])))
    return o


def verborgen_weg(o):
    """Haal vlakken weg die je van buiten nooit ziet (ruiten zijn in het spel donker)."""
    boom = BVHTree.FromObject(o, bpy.context.evaluated_depsgraph_get())
    n = 56
    R = [Vector((math.cos(i * 2.39996) * math.sqrt(1 - z * z), math.sin(i * 2.39996) * math.sqrt(1 - z * z), z)) for i in range(n) for z in [1 - 1.35 * (i + .5) / n]]
    weg = []
    for p in o.data.polygons:
        zicht = False
        punten = [p.center] + [p.center.lerp(o.data.vertices[v].co, .7) for v in p.vertices]
        for q in punten:
            for r in R:
                if r.z < -.05:  # naar de grond kijkt niemand
                    continue
                s = 1 if r.dot(p.normal) > 0 else -1
                if boom.ray_cast(q + p.normal * s * .004, r)[0] is None:
                    zicht = True
                    break
            if zicht:
                break
        if not zicht:
            weg.append(p.index)
    import bmesh
    b = bmesh.new()
    b.from_mesh(o.data)
    b.faces.ensure_lookup_table()
    bmesh.ops.delete(b, geom=[b.faces[i] for i in weg], context='FACES')
    bmesh.ops.triangulate(b, faces=b.faces)
    bmesh.ops.remove_doubles(b, verts=b.verts, dist=.0008)
    b.to_mesh(o.data)
    b.free()
    return len(weg)


def dunner(o, doel):
    actief(o)
    n = len(o.data.polygons)
    if n > doel:
        m = o.modifiers.new('d', 'DECIMATE')
        m.ratio = doel / n
        bpy.ops.object.modifier_apply(modifier='d')


def bak(o, soort, beeld):
    for m in o.data.materials:
        N = m.node_tree.nodes
        t = N.get('bakdoel') or N.new('ShaderNodeTexImage')
        t.name = 'bakdoel'
        t.image = beeld
        N.active = t
    actief(o)
    bpy.ops.object.bake(type=soort, margin=6)
    d = np.empty(MAAT * MAAT * 4, np.float32)
    beeld.pixels.foreach_get(d)
    return d.reshape(MAAT, MAAT, 4)[::-1, :, :3].copy()


def srgb(x):
    x = np.clip(x, 0, 1)
    return np.where(x <= .0031308, x * 12.92, 1.055 * x ** (1 / 2.4) - .055)


def kleuren(o):
    """Zet de eigen kleur van elk materiaal als licht, zodat het bakken precies die kleur geeft."""
    for m in o.data.materials:
        T = m.node_tree
        b = next((n for n in T.nodes if n.type == 'BSDF_PRINCIPLED'), None)
        uit = next(n for n in T.nodes if n.type == 'OUTPUT_MATERIAL')
        e = T.nodes.new('ShaderNodeEmission')
        if b:
            k = b.inputs['Base Color']
            if k.is_linked:
                T.links.new(k.links[0].from_socket, e.inputs[0])
            else:
                e.inputs[0].default_value = k.default_value
        T.links.new(e.outputs[0], uit.inputs[0])


def verte(o, a, naam, uit, rgba):
    """Eenvoudig model voor verderop: één dichte huid, met het beeld van het mooie model erop."""
    sc = bpy.context.scene
    ver = o.copy()
    ver.data = o.data.copy()
    sc.collection.objects.link(ver)
    actief(ver)
    m = ver.modifiers.new('s', 'SOLIDIFY')  # eerst dikte geven: losse platen zijn anders niet dicht
    m.thickness, m.offset = .1, -1
    bpy.ops.object.modifier_apply(modifier='s')
    m = ver.modifiers.new('r', 'REMESH')
    m.mode, m.voxel_size = 'VOXEL', .04
    bpy.ops.object.modifier_apply(modifier='r')
    dunner(ver, 5000)
    verborgen_weg(ver)
    dunner(ver, 560)
    actief(ver)
    bpy.ops.object.shade_smooth_by_angle(angle=math.radians(42))
    while ver.data.uv_layers:
        ver.data.uv_layers.remove(ver.data.uv_layers[0])
    ver.data.uv_layers.new(name='nieuw')
    bpy.ops.object.mode_set(mode='EDIT')
    bpy.ops.mesh.select_all(action='SELECT')
    bpy.ops.uv.smart_project(angle_limit=math.radians(60), island_margin=.006)
    bpy.ops.object.mode_set(mode='OBJECT')
    ver.data.materials.clear()
    mv = bpy.data.materials.new('ver')
    mv.use_nodes = True
    ver.data.materials.append(mv)
    doel = bpy.data.images.new('ver', 256, 256, float_buffer=True, is_data=True)
    t = mv.node_tree.nodes.new('ShaderNodeTexImage')
    t.image = doel
    mv.node_tree.nodes.active = t
    o.data.uv_layers['nieuw'].active_render = True
    sc.cycles.samples = 8
    uitk = []
    for laag in (np.dstack([rgba[:, :, :3], np.ones((MAAT, MAAT))]), np.dstack([rgba[:, :, 3]] * 3 + [np.ones((MAAT, MAAT))])):
        im = bpy.data.images.new('bron', MAAT, MAAT, float_buffer=True, is_data=True)
        im.pixels.foreach_set(laag[::-1].astype(np.float32).ravel())
        for q in o.data.materials:
            T = q.node_tree
            e = next(n for n in T.nodes if n.type == 'EMISSION')
            x = T.nodes.new('ShaderNodeTexImage')
            x.image = im
            if q.name in a['glas']:
                for l in list(e.inputs[0].links):
                    T.links.remove(l)
                e.inputs[0].default_value = (.1, .12, .13, 1) if not uitk else (1, 1, 1, 1)
            else:
                T.links.new(x.outputs[0], e.inputs[0])
        bpy.ops.object.select_all(action='DESELECT')
        o.select_set(True)
        ver.select_set(True)
        bpy.context.view_layer.objects.active = ver
        bpy.ops.object.bake(type='EMIT', margin=6, use_selected_to_active=True, cage_extrusion=.09, max_ray_distance=.22)
        d = np.empty(256 * 256 * 4, np.float32)
        doel.pixels.foreach_get(d)
        uitk.append(d.reshape(256, 256, 4)[::-1, :, :3].copy())
    k = np.dstack([uitk[0], np.clip(uitk[1][:, :, 0], .5, 1)])
    Image.fromarray((np.clip(k, 0, 1) * 255 + .5).astype(np.uint8), 'RGBA').save(os.path.join(uit, naam + '-ver.webp'), quality=78, alpha_quality=85, method=6, exact=True)
    return ver


def bouw(naam, glb, uit):
    a = AUTOS[naam]
    o = laden(glb, a)
    voor = len(o.data.polygons)
    weg = verborgen_weg(o)
    dunner(o, a.get('doel', 6000))
    actief(o)
    bpy.ops.object.shade_smooth_by_angle(angle=math.radians(38))
    me = o.data
    me.uv_layers.new(name='nieuw')
    me.uv_layers.active = me.uv_layers['nieuw']
    bpy.ops.object.mode_set(mode='EDIT')
    bpy.ops.mesh.select_all(action='SELECT')
    bpy.ops.uv.smart_project(angle_limit=math.radians(60), island_margin=.004)
    bpy.ops.object.mode_set(mode='OBJECT')
    me.uv_layers['oud'].active_render = True
    me.uv_layers.active = me.uv_layers['nieuw']
    namen = [m.name for m in me.materials]
    sc = bpy.context.scene
    sc.render.engine = 'CYCLES'
    sc.cycles.samples = 1
    sc.cycles.use_denoising = False
    kleuren(o)
    beeld = bpy.data.images.new('bak', MAAT, MAAT, float_buffer=True, is_data=True)
    kleur = bak(o, 'EMIT', beeld)
    # tweede ronde: welke pixels horen bij een lakmateriaal
    for m in me.materials:
        T = m.node_tree
        e = next(n for n in T.nodes if n.type == 'EMISSION')
        for l in list(e.inputs[0].links):
            T.links.remove(l)
        e.inputs[0].default_value = (1, 1, 1, 1) if m.name in a['lak'] else (0, 0, 0, 1)
    lak = bak(o, 'EMIT', beeld)[:, :, 0] > .5
    bpy.ops.mesh.primitive_plane_add(size=30)
    sc.cycles.samples = 48
    w = bpy.data.worlds.new('w')
    sc.world = w
    w.light_settings.distance = 1.2
    ao = bak(o, 'AO', beeld)[:, :, 0]
    licht = kleur @ np.array([.2126, .7152, .0722], np.float32)
    soort = a.get('kleur', 'alles')
    stof, tint = lak.copy(), np.array([.5] * 3)
    if soort == 'textuur':  # de lakkleur is de meest verzadigde veelvoorkomende kleur in het plaatje
        v = (np.ptp(kleur, axis=-1) / (kleur.max(-1) + .02)) * lak
        tint = np.median(kleur[v > np.quantile(v[lak], .6)], axis=0)
    if soort == 'textuur':
        ck = kleur / (licht[..., None] + .004)
        ct = tint / (tint @ np.array([.2126, .7152, .0722]) + .004)
        lak &= (np.abs(ck - ct).max(-1) < .9 * max(1, np.ptp(ct)) * .45) & (licht > a.get('drempel', .12) * (tint @ np.array([.2126, .7152, .0722])))
    elif soort == 'licht':
        lak &= (licht > .35) & (np.ptp(kleur, axis=-1) < .15)
    tintlicht = tint @ np.array([.2126, .7152, .0722]) if soort == 'textuur' else np.median(licht[lak])
    for _ in range(3):  # smalle randen waar lak en zwart door elkaar lopen, horen bij de lak
        b = lak.copy()
        b[1:] |= lak[:-1]; b[:-1] |= lak[1:]; b[:, 1:] |= lak[:, :-1]; b[:, :-1] |= lak[:, 1:]
        lak |= b & stof & (licht > .05 * tintlicht) & (licht < 1.6 * tintlicht)
    basis = np.median(licht[lak]) if lak.any() else 1
    K = np.where(lak[..., None], np.clip(licht / max(basis, .004), .05, 1.3)[..., None] ** a.get('vlak', .6) * .8, kleur) * np.where(lak, 1 - a.get('aolak', .65) * (1 - np.clip(ao, 0, 1)), .35 + .65 * np.clip(ao, 0, 1))[..., None]
    rgba = np.dstack([srgb(K), np.where(lak, 140 / 255, 1)])
    Image.fromarray((rgba * 255 + .5).astype(np.uint8), 'RGBA').save(os.path.join(uit, naam + '.webp'), quality=82, alpha_quality=90, method=6, exact=True)

    def punten(ob):
        m = ob.data
        m.calc_loop_triangles()
        ui = m.uv_layers['nieuw'].data
        uniek, V, idx = {}, [], []
        for t in m.loop_triangles:
            s = 1 if ob is o and namen[t.material_index] in a['glas'] else 0
            for l, v in zip(t.loops, t.vertices):
                c, n, u = m.vertices[v].co, m.corner_normals[l].vector, ui[l].uv
                k = (round(c.x * 1000), round(c.z * 1000), round(-c.y * 1000), round(n.x * 127), round(n.z * 127), round(-n.y * 127), s, min(65535, max(0, round(u.x * 65535))), min(65535, max(0, round((1 - u.y) * 65535))))
                i = uniek.get(k)
                if i is None:
                    i = uniek[k] = len(V)
                    V.append(k)
                idx.append(i)
        return V, idx

    boom = BVHTree.FromObject(o, bpy.context.evaluated_depsgraph_get())

    def raak(kant, h, z):
        p = boom.ray_cast(Vector((kant * 9, z, h)), Vector((-kant, 0, 0)))[0]
        return round(p.x, 3) if p else kant * a['lengte'] / 2
    breed = max(abs(v.co.y) for v in me.vertices if v.co.z < .75)
    info = dict(l=a['lengte'], b=round(breed * 2, 2), h=round(max(v.co.z for v in me.vertices), 2), kop=[raak(1, *a['kop']), *a['kop']], achter=[raak(-1, *a['achter']), *a['achter']], plaat=[[max(k * raak(k, h + d, z) for d in (-.05, 0, .05) for z in (-.24, 0, .24)) * k, h] for k, h in zip((1, -1), a['plaat'])])
    ver = verte(o, a, naam, uit, rgba)
    lagen = [punten(o), punten(ver)]
    kop, blok = [], b''
    for V, idx in lagen:
        kop.append([len(V), len(idx)])
        P = np.array([v[:3] for v in V], '<i2')
        N = np.array([v[3:7] for v in V], 'i1')
        U = np.array([v[7:] for v in V], '<u2')
        for d in (P, U, N, np.array(idx, '<u2')):
            x = d.tobytes()
            blok += x + b'\0' * (-len(x) % 4)
    info['lagen'] = kop
    open(os.path.join(uit, naam + '.bin'), 'wb').write(blok)
    print('KLAAR', naam, 'was', voor, 'verborgen', weg, 'driehoeken', [k[1] // 3 for k in kop], 'bytes', len(blok), os.path.getsize(os.path.join(uit, naam + '.webp')), 'lak', round(float(lak.mean()), 2), info)
    return info


if __name__ == '__main__':
    glbs, uit, kies = sys.argv[1], sys.argv[2], sys.argv[3:] or list(AUTOS)
    os.makedirs(uit, exist_ok=True)
    uid = {r['naam']: r['uid'] for r in csv.DictReader(open(os.path.join(HIER, 'bronnen.csv'), encoding='utf-8'))}
    for n in kies:
        i = bouw(n, os.path.join(glbs, uid[n][:8] + '.glb'), uit)
        json.dump(i, open(os.path.join(uit, n + '.deel.json'), 'w'))
    D = sorted(f for f in os.listdir(uit) if f.endswith('.deel.json'))
    if len(D) == len(AUTOS):
        json.dump({n: json.load(open(os.path.join(uit, n + '.deel.json'))) for n in AUTOS}, open(os.path.join(uit, 'autos.json'), 'w'), separators=(',', ':'))
