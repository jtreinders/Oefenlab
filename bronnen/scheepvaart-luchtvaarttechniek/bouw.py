"""Kopieer de lokale werkbank zodat beide labs afzonderlijk uitgeleverd kunnen worden."""
import argparse
import sys
from pathlib import Path

SOURCE = Path(__file__).resolve().parent
ROOT = SOURCE.parents[1]
LABS = (
    ("scheepvaarttechnieklab", "Schepen: drijven en varen", "Drijfvermogen, manoeuvreren en aandrijving",
     "Onderzoek drijfvermogen, schroeven, ballast en andere principes van scheepvaarttechniek."),
    ("luchtvaarttechnieklab", "Vliegtuig en helikopter", "Vleugels, besturing en vliegtuigsystemen",
     "Onderzoek lift, stuurvlakken, propellers en andere principes van luchtvaarttechniek."),
)
sys.path.insert(0, str(ROOT / "tools"))
from over_onderdeel import voeg_toe as over_onderdeel  # noqa: E402

STATIC = ("stijl.css", "tekenen.js", "lesbouw.js", "werkbank.js", "werkvormen.js")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true")
    options = parser.parse_args()
    mismatch = []
    for lab, title, lead, description in LABS:
        directory = ROOT / "site" / "techniek" / lab
        files = {f: (SOURCE / f).read_bytes() for f in STATIC}
        html = (SOURCE / "sjabloon.html").read_text()
        for key, value in (("LAB", lab), ("TITLE", title), ("LEAD", lead), ("DESCRIPTION", description)):
            html = html.replace("@" + key + "@", value)
        files["index.html"] = over_onderdeel(f"techniek/{lab}/index.html", html).encode()
        for name, content in files.items():
            output = directory / name
            if options.check:
                if not output.is_file() or output.read_bytes() != content:
                    mismatch.append(str(output.relative_to(ROOT)))
            else:
                output.write_bytes(content)
    if mismatch:
        parser.exit(1, "Bouw opnieuw met bouw.py voor " + ", ".join(mismatch) + "\n")


if __name__ == "__main__":
    main()
