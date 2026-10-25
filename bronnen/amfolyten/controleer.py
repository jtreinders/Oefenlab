#!/usr/bin/env python3
"""Controleer of runtime-modules en bronkopieën identiek zijn en alle lokale imports bestaan."""
from pathlib import Path
import re,sys
ROOT=Path(__file__).resolve().parents[2]
site=ROOT/"site/scheikunde/amfolyten"
bronnen=ROOT/"bronnen/amfolyten"
required=["rekenen.mjs","fosfaat-model.mjs","casussen.mjs","proton-animatie.mjs"]
errors=[]
for name in required:
 a,b=site/name,bronnen/name
 if not a.is_file() or not b.is_file(): errors.append(f"Ontbrekend bron/runtimebestand: {name}")
 elif a.read_bytes()!=b.read_bytes(): errors.append(f"Bron/runtime mismatch: {name}")
for f in site.glob("*.mjs"):
 txt=f.read_text(encoding="utf-8")
 for imp in re.findall(r"\bfrom\s+['\"](\./[^'\"]+)['\"]",txt):
  if not (f.parent/imp).is_file():errors.append(f"Ontbrekende import: {f.name}: {imp}")
html=(site/"index.html").read_text(encoding="utf-8")
for src in re.findall(r'<script[^>]+src="([^"]+)"',html):
 if not (site/src).is_file():errors.append(f"Ontbrekend script: {src}")
if errors:
 for e in errors:print("FOUT",e)
 sys.exit(1)
print("OK: bron/runtime, imports en lokale scripts")
