"""Maakt met MPFB (MakeHuman in Blender) en de CC0-onderdelen van MakeHuman lichte mensen voor het verkeersspel.

Gebruik: python bouw.py <uitvoermap> [naam...]     (zie README.md)
Elke mens krijgt twee detailniveaus met botgewichten en een plaatje. Doorzichtig = gat (tussen haren).
De kleuren van trui, broek en haar zijn grijs gemaakt; het spel kleurt ze zelf.
"""
import bpy, glob, json, math, os, re, sys
import numpy as np
from mathutils import Matrix, Vector
from PIL import Image

MAAT = 512
# ras = aandeel licht, donker, oost; trui/broek/haar: True = het spel kiest de kleur
MENSEN = {
    'jongen': dict(gender=1, age=.33, weight=.42, height=.5, ras=(1, 0, 0), huid='young_caucasian_male2', haar='short03', kleren='male_casualsuit02', schoen='shoes05'),
    'meisje': dict(gender=0, age=.33, weight=.45, height=.5, ras=(1, 0, 0), huid='young_caucasian_female2', haar='ponytail01', kleren='male_casualsuit02', schoen='shoes06'),
    'man-jas': dict(gender=1, age=.62, weight=.58, height=.55, ras=(1, 0, 0), huid='middleage_caucasian_male', haar='short04', kleren='male_casualsuit05', schoen='shoes01'),
    'man-trui': dict(gender=1, age=.5, weight=.48, height=.55, ras=(0, 1, 0), huid='young_african_male', haar='short01', kleren='male_casualsuit02', schoen='shoes05'),
    'man-oud': dict(gender=1, age=.85, weight=.58, height=.42, ras=(1, 0, 0), huid='old_caucasian_male', haar='short02', kleren='male_casualsuit03', schoen='shoes04'),
    'man-shirt': dict(gender=1, age=.5, weight=.5, height=.5, ras=(.3, 0, .7), huid='young_asian_male', haar='short01', kleren='male_casualsuit06', schoen='shoes06'),
    'vrouw-jas': dict(gender=0, age=.6, weight=.55, height=.5, ras=(1, 0, 0), huid='middleage_caucasian_female', haar='bob01', kleren='male_casualsuit05', schoen='shoes03'),
    'vrouw-shirt': dict(gender=0, age=.5, weight=.45, height=.55, ras=(1, 0, 0), huid='young_caucasian_female', haar='long01', kleren='female_casualsuit01', schoen='shoes05'),
    'vrouw-vlecht': dict(gender=0, age=.45, weight=.5, height=.45, ras=(0, 1, 0), huid='young_african_female', haar='braid01', kleren='male_casualsuit02', schoen='shoes06'),
    'vrouw-oud': dict(gender=0, age=.85, weight=.58, height=.42, ras=(1, 0, 0), huid='old_caucasian_female', haar='bob02', kleren='male_casualsuit03', schoen='shoes01'),
}
BOT = ['bekken', 'buik', 'borst', 'hoofd', 'bovenarm_l', 'bovenarm_r', 'onderarm_l', 'onderarm_r', 'hand_l', 'hand_r', 'dij_l', 'dij_r', 'scheen_l', 'scheen_r', 'voet_l', 'voet_r']
NAAR = {'Root': 'bekken', 'pelvis': 'bekken', 'spine_01': 'buik', 'spine_02': 'borst', 'spine_03': 'borst', 'neck_01': 'hoofd', 'head': 'hoofd'}
for k in 'lr':
    NAAR.update({f'clavicle_{k}': 'borst', f'upperarm_{k}': f'bovenarm_{k}', f'lowerarm_{k}': f'onderarm_{k}', f'hand_{k}': f'hand_{k}', f'thigh_{k}': f'dij_{k}', f'calf_{k}': f'scheen_{k}', f'foot_{k}': f'voet_{k}', f'ball_{k}': f'voet_{k}'})
