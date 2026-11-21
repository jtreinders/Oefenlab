"""Gerichte browserregressie. Start http.server met --directory site.

BASE_URL, BROWSER en CHROMIUM_PATH zijn optioneel. Met KAARTPLAATJE=<pad>
wordt ook de catalogusuitsnede van het opgebouwde interferentiepatroon gemaakt.
"""
import os
from urllib.parse import urlparse

from playwright.sync_api import expect, sync_playwright

BASE = os.environ.get("BASE_URL", "http://127.0.0.1:8766").rstrip("/")
PAGINA = "/natuurkunde/quantummechanicalab.html"
MODULES = ("spleten", "golfpakket", "tunneling", "put", "orbitalen", "quantumgetallen")


def overloop(page, breedte):
    assert page.evaluate("document.documentElement.scrollWidth") <= breedte


def instellingen(page, naam, waarde):
    label = page.get_by_label(naam, exact=True)
    label.evaluate(
        "(el, value) => { el.value = value; el.dispatchEvent(new Event('input', { bubbles: true })); }", waarde
    )


def kring(page, breedte):
    for onderdeel in MODULES:
        page.select_option("#onderdeel", onderdeel)
        expect(page.locator("#beeld canvas").first).to_be_visible()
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


with sync_playwright() as playwright:
    soort = os.environ.get("BROWSER", "chromium")
    chromium_path = os.environ.get("CHROMIUM_PATH")
    opties = {"executable_path": chromium_path} if soort == "chromium" and chromium_path else {}
    browser = getattr(playwright, soort).launch(**opties)
    host = urlparse(BASE).netloc
    for breedte in (390, 768, 1280):
        page = browser.new_page(viewport={"width": breedte, "height": 900}, locale="nl-NL",
                                has_touch=breedte < 880, device_scale_factor=2 if breedte < 880 else 1)
        page.set_default_timeout(7000)
        fouten = []
        page.on("pageerror", lambda fout: fouten.append(str(fout)))
        page.on("response", lambda resp: fouten.append(resp.url) if resp.status >= 400 else None)
        page.on("request", lambda req: fouten.append(req.url) if urlparse(req.url).scheme in ("http", "https")
                and urlparse(req.url).netloc != host else None)
        page.goto(BASE + PAGINA)
        expect(page.get_by_role("link", name="Terug naar Natuurkunde")).to_have_attribute("href", BASE + "/index.html#vak-natuurkunde")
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
        assert not fouten, fouten
        page.close()
        print(f"{soort} {breedte} px: geslaagd", flush=True)

    page = browser.new_page(reduced_motion="reduce", viewport={"width": 390, "height": 850}, has_touch=True)
    page.add_init_script("""Object.defineProperty(window, 'localStorage', { get() {
      throw new DOMException('Opslag uitgeschakeld', 'SecurityError');
    }});""")
    page.goto(BASE + PAGINA)
    expect(page.get_by_role("button", name="Afspelen", exact=True)).to_be_visible()
    expect(page.locator("#beeld .q-stats strong").first).to_have_text("0")
    page.get_by_role("button", name="+1 detectie", exact=True).tap()
    expect(page.locator("#beeld .q-stats strong").first).to_have_text("1")
    page.get_by_role("tab", name="Uitleg").click()
    expect(page.get_by_role("button", name="Speel alles af")).to_be_hidden()
    browser.close()
    print(f"{soort} verminderde beweging, touch en geblokkeerde opslag: geslaagd", flush=True)
