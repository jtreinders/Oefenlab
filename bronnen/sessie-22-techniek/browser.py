"""Gerichte Chromium-proef. Start een HTTP-server met site/ als documentroot."""
import argparse
import re
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

parser = argparse.ArgumentParser()
parser.add_argument("--url", default="http://127.0.0.1:3000")
parser.add_argument("--browser", default="/usr/bin/chromium")
args = parser.parse_args()
beelden = Path(__file__).parent / "beelden"
beelden.mkdir(exist_ok=True)

with sync_playwright() as playwright:
    browser = playwright.chromium.launch(executable_path=args.browser)
    for breedte in (1280, 390, 320):
        context = browser.new_context(
            viewport={"width": breedte, "height": 960},
            reduced_motion="reduce",
            is_mobile=breedte < 500,
            has_touch=breedte < 500,
        )
        page = context.new_page()
        fouten = []
        page.on("pageerror", lambda fout: fouten.append(str(fout)))
        page.on("console", lambda m: fouten.append(m.text) if m.type == "error" else None)
        page.on("request", lambda r: fouten.append("extern " + r.url) if not r.url.startswith(args.url) else None)
        page.on("response", lambda r: fouten.append(f"{r.status} {r.url}") if r.status >= 400 else None)

        def open_lab(route):
            page.goto(f"{args.url}/techniek/{route}")
            expect(page.locator('[role="tab"][aria-selected="true"]')).to_have_text("Vrij proberen")
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), route

        def beeld(naam):
            if breedte in (1280,390):
                page.screenshot(path=beelden / f"{naam}-{breedte}.jpg", quality=86, full_page=(breedte==390))

        open_lab("motorenlab/?motor=viercilinder")
        expect(page.locator("#vkies")).to_have_value("viercilinder")
        expect(page.locator("#paneelKoppel")).to_be_visible()
        expect(page.locator("#motor > g")).to_have_count(4)
        page.locator("#vslag").click()
        expect(page.locator("#koppelwaarden")).to_contain_text("180°")
        page.locator("#vierDefect").select_option("4")
        expect(page.locator("#koppel")).to_have_attribute("aria-label", re.compile("Streeplijn"))
        page.locator("#vierTiming").select_option("sportief")
        expect(page.locator("#koppelwaarden")).to_contain_text("55° klepoverlap")
        page.locator("#vierHoek").focus()
        page.keyboard.press("ArrowRight")
        expect(page.locator("#koppelwaarden")).to_contain_text("181°")
        beeld("viercilinder")
        page.get_by_role("tab", name="Uitleg").click()
        page.locator('[data-w="13"]').click()
        expect(page.locator("#motor > g")).to_have_count(4)
        page.get_by_role("tab", name="Oefenen").click()
        page.locator('[data-start="1"]').click()
        expect(page.locator("#motor > g")).not_to_have_count(4)
        page.get_by_role("tab", name="Vrij proberen").click()
        expect(page.locator("#vierDefect")).to_have_value("4")
        page.locator("#vkies").select_option("tweetakt")
        expect(page.locator("#paneelKoppel")).to_be_hidden()

        open_lab("mechanismenlab/#lager/vrij")
        for module in ("lager","koppeling","vliegwiel","vierstang","cardan","actuator","conditie","vermoeiing"):
            page.locator("#module").select_option(module)
            voor=page.locator("#machine").inner_html()
            page.locator("#step").click()
            assert voor != page.locator("#machine").inner_html(), module
            page.locator("#overlay").select_option(index=1)
            expect(page.locator("#machine .chart")).to_be_visible()
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), module
        page.locator("#module").select_option("lager")
        page.locator("#p-loopbaan").select_option("Put in de buitenring")
        page.locator("#overlay").select_option("Doorsnede")
        beeld("lager")
        page.locator("#overlay").select_option("Grafiek")
        expect(page.locator("#machine .chart")).to_be_visible()
        page.get_by_role("tab",name="Uitleg").click()
        page.locator("#explain-next").click()
        expect(page.locator("#work")).to_contain_text("Stap 2")
        page.get_by_role("tab",name="Oefenen").click()
        expect(page.locator(".path [data-start]").first).to_be_visible()
        page.locator(".path [data-start]").first.click()
        expect(page.locator(".qhead")).to_be_visible()
        page.get_by_role("tab",name="Vrij proberen").click()
        expect(page.locator("#p-loopbaan")).to_have_value("Put in de buitenring")
        page.reload()
        expect(page.locator("#p-loopbaan")).to_have_value("Put in de buitenring")

        open_lab("fabricagelab/#straalsnijden/vrij")
        page.locator("#p-proces").select_option("Waterstraalsnijden")
        expect(page.locator("#machine")).to_contain_text("Water en abrasief")
        beeld("waterstraal")
        page.locator("#overlay").select_option("Snijvenster")
        expect(page.locator("#machine .chart")).to_be_visible()
        page.get_by_role("tab",name="Oefenen").click()
        expect(page.locator(".path [data-start]").first).to_be_visible()

        page.locator("#module").select_option("verbinden")
        page.get_by_role("tab",name="Vrij proberen").click()
        page.locator("#p-type").select_option("Zachtsoldeer")
        page.locator("#overlay").select_option("Proefgrafiek")
        expect(page.locator("#machine .chart")).to_be_visible()

        open_lab("productielab/#sorteercel/vrij")
        page.locator("#overlay").select_option("Signaaltijdlijn")
        expect(page.locator("#machine")).to_contain_text("Vrijgave kring")
        beeld("sorteercel")
        page.get_by_role("tab",name="Uitleg").click()
        page.locator("#explain-next").click()
        expect(page.locator("#machine")).to_contain_text("Veiligheidsstop")
        page.get_by_role("tab",name="Vrij proberen").click()
        page.locator("#module").select_option("camera")
        page.locator("#overlay").select_option("Masker")
        expect(page.locator("#machine")).to_contain_text("Drempelmasker")
        page.locator("#step").click()
        page.locator("#overlay").select_option("Meetlijn")
        expect(page.locator("#machine .chart")).to_be_visible()

        open_lab("turbinelab/#wkk/vrij")
        page.locator("#p-wisselaar").select_option("Vervuild")
        page.locator("#overlay").select_option("Vermogensgrafiek")
        expect(page.locator("#machine .chart")).to_be_visible()
        beeld("wkk")
        page.get_by_role("tab",name="Oefenen").click()
        expect(page.locator(".path [data-start]").first).to_be_visible()
        page.locator(".path [data-start]").first.click()
        expect(page.locator(".qhead")).to_be_visible()
        assert not fouten, (breedte, fouten)
        print(f"Chromium {breedte} px · vijf labs en drie werkvormen geslaagd")
        context.close()
    browser.close()
