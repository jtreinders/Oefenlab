import hashlib
import json
import tempfile
import unittest
from pathlib import Path
from beeldregister import build, norm


class RegisterTest(unittest.TestCase):
    def test_inventory(self):
        with tempfile.TemporaryDirectory() as d:
            root = Path(d)
            files = {
                "site/img/x.webp": b"identiek",
                "site/img/y.webp": b"identiek",
                "site/biologie/lab/x.webp": b"ander",
                "site/biologie/lab/index.html": b'''<img src="../../img/x.webp"><img src="x.webp"><canvas></canvas><img src="missing.png">''',
                "site/examentrainer/data/afbeeldingen/jaar/a.webp": b"examen",
                "site/examentrainer/data/bank.json": b'{"afbeelding":"data/afbeeldingen/jaar/a.webp"}',
                "site/img/catalogus/afbeeldingen.json": json.dumps([
                    {"id":"x","pad":"img/x.webp","status":"afgekeurd","licentiestatus":"niet_vastgelegd"}
                ]).encode(),
            }
            for p, content in files.items():
                target = root / p
                target.parent.mkdir(parents=True, exist_ok=True)
                target.write_bytes(content)
            note_path = root / "controles/afbeeldingen/register-notities.json"
            note_path.parent.mkdir(parents=True)
            note_path.write_text(json.dumps({hashlib.sha256(b"ander").hexdigest():
                {"beoordeling":"herzien", "licentiestatus":"eigen_werk"}}))
            result = build(root, sorted(files))
            assets = {x["pad"]:x for x in result["bestanden"]}
            self.assertEqual(len(result["byte_identiek"]), 1)
            self.assertEqual(assets["site/img/x.webp"]["catalogus"][0]["status"], "afgekeurd")
            self.assertFalse(assets["site/img/y.webp"]["catalogus"])
            self.assertEqual(assets["site/img/y.webp"]["licentiestatus"], "niet_vastgelegd")
            self.assertEqual(assets["site/biologie/lab/x.webp"]["beoordeling"], "herzien")
            self.assertEqual(assets["site/img/x.webp"]["letterlijke_verwijzingen"], ["site/biologie/lab/index.html"])
            self.assertEqual(assets["site/examentrainer/data/afbeeldingen/jaar/a.webp"]["letterlijke_verwijzingen"], ["site/examentrainer/data/bank.json"])
            self.assertIn("site/biologie/lab/index.html", result["dynamische_signalen"])
            self.assertTrue(any(x["literal"] == "missing.png" for x in result["onzekere_verwijzingen"]))
            self.assertEqual(result, build(root, sorted(files)))

    def test_paths(self):
        self.assertIsNone(norm("site/lab", "https://example.com/image.jpg"))
        self.assertIsNone(norm("site/lab", "../../private.jpg"))
        self.assertEqual(norm("site/lab", "../img/a%20b.jpg?v=2"), "site/img/a b.jpg")


if __name__ == "__main__":
    unittest.main()
