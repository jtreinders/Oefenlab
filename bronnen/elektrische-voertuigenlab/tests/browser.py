"""Gerichte Chromium-proef. Start eerst python3 -m http.server 3000 --directory site."""
import re
import argparse
from pathlib import Path
from urllib.parse import urlparse

from playwright.sync_api import expect, sync_playwright


KLASSEN = ("aandrijving", "accupakket", "bms", "regen", "actieradius", "hybride")
ROOT = Path(__file__).resolve().parents[3]


def schuif(page, selector, waarde):
    page.locator(selector).evaluate(
        "(el, waarde) => { el.value = waarde; el.dispatchEvent(new Event('input',{bubbles:true})); }",
        waarde,
    )


def geen_overloop(page):
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")


def axe(page):
    page.add_script_tag(path=str(ROOT / "tools/vendor/axe.min.js"))
    resultaat = page.evaluate(
        """async () => (await axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}}))
        .violations.map(v=>[v.id,v.nodes.map(n=>n.target)])"""
    )
    assert not resultaat, resultaat


def alle_onderdelen(page, url):
    page.goto(url)
    expect(page.get_by_role("tab", name="Vrij proberen")).to_have_attribute("aria-selected", "true")
    expect(page.get_by_role("link", name="Terug naar Techniek")).to_have_attribute("href", re.compile(r"/index\.html#vak-techniek$"))
    for naam in KLASSEN:
        page.locator("#module").select_option(naam)
        expect(page.locator("#waarden .meetwaarde").first).to_be_visible()
        expect(page.locator("#grafiek")).to_have_attribute("aria-label", re.compile(".+"))
        expect(page.locator("#grafiekmeting")).to_contain_text("Bij ")
        assert page.locator("#doorsnede").evaluate(
            "(c) => c.getContext('2d').getImageData(10,10,1,1).data[3] === 255"
        )
        geen_overloop(page)
        page.get_by_role("tab", name="Uitleg").click()
        expect(page.locator("#voorbeeld").locator("option")).to_have_count(2)
        page.get_by_role("button", name="Volgende →").click()
        expect(page.locator("#staptekst")).to_contain_text("Stap 2 van")
        geen_overloop(page)
        page.get_by_role("tab", name="Oefenen").click()
        page.get_by_role("button", name="Start ronde").click()
        expect(page.locator("#vraagformulier")).to_be_visible()
        geen_overloop(page)
        page.get_by_role("button", name="Stoppen").click()
        page.get_by_role("tab", name="Vrij proberen").click()


def rijden(page, url):
    page.goto(url + "#aandrijving/vrij")
    schuif(page, "#tijd", 0)
    page.locator("#tempo").select_option("10")
    page.get_by_role("button", name="Afspelen").click()
    page.wait_for_function("Number(document.querySelector('#tijd').value) >= 3")
    page.get_by_role("button", name="Pauzeren").click()
    tijd = page.locator("#tijd").input_value()
    page.wait_for_timeout(200)
    expect(page.locator("#tijd")).to_have_value(tijd)
    schuif(page, "#veld-i", 17)
    page.locator("#veld-route").select_option("snelweg")
    schuif(page, "#tijd", 60)
    expect(page.locator("#waarden")).to_contain_text("14.000 omw/min")
    page.get_by_role("button", name="Bewaar huidige meting").click()
    schuif(page, "#veld-i", 6)
    expect(page.locator("#vergelijk")).to_contain_text("14.000 omw/min")
    page.get_by_role("tab", name="Vrij proberen").press("ArrowRight")
    expect(page.get_by_role("tab", name="Uitleg")).to_be_focused()
    page.get_by_role("tab", name="Uitleg").press("ArrowLeft")
    expect(page.locator("#veld-i")).to_have_value("6")
    expect(page.locator("#tijd")).to_have_value("60")
    expect(page.locator("#vergelijk")).to_contain_text("14.000 omw/min")
    page.get_by_role("button", name="Wis bewaarde meting").click()
    expect(page.locator("#vergelijk")).to_be_empty()


