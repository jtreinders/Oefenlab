"""Gerichte browserregressie. Start http.server met --directory site.

Gebruik --productie voor een rooktest op jtreinders.nl. BROWSER, BROWSER_PROXY
en CHROMIUM_PATH zijn optioneel. BASE_URL geldt voor de lokale suite.
Met KAARTPLAATJE=<pad> wordt ook de catalogusuitsnede gemaakt.
"""
import argparse
import os
import re
from pathlib import Path
from urllib.parse import urlparse

from playwright.sync_api import expect, sync_playwright

BASE = os.environ.get("BASE_URL", "http://127.0.0.1:8766").rstrip("/")
PAGINA = "/natuurkunde/quantummechanicalab.html"
PRODUCTIE = "https://jtreinders.nl"
LAB = "/natuurkunde/quantummechanicalab/"
SCRIPTS = {
    LAB + pad.name for pad in (Path(__file__).resolve().parents[2] / "site" / LAB.strip("/")).glob("*.js")
} | {"/hoger-onderwijs/orbitallab/kern.js", "/hoger-onderwijs/orbitallab/orbitaal.js", "/terug.js"}
WERKER = {LAB + "barriere-worker.js", LAB + "barriere.js"}
JAVASCRIPT_MIME = {"application/javascript", "text/javascript"}
MODULES = ("spleten", "fotoelektrisch", "materiegolf", "onbepaaldheid", "golfpakket", "tunneling", "put", "orbitalen", "quantumgetallen")


def overloop(page, breedte):
    assert page.evaluate("document.documentElement.scrollWidth") <= breedte


def instellingen(page, naam, waarde):
    label = page.get_by_label(naam, exact=True)
    label.evaluate(
        "(el, value) => { el.value = value; el.dispatchEvent(new Event('input', { bubbles: true })); }", waarde
    )


def controleer_vrij(page):
    titel = page.locator("#onderdeel option:checked").text_content()
    expect(page.locator("#module-titel")).to_have_text(titel)
    expect(page.locator("#regelaars :is(input, select, button)").first).to_be_visible()
    expect(page.locator("#modelgrenzen")).to_have_text(re.compile(r"\S"))
    canvas = page.locator("#beeld canvas").first
    expect(canvas).to_be_visible()
    page.wait_for_function("""() => {
      const canvas = document.querySelector('#beeld canvas');
      if (!canvas) return false;
      const pixels = canvas.getContext('2d').getImageData(0, 0, canvas.width, canvas.height).data;
      return pixels.some((waarde, index) => index % 4 === 3 && waarde !== 0);
    }""")
    expect(page.locator("#laadmelding")).to_be_hidden()


def volg_netwerk(page, basis):
    fouten = []
    scripts = {}
    host = urlparse(basis).netloc

    def antwoord(resp):
        pad = urlparse(resp.url).path
        mime = resp.headers.get("content-type", "").split(";")[0]
        if resp.request.resource_type == "script" or pad in SCRIPTS:
            scripts[pad] = (resp.status, mime)
            if mime not in JAVASCRIPT_MIME:
                fouten.append(f"JavaScript-MIME: {resp.url} gaf {mime!r}")
        if resp.status >= 400:
            fouten.append(f"HTTP {resp.status}: {resp.url}")

    def verzoek(req):
        url = urlparse(req.url)
        if url.scheme in ("http", "https") and url.netloc != host:
            fouten.append(f"Extern verzoek: {req.url}")
        if url.path.endswith(".mjs"):
            fouten.append(f"Verzoek naar .mjs: {req.url}")

    def mislukt(req):
        pad = urlparse(req.url).path
        status, _ = scripts.get(pad, (0, ""))
        # Snel wisselen beëindigt de vorige tunnelingworker. WebKit kan een
        # afgebroken tweede verzoek melden voor een al geladen worker-import.
        if (req.failure == "Load request cancelled" and
                pad in WERKER | {LAB + "model.js"} and 200 <= status < 300):
            return
        fouten.append(f"{req.failure}: {req.url}")

    page.on("pageerror", lambda fout: fouten.append(str(fout)))
    page.on("console", lambda bericht: fouten.append(bericht.text) if bericht.type == "error" else None)
    page.on("response", antwoord)
    page.on("request", verzoek)
    page.on("requestfailed", mislukt)
    return fouten, scripts


