"""Gerichte browsertest. Start eerst python3 -m http.server 3000 --directory site."""
import os
from pathlib import Path
import re
from urllib.parse import urlparse

from playwright.sync_api import sync_playwright, expect

BASE = os.environ.get("LAB_BASE_URL", "http://127.0.0.1:3000")
URL = BASE.rstrip("/") + "/techniek/gebouwinstallatielab/"
MODULES = ["ventilatie", "wtw", "riolering", "sifon", "isolatie", "koudebruggen"]
AXE = Path(__file__).resolve().parents[3] / "tools/vendor/axe.min.js"


def slider(page, key, value):
    control = page.locator("#inst-" + key)
    control.fill(str(value))
    expect(control).to_have_value(str(value))


def metric(page, name, value=None):
    entry = page.locator(".meter").filter(has=page.get_by_text(name, exact=True)).locator("dd")
    if value is not None:
        expect(entry).to_have_text(value)
    return entry.inner_text()


def change(page, module):
    # De keuze bovenaan (Installaties in huis) vervangt de oude keuzelijst; die blijft verborgen bijgewerkt.
    page.locator(f"#modules a[data-deel=gebouwinstallatielab][data-id={module}]").click()
    expect(page.locator("#module")).to_have_value(module)


def start_issues(page):
    issues = []
    page.on("pageerror", lambda error: issues.append(str(error)))
    page.on("console", lambda message: issues.append(message.text) if message.type == "error" else None)
    page.on("response", lambda response: issues.append(f"{response.status} {response.url}") if response.status >= 400 else None)
    page.on("request", lambda request: issues.append(request.url) if urlparse(request.url).netloc
            not in ("", urlparse(BASE).netloc) else None)
    return issues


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


def practice(page):
    # Oefenen op het model: het beeld blijft staan, met meetwaarden eronder.
    page.get_by_role("tab", name="Oefenen").click()
    page.locator(".path [data-start=voorspel]").click()
    expect(page.locator("#beeld")).to_be_visible()
    expect(page.locator("#oefenmeters")).to_be_visible()
    for _ in range(6):
        answer_question(page)
        page.locator("#oef-volgende").click()
    expect(page.locator(".sumgrid")).to_be_visible()
    page.reload()
    expect(page.locator(".path")).to_contain_text("beste:")


