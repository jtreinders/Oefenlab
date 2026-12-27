"""Gerichte Chromium-proeven. Serveer eerst site/ op poort 3000."""
import argparse
from pathlib import Path
from urllib.parse import urlparse

from playwright.sync_api import expect, sync_playwright


def exercise(page, route, width, evidence):
    go = lambda fragment: page.goto(f"{route}vermogenselektronicalab/#{fragment}", wait_until="networkidle")
    phase = page.locator("#fasekeuze")
    circuit = page.locator("#circuit")
    evidence.mkdir(parents=True, exist_ok=True)

    def capture(name):
        page.locator("#stage").screenshot(path=evidence / f"{width}-{name}.png")

    go("aanloop/vrij")
    phase.select_option("open")
    page.locator("#doorsnede").click()
    expect(circuit).to_contain_text("Contact open")
    capture("open-overgang")
    phase.select_option("star")
    expect(circuit).to_contain_text("Contact dicht")
    capture("stercontacten")
    phase.select_option("delta")
    capture("driehoekcontacten")
    page.locator("#stuurrelais").click()
    expect(circuit).to_contain_text("Relais aangetrokken")
    capture("stuurrelais")
    page.locator("#aanloopmotor").click()
    expect(circuit.locator(".field-arrow").first).to_be_attached()

    # Start een echte animatie vanaf nul. Controleer de beweging in de
    # mechanische SVG, niet alleen het verspringen van de tijdwijzer.
    page.locator("#contactors").click()
    page.locator("#tijdwijzer").fill("0")
    page.locator("#circuit").scroll_into_view_if_needed()
    page.locator("[data-animatie-pauze]").click()
    states = []
    for _ in range(24):
        states.append(circuit.locator("rect.copper").nth(1).get_attribute("y"))
        page.wait_for_timeout(22)
    assert len(set(states)) >= 3, states
    page.locator("[data-animatie-pauze]").click()
    frozen = page.locator("#tijdstip").inner_text()
    page.wait_for_timeout(140)
    assert page.locator("#tijdstip").inner_text() == frozen

    page.get_by_role("tab", name="Uitleg").click()
    button = page.get_by_role("button", name="Ik snap het nog niet")
    expect(button).to_have_attribute("aria-expanded", "false")
    button.press("Enter")
    help_animation = page.locator(".uh-anim")
    expect(help_animation).to_be_visible()
    help_animation.scroll_into_view_if_needed()
    expect(help_animation.locator("figcaption")).to_contain_text("contact")
    page.get_by_role("tab", name="Oefenen").click()
    expect(page.locator("#opdracht")).to_contain_text("1 van 6")
    page.get_by_role("button", name="Hint", exact=True).click()
    expect(page.locator("#feedback")).to_contain_text("Hint")

    go("brug/vrij")
    page.locator("#control-topology").select_option("center")
    phase.select_option("negative")
    expect(circuit).to_contain_text("Middenaftakking")
    capture("middenaftakking")
    page.locator("#control-topology").select_option("three")
    phase.select_option("pair02")
    expect(page.locator("#phase")).to_contain_text("L3 naar min")
    capture("driefasenbrug")

    go("converters/vrij")
    page.locator("#control-topology").select_option("inverting")
    phase.select_option("transfer")
    expect(circuit).to_contain_text("− uitgang")
    capture("inverterend")
    page.locator("#control-topology").select_option("noninverting")
    phase.select_option("store")
    expect(circuit).to_contain_text("S4")
    capture("vier-schakelaars")
    page.locator("#control-losses").select_option("real")
    phase.select_option("transfer")
    assert circuit.locator(".flow").count() >= 2
    page.locator("#doorsnede").click()
    expect(circuit.locator(".flux")).to_be_visible()

    go("frequentieregelaar/vrij")
    page.locator("#output").click()
    page.locator("#control-waveform").select_option("block")
    expect(phase.locator("option")).to_have_count(6)
    page.locator("#control-sequence").select_option("reverse")
    expect(page.locator("#meetwaarden dd").last).to_have_text("-1.200 omw/min")
    page.locator("#doorsnede").click()
    expect(circuit.locator(".field-arrow").first).to_be_attached()
    capture("draaiveld")
    page.locator("#filter").click()
    expect(circuit).to_contain_text("Isolerende laag")
    page.locator("#schema").click()
    expect(circuit).to_contain_text("Gefilterde")
    capture("rc-uitgangsfilter")

    go("gatelading/vrij")
    phase.select_option("miller")
    expect(page.locator("#phase")).to_contain_text("Millerplateau")
    page.locator("#doorsnede").click()
    expect(circuit).to_contain_text("Warmte naar lucht")
    capture("mosfet-koellichaam")
    page.locator("#control-cooling").select_option("air")
    expect(page.locator("#meetwaarden")).to_contain_text("58,5 °C")
    capture("mosfet-zonder-koellichaam")
    assert page.evaluate("document.documentElement.scrollWidth") <= width
    page.reload(wait_until="networkidle")
    expect(page.locator("#control-cooling")).to_have_value("air")

    page.goto(f"{route}elektromotorlab/", wait_until="networkidle")
    page.get_by_role("button", name="Draaistroom", exact=True).click()
    expect(page.get_by_role("link", name="Relais, contactors en ster-driehoekaanloop")).to_have_attribute(
        "href", "../vermogenselektronicalab/#aanloop/vrij")
    page.goto(f"{route}elektrische-voertuigenlab/#regen/vrij", wait_until="networkidle")
    expect(page.locator("#motordetail p")).to_contain_text("N·m")
    expect(page.locator("#motordetail canvas")).to_be_visible()
    assert page.evaluate("document.documentElement.scrollWidth") <= width


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--base", default="http://127.0.0.1:3000")
    parser.add_argument("--chromium", default="/usr/bin/chromium")
    parser.add_argument("--evidence", required=True, type=Path)
    args = parser.parse_args()
    base = args.base.rstrip("/")
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(executable_path=args.chromium, args=["--no-sandbox"])
        for width in (1280,390):
            page = browser.new_page(viewport={"width":width,"height":920}, has_touch=width == 390)
            errors = []
            page.on("pageerror", lambda error: errors.append(str(error)))
            page.on("response", lambda r: errors.append(f"{r.status} {r.url}") if r.status >= 400 else None)
            page.on("request", lambda r: errors.append(r.url) if urlparse(r.url).netloc not in
                    ("",urlparse(base).netloc) else None)
            exercise(page, f"{base}/techniek/", width, args.evidence)
            assert not errors, errors
            print(f"Chromium {width} px: nieuwe routes, contactbeweging, werkvormen en aansluitende labs geslaagd")
            page.close()
        browser.close()
