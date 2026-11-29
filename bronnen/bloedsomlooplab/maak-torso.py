#!/usr/bin/env python3
"""Maakt site/biologie/bloedsomloop/bloedsomloop-torso.js uit het torso-model van het onderdeel Spijsvertering.

Gebruik (vanaf de repositoryroot):  python3 bronnen/bloedsomlooplab/maak-torso.py
Nodig: Python 3 met numpy.

- Neemt alleen de organen die het onderdeel Hart en bloedsomloop gebruikt (hart, grote vaten, longen,
  lever, nieren, maag, darmen, luchtpijp en de huid van het torso).
- Spiegelt het model in de breedte (x -> -x), net als het onderdeel Spijsvertering:
  in het bronbestand ligt het hart rechts. Na spiegelen ligt het hart links in het lichaam.
- Geen texturen: de app kleurt elk orgaan zelf. Posities worden 16-bits opgeslagen,
  normalen 8-bits. Zo blijft het bestand klein.
"""
import json, struct, base64, pathlib
import numpy as np

ROOT = pathlib.Path(__file__).resolve().parents[2]
SRC = ROOT / 'bronnen/spijsverteringslab/assets/spijsvertering-torso.glb'
OUT = ROOT / 'site/biologie/bloedsomloop/bloedsomloop-torso.js'

# bronnaam -> (id in de app, groep)
KEUZE = {
  'Heart ventricular and atrial myocardium': ('hart', 'hart'),
  'Ascending aorta and aortic arch': ('aorta', 'slagader'),
  'Brachiocephalic artery': ('armslagader-r', 'slagader'),
  'Left common carotid artery': ('halsslagader', 'slagader'),
  'Left subclavian artery': ('armslagader-l', 'slagader'),
  'Pulmonary trunk': ('longslagader', 'longslagader'),
  'Left pulmonary artery': ('longslagader-l', 'longslagader'),
  'Right pulmonary artery': ('longslagader-r', 'longslagader'),
  'Left inferior pulmonary vein': ('longader-1', 'longader'),
  'Left superior pulmonary vein': ('longader-2', 'longader'),
  'Right inferior pulmonary vein': ('longader-3', 'longader'),
  'Right superior pulmonary vein': ('longader-4', 'longader'),
  'Superior vena cava': ('bovenste-holle-ader', 'ader'),
  'Inferior vena cava': ('onderste-holle-ader', 'ader'),
  'Anterior interventricular artery': ('kransslagader-1', 'kransslagader'),
  'Diagonal coronary branch': ('kransslagader-2', 'kransslagader'),
  'Right marginal coronary artery': ('kransslagader-3', 'kransslagader'),
  'Great cardiac vein': ('kransader', 'kransader'),
  'Left lung inferior lobe': ('long-1', 'long'),
  'Left lung superior lobe': ('long-2', 'long'),
  'Right lung inferior lobe': ('long-3', 'long'),
  'Right lung middle lobe': ('long-4', 'long'),
  'Right lung superior lobe': ('long-5', 'long'),
  'Liver asymmetric lobes and falciform groove': ('lever', 'lever'),
  'Left kidney with hilar concavity': ('nier-1', 'nier'),
  'Right kidney with hilar concavity': ('nier-2', 'nier'),
  'Stomach fundus body antrum and esophageal stub': ('maag', 'darm'),
  'Convoluted representative small bowel course': ('dunne-darm', 'darm'),
  'Large intestine cecum colon sigmoid and rectal stub': ('dikke-darm', 'darm'),
  'Tracheal wall': ('luchtpijp', 'luchtpijp'),
  'MakeHuman CC0 torso shell with anterior teaching cavity': ('huid', 'huid'),
}

b = SRC.read_bytes()
jl = struct.unpack('<I', b[12:16])[0]
j = json.loads(b[20:20 + jl])
bin_off = 20 + jl + 8
CT = {5126: np.float32, 5123: np.uint16, 5125: np.uint32, 5121: np.uint8}
NC = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3}

def acc(i):
    a = j['accessors'][i]; bv = j['bufferViews'][a['bufferView']]
    dt = np.dtype(CT[a['componentType']]); n = NC[a['type']]
    start = bin_off + bv.get('byteOffset', 0) + a.get('byteOffset', 0)
    stride = bv.get('byteStride', dt.itemsize * n)
    if stride == dt.itemsize * n:
        return np.frombuffer(b, dt, a['count'] * n, start).reshape(a['count'], n).copy()
    return np.ndarray((a['count'], n), dt, b, start, (stride, dt.itemsize)).copy()

uit, blobs, off = [], [], 0
for node in j['nodes']:
    naam = node.get('name')
    if naam not in KEUZE or node.get('mesh') is None: continue
    assert not node.get('translation') and not node.get('rotation') and not node.get('scale')
    prim = j['meshes'][node['mesh']]['primitives'][0]
    pos = acc(prim['attributes']['POSITION']).astype(np.float64)
    nor = acc(prim['attributes']['NORMAL']).astype(np.float64)
    idx = acc(prim['indices']).reshape(-1, 3).astype(np.uint32)
    pos[:, 0] *= -1; nor[:, 0] *= -1; idx = idx[:, ::-1]          # spiegelen en draairichting herstellen
    lo, hi = pos.min(0), pos.max(0); span = np.maximum(hi - lo, 1e-9)
    q = np.round((pos - lo) / span * 65535).astype('<u2')
    nn = nor / np.maximum(np.linalg.norm(nor, axis=1, keepdims=True), 1e-9)
    qn = np.round(nn * 127).astype('i1')
    assert len(pos) < 65536
    qi = idx.astype('<u2')
    def add(arr):
        global off
        raw = arr.tobytes(); pad = (-len(raw)) % 4
        blobs.append(raw + b'\0' * pad); o = off; off += len(raw) + pad; return o
    i, g = KEUZE[naam]
    uit.append({'id': i, 'groep': g, 'bron': naam, 'n': int(len(pos)), 'ni': int(qi.size),
                'min': [round(float(x), 6) for x in lo], 'max': [round(float(x), 6) for x in hi],
                'p': add(q), 'nm': add(qn), 'i': add(qi)})

data = base64.b64encode(b''.join(blobs)).decode()
OUT.parent.mkdir(parents=True, exist_ok=True)
OUT.write_text('/* Hart en bloedsomloop: 3D-torso (gemaakt met bronnen/bloedsomlooplab/maak-torso.py).\n'
               '   Bron: het torso-model van het onderdeel Spijsvertering ("torso with removable organs"; huid: MakeHuman CC0). */\n'
               'window.BLOEDSOMLOOP_TORSO=' + json.dumps({'delen': uit}, ensure_ascii=False) + ';\n'
               'window.BLOEDSOMLOOP_TORSO.data="' + data + '";\n')
print(OUT, OUT.stat().st_size, 'bytes,', len(uit), 'delen')
