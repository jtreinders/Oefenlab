"""Alleen formaatoptimalisatie van het aangeleverde beeld; geen retouche/generatie."""
from pathlib import Path
from PIL import Image
ROOT = Path(__file__).resolve().parents[2]
src = ROOT / 'bronnen/bloedsomlooplab/hart-buitenaanzicht/referentie.png'
out = ROOT / 'site/biologie/bloedsomloop/hart-buitenaanzicht.webp'
with Image.open(src) as im:
    im.convert('RGB').save(out, 'WEBP', lossless=True, method=6)
print(out.relative_to(ROOT), out.stat().st_size, 'bytes, oorspronkelijke resolutie/verhouding, lossless')
