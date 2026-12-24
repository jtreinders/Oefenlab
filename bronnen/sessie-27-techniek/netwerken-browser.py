"""Browseracceptatie voor Kirchhoff en netwerkequivalenten."""
import argparse
from pathlib import Path

from playwright.sync_api import expect, sync_playwright


def verify(page, base, width, pictures):
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.on("response", lambda r: errors.append(r.url) if r.status >= 400 else None)
    if pictures:
        pictures.mkdir(parents=True, exist_ok=True)

    def capture(name, target=None):
        if pictures:
            (target or page).screenshot(path=pictures / f"{width}-{name}.png")

    page.goto(base + "/schakelingenlab.html")
    page.get_by_role("button", name="Kirchhoff", exact=True).click()
    dialog = page.get_by_role("dialog")
    expect(dialog).to_contain_text("Som rond de lus: 0 V")
    expect(dialog).to_contain_text("Som takstromen:")
    page.locator("#kirchhoff-ref").select_option(index=1)
    page.locator("#kirchhoff-node").select_option(index=1)
    expect(dialog).to_contain_text("Potentiaal: 0 V ten opzichte van K2")
    assert dialog.bounding_box()["x"] + dialog.bounding_box()["width"] <= width
    capture("kirchhoff", dialog)
    page.keyboard.press("Escape")
    expect(dialog).to_be_hidden()
    expect(page.get_by_role("button", name="Stroombron op het werkblad zetten", exact=True)).to_be_visible()
    meter = page.evaluate("""() => {
      const source = new CurrentSource(100, 100);
      const load = new Resistor(100, 200);
      load.R = 100;
      const leads = source.terms();
      const poles = load.terms();
      const top = new Wire(0, 0), bottom = new Wire(0, 0);
      [top.a, top.b] = [leads[1], poles[0]];
      [bottom.a, bottom.b] = [poles[1], leads[0]];
      Circuit.elements = [source, load, top, bottom];
      solveCircuit();
      return { calculated: load.I, expected: 0.02 * 1000 / 1100.01 };
    }""")
    assert abs(meter["calculated"] - meter["expected"]) < 1e-8
    page.goto(base + "/thevenin.html")
    values = page.locator("#waarden")
    expect(values).to_contain_text("U = 6 V")
    expect(values).to_contain_text("I = 60 mA")
    expect(page.locator("#schemata svg")).to_have_count(2)
    capture("thevenin", page.locator("#viewer"))
    page.get_by_role("button", name="Open klemmen").click()
    expect(values).to_contain_text("U = 9 V · I = 0 mA")
    page.locator("#equivalent-type").select_option("norton")
    expect(page.locator("#schemata figcaption").nth(1)).to_have_text("Norton")
    capture("norton-open", page.locator("#viewer"))
    page.get_by_role("button", name="Virtuele kortsluiting").click()
    expect(values).to_contain_text("U = 0 V · I = 180 mA")
    capture("norton-kort", page.locator("#viewer"))
    page.locator('input[data-value="v1"]').focus()
    page.keyboard.press("ArrowRight")
    expect(values).to_contain_text("I = 190 mA")
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
    page.get_by_role("tab", name="Vrij proberen").focus()
    page.keyboard.press("ArrowRight")
    expect(page.get_by_role("tab", name="Uitleg")).to_be_focused()
    expect(page.locator("#werkblad")).to_contain_text("Meet de openklemspanning")
    page.get_by_role("button", name="Volgende", exact=True).click()
    expect(page.locator("#werkblad")).to_contain_text("Meet de virtuele kortsluitstroom")
    page.get_by_role("tab", name="Oefenen").click()
    expect(page.locator("#viewer")).to_be_hidden()
    for _ in range(6):
        page.locator('input[name="answer"][value="0"]').check()
        page.get_by_role("button", name="Controleer").click()
        expect(page.get_by_role("status")).to_contain_text("Goed")
        page.get_by_role("button", name="Volgende", exact=True).click()
    expect(page.locator("#werkblad")).to_contain_text("6 van de 6")
    page.reload()
    expect(page.locator("#werkblad")).to_contain_text("6 van de 6")
    page.get_by_role("tab", name="Vrij proberen").click()
    expect(values).to_contain_text("I = 190 mA")
    assert not errors, errors
    print(f"Chromium {width} px: Kirchhoff en Thévenin/Norton geslaagd")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--url", required=True, help="Basis-URL van de map schakelingenlab")
    parser.add_argument("--beelden", type=Path)
    parser.add_argument("--chromium")
    args = parser.parse_args()
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=args.chromium)
        for width in (1280, 390):
            page = browser.new_page(viewport={"width": width, "height": 900}, is_mobile=width == 390, has_touch=width == 390)
            verify(page, args.url.rstrip("/"), width, args.beelden)
            page.close()
        browser.close()
