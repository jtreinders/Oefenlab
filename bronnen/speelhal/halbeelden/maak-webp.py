"""Verklein zelf vastgelegde Modern-spelframes tot lichte WebP-kastbeelden."""
from pathlib import Path
import sys, hashlib, re
from PIL import Image, ImageOps

frames, uitvoer = map(Path, sys.argv[1:3])
kaders = {
    # Portretspellen: toon een uitsnede uit het echte spel, zonder vervormen.
    "deeltjesstorm": (0, .34, 1, .91),
    "reactie-rush": (0, .47, 1, 1),
    "zoutentetris": (0, .38, 1, 1),
    "sterrenzwerm": (0, .12, 1, .92),
}
uitvoer.mkdir(parents=True, exist_ok=True)
for bron in sorted(frames.glob("*.png")):
    with Image.open(bron) as im:
        im = im.convert("RGB")
        if bron.stem in kaders:
            x1,y1,x2,y2 = kaders[bron.stem]
            im = im.crop((round(im.width*x1),round(im.height*y1),round(im.width*x2),round(im.height*y2)))
        im = ImageOps.contain(im, (480, 360))
        doel = uitvoer / (bron.stem + ".webp")
        im.save(doel, quality=80, method=6)
        print(bron.stem, doel.name, f"{im.width}×{im.height}", doel.stat().st_size)

# Een gewijzigde afbeelding krijgt meteen een nieuwe URL voor browsers met cache.
if len(sys.argv) > 3:
    index = Path(sys.argv[3])
    hashes = [f"    '{f.stem}': '{hashlib.sha256(f.read_bytes()).hexdigest()[:12]}'"
              for f in sorted(uitvoer.glob('*.webp'))]
    blok = "  const SPELBEELDEN = { /* inhoudsversies: automatisch gevuld door maak-webp.py */\n" + ",\n".join(hashes) + "\n  };"
    bijgewerkt, n = re.subn(r"^  const SPELBEELDEN = \{[^\n]*\n.*?^  \};", lambda m: blok, index.read_text(), count=1, flags=re.M|re.S)
    if n != 1:
        raise SystemExit("Kan SPELBEELDEN niet vinden in de hal")
    index.write_text(bijgewerkt)
