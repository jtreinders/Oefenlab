#!/usr/bin/env python3
"""Controleert de release-identificatie zonder browser of netwerk."""
from pathlib import Path
import re

root = Path(__file__).resolve().parents[2]
js = (root / "site/homepage.js").read_text(encoding="utf-8")
publiceer = (root / ".github/scripts/sftp_publiceer_site.py").read_text(encoding="utf-8")
assert 'v.commit.slice(0,12)' in js
assert '/^[0-9a-f]{40}$/.test(v.commit)' in js
assert 'typeof v.siteversie==="string"' in js
assert "MANIFEST = \"versie.json\"" in publiceer
assert "'commit': commit" in publiceer
print("Release-identificatie en manifestvelden statisch gecontroleerd")
