"""Integriteit en rekenvoorbeelden van uitsluitend fase-38-documentatie.

Geen generator, leerlingdata, productimport of didactische certificering.
"""
from pathlib import Path
import collections
import csv
import hashlib
import json
import re

HERE = Path(__file__).resolve().parent
BASE = HERE.parent / "rekenlab-vaardighedenbank-ontwerp"


def require(condition, message):
    if not condition:
        raise ValueError(message)


def check(folder=HERE):
    def read(name):
        return json.loads((folder / name).read_text(encoding="utf-8-sig"))
    original = json.loads((BASE / "vaardigheden.json").read_text(encoding="utf-8-sig"))["skills"]
    originals = {s["id"]: s for s in original}
    families = json.loads((BASE / "generatorfamilies.json").read_text(encoding="utf-8-sig"))["families"]
    audit = read("beoordelingen.json")
    require(len(audit["skills"]) == 162 and {s["id"] for s in audit["skills"]} == set(originals), "Audit mist skills of bevat dubbele/nieuwe IDs")
    require(len(audit["families"]) == 44 and {f["id"] for f in audit["families"]} == {f["id"] for f in families}, "Audit mist families")
    require(audit["baselineSkillSha256"] == hashlib.sha256((BASE / "vaardigheden.json").read_text(encoding="utf-8-sig").encode("utf-8")).hexdigest(), "Onderzochte vaardigheidsinhoud is gewijzigd")
    sources = json.loads((BASE / "bronnen.json").read_text(encoding="utf-8-sig"))
    anchor_ids = {a["id"] for a in sources["anchors"]}
    for row in audit["skills"]:
        require(row["label"] == originals[row["id"]]["label"], "Ander vaardigheidslabel")
        require(set(row["overlapWith"]) <= set(originals), "Onbekende overlap-ID")
        require(set(row["sourceAnchors"]) <= anchor_ids, "Onbekend bronanker")
        require(set(row["findingIds"]) <= set(audit["findings"]), "Onbekende bevinding")
        for key in ["measurability", "prerequisiteAssessment", "placementAssessment", "routeAssessment", "sourceAssessment", "digitalEvidence", "conclusion"]:
            require(bool(row[key]), "Ontbrekend beoordelingscriterium: " + row["id"])
    family_ids = {f["id"] for f in families}
    for row in audit["families"]:
        require(set(row["overlapWith"]) <= family_ids and row["scopeAssessment"] and row["limitation"], "Onvolledige familiebeoordeling")
    with (folder / "vaardighedenbeoordeling.csv").open(encoding="utf-8-sig", newline="") as handle:
        csv_rows = list(csv.DictReader(handle))
    require(len(csv_rows) == 162, "CSV heeft niet 162 rijen")
    by_id = {s["id"]: s for s in audit["skills"]}
    for row in csv_rows:
        source = by_id[row["id"]]
        for key, value in row.items():
            expected = ";".join(source[key]) if isinstance(source[key], list) else source[key]
            require(value == expected, "CSV wijkt inhoudelijk af: " + row["id"])
    crosswalk = read("bestaande-twintig.json")
    old = json.loads((BASE / "bestaande-koppelingen.json").read_text(encoding="utf-8-sig"))["bindings"]
    require(len(crosswalk["rows"]) == 20 and {r["localSkillId"] for r in crosswalk["rows"]} == {b["localSkillId"] for b in old}, "Twintig bestaande IDs niet behouden")
    for row in crosswalk["rows"]:
        for link in row["checkedCentralLinks"]:
            require(link["centralSkillId"] in originals and link["centralMappingStatus"] == "voorlopig_nog_te_valideren" and link["evidenceTransferPolicy"] == "none", "Onbedoelde bevestiging/migratie")
    spec = read("bouwronde1-specificatie.json")
    require(spec["baselineCommit"] == audit["baselineCommit"], "Twee verschillende auditbases")
    require(set(spec["existingDesignGenerators"]["skillIds"]) == {"rk.g.002", "rk.g.003", "rk.g.004", "rk.g.005", "rk.g.006"} and not spec["existingDesignGenerators"]["runtimeActive"], "Recente broncode verkeerd geïnventariseerd")
    require(len(spec["skills"]) == 9 and len(spec["recommendedFirstRuntimeIds"]) == 6 and len(spec["laterPreparedIds"]) == 3, "Onjuiste subrondes")
    require(set(spec["recommendedFirstRuntimeIds"]).isdisjoint(spec["laterPreparedIds"]), "Dubbele runtimevoordracht")
    for row in spec["skills"]:
        sid = row["centralSkillId"]
        require(sid in originals and row["proposedRuntimeId"] == sid and row["status"] == "voorstel_niet_geactiveerd", "Nieuwe/actieve of hernummerde skill in plan")
        require([t["tier"] for t in row["tiers"]] == [1, 2, 3, 4, 5], "Ontbrekende/onjuist genummerde tiers")
        keys = row["evidence"]["allowedCoverageKeys"]
        require(len(keys) == len(set(keys)) == row["evidence"]["minStructures"] and row["evidence"]["requiredAllKeys"], "Telcriterium dekt niet de volledige gesloten keyset")
        for tier in row["tiers"]:
            require(set(tier["allowedCoverageKeys"]) <= set(keys), "Onbekende tierstructuur")
            if tier["tier"] >= 3:
                require(set(tier["allowedCoverageKeys"]) == set(keys), "Bewijsstructuren onbereikbaar vanaf tier 3")
        require(len(row["variants"]) == 2 and row["tests"] and row["answerControl"] and row["errorPatterns"], "Onvolledige implementatiespecificatie")
    # Onafhankelijke reken-/notatievoorbeelden, niet dezelfde toekomstige generator.
    def rounded(n, k):
        return str((n + k // 2) // k * k)
    answers = {
        "rk.g.003": [str(7 * 10), ";".join(map(str, [4 * 100, 0 * 10, 7])), str(3 * 100 + 12 * 10 + 7)],
        "rk.g.004": ["<" if 909 < 990 else ">", ";".join(map(str, sorted([1009, 1090, 1000])))],
        "rk.g.006": [rounded(1499, 1000), rounded(850, 100), rounded(999500, 1000)],
        "rk.g.007": [str(8 + 7), str(15 - 8), str(0 - 0)],
        "rk.g.008": [str(299 + 6), str(82 - 37), str(1005 + 90)],
        "rk.g.009": [str(400 - 27), str(37 + 45), str(82 - 45)],
        "rk.g.001": [str(len([])), str(2 * 10 + 4)],
        "rk.g.005": [str(20 + 3 * 5), str((60 - 20) // 8)],
    }
    examples = 0
    for row in spec["skills"]:
        if row["centralSkillId"] in answers:
            require([e["expected"] for e in row["acceptanceExamples"]] == answers[row["centralSkillId"]], "Rekenvoorbeeld klopt niet: " + row["centralSkillId"])
            examples += len(answers[row["centralSkillId"]])
    # Getalnaamvoorbeelden zijn redactionele referenties, geen gevalideerde woordgenerator.
    for file in [*folder.glob("*.md"), HERE.parent / "rekenlab-fase38-beoordeling.md"]:
        for target in re.findall(r"\]\(([^)]+)\)", file.read_text(encoding="utf-8-sig")):
            if "://" not in target:
                require((file.parent / target.split("#")[0]).exists(), "Gebroken link: " + target)
    return dict(skills=162, families=44, legacyRows=20, preparedSkills=9, tiers=45, numericExamples=examples, wordExamplesEditorial=2, criteriaPerSkill=7, conclusions=dict(collections.Counter(r["conclusion"] for r in audit["skills"])))


if __name__ == "__main__":
    print(json.dumps(check(), ensure_ascii=False, indent=2))