def controleer_scripts(page, basis, scripts):
    # Niet iedere browser rapporteert moduleworker-imports als paginaverzoeken.
    # De gereedmelding bewijst dat de worker draaide. Controleer zijn HTTP-responses ook.
    for pad in sorted(WERKER - scripts.keys()):
        resp = page.request.get(basis + pad)
        scripts[pad] = (resp.status, resp.headers.get("content-type", "").split(";")[0])
    ontbrekend = SCRIPTS - scripts.keys()
    assert not ontbrekend, f"Scripts niet geladen: {sorted(ontbrekend)}"
    for pad in sorted(SCRIPTS):
        status, mime = scripts[pad]
        assert 200 <= status < 300 and mime in JAVASCRIPT_MIME, (pad, status, mime)


def fout_mjs(route):
    antwoord = route.fetch()
    route.fulfill(response=antwoord, content_type="application/octet-stream")


def kring(page, breedte):
    for onderdeel in MODULES:
        page.select_option("#onderdeel", onderdeel)
        controleer_vrij(page)
        if onderdeel == "tunneling":
            expect(page.get_by_text("Klaar om af te spelen.", exact=True)).to_be_visible()
        overloop(page, breedte)
        page.get_by_role("tab", name="Uitleg").click()
        expect(page.get_by_text("Stap 1 van 4", exact=True)).to_be_visible()
        page.get_by_role("button", name="Volgende →", exact=True).click()
        expect(page.get_by_text("Stap 2 van 4", exact=True)).to_be_visible()
        expect(page.locator("#beeld canvas").first).to_be_visible()
        overloop(page, breedte)
        page.get_by_role("tab", name="Oefenen").click()
        page.get_by_role("button", name="Start", exact=True).click()
        expect(page.get_by_role("heading", name="Vraag 1 van 6")).to_be_visible()
        page.get_by_role("button", name="Hint", exact=True).click()
        expect(page.locator("#oefenen .fb")).to_contain_text("Hint.")
        expect(page.locator("#beeld canvas")).to_have_count(0)
        page.get_by_role("tab", name="Vrij proberen").click()
        page.get_by_role("tab", name="Oefenen").click()
        expect(page.locator("#oefenen .fb")).to_contain_text("Hint.")
        page.get_by_role("button", name="Stoppen", exact=True).click()
        page.get_by_role("tab", name="Vrij proberen").click()


