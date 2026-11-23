"""Bouwt site/biologie/ademhaling/ademhaling-luchtwegen-model.js uit het NIH 3D-model.

Bron (CC BY 4.0): NIH 3D, "Respiratory System (Lungs) - Visible Human Male",
3DPX-013408, gemaakt door Kristen Browne voor het NLM3D-project.
https://3d.nih.gov/entries/3DPX-013408

Download daar het bestand VHM_Respiratory_Viewer_0_0 (glb) en draai:
    python3 bronnen/ademhaling/maak-luchtwegen3d.py pad/naar/vhm_respiratory_viewer_0_0-nih3d.glb

Nodig: pip install trimesh fast-simplification numpy
Het model wordt opgesplitst in losse delen, ingedeeld (longkwabben, luchtwegboom,
kraakbeenringen, strottenhoofd), vereenvoudigd en als gequantiseerde base64 in een
js-bestand gezet (window.ADEM_LONG3D). Zo is er geen GLTFLoader nodig.
"""
import base64, json, pathlib, sys
import numpy as np, trimesh, fast_simplification as fs

UIT = pathlib.Path(__file__).resolve().parents[2] / 'site/biologie/ademhaling/ademhaling-luchtwegen-model.js'
DOEL = {'boom': 14000, 'ringen': 3000, 'strot': 4000, 'buis': 1500, 'kwab': 3000}


def delen(pad):
    s = trimesh.load(pad)
    m = list(s.geometry.values())[0]
    m = trimesh.Trimesh(m.vertices, m.faces, process=False)
    m.merge_vertices(merge_tex=True, merge_norm=True)
    p = m.split(only_watertight=False)
    return sorted(p, key=lambda x: -len(x.faces))


def indeling(p):
    """Geeft per groep de onderdelen. Assen van de bron: x links-rechts, z omlaag."""
    groot = [i for i, m in enumerate(p) if m.area > 1e6]
    boom_hoofd = groot[0]                       # meeste vlakjes: luchtpijp met hoofdbronchiën
    buis = min(groot[1:], key=lambda i: p[i].area)  # kleinste grote deel: de binnenwand van luchtpijp en linker hoofdbronchus
    kwab = [i for i in groot if i not in (boom_hoofd, buis)]
    g = {'boom': [boom_hoofd], 'ringen': [], 'strot': [], 'buis': [buis]}
    for i, m in enumerate(p):
        if i in groot:
            continue
        c = m.bounds.mean(0)
        if c[2] < -1300:
            g['strot'].append(i)
        elif abs(c[0] + 105) < 60 and c[2] < -300 and abs(c[1]) < 250:
            g['ringen'].append(i)
        else:
            g['boom'].append(i)
    # kwab0-2: rechterlong (x < 0, drie kwabben), kwab3-4: linkerlong (twee kwabben)
    kwab.sort(key=lambda i: (p[i].bounds.mean(0)[0] > 0, p[i].bounds.mean(0)[2]))
    for n, i in enumerate(kwab):
        g['kwab%d' % n] = [i]
    return g


def main(pad):
    p = delen(pad)
    g = indeling(p)
    uit, alle = {}, []
    for naam, ids in g.items():
        m = trimesh.util.concatenate([p[i] for i in ids])
        m.merge_vertices()
        v = np.asarray(m.vertices, dtype=np.float32)
        f = np.asarray(m.faces, dtype=np.int64)
        t = DOEL.get(naam, DOEL['kwab'])
        if len(f) > t:
            v, f = fs.simplify(v, f, target_reduction=1 - t / len(f))
        v = np.stack([v[:, 0], -v[:, 2], v[:, 1]], 1)   # z omlaag wordt y omhoog
        uit[naam] = (v, f)
        alle.append(v)
    a = np.concatenate(alle)
    lo, hi = a.min(0), a.max(0)
    c, s = (lo + hi) / 2, (hi - lo).max() / 2
    res = {'bron': 'NIH 3D 3DPX-013408, Kristen Browne (NLM3D), CC BY 4.0', 'delen': {}}
    for naam, (v, f) in uit.items():
        q = np.round((v - c) / s * 32767).clip(-32767, 32767).astype('<i2')
        groot32 = len(v) >= 65536
        res['delen'][naam] = {'p': base64.b64encode(q.tobytes()).decode(),
                              'i': base64.b64encode(f.astype('<u4' if groot32 else '<u2').tobytes()).decode(),
                              'i32': groot32}
        print(naam, len(v), 'punten', len(f), 'vlakjes')
    kop = ('/* Ademhalingslab - 3D-model van de luchtwegen en longen (vereenvoudigd).\n'
           '   Bron: NIH 3D, "Respiratory System (Lungs) - Visible Human Male" (3DPX-013408),\n'
           '   gemaakt door Kristen Browne voor het NLM3D-project. Licentie: CC BY 4.0\n'
           '   (https://creativecommons.org/licenses/by/4.0/). Bewerkt: opgesplitst, vereenvoudigd en omgezet.\n'
           '   Niet met de hand aanpassen: gebouwd met bronnen/ademhaling/maak-luchtwegen3d.py. */\n')
    UIT.write_text(kop + 'window.ADEM_LONG3D=' + json.dumps(res, separators=(',', ':')) + ';\n')
    print(UIT, UIT.stat().st_size, 'bytes')


if __name__ == '__main__':
    main(sys.argv[1])
