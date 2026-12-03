"""Normalisatie van openbare catalogusmetadata. Bewaar geen sessiegegevens."""
import csv
import hashlib
import json
import re
from collections import Counter
from pathlib import Path
from urllib.parse import urlsplit

ORIGIN = "https://vo-oefenomgeving.facet.onl"
PORTAL = f"{ORIGIN}/facet-openbaar-portaal/"
RIGHTS = f"{PORTAL}veelgestelde-vragen#auteursrecht"
API = "/api/facet-service-openbaar/"
CATALOG = f"{API}examenvarianten"


def public_path(url):
    """Bewaar alleen navigatiepaden op de betreffende openbare host."""
    parts = urlsplit(url)
    if f"{parts.scheme}://{parts.netloc}" != ORIGIN:
        raise ValueError("Onverwachte host")
    if not parts.path.startswith(("/facet-openbaar-portaal/", "/facet-player-openbaar/")):
        raise ValueError("Onverwacht navigatiepad")
    return f"{ORIGIN}{parts.path}"


def normalize(rows, url, date):
    if not isinstance(rows, list) or not rows:
        raise ValueError("Catalogus is leeg of heeft een onverwachte structuur")
    results = []
    for row in rows:
        if not isinstance(row, dict):
            raise ValueError("Catalogusrecord is geen object")
        for key in ("variantId", "examenvariantnaam"):
            if not isinstance(row.get(key), str) or not row[key].strip():
                raise ValueError(f"Ongeldig catalogusveld {key}")
        for key in ("vakcode", "vakomschrijving", "leerweg", "opleidingniveau", "profiel", "examenstatus"):
            if row.get(key) is not None and not isinstance(row[key], str):
                raise ValueError(f"Ongeldig catalogusveld {key}")
        title = row["examenvariantnaam"].strip()
        year = sorted(set(re.findall(r"(?<!\d)(?:19|20)\d{2}(?!\d)", title)))
        variant = re.search(r"examenvariant\s+(\d+)", title, re.I)
        season = re.search(r"tijdvak\s+(\d+)", title, re.I)
        kind = re.search(r"opgavenset|voorbeeld\w*|examenvariant|oefen\w*|minitoets", title, re.I)
        result = {
            "bron_id": "facet:" + hashlib.sha256(row["variantId"].encode()).hexdigest(),
            "titel": title,
            "vak": (row.get("vakomschrijving") or "").strip().casefold() or None,
            "vakcode": row.get("vakcode") or None,
            "schooltype": row.get("opleidingniveau") or None,
            "niveau": (row.get("leerweg") or "").strip("[]") or None,
            "profiel": row.get("profiel") or None,
            "examenjaar": int(year[0]) if len(year) == 1 else None,
            "tijdvak": int(season[1]) if season else None,
            "variant": int(variant[1]) if variant else None,
            "examensoort": kind[0].casefold() if kind else None,
            "openbare_url": public_path(url),
            "start_url": None,
            "aantal_vragen": None,
            "aantal_onderdelen": None,
            "max_score": None,
            "hulpmiddelen": None,
            "antwoordmodel": None,
            "correctievoorschrift": None,
            "multimedia": None,
            "vraagtypen": None,
            "technische_toegang": "catalogus",
            "bronstatus": row.get("examenstatus") or None,
            "gebruiksvoorwaarden": RIGHTS,
            "inventarisatiedatum": date,
        }
        results.append(result)
    return results


def deduplicate(groups):
    unique = {}
    local_fields = {"openbare_url", "inventarisatiedatum"}
    for rows in groups:
        for row in rows:
            prior = unique.setdefault(row["bron_id"], row)
            if any(row[key] != prior[key] for key in row.keys() - local_fields):
                raise ValueError("Conflicterende metadata voor hetzelfde bron-ID")
    return sorted(unique.values(), key=lambda row: (
        row["niveau"] or "", row["vak"] or "", row["examenjaar"] or 0, row["titel"], row["bron_id"]
    ))


def write_json(path, value):
    path = Path(path)
    path.parent.mkdir(parents=True, exist_ok=True)
    temporary = path.with_suffix(path.suffix + ".tmp")
    temporary.write_text(json.dumps(value, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    temporary.replace(path)


def read_json(path):
    return json.loads(Path(path).read_text(encoding="utf-8"))


def export_catalog(directory, rows):
    directory = Path(directory)
    if not rows:
        raise ValueError("Geen catalogusrecords voor export")
    write_json(directory / "examens.json", rows)
    with (directory / "examens.csv").open("w", encoding="utf-8", newline="") as stream:
        writer = csv.DictWriter(stream, fieldnames=rows[0].keys(), lineterminator="\n")
        writer.writeheader()
        for row in rows:
            writer.writerow({key: json.dumps(val, ensure_ascii=False) if isinstance(val, list) else val
                             for key, val in row.items()})
    counts = Counter((row["niveau"] or row["schooltype"], row["vak"]) for row in rows)
    years = sorted({row["examenjaar"] for row in rows if row["examenjaar"]})
    dates = ", ".join(sorted({row["inventarisatiedatum"] for row in rows}))
    text = [
        "# Openbare Facet-catalogus", "",
        f"{len(rows)} unieke catalogusvermeldingen. Inventarisatiedatum {dates}.",
        f"Jaren zichtbaar in de titels: {', '.join(map(str, years))}.", "",
        "Titels, vakken, opleiding, leerweg, profiel en status komen uit het portaal.",
        "Jaar, tijdvak, variant en examensoort zijn afgeleid uit de titel, voor zover expliciet genoemd.",
        "Bij proefstarts kunnen jaar, vraagomvang, onderdeeltelling, score en mediavlag rechtstreeks uit examenmetadata komen.",
        "Een leeg CSV-veld of JSON-waarde `null` betekent onbekend.",
        "De technische status beschrijft de waarneming. De bron-ID is een hash van de catalogus-ID.",
        "De catalogus bevat ook sets en voorbeelden. Het totaal telt dus catalogusvermeldingen.", "",
        "| Niveau | Vak | Aantal |", "| --- | --- | ---: |",
    ]
    text.extend(f"| {level} | {subject} | {count} |"
                for (level, subject), count in sorted(counts.items(), key=lambda entry: tuple(part or "" for part in entry[0])))
    text += ["", "## Examens per leerweg", "", "| Titel | Niveau | Jaar |", "| --- | --- | ---: |"]
    for row in rows:
        title = row["titel"].replace("|", "&#124;").replace("\n", " ")
        text.append(f"| [{title}]({row['openbare_url']}) | {row['niveau'] or row['schooltype'] or '—'} | {row['examenjaar'] or '—'} |")
    (directory / "examens.md").write_text("\n".join(text) + "\n", encoding="utf-8")
