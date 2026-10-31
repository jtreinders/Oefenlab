#!/usr/bin/env python3
"""Optionele QA van Weerlab-beeldlagen; Pillow vereist.

Gebruik: python bronnen/weerlab/tests/beeldassets.py <map-of-zip> [--productie]
"""
import argparse
import io
import json
from pathlib import Path
import sys
import zipfile

try:
    from PIL import Image
except ImportError:
    sys.exit("Pillow ontbreekt: python -m pip install Pillow")

EXT = {".png", ".webp"}
MAX_BYTES = 2_000_000


def controleer(bestanden, productie=False):
    resultaten, fouten = [], []
    for naam, data in bestanden:
        if Path(naam).suffix.lower() not in EXT:
            continue
        try:
            with Image.open(io.BytesIO(data)) as beeld:
                beeld.load()
                breedte, hoogte = beeld.size
                alpha = beeld.mode in ("RGBA", "LA") or "transparency" in beeld.info
                alpha_values = list(beeld.convert("RGBA").getchannel("A").getdata())
                volledig_transparant = sum(a == 0 for a in alpha_values) / len(alpha_values)
        except Exception as exc:
            fouten.append(f"{naam}: onleesbaar ({exc})")
            continue
        resultaten.append({"bestand": naam, "breedte": breedte, "hoogte": hoogte,
                           "bytes": len(data), "transparant": alpha,
                           "fractie_volledig_transparant": round(volledig_transparant, 3)})
        if breedte <= 0 or hoogte <= 0:
            fouten.append(f"{naam}: ongeldige afmetingen")
        if len(data) > MAX_BYTES:
            fouten.append(f"{naam}: groter dan {MAX_BYTES} bytes")
        if productie and volledig_transparant < 0.05:
            fouten.append(f"{naam}: minder dan 5% echt transparante pixels; controleer alpha-mat")
        if productie and not alpha:
            fouten.append(f"{naam}: geen alfakanaal; platte RGB-afbeelding is geen productiebeeldlaag")
    if not resultaten:
        fouten.append("Geen PNG- of WebP-bestanden gevonden")
    return {"status": "GO" if not fouten else "NO-GO", "productie": productie,
            "afbeeldingen": resultaten, "fouten": fouten,
            "beperking": "Geen toets op geografische juistheid, beeldkwaliteit of modelkoppeling."}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("pad", type=Path)
    parser.add_argument("--productie", action="store_true")
    args = parser.parse_args()
    if args.pad.is_dir():
        bestanden = [(str(p.relative_to(args.pad)), p.read_bytes())
                     for p in sorted(args.pad.rglob("*"))
                     if p.is_file() and p.suffix.lower() in EXT]
    elif args.pad.is_file() and zipfile.is_zipfile(args.pad):
        with zipfile.ZipFile(args.pad) as archief:
            bestanden = [(n, archief.read(n)) for n in archief.namelist()
                         if Path(n).suffix.lower() in EXT]
    else:
        parser.error("Geef een map of ZIP-bestand op")
    resultaat = controleer(bestanden, args.productie)
    print(json.dumps(resultaat, ensure_ascii=False, indent=2))
    return 0 if resultaat["status"] == "GO" else 1


if __name__ == "__main__":
    sys.exit(main())
