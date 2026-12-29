"""Chromium-acceptatie voor de elektronicaroute. Draai met een HTTP-server voor site/."""
import argparse
from pathlib import Path

from playwright.sync_api import expect, sync_playwright


PROEVEN = (
    "mazen", "rc", "rl", "rlc-serie", "rlc-parallel", "opamp", "filters",
    "bjt", "mosfet", "diode", "led", "emc", "onbalans",
)
HERKEN = {"rc": "Condensator", "rl": "Spoel", "rlc-serie": "Spoel",
          "rlc-parallel": "Condensator", "bjt": "NPN-doorsnede", "mosfet": "NMOS-doorsnede",
          "diode": "Pn-overgang", "led": "Ledchip"}
KEUZES = {"rc": ("action", "af"), "rl": ("action", "af"), "mosfet": ("action", "af"),
          "onbalans": ("neutral", "los"), "filters": ("kind", "band"), "opamp": ("kind", "comp"),
          "emc": ("kind", "geleid")}


def set_range(page, name, value):
    page.locator(f"#veld-{name}").evaluate(
        """(input, value) => { input.value = value; input.dispatchEvent(new Event('input', { bubbles: true })); }""",
        str(value),
    )


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--url", default="http://localhost:3000")
    parser.add_argument("--chromium", default="/usr/bin/chromium")
    parser.add_argument("--beelden", type=Path)
    args = parser.parse_args()
    base = args.url.rstrip("/")
    circuit = f"{base}/natuurkunde/schakelingenlab"
    if args.beelden:
        args.beelden.mkdir(parents=True, exist_ok=True)

    def capture(page, name, locator="#viewer"):
        if args.beelden:
            page.locator(locator).screenshot(path=args.beelden / f"{name}.png")

    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=args.chromium, args=["--no-sandbox"])
        errors = []
        for width in (1280, 390):
            page = browser.new_page(viewport={"width": width, "height": 850})
            page.on("pageerror", lambda error: errors.append(str(error)))
            page.goto(f"{circuit}/elektronica.html")
            expect(page.locator("#proef option")).to_have_count(len(PROEVEN))
            for topic in PROEVEN:
                page.locator("#proef").select_option(topic)
                expect(page.locator("#schema svg")).to_be_visible()
                assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), (topic, width)
                if topic in HERKEN:
                    knop = page.get_by_role("button", name=HERKEN[topic], exact=True)
                    if topic in ("bjt", "mosfet", "diode", "led"):
                        # De drageranimatie opent meteen. Test ook sluiten en heropenen.
                        doek = page.locator("#doorsnede canvas")
                        expect(doek).to_be_visible()
                        knop.click()
                        expect(doek).to_be_hidden()
                        knop.click()
                        expect(doek).to_be_visible()
                        expect(page.locator(".dragertekst")).not_to_be_empty()
                    else:
                        knop.click()
                        expect(page.locator("#doorsnede svg")).to_be_visible()
                    before = page.locator("#doorsnede").inner_html()
                if topic in KEUZES:
                    field, option = KEUZES[topic]
                    page.locator(f"#veld-{field}").select_option(option)
                if topic in ("diode", "led"):
                    set_range(page, "voltage", -3)
                    assert before != page.locator("#doorsnede").inner_html(), topic
                if topic == "bjt":
                    for value, name in [(0, "afsnijding"), (1.6, "actief"), (5, "verzadiging")]:
                        set_range(page, "base", value)
                        expect(page.locator("#metingen")).to_contain_text(name)
                    assert before != page.locator("#doorsnede").inner_html()
                if topic in ("rc", "rl", "mosfet"):
                    page.locator("#schema").scroll_into_view_if_needed()
                    before = page.locator("#schema").inner_html()
                    page.wait_for_function("before => document.querySelector('#schema').innerHTML !== before", arg=before)
                    capture(page, f"{topic}-{width}-afbouw")
                    page.locator("#veld-action").select_option("op")
                    page.wait_for_timeout(225)
                    capture(page, f"{topic}-{width}-opbouw")
                if topic.startswith("rlc"):
                    page.get_by_role("button", name="Stel exact af op resonantie").click()
                    expect(page.locator("#metingen")).to_contain_text("0 °")
                    capture(page, f"{topic}-{width}-resonantie")
                if topic == "onbalans":
                    set_range(page, "r1", 40)
                    expect(page.locator("#metingen")).to_contain_text("0 A eff.")
                    capture(page, f"{topic}-{width}-nulleider-los")
                    page.locator("#veld-neutral").select_option("vast")
                    expect(page.locator("#metingen")).to_contain_text("2,887 A eff.")
                    page.locator("#veld-neutral").select_option("los")
                    for key in ("r1", "r2", "r3"):
                        set_range(page, key, 0)
                    expect(page.locator("#metingen")).to_contain_text("Ongedefinieerd")
                if topic in ("diode", "led", "emc", "opamp", "filters", "bjt", "mazen"):
                    capture(page, f"{topic}-{width}")
                page.get_by_role("tab", name="Uitleg").click()
                expect(page.get_by_text("Stap 1 van", exact=False)).to_be_visible()
                page.get_by_role("button", name="Ik snap het nog niet").click()
                expect(page.locator(".uh-doek svg")).to_be_visible()
                page.get_by_role("button", name="Volgende →", exact=True).click()
                expect(page.get_by_text("Stap 2 van", exact=False)).to_be_visible()
                page.get_by_role("tab", name="Oefenen").click()
                expect(page.locator("#viewer")).to_be_hidden()
                for _ in range(6):
                    page.locator("[data-answer]").first.click()
                    expect(page.get_by_role("status").filter(has_text="goed")).to_be_visible()
                    page.locator("#volgende-vraag").click()
                expect(page.get_by_role("button", name="Opnieuw oefenen")).to_be_visible()
                page.get_by_role("tab", name="Vrij proberen").click()
            page.close()
            print(f"{width} px: alle 13 proeven, uitlegstappen en oefenrondes doorlopen")

        phone = browser.new_page(viewport={"width": 390, "height": 190})
        phone.on("pageerror", lambda error: errors.append(str(error)))
        phone.goto(f"{circuit}/elektronica.html#rc/vrij")
        assert phone.locator("#schema").bounding_box()["y"] >= 190
        t0 = phone.locator("#tijd").input_value()
        phone.wait_for_timeout(350)
        assert t0 == phone.locator("#tijd").input_value() == "0"
        phone.locator("#schema").scroll_into_view_if_needed()
        phone.wait_for_function("document.querySelector('#tijd').value > 0")
        phone.locator("[data-animatie-pauze]").click()
        set_time = phone.locator("#tijd").input_value()
        phone.wait_for_timeout(300)
        assert phone.locator("#tijd").input_value() == set_time
        phone.locator("[data-animatie-opnieuw]").click()
        phone.wait_for_function("document.querySelector('#tijd').value > 0")
        phone.close()

        reduced = browser.new_page(reduced_motion="reduce")
        reduced.goto(f"{circuit}/elektronica.html#rl/vrij")
        expect(reduced.locator("#tijd")).to_have_value("0")
        reduced.wait_for_timeout(350)
        expect(reduced.locator("#tijd")).to_have_value("0")
        reduced.get_by_role("tab", name="Vrij proberen").press("ArrowRight")
        reduced.get_by_role("button", name="Ik snap het nog niet").click()
        reduced.get_by_role("button", name="Volgend beeld →").click()
        expect(reduced.locator(".uh-doek svg")).to_be_visible()
        reduced.get_by_role("tab", name="Uitleg").press("ArrowRight")
        reduced.locator("#oefenniveau").select_option("hbo")
        expect(reduced.get_by_text("Vraag 1 van 7")).to_be_visible()
        reduced.close()

        entry = browser.new_page()
        entry.on("pageerror", lambda error: errors.append(str(error)))
        entry.goto(f"{circuit}/schakelingenlab.html")
        entry.locator("#btnKirchhoff").click()
        entry.get_by_role("link", name="Elektronica en twee mazen").click()
        expect(entry.locator("#proef")).to_have_value("mazen")
        entry.goto(f"{base}/natuurkunde/elektriciteitsnetlab/#driefasen/vrij")
        entry.get_by_label("Hulp bij het beeld").click()
        entry.get_by_role("link", name="Onderzoek ongelijke takken en de nulleider").click()
        expect(entry.locator("#proef")).to_have_value("onbalans")
        entry.close()
        browser.close()
        assert not errors, errors
    print("Zichtbaarheid, pauze/herstart, minder beweging, toetsenbord en beide ingangen gecontroleerd.")


if __name__ == "__main__":
    main()
