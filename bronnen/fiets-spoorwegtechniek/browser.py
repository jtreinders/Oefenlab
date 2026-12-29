"""Gerichte proeven voor de twee labs. Start de statische site vooraf op poort 3000."""
import argparse
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import expect, sync_playwright

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("--url", default="http://127.0.0.1:3000")
parser.add_argument("--chromium", default="/usr/bin/chromium")
parser.add_argument("--screenshots", type=Path)
args = parser.parse_args()
root = Path(__file__).resolve().parents[2]
labs = {
    "fietstechnieklab": ["derailleur", "ketting", "naaf", "vrijloop", "remmen", "elektrische-fiets", "dynamica", "rijweerstand", "trapfrequentie"],
    "spoorwegtechnieklab": ["elektrische-tractie", "diesel-elektrisch", "spoorvoeding", "luchtrem", "wiel-rail", "draaistel", "wissels", "treinbeveiliging", "remweg"],
}


def go(page, lab, fragment=""):
    page.goto(f"{args.url}/techniek/{lab}/" + fragment)
    expect(page.locator("#module option")).to_have_count(len(labs[lab]))


def fit(page):
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), page.url


def check_a11y(page):
    page.add_script_tag(path=str(root / "tools/vendor/axe.min.js"))
    report = page.evaluate("async () => (await axe.run()).violations")
    serious = [(item["id"], [node["target"] for node in item["nodes"]])
               for item in report if item["impact"] in ("critical", "serious")]
    assert not serious, serious


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=args.chromium, args=["--no-sandbox"])
    desktop = browser.new_context(viewport={"width": 1440, "height": 1000}, reduced_motion="reduce")
    page = desktop.new_page()
    errors = []
    network = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.on("response", lambda r: network.append(r.url) if r.status >= 400 else None)
    page.on("request", lambda r: network.append(r.url) if urlparse(r.url).netloc not in ("", urlparse(args.url).netloc) else None)
    for lab, modules in labs.items():
        go(page, lab)
        expect(page.get_by_role("tab", name="Vrij proberen")).to_have_attribute("aria-selected", "true")
        expect(page.get_by_role("link", name="Terug naar Techniek")).to_be_visible()
        for index, module in enumerate(modules):
            page.select_option("#module", str(index))
            page.get_by_role("tab", name="Vrij proberen").click()
            expect(page.locator("#work h2")).to_be_visible()
            fit(page)
            expect(page.locator("#meters dd").first).to_be_visible()
            assert "NaN" not in page.locator("#meters").inner_text()
            expect(page.locator("#pause")).to_have_text("Afspelen")
            before = page.locator("#stage").evaluate("c => c.toDataURL()")
            page.select_option("#parts", "1")
            assert before != page.locator("#stage").evaluate("c => c.toDataURL()")
            page.select_option("#zoom", "1.25")
            page.get_by_role("button", name="Buitenaanzicht").click()
            expect(page.locator("#stage")).to_have_attribute("aria-label", "Buitenaanzicht van " + page.locator("#work h2").inner_text())
            page.get_by_role("button", name="Buitenaanzicht").click()
            page.select_option("#zoom", "1")
            page.select_option("#parts", "-1")
            page.get_by_text("Meetgrafiek", exact=True).click()
            expect(page.locator("#plot-note")).not_to_be_empty()
            page.get_by_text("Meetgrafiek", exact=True).click()
            page.get_by_role("tab", name="Uitleg").click()
            expect(page.get_by_text("Stap 1 van", exact=False)).to_be_visible()
            page.get_by_role("button", name="Volgende →").click()
            expect(page.get_by_text("Stap 2 van", exact=False)).to_be_visible()
            page.get_by_role("tab", name="Oefenen").click()
            page.locator(".path [data-start]").first.click()
            expect(page.locator("#stage")).to_be_visible()
            kaart = page.locator(".oef-actief")
            if kaart.locator(".choice:not(:disabled)").count():
                kaart.locator(".choice:not(:disabled)").first.click()
            else:
                kaart.get_by_role("button", name="Controleer", exact=True).click()
            assert page.locator("#work .fb:not(:empty)").count()
            page.get_by_role("tab", name="Vrij proberen").click()
            if module == "luchtrem":
                page.select_option("#param-mode", "1")
                for _ in range(10):
                    page.get_by_role("button", name="Stap +0,1 s").click()
                assert page.locator("#meters dd").first.inner_text() != "5 bar"
            if module == "wissels":
                page.select_option("#param-route", "1")
                page.get_by_role("button", name="Laat trein passeren").click()
                for _ in range(12):
                    page.get_by_role("button", name="Stap +0,1 s").click()
                expect(page.locator("#meters dd").nth(0)).to_have_text("Afbuigend")
                expect(page.locator("#meters dd").nth(1)).to_have_text("Ja")
            if args.screenshots:
                if module in ("rijweerstand", "treinbeveiliging", "draaistel"):
                    increments = {"rijweerstand": 115, "treinbeveiliging": 16, "draaistel": 8}
                    page.evaluate("""n => {
                      for(let i=0;i<n;i++) document.querySelector('[data-action=step]').click();
                    }""", increments[module])
                args.screenshots.mkdir(parents=True, exist_ok=True)
                page.evaluate("document.fonts.ready")
                page.locator("#stage").screenshot(path=args.screenshots / f"{module}.png", scale="css")
        print(lab + f": {len(modules)} modules × 3 werkvormen, beeldbediening en meetgrafiek")

    go(page, "fietstechnieklab", "#derailleur/vrij")
    amount = page.locator("#param-rear")
    amount.focus()
    amount.press("ArrowRight")
    expect(amount).to_have_value("19")
    page.locator("#tab-vrij").focus()
    page.keyboard.press("ArrowRight")
    expect(page.locator("#tab-uitleg")).to_be_focused()
    page.get_by_role("tab", name="Vrij proberen").click()
    expect(amount).to_have_value("19")
    page.reload()
    expect(amount).to_have_value("19")
    check_a11y(page)
    if args.screenshots:
        page.screenshot(path=args.screenshots / "desktop-derailleur.png", full_page=True, scale="css")

    # Oefenen op het model (uitgebreid getest in bronnen/tests/techniek-werkbank-oefenen-browser.py):
    # een hele ronde met steeds het eerste antwoord, daarna blijft de voortgang na herladen staan.
    page.get_by_role("tab", name="Oefenen").click()
    page.locator(".path [data-start]").first.click()
    expect(page.locator("#stage")).to_be_visible()
    for _ in range(80):
        if page.locator(".sumgrid").count():
            break
        if page.locator("#oef-volgende").count():
            page.locator("#oef-volgende").click()
            continue
        kaart = page.locator(".oef-actief")
        if kaart.locator(".choice:not(:disabled)").count():
            kaart.locator(".choice:not(:disabled)").first.click()
        elif kaart.locator("input:not([type=range])").count():
            kaart.locator("input").fill("1")
            kaart.get_by_role("button", name="Controleer", exact=True).click()
        else:
            kaart.get_by_role("button", name="Controleer", exact=True).click()
    expect(page.locator(".reslist li")).to_have_count(6)
    page.reload()
    expect(page.locator("#work .path")).to_contain_text("beste:")
    assert not errors, errors
    assert not network, network

    for size, touch in (({"width": 768, "height": 1024}, True), ({"width": 390, "height": 844}, True),
                        ({"width": 320, "height": 820}, True)):
        context = browser.new_context(viewport=size, is_mobile=touch, has_touch=touch,
                                      device_scale_factor=1, reduced_motion="reduce")
        phone = context.new_page()
        for lab, sample in (("fietstechnieklab", "remmen"), ("spoorwegtechnieklab", "luchtrem")):
            go(phone, lab, "#" + sample + "/vrij")
            fit(phone)
            stage = phone.locator("#stage")
            assert stage.bounding_box()["y"] < phone.locator("#work").bounding_box()["y"]
            phone.get_by_role("button", name="Stap +0,1 s").tap()
            phone.get_by_role("tab", name="Uitleg").tap()
            expect(phone.get_by_text("Stap 1 van", exact=False)).to_be_visible()
            fit(phone)
            phone.get_by_role("tab", name="Oefenen").tap()
            phone.locator(".path [data-start]").first.tap()
            expect(phone.locator(".qhead")).to_contain_text("vraag 1 van 6")
            phone.evaluate("scrollTo(0, 0)")
            assert stage.bounding_box()["y"] < phone.locator(".oef-card").bounding_box()["y"], "beeld niet boven de vraag"
            fit(phone)
        if args.screenshots and size["width"] == 390:
            go(phone, "spoorwegtechnieklab", "#luchtrem/vrij")
            phone.select_option("#param-mode", "1")
            for _ in range(13):
                phone.get_by_role("button", name="Stap +0,1 s").tap()
            check_a11y(phone)
            phone.screenshot(path=args.screenshots / "telefoon-luchtrem.png", scale="css")
        context.close()
    print("320/390/768 px touch, toetsenbordtabs, blijvende instellingen en axe op twee pagina's")

    blocked = browser.new_context(reduced_motion="reduce")
    blocked.add_init_script("Object.defineProperty(window, 'localStorage', {get: () => {throw Error('disabled')}})")
    no_storage = blocked.new_page()
    go(no_storage, "spoorwegtechnieklab")
    no_storage.select_option("#module", "7")
    expect(no_storage.get_by_role("heading", name="Treinbeveiliging", exact=True)).to_be_visible()
    print("Werkt met geblokkeerde lokale opslag")

    animated = browser.new_page(viewport={"width": 1280, "height": 900}, reduced_motion="no-preference")
    go(animated, "fietstechnieklab", "#derailleur/vrij")
    canvas = animated.locator("#stage")
    canvas.scroll_into_view_if_needed()
    before = canvas.evaluate("c => c.toDataURL()")
    animated.wait_for_function("(data) => document.querySelector('#stage').toDataURL() !== data", arg=before)
    expect(animated.locator("#pause")).to_have_text("Pauzeren")
    animated.locator("#pause").click()
    still = canvas.evaluate("c => c.toDataURL()")
    animated.wait_for_function("() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve(true))))")
    assert canvas.evaluate("c => c.toDataURL()") == still
    animated.get_by_role("button", name="Stap +0,1 s").click()
    assert canvas.evaluate("c => c.toDataURL()") != still
    print("Beweging, pauze en enkele stap visueel gecontroleerd")
