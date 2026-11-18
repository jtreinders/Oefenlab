"""Rekenhuis-meubels in Blender. Gebruik: python meubels.py <naam> <uitvoermap> [samples]
Namen: retro-desk, cozy-desk, cozy-cabinet, cozy-side-table, cozy-bed, cozy-chair, cozy-lamp,
cozy-rug, cozy-sofa, gaming-cabinet, gaming-bed.
Maten in tegels (1 tegel = 1 eenheid). Voorkant = -Y. Footprint gecentreerd rond (0,0).
"""
import sys, os, math, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import rhblender as rb

name, out = sys.argv[1], sys.argv[2]
samples = int(sys.argv[3]) if len(sys.argv) > 3 else 56
os.makedirs(out, exist_ok=True); os.makedirs('/tmp/rh-render', exist_ok=True)
rb.reset(samples)
random.seed(7)

# ---------- gedeelde materialen ----------
OAK = lambda: rb.wood('Eiken', (.50, .31, .15), (.78, .55, .32))
OAK_Y = lambda: rb.wood('Eiken Y', (.50, .31, .15), (.78, .55, .32), axis='Y')
WALNUT = lambda: rb.wood('Notenhout', (.24, .12, .06), (.50, .28, .15), rough=.34, coat=.4)
LINEN = lambda: rb.fabric('Linnen', (.86, .80, .70))
SAGE = lambda: rb.fabric('Saliegroen', (.47, .55, .36))
BRASS = lambda: rb.mat('Messing', (.90, .74, .44), .27, 1.0)


def legs4(L, D, top, inset, mat, r=.03, splay=0.0, square=False, foot_r=None):
    for sx in (-1, 1):
        for sy in (-1, 1):
            a = (sx * (L / 2 - inset), sy * (D / 2 - inset), top)
            b = (a[0] + sx * splay, a[1] + sy * splay * .8, 0)
            if square:
                rb.box('Poot', (r * 2, r * 2, top), (a[0], a[1], top / 2), mat, edge=.004)
            else:
                rb.rod('Poot', b, a, foot_r or r * .75, mat, r2=r)


def books(x0, x1, y, z, depth, hmax, rng, palette):
    x = x0
    while x < x1 - .03:
        t = rng.uniform(.035, .07); h = rng.uniform(.65, 1.0) * hmax
        if x + t > x1: break
        lean = 0
        rb.box('Boek', (t * .92, depth * rng.uniform(.75, .92), h), (x + t / 2, y, z + h / 2),
               rb.mat('Kaft', rng.choice(palette), .6), edge=.003)
        x += t
        if rng.random() < .12: x += rng.uniform(.05, .14)


# ---------- retro ----------
def retro_desk():
    wood, teal, gap = WALNUT(), rb.mat('Petrol', (.07, .33, .29), .4, 0, .25), rb.mat('Voeg', (.05, .12, .11), .6)
    cream, brass, leg = rb.mat('Crème', (.93, .87, .76), .45, 0, .15), BRASS(), rb.mat('Messing poot', (.80, .66, .38), .3, .9)
    L, D, H = 1.84, .84, 1.20; T = .06; at, ab = H - T, H - T - .26
    rb.prism('Blad', L, D, .085, at, H, wood, edge=.018)
    rb.prism('Kern', L - .09, D - .09, .06, ab, at, gap, edge=0)
    n, g = 5, .012; rib = ((at - ab) - (n - 1) * g) / n
    for k in range(n): z = ab + k * (rib + g); rb.prism('Ribbel', L - .06, D - .06, .075, z, z + rib, teal, edge=.009)
    fy = -(D - .06) / 2
    rb.box('Lade', (.58, .03, at - ab - .014), (0, fy - .004, (at + ab) / 2), cream, edge=.006)
    for sx in (-.15, .15): rb.sphere('Knop', .024, (sx, fy - .03, (at + ab) / 2), brass)
    legs4(L, D, ab + .02, .2, leg, r=.036, splay=.08, foot_r=.026)
    return 2, 1


