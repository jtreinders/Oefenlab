"""Maak leesweergaven van de handmatig beoordeelde ontwerp-JSON; geen productbank."""
from pathlib import Path
import csv
import hashlib
import json

HERE = Path(__file__).resolve().parent


def read(name):
    return json.loads((HERE / name).read_text(encoding="utf-8-sig"))


def cell(value):
    return str(value).replace("|", "\\|").replace("\n", " ")


def make():
    skills = read("vaardigheden.json")["skills"]
    profiles = read("plaatsingsprofielen.json")["profiles"]
    families = read("generatorfamilies.json")["families"]
    sources = read("bronnen.json")
    header = ["id", "label", "domain", "description", "placement_profile", "introduce", "consolidate", "revisit", "routes", "prerequisites", "source_anchors", "task_types", "family_ids", "legacy_ids", "status", "example"]
    with (HERE / "vaardigheden.csv").open("w", newline="", encoding="utf-8") as handle:
        writer = csv.DictWriter(handle, fieldnames=header)
        writer.writeheader()
        for s in skills:
            p = profiles[s["placementProfile"]]
            writer.writerow(dict(id=s["id"], label=s["label"], domain=s["domain"], description=s["description"], placement_profile=s["placementProfile"], introduce=";".join(p["introduce"]), consolidate=";".join(p["consolidate"]), revisit=";".join(p["revisit"]), routes=";".join(p["routes"]), prerequisites=";".join(e["kind"] + ":" + e["skillId"] for e in s["prerequisites"]), source_anchors=";".join(e["anchorId"] for e in s["sourceLinks"]), task_types=";".join(s["taskTypes"]), family_ids=";".join(s["proposedFamilyIds"]), legacy_ids=";".join(s["legacySkillIds"]), status=s["status"], example=s["example"]))

    lines = ["# Volledige ontwerpmatrix", "", "Gegenereerde leesweergave van [vaardigheden.json](vaardigheden.json). Alle centrale records, bronkoppelingen en jaarplaatsingen zijn **voorlopige eigen uitwerkingen**. De JSON en [CSV](vaardigheden.csv) bevatten ook alle voorbeelden, bewijsbeperkingen en kandidaat-antwoordtypen. De huidige productie-IDs staan apart in [bestaande-koppelingen.json](bestaande-koppelingen.json).", "", "N = noodzakelijke taakgebonden voorkennis, S = ondersteunend, D = diagnostisch. De exacte voorwaarden staan in JSON. Een lege cel betekent geen vooraf vastgelegde aparte bankvoorwaarde, geen bewezen afwezigheid van voorkennis.", "", "## Lees de plaatsingsprofielen als voorstel", "", "| Profiel | Eerste aanbod | Consolidatie | Latere herhaling/herstel | Leerwegen |", "|---|---|---|---|---|"]
    for key, p in profiles.items():
        lines.append("| " + " | ".join(map(cell, [key, ", ".join(p["introduce"]), ", ".join(p["consolidate"]), ", ".join(p["revisit"]), "/".join(p["routes"])])) + " |")
    for domain in ["Getallen", "Verhoudingen", "Meten en meetkunde", "Verbanden"]:
        lines += ["", "## " + domain, "", "| Stabiele ontwerp-ID en afbakening | Opgavensoorten | Jaarprofiel | Voorkennis | Familiekandidaat / lokale koppeling | Bronankers (voorlopige inhoudsrelatie) |", "|---|---|---|---|---|---|"]
        for s in [s for s in skills if s["domain"] == domain]:
            deps = "; ".join({"necessary": "N", "supporting": "S", "diagnostic": "D"}[e["kind"]] + ":" + e["skillId"] for e in s["prerequisites"])
            values = [s["id"] + " — **" + s["label"] + "**<br>" + s["description"], "; ".join(s["taskTypes"]), s["placementProfile"], deps, ", ".join(s["proposedFamilyIds"]) + " / " + ", ".join(s["legacySkillIds"]), ", ".join(e["anchorId"] for e in s["sourceLinks"])]
            lines.append("| " + " | ".join(map(cell, values)) + " |")
    (HERE / "matrix.md").write_text("\n".join(lines) + "\n", encoding="utf-8")

    lines = ["# Voorgestelde generatorfamilies", "", "Eigen catalogus, geen teruggevonden lijst van 35. Een kandidaatbinding bewijst gedeeltelijk inhoudelijk hergebruik; zij activeert geen nieuwe vaardigheid of corrector. Ook met bestaande antwoordtypen kunnen nieuwe tekenmodellen of tekstalternatieven nodig zijn.", "", "| ID | Familie / domein | Kernvarianten | Bestaande lokale routes als kandidaat | Antwoordtypen (kandidaten) | Presentatiebeoordeling nodig |", "|---|---|---|---|---|---|"]
    for f in families:
        lines.append("| " + " | ".join(map(cell, [f["id"], f["label"] + " / " + f["domain"], "; ".join(f["structuralVariants"]), ", ".join(f["runtimeBindings"]) or "geen", ", ".join(f["answerKinds"]), "ja" if f["newPresentationReviewRequired"] else "per concrete taak toetsen"])) + " |")
    (HERE / "families.md").write_text("\n".join(lines) + "\n", encoding="utf-8")

    lines = ["# Bronregister en controleerbare ankers", "", "Bron bevestigd betekent dat document/sectie bestaat. De relatie tussen een eigen kleine vaardigheid en dat bredere doel blijft voorlopig; dit is geen officiële doelcodebank van Oefenlab.", ""]
    for s in sources["sources"]:
        title = "[" + s["title"] + "](" + s["url"] + ")" if s["url"] else s["title"]
        lines += ["## " + s["id"], "", title + " — " + s["version"] + ".", "", "Type: `" + s["kind"] + "`. Vindplaats: " + s["locator"] + ". " + s["note"], ""]
    lines += ["## Ankers", "", "| Bronanker | Onderwerp (korte eigen aanduiding) | Bron | Vindplaats |", "|---|---|---|---|"]
    for a in sources["anchors"]:
        lines.append("| " + " | ".join(map(cell, [a["id"], a["label"], a["sourceId"], a["locator"]])) + " |")
    (HERE / "bronnen.md").write_text("\n".join(lines) + "\n", encoding="utf-8")

    data = read("dekking.json")
    lines = ["# Kaderdekking en procesbewijs", "", "Dit is een zoek-/reviewmatrix, geen volledigheidsverklaring of bewijs van leerlingbeheersing. De vier projectdomeinen krijgen aanvullende domeinoverstijgende facetten; een schoolopdracht of attitude wordt geen automatisch beloonbare rekensom.", "", "| Facet | Bronankers | Voorbeeldvaardigheden | Nog nodig |", "|---|---|---|---|"]
    for f in data["facets"]:
        lines.append("| " + " | ".join(map(cell, [f["id"], ", ".join(f["anchorIds"]), ", ".join(f["exampleSkillIds"]), f["evidenceRequirement"]])) + " |")
    lines += ["", "## Alle geïnventariseerde officiële ankers", "", "| Anker | Kandidaatvaardigheden | Facetten | Status |", "|---|---|---|---|"]
    for c in data["coverage"]:
        lines.append("| " + " | ".join(map(cell, [c["anchorId"], ", ".join(c["candidateSkillIds"]), ", ".join(c["facetIds"]), c["status"]])) + " |")
    (HERE / "dekking.md").write_text("\n".join(lines) + "\n", encoding="utf-8")

    manifest = read("manifest.json")
    manifest["files"] = [dict(path=p.name, sha256Utf8Lf=hashlib.sha256(p.read_text(encoding="utf-8-sig").encode("utf-8")).hexdigest()) for p in sorted(HERE.glob("*.json")) if p.name != "manifest.json"]
    (HERE / "manifest.json").write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


if __name__ == "__main__":
    make()
    print("CSV, vier leesweergaven en controlehashes bijgewerkt; centrale definities niet aangemaakt of gewijzigd.")
