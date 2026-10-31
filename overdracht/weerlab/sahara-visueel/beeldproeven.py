"""Sahara A4b beeldproef. Start een lokale server op site/ en voer uit:
python3 overdracht/weerlab/sahara-visueel/beeldproeven.py http://localhost:8000
Vereist: Playwright en Chromium.
"""
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright

basis = sys.argv[1].rstrip("/") if len(sys.argv) > 1 else "http://localhost:8000"
uit = Path(__file__).resolve().parent / "beeldproeven"
uit.mkdir(parents=True, exist_ok=True)
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path="/usr/bin/chromium", args=["--no-sandbox"])
    for breedte in (390, 768, 1280):
        page = browser.new_page(
            viewport={"width": breedte, "height": 1000},
            device_scale_factor=1,
            reduced_motion="reduce",
        )
        fouten = []
        page.on("pageerror", lambda err: fouten.append(str(err)))
        page.goto(basis + "/aardrijkskunde/weerlab/wereld.html#regio=sahara")
        page.wait_for_function(
            "document.querySelector('#regio-scene')?.dataset.landschap==='klaar'",
            timeout=60000,
        )
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1"), "horizontale overflow"
        page.locator("#regio-scene").screenshot(path=str(uit / f"sahara-{breedte}.png"))
        assert page.locator(".atlas-regiolagen summary").count() == 1
        page.locator(".atlas-regiolagen summary").click()
        # Sahara heeft geen weerscène: geen neerslag mag in de achtergrond zijn ingebakken.
        assert page.locator("[data-regiolaag=weer]").count() == 0
        assert not fouten, fouten
        print(f"{breedte}px: screenshot gemaakt, geen overflow of scriptfouten")
        page.close()
    browser.close()