# ---------- cozy & nature ----------
def cozy_desk():
    oak = OAK(); top_oak = OAK()
    L, D, H = 1.80, .80, 1.16; T = .055
    rb.prism('Blad', L, D, .02, H - T, H, top_oak, edge=.012)
    rb.box('Zijrand voor', (L - .16, .03, .16), (0, -(D / 2 - .07), H - T - .08), oak)
    rb.box('Zijrand achter', (L - .16, .03, .16), (0, D / 2 - .07, H - T - .08), oak)
    for sx in (-1, 1): rb.box('Zijrand', (.03, D - .16, .16), (sx * (L / 2 - .07), 0, H - T - .08), oak)
    rb.box('Lade', (.42, .03, .12), (L / 2 - .38, -(D / 2 - .05), H - T - .08), OAK(), edge=.005)
    rb.sphere('Knop', .02, (L / 2 - .38, -(D / 2 - .025), H - T - .08), BRASS())
    for sx in (-1, 1):
        for sy in (-1, 1):
            rb.rod('Poot', (sx * (L / 2 - .1), sy * (D / 2 - .08), 0), (sx * (L / 2 - .07), sy * (D / 2 - .07), H - T), .022, oak, r2=.034, verts=4)
    return 2, 1


def cozy_cabinet():
    oak, back = OAK_Y(), rb.wood('Achterwand', (.40, .24, .12), (.58, .38, .22))
    L, D, H = 1.70, .55, 2.25; t = .05; y0 = .2            # tegen de achterwand (+Y)
    for sx in (-1, 1): rb.box('Zijwand', (t, D, H - t), (sx * (L / 2 - t / 2), y0, (H - t) / 2), oak, edge=.008)
    rb.box('Bovenblad', (L + .04, D + .03, t), (0, y0 - .015, H - t / 2), oak, edge=.01)
    rb.box('Plint', (L - 2 * t, .04, .12), (0, y0 - D / 2 + .04, .06), oak)
    rb.box('Achterwand', (L - 2 * t, .02, H - t), (0, y0 + D / 2 - .01, (H - t) / 2), back, edge=0)
    shelves = [.12, .62, 1.12, 1.62]
    rng = random.Random(3)
    pal = [(.42, .52, .30), (.64, .28, .16), (.85, .74, .52), (.22, .36, .32), (.72, .52, .26), (.40, .26, .16), (.90, .85, .72), (.55, .62, .45)]
    for i, z in enumerate(shelves):
        rb.box('Plank', (L - 2 * t, D - .03, .04), (0, y0 + .01, z), oak, edge=.004)
        top = (shelves[i + 1] if i + 1 < len(shelves) else H - t) - .02
        hmax = top - z - .06
        if i == 1:
            books(-L / 2 + t + .02, .05, y0 + .03, z + .02, D - .1, hmax, rng, pal)
            rb.cyl('Vaas', .07, z + .02, z + .24, rb.mat('Keramiek', (.94, .91, .85), .35), at=(.35, y0 - .02), r2=.045)
            rb.sphere('Vaasbuik', .095, (.35, y0 - .02, z + .1), rb.mat('Keramiek', (.94, .91, .85), .35), scale=(1, 1, .9))
        elif i == 2:
            for k in range(4):
                rb.box('Liggend boek', (.36, .26, .045), (-.45, y0 - .02, z + .045 + k * .047), rb.mat('Kaft', pal[k], .6), edge=.003)
            books(-.15, L / 2 - t - .02, y0 + .03, z + .02, D - .1, hmax, rng, pal)
        else:
            books(-L / 2 + t + .02, L / 2 - t - .02, y0 + .03, z + .02, D - .1, hmax, rng, pal)
    # hangplant op de bovenste plank
    leaf = rb.mat('Blad', (.30, .52, .20), .55)
    rb.cyl('Potje', .1, H, H + .16, rb.mat('Terracotta', (.74, .40, .24), .7), at=(.5, y0), r2=.12)
    rr = random.Random(11)
    for k in range(26):
        a = rr.uniform(0, 6.28); dist = rr.uniform(.04, .17); drop = rr.uniform(0, .55) if k > 9 else 0
        rb.sphere('Blaadje', .06, (.5 + math.cos(a) * dist, y0 - .27 * (drop > 0) + math.sin(a) * dist * .5, H + .2 - drop),
                  leaf, scale=(1, .5, .75))
    return 2, 1


