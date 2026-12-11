"""Gerichte Chromium-proef. Start python3 -m http.server 3000 --directory site."""
import os
import re
from urllib.parse import urlsplit

from playwright.sync_api import expect, sync_playwright


BASE = os.environ.get("OEFENLAB_TEST_URL", "http://127.0.0.1:3000")
ORIGIN = urlsplit(BASE).netloc


def measure(page, label):
    return page.locator("#meting div").filter(has=page.get_by_text(label, exact=True)).locator("dd")


def option(page, field, value):
    page.locator(f"#v-{field}").select_option(value)


def set_range(page, field, value):
    page.locator(f"#v-{field}").evaluate(
        "(el, value) => { el.value = value; el.dispatchEvent(new Event('input', {bubbles:true})); }", value
    )


def open_lab(page, lab, route=""):
    page.goto(f"{BASE}/aardrijkskunde/{lab}/{route}")
    expect(page.get_by_role("tab", name="Vrij proberen")).to_have_attribute("aria-selected", "true")
    expect(page.locator("#doorsnede")).to_have_attribute("aria-label", re.compile(r".+"))
    expect(page.get_by_role("link", name="Terug naar Aardrijkskunde")).to_have_attribute(
        "href", f"{BASE}/index.html#vak-aardrijkskunde"
    )


def fits(page, width):
    assert page.evaluate("document.documentElement.scrollWidth") == width
    expect(page.locator("#doorsnede")).to_be_visible()


def geology(page):
    open_lab(page, "platentektonieklab")
    expect(page.locator("#kaartstatus")).to_contain_text("IJsland")
    page.get_by_role("button", name="Andes op de kaart").focus()
    page.keyboard.press("Enter")
    expect(page.get_by_role("button", name="Andes op de kaart")).to_have_attribute("aria-pressed", "true")
    expect(page.locator("#bijschrift")).to_contain_text("linkerplaat duikt onder")
    page.get_by_role("button", name="Tijdstap").click()
    expect(measure(page, "Naar elkaar toe")).to_have_text("56 km")
    set_range(page, "dip", 60)
    expect(measure(page, "Modeldiepte plaat")).to_have_text("48 km")
    option(page, "boundary", "transform")
    expect(measure(page, "Langs de grens")).to_have_text("56 km")
    expect(page.locator("#v-dip")).to_be_hidden()
    page.get_by_role("tab", name="Uitleg").click()
    page.get_by_role("button", name="Volgende →").click()
    expect(page.get_by_role("heading", name="Volg de trog")).to_be_visible()
    page.get_by_role("tab", name="Uitleg").focus()
    page.keyboard.press("ArrowLeft")
    expect(page.get_by_role("tab", name="Vrij proberen")).to_have_attribute("aria-selected", "true")
    expect(page.locator("#v-boundary")).to_have_value("transform")
    expect(measure(page, "Langs de grens")).to_have_text("56 km")

    page.locator("#module").select_option("aardbeving")
    expect(page.locator("#kaartpaneel")).to_be_hidden()
    for _ in range(5):
        page.get_by_role("button", name="Tijdstap").click()
    expect(page.locator("#bijschrift")).to_contain_text("De P-golf is aangekomen")
    for _ in range(3):
        page.get_by_role("button", name="Tijdstap").click()
    expect(page.locator("#bijschrift")).to_contain_text("P- en S-golf zijn bij het station")

    page.locator("#module").select_option("tsunami")
    set_range(page, "lift", 0)
    expect(page.get_by_role("button", name="Tijdstap")).to_be_disabled()
    expect(page.locator("#bijschrift")).to_contain_text("ontstaat geen tsunami")
    set_range(page, "lift", 2)
    old = measure(page, "Berekende aankomst").inner_text()
    set_range(page, "shelf", 40)
    assert measure(page, "Berekende aankomst").inner_text() != old
    fits(page, 1280)


def hydraulics(page):
    open_lab(page, "waterbouwlab")
    page.get_by_role("button", name="Open rechterdeur").click()
    expect(page.locator("#melding")).to_contain_text("waterstanden")
    page.get_by_role("button", name="Open linkerdeur").click()
    tick = page.get_by_role("button", name="Tijdstap")
    tick.click()
    page.get_by_role("button", name="Vaar schip").click()
    tick.click()
    tick.click()
    page.get_by_role("button", name="Sluit deur").click()
    tick.click()
    set_range(page, "flow", 36)
    page.get_by_role("button", name="Vul kolk", exact=True).click()
    for _ in range(5):
        tick.click()
    expect(measure(page, "Kolkpeil")).to_have_text("3 m")
    page.get_by_role("button", name="Open rechterdeur").click()
    tick.click()
    page.get_by_role("button", name="Vaar schip").click()
    tick.click()
    tick.click()
    expect(page.locator("#bijschrift")).to_contain_text("afvoerkanaal")

    page.locator("#module").select_option("dijk")
    expect(page.locator("#bijschrift")).to_contain_text("zand meekomen")
    tick.click()
    length = measure(page, "Modelkanaaltje").inner_text()
    assert length != "0 m"
    old = measure(page, "Kwel per meter").inner_text()
    set_range(page, "cutoff", 7)
    assert measure(page, "Kwel per meter").inner_text() != old
    option(page, "exit", "filter")
    expect(page.locator("#bijschrift")).to_contain_text("houdt zand tegen")
    tick.click()
    expect(measure(page, "Modelkanaaltje")).to_have_text(length)

    page.locator("#module").select_option("polder")
    tick.click()
    expect(measure(page, "Modeltijd")).to_have_text("1 uur")
    set_range(page, "pumps", 0)
    expect(measure(page, "Afvoer")).to_have_text("0 m³/s")

    page.locator("#module").select_option("zuivering")
    old = measure(page, "Concentratie uit").inner_text()
    set_range(page, "air", 0)
    assert measure(page, "Concentratie uit").inner_text() != old
    tick.click()
    expect(page.locator("#bijschrift")).to_contain_text("voorbezinking")
    fits(page, 390)