def run():
    with sync_playwright() as p:
        browser = p.chromium.launch(
            executable_path=os.environ.get("CHROMIUM") or None, args=["--no-sandbox"]
        )
        page = browser.new_page(viewport={"width": 1280, "height": 950})
        issues = start_issues(page)
        page.goto(URL)
        expect(page.get_by_role("tab", name="Vrij proberen")).to_have_attribute("aria-selected", "true")
        expect(page.get_by_role("link", name="Terug naar Techniek")).to_have_attribute("href", re.compile("#vak-techniek$"))
        initial = page.locator("#woning").evaluate("c => c.toDataURL()")
        page.wait_for_function("(data) => document.querySelector('#woning').toDataURL() !== data", arg=initial)
        page.locator("#pauze").click()
        frozen = page.locator("#woning").evaluate("c => c.toDataURL()")
        page.wait_for_timeout(200)
        assert page.locator("#woning").evaluate("c => c.toDataURL()") == frozen
        plot = page.locator("#woning").evaluate("c => c.toDataURL()")
        page.get_by_role("button", name="Lucht", exact=True).click()
        assert page.locator("#woning").evaluate("c => c.toDataURL()") != plot
        page.get_by_role("button", name="Lucht", exact=True).click()
        page.get_by_role("button", name="Alleen detail").click()
        expect(page.locator("#woning")).to_be_hidden()
        page.get_by_role("button", name="Toon woning").click()

        page.select_option("#scenario", "1")
        expect(page.locator("#bijschrift")).to_contain_text("Lucht komt hoog binnen")
        slider(page, "opening", 0)
        metric(page, "Luchtdebiet", "0 m³/h")
        page.select_option("#scenario", "2")
        co2 = metric(page, "Gehalte CO₂ na 4 uur")
        page.locator("#koppeling").click()
        expect(page.locator("#inst-flow")).to_have_value("90")
        assert metric(page, "Gehalte CO₂ na 4 uur") == co2
        page.select_option("#scenario", "1")
        page.locator("#bewaar").click()
        page.select_option("#inst-bypass", "false")
        row = page.get_by_role("row").filter(has_text="Netto ventilatieverlies in 4 uur")
        cells = row.locator("td").all_inner_texts()
        assert float(cells[0].split()[0].replace(",", ".")) < float(cells[1].split()[0].replace(",", "."))
        expect(page.get_by_text("Bewaarde instellingen")).to_be_visible()
        page.locator("#wis").click()
        expect(page.get_by_text("Bewaarde instellingen")).to_be_hidden()
        expect(page.locator("[data-plottype]")).to_have_count(2)

        change(page, "riolering")
        page.select_option("#scenario", "1")
        metric(page, "Piekdruk t.o.v. kamer", "-236 Pa")
        page.locator("#lozingtijd").fill("4")
        expect(page.locator("#actieve-tijd")).to_have_text("4 s")
        page.locator("#lozingtijd").fill("16")
        expect(page.locator("#actieve-tijd")).to_have_text("16 s")
        page.locator("#koppeling").click()
        expect(page.locator("#inst-pressure")).to_have_value("-240")
        page.select_option("#scenario", "1")
        metric(page, "Gasbarrière", "Doorbroken")
        page.locator("#vullen").click()
        metric(page, "Gasbarrière", "Gesloten")

        change(page, "isolatie")
        original = metric(page, "Warmtedoorgang (U-waarde)")
        slider(page, "thickness", 0)
        assert metric(page, "Warmtedoorgang (U-waarde)") != original
        page.get_by_role("tab", name="Uitleg").click()
        page.locator("#volgendestap").click()
        expect(page.locator("#uitlegnummer")).to_have_text("Stap 2 van 4")
        page.locator("#volgendestap").press("ArrowLeft")
        expect(page.locator("#uitlegnummer")).to_have_text("Stap 1 van 4")
        page.get_by_role("tab", name="Uitleg").press("ArrowLeft")
        expect(page.locator("#tab-vrij")).to_have_attribute("aria-selected", "true")
        expect(page.locator("#inst-thickness")).to_have_value("0")

        change(page, "koudebruggen")
        metric(page, "Oppervlaktecondensatie", "Mogelijk")
        page.select_option("#inst-detail", "wrapped")
        metric(page, "Oppervlaktecondensatie", "Geen volgens dauwpunt")
        page.get_by_text("Lees de grafiek als tabel").click()
        expect(page.get_by_role("table")).to_be_visible()

        change(page, "ventilatie")
        practice(page)
        expect(page.locator("#tab-oefenen")).to_have_attribute("aria-selected", "true")
        assert not issues, issues

        for width in (390, 320):
            mobile = browser.new_page(
                viewport={"width": width, "height": 840}, has_touch=True, is_mobile=True,
                reduced_motion="reduce"
            )
            faults = start_issues(mobile)
            for chapter in MODULES:
                mobile.goto(URL + "#" + chapter + "/vrij")
                expect(mobile.locator("#module")).to_have_value(chapter)
                expect(mobile.locator("#pauze")).to_be_disabled()
                assert mobile.evaluate("document.documentElement.scrollWidth <= innerWidth")
                mobile.get_by_role("tab", name="Uitleg").tap()
                expect(mobile.locator("#uitlegnummer")).to_have_text("Stap 1 van 4")
                assert mobile.evaluate("document.documentElement.scrollWidth <= innerWidth")
            mobile.get_by_role("tab", name="Oefenen").tap()
            mobile.locator(".path [data-start=voorspel]").tap()
            assert mobile.evaluate("document.documentElement.scrollWidth <= innerWidth")
            if width == 390:
                for mode in ("vrij", "uitleg", "oefenen"):
                    mobile.goto(URL + "#koudebruggen/" + mode)
                    mobile.add_script_tag(path=str(AXE))
                    serious = mobile.evaluate("""async () => (await axe.run()).violations
                       .filter(v => ['serious','critical'].includes(v.impact)).map(v => v.id)""")
                    assert not serious, (mode, serious)
            assert not faults, faults
            mobile.close()

        blocked = browser.new_page(reduced_motion="reduce")
        blocked.add_init_script("Object.defineProperty(window, 'localStorage', { get() { throw new Error('opslag geblokkeerd') } });")
        blocked.goto(URL + "#sifon/vrij")
        metric(blocked, "Gasbarrière", "Gesloten")
        practice_issues = start_issues(blocked)
        blocked.get_by_role("tab", name="Oefenen").click()
        expect(blocked.get_by_text("Leerpad")).to_be_visible()
        assert not practice_issues, practice_issues
        browser.close()
    print("Chromium: zes meetproeven, drie werkvormen, rondes, toetsenbord, opslag, 1280/390/320 px, minder beweging en axe gecontroleerd.")


if __name__ == "__main__":
    run()