def cozy_side_table():
    oak = OAK()
    rb.cyl('Blad', .36, .62, .67, oak, edge=.012, verts=64)
    rb.cyl('Onderplank', .27, .25, .28, oak, edge=.006, verts=64)
    for k in range(3):
        a = math.radians(90 + k * 120)
        rb.rod('Poot', (math.cos(a) * .33, math.sin(a) * .33, 0), (math.cos(a) * .24, math.sin(a) * .24, .63), .025, oak, r2=.032)
    rb.cyl('Kopje', .055, .67, .74, rb.mat('Keramiek', (.94, .91, .85), .35), at=(.08, -.05), r2=.06)
    return 1, 1


def cozy_bed():
    oak, linen, sage = OAK_Y(), LINEN(), SAGE()
    W, Lg = .96, 1.94; y_head = Lg / 2                  # lengte langs Y, hoofdeinde achter (+Y)
    rb.box('Hoofdbord', (W, .07, 1.05), (0, y_head - .035, .525), oak, edge=.012)
    rb.box('Voeteneinde', (W, .06, .55), (0, -y_head + .03, .275), oak, edge=.01)
    for sx in (-1, 1): rb.box('Zijplank', (.05, Lg - .12, .16), (sx * (W / 2 - .025), 0, .34), oak, edge=.006)
    for sx in (-1, 1):
        for sy in (-1, 1): rb.box('Poot', (.07, .07, .3), (sx * (W / 2 - .035), sy * (y_head - .035), .15), oak, edge=.006)
    rb.soft('Matras', (W - .1, Lg - .16, .2), (0, 0, .5), linen, .3)
    rb.soft('Deken', (W - .02, Lg * .62, .07), (0, -Lg * .17, .62), sage, .4)
    rb.soft('Omslag', (W - .04, .16, .075), (0, Lg * .14, .63), linen, .45)
    for sx in (-.2, .2): rb.soft('Kussen', (.38, .24, .13), (sx, y_head - .22, .68), linen, .5, rot=(math.radians(-18), 0, 0))
    return 1, 2


def cozy_chair():
    oak, sage = OAK(), SAGE()
    S = .62
    for sx in (-1, 1):
        for sy in (-1, 1):
            rb.rod('Poot', (sx * .27, sy * .25, 0), (sx * .25, sy * .23, .46), .022, oak, r2=.028)
    rb.box('Zitframe', (S, S - .06, .05), (0, 0, .46), oak, edge=.008)
    rb.soft('Zitkussen', (S - .04, S - .1, .11), (0, -.02, .54), sage, .4)
    rb.soft('Rugkussen', (S - .06, .12, .42), (0, .22, .82), sage, .4, rot=(math.radians(-10), 0, 0))
    rb.box('Rugstaander', (.04, .04, .62), (-.28, .25, .77), oak, edge=.008, rot=(math.radians(-10), 0, 0))
    rb.box('Rugstaander', (.04, .04, .62), (.28, .25, .77), oak, edge=.008, rot=(math.radians(-10), 0, 0))
    for sx in (-1, 1):
        rb.box('Armleuning', (.06, S - .02, .04), (sx * .3, .0, .74), oak, edge=.012)
        rb.box('Armsteun', (.04, .04, .28), (sx * .3, -.24, .6), oak, edge=.006)
    return 1, 1


def cozy_lamp():
    brass, shade = BRASS(), rb.mat('Kap', (.97, .92, .80), .7, emit=((1, .90, .70), .6))
    rb.cyl('Voet', .2, 0, .045, rb.wood('Eiken voet', (.30, .15, .06), (.62, .36, .16)), edge=.01, verts=64)
    rb.cyl('Stang', .018, .045, 1.62, brass, verts=24)
    rb.cyl('Kap', .3, 1.48, 1.84, shade, r2=.18, verts=28, edge=.004)      # 28 vlakjes = plissé
    rb.sphere('Peer', .06, (0, 0, 1.6), rb.mat('Licht', (1, .95, .85), .2, emit=((1, .92, .78), 6)))
    return 1, 1


