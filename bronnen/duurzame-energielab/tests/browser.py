"""Gerichte Chromium-proef. Start vooraf een HTTP-server met site/ als documentroot."""

import os
import shutil
from playwright.sync_api import expect, sync_playwright

URL = os.environ.get("BASE_URL", "http://127.0.0.1:3000") + "/techniek/duurzame-energielab/"
MODULES = {
    "zonnepanelen": ("shade", "50", ["Opbrengstgrafiek"]),
    "pv-installaties": ("wiring", "parallel", ["PV-curve", "IV-curve"]),
    "windenergie": ("speed", "26", ["Vermogenscurve"]),
    "elektrolyse": ("current", "0", ["H₂-productie", "Energiegebruik"]),
    "energieopslag": ("technology", "warmte", ["Vergelijkingsgrafiek"]),
    "energiesysteem": ("hour", "19", ["Uurvermogen", "Voorraad"]),
}


def param(page, key, value):
    field = page.locator(f"#param-{key}")
    if field.evaluate("element => element.tagName") == "SELECT":
        field.select_option(value)
    else:
        field.fill(value)


def switch_view(page, view):
    button = page.get_by_role("button", name=view, exact=True)
    button.click()
    expect(button).to_have_attribute("aria-pressed", "true")


def check_width(page):
    assert page.evaluate("document.documentElement.scrollWidth === innerWidth")


def check_modules(page):
    page.goto(URL)
    expect(page.get_by_role("tab", name="Vrij proberen")).to_have_attribute("aria-selected", "true")
    for module, (key, value, plots) in MODULES.items():
        page.locator("#module").select_option(module)
        expect(page.locator("#stage svg")).to_be_visible()
        assert page.locator("#stage svg").get_attribute("aria-label")
        initial = page.locator("#caption").inner_text()
        param(page, key, value)
        assert page.locator("#caption").inner_text() != initial
        for plot in plots:
            switch_view(page, plot)
            expect(page.locator(".curve-key")).to_be_visible()
        switch_view(page, "Energiebalans")
        expect(page.locator(".balance-key")).to_be_visible()
        check_width(page)
        page.get_by_role("tab", name="Uitleg").click()
        total = 5 if module == "zonnepanelen" else 3  # Zonnepanelen: twee stappen over hellingshoek en richting
        expect(page.get_by_text(f"Stap 1 van {total}")).to_be_visible()
        for step in range(2, total + 1):
            page.get_by_role("button", name="Volgende →", exact=True).click()
            expect(page.get_by_text(f"Stap {step} van {total}")).to_be_visible()
        page.get_by_role("tab", name="Vrij proberen").click()
        expect(page.locator(f"#param-{key}")).to_have_value(value)
        switch_view(page, "Doorsnede")
        check_width(page)


def check_scenarios(page):
    page.goto(URL + "#pv-installaties/vrij")
    page.locator("#reset").click()
    expect(page.locator("#caption")).to_contain_text("De diode om de beschaduwde groep geleidt")
    param(page, "bypass", "uit")
    expect(page.locator("#caption")).to_contain_text("geen stroom door de bypass")
    expect(page.locator("#param-voltage")).to_be_disabled()
    param(page, "tracking", "vast")
    expect(page.locator("#param-voltage")).to_be_enabled()
    param(page, "voltage", "18")
    expect(page.locator("#caption")).to_contain_text("18 V")

    page.goto(URL + "#energieopslag/vrij")
    for route in ["pomp", "waterstof", "warmte", "accu"]:
        param(page, "technology", route)
        for phase in ["laden", "bewaren", "ontladen"]:
            param(page, "phase", phase)
            expect(page.locator("#stage svg")).to_contain_text(phase.capitalize())
    page.get_by_text("Vergelijk de vier routes", exact=True).click()
    assert page.locator("tbody tr").count() == 4

    page.goto(URL + "#energiesysteem/vrij")
    page.get_by_text("Meetreeks van 24 uur", exact=True).click()
    assert page.locator("tbody tr").count() == 24
    param(page, "hour", "19")
    expect(page.locator(".current-hour")).to_contain_text("19:00")
    page.get_by_text("Meetreeks van 24 uur", exact=True).click()
    param(page, "hour", "21")
    page.locator("#day-play").click()
    expect(page.locator("#param-hour")).to_have_value("23", timeout=5000)
    expect(page.locator("#day-play")).to_contain_text("Speel etmaal af")
    page.locator("#stage").scroll_into_view_if_needed()
    expect(page.locator("[data-animatie-pauze]")).to_be_visible()
    page.locator("[data-animatie-pauze]").click()
    expect(page.locator("[data-animatie-pauze]")).to_have_attribute("aria-pressed", "true")
    assert page.locator("#stage .stream").first.evaluate("el => getComputedStyle(el).animationPlayState") == "paused"
    page.locator("[data-animatie-opnieuw]").click()
    expect(page.locator("#param-hour")).to_have_value("0")


