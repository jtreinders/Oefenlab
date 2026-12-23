"""Gerichte Chromium-proef. Start een server met site/ als documentroot."""
import argparse
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

parser = argparse.ArgumentParser()
parser.add_argument("--url", default="http://127.0.0.1:3000")
parser.add_argument("--browser", default="/usr/bin/chromium")
parser.add_argument("--beelden", type=Path)
args = parser.parse_args()
routes = {
    "pompenlab/": ["bernoulli", "reynolds", "drukverlies", "leidingnet", "waterslag",
                  "reservoir-en-hevel", "pompkarakteristieken", "cavitatie"],
    "gebouwinstallatielab/lucht-en-warmte.html": [
        "psychrometrie", "condensatie", "ventilatorkromme", "convectie", "exergie", "warmtestraling"],
    "turbinelab/": ["gasprocessen", "carnot", "fasewisselaar"],
}
if args.beelden:
    args.beelden.mkdir(parents=True, exist_ok=True)

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=args.browser)
    for width in (1280, 390):
        context = browser.new_context(viewport={"width": width, "height": 950}, reduced_motion="reduce",
                                      is_mobile=width < 500, has_touch=width < 500)
        page = context.new_page()
        errors = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.on("console", lambda entry: errors.append(entry.text) if entry.type == "error" else None)
        page.on("request", lambda request: errors.append(request.url) if not request.url.startswith(args.url) else None)
        page.on("response", lambda response: errors.append(f"{response.status} {response.url}") if response.status >= 400 else None)
        findings = []
        for route, modules in routes.items():
            for module in modules:
                page.goto(f"{args.url}/techniek/{route}#{module}/vrij")
                expect(page.locator("#module")).to_have_value(module)
                expect(page.locator("#tab-vrij")).to_have_attribute("aria-selected", "true")
                expect(page.get_by_role("link", name="Terug naar Techniek")).to_be_attached()
                assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), (width, module)
                machine = page.locator("#machine")
                expect(page.locator("#meting dt").first).to_be_visible()
                expect(page.locator("#play")).to_have_text("Speel af")
                overlay = page.locator("#overlay")
                if module == "pompkarakteristieken":
                    overlay.select_option("Pompdoorsnede")
                if module == "psychrometrie":
                    overlay.select_option("Procesdoorsnede")
                if module == "waterslag":
                    page.locator("#p-sluit").focus()
                    page.keyboard.press("End")
                if args.beelden:
                    machine.screenshot(path=args.beelden / f"{module}-{width}-a.png")
                if module != "exergie":
                    before = machine.inner_html()
                    page.locator("#play").click()
                    page.wait_for_function(
                        "before => document.querySelector('#machine').innerHTML !== before", arg=before)
                    if args.beelden:
                        page.wait_for_timeout(750 if module == "waterslag" else 220)
                        machine.screenshot(path=args.beelden / f"{module}-{width}-b.png")
                    page.locator("#slow").click()
                    expect(page.locator("#slow")).to_have_attribute("aria-pressed", "true")
                    page.locator("#play").click()
                    still = machine.inner_html()
                    page.wait_for_timeout(90)
                    assert still == machine.inner_html(), module
                elif args.beelden:
                    machine.screenshot(path=args.beelden / f"{module}-{width}-b.png")
                if overlay.is_visible():
                    for option in overlay.locator("option").all_text_contents():
                        overlay.select_option(option)
                        assert "NaN" not in machine.inner_html(), (module, option)
                if module == "leidingnet":
                    page.locator("#p-klep").select_option("Dicht")
                    expect(page.locator("#meting div").filter(has_text="Debiet B")).to_contain_text("0 m³/h")
                    overlay.select_option("Leidingnet")
                    assert not machine.locator('path[stroke-dasharray][d*="268"]').count()
                    page.locator("#p-schakeling").select_option("Serie")
                    expect(page.locator("#meting div").filter(has_text="Klep B")).to_contain_text("B in serie")
                if module == "ventilatorkromme":
                    page.locator("#p-klep").focus()
                    page.keyboard.press("Home")
                    overlay.select_option("Luchtkanaal")
                    expect(machine).to_contain_text("Klep dicht")
                    expect(page.locator("#meting div").filter(has_text="Luchtdebiet")).to_contain_text("0 m³/s")
                    assert not machine.locator('path[stroke-dasharray]').count()
                    page.keyboard.press("End")
                if module == "reservoir-en-hevel":
                    page.locator("#p-type").select_option("Sifon")
                    page.locator("#p-vulling").select_option("Lucht in de slang")
                    expect(machine).to_contain_text("Lucht onderbreekt")
                    assert not machine.locator('path[stroke-dasharray]').count()
                    page.locator("#p-vulling").select_option("Gevuld")
                    page.locator("#p-kruin").focus()
                    page.keyboard.press("End")
                    expect(machine).to_contain_text("hevel breekt")
                if module == "bernoulli":
                    page.locator("#p-debiet").focus()
                    page.keyboard.press("Home")
                    overlay.select_option("Doorsnede")
                    assert not machine.locator(".stroomdeeltje").count()
                    page.keyboard.press("End")
                    assert machine.locator(".stroomdeeltje").count() > 0
                if module == "psychrometrie":
                    for process in ("Mengen", "Bevochtigen", "Verwarmen", "Koelen en ontvochtigen"):
                        page.locator("#p-proces").select_option(process)
                        overlay.select_option("Diagram")
                        expect(machine).to_contain_text("Vochtgehalte")
                page.locator("#tab-vrij").focus()
                page.keyboard.press("ArrowRight")
                expect(page.locator("#work")).to_contain_text("Stap voor stap")
                page.keyboard.press("ArrowRight")
                expect(page.locator(".path [data-start]").first).to_be_visible()
                page.locator(".path [data-start]").first.click()
                expect(page.locator(".qhead")).to_be_visible()
                page.locator("#tab-vrij").click()
                page.reload()
                expect(page.locator("#module")).to_have_value(module)
                if module == "leidingnet":
                    expect(page.locator("#p-schakeling")).to_have_value("Serie")
                assert not errors, (width, module, errors)
                findings.append(module)
        page.goto(f"{args.url}/techniek/installatietechnieklab/#wisselaar/vrij")
        expect(page.get_by_text("Logaritmisch gemiddeld temperatuurverschil").first).to_be_visible()
        page.get_by_label("Wisselaar", exact=True).select_option(label="Platenwisselaar (tegenstroom)")
        expect(page.locator("#doorsnede")).to_contain_text("twee buurkanalen")
        expect(page.locator("#doorsnede path[id^='pipe-']")).to_have_count(2)
        before = page.locator("#doorsnede").inner_html()
        page.locator("#advance").click()
        assert before != page.locator("#doorsnede").inner_html()
        page.get_by_role("button", name="Grafiek", exact=True).click()
        expect(page.locator("#grafiek")).to_be_visible()
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), "wisselaar"
        page.get_by_role("link", name="Verdieping:", exact=False).click()
        expect(page.locator("#module")).to_have_value("psychrometrie")
        assert not errors, (width, errors)
        findings.append("warmtewisselaar")
        print(f"{width} px: {', '.join(findings)}")
        context.close()
    blocked = browser.new_context(reduced_motion="reduce")
    blocked.add_init_script("Object.defineProperty(window,'localStorage',{get(){throw Error('opslag geblokkeerd')}})")
    page = blocked.new_page()
    for route, modules in routes.items():
        page.goto(f"{args.url}/techniek/{route}#{modules[0]}/vrij")
        expect(page.locator("#module")).to_have_value(modules[0])
        expect(page.locator("#meting dt").first).to_be_visible()
    print("Alle drie routes werken met geblokkeerde lokale opslag.")
