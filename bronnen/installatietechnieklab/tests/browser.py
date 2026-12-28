"""Gerichte browserproeven. Start eerst python3 -m http.server 3000 -d site."""
import os
from shutil import which

from playwright.sync_api import expect, sync_playwright


BASE = os.environ.get("INSTALLATIELAB_URL", "http://127.0.0.1:3000")
ROUTE = f"{BASE}/techniek/installatietechnieklab/"
MODULES = {
    "cv": ("Cv-ketel", "De pomp"),
    "wisselaar": ("Warmtewisselaars", "Tegengesteld aan de warme stroom"),
    "warmtenet": ("Warmtenet", "Warmte doorgeven aan de woning"),
    "zonneboiler": ("Zonneboiler", "Zonlicht omzetten in warmte"),
    "airco": ("Airconditioning", "In de verdamper binnen"),
}
CV_ROUND = [
    "De pomp",
    "De radiator geeft warmte af aan de kamer",
    "Uit waterdamp die condenseert",
    None,
    "Het verdubbelt",
    "De pomp levert minder debiet",
]


def open_module(page, name, mode="vrij"):
    page.goto(f"{ROUTE}#{name}/{mode}")
    expect(page.locator("#beeldtitel")).to_be_visible()
    expect(page.get_by_role("link", name=MODULES[name][0], exact=True)).to_have_attribute("aria-current", "location")


def select_answer(page, text):
    page.get_by_role("radio", name=text, exact=True).check()
    page.get_by_role("button", name="Controleer", exact=True).click()


def module_smoke(page, name, correct):
    open_module(page, name)
    expect(page.locator("#doorsnede .pipe").first).to_be_visible()
    value = page.locator(".metingen dd").first.inner_text()
    assert value and "NaN" not in value

    # Reduced motion uses a paused clock, with a manual step still available.
    expect(page.get_by_role("button", name="Afspelen", exact=True)).to_be_visible()
    first_arrow = page.locator(".flow-arrow").first
    initial_arrow = first_arrow.get_attribute("transform")
    page.get_by_role("button", name="Stap +10 s").click()
    expect(page.locator("#time")).to_have_text("10 s modeltijd")
    assert first_arrow.get_attribute("transform") != initial_arrow
    page.get_by_role("button", name="Opnieuw", exact=True).click()
    expect(page.locator("#time")).to_have_text("0 s modeltijd")

    page.get_by_role("button", name="Grafiek", exact=True).click()
    expect(page.get_by_role("button", name="Grafiek", exact=True)).to_have_attribute("aria-pressed", "true")
    page.get_by_text("Waarden bij de grafiek").click()
    expect(page.locator(".chart-data")).to_be_visible()
    expect(page.locator("#chart-image svg")).to_be_visible()
    if name in {"cv", "zonneboiler", "airco"}:
        page.locator("#chart-choice").select_option("1")
        expect(page.locator(".chart-data")).to_be_visible()
        page.get_by_role("button", name="Stap +10 s").click()
        expect(page.locator(".chart-data")).to_contain_text("10 s")
    page.get_by_role("button", name="Doorsnede", exact=True).click()

    page.get_by_role("button", name="Storing uit").click()
    expect(page.locator(".diagnose-data")).to_be_visible()
    assert page.locator(".diagnose-data tbody tr td").count() >= 2
    page.get_by_role("button", name="Storing actief").click()
    expect(page.locator(".diagnose-data")).to_have_count(0)

    page.get_by_role("tab", name="Uitleg").click()
    expect(page.locator("#step-count")).to_have_text("Stap 1 van 4")
    page.get_by_role("button", name="Volgende →").click()
    expect(page.locator("#step-count")).to_have_text("Stap 2 van 4")
    expect(page.locator(".active-part")).to_have_count(1)
    page.keyboard.press("ArrowRight")
    expect(page.locator("#step-count")).to_have_text("Stap 3 van 4")

    # Oefenen op het model: het beeld blijft staan, de meetwaarden staan eronder.
    page.get_by_role("tab", name="Oefenen").click()
    page.locator(".path [data-start=kijk]").click()
    expect(page.locator("#doorsnede")).to_be_visible()
    expect(page.locator("#oefenmeters")).to_be_visible()
    answer_question(page)
    expect(page.locator("#oef-volgende")).to_be_visible()
    page.locator("#oef-stop").click()


def answer_question(page):
    """Speel één vraag: open de hint als die er is, kies steeds de eerste vrije keuze of vul een fout getal in."""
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
        elif card.locator(".oef-punt").count():
            card.locator(".choice:not(:disabled)").first.click()
        else:
            if not card.locator("input[type=range]").count():
                card.locator("input").fill("123456")
            card.get_by_role("button", name="Controleer", exact=True).click()