def interacties(page):
    page.select_option("#onderdeel", "spleten")
    page.get_by_role("button", name="+1 detectie", exact=True).press("Enter")
    expect(page.locator("#beeld .q-stats li").first).to_contain_text("1")
    page.get_by_role("button", name="+100 detecties", exact=True).click()
    expect(page.locator("#beeld .q-stats li").first).to_contain_text("101")
    page.get_by_role("button", name="Bewaar voor vergelijking").click()
    page.get_by_label("Opstelling", exact=True).select_option("pad")
    expect(page.locator("#beeld .q-stats li").nth(0)).to_contain_text("0")
    expect(page.locator("#beeld .q-stats li").nth(1)).to_contain_text("—")
    expect(page.locator("#beeld .q-stats li").nth(2)).to_contain_text("101 detecties")
    page.get_by_label("Opstelling", exact=True).select_option("coherent")
    instellingen(page, "Detecties per seconde", "5000")
    page.get_by_role("button", name="Afspelen", exact=True).click()
    page.wait_for_function("""Number(document.querySelector('#beeld .q-stats strong')
      .textContent.replace(/[^0-9]/g, '')) >= 1500""")
    page.get_by_role("button", name="Pauzeren", exact=True).click()
    aantal = page.locator("#beeld .q-stats strong").first.inner_text()
    page.get_by_role("tab", name="Vrij proberen").press("ArrowRight")
    expect(page.get_by_role("tab", name="Uitleg")).to_be_focused()
    page.get_by_role("tab", name="Uitleg").press("ArrowLeft")
    expect(page.locator("#beeld .q-stats strong").first).to_have_text(aantal)

    page.select_option("#onderdeel", "golfpakket")
    instellingen(page, "Beginbreedte Δx₀ (nm)", ".5")
    instellingen(page, "Tijd (fs)", "12")
    expect(page.locator("#beeld .q-stats li").nth(2)).to_contain_text("1 nm⁻¹")
    page.get_by_role("button", name="+0,5 fs", exact=True).click()
    expect(page.get_by_label("Tijd (fs)", exact=True)).to_have_value("12.5")

    page.select_option("#onderdeel", "tunneling")
    expect(page.get_by_text("Klaar om af te spelen.", exact=True)).to_be_visible()
    page.get_by_label("Vergelijking", exact=True).select_option("ja")
    instellingen(page, "Barrièrehoogte (eV)", "2")
    instellingen(page, "Barrièrebreedte (nm)", ".7")
    expect(page.get_by_text("Klaar om af te spelen.", exact=True)).to_be_visible()
    instellingen(page, "Tijd (fs)", page.get_by_label("Tijd (fs)", exact=True).get_attribute("max"))
    expect(page.locator("#beeld .q-stats li").nth(2)).to_contain_text("1")

    page.select_option("#onderdeel", "put")
    instellingen(page, "Quantumgetal n", "4")
    page.get_by_label("Vergelijk met", exact=True).select_option("2")
    expect(page.locator("#beeld .q-stats li").nth(2)).to_contain_text("3")
    expect(page.locator("#beeld .q-stats li").nth(3)).to_contain_text("4")

    page.select_option("#onderdeel", "orbitalen")
    page.get_by_label("Orbitaal", exact=True).select_option("5")
    page.get_by_label("Knoopoppervlakken", exact=True).select_option("ja")
    page.get_by_label("Vergelijk met", exact=True).select_option("1")
    verwacht = page.get_by_role("img", name="3d xy, 3D-kanswolk, 0 radiale knopen en 2 hoekknopen.")
    voor = verwacht.evaluate("(c) => c.toDataURL()")
    instellingen(page, "Draai horizontaal (°)", "-50")
    assert verwacht.evaluate("(c) => c.toDataURL()") != voor
    page.get_by_label("Weergave", exact=True).select_option("fase")
    expect(page.get_by_text("2s · 1 radiale", exact=False)).to_be_visible()

    page.select_option("#onderdeel", "quantumgetallen")
    page.get_by_label("Nevenquantumgetal l", exact=True).select_option("2")
    expect(page.get_by_text("✗ Ongeldige combinatie.", exact=False)).to_be_visible()
    page.get_by_label("Hoofdquantumgetal n", exact=True).select_option("3")
    expect(page.get_by_text("✓ Toegestane combinatie voor 3d.", exact=True)).to_be_visible()
    page.get_by_label("Energiegrafiek", exact=True).select_option("helium")
    expect(page.get_by_text("1s2s ³S₁ · 19,82 eV", exact=True)).to_be_visible()
    page.get_by_role("button", name="Bekijk bijbehorende orbitaal").click()
    expect(page.get_by_role("heading", name="3d z²", exact=True)).to_be_visible()


