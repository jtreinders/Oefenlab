"""Bewaar vier jaarwaarden van Wereldbank-indicator SP.URB.TOTL.IN.ZS."""
import json
import sys
import urllib.request
from datetime import datetime, timezone

URL = ("https://api.worldbank.org/v2/country/NLD;BRA;ETH/indicator/SP.URB.TOTL.IN.ZS"
       "?format=json&date=1990:2024&per_page=200")
YEARS = ["1990", "2005", "2020", "2024"]
NAMES = {"NLD": "Nederland", "BRA": "Brazilië", "ETH": "Ethiopië"}

with urllib.request.urlopen(URL, timeout=30) as response:
    header, rows = json.load(response)
series = {country: {} for country in NAMES}
for row in rows:
    country, year, value = (row["countryiso3code"], row["date"], row["value"])
    if year in YEARS:
        assert 0 <= value <= 100
        series[country][year] = value
assert all(set(values) == set(YEARS) for values in series.values())

with open(sys.argv[1], "w", encoding="utf-8") as output:
    output.write("// Wereldbank, World Development Indicators; nationale definities per land.\n")
    output.write("export const stedelijkeAandelen = ")
    json.dump({"retrieved": datetime.now(timezone.utc).date().isoformat(),
               "revision": header["lastupdated"], "query": URL, "years": YEARS,
               "countries": [{"name": name, "values": series[country]}
                             for country, name in NAMES.items()]}, output, ensure_ascii=False, indent=2)
    output.write(";\n")
