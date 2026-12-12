"""Gerichte Chromium-proeven. Start eerst python -m http.server 3000 --directory site."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

BASE = os.environ.get("AARDRIJKSKUNDE_BASE", "http://localhost:3000") + "/aardrijkskunde"
OUT = Path(os.environ.get("AARDRIJKSKUNDE_OUT", "/tmp/aardrijkskunde-sessie23"))
OUT.mkdir(parents=True, exist_ok=True)
TOPICS = ["transitie", "migratie", "weer", "klimaat", "rivier", "kust", "gletsjer", "bodem", "handel"]


def screen(page, path):
    page.evaluate("window.scrollTo(0, 0)")
    page.screenshot(path=OUT / path, animations="disabled")


def no_overflow(page):
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1"), page.url


def probe(page, failures):
    page.on("pageerror", lambda error: failures.append(f"{page.url}: {error}"))
    page.on("console", lambda message: failures.append(message.text) if message.type == "error" else None)
    page.on("response", lambda response: failures.append(str(response.status) + " " + response.url)
            if response.status >= 400 else None)
    page.on("request", lambda request: failures.append("Extern verzoek " + request.url)
            if request.url.startswith("http") and not request.url.startswith(BASE.rsplit("/", 1)[0] + "/")
            else None)
    page.route("**/favicon.ico", lambda route: route.fulfill(status=204, body=""))


def onderzoek(page):
    page.goto(f"{BASE}/verdieping/?proef=rivier")
    expect(page.locator("#topic")).to_have_text("Rivierenlandschappen")
    for topic in TOPICS:
        page.locator("#topic-select").select_option(topic)
        expect(page.locator("#metrics dt").first).to_be_visible()
        before = page.locator("#metrics").inner_text()
        page.locator("#preset").select_option("0")
        assert before != page.locator("#metrics").inner_text(), topic
        expect(page.locator("#scene")).to_be_visible()
        assert page.locator("#scene").evaluate(
            "(c) => c.getContext('2d').getImageData(30,40,1,1).data[3] === 255"
        ), topic
        no_overflow(page)
        if topic == "transitie":
            expect(page.locator("#pyramid .age-row")).to_have_count(21)
            page.locator("#age-select").select_option("13")
            expect(page.locator("#age-value")).to_contain_text("65–69")
            screen(page, "02-transitie-desktop.png")
        elif topic == "handel":
            page.get_by_role("button", name="Verwerking", exact=True).click()
            expect(page.locator("#chain-info")).to_contain_text("China")
            screen(page, "06-handel-desktop.png")
        elif topic == "klimaat":
            expect(page.locator(".energy meter")).to_have_count(2)
        elif topic == "rivier":
            page.locator("#preset").select_option("1")
            expect(page.locator("#metrics")).to_contain_text("Overstroomd")
            screen(page, "03-rivier-desktop.png")

    page.locator("#topic-select").select_option("bodem")
    slider = page.locator("#control-regen")
    slider.focus()
    prior = float(slider.input_value())
    page.keyboard.press("ArrowRight")
    assert float(slider.input_value()) == prior + 1
    page.locator("#tab-free").focus()
    page.keyboard.press("ArrowRight")
    expect(page.locator("#tab-explain")).to_be_focused()
    page.locator("#next-step").click()
    expect(page.locator("#steps h3")).to_have_text("Water door het profiel")
    page.locator("#tab-practice").click()
    page.locator("#start-round").click()
    for i in range(6):
        if i == 0:
            page.locator("input[name=answer][value=b]").check()
            page.get_by_role("button", name="Controleer", exact=True).click()
            expect(page.locator("#exercise-feedback")).to_contain_text("Probeer het nog eens")
            page.locator("#tab-free").click()
            assert float(slider.input_value()) == prior + 1
            page.locator("#tab-practice").click()
            expect(page.locator("#exercise-feedback")).to_contain_text("Probeer het nog eens")
        page.locator("input[name=answer][value=a]").check()
        page.get_by_role("button", name="Controleer", exact=True).click()
        expect(page.locator("#exercise-feedback")).to_contain_text("✓ Goed")
        page.locator("#exercise-next").click()
    expect(page.locator("#practice")).to_contain_text("5 van 6 in één keer goed zonder hint. Beheerst.")
    page.reload()
    expect(page.locator("#practice")).to_contain_text("Beste ronde: 5 van 6")
    page.locator("#tab-free").click()
    assert float(slider.input_value()) == prior + 1


def cbs(page, mobile):
    page.goto(f"{BASE}/bevolkingslab/index.html")
    page.get_by_role("link", name="Gemeten bevolking · CBS").click()
    expect(page.locator("#cbs-date")).to_have_text("1 januari 2026")
    expect(page.locator("#cbs-flow-year")).to_have_text("Bevolkingsontwikkeling 2025")
    expect(page.locator("#cbs-flow")).to_contain_text("18.130.208")
    page.locator("#cbs-compare").select_option("1996")
    page.locator("#cbs-unit").select_option("share")
    page.locator("#cbs-age").select_option("13")
    expect(page.locator("#cbs-values")).to_contain_text("2026:")
    expect(page.locator("#cbs-values")).to_contain_text("1996:")
    page.locator("summary", has_text="Tabel bevolkingspiramide").click()
    expect(page.locator("#cbs-table tbody tr")).to_have_count(21)
    no_overflow(page)
    page.locator("summary", has_text="Tabel bevolkingspiramide").click()
    screen(page, "01-cbs-mobiel.png" if mobile else "01-cbs-desktop.png")


def atlas(page):
    page.goto(f"{BASE}/weerlab/wereld.html")
    expect(page.locator("#wereldkaart")).to_be_visible()
    page.locator('[data-layer="regen"]').check()
    page.locator('[data-map="in"]').click()
    page.locator('[data-beeld="3d"]').click()
    expect(page.locator("#beeld-status")).not_to_contain_text("wordt geladen", timeout=15000)
    if page.locator("#wereldbol").is_visible():
        page.locator('[data-beeld="2d"]').click()
    else:
        expect(page.locator("#wereldkaart")).to_be_visible()
    page.locator('[data-kies-locatie="amazone"]').click()
    page.locator("#locatie-info a[href='#regio=amazone']").click()
    expect(page.locator("#regio-scene")).to_have_attribute("data-landschap", "klaar", timeout=15000)
    page.locator("#diagram-vergelijk").select_option("groenland")
    page.locator("#diagram-maand").select_option("6")
    expect(page.locator("#diagram-maandinfo")).to_contain_text("Juli")
    expect(page.locator("#diagram-maandinfo")).to_contain_text("Groenland")
    expect(page.locator("#diagram-beelden canvas")).to_have_count(2)
    page.locator("summary", has_text="Wat verandert hoger op de berg?").click()
    page.locator("#diagram-hoogte").fill("1000")
    expect(page.locator("#diagram-hoogteinfo")).to_contain_text("1.000 m hoger")
    no_overflow(page)
    page.locator(".atlas-diagram").screenshot(path=OUT / "04-klimaatdiagram-mobiel.png")


def water(page):
    page.goto(f"{BASE}/weerlab/?proef=landschap")
    expect(page.locator("#tab-vrij")).to_have_attribute("aria-selected", "true")
    page.locator('[data-scenario="hoog-vochtig"]').click()
    page.locator("#volg-proces").select_option("neerslag")
    expect(page.locator("#scene [data-proces][visibility=visible]")).to_have_count(1)
    assert page.locator("#scene [data-proces=neerslag] path[marker-end]").count() > 0
    page.locator("#volg-proces").select_option("infiltratie")
    page.locator("#focus").select_option("bodem")
    expect(page.locator("#proces-waarneming")).to_contain_text("water zakt")
    page.locator("#kring-pauze").click()
    expect(page.locator("#kring-pauze")).to_have_attribute("aria-pressed", "true")
    no_overflow(page)
    page.locator("#illustratie").screenshot(path=OUT / "05-waterkringloop-mobiel.png", animations="disabled")
    page.locator("#volg-proces").select_option("")
    expect(page.locator("#scene [data-proces=verdamping]")).to_have_attribute("visibility", "visible")


with sync_playwright() as playwright:
    browser = playwright.chromium.launch(executable_path=os.environ.get("CHROMIUM", "/usr/bin/chromium"),
                                         args=["--enable-unsafe-swiftshader"])
    errors = []
    desktop = browser.new_context(viewport={"width": 1280, "height": 940}, reduced_motion="reduce")
    page = desktop.new_page()
    probe(page, errors)
    onderzoek(page)
    cbs(page, False)
    desktop.close()
    mobile = browser.new_context(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True,
                                 device_scale_factor=1, reduced_motion="reduce")
    page = mobile.new_page()
    probe(page, errors)
    cbs(page, True)
    atlas(page)
    water(page)
    page.goto(f"{BASE}/verdieping/?proef=gletsjer")
    expect(page.locator("#metrics")).to_contain_text("Massabalans")
    page.locator("#preset").select_option("1")
    no_overflow(page)
    screen(page, "07-gletsjer-mobiel.png")
    assert page.evaluate("document.getAnimations().filter(a => a.playState === 'running').length") == 0
    mobile.close()
    browser.close()
    assert not errors, "\n".join(errors)
    print(f"Chromium: negen proeven, CBS, atlas en waterkringloop geslaagd. Schermafbeeldingen: {OUT}")