def cozy_rug():
    import bpy
    W, Dp = 2.82, 1.84
    m = bpy.data.materials.new('Kleed'); m.use_nodes = True; nt = m.node_tree; b = nt.nodes['Principled BSDF']
    tc = nt.nodes.new('ShaderNodeTexCoord'); sep = nt.nodes.new('ShaderNodeSeparateXYZ')
    nt.links.new(tc.outputs['Object'], sep.inputs['Vector'])
    # rand: |x| > W/2-.18 of |y| > D/2-.18 -> donkere band; binnen fijne ruit
    def absn(inp):
        n = nt.nodes.new('ShaderNodeMath'); n.operation = 'ABSOLUTE'; nt.links.new(inp, n.inputs[0]); return n.outputs[0]
    def gt(inp, v):
        n = nt.nodes.new('ShaderNodeMath'); n.operation = 'GREATER_THAN'; nt.links.new(inp, n.inputs[0]); n.inputs[1].default_value = v; return n.outputs[0]
    def mx(a, c):
        n = nt.nodes.new('ShaderNodeMath'); n.operation = 'MAXIMUM'; nt.links.new(a, n.inputs[0]); nt.links.new(c, n.inputs[1]); return n.outputs[0]
    ax, ay = absn(sep.outputs['X']), absn(sep.outputs['Y'])
    band = mx(gt(ax, W / 2 - .2), gt(ay, Dp / 2 - .2))
    inner = mx(gt(ax, W / 2 - .26), gt(ay, Dp / 2 - .26))
    chk = nt.nodes.new('ShaderNodeTexChecker'); chk.inputs['Scale'].default_value = 7
    chk.inputs['Color1'].default_value = (*rb.lin((.84, .78, .66)), 1); chk.inputs['Color2'].default_value = (*rb.lin((.89, .84, .74)), 1)
    nt.links.new(tc.outputs['Object'], chk.inputs['Vector'])
    m1 = nt.nodes.new('ShaderNodeMix'); m1.data_type = 'RGBA'; nt.links.new(inner, m1.inputs[0])
    nt.links.new(chk.outputs['Color'], m1.inputs[6]); m1.inputs[7].default_value = (*rb.lin((.92, .88, .78)), 1)
    m2 = nt.nodes.new('ShaderNodeMix'); m2.data_type = 'RGBA'; nt.links.new(band, m2.inputs[0])
    nt.links.new(m1.outputs[2], m2.inputs[6]); m2.inputs[7].default_value = (*rb.lin((.47, .55, .36)), 1)
    nt.links.new(m2.outputs[2], b.inputs['Base Color']); b.inputs['Roughness'].default_value = .95
    nz = nt.nodes.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = 220
    bump = nt.nodes.new('ShaderNodeBump'); bump.inputs['Strength'].default_value = .35
    nt.links.new(nz.outputs['Fac'], bump.inputs['Height']); nt.links.new(bump.outputs['Normal'], b.inputs['Normal'])
    rb.prism('Kleed', W, Dp, .05, 0, .025, m, edge=.008)
    return 3, 2


def cozy_sofa():
    oak, linen, sage = OAK(), LINEN(), SAGE()
    L, D = 1.86, .86
    rb.soft('Basis', (L, D - .05, .26), (0, .02, .31), linen, .25)
    for sx in (-1, 1): rb.soft('Armleuning', (.22, D - .04, .5), (sx * (L / 2 - .11), .02, .5), linen, .45)
    rb.soft('Rugleuning', (L - .1, .24, .52), (0, D / 2 - .12, .68), linen, .4)
    for sx in (-1, 1):
        rb.soft('Zitkussen', ((L - .5) / 2 - .01, D - .32, .16), (sx * (L - .5) / 4, -.08, .52), linen, .45)
        rb.soft('Rugkussen', ((L - .5) / 2 - .02, .2, .4), (sx * (L - .5) / 4, D / 2 - .27, .78), linen, .5, rot=(math.radians(-12), 0, 0))
        rb.sphere('Rond kussen', .14, (sx * .45, .02, .74), sage, scale=(1, .45, 1))
    for sx in (-1, 1):
        for sy in (-1, 1): rb.cyl('Pootje', .03, 0, .18, oak, at=(sx * (L / 2 - .1), sy * (D / 2 - .1)), r2=.022)
    return 2, 1


