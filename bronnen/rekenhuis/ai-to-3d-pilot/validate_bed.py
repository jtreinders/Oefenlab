"""Technical PNG gate for four Blender bed views. Requires Pillow.
Usage: python validate_bed.py /path/to/renders --report /path/to/report.json
This does not certify visual quality, scale or correct floor anchors.
"""
import argparse
import hashlib
import json
from pathlib import Path
from PIL import Image, ImageChops


def inspect(directory: Path):
    results, frames, errors = [], [], []
    for i in range(4):
        path = directory / f"bed-view-{i}.png"
        if not path.is_file():
            errors.append(f"missing {path.name}")
            continue
        with Image.open(path) as image:
            rgba = image.convert("RGBA")
            if image.mode != "RGBA":
                errors.append(f"{path.name}: expected RGBA, got {image.mode}")
            width, height = rgba.size
            if (width, height) != (640, 640):
                errors.append(f"{path.name}: expected 640x640, got {width}x{height}")
            alpha = rgba.getchannel("A")
            bbox = alpha.getbbox()
            if bbox is None:
                errors.append(f"{path.name}: empty alpha")
                continue
            left, top, right, bottom = bbox
            margin = min(left, top, width - right, height - bottom)
            if margin < 6:
                errors.append(f"{path.name}: clipped silhouette, margin {margin}")
            corners = [(0, 0), (width-1, 0), (0, height-1), (width-1, height-1)]
            if any(alpha.getpixel(p) != 0 for p in corners):
                errors.append(f"{path.name}: opaque corner/background")
            results.append({"view": i, "file": path.name,
                            "sha256": hashlib.sha256(path.read_bytes()).hexdigest(),
                            "bbox": list(bbox), "margin": margin,
                            "size": [width, height]})
            frames.append((i, rgba.copy()))
    if len(frames) == 4:
        for i in range(4):
            for j in range(i+1, 4):
                if ImageChops.difference(frames[i][1], frames[j][1]).getbbox() is None:
                    errors.append(f"identical views {i} and {j}")
    return {"passed": not errors, "errors": errors, "views": results,
            "limitations": ["Different images do not prove object consistency.",
                            "Alpha bounding box does not validate floor anchor.",
                            "Human comparison to the AI reference remains necessary."]}


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("directory", type=Path)
    parser.add_argument("--report", type=Path)
    args = parser.parse_args()
    result = inspect(args.directory)
    print(json.dumps(result, indent=2))
    if args.report:
        args.report.parent.mkdir(parents=True, exist_ok=True)
        args.report.write_text(json.dumps(result, indent=2) + "\n")
    raise SystemExit(0 if result["passed"] else 1)
