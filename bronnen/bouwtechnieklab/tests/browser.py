"""Gerichte leerlingproef. Start vooraf een HTTP-server met site/ als root."""
import os
from pathlib import Path
from urllib.parse import urlparse

from playwright.sync_api import expect, sync_playwright

ROOT = Path(__file__).resolve().parents[3]
BASE = os.environ.get("OEFENLAB_URL", "http://127.0.0.1:3000").rstrip("/")
URL = f"{BASE}/techniek/bouwtechnieklab/"
MODULES = ("beton", "voorspanning", "fundering", "balk", "vakwerk", "brug")


def schuif(page, naam, waarde):
    page.locator(f"#regel-{naam}").evaluate(
        "(el, waarde) => { el.value = waarde; el.dispatchEvent(new Event('input', { bubbles: true })); }",
        waarde,
    )


def les(page, id):
    page.select_option("#module", id)
    page.get_by_role("tab", name="Uitleg").click()
    for _ in range(3):
        page.get_by_role("button", name="Volgende →").click()
    expect(page.locator('[aria-current="step"]')).to_have_text("4")
    page.get_by_role("tab", name="Vrij proberen").click()


def modelproeven(page):
    # Beton: controleer ook de ondersteuningstekst op de getekende reactiewaarden.
    assert page.locator("#constructie text").all_text_contents().count("13 kN") == 2
    schuif(page, "staal", 0)
    expect(page.locator("#grens")).to_contain_text("ongewapend")
    schuif(page, "staal", 1000)
    expect(page.locator("#grens")).to_be_hidden()
    page.select_option("#grafiek-keuze", "1")
    meetpunt = page.locator("#meetpunt")
    meetpunt.focus()
    voor = meetpunt.get_attribute("aria-valuetext")
    meetpunt.press("ArrowRight")
    assert meetpunt.get_attribute("aria-valuetext") != voor

    page.select_option("#module", "voorspanning")
    schuif(page, "P", 0)
    expect(page.locator("#caption")).to_contain_text("omhoog")
    schuif(page, "excentriciteit", 0)
    expect(page.locator("#caption")).to_contain_text("vrijwel niet uit")
    expect(page.locator("#metingen")).to_contain_text("Werkzame kabelkracht")

    page.select_option("#module", "fundering")
    expect(page.locator("#metingen")).to_contain_text("80 kPa")
    page.select_option("#regel-type", "plaat")
    expect(page.locator("#metingen")).to_contain_text("40 kPa")
    page.select_option("#regel-type", "paal")
    expect(page.locator("#metingen")).to_contain_text("Via de mantel per paal")
    schuif(page, "diepte", 5)
    expect(page.locator("#caption")).to_contain_text("bovenlaag")
    schuif(page, "diepte", 7)
    expect(page.locator("#caption")).to_contain_text("vaste laag")

    page.select_option("#module", "balk")
    page.select_option("#regel-steun", "vast")
    expect(page.locator("#caption")).to_contain_text("bovenrand op trek")
    expect(page.locator("#metingen")).to_contain_text("inklemming")
    page.select_option("#grafiek-keuze", "2")
    expect(page.locator("#grafiek")).to_have_attribute("aria-label", "Dwarskracht")

    page.select_option("#module", "vakwerk")
    page.select_option("#regel-v2", "-")
    expect(page.locator("#grens")).to_contain_text("Instabiel")
    page.select_option("#regel-v2", "\\")
    expect(page.locator("#grens")).to_be_hidden()
    page.select_option("#regel-staaf", "6")
    expect(page.locator("#metingen")).to_contain_text("Staaf 7 · druk")

    page.select_option("#module", "brug")
    for type_, waarde in [
        ("ligger", "Grootste buigend moment"), ("boog", "Horizontale reactie"),
        ("vakwerk", "Hoogste benutting"), ("hang", "Hoogste kabeltrek")
    ]:
        page.select_option("#regel-type", type_)
        expect(page.locator("#metingen")).to_contain_text(waarde)
        expect(page.locator("#grafiek line").first).to_be_attached()


