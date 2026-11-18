"""Route B1: Blender-geometrie + AI-overschildering, met automatische maskercontrole.

Idee: Blender levert de vorm (vaste 2:1-camera, vier echte kwartslagen, exact anker).
Een AI-beeldtool schildert iedere render over in de stijl van het concept, met de
opdracht de omtrek exact te behouden. Dit script controleert of dat gelukt is en
knipt de AI-pixels daarna uit met het Blender-masker. Zo kan een overgeschilderd
meubel nooit scheef staan of van vorm veranderen: de omtrek komt altijd uit Blender.

Mal maken (voor de AI-stap):
  python3 overschildering.py mal <blender.png> <mal.png>
      -> render op effen lichtgrijze achtergrond, 1024x1024, klaar om te uploaden.

Controleren en uitknippen:
  python3 overschildering.py knip <blender.png> <ai.png> <uit.png> [--min-iou 0.92]
      -> zoekt het voorwerp in het AI-beeld, schaalt het op de Blender-omtrek,
         meet overlap (IoU) en weigert bij te veel vormverschil (exit 2).
         Bij GO: AI-kleuren, Blender-alpha. Grootte en anker blijven die van Blender.
"""
import sys
from PIL import Image, ImageChops, ImageFilter
import numpy as np

BG = (226, 228, 232)


def mal(src, dst):
    im = Image.open(src).convert('RGBA'); bb = im.getchannel('A').point(lambda v: 255 if v > 20 else 0).getbbox()
    obj = im.crop(bb)
    obj.putalpha(obj.getchannel('A').point(lambda v: 255 if v > 127 else 0))   # zonder vloerschaduw
    side = int(max(obj.size) * 1.25)
    canvas = Image.new('RGBA', (side, side), (*BG, 255)); canvas.alpha_composite(obj, ((side - obj.width) // 2, (side - obj.height) // 2))
    canvas.convert('RGB').resize((1024, 1024), Image.LANCZOS).save(dst)


def voorgrond(ai):
    """Masker van het voorwerp in een AI-beeld met (ongeveer) effen achtergrond."""
    a = np.asarray(ai.convert('RGB')).astype(np.int16)
    h, w, _ = a.shape; k = max(4, min(h, w) // 40)
    rand = np.concatenate([a[:k].reshape(-1, 3), a[-k:].reshape(-1, 3), a[:, :k].reshape(-1, 3), a[:, -k:].reshape(-1, 3)])
    bg = np.median(rand, axis=0)
    d = np.sqrt(((a - bg) ** 2).sum(axis=2))
    m = Image.fromarray((d > 28).astype(np.uint8) * 255)
    return m.filter(ImageFilter.MedianFilter(5))


def knip(blender, ai, uit, min_iou=.92):
    b = Image.open(blender).convert('RGBA'); A = b.getchannel('A')
    bm = A.point(lambda v: 255 if v > 127 else 0); bb = bm.getbbox()
    a = Image.open(ai).convert('RGB'); am = voorgrond(a); ab = am.getbbox()
    if not ab: sys.exit('geen voorwerp gevonden in AI-beeld')
    # AI-voorwerp op Blender-omtrek leggen (schaal per as + verschuiving)
    W, H = bb[2] - bb[0], bb[3] - bb[1]
    ac = a.crop(ab).resize((W, H), Image.LANCZOS); amc = am.crop(ab).resize((W, H), Image.NEAREST)
    sx, sy = W / (ab[2] - ab[0]), H / (ab[3] - ab[1])
    bmc = np.asarray(bm.crop(bb)) > 0; amn = np.asarray(amc) > 0
    iou = (bmc & amn).sum() / max(1, (bmc | amn).sum())
    aspect = sx / sy
    print(f'IoU {iou:.3f}  verhouding-afwijking {abs(1 - aspect) * 100:.1f}%')
    if iou < min_iou or abs(1 - aspect) > .06:
        print('STOP: vorm wijkt te veel af van de Blender-geometrie. Laat opnieuw overschilderen.'); sys.exit(2)
    out = Image.new('RGBA', b.size, (0, 0, 0, 0)); layer = ac.convert('RGBA')
    # waar het AI-masker gaten heeft (bv. tussen poten die AI dichtschilderde): Blender-pixels gebruiken
    fill = Image.composite(layer, b.crop(bb), amc)
    fill.putalpha(A.crop(bb)); out.paste(fill, bb[:2])
    out.save(uit); print('GO: uitgeknipt met Blender-alpha ->', uit)


if __name__ == '__main__':
    if sys.argv[1] == 'mal': mal(sys.argv[2], sys.argv[3])
    elif sys.argv[1] == 'knip':
        mi = float(sys.argv[sys.argv.index('--min-iou') + 1]) if '--min-iou' in sys.argv else .92
        knip(sys.argv[2], sys.argv[3], sys.argv[4], mi)
