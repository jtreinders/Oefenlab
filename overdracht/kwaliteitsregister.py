"""Maak het leesbare auditregister uit de JSON-bron en controleer de inventaris."""
import argparse
from collections import Counter
import json
from pathlib import Path
import subprocess
from urllib.parse import quote, urlsplit

MAP = Path(__file__).resolve().parent
ROOT = MAP.parent
LABELS = {
    "ontwikkeling": "In ontwikkeling",
    "proefversie": "Proefversie",
    "beta": "Bèta",
    "zonder_label": "Zonder kwaliteitslabel",
    "buiten_catalogus": "Buiten catalogus",
}
UITLEG = {
    "gecontroleerd": "Gecontroleerd",
    "ontwikkeling": "In ontwikkeling",
    "nog_te_beoordelen": "Nog te beoordelen",
}
LABSTATUS = tuple(LABELS)[:4]
SCORES = {"Voldoende", "Deels voldoende", "Onvoldoende", "Niet beoordeeld", "Niet van toepassing"}


def status(record, sleutel):
    woorden = UITLEG if record["statusstelsel"] == "uitleg" else LABELS
    return woorden[record[sleutel]]


def cel(tekst):
    return str(tekst).replace("|", r"\|").replace("\n", " ")


def tabel(koppen, rijen):
    regels = ["| " + " | ".join(koppen) + " |", "| " + " | ".join(["---"] * len(koppen)) + " |"]
    regels.extend("| " + " | ".join(map(cel, rij)) + " |" for rij in rijen)
    return "\n".join(regels)


def link(record):
    pad = quote(record["bestandspad"], safe="/?=&%#")
    return f'[{record["naam"]}](../{pad})'


def overzicht(records):
    return tabel(
        ["Vak", "Onderdeel", "Huidige status", "Adviesstatus", "Onderbouwing", "Prioriteit", "Vervolgactie"],
        (
            (r["vak"], link(r), status(r, "huidige_status"), status(r, "aanbevolen_status"),
             r["onderbouwing"], r["prioriteit"] or "—", r["eerstvolgende_actie"])
            for r in records
        ),
    )


def opsomming(records):
    return "\n".join(f'- {link(r)} · {r["vak"]}' for r in records) or "Geen onderdelen."


def maak_markdown(data):
    records = data["onderdelen"]
    catalogus = [r for r in records if r["catalogus"]]
    extra = [r for r in records if r["statusstelsel"] == "lab" and not r["catalogus"]]
    uitleg = [r for r in records if r["statusstelsel"] == "uitleg"]
    huidig = Counter(r["huidige_status"] for r in catalogus)
    advies = Counter(r["aanbevolen_status"] for r in catalogus)
    extra_advies = Counter(r["aanbevolen_status"] for r in extra)
    wijzigingen = [r for r in catalogus if r["huidige_status"] != r["aanbevolen_status"]]
    afwaardering = [r for r in wijzigingen if LABSTATUS.index(r["aanbevolen_status"]) < LABSTATUS.index(r["huidige_status"])]
    onzeker = [r for r in records if r["ontbrekende_controles"]]
    secties = [
        "# Kwaliteitsregister Oefenlab",
        f'Beoordeling {data["datum"]} op main [{data["commit"][:12]}](https://github.com/jtreinders/Oefenlab/commit/{data["commit"]}).',
        "Gegenereerd uit [kwaliteitsregister.json](kwaliteitsregister.json). De JSON bevat per onderdeel alle aspectbeoordelingen, bevindingen, bewijsverwijzingen, praktijkvalidatie en het vrijgaveadvies. Zie de [statusafspraken](KWALITEITSSTATUS-ONDERDELEN.md).",
        f'## Inventaris en statusverdeling\n\n**{len(records)} registerregels**. Daarvan zijn {len(catalogus)} catalogusvermeldingen, {len(extra)} aanvullende functionele onderdelen en {len(uitleg)} uitleg- en informatiepagina’s of uitlegdelen. Een geïntegreerd uitlegdeel deelt de leerlingroute van het hoofdonderdeel.',
        tabel(["Labstatus", "Catalogus huidig", "Catalogus advies", "Buiten catalogus advies"],
              [(LABELS[k], huidig[k], advies[k], extra_advies[k]) for k in LABSTATUS]),
        tabel(["Uitlegstatus", "Huidig", "Advies"],
              [(UITLEG[k], sum(r["huidige_status"] == k for r in uitleg),
                sum(r["aanbevolen_status"] == k for r in uitleg)) for k in UITLEG]),
        tabel(["Type onderdeel", "Aantal"], sorted(Counter(r["type"] for r in records).items())),
        "### Afbakening\n\n" + "\n".join(f"- {s}" for s in data["afbakening"]),
        "## Verschillen in de catalogus\n\n" + f"{len(wijzigingen)} statusadviezen verschillen van het huidige label.\n\n" + overzicht(wijzigingen),
        "### Huidige status hoger dan het advies\n\nEen lagere aanbeveling kan volgen uit onvoldoende actueel bewijs. De onderbouwing vermeldt vastgestelde tekortkomingen en specifieke bewijsgaten.\n\n" + opsomming(afwaardering),
        "## Overzichten per aanbevolen labstatus",
    ]
    for k in reversed(LABSTATUS):
        secties.append(f"### {LABELS[k]}\n\n" + opsomming([r for r in catalogus + extra if r["aanbevolen_status"] == k]))
    secties.extend([
        "## Dichtst bij een hogere status\n\n" + overzicht([r for r in catalogus + extra if r["korte_vervolgroute"]]),
        "## Onvoldoende bewijs\n\n"
        f"Bij {len(onzeker)} regels ontbreekt minstens één inhoudelijke of technische controle. Praktijkvalidatie heeft een apart veld.\n\n" +
        tabel(["Onderdeel", "Ontbrekende controles"], [(link(r), " · ".join(r["ontbrekende_controles"])) for r in onzeker]),
        "## Kwaliteitsproblemen en geprioriteerd vervolg\n\n" + "\n".join(f"- {s}" for s in data["vervolgplan"]),
        "## Controles en resterende onzekerheden",
        tabel(["Herkomst", "Controle", "Resultaat en reikwijdte", "Bron"],
              [(e["herkomst"], e["naam"], e["resultaat"], e["bron"]) for e in data["bewijsregister"].values()]),
        "\n".join(f"- {s}" for s in data["onzekerheden"]),
        "## Openstaand parallel werk\n\n" + tabel(["GitHub", "Titel", "Duiding"],
              [(f'[{e["nummer"]}]({e["url"]})', e["titel"], e["duiding"]) for e in data["parallel_werk"]]),
        "## Alle afzonderlijke onderdelen",
        "### Catalogus\n\n" + overzicht(catalogus),
        "### Functionele onderdelen buiten de catalogus\n\n" + overzicht(extra),
        "### Zelfstandige en geïntegreerde uitleg\n\n" + overzicht(uitleg),
    ])
    return "\n\n".join(secties) + "\n"


