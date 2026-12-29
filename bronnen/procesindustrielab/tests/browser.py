"""Chromium-proef voor de leerlingroute. Start eerst een HTTP-server met map site."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

URL = os.environ.get("PROCES_PREVIEW", "http://127.0.0.1:3000/techniek/procesindustrielab/")
SCREENSHOTS = os.environ.get("PROCES_SCREENSHOTS")
MODULES = (
    "destillatie", "raffinage", "mengreactor", "buisreactor", "batchreactor", "centrifuge",
    "filtratie", "kristallisatie", "indampen", "gaswassing", "extractie", "fabriek", "appelsap",
)


def capture(target, name, **options):
    if SCREENSHOTS:
        directory = Path(SCREENSHOTS)
        directory.mkdir(parents=True, exist_ok=True)
        target.screenshot(path=str(directory / f"{name}.jpg"), quality=88, **options)


def fits(page, width):
    assert page.evaluate("document.documentElement.scrollWidth") <= width, page.url


def exercise(page):
    page.get_by_role("tab", name="Oefenen").click()
    page.get_by_role("button", name="Start oefenronde").press("Enter")
    expect(page.locator("#dashboard")).to_be_hidden()
    page.get_by_role("button", name="Controleer").click()
    expect(page.locator("#feedback")).to_contain_text("Kies of vul eerst")
    page.get_by_role("radio").nth(1).check()
    page.get_by_role("button", name="Controleer").click()
    expect(page.locator("#feedback")).to_contain_text("Probeer opnieuw")
    # A mode switch preserves the chosen answer and the attempt.
    page.get_by_role("tab", name="Uitleg").click()
    page.get_by_role("tab", name="Oefenen").click()
    expect(page.get_by_role("radio").nth(1)).to_be_checked()
    # Zes modelvragen (#1407): probeer per vraag de keuzes tot het model "Goed!" zegt.
    for i in range(6):
        for keuze in range(3):
            page.get_by_role("radio").nth(keuze).check()
            page.get_by_role("button", name="Controleer").click()
            if "Goed!" in page.locator("#feedback").inner_text():
                break
            expect(page.locator("#feedback")).to_contain_text("Probeer opnieuw")
        expect(page.locator("#feedback")).to_contain_text("Goed!")
        page.get_by_role("button", name="Bekijk je resultaat" if i == 5 else "Volgende vraag →").press("Enter")
    expect(page.locator("#werkblad")).to_contain_text("van 6")
    page.reload()
    expect(page.locator("#werkblad")).to_contain_text("Beste resultaat op dit niveau")

def desktop(browser):
    context = browser.new_context(viewport={"width": 1280, "height": 960}, reduced_motion="reduce", accept_downloads=True)
    page = context.new_page()
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.on("response", lambda response: errors.append(f"{response.status} {response.url}") if response.status >= 400 else None)
    page.on("request", lambda request: errors.append(request.url) if request.url.startswith("http") and not request.url.startswith(URL.split("/techniek/")[0]) else None)
    page.goto(URL)
    expect(page.get_by_role("tab", name="Vrij proberen")).to_have_attribute("aria-selected", "true")
    expect(page.get_by_role("link", name="Terug naar Techniek")).to_have_attribute("href", URL.split("/techniek/")[0] + "/index.html#vak-techniek")
    expect(page.get_by_role("button", name="Beweging starten")).to_be_visible()
    capture(page, "desktop-destillatie")
    capture(page.locator("#stage"), "tegelbron")
    slider = page.get_by_label("Refluxverhouding")
    old = page.locator("#key-readings").inner_text()
    slider.press("ArrowRight")
    assert page.locator("#key-readings").inner_text() != old
    page.get_by_role("tab", name="Vrij proberen").focus()
    page.keyboard.press("ArrowRight")
    expect(page.get_by_role("tab", name="Uitleg")).to_be_focused()
    page.get_by_role("button", name="Volgende →").press("Enter")
    expect(page.locator("#werkblad")).to_contain_text("In de damp zit")
    page.get_by_role("tab", name="Vrij proberen").click()
    expect(slider).to_have_value("2.25")
    page.get_by_role("button", name="Bewaar meting").click()
    page.locator("#fault").select_option("koeling")
    page.get_by_text("Bekijk de diagnose", exact=True).click()
    expect(page.locator("#diagnosis-text")).to_contain_text("productsamenstellingen")
    page.get_by_role("button", name="Bewaar meting").click()
    expect(page.locator("#log-data tbody tr")).to_have_count(2)
    with page.expect_download() as downloaded:
        page.get_by_role("button", name="CSV downloaden").click()
    assert downloaded.value.suggested_filename == "procesindustrielab-destillatie.csv"
    exercise(page)
    for name in MODULES:
        page.locator("#module").select_option(name)
        page.get_by_role("tab", name="Vrij proberen").click()
        expect(page.locator("#dashboard")).to_be_visible()
        expect(page.locator("#stage")).to_have_attribute("role", "img")
        fits(page, 1280)
        page.locator("#fault").select_option(index=1)
        expect(page.locator("#fault-status")).to_contain_text("Storing actief")
        page.get_by_role("tab", name="Uitleg").click()
        page.get_by_role("button", name="Volgende →").click()
        page.get_by_role("tab", name="Oefenen").click()
        page.get_by_role("button", name="Start oefenronde").click()
        expect(page.locator("#prompt")).not_to_be_empty()
        page.get_by_role("button", name="Stoppen").click()

    page.goto(URL + "#batchreactor/vrij")
    clock = page.locator("#model-time")
    clock.focus()
    clock.press("End")
    expect(page.locator("#clock")).to_contain_text("Afgerond")
    expect(page.locator("#mass")).to_contain_text("150 kg")
    page.get_by_role("button", name="Tijd op nul").click()
    page.get_by_role("button", name="Volgende tijdstap").press("Enter")
    expect(clock).to_have_value("1")
    page.get_by_role("button", name="Start tijdproef").click()
    expect(clock).not_to_have_value("1", timeout=3500)
    page.get_by_role("button", name="Pauzeer tijdproef").click()
    page.locator("#curve").select_option(index=1)
    page.get_by_text("Bekijk de tabel bij de grafiek").click()
    expect(page.get_by_role("table").first).to_be_visible()

    page.goto(URL + "#fabriek/vrij")
    page.locator("#fault").select_option("afvoer")
    page.locator("#model-time").press("End")
    expect(page.locator("#timeline")).to_contain_text("Afvoerklep verder open")
    page.get_by_role("button", name="hbo/wo", exact=True).click()
    expect(page.get_by_label("Warmtedoorgang wisselaar")).to_be_visible()
    page.get_by_label("Route productstroom").select_option("Omloop om warmtewisselaar")
    expect(page.locator("#readings")).to_contain_text("22 °C")
    page.get_by_label("Route productstroom").select_option("Via warmtewisselaar")
    page.evaluate("window.scrollTo(0, 0)")
    capture(page, "desktop-fabriek")
    page.locator("#dashboard").scroll_into_view_if_needed()
    capture(page.locator("#dashboard"), "fabriek-dashboard")
    page.locator("#curve").select_option(index=0)
    capture(page.locator("#plots"), "fabriek-grafiek")
    assert not errors, errors
    context.close()


def mobile(browser, width):
    page = browser.new_page(viewport={"width": width, "height": 844}, is_mobile=True, has_touch=True, reduced_motion="reduce")
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.add_init_script("Object.defineProperty(window, 'localStorage', { get() { throw new Error('opslag geblokkeerd') } });")
    page.goto(URL)
    for name in MODULES:
        page.locator("#module").select_option(name)
        for tab in ["Vrij proberen", "Uitleg", "Oefenen"]:
            page.get_by_role("tab", name=tab).click()
            fits(page, width)
    page.goto(URL + "#filtratie/vrij")
    page.get_by_label("Filteropstelling").select_option("Filterbed")
    expect(page.locator("#mass")).to_contain_text("Filtraat")
    page.get_by_role("button", name="Vergroot").click()
    expect(page.get_by_role("dialog")).to_be_visible()
    page.keyboard.press("Escape")
    expect(page.get_by_role("dialog")).to_be_hidden()
    page.get_by_role("button", name="Bewaar meting").click()
    expect(page.locator("#log-info")).to_have_text("Meting 1 bewaard.")
    page.evaluate("window.scrollTo(0, 0)")
    if width == 390:
        capture(page, "mobiel-filterbed")
    assert not errors, errors
    page.close()


with sync_playwright() as playwright:
    browser = playwright.chromium.launch(executable_path=os.environ.get("CHROMIUM_BIN") or None, args=["--no-sandbox"])
    desktop(browser)
    mobile(browser, 390)
    mobile(browser, 320)
    browser.close()
    print("Chromium: 13 modules × 3 werkvormen op 1280, 390 en 320 px. Tijdlijn, oefeningen, meetboek, toetsenbord en opslag gecontroleerd.")