def proeven(page):
    page.locator("#module").select_option("accupakket")
    expect(page.locator("#waarden")).to_contain_text("4,147 kWh")
    beweging = page.get_by_role("button", name="Beweging in beeld")
    beeld = page.locator("#doorsnede").evaluate("(canvas) => canvas.toDataURL()")
    beweging.click()
    expect(beweging).to_have_attribute("aria-pressed", "true")
    page.wait_for_function(
        "(beeld) => document.querySelector('#doorsnede').toDataURL() !== beeld", arg=beeld
    )
    beweging.click()
    expect(beweging).to_have_attribute("aria-pressed", "false")
    schuif(page, "#veld-serie", 48)
    schuif(page, "#veld-parallel", 8)
    expect(page.locator("#waarden")).to_contain_text("4,147 kWh")
    expect(page.locator("#waarden")).to_contain_text("172,8 V")
    page.locator("#module").select_option("bms")
    schuif(page, "#tijd", 900)
    expect(page.locator("#waarden")).to_contain_text("10 procentpunt")
    page.locator("#veld-actie").select_option("laden")
    schuif(page, "#veld-temperatuur", -5)
    expect(page.locator("#beeldtekst")).to_contain_text("Te koud om te laden")
    page.locator("#module").select_option("regen")
    schuif(page, "#tijd", 27)
    expect(page.locator("#beeldtekst")).to_contain_text("generator")
    schuif(page, "#veld-temp", -10)
    expect(page.locator("#beeldtekst")).to_contain_text("accutemperatuur")
    expect(page.locator("#ritwaarden")).to_contain_text("Opgeslagen door remmen")
    page.locator("#module").select_option("actieradius")
    oud = page.locator("#waarden .meetwaarde").first.inner_text()
    schuif(page, "#veld-snelheid", 130)
    assert page.locator("#waarden .meetwaarde").first.inner_text() != oud
    expect(page.locator("#grafiekmeting")).to_contain_text("130 km/h")
    page.locator("#module").select_option("hybride")
    schuif(page, "#tijd", 120)
    expect(page.locator("#tabel-detail tbody tr")).to_have_count(3)
    expect(page.locator("#tabel-detail")).to_contain_text("Plug-inhybride")
    page.locator("#veld-type").select_option("parallel")
    expect(page.locator("#tabel-detail tbody tr")).to_have_count(3)


def oefenronde(page, url):
    # Basis (vmbo): zes opgaven met beeld; tweede kans en bewaarde invoer bij tabwissel.
    page.goto(url + "#accupakket/oefenen")
    page.reload()
    page.locator("#oef-niveau").select_option("vmbo")
    page.get_by_role("button", name="Start ronde").click()
    expect(page.locator("#doorsnede")).to_be_visible()
    expect(page.locator("#beeldwaarden")).to_be_visible()
    for poging in range(80):
        if page.locator("#werkblad h2", has_text="Resultaat").count():
            break
        if page.locator("[data-actie=verder-oefen]").count():
            page.locator("[data-actie=verder-oefen]").click()
            continue
        if page.locator("[data-actie=sla-over]").count():
            page.locator("[data-actie=sla-over]").click()
            continue
        if page.locator("[data-actie=opnieuw]").count():
            page.locator("[data-actie=opnieuw]").click()
        keuzes = page.locator("input[type=radio]")
        if keuzes.count():
            keuzes.nth(poging % keuzes.count()).check()
            if poging == 0:
                page.get_by_role("tab", name="Vrij proberen").click()
                page.get_by_role("tab", name="Oefenen").click()
                expect(page.locator("input[type=radio]").nth(0)).to_be_checked()
        else:
            page.locator("input[name=antwoord]").fill("1")
        page.get_by_role("button", name="Controleer").click()
    expect(page.locator("#werkblad")).to_contain_text("van 6 foutloos")
    page.reload()
    expect(page.locator("#werkblad")).to_contain_text("bij deze moeilijkheid")


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--base", default="http://127.0.0.1:3000")
    parser.add_argument("--chromium", default="/usr/bin/chromium")
    args = parser.parse_args()
    base = args.base.rstrip("/")
    url = f"{base}/techniek/elektrische-voertuigenlab/"
    fouten, antwoorden, buiten = [], [], []
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=args.chromium, args=["--no-sandbox"])
        page = browser.new_page(viewport={"width":1280,"height":920}, locale="nl-NL")
        page.on("pageerror", lambda fout: fouten.append(str(fout)))
        page.on("console", lambda bericht: fouten.append(bericht.text) if bericht.type == "error" else None)
        page.on("response", lambda r: antwoorden.append((r.status,r.url)) if r.status >= 400 else None)
        page.on("request", lambda r: buiten.append(r.url) if urlparse(r.url).netloc not in ("",urlparse(base).netloc) else None)
        alle_onderdelen(page, url)
        rijden(page, url)
        proeven(page)
        axe(page)
        oefenronde(page, url)
        axe(page)
        for breedte in (390,320):
            page.set_viewport_size({"width":breedte,"height":860})
            alle_onderdelen(page, url)
            page.locator("#module").select_option("bms")
            axe(page)
        assert not fouten, fouten
        assert not antwoorden, antwoorden
        assert not buiten, buiten
        beperkt = browser.new_page(reduced_motion="reduce")
        beperkt.add_init_script("Object.defineProperty(window,'localStorage',{get(){throw new Error('opslag uit')}})")
        beperkt.goto(url + "#regen/vrij")
        expect(beperkt.locator("#beweging")).to_be_hidden()
        schuif(beperkt,"#tijd",28)
        expect(beperkt.locator("#tijd")).to_have_value("28")
        expect(beperkt.locator("#waarden .meetwaarde").first).to_be_visible()
        browser.close()
    print("Chromium: zes modules en drie werkvormen op 1280, 390 en 320 px, playback, meetproeven, oefenronde, opslag en vier axe-proeven geslaagd.")


if __name__ == "__main__":
    main()
