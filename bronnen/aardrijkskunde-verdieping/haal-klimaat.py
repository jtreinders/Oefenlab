"""Bewaar de NASA POWER-klimaatnormalen voor de vijf bestaande atlaspunten."""
import concurrent.futures
import json
import sys
import urllib.parse
import urllib.request
from datetime import datetime, timezone

POINTS = {
    "amazone": (-64.75, -3.25),
    "sahara": (13.25, 24.75),
    "griekenland": (22.75, 37.75),
    "canada": (-105.25, 58.75),
    "groenland": (-42.25, 75.25),
}


def record(item):
    key, (longitude, latitude) = item
    query = urllib.parse.urlencode(dict(parameters="T2M,PRECTOTCORR", community="AG",
                                        longitude=longitude, latitude=latitude, format="JSON"))
    url = f"https://power.larc.nasa.gov/api/temporal/climatology/point?{query}"
    with urllib.request.urlopen(url, timeout=30) as response:
        data = json.load(response)
    params = data["properties"]["parameter"]
    assert all(value != data["header"]["fill_value"] for series in params.values()
               for value in series.values()), key
    return key, {"coord": data["geometry"]["coordinates"], "header": data["header"],
                 "temperature": params["T2M"], "precipitation": params["PRECTOTCORR"]}


with concurrent.futures.ThreadPoolExecutor(max_workers=5) as pool:
    points = dict(pool.map(record, POINTS.items()))
assert len({point["header"]["range"] for point in points.values()}) == 1
with open(sys.argv[1], "w", encoding="utf-8") as output:
    output.write("// NASA POWER/MERRA-2, onbewerkte maandwaarden; zie overdracht #1290.\n")
    output.write("export const klimaatstations = ")
    json.dump({"retrieved": datetime.now(timezone.utc).date().isoformat(), "points": points},
              output, ensure_ascii=False, indent=2)
    output.write(";\n")
