"""Browseracceptatie voor faseverschil, arbeidsfactor en harmonischen."""
import argparse
from pathlib import Path
from urllib.parse import urlparse

from playwright.sync_api import expect, sync_playwright


def verify(page, base, width, pictures):
    errors = []
    domain = urlparse(base).netloc
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.on("response", lambda response: errors.append(response.url) if response.status >= 400 else None)
    page.on("request", lambda request: errors.append(request.url)
            if urlparse(request.url).netloc not in ("", domain) else None)
    measures = page.locator("#vrij .net-measures")
    scene = page.locator("#scene")
    picker = page.locator("#module")
    toggle = page.locator("#play")
    step = page.locator("#cycle-step")

    def snapshot(name):
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), name
        expect(page.locator("#chart")).to_be_visible()
        if pictures:
            pictures.mkdir(parents=True, exist_ok=True)
            page.locator("#model-view").screenshot(path=pictures / f"{width}-{name}.png")

    def motion(canvas=scene):
        before = canvas.evaluate("(canvas) => canvas.toDataURL()")
        step.click()
        after = canvas.evaluate("(canvas) => canvas.toDataURL()")
        assert before != after

    page.goto(base + "#faseverschil/vrij")
    expect(measures).to_contain_text("Gemiddeld vermogen100 W")
    page.locator("#input-load").select_option("spoel")
    expect(measures).to_contain_text("Faseverschil φ90 °")
    step.click()
    expect(measures).to_contain_text("Naar de bron")
    snapshot("fase-spoel")
    page.locator("#input-load").select_option("condensator")
    expect(measures).to_contain_text("Faseverschil φ-90 °")
    expect(measures).to_contain_text("Naar de belasting")
    motion()
    toggle.click()
    expect(toggle).to_have_attribute("aria-pressed", "true")
    page.locator("#cycle-speed").select_option("0.35")
    reading = page.locator("#out-time").inner_text()
    page.wait_for_function(
        "(value) => document.querySelector('#out-time').textContent !== value", arg=reading
    )
    toggle.click()
    expect(toggle).to_have_attribute("aria-pressed", "false")

    picker.select_option("arbeidsfactor")
    expect(measures).to_contain_text("Netstroom12,5 A")
    toggle.click()
    page.locator("#input-capacitor").fill("105")
    expect(measures).to_contain_text("Arbeidsfactor1")
    expect(measures).to_contain_text("Netstroom10 A")
    motion()
    snapshot("arbeidsfactor-compensatie")
    page.locator("#input-capacitor").fill("240")
    expect(measures).to_contain_text("Blindvermogen Q-")
    snapshot("arbeidsfactor-overcompensatie")

    picker.select_option("harmonischen")
    toggle.click()
    page.locator("#input-waveform").select_option("sinus")
    expect(measures).to_contain_text("Totale harmonische vervorming0 %")
    page.locator("#input-waveform").select_option("som")
    page.locator("#input-third").fill("40")
    expect(measures).to_contain_text("Totale harmonische vervorming42,7")
    snapshot("harmonischen-som")
    page.locator("#input-waveform").select_option("puls")
    motion(page.locator("#chart"))
    snapshot("harmonischen-puls")
    page.locator("#input-frequency").fill("60")
    expect(measures).to_contain_text("Frequentie derde harmonische180 Hz")

    for module in ("faseverschil", "arbeidsfactor", "harmonischen"):
        picker.select_option(module)
        page.get_by_role("tab", name="Uitleg").click()
        expect(page.get_by_role("heading", name="Rekenregels")).to_be_visible()
        page.get_by_role("button", name="Volgende →").click()
        page.get_by_role("tab", name="Oefenen").click()
        page.locator("#level").select_option("hbo")
        expect(page.locator("#oefenen")).to_contain_text("Leerpad")
        page.locator("#oefenen [data-start]").first.click()
        expect(page.locator("#oefenen .ask")).to_be_visible()
        page.get_by_role("tab", name="Vrij proberen").click()
    assert not errors, errors
    print(f"Chromium {width} px: faseverschil, arbeidsfactor en harmonischen geslaagd")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--url", required=True, help="Volledige URL van het Elektriciteitsnetlab")
    parser.add_argument("--beelden", type=Path)
    parser.add_argument("--chromium")
    args = parser.parse_args()
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=args.chromium)
        for width in (1280, 390):
            page = browser.new_page(viewport={"width": width, "height": 900}, is_mobile=width == 390, has_touch=width == 390)
            verify(page, args.url, width, args.beelden)
            page.close()
        browser.close()