BEGIN = {'bekken': 'pelvis', 'buik': 'spine_01', 'borst': 'spine_02', 'hoofd': 'neck_01', **{f'{a}_{k}': f'{b}_{k}' for k in 'lr' for a, b in (('bovenarm', 'upperarm'), ('onderarm', 'lowerarm'), ('hand', 'hand'), ('dij', 'thigh'), ('scheen', 'calf'), ('voet', 'foot'))}}


def actief(o):
    bpy.ops.object.select_all(action='DESELECT')
    o.hide_set(False)
    o.select_set(True)
    bpy.context.view_layer.objects.active = o


def dunner(o, doel):
    actief(o)
    bpy.ops.object.mode_set(mode='EDIT')
    bpy.ops.mesh.select_all(action='SELECT')
    bpy.ops.mesh.quads_convert_to_tris()
    bpy.ops.object.mode_set(mode='OBJECT')
    n = len(o.data.polygons)
    if n > doel:
        m = o.modifiers.new('d', 'DECIMATE')
        m.ratio = doel / n
        bpy.ops.object.modifier_apply(modifier='d')


def plaatje(map_):
    """Het kleurplaatje dat bij een onderdeel hoort, uit het materiaalbestand."""
    for f in sorted(glob.glob(os.path.join(map_, '*.mhmat'))):
        for r in open(f, errors='ignore'):
            if r.startswith('diffuseTexture'):
                p = os.path.join(map_, r.split(None, 1)[1].strip())
                if os.path.exists(p):
                    return p
    return sorted(glob.glob(os.path.join(map_, '*.png')))[0]


def rgb(pad):
    return np.asarray(Image.open(pad).convert('RGBA'), np.float32) / 255


def materiaal(o, naam, beeld):
    o.data.materials.clear()
    m = bpy.data.materials.new(naam)
    m.use_nodes = True
    T = m.node_tree
    T.nodes.clear()
    uit, e, t = T.nodes.new('ShaderNodeOutputMaterial'), T.nodes.new('ShaderNodeEmission'), T.nodes.new('ShaderNodeTexImage')
    h, w = beeld.shape[:2]
    b = bpy.data.images.new(naam, w, h, alpha=True)
    b.alpha_mode = 'CHANNEL_PACKED'
    b.pixels.foreach_set(beeld[::-1].ravel().astype(np.float32))
    b.pack()
    t.image = b
    t.name = 'kleur'
    u = T.nodes.new('ShaderNodeUVMap')
    u.uv_map = 'oud'
    T.links.new(u.outputs[0], t.inputs[0])
    T.links.new(t.outputs[0], e.inputs[0])
    T.links.new(e.outputs[0], uit.inputs[0])
    o.data.materials.append(m)
    for p in o.data.polygons:
        p.material_index = 0


def grijs(b, deel, macht=.8, top=9, laag=0):
    """Maak een deel van het plaatje grijs rond 0,62, met behoud van plooien."""
    l = b[..., :3] @ np.array([.3, .59, .11], np.float32)
    mid = np.median(l[deel]) if deel.any() else .5
    b[..., :3] = np.where(deel[..., None], np.clip(.62 * np.clip(l / max(mid, .03), laag, top) ** macht, 0, 1)[..., None], b[..., :3])


def bak(o, soort, beeld, marge=5):
    for m in o.data.materials:
        N = m.node_tree.nodes
        t = N.get('bakdoel') or N.new('ShaderNodeTexImage')
        t.name = 'bakdoel'
        t.image = beeld
        for n in N:
            n.select = False
        t.select = True
        N.active = t
    actief(o)
    bpy.ops.object.bake(type=soort, margin=marge)
    d = np.empty(MAAT * MAAT * 4, np.float32)
    beeld.pixels.foreach_get(d)
    return d.reshape(MAAT, MAAT, 4)[::-1, :, :3].copy()


