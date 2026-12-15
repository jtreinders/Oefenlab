"""Maak lokale schijfbeelden uit de CC BY 4.0-texturen van Schaal van het universum."""
from math import asin, atan2, cos, pi, sin, sqrt
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[2] / "site/natuurkunde"
TEXTURES = ROOT / "schaal-universum/texturen"
ASSETS = ROOT / "schaallab/assets"
SIZE = 384
TILT = pi / 14

for name in ("mercurius", "venus", "mars", "saturnus", "uranus", "neptunus", "maan", "zon"):
    texture = Image.open(TEXTURES / f"{name}.jpg").convert("RGB")
    pixels = texture.load()
    width, height = texture.size
    sphere = Image.new("RGBA", (SIZE, SIZE))
    result = sphere.load()
    for y in range(SIZE):
        for x in range(SIZE):
            u, v = (x + .5) * 2 / SIZE - 1, 1 - (y + .5) * 2 / SIZE
            r = u*u + v*v
            if r >= 1:
                continue
            z = sqrt(1 - r)
            longitude = atan2(u, z*cos(TILT) - v*sin(TILT))
            latitude = asin(v*cos(TILT) + z*sin(TILT))
            sx = int(width * (.46 + longitude/(2*pi))) % width
            sy = int(height * (.5 - latitude/pi)) % height
            shade = 1 if name == "zon" else .62 + .38 * max(0, -.33*u + .32*v + .88*z)
            alpha = round(255 * min(1, (1 - sqrt(r))*SIZE/1.5))
            result[x, y] = (*(round(channel*shade) for channel in pixels[sx, sy]), alpha)
    sphere.save(ASSETS / f"{name}.webp", quality=86, method=6)
