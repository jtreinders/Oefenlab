#!/usr/bin/env python3
"""Importeer vier Schaallab-WebP-proefbeelden uit het goedgekeurde ZIP-pakket."""
import json
import sys
import zipfile
from pathlib import Path

EXPECTED = {"aarde", "rode-bloedcel", "voetbal", "jupiter"}
ROOT = Path(__file__).resolve().parent

def main():
    if len(sys.argv) != 2:
        raise SystemExit("Gebruik: python3 bronnen/schaallab/importeer-beeldpilot.py schaallab-beeldpilot-4-objecten.zip")
    with zipfile.ZipFile(sys.argv[1]) as archive:
        manifest = json.loads(archive.read("manifest.json"))
        if set(manifest) != EXPECTED:
            raise SystemExit("Onverwachte objecten in manifest")
        images = {}
        for key in sorted(EXPECTED):
            src = manifest[key]["src"]
            if src != f"assets/{key}.webp":
                raise SystemExit(f"Onverwacht pad: {src}")
            data = archive.read(src)
            if data[:4] != b"RIFF" or data[8:12] != b"WEBP":
                raise SystemExit(f"Geen WebP: {src}")
            if len(data) > 2_000_000:
                raise SystemExit(f"Te groot: {src}")
            images[key] = data
        target_dir = ROOT / "assets"
        target_dir.mkdir(parents=True, exist_ok=True)
        for key, data in images.items():
            target = target_dir / f"{key}.webp"
            target.write_bytes(data)
            print(f"{target}: {len(data)} bytes")
    print("Import voltooid. Draai de browser- en schaaltests en commit de WebP-bestanden.")

if __name__ == "__main__":
    main()
