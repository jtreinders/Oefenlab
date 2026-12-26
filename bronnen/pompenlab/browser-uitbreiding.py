"""Chromium-acceptatie voor leidingmontage en gevorderde waterslag."""
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

BASE = "http://127.0.0.1:3000"
BEELDEN = Path(__file__).parent / "beelden"
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path="/usr/bin/chromium")
    for width in (390, 1280):
        page = browser.new_page(viewport={"width": width, "height": 900}, reduced_motion="reduce")
        errors = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.on("response", lambda r: errors.append(r.url) if r.status >= 400 else None)
        page.goto(f"{BASE}/techniek/pompenlab/#net-montage/vrij")
        expect(page.locator("#module")).to_have_value("net-montage")
        svg = page.locator("#machine")
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
        page.screenshot(path=BEELDEN / f"net-montage-{width}.jpg", quality=83)
        page.get_by_text("Debieten en controle").click()
        expect(page.get_by_text("Buis 2:", exact=False)).to_contain_text("-3,25")
        page.locator('[data-select="edge"]').select_option("3")
        page.locator('[name="closed"]').check()
        page.locator('[data-form="edit-edge"] button').first.click()
        page.get_by_text("Debieten en controle").click()
        expect(page.get_by_text("Pomp 3:", exact=False)).to_contain_text("0 m³/h")
        expect(page.get_by_text("Buis 2:", exact=False)).not_to_contain_text("-")
        page.locator('[data-form="node"] button').press("Enter")
        expect(page.locator('[data-select="node"]')).to_have_value("7")
        page.locator('[data-form="edge"] [name="from"]').select_option("7")
        page.locator('[data-form="edge"] button').press("Enter")
        expect(page.locator('[data-select="edge"]')).to_have_value("6")
        page.locator('[data-action="remove-node"]').click()
        expect(page.locator('[data-select="edge"] option')).to_have_count(5)
        page.locator("#overlay").select_option("Pompdoorsnede")
        expect(svg).to_contain_text("Waaier")
        before = svg.inner_html()
        page.locator("#play").click()
        page.wait_for_function("(old) => document.querySelector('#machine').innerHTML !== old", arg=before)
        page.locator("#play").click()
        svg.screenshot(path=BEELDEN / f"pomp-detail-{width}.jpg", quality=83)
        page.reload()
        expect(page.locator("#module")).to_have_value("net-montage")
        page.goto(f"{BASE}/techniek/pompenlab/#waterslag-demping/vrij")
        expect(page.locator("#module")).to_have_value("waterslag-demping")
        page.locator("#p-begindruk").focus()
        page.keyboard.press("Home")
        for _ in range(8):
            page.keyboard.press("ArrowRight")
        page.locator("#play").click()
        expect(svg).to_contain_text("Dampdruk bereikt", timeout=7000)
        page.screenshot(path=BEELDEN / f"waterslag-grens-{width}.jpg", quality=83)
        page.locator("#overlay").select_option("Grafiek bij meetpunt")
        expect(svg).to_contain_text("Drukverandering")
        assert "NaN" not in svg.inner_html()
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
        assert not errors, errors
        page.close()
        print(f"Pompenlab op {width} px: montage, omkering, pompdoorsnede en dampdrukgrens geslaagd.")
