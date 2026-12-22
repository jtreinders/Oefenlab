#!/usr/bin/env python3
"""Maak een lokaal, herhaalbaar beeldregister (geen leerlingcatalogus)."""
import argparse
import collections
import hashlib
import html
import json
import posixpath
import re
import subprocess
from pathlib import Path
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parents[2]
EXT = {".png", ".jpg", ".jpeg", ".webp", ".gif", ".svg", ".avif", ".ico",
       ".bmp", ".tif", ".tiff", ".apng", ".jxl", ".glb", ".gltf", ".obj",
       ".mp4", ".webm"}
SOURCE = {".html", ".js", ".mjs", ".css", ".json", ".svg"}
BANKS = ("site/img/catalogus/afbeeldingen.json", "site/media/catalogus.json")
IMAGE_RE = re.compile(r'''(?i)(?:["']|url\(\s*)([^"'\s<>()[\]{};]+?\.(?:png|jpe?g|webp|gif|svg|avif|ico|bmp|tiff?|apng|jxl|gltf?|glb|obj|mp4|webm)(?:[?#][^"'\s<>()[\]{};]*)?)(?=["'\s)>])''')
DYNAMIC_RE = re.compile(r"createElementNS|<svg\b|<canvas\b|drawImage\s*\(|data:image/|\.src\s*=|getAfbeelding\s*\(|toonAfbeelding\s*\(|toonMedia\s*\(", re.I)


def tracked(root):
    raw = subprocess.check_output(["git", "ls-files", "-z", "--", "site"], cwd=root)
    return sorted(x.decode("utf-8") for x in raw.split(b"\0") if x)


def norm(base, token):
    """Normaliseer letterlijk lokaal pad; nooit externe links of escape buiten site."""
    token = html.unescape(token)
    try:
        parts = urlsplit(token)
    except ValueError:
        return None
    if parts.scheme or parts.netloc:
        return None
    p = unquote(parts.path)
    result = posixpath.normpath("site/" + p.lstrip("/") if p.startswith("/") else
                                posixpath.join(base, p))
    return result if result.startswith("site/") else None


def namespace(path):
    if path.startswith("site/examentrainer/data/afbeeldingen/"):
        return "examen"
    if path.startswith("site/img/"):
        return "gedeeld_beeld"
    if path.startswith("site/media/"):
        return "media"
    return path.split("/")[1] if "/" in path else "overig"


def metadata(root):
    out = collections.defaultdict(list)
    for bank in BANKS:
        f = root / bank
        if not f.exists():
            continue
        for item in json.loads(f.read_text(encoding="utf-8")):
            locations = [(field, item[field]) for field in ("pad", "poster")
                         if isinstance(item.get(field), str)]
            if item.get("soort") == "draaier" and isinstance(item.get("map"), str):
                locations.extend(("frame", f"{item['map']}/{i:02}.webp")
                                 for i in range(1, item["aantal"] + 1))
            for field, location in locations:
                path = norm("site", location)
                if path:
                    out[path].append({
                        "catalogus": bank, "id": item["id"], "rol": field,
                        "status": item.get("status", "onbekend"),
                        "goedkeuring": item.get("goedkeuring"),
                        "bronbestand": item.get("bronbestand"),
                        "bron_sha256": item.get("bron_sha256"),
                        "bronstatus": item.get("bronstatus", "onbekend"),
                        "bron_url": item.get("bron_url") or item.get("bronurl"),
                        "auteur": item.get("auteur") or item.get("maker"),
                        "credit": item.get("credit") or item.get("bronvermelding"),
                        "licentie": item.get("licentie"),
                        "licentiestatus": item.get("licentiestatus", "niet_vastgelegd"),
                        "gebruikt_in": item.get("gebruikt_in", []),
                        "geschikte_labs": item.get("geschikte_labs", []),
                    })
    return out


