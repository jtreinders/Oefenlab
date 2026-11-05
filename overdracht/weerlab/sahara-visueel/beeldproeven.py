"""Weerlab Sahara: browserbeeldproef op 390, 768 en 1280 px.

Start vanuit de repository met een lokale server voor site/:
    python3 -m http.server 8000 --directory site
    python3 overdracht/weerlab/sahara-visueel/beeldproeven.py http://127.0.0.1:8000

Vereist: playwright, Chromium. Deze proef wijzigt geen websitebestanden.
"""
import shutil
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

basis = sys.argv[1].rstrip("/") if len(sys.argv) > 1 else "http://127.0.0.1:8000"
uit = Path(__file__).resolve().parent / "beeldproeven"
uit.mkdir(parents=True, exist_ok=True)
with sync_playwright() as pw:
    chromium = shutil.which("chromium") or shutil.which("chromium-browser")
    browser = pw.chromium.launch(**({"executable_path": chromium} if chromium else {}), args=["--no-sandbox"])
    for breedte in (390, 768, 1280):
        context = browser.new_context(
            viewport={"width": breedte, "height": 1000},
            device_scale_factor=1,
            reduced_motion="reduce",
            locale="nl-NL",
        )
        page = context.new_page()
        fouten = []
        page.on("pageerror", lambda err: fouten.append(str(err)))
        page.goto(basis + "/aardrijkskunde/weerlab/wereld.html")
        expect(page.locator("#wereldkaart svg")).to_be_visible()
        page.locator("[data-kies-locatie=sahara]").click()
        expect(page.locator("#locatie-info h2")).to_have_text("Sahara")
        page.locator("#locatie-info .atlas-actie").click()
        expect(page.locator("#regio-route")).to_be_visible()
        expect(page.locator("#wereld-route")).to_be_hidden()
        # De route is zichtbaar voordat de asynchrone Canvas-lagen klaar zijn.
        page.wait_for_function(
            "document.querySelector('#regio-scene')?.dataset.landschap === 'klaar'",
            timeout=60000,
        )
        expect(page.locator('#regio-laden')).to_be_hidden()
        page.evaluate("document.fonts.ready")
        expect(page.locator('#regio-scene [data-regiolagen] image')).to_have_count(7)
        assert page.locator('[data-regiolaag=weer]').count() == 0
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1"), "horizontale overflow"
        page.locator("#regio-route").screenshot(path=str(uit / f"sahara-regio-{breedte}.png"))
        page.screenshot(path=str(uit / f"sahara-pagina-{breedte}.png"), full_page=True)
        assert not fouten, fouten
        print(f"{breedte}px: regio zichtbaar, screenshots gemaakt, geen overflow of scriptfouten")
        context.close()
    browser.close()
