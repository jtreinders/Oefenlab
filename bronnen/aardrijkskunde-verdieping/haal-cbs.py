"""Maak de lokale CBS-momentopname opnieuw met alleen de geselecteerde jaren."""
import concurrent.futures
import json
import sys
import urllib.parse
import urllib.request
from datetime import datetime, timezone

BASE = "https://datasets.cbs.nl/odata/v1/CBS"
YEARS = [1996, 2005, 2015, 2020, 2023, 2024, 2025, 2026]
CODES = [str(n) for n in range(70100, 72100, 100)] + ["22200"]
MEASURES = {
    "M000098": "begin", "D000128": "born", "M000134": "died",
    "M000167": "in", "M000168": "out", "M001497": "correction",
    "M000101": "growth", "M000099": "end",
}


def get(table, endpoint, query=None):
    url = f"{BASE}/{table}/{endpoint}"
    if query:
        url += "?" + urllib.parse.urlencode({"$filter": query})
    with urllib.request.urlopen(url, timeout=30) as response:
        return json.load(response)


def counts(table, query):
    data = get(table, "Observations", query)
    assert "@odata.nextLink" not in data
    values = data["value"]
    return [row for row in values if row["Value"] is not None]


def year_data(year):
    stock = counts("7461bev", f"Perioden eq '{year}JJ00' and BurgerlijkeStaat eq 'T001019'")
    totals = {(row["Geslacht"], row["Leeftijd"]): int(row["Value"]) for row in stock}
    # Vóór de uitsplitsing tot 100+ publiceerde het CBS een open oudste groep van 95+.
    codes = CODES if all((sex, code) in totals for code in CODES for sex in ("3000", "4000")) else CODES[:-2] + ["22000"]
    groups = [[totals[sex, code] for code in codes] for sex in ("3000", "4000")]
    for sex, counts_by_age in zip(("3000", "4000"), groups):
        assert sum(counts_by_age) == totals[sex, "10000"], year
    total = sum(map(sum, groups))
    flow = {MEASURES[row["Measure"]]: int(row["Value"]) for row in
            counts("83474NED", f"Perioden eq '{year - 1}JJ00'")}
    assert flow["end"] == total, year
    assert flow["end"] - flow["begin"] == flow["growth"], year
    assert flow["born"] - flow["died"] + flow["in"] - flow["out"] + flow["correction"] == flow["growth"], year
    return {"year": year, "oldest": 5 * (len(codes) - 1), "men": groups[0], "women": groups[1], "flow": flow}


if __name__ == "__main__":
    with concurrent.futures.ThreadPoolExecutor(max_workers=5) as pool:
        years = list(pool.map(year_data, YEARS))
    tables = {}
    for table in ("7461bev", "83474NED"):
        props = get(table, "Properties")
        tables[table] = {key: props[key] for key in ("Title", "Version", "Modified", "License")}
    result = {"retrieved": datetime.now(timezone.utc).date().isoformat(),
              "area": "Nederland (inwoners ingeschreven in Nederlandse gemeenten)",
              "tables": tables, "years": years}
    with open(sys.argv[1], "w", encoding="utf-8") as output:
        json.dump(result, output, ensure_ascii=False, indent=2)
        output.write("\n")