def ronde(page):
    page.select_option("#module", "balk")
    page.get_by_role("tab", name="Oefenen").click()
    page.get_by_role("button", name="Start", exact=True).click()
    expect(page.locator("#meetvak")).to_be_hidden()
    page.locator("#reken-antwoord").fill("12")
    page.locator("#reken-antwoord").press("Enter")
    expect(page.locator("#feedback")).to_contain_text("Nog niet goed")
    page.locator("#reken-antwoord").fill("10")
    page.get_by_role("tab", name="Vrij proberen").click()
    expect(page.locator("#regel-steun")).to_have_value("vast")
    page.get_by_role("tab", name="Oefenen").click()
    expect(page.locator("#reken-antwoord")).to_have_value("10")
    page.locator("#reken-antwoord").press("Enter")
    expect(page.locator("#feedback")).to_contain_text("rechter reactie")
    expect(page.locator("#meetvak")).to_be_visible()

    def volgende():
        page.get_by_role("button", name="Volgende vraag →").click()

    def controleer():
        page.get_by_role("button", name="Controleer").click()
        expect(page.locator("#feedback")).to_contain_text("✓ Goed.")

    volgende()
    schuif(page, "positie", 75)
    controleer()
    volgende()
    page.get_by_role("radio", name="Boven", exact=True).check()
    controleer()
    volgende()
    schuif(page, "h", 440)
    controleer()
    volgende()
    page.locator("#reken-antwoord").fill("-48")
    controleer()
    volgende()
    schuif(page, "q", 8)
    controleer()
    page.get_by_role("button", name="Bekijk je resultaat").click()
    expect(page.locator("#werkblad")).to_contain_text("5 van 6")
    page.reload()
    expect(page.locator("#werkblad")).to_contain_text("Beste ronde op dit apparaat: 5 van 6.")


def animatie(page):
    page.select_option("#module", "brug")
    page.get_by_role("tab", name="Vrij proberen").click()
    page.select_option("#regel-type", "hang")
    page.get_by_role("button", name="Beweeg de last").click()
    expect(page.locator("#pauze")).to_be_visible()
    page.locator("#pauze").click()
    expect(page.locator("#pauze")).to_have_attribute("aria-pressed", "true")
    beeld = page.locator("#constructie").inner_html()
    page.wait_for_timeout(175)
    assert page.locator("#constructie").inner_html() == beeld
    page.locator("#pauze").click()
    expect(page.locator("#pauze")).to_be_hidden(timeout=6500)
    expect(page.locator("#regel-positie")).to_have_value("100")


def mobiel(browser, breedte):
    page = browser.new_page(viewport={"width": breedte, "height": 820}, has_touch=True, is_mobile=True)
    page.emulate_media(reduced_motion="reduce")
    page.goto(URL)
    for id in MODULES:
        page.select_option("#module", id)
        expect(page.locator("#regel-P")).to_be_visible()
        assert page.evaluate("document.documentElement.scrollWidth === innerWidth"), (breedte, id)
        assert page.locator("#regel-P").bounding_box()["height"] >= 44
    page.locator("#tab-vrij").focus()
    page.keyboard.press("ArrowRight")
    expect(page.locator("#tab-uitleg")).to_be_focused()
    expect(page.locator("#tab-uitleg")).to_have_attribute("aria-selected", "true")
    expect(page.get_by_role("button", name="Alle uitleg afspelen")).to_be_hidden()
    page.close()


def hoofdproef(browser):
    page = browser.new_page(viewport={"width": 1280, "height": 900})
    fouten = []
    page.on("pageerror", lambda fout: fouten.append(str(fout)))
    page.on("response", lambda r: fouten.append(r.url) if r.status >= 400 else None)
    page.on("request", lambda r: fouten.append(r.url) if urlparse(r.url).netloc != urlparse(BASE).netloc else None)
    page.goto(URL)
    expect(page.get_by_role("tab", name="Vrij proberen")).to_have_attribute("aria-selected", "true")
    expect(page.get_by_role("link", name="Terug naar Techniek")).to_have_attribute("href", f"{BASE}/index.html#vak-techniek")
    modelproeven(page)
    for id in MODULES:
        les(page, id)
    ronde(page)
    animatie(page)
    page.add_script_tag(path=str(ROOT / "tools/vendor/axe.min.js"))
    ernstige = page.evaluate("""
      async () => (await axe.run()).violations
        .filter(v => ['serious', 'critical'].includes(v.impact))
        .map(v => [v.id, v.nodes.map(n => n.target)])
    """)
    assert not ernstige, ernstige
    assert not fouten, fouten
    page.close()


with sync_playwright() as pw:
    chromium_bin = os.environ.get("CHROMIUM_BIN", "/usr/bin/chromium")
    browser = pw.chromium.launch(executable_path=chromium_bin, args=["--no-sandbox"])
    hoofdproef(browser)
    for breedte in (390, 320):
        mobiel(browser, breedte)
    page = browser.new_page()
    page.add_init_script("Object.defineProperty(window, 'localStorage', { get() { throw new Error('Geblokkeerd'); } });")
    page.goto(f"{URL}#voorspanning/vrij")
    expect(page.get_by_role("heading", name="Voorgespannen beton")).to_be_visible()
    expect(page.locator("#metingen")).to_contain_text("Werkzame kabelkracht")
    browser.close()
    print("Chromium: alle modules en lesstappen, animatie, meetcursor, oefenronde, 1280/390/320 px, axe en geblokkeerde opslag geslaagd.")