# ---------- hardcore gaming ----------
def gaming_cabinet():
    steel = rb.mat('Zwart staal', (.16, .16, .18), .42, .8)
    red, dark = rb.mat('Rood', (.72, .10, .12), .5), rb.mat('Antraciet', (.22, .22, .24), .55)
    L, D, H = 1.70, .55, 2.15; y0 = .2; p = .045
    for sx in (-1, 1):
        for sy in (-1, 1): rb.box('Staander', (p, p, H), (sx * (L / 2 - p / 2), y0 + sy * (D / 2 - p / 2), H / 2), steel, edge=.004)
        # kruisschoren aan de zijkant
        for zz in ((.15, 1.05), (1.1, 2.0)):
            import bpy
            from mathutils import Vector
            rb.rod('Schoor', (sx * (L / 2 - .01), y0 - D / 2 + .05, zz[0]), (sx * (L / 2 - .01), y0 + D / 2 - .05, zz[1]), .012, steel)
            rb.rod('Schoor', (sx * (L / 2 - .01), y0 + D / 2 - .05, zz[0]), (sx * (L / 2 - .01), y0 - D / 2 + .05, zz[1]), .012, steel)
    rng = random.Random(5); pal = [(.70, .10, .12), (.18, .18, .20), (.88, .86, .85), (.45, .45, .48), (.80, .22, .20)]
    shelves = [.1, .6, 1.1, 1.6, 2.1]
    for i, z in enumerate(shelves):
        rb.box('Legbord', (L - .02, D, .035), (0, y0, z), steel, edge=.003)
        if i == len(shelves) - 1: break
        hmax = shelves[i + 1] - z - .1
        if i in (0, 2):
            for k, x in enumerate((-.45, .1)):
                rb.box('Opbergbox', (.46, D - .1, .3), (x, y0, z + .17), red if k == 0 else dark, edge=.012)
                rb.box('Label', (.16, .005, .06), (x, y0 - (D - .1) / 2 - .002, z + .22), rb.mat('Label', (.9, .9, .9), .5), edge=0)
            books(.38, L / 2 - .05, y0 + .02, z + .02, D - .12, hmax, rng, pal)
        else:
            books(-L / 2 + .05, .2, y0 + .02, z + .02, D - .12, hmax, rng, pal)
            rb.box('Opbergbox', (.46, D - .1, .3), (.5, y0, z + .17), red, edge=.012)
    return 2, 1


def gaming_bed():
    frame, black, grey, red = rb.mat('Mat zwart', (.17, .17, .19), .5, .3), rb.fabric('Zwarte stof', (.16, .16, .18)), \
        rb.fabric('Grijs dekbed', (.40, .40, .43)), rb.fabric('Rood kussen', (.75, .12, .14))
    W, Lg = .98, 1.96; y_head = Lg / 2
    rb.soft('Hoofdbord', (W, .12, .95), (0, y_head - .06, .62), black, .25)
    rb.box('Ledstrip', (W - .06, .01, .02), (0, y_head - .125, .3), rb.mat('Led', (1, .3, .32), .3, emit=((1, .25, .28), 8)), edge=0)
    rb.box('Frame', (W, Lg - .1, .22), (0, -.04, .2), frame, edge=.02)
    rb.soft('Matras', (W - .08, Lg - .2, .2), (0, -.05, .4), rb.fabric('Matras', (.80, .80, .82)), .3)
    rb.soft('Dekbed', (W - .02, Lg * .64, .08), (0, -Lg * .16, .52), grey, .4)
    rb.box('Streep', (W, .06, .085), (0, Lg * .12, .52), rb.fabric('Lichtgrijs', (.70, .70, .73)), edge=.02)
    rb.soft('Kussen', (.4, .24, .13), (-.2, y_head - .24, .58), black, .5, rot=(math.radians(-18), 0, 0))
    rb.soft('Kussen', (.38, .22, .12), (.2, y_head - .26, .57), red, .5, rot=(math.radians(-18), 0, 0))
    return 1, 2


BUILD = {'retro-desk': retro_desk, 'cozy-desk': cozy_desk, 'cozy-cabinet': cozy_cabinet, 'cozy-side-table': cozy_side_table,
         'cozy-bed': cozy_bed, 'cozy-chair': cozy_chair, 'cozy-lamp': cozy_lamp, 'cozy-rug': cozy_rug, 'cozy-sofa': cozy_sofa,
         'gaming-cabinet': gaming_cabinet, 'gaming-bed': gaming_bed}
w, d = BUILD[name]()
views = rb.render(name, w, d, out)
print('KLAAR', name, views[0]['size'])