def controleer(data):
    records = data["onderdelen"]
    meldingen = []
    ids = Counter(r["id"] for r in records)
    for id_, aantal in ids.items():
        if aantal > 1:
            meldingen.append(f"Dubbel register-ID {id_}")
    for r in records:
        pad = ROOT / urlsplit(r["bestandspad"]).path
        waarden = set(r["aspecten"].values())
        stelsel = r["statusstelsel"]
        toegestaan = set(UITLEG if stelsel == "uitleg" else LABSTATUS)
        huidig_toegestaan = toegestaan | ({"buiten_catalogus"} if stelsel == "lab" and not r["catalogus"] else set())
        if not pad.exists():
            meldingen.append(f'{r["id"]}: pad bestaat niet: {pad.relative_to(ROOT)}')
        if stelsel not in {"lab", "uitleg"} or r["huidige_status"] not in huidig_toegestaan or r["aanbevolen_status"] not in toegestaan:
            meldingen.append(f'{r["id"]}: onbekende of ongeldige status')
        if set(r["aspecten"]) != set(data["aspecten"]) or waarden - SCORES:
            meldingen.append(f'{r["id"]}: ongeldige aspectbeoordeling')
        links = r["gerelateerde_onderdelen"]
        if set(links) - ids.keys() or set(r["testbewijs"]) - data["bewijsregister"].keys():
            meldingen.append(f'{r["id"]}: onbekende onderdeel- of bewijsverwijzing')
    js = "global.window={};require(process.argv[1]);console.log(JSON.stringify(window.ONDERDELEN))"
    catalogus = json.loads(subprocess.check_output(["node", "-e", js, str(ROOT / "site/onderdelen.js")], text=True))
    verwacht = Counter()
    for onderdeel in catalogus:
        titel = onderdeel["titel"]
        waarde = onderdeel.get("kwaliteitsstatus")
        if "kwaliteitsstatus" not in onderdeel:
            waarde = "zonder_label"
        elif waarde not in LABSTATUS[:3]:
            meldingen.append(f"{titel}: onbekende cataloguswaarde {waarde!r}")
            continue
        verwacht[onderdeel["vak"], titel, "site/" + onderdeel["bestand"], waarde] += 1
    werkelijk = Counter(
        (r["vak_id"], r["naam"], r["bestandspad"], r["huidige_status"]) for r in records if r["catalogus"]
    )
    for rij in (verwacht - werkelijk).elements():
        meldingen.append(f"Ontbrekende of verouderde catalogusvermelding: {rij}")
    for rij in (werkelijk - verwacht).elements():
        meldingen.append(f"Registervermelding wijkt af van catalogus: {rij}")
    for pad, route in data["html_inventaris"].items():
        if not (ROOT / pad).is_file():
            meldingen.append(f"Geïnventariseerde HTML-route ontbreekt: {pad}")
        if set(route["onderdelen"]) - ids.keys():
            meldingen.append(f"{pad}: onbekende registerverwijzing")
        if not route["onderdelen"] and route["soort"] != "Compatibiliteitsroute":
            meldingen.append(f"{pad}: ontbrekende registervermelding")
    for pad in sorted((ROOT / "site").rglob("*.html")):
        lokaal = pad.relative_to(ROOT).as_posix()
        if lokaal not in data["html_inventaris"]:
            meldingen.append(f"HTML-route nog te inventariseren: {lokaal}")
    return meldingen


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--controle", action="store_true", help="Signaleer verschillen zonder bestanden te schrijven.")
    args = parser.parse_args()
    data = json.loads((MAP / "kwaliteitsregister.json").read_text(encoding="utf-8"))
    meldingen = controleer(data)
    if meldingen:
        parser.exit(1, "\n".join(meldingen) + "\n")
    markdown = maak_markdown(data)
    pad = MAP / "KWALITEITSREGISTER.md"
    if args.controle:
        if not pad.exists() or pad.read_text(encoding="utf-8") != markdown:
            parser.exit(1, "KWALITEITSREGISTER.md wijkt af van de JSON-bron.\n")
        print(f'{len(data["onderdelen"])} regels en {len(data["html_inventaris"])} HTML-routes gecontroleerd.')
    else:
        pad.write_text(markdown, encoding="utf-8")


if __name__ == "__main__":
    main()