def regressies(page):
    page.select_option("#onderdeel", "spleten")
    page.get_by_label("Opstelling", exact=True).select_option("een")
    page.get_by_text("Voorspel eerst", exact=True).click()
    lambda_schuif = page.get_by_label("Golflengte λ (nm)", exact=True)
    golflengte = lambda_schuif.input_value()
    page.get_by_role("button", name="Verklein λ", exact=True).click()
    expect(page.locator("#regelaars [role=status]")).to_contain_text("Kies de opstelling Twee spleten")
    expect(lambda_schuif).to_have_value(golflengte)
    page.get_by_label("Opstelling", exact=True).select_option("coherent")
    page.get_by_role("button", name="Verklein λ", exact=True).click()
    expect(page.locator("#regelaars [role=status]")).to_contain_text("liggen de faseordes nu dichter")
    expect(lambda_schuif).to_have_value(str(int(golflengte) - 100))

    page.select_option("#onderdeel", "tunneling")
    expect(page.get_by_text("Klaar om af te spelen.", exact=True)).to_be_visible()
    tijd = page.get_by_label("Tijd (fs)", exact=True)
    interval = float(tijd.get_attribute("max")) / 180
    momenten = []
    for kader in (70, 70.5, 71):
        instellingen(page, "Tijd (fs)", str(kader * interval))
        momenten.append(page.locator("#beeld canvas").nth(1).evaluate("(c) => c.toDataURL()"))
    assert len(set(momenten)) == 3, "De dichtheid moet ook tussen twee berekende tijdbeelden veranderen"
    instellingen(page, "Centrale energie (eV)", ".5")
    instellingen(page, "Barrièrehoogte (eV)", "6")
    instellingen(page, "Barrièrebreedte (nm)", "1.5")
    expect(page.locator("#beeld .q-stats strong").first).to_have_text(">99,999% / <0,001%")


def oefenronde(page):
    page.select_option("#onderdeel", "spleten")
    page.get_by_role("tab", name="Oefenen").click()
    page.get_by_role("button", name="Start", exact=True).click()
    goede_antwoorden = ["Groter", "B", "De diffractie-envelop",
                        "In dat positiegebied vielen de meeste detecties", None,
                        "Dicht bij het midden, waar sin θ ≈ tan θ"]
    for i, goed in enumerate(goede_antwoorden):
        keuze = page.get_by_label("Je antwoord", exact=goed is not None)
        if goed is None:
            keuze.fill("2,00")
        else:
            keuze.select_option(label=goed)
        page.get_by_role("button", name="Controleer", exact=True).click()
        expect(page.locator("#oefenen .fb")).to_contain_text("Goed!")
        page.get_by_role("button", name="Volgende vraag →" if i < 5 else "Bekijk je resultaat").click()
    expect(page.get_by_text("6 van de 6 vragen foutloos.", exact=False)).to_be_visible()
    page.reload()
    page.get_by_role("tab", name="Oefenen").click()
    expect(page.get_by_text("Beste ronde · 6 van 6 foutloos")).to_be_visible()


def maak_pagina(browser, breedte):
    page = browser.new_page(viewport={"width": breedte, "height": 900}, locale="nl-NL",
                            has_touch=breedte < 880, device_scale_factor=2 if breedte < 880 else 1,
                            is_mobile=breedte == 390 and browser.browser_type.name != "firefox")
    page.set_default_timeout(7000)
    return page


def controleer_fallback(browser):
    for scenario in ("hoofdmodule ontbreekt", "verkeerde MIME bij import", "initialisatie crasht", "JavaScript uit"):
        page = browser.new_page(java_script_enabled=scenario != "JavaScript uit")
        if scenario == "hoofdmodule ontbreekt":
            page.route("**/quantummechanicalab/app.js", lambda route: route.fulfill(status=404))
        elif scenario == "verkeerde MIME bij import":
            page.route("**/quantummechanicalab/model.js", fout_mjs)
        elif scenario == "initialisatie crasht":
            page.add_init_script("window.ResizeObserver = class { constructor() { throw Error('Testfout'); } };")
        page.goto(BASE + PAGINA)
        melding = page.get_by_role("status")
        expect(melding).to_be_visible()
        verwacht = "is nog niet geladen" if scenario == "JavaScript uit" else "kon niet volledig worden geladen"
        expect(melding).to_contain_text(verwacht)
        expect(melding).to_contain_text("Vernieuw de pagina")
        expect(page.locator("#onderdeel")).to_be_hidden()
        page.close()
        print(f"Fallback: {scenario} — geslaagd", flush=True)