def answer_question(page):
    """Speel één vraag van de oefenmotor: hint openen, eerste vrije keuze of een fout getal."""
    for _ in range(12):
        card = page.locator(".oef-actief")
        if not card.count():
            return
        hint = card.locator(".oef-hintknop")
        if hint.count():
            expect(card.locator(".oef-hint")).to_be_hidden()
            hint.click()
            expect(card.locator(".oef-hint")).to_be_visible()
        if card.locator(".choice:not(:disabled)").count():
            card.locator(".choice:not(:disabled)").first.click()
        else:
            if not card.locator("input[type=range]").count():
                card.locator("input").fill("123456")
            card.get_by_role("button", name="Controleer", exact=True).click()


def check_exercise(page):
    # Oefenen op het model: beeld blijft zichtbaar, een fout krijgt een tweede kans, voortgang wordt bewaard.
    page.goto(URL + "#zonnepanelen/vrij")
    page.reload()
    page.get_by_role("tab", name="Vrij proberen").focus()
    page.keyboard.press("Home")
    expect(page.get_by_role("tab", name="Oefenen")).to_be_focused()
    page.locator(".path [data-start=voorspel]").click()
    expect(page.locator("#stage svg")).to_be_visible()
    card = page.locator(".oef-actief")
    card.locator(".choice:not(:disabled)").first.click()
    if page.locator(".oef-actief .fb.bad").count():
        expect(page.locator(".oef-actief .fb.bad")).to_contain_text("Probeer het nog een keer")
    for _ in range(6):
        answer_question(page)
        page.locator("#oef-volgende").click()
    expect(page.locator(".sumgrid")).to_be_visible()
    page.reload()
    expect(page.locator(".path")).to_contain_text("beste:")


def run():
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(
            executable_path=os.environ.get("CHROMIUM_PATH") or shutil.which("chromium"),
            args=["--no-sandbox"],
        )
        for width in [1280, 390, 320]:
            page = browser.new_page(viewport={"width": width, "height": 900}, has_touch=width < 500)
            issues = []
            page.on("pageerror", lambda error: issues.append(str(error)))
            page.on("response", lambda response: issues.append(f"{response.status} {response.url}") if response.status >= 400 else None)
            check_modules(page)
            if width == 1280:
                check_scenarios(page)
            if width == 390:
                check_exercise(page)
                page.emulate_media(reduced_motion="reduce")
                page.goto(URL + "#windenergie/vrij")
                assert page.locator("#stage .rotor-zij").first.evaluate("el => getComputedStyle(el).animationName") == "none"
                page.goto(URL + "#energiesysteem/vrij")
                expect(page.locator("#day-play")).to_be_hidden()
            assert not issues, issues
            page.close()
            print(f"Chromium {width} px: geslaagd")
        page = browser.new_page()
        page.add_init_script("Object.defineProperty(window, 'localStorage', { get() { throw new Error('test'); } })")
        page.goto(URL + "#energieopslag/vrij")
        expect(page.locator("#stage svg")).to_be_visible()
        page.get_by_role("tab", name="Oefenen").click()
        expect(page.get_by_role("heading", name="Leerpad · Energieopslag")).to_be_visible()
        browser.close()
        print("Geblokkeerde lokale opslag: geslaagd")


if __name__ == "__main__":
    run()
