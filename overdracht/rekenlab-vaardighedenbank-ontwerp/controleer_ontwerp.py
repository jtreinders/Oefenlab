"""Controleer ontwerpdata zonder die te importeren in Rekenlab of Rekenhuis.

Python 3 volstaat voor relaties, CSV, hashes, tellingen en runtime-ID-snapshot.
Met jsonschema geïnstalleerd wordt bovendien Draft 2020-12 toegepast.
"""
from pathlib import Path
import collections
import csv
import hashlib
import json
import re

HERE = Path(__file__).resolve().parent


def require(condition, message):
    if not condition:
        raise ValueError(message)


def check(folder=HERE, check_hashes=True):
    def read(name):
        return json.loads((folder / name).read_text(encoding="utf-8-sig"))

    data = read("vaardigheden.json")
    skills = data["skills"]
    families = read("generatorfamilies.json")["families"]
    refs = read("bronnen.json")
    profiles = read("plaatsingsprofielen.json")["profiles"]
    bindings = read("bestaande-koppelingen.json")["bindings"]
    manifest = read("manifest.json")
    coverage = read("dekking.json")
    for name, rows in [("vaardigheden", skills), ("families", families), ("bronnen", refs["sources"]), ("ankers", refs["anchors"]), ("facetten", coverage["facets"])]:
        require(len(rows) == len({r["id"] for r in rows}), "Dubbele ID in " + name)
    require(len(skills) == len({s["label"].casefold() for s in skills}), "Dubbel vaardigheidslabel")
    by_id = {s["id"]: s for s in skills}
    family_by_id = {f["id"]: f for f in families}
    anchors = {a["id"]: a for a in refs["anchors"]}
    source_ids = {s["id"] for s in refs["sources"]}
    for a in anchors.values():
        require(a["sourceId"] in source_ids and a["locator"], "Onbekende bron/lege vindplaats: " + a["id"])
    for s in skills:
        sid = s["id"]
        require(re.fullmatch(r"rk\.[gvmb]\.\d{3}", sid), "Ongeldige ontwerp-ID: " + sid)
        require(s["status"] == "proposed" and s["runtimeStatus"] == "not_activated", "Onbedoelde activatie: " + sid)
        require(s["placementStatus"] == "provisional" and s["placementProfile"] in profiles, "Ongeldige jaarplaatsing: " + sid)
        require(s["sourceLinks"] and s["description"] and s["example"] and s["taskTypes"], "Onvolledig record: " + sid)
        for link in s["sourceLinks"]:
            require(link["anchorId"] in anchors and link["status"] == "provisional", "Onbevestigde bron als norm/ontbrekende bron: " + sid)
        require(len(s["prerequisites"]) == len({(e["skillId"], e["kind"]) for e in s["prerequisites"]}), "Dubbele edge: " + sid)
        for edge in s["prerequisites"]:
            require(edge["skillId"] in by_id and edge["skillId"] != sid, "Ongeldige voorvaardigheid: " + sid)
            require(edge["kind"] in ["necessary", "supporting", "diagnostic"] and edge["condition"] and edge["status"] == "provisional", "Ongetypeerde edge: " + sid)
        for fid in s["proposedFamilyIds"]:
            require(fid in family_by_id and sid in family_by_id[fid]["skillIds"], "Niet-wederkerige familiekoppeling: " + sid)
    active, visited = set(), set()

    def visit(sid):
        require(sid not in active, "Cyclus in noodzakelijke voorkennis: " + sid)
        if sid in visited:
            return
        active.add(sid)
        for edge in by_id[sid]["prerequisites"]:
            if edge["kind"] == "necessary":
                visit(edge["skillId"])
        active.remove(sid)
        visited.add(sid)

    for sid in by_id:
        visit(sid)
    allowed_years = {"po5", "po6", "po7", "po8", "vo1", "vo2", "vo3", "vo4"}
    for key, p in profiles.items():
        years = p["introduce"] + p["consolidate"] + p["revisit"]
        require(len(years) == len(set(years)) and set(years) <= allowed_years, "Onjuiste jaarcodes: " + key)
        require(set(p["routes"]) <= {"bb", "kb", "gl", "tl"} and p["note"], "Onjuiste leerweg: " + key)
    lids = {b["localSkillId"] for b in bindings}
    require(len(bindings) == len(lids) == 20, "Niet exact twintig unieke lokale koppelingen")
    for b in bindings:
        require(b["preserveLocalId"] and b["evidenceTransferPolicy"] == "none", "Onbedoelde migratie: " + b["localSkillId"])
        for link in b["centralLinks"]:
            require(link["skillId"] in by_id and link["status"] == "provisional" and link["relation"] == "partial_overlap", "Onjuiste legacyclaim")
            require(b["localSkillId"] in by_id[link["skillId"]]["legacySkillIds"], "Ontbrekende terugverwijzing")
    for s in skills:
        for lid in s["legacySkillIds"]:
            require(any(b["localSkillId"] == lid and any(l["skillId"] == s["id"] for l in b["centralLinks"]) for b in bindings), "Onjuiste lokale terugverwijzing")
    for f in families:
        require(f["status"] == "proposed" and f["skillIds"], "Lege/actieve familie: " + f["id"])
        for sid in f["skillIds"]:
            require(sid in by_id and f["id"] in by_id[sid]["proposedFamilyIds"], "Onbekende familiedoelvaardigheid")
        require(set(f["runtimeBindings"]) <= lids, "Onbekende lokale familiebron")
    facets = {f["id"] for f in coverage["facets"]}
    for f in coverage["facets"]:
        require(set(f["anchorIds"]) <= set(anchors) and set(f["exampleSkillIds"]) <= set(by_id), "Onjuist facet")
    for c in coverage["coverage"]:
        require(c["anchorId"] in anchors and set(c["candidateSkillIds"]) <= set(by_id) and set(c["facetIds"]) <= facets, "Onjuiste kaderdekking")
        require(c["candidateSkillIds"] or c["facetIds"], "Onzichtbaar dekkingsgat: " + c["anchorId"])
    with (folder / "vaardigheden.csv").open(encoding="utf-8-sig", newline="") as handle:
        rows = list(csv.DictReader(handle))
    require(len(rows) == len(skills) and {r["id"] for r in rows} == set(by_id), "CSV wijkt af in IDs/telling")
    for row in rows:
        s = by_id[row["id"]]
        p = profiles[s["placementProfile"]]
        expected = dict(id=s["id"], label=s["label"], domain=s["domain"], description=s["description"], placement_profile=s["placementProfile"], introduce=";".join(p["introduce"]), consolidate=";".join(p["consolidate"]), revisit=";".join(p["revisit"]), routes=";".join(p["routes"]), prerequisites=";".join(e["kind"]+":"+e["skillId"] for e in s["prerequisites"]), source_anchors=";".join(l["anchorId"] for l in s["sourceLinks"]), task_types=";".join(s["taskTypes"]), family_ids=";".join(s["proposedFamilyIds"]), legacy_ids=";".join(s["legacySkillIds"]), status=s["status"], example=s["example"])
        require(row == expected, "CSV-inhoud wijkt af: " + row["id"])
    require(manifest["newCounts"]["skills"] == len(skills) and manifest["newCounts"]["domains"] == dict(collections.Counter(s["domain"] for s in skills)), "Onjuiste vaardigheidstelling")
    require(manifest["newCounts"]["families"] == len(families) and manifest["newCounts"]["familyDomains"] == dict(collections.Counter(f["domain"] for f in families)), "Onjuiste familietelling")
    if check_hashes:
        require({r["path"] for r in manifest["files"]} == {p.name for p in folder.glob("*.json") if p.name != "manifest.json"}, "Onvolledig manifest")
        for item in manifest["files"]:
            digest = hashlib.sha256((folder / item["path"]).read_text(encoding="utf-8-sig").encode("utf-8")).hexdigest()
            require(digest == item["sha256Utf8Lf"], "Inhoud veranderd zonder bijgewerkt manifest: " + item["path"])
    # Runtime-definities worden alleen gelezen. De voorgestelde bank is niet geïmporteerd.
    runtime = HERE.parents[1] / "site/wiskunde/rekenlab/skills.mjs"
    content = runtime.read_text(encoding="utf-8-sig")
    require(hashlib.sha256(content.encode("utf-8")).hexdigest() == manifest["localDefinitionSha256Utf8Lf"], "Lokale definities veranderd; audit opnieuw nodig")
    actual = dict(re.findall(r"\['([^']+)','[ABC]','([^']+)'", content))
    require(set(actual) == lids and all(actual[b["localSkillId"]] == b["localLabel"] for b in bindings), "Lokale IDs/labels wijken af van code")
    schema_status = "niet uitgevoerd (optioneel pakket jsonschema ontbreekt)"
    try:
        from jsonschema import Draft202012Validator
    except ImportError:
        pass
    else:
        schema = read("vaardigheden.schema.json")
        Draft202012Validator.check_schema(schema)
        Draft202012Validator(schema).validate(data)
        schema_status = "Draft 2020-12 geslaagd"
    result = dict(skills=len(skills), families=len(families), domains=manifest["newCounts"]["domains"], prerequisites=sum(len(s["prerequisites"]) for s in skills), sourceLinks=sum(len(s["sourceLinks"]) for s in skills), sourceAnchors=len(anchors), legacyBindings=len(bindings), csvCells=len(rows)*len(rows[0]), schema=schema_status)
    return result


if __name__ == "__main__":
    print(json.dumps(check(), ensure_ascii=False, indent=2))