def build(root, paths):
    assets = {}
    groups = collections.defaultdict(list)
    bank = metadata(root)
    handmatig = root / "controles/afbeeldingen/register-notities.json"
    notes = json.loads(handmatig.read_text(encoding="utf-8")) if handmatig.exists() else {}
    if not isinstance(notes, dict):
        raise ValueError("register-notities.json moet een object met SHA256-sleutels zijn")
    for digest, note in notes.items():
        if not re.fullmatch(r"[a-f0-9]{64}", digest) or not isinstance(note, dict):
            raise ValueError("Ongeldige SHA256-sleutel of notitie")
    for p in paths:
        f = root / p
        if f.suffix.lower() not in EXT:
            continue
        if not f.is_file():
            raise ValueError(f"Versiebeheerd beeld ontbreekt lokaal: {p}")
        digest = hashlib.sha256(f.read_bytes()).hexdigest()
        groups[digest].append(p)
        assets[p] = {"pad": p, "namespace": namespace(p),
                     "bytes": f.stat().st_size, "sha256": digest,
                     "catalogus": bank.get(p, []), "letterlijke_verwijzingen": [], "examenverwijzingen": [],
                     "notitie": notes.get(digest), "beoordeling": "niet_beoordeeld",
                     "licentiestatus": "zie_catalogus" if p in bank else "niet_vastgelegd"}
    dynamics = []
    uncertain = []
    # Bewaar bronbestand, niet 'zeker gebruikte leerlingpagina': JS kan vanuit
    # meerdere pagina's geladen worden, en JSON kan ongebruikte metadata bevatten.
    by_name = collections.defaultdict(list)
    for p in assets:
        by_name[posixpath.basename(p)].append(p)
    for p in paths:
        if Path(p).suffix.lower() not in SOURCE or p in BANKS or not (root / p).is_file():
            continue
        source = (root / p).read_text(encoding="utf-8", errors="replace")
        if DYNAMIC_RE.search(source):
            dynamics.append(p)
        if p.startswith("site/examentrainer/data/") and p.endswith(".json"):
            data = json.loads(source)
            if isinstance(data, dict):
                exam_rows = [(q.get("id"), q.get("ex"), q) for q in data.get("vragen", [])]
                for cid, ctx in data.get("contexten", {}).items():
                    exam_rows.append((cid, None, ctx))
                for rid, ex, row in exam_rows:
                    for m in re.finditer(r"\{img:([^}]+)\}", json.dumps(row, ensure_ascii=False)):
                        literal = m.group(1).strip()
                        candidate = f"site/examentrainer/data/afbeeldingen/{ex}/{literal}"
                        matches = [candidate] if candidate in assets else [
                            a for a in by_name.get(posixpath.basename(literal), [])
                            if namespace(a) == "examen"]
                        if len(matches) == 1:
                            record = assets[matches[0]]
                            record["letterlijke_verwijzingen"].append(p)
                            ref = {"bank": p, "id": rid, "ex": ex}
                            if ref not in record["examenverwijzingen"]:
                                record["examenverwijzingen"].append(ref)
                        else:
                            uncertain.append({"bron": p, "id": rid, "literal": literal,
                                              "kandidaten": matches})
        seen = set()
        for match in IMAGE_RE.finditer(source):
            t = match.group(1)
            if t.startswith(("http:", "https:", "//", "data:")):
                continue
            bases = [posixpath.dirname(p)]
            # Examenbankpaden worden relatief aan de trainer of diens data gelezen.
            if p.startswith("site/examentrainer/"):
                bases += ["site/examentrainer", "site/examentrainer/data"]
            exact = sorted({q for b in bases if (q := norm(b, t)) in assets})
            key = (t, tuple(exact))
            if key in seen:
                continue
            seen.add(key)
            if len(exact) == 1:
                assets[exact[0]]["letterlijke_verwijzingen"].append(p)
            else:
                basename = posixpath.basename(unquote(t.split("?")[0].split("#")[0]))
                candidates = exact or by_name.get(basename, [])
                # Documenteer ook nog niet opgeloste letterlijke padkandidaten;
                # dit is geen lijst van bewezen 404's.
                uncertain.append({"bron": p, "literal": t, "kandidaten": candidates})
    for item in assets.values():
        item["letterlijke_verwijzingen"] = sorted(set(item["letterlijke_verwijzingen"]))
        if item["notitie"]:
            item["beoordeling"] = item["notitie"].get("beoordeling", "niet_beoordeeld")
            if not item["catalogus"]:
                item["licentiestatus"] = item["notitie"].get("licentiestatus", "niet_vastgelegd")
    return {"schema": 1, "bestanden": list(assets.values()),
            "byte_identiek": [v for v in groups.values() if len(v) > 1],
            "cataloguspaden_ontbreken": sorted(set(bank) - set(assets)),
            "dynamische_signalen": dynamics, "onzekere_verwijzingen": uncertain,
            "notities_zonder_actuele_hash": sorted(set(notes) - set(groups)),
            "samenvatting": {
                "bestanden_per_namespace": dict(sorted(collections.Counter(
                    a["namespace"] for a in assets.values()).items())),
                "bestanden": len(assets), "unieke_hashes": len(groups),
                "met_letterlijke_verwijzing": sum(bool(a["letterlijke_verwijzingen"]) for a in assets.values()),
                "met_catalogus": sum(bool(a["catalogus"]) for a in assets.values())
            }}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--uit", default="work/afbeeldingen/beeldregister.json")
    parser.add_argument("--check", action="store_true", help="vergelijk met lokaal eerder gegenereerd register")
    args = parser.parse_args()
    target = ROOT / args.uit
    # Geen per ongeluk publiek register of nieuwe leerlingpagina.
    if target.resolve().is_relative_to((ROOT / "site").resolve()):
        parser.error("beeldregister hoort buiten site/")
    result = build(ROOT, tracked(ROOT))
    data = json.dumps(result, ensure_ascii=False, indent=2, sort_keys=True) + "\n"
    if args.check:
        if not target.is_file() or target.read_text(encoding="utf-8") != data:
            parser.exit(1, "Register ontbreekt of is verouderd; regenereer zonder --check.\n")
    else:
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_text(data, encoding="utf-8")
    print(json.dumps(result["samenvatting"], ensure_ascii=False, sort_keys=True))


if __name__ == "__main__":
    main()