def lokale_suite(browser):
    soort = browser.browser_type.name
    for breedte in (390, 768, 1280):
        page = maak_pagina(browser, breedte)
        page.route("**/*.mjs", fout_mjs)
        fouten, scripts = volg_netwerk(page, BASE)
        page.goto(BASE + PAGINA)
        expect(page.get_by_role("link", name="Terug naar Natuurkunde")).to_have_attribute("href", BASE + "/index.html#vak-natuurkunde")
        expect(page.locator("#onderdeel")).to_have_value("spleten")
        controleer_vrij(page)
        kring(page, breedte)
        if breedte != 768:
            interacties(page)
        if breedte == 1280:
            regressies(page)
            oefenronde(page)
            page.get_by_role("tab", name="Vrij proberen").click()
            kaart = os.environ.get("KAARTPLAATJE")
            if kaart:
                instellingen(page, "Detecties per seconde", "5000")
                page.get_by_role("button", name="Afspelen", exact=True).click()
                page.wait_for_function("""Number(document.querySelector('#beeld .q-stats strong')
                  .textContent.replace(/[^0-9]/g, '')) >= 2200""")
                page.get_by_role("button", name="Pauzeren", exact=True).click()
                page.locator("#beeld .q-stage").screenshot(path=kaart)
        controleer_scripts(page, BASE, scripts)
        assert not fouten, fouten
        page.close()
        print(f"{soort} {breedte} px: geslaagd", flush=True)

    page = browser.new_page(reduced_motion="reduce", viewport={"width": 390, "height": 850}, has_touch=True)
    page.add_init_script("""Object.defineProperty(window, 'localStorage', { get() {
      throw new DOMException('Opslag uitgeschakeld', 'SecurityError');
    }});""")
    fouten, _ = volg_netwerk(page, BASE)
    page.goto(BASE + PAGINA)
    expect(page.get_by_role("button", name="Afspelen", exact=True)).to_be_visible()
    expect(page.locator("#beeld .q-stats strong").first).to_have_text("0")
    page.get_by_role("button", name="+1 detectie", exact=True).tap()
    expect(page.locator("#beeld .q-stats strong").first).to_have_text("1")
    page.get_by_role("tab", name="Uitleg").click()
    expect(page.get_by_role("button", name="Alle uitleg afspelen")).to_be_hidden()
    assert not fouten, fouten
    page.close()
    print(f"{soort} verminderde beweging, touch en geblokkeerde opslag: geslaagd", flush=True)
    controleer_fallback(browser)


def productie_rooktest(browser):
    page = maak_pagina(browser, 390)
    fouten, scripts = volg_netwerk(page, PRODUCTIE)
    try:
        page.goto(PRODUCTIE + PAGINA)
        controleer_vrij(page)
        kring(page, 390)
        controleer_scripts(page, PRODUCTIE, scripts)
        assert not fouten, fouten
    except Exception:
        for pad, (status, mime) in sorted(scripts.items()):
            print(f"{status} {mime} {pad}", flush=True)
        for fout in fouten:
            print(fout, flush=True)
        raise
    print(f"{browser.browser_type.name} productie 390 px: zes modules en drie werkvormen geslaagd", flush=True)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--productie", action="store_true")
    args = parser.parse_args()
    soort = os.environ.get("BROWSER", "chromium")
    chromium_path = os.environ.get("CHROMIUM_PATH")
    opties = {"executable_path": chromium_path} if soort == "chromium" and chromium_path else {}
    if proxy := os.environ.get("BROWSER_PROXY"):
        opties["proxy"] = {"server": proxy}
    with sync_playwright() as playwright:
        browser = getattr(playwright, soort).launch(**opties)
        if args.productie:
            productie_rooktest(browser)
        else:
            lokale_suite(browser)
        browser.close()