ANSWERS = {
    "platentektonieklab": {
        "Welke richting hoort bij een divergente grens?": "Uit elkaar",
        "Welke beweging past bij San Andreas?": "Langs elkaar",
        "Welke korst is gemiddeld dunner?": "Oceanische korst",
        "Wat gebeurt er met nieuwe korst bij een mid-oceanische rug?": "Ze schuift naar twee kanten weg",
        "Welke grens past bij de Himalaya?": "Convergent",
        "Waar ligt in dit model de jongste oceaankorst?": "Bij de rug",
    },
    "waterbouwlab": {
        "Waarom heeft een schutsluis een kolk?": "Om een schip met het water naar een ander peil te brengen",
        "Wanneer kan de deur aan de hoge kant open?": "Als de kolk hetzelfde peil heeft als de hoge kant",
        "Wat doet een gemaal?": "Water van de polder naar hoger buitenwater pompen",
        "Wat is kwel?": "Grondwater dat van onderen opwelt",
        "Wat houdt een rooster in een rioolwaterzuivering tegen?": "Doekjes en ander grof vuil",
        "Waar ligt in stil water de grootste waterdruk?": "Op de grootste diepte",
    },
}


def exercise(page, lab):
    page.get_by_role("tab", name="Oefenen").click()
    page.get_by_role("button", name="Start Basis", exact=False).click()
    for i in range(6):
        correct = ANSWERS[lab][page.locator("#vraagkop").inner_text()]
        if i == 0:
            page.locator("label.answer").filter(has_not_text=correct).first.click()
            page.get_by_role("button", name="Controleer").click()
            expect(page.locator("#feedback")).to_contain_text("Niet goed")
        page.get_by_role("radio", name=correct, exact=True).check()
        if i == 0:
            page.get_by_role("tab", name="Vrij proberen").click()
            page.get_by_role("tab", name="Oefenen").click()
            expect(page.get_by_role("radio", name=correct, exact=True)).to_be_checked()
        page.get_by_role("button", name="Controleer").click()
        expect(page.locator("#feedback")).to_contain_text("Goed!")
        page.get_by_role("button", name="Bekijk je resultaat" if i == 5 else "Volgende vraag →").click()
    expect(page.get_by_text("5 van 6 foutloos.")).to_be_visible()
    page.reload()
    expect(page.get_by_text("✓ Beheerst", exact=True)).to_be_visible()


def guard(page, errors):
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.on("console", lambda message: errors.append(message.text) if message.type == "error" else None)
    page.on("request", lambda request: errors.append(request.url) if
            urlsplit(request.url).scheme in {"http", "https"} and urlsplit(request.url).netloc != ORIGIN else None)
    page.on("response", lambda response: errors.append(f"{response.status} {response.url}") if response.status >= 400 else None)


def main():
    with sync_playwright() as pw:
        chromium = os.environ.get("OEFENLAB_CHROMIUM", "/usr/bin/chromium")
        browser = pw.chromium.launch(executable_path=chromium)
        errors = []
        desktop = browser.new_page(viewport={"width": 1280, "height": 900})
        guard(desktop, errors)
        geology(desktop)
        # Verify a real animation advances and pauses as well as manual time steps.
        desktop.locator("#module").select_option("ijsland")
        play = desktop.get_by_role("button", name="Afspelen")
        play.click()
        expect(measure(desktop, "Modeltijd")).not_to_have_text("0 miljoen jaar")
        desktop.get_by_role("button", name="Pauzeren").click()
        exercise(desktop, "platentektonieklab")
        desktop.goto(f"{BASE}/aardrijkskunde/waterbouwlab/#zuivering/uitleg")
        desktop.get_by_role("button", name="Stap 3: Geef micro-organismen lucht").click()
        expect(desktop.locator("#bijschrift")).to_contain_text("beluchting")
        mobile = browser.new_page(viewport={"width": 390, "height": 844},
                                  is_mobile=True, has_touch=True, reduced_motion="reduce")
        guard(mobile, errors)
        hydraulics(mobile)
        expect(mobile.get_by_role("button", name="Afspelen")).to_be_hidden()
        exercise(mobile, "waterbouwlab")
        open_lab(mobile, "platentektonieklab")
        mobile.get_by_role("button", name="Japan op de kaart").tap()
        expect(mobile.locator("#kaartstatus")).to_contain_text("Japan")
        option(mobile, "olderOcean", "left")
        expect(mobile.locator("#bijschrift")).to_contain_text("linkerplaat duikt onder")
        fits(mobile, 390)
        mobile.set_viewport_size({"width": 320, "height": 720})
        for lab in ANSWERS:
            open_lab(mobile, lab)
            fits(mobile, 320)
        blocked = browser.new_page()
        guard(blocked, errors)
        blocked.add_init_script("Object.defineProperty(window, 'localStorage', { get() { throw new Error('test'); } });")
        for lab in ANSWERS:
            open_lab(blocked, lab)
            blocked.get_by_role("tab", name="Oefenen").click()
            expect(blocked.get_by_role("heading", name="Leerpad")).to_be_visible()
        assert not errors, errors
    print("Chromium: beide labs, 1280/390/320 px, modelbediening, leren, lokale opslag en netwerk OK.")


if __name__ == "__main__":
    main()