def compare_scenarios(page):
    def reading(key):
        return float(page.locator(f"#meter-{key}").inner_text().split()[0].replace(",", "."))

    open_module(page, "cv")
    expect(page.locator("#doorsnede")).to_have_class("condensing")
    page.locator("#preset").select_option("2")
    expect(page.locator("#doorsnede")).not_to_have_class("condensing")

    open_module(page, "wisselaar")
    parallel = reading("heat")
    page.locator("#p-kind").select_option("1")
    counter = reading("heat")
    assert counter > parallel
    expect(page.locator("#bijschrift")).to_contain_text("andere richting")
    page.locator("#p-kind").select_option("2")
    assert reading("heat") > counter
    expect(page.locator("#doorsnede")).to_contain_text("Plaatpakket")

    open_module(page, "warmtenet")
    regular_loss = reading("loss")
    page.locator("#fault").click()
    assert reading("loss") > regular_loss

    open_module(page, "zonneboiler")
    assert reading("collected") > 0
    page.locator("#p-sun").fill("0")
    assert reading("flow") == 0
    assert reading("collected") == 0

    open_module(page, "airco")
    regular_cop = reading("cop")
    page.locator("#preset").select_option("1")
    assert reading("cop") < regular_cop
    assert abs(reading("heatOut") - reading("heatIn") - reading("power")) <= 0.11

def complete_cv(page):
    # Een hele ronde met fouten, hint en tweede kans; daarna staat de beste score in het leerpad.
    open_module(page, "cv", "oefenen")
    page.locator(".path [data-start=voorspel]").click()
    for _ in range(6):
        answer_question(page)
        page.locator("#oef-volgende").click()
    expect(page.locator(".sumgrid")).to_be_visible()
    page.reload()
    expect(page.locator(".path")).to_contain_text("beste:")


def retention_and_playback(page):
    open_module(page, "cv")
    slider = page.get_by_role("slider", name="Pompdebiet")
    slider.focus()
    page.keyboard.press("ArrowRight")
    expect(slider).to_have_value("0.19")
    page.get_by_role("tab", name="Vrij proberen").focus()
    page.keyboard.press("ArrowRight")
    expect(page.get_by_role("tab", name="Uitleg")).to_be_focused()
    page.keyboard.press("ArrowLeft")
    expect(page.get_by_role("tab", name="Vrij proberen")).to_be_focused()
    expect(slider).to_have_value("0.19")
    page.get_by_role("button", name="Afspelen", exact=True).click()
    expect(page.locator("#time")).to_have_text("10 s modeltijd", timeout=2500)
    page.get_by_role("button", name="Pauzeren", exact=True).click()
    paused_time = page.locator("#time").inner_text()
    arrow = page.locator(".flow-arrow").first
    paused_arrow = arrow.get_attribute("transform")
    page.wait_for_timeout(900)
    expect(page.locator("#time")).to_have_text(paused_time)
    expect(arrow).to_have_attribute("transform", paused_arrow)
    open_module(page, "zonneboiler", "uitleg")
    page.get_by_role("button", name="Alle uitleg afspelen").click()
    expect(page.locator("#step-count")).to_have_text("Stap 2 van 4", timeout=26000)
    page.get_by_role("button", name="Pauzeren").click()


def main():
    with sync_playwright() as playwright:
        engine = os.environ.get("INSTALLATIELAB_BROWSER", "chromium")
        executable = which("chromium") if engine == "chromium" else None
        options = {"executable_path": executable} if executable else {}
        browser = getattr(playwright, engine).launch(**options)
        page = browser.new_page(viewport={"width": 1280, "height": 850}, reduced_motion="reduce")
        errors = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.on("response", lambda response: errors.append(f"{response.status} {response.url}") if response.status >= 400 else None)
        page.on("request", lambda request: errors.append(f"Externe aanvraag: {request.url}") if not request.url.startswith(BASE) else None)
        for width in (1280, 390, 320):
            page.goto(ROUTE)
            page.reload()
            page.set_viewport_size({"width": width, "height": 850})
            for name, (_, correct) in MODULES.items():
                module_smoke(page, name, correct)
                assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), (width, name)
                expect(page.get_by_role("link", name="Terug naar Techniek")).to_have_attribute("href", f"{BASE}/index.html#vak-techniek")
            print(f"{engine}: vijf modules, drie werkvormen en diagnose op {width} px")
        page.goto(ROUTE)
        page.reload()
        compare_scenarios(page)
        page.goto(ROUTE)
        page.reload()
        complete_cv(page)
        retention_and_playback(page)
        assert not errors, errors

        private_page = browser.new_page(reduced_motion="reduce")
        private_page.add_init_script("Object.defineProperty(window, 'localStorage', { get() { throw new Error('disabled'); } });")
        open_module(private_page, "airco", "oefenen")
        private_page.locator(".path [data-start=kijk]").click()
        answer_question(private_page)
        expect(private_page.locator("#oef-volgende")).to_be_visible()
        print(f"{engine}: oefenronde, toetsenbord, hervatten tussen tabs, pauze en opslagbeperking")
        browser.close()


if __name__ == "__main__":
    main()
