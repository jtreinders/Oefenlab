"""Browseracceptatie met een draaiende HTTP-server voor site/."""
import argparse
from pathlib import Path
from urllib.parse import urlparse

from playwright.sync_api import expect, sync_playwright


def exercise(page, route, width, images):
    errors = []
    domain = urlparse(route).netloc
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.on("response", lambda response: errors.append(response.url) if response.status >= 400 else None)
    page.on("request", lambda request: errors.append(request.url)
            if urlparse(request.url).netloc not in ("", domain) else None)
    page.goto(route + "#overstroom/vrij")
    expect(page.locator("#schema svg")).to_be_visible()
    phase = page.locator("#readout dd").first
    play = page.locator("#play")
    step = page.locator("#step")
    outcome = page.locator("#outcome")

    def snapshot(name):
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), name
        if images:
            page.locator("#viewer").screenshot(path=images / f"{width}-{name}.png")

    expect(phase).to_have_text("24 A")
    play.click()
    expect(play).to_have_text("Pauzeren")
    page.wait_for_function("parseFloat(document.querySelector('#clock').textContent.split(' ')[1].replace(',', '.')) > 0.06")
    play.click()
    expect(play).to_have_text("Verder spelen")
    snapshot("automaat-bimetaal")
    for _ in range(3):
        step.click()
    expect(outcome).to_contain_text("(thermisch)")
    expect(phase).to_have_text("0 A")
    expect(page.locator("#schema .current")).to_have_count(0)
    snapshot("automaat-open")
    page.get_by_role("button", name="120 A", exact=True).click()
    for _ in range(3):
        step.click()
    expect(outcome).to_contain_text("magnetisch")
    page.locator('[data-setting="kind"]').select_option("zekering")
    snapshot("zekering-koud")
    for _ in range(3):
        step.click()
    expect(outcome).to_contain_text("smelten")
    snapshot("zekering-gesmolten")

    chooser = page.locator("#proef")
    chooser.select_option("aardlek")
    expect(page.locator("#detail .flux")).to_have_count(1)
    snapshot("aardlek-in-bedrijf")
    for _ in range(3):
        step.click()
    expect(outcome).to_contain_text("verschilstroom")
    expect(page.locator("#schema .current")).to_have_count(0)
    snapshot("aardlek-open")
    page.locator('[data-setting="resistance"]').select_option("15000")
    for _ in range(4):
        step.click()
    expect(outcome).to_contain_text("niet uit")
    page.locator('[data-setting="insulation"]').uncheck()
    expect(page.locator("#detail .flux")).to_have_count(0)

    chooser.select_option("isolatie")
    page.locator('[data-setting="earth"]').uncheck()
    expect(page.locator("#readout")).to_contain_text("230 V")
    expect(page.locator("#schema .current.earth")).to_have_count(0)
    snapshot("kast-zonder-pe")
    page.locator('[data-setting="earth"]').check()
    page.locator('[data-setting="residual"]').uncheck()
    expect(page.get_by_role("button", name="Aardlekschakelaar")).to_have_count(0)
    page.locator('[data-setting="resistance"]').select_option("0.5")
    expect(page.locator("#readout")).to_contain_text("184 V")
    snapshot("kast-met-foutpad")
    for _ in range(3):
        step.click()
    expect(outcome).to_contain_text("magnetisch")

    chooser.select_option("selectiviteit")
    expect(page.locator("#curve svg")).to_be_visible()
    for _ in range(3):
        step.click()
    expect(outcome).to_contain_text("Groepsbeveiliging opende")
    page.locator('[data-setting="upstream"]').select_option("snel")
    page.get_by_role("button", name="Hoofdautomaat", exact=True).click()
    for _ in range(3):
        step.click()
    expect(outcome).to_contain_text("Hoofdbeveiliging opende")
    snapshot("selectiviteit-geen")
    page.locator('[data-setting="fault"]').select_option("verdeler")
    expect(page.locator("#curve")).to_contain_text("groep spreekt niet aan")

    page.get_by_role("tab", name="Vrij proberen").focus()
    page.keyboard.press("ArrowRight")
    expect(page.get_by_role("tab", name="Uitleg")).to_be_focused()
    page.get_by_role("button", name="Volgende", exact=True).click()
    expect(page.locator("#werkblad")).to_contain_text("Snellere hoofdautomaat")
    page.keyboard.press("Shift+Tab")
    page.get_by_role("tab", name="Oefenen").click()
    expect(page.locator("#viewer")).to_be_hidden()
    for index in range(6):
        page.locator('input[name="antwoord"][value="0"]').check()
        page.get_by_role("button", name="Controleer").click()
        expect(page.locator("#werkblad [role=status]")).to_contain_text("Goed")
        page.get_by_role("button", name="Volgende", exact=True).click()
    expect(page.locator("#werkblad")).to_contain_text("6 van de 6")
    page.reload()
    expect(page.locator("#werkblad")).to_contain_text("6 van de 6")
    assert not errors, errors
    print(f"Chromium {width} px: vier proeven, werkvormen, toestanden en voortgang geslaagd")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--url", required=True, help="Volledige lokale URL van beveiligingen.html")
    parser.add_argument("--beelden", type=Path)
    parser.add_argument("--chromium")
    args = parser.parse_args()
    if args.beelden:
        args.beelden.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(executable_path=args.chromium)
        for width in (1280, 390):
            page = browser.new_page(viewport={"width": width, "height": 900}, is_mobile=width == 390, has_touch=width == 390)
            exercise(page, args.url, width, args.beelden)
            page.close()
        browser.close()