def bouw(naam, uit):
    a = MENSEN[naam]
    bpy.ops.object.select_all(action='SELECT')
    bpy.ops.object.delete()
    for v in (bpy.data.meshes, bpy.data.materials, bpy.data.images, bpy.data.armatures):
        for x in list(v):
            v.remove(x)
    from bl_ext.user_default.mpfb.services import HumanService, LocationService, TargetService
    DATA = LocationService.get_user_data()
    info = TargetService.get_default_macro_info_dict()
    info.update(gender=a['gender'], age=a['age'], weight=a['weight'], height=a['height'], muscle=a.get('muscle', .5))
    info['race'] = dict(caucasian=a['ras'][0], african=a['ras'][1], asian=a['ras'][2])
    lijf = HumanService.create_human(macro_detail_dict=info)
    rig = HumanService.add_builtin_rig(lijf, 'game_engine')
    D = {'huid': (lijf, rgb(plaatje(f'{DATA}/skins/{a["huid"]}')))}
    for deel, soort, map_, n in (('ogen', 'Eyes', 'eyes', 'low-poly'), ('brauw', 'Eyebrows', 'eyebrows', 'eyebrow001'), ('haar', 'Hair', 'hair', a['haar']), ('kleren', 'Clothes', 'clothes', a['kleren']), ('schoen', 'Clothes', 'clothes', a['schoen'])):
        p = f'{DATA}/{map_}/{n}'
        o = HumanService.add_mhclo_asset(glob.glob(p + '/*.mhclo')[0], lijf, asset_type=soort, subdiv_levels=0, material_type='MAKESKIN')
        D[deel] = (o, rgb(f'{DATA}/eyes/materials/brown_eye.png' if deel == 'ogen' else plaatje(p)))

    # vingers iets krommen, zodat handen ontspannen zijn en om een stuur passen
    actief(rig)
    bpy.ops.object.mode_set(mode='POSE')
    for pb in rig.pose.bones:
        m = re.match(r'(index|middle|ring|pinky)_0(\d)_([lr])', pb.name)
        if m:
            hand = rig.data.bones['hand_' + m[3]]
            pink, wijs = rig.data.bones['pinky_01_' + m[3]].head_local, rig.data.bones['index_01_' + m[3]].head_local
            as_ = (wijs - pink).normalized() * (1 if m[3] == 'l' else -1)
            R = Matrix.Rotation(math.radians(-28 if a.get('hand', 1) > 0 else 28), 4, as_)
            bot = pb.bone.matrix_local.to_3x3()
            pb.rotation_mode = 'QUATERNION'
            pb.rotation_quaternion = (bot.inverted() @ R.to_3x3() @ bot).to_quaternion()
    bpy.ops.object.mode_set(mode='OBJECT')
    bpy.context.view_layer.update()
    for o, _ in D.values():
        arm = next((m for m in o.modifiers if m.type == 'ARMATURE'), None)
        for m in list(o.modifiers):
            if m.type == 'SUBSURF':
                o.modifiers.remove(m)
        dg = bpy.context.evaluated_depsgraph_get()
        nieuw = bpy.data.meshes.new_from_object(o.evaluated_get(dg), preserve_all_data_layers=True, depsgraph=dg)
        if o.data.shape_keys:
            o.shape_key_clear()
        o.modifiers.clear()
        o.data = nieuw
        nieuw.transform(o.matrix_world)
        o.parent = None
        o.matrix_world = Matrix()
        while len(o.data.uv_layers) > 1:
            o.data.uv_layers.remove(o.data.uv_layers[-1])
        o.data.uv_layers[0].name = 'oud'

    # alleen hoofd, hals, handen en onderarmen van het lijf houden; de rest zit onder kleding
    kop = lijf.data
    hoofd_z = rig.data.bones['neck_01'].head_local.z
    namen = {g.index: g.name for g in lijf.vertex_groups}
    def sterk(v):
        w = sorted(((g.weight, namen[g.group]) for g in v.groups if namen[g.group] in rig.data.bones), reverse=True)
        return w[0][1] if w else ''
    kort = a['kleren'] in ('male_casualsuit06', 'female_casualsuit01')
    houd = {v.index for v in kop.vertices if re.match(r'(neck|head|hand|index|middle|ring|pinky|thumb|lowerarm' + ('|upperarm' if kort else '') + ')', sterk(v)) or v.co.z > hoofd_z - .07}
    import bmesh
    bm = bmesh.new()
    bm.from_mesh(kop)
    bmesh.ops.delete(bm, geom=[v for v in bm.verts if v.index not in houd], context='VERTS')
    bm.to_mesh(kop)
    bm.free()

    budget = {'huid': 1500 if not kort else 1700, 'ogen': 60, 'brauw': 24, 'haar': 620, 'kleren': 1300, 'schoen': 380}
    for deel, (o, beeld) in D.items():
        dunner(o, budget[deel])
        h, w = beeld.shape[:2]
        if deel == 'haar':
            grijs(beeld, beeld[..., 3] > .1)
        materiaal(o, deel, beeld)
    # kleding: per vlak bepalen of het trui/jas of broek is, op hoogte en kleur
    o, beeld = D['kleren']
    h, w = beeld.shape[:2]
    uv = o.data.uv_layers['oud'].data
    gordel = rig.data.bones['spine_01'].head_local.z
    blauw = beeld[..., 2] - beeld[..., 0]
    masker, onder = Image.new('L', (w, h), 0), Image.new('L', (w, h), 0)
    from PIL import ImageDraw
    T, T2 = ImageDraw.Draw(masker), ImageDraw.Draw(onder)
    groep = {g.index: g.name for g in o.vertex_groups}
    top = []
    for p in o.data.polygons:
        been = sum(g.weight for i in p.vertices for g in o.data.vertices[i].groups if re.match(r'(thigh|calf|foot)', groep[g.group]))
        arm = sum(g.weight for i in p.vertices for g in o.data.vertices[i].groups if re.match(r'(upperarm|lowerarm|hand|clavicle|spine_0[23])', groep[g.group]))
        z = p.center.z
        q = [uv[l].uv for l in p.loop_indices]
        mx, my = sum(k.x for k in q) / 3, sum(k.y for k in q) / 3
        top.append((z, arm, been, mx, my))
    # grens: de kleding bestaat uit losse stukken (trui en broek); hang elk stuk aan een van beide
    bm = bmesh.new()
    bm.from_mesh(o.data)
    bm.faces.ensure_lookup_table()
    stuk, nr = {}, 0
    for f in bm.faces:
        if f.index in stuk:
            continue
        rij = [f]
        stuk[f.index] = nr
        while rij:
            for e in rij.pop().edges:
                for g in e.link_faces:
                    if g.index not in stuk:
                        stuk[g.index] = nr
                        rij.append(g)
        nr += 1
    bm.free()
    boven = {}
    for k in range(nr):
        F = [i for i, s in stuk.items() if s == k]
        boven[k] = sum(top[i][1] for i in F) > sum(top[i][2] for i in F)
    soort = np.array([1 if boven[stuk[i]] else 2 for i in range(len(top))])
    print('STUKKEN', naam, nr, [(k, sum(s == k for s in stuk.values()), boven[k]) for k in range(nr)][:12])
    laag = o.data.attributes.new('soort', 'INT', 'FACE')
    laag.data.foreach_set('value', soort.astype(np.int32))
    for p, s in zip(o.data.polygons, soort):
        pts = [(uv[l].uv.x * w, (1 - uv[l].uv.y) * h) for l in p.loop_indices]
        (T if s == 1 else T2).polygon(pts, fill=255, outline=255)
    from PIL import ImageFilter
    boven_m = np.asarray(masker.filter(ImageFilter.MaxFilter(7))) > 0
    # broeksband iets smaller, zodat die niet door de trui steekt
    heup = rig.data.bones['thigh_l'].head_local
    for i in {i for p, s in zip(o.data.polygons, soort) if s == 2 for i in p.vertices}:
        c = o.data.vertices[i].co
        f = min(1, max(0, (c.z - heup.z + .1) / .08)) * .09
        c.x -= c.x * f
        c.y -= (c.y - heup.y) * f
    K = beeld.copy()
    if a['kleren'] in ('male_casualsuit02', 'female_casualsuit01'):  # opdruk en biezen wegwerken
        oranje = boven_m & ((K[..., 0] > K[..., 2] * .9))
        oranje = np.asarray(Image.fromarray((oranje * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(9))) > 0
        K[..., :3][oranje & boven_m] = np.median(K[..., :3][boven_m & ~oranje], axis=0)
    onder_m = (np.asarray(onder.filter(ImageFilter.MaxFilter(7))) > 0) & ~boven_m
    grijs(K, boven_m, .45 if a['kleren'] == 'male_casualsuit03' else .8, 1.05 if 'male_casualsuit02' in a['kleren'] or a['kleren'] == 'female_casualsuit01' else 9, .9 if a['kleren'] == 'male_casualsuit06' else 0)
    grijs(K, onder_m, .5)
    materiaal(o, 'kleren', K)

    for deel, (o, _) in D.items():
        if deel != 'kleren':
            l = o.data.attributes.new('soort', 'INT', 'FACE')
            l.data.foreach_set('value', np.full(len(o.data.polygons), {'haar': 3, 'brauw': 3}.get(deel, 0), np.int32))
    bpy.ops.object.select_all(action='DESELECT')
    for o, _ in D.values():
        o.select_set(True)
    bpy.context.view_layer.objects.active = lijf
    bpy.ops.object.join()
    o = lijf
    me = o.data
    bpy.ops.object.shade_smooth()
    me.uv_layers.new(name='nieuw')
    me.uv_layers.active = me.uv_layers['nieuw']
    bpy.ops.object.mode_set(mode='EDIT')
    bpy.ops.mesh.select_all(action='SELECT')
    bpy.ops.uv.smart_project(angle_limit=math.radians(66), island_margin=.003)
    bpy.ops.object.mode_set(mode='OBJECT')
    # gezicht en haar krijgen meer ruimte in het plaatje
    uvn = me.uv_layers['nieuw'].data
    for p in me.polygons:
        f = {'huid': 1.9 if p.center.z > hoofd_z + .02 else .9, 'ogen': 1.5, 'brauw': 2, 'haar': 1.1}.get(me.materials[p.material_index].name.split('.')[0], 1)
        for l in p.loop_indices:
            uvn[l].uv = uvn[l].uv * f
    bpy.ops.object.mode_set(mode='EDIT')
    bpy.ops.uv.select_all(action='SELECT')
    bpy.ops.uv.pack_islands(scale=True, margin=.004)
    bpy.ops.object.mode_set(mode='OBJECT')
    sc = bpy.context.scene
    sc.render.engine = 'CYCLES'
    sc.cycles.samples = 4
    beeld = bpy.data.images.new('bak', MAAT, MAAT, float_buffer=True, is_data=True)
    kleur = bak(o, 'EMIT', beeld)
    for m in me.materials:
        T = m.node_tree
        e = next(n for n in T.nodes if n.type == 'EMISSION')
        for l in list(e.inputs[0].links):
            T.links.remove(l)
        if m.name.split('.')[0] in ('haar', 'brauw'):
            T.links.new(T.nodes['kleur'].outputs[1], e.inputs[0])
        else:
            e.inputs[0].default_value = (1, 1, 1, 1)
    gat = bak(o, 'EMIT', beeld)[:, :, 0]
    sc.cycles.samples = 48
    w_ = bpy.data.worlds.get('w') or bpy.data.worlds.new('w')
    sc.world = w_
    w_.light_settings.distance = .25
    ao = bak(o, 'AO', beeld)[:, :, 0]
    s = np.clip(kleur, 0, 1)
    s = np.where(s <= .0031308, s * 12.92, 1.055 * s ** (1 / 2.4) - .055) * (.5 + .5 * np.clip(ao, 0, 1))[..., None] ** .8
    rgba = np.dstack([s, np.clip(gat, 0, 1)])
    Image.fromarray((rgba * 255 + .5).astype(np.uint8), 'RGBA').save(os.path.join(uit, naam + '.webp'), quality=80, alpha_quality=80, method=6, exact=True)

    gn = {g.index: g.name for g in o.vertex_groups}
    def bot(g):
        n = gn[g.group]
        if re.match(r'(index|middle|ring|pinky|thumb)', n):
            return 'hand_' + n[-1]
        return NAAR.get(n)

    def punten(ob):
        m = ob.data
        m.calc_loop_triangles()
        ui, so = m.uv_layers['nieuw'].data, m.attributes['soort'].data
        W = []
        for v in m.vertices:
            q = {}
            for g in v.groups:
                b = bot(g)
                if b and g.weight > .01:
                    q[b] = q.get(b, 0) + g.weight
            q = sorted(q.items(), key=lambda x: -x[1])[:3] or [('bekken', 1)]
            t = sum(x[1] for x in q)
            r = [round(x[1] / t * 255) for x in q]
            r[0] += 255 - sum(r)
            W.append(([BOT.index(x[0]) for x in q] + [0] * (3 - len(q)), r + [0] * (3 - len(q))))
        uniek, V, idx = {}, [], []
        for t in m.loop_triangles:
            s_ = so[t.polygon_index].value
            for l, v in zip(t.loops, t.vertices):
                c, n, u = m.vertices[v].co, m.corner_normals[l].vector, ui[l].uv
                k = (round(-c.y * 1000), round(c.z * 1000), round(-c.x * 1000), round(-n.y * 127), round(n.z * 127), round(-n.x * 127), s_, min(65535, max(0, round(u.x * 65535))), min(65535, max(0, round((1 - u.y) * 65535))), *W[v][0], *W[v][1])
                i = uniek.get(k)
                if i is None:
                    i = uniek[k] = len(V)
                    V.append(k)
                idx.append(i)
        return V, idx
    ver = o.copy()
    ver.data = o.data.copy()
    sc.collection.objects.link(ver)
    dunner(ver, 620)
    lagen, buf = [], b''
    vul = lambda x: x + b'\0' * (-len(x) % 4)
    for ob in (o, ver):
        V, I = punten(ob)
        V = np.array(V)
        buf += vul(V[:, 0:3].astype('<i2').tobytes()) + vul(V[:, 7:9].astype('<u2').tobytes()) + vul(V[:, 3:7].astype('i1').tobytes()) + vul(V[:, 9:12].astype('u1').tobytes()) + vul(V[:, 12:15].astype('u1').tobytes()) + vul(np.array(I, '<u2').tobytes())
        lagen.append([len(V), len(I)])
    open(os.path.join(uit, naam + '.bin'), 'wb').write(buf)
    g = lambda v: [round(-v.y, 3), round(v.z, 3), round(-v.x, 3)]
    bones = rig.data.bones
    skelet = {b: g(bones[BEGIN[b]].head_local) for b in BOT}
    lengte = max(v.co.z for v in me.vertices)
    print('KLAAR', naam, 'driehoeken', [x[1] // 3 for x in lagen], 'bytes', len(buf), os.path.getsize(os.path.join(uit, naam + '.webp')), 'lengte', round(lengte, 2))
    if os.environ.get('BLEND'):
        bpy.ops.wm.save_as_mainfile(filepath=os.path.join(uit, naam + '.blend'))
    return dict(h=round(lengte, 3), bot=skelet, teen={k: g(bones['ball_' + k].head_local) for k in 'lr'}, vinger={k: g(bones['middle_01_' + k].head_local) for k in 'lr'}, lagen=lagen)


if __name__ == '__main__':
    uit, kies = sys.argv[1], sys.argv[2:] or list(MENSEN)
    os.makedirs(uit, exist_ok=True)
    bpy.ops.preferences.addon_enable(module='bl_ext.user_default.mpfb')
    for n in kies:
        json.dump(bouw(n, uit), open(os.path.join(uit, n + '.deel.json'), 'w'))
    if all(os.path.exists(os.path.join(uit, n + '.deel.json')) for n in MENSEN):
        json.dump({n: json.load(open(os.path.join(uit, n + '.deel.json'))) for n in MENSEN}, open(os.path.join(uit, 'mensen.json'), 'w'), separators=(',', ':'))
