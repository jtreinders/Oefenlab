"""Tests for the bed render validator; run: pytest -q test_validate_bed.py"""
from pathlib import Path
from PIL import Image, ImageDraw
from validate_bed import inspect


def make_views(folder: Path, *, clipped=False, identical=False):
    folder.mkdir(parents=True, exist_ok=True)
    for i in range(4):
        im = Image.new("RGBA", (640, 640), (0, 0, 0, 0))
        draw = ImageDraw.Draw(im)
        x = 0 if clipped and i == 0 else 200 + (0 if identical else i * 12)
        draw.rounded_rectangle((x, 190, x + 170, 430), radius=24, fill=(40, 40, 48, 255))
        im.save(folder / f"bed-view-{i}.png")


def test_valid(tmp_path):
    make_views(tmp_path)
    assert inspect(tmp_path)["passed"]


def test_missing(tmp_path):
    make_views(tmp_path)
    (tmp_path / "bed-view-3.png").unlink()
    assert any("missing" in e for e in inspect(tmp_path)["errors"])


def test_clipped(tmp_path):
    make_views(tmp_path, clipped=True)
    assert any("clipped" in e for e in inspect(tmp_path)["errors"])


def test_duplicate(tmp_path):
    make_views(tmp_path, identical=True)
    assert any("identical" in e for e in inspect(tmp_path)["errors"])
