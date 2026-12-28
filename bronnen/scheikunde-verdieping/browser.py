"""Gerichte Chromiumproef. Start vooraf een HTTP-server met site als webroot."""

import os
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright, expect

ORIGIN = os.getenv("OEFENLAB_TEST_URL", "http://127.0.0.1:3000")
CHROMIUM = os.getenv("CHROMIUM_EXECUTABLE", "/usr/bin/chromium")
FOTO = Path(__file__).resolve().parent / "controle"
LABS = [
    ("amfolyten", "amfolyten/"),
    ("titreren", "buffers/titreren.html"),
    ("oplosbaarheid", "evenwicht/"),
    ("rekenen", "chemisch-rekenlab/vwo.html"),
    ("organisch", "naamgeving/"),
    ("reacties", "organische-reacties/"),
    ("polymeren", "polymeren/"),
    ("spectroscopie", "analyse/"),
    ("enzymen", "enzymen/"),
    ("thermodynamica", "energie/"),
]
SCREENSHOTS = {"titreren", "oplosbaarheid", "organisch", "spectroscopie"}


def geen_overloop(page):
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), page.url


def kies(page, naam, waarde):
    page.locator("#veld-" + naam).select_option(waarde)


def schuif(page, naam, waarde):
    page.locator("#veld-" + naam).evaluate(
        "(e, v) => { e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); }",
        waarde,
    )


def beproef(page, lab):
    if lab == "amfolyten":
        kies(page, "stof", "lysine")
        expect(page.locator("#meetwaarden")).to_contain_text("9,74")
        expect(page.locator("#meetgegevens")).to_contain_text("NH₃⁺")
    elif lab == "titreren":
        kies(page, "soort", "fosfaat")
        expect(page.locator("#meetgegevens tbody tr")).to_have_count(3)
        schuif(page, "v", 19.95)
        page.get_by_role("button", name="+ 1 druppel").click()
        expect(page.locator("#meetwaarden")).to_contain_text("20,00 mL")
        page.get_by_role("button", name="Noteer meting").click()
        expect(page.locator("#meetlog")).to_contain_text("20,00")
        page.get_by_role("button", name="Wis metingen").click()
        expect(page.locator("#meetlog")).to_be_hidden()
    elif lab == "oplosbaarheid":
        kies(page, "soort", "selectief")
        schuif(page, "a", -2)
        expect(page.locator("#meetwaarden")).to_contain_text("AgCl neergeslagen")
        expect(page.locator("#meetwaarden")).to_contain_text("PbCl₂ neergeslagen0 %")
        page.get_by_role("button", name="Noteer meting").click()
        expect(page.locator("#meetlog-tabel")).to_contain_text("Pb²⁺")
    elif lab == "rekenen":
        schuif(page, "r", 100)
        expect(page.locator("#meetgegevens")).to_contain_text("Opgevangen CaO")
        assert page.locator("tbody tr").count() == 5
    elif lab == "organisch":
        kies(page, "soort", "spiegel")
        assert page.locator("#beeld svg").count() == 1
        schuif(page, "hoek", 180)
        expect(page.locator("#beeld svg")).to_have_attribute("aria-label", r"Bol-stokmodellen van butaan-2-ol en het spiegelbeeld. Kijkhoek 180 graden.")
        kies(page, "soort", "ez-cl")
        expect(page.locator("#beeld")).to_contain_text("Z-vorm")
    elif lab == "reacties":
        kies(page, "soort", "eliminatie")
        page.get_by_role("button", name="Afspelen").click()
        expect(page.locator("#veld-fase")).to_have_value("100", timeout=6000)
        expect(page.locator("#meetwaarden")).to_contain_text("Producten")
        page.get_by_role("button", name="Opnieuw", exact=True).click()
        expect(page.locator("#veld-fase")).to_have_value("0")
    elif lab == "polymeren":
        kies(page, "m", "rubber")
        schuif(page, "rek", 25)
        expect(page.locator("#meetwaarden")).to_contain_text("elastomeer")
        kies(page, "m", "epoxy")
        expect(page.locator("#meetwaarden")).to_contain_text("Gebroken")
    elif lab == "spectroscopie":
        for methode in ("ir", "ms", "nmr"):
            kies(page, "m", methode)
            expect(page.locator("#grafiek svg")).to_be_visible()
            expect(page.locator("#meetwaarden")).to_contain_text("Gesimuleerd")
        kies(page, "m", "ms")
        kies(page, "monster", "onbekend")
        expect(page.locator("#veld-stof")).to_be_hidden()
        info = page.locator("#meetwaarden").inner_text()
        veld = page.locator("#identificatie")
        juist = next(v for mz, v in [(46, "ethanol"), (58, "propanon"), (88, "ethylethanoaat")]
                      if f"Molecuulion\n{mz}" in info)
        veld.select_option("ethanol" if juist != "ethanol" else "propanon")
        page.locator("#proefkeuze").get_by_role("button", name="Controleer").click()
        expect(page.locator("#monster-feedback")).to_contain_text("Vergelijk")
        veld.select_option(juist)
        page.locator("#proefkeuze").get_by_role("button", name="Controleer").click()
        expect(page.locator("#monster-feedback")).to_contain_text("Goed")
        kies(page, "m", "nmr")
        expect(page.locator("#meetwaarden")).to_contain_text("Verhouding integralen")
    elif lab == "enzymen":
        kies(page, "rem", "niet-competitief")
        expect(page.locator("#bijschrift")).to_contain_text("lagere limiet")
        expect(page.locator("#beeld img")).to_be_visible()
    elif lab == "thermodynamica":
        schuif(page, "q", 10)
        expect(page.locator("#bijschrift")).to_contain_text("Terugreactie")
        kies(page, "rx", "etheen")
        expect(page.locator("#meetgegevens")).to_contain_text("Bindingsenergieroute")


with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=CHROMIUM, args=["--no-sandbox"])
    for breedte, hoogte in [(1280, 900), (390, 844), (320, 800)]:
        context = browser.new_context(viewport={"width": breedte, "height": hoogte},
                                      is_mobile=breedte < 500, has_touch=breedte < 500,
                                      reduced_motion="reduce" if breedte == 320 else "no-preference")
        page = context.new_page()
        fouten = []
        page.on("pageerror", lambda fout: fouten.append(str(fout)))
        page.on("response", lambda r: fouten.append(f"{r.status} {r.url}") if r.status >= 400 else None)
        page.on("request", lambda r: fouten.append(f"Buiten de site: {r.url}")
                if urlparse(r.url).netloc and not r.url.startswith(ORIGIN + "/") else None)
        for lab, bestaand in LABS:
            basis = f"{ORIGIN}/scheikunde/"
            nieuw = f"{basis}verdieping/?proef={lab}"
            if breedte == 1280:
                page.goto(basis + bestaand)
                page.locator(f'a[href="../verdieping/?proef={lab}"]').click()
                expect(page).to_have_url(nieuw)
            else:
                page.goto(nieuw)
            expect(page.locator("#bijschrift")).not_to_be_empty()
            expect(page.get_by_role("tab", name="Vrij proberen")).to_have_attribute("aria-selected", "true")
            geen_overloop(page)
            beproef(page, lab)
            geen_overloop(page)
            if breedte == 1280 or (breedte == 390 and lab in SCREENSHOTS):
                page.screenshot(path=FOTO / f"{lab}-{breedte}.jpg", full_page=True, quality=82)
            page.get_by_role("tab", name="Vrij proberen").focus()
            page.keyboard.press("ArrowRight")
            expect(page.get_by_role("tab", name="Uitleg")).to_be_focused()
            page.get_by_role("button", name="Volgende →").click()
            expect(page.locator("#stappen .niveau")).to_contain_text("Stap 2")
            geen_overloop(page)
            page.keyboard.press("Tab")
            page.get_by_role("tab", name="Oefenen").click()
            page.get_by_role("button", name="Start Begrijpen").click()
            expect(page.locator(".vraagtekst")).not_to_be_empty()
            geen_overloop(page)
            page.get_by_role("tab", name="Vrij proberen").click()
            page.get_by_role("tab", name="Oefenen").click()
            expect(page.locator(".qhead")).to_contain_text("Vraag 1")
            page.get_by_role("button", name="Stoppen").click()
            expect(page.get_by_role("button", name="Start Toepassen")).to_be_visible()
        assert not fouten, fouten
        print(f"Chromium {breedte}×{hoogte}: alle tien routes, bediening, werkvormen en reflow geslaagd.")
        context.close()

    context = browser.new_context()
    context.add_init_script("Math.random = () => 0")
    page = context.new_page()
    page.goto(f"{ORIGIN}/scheikunde/verdieping/?proef=rekenen#oefen")
    page.get_by_role("button", name="Start Toepassen").click()
    page.locator("#getal").fill("121")
    page.keyboard.press("Enter")
    expect(page.locator("#feedback")).to_contain_text("totale massa")
    page.locator("#getal").fill("66,6")
    page.keyboard.press("Enter")
    expect(page.locator("#feedback")).to_contain_text("Goed!")
    page.get_by_role("button", name="Volgende vraag").click()
    expect(page.locator(".qhead")).to_contain_text("Vraag 2")
    context.close()

    context = browser.new_context()
    context.add_init_script("Math.random = () => 0")
    page = context.new_page()
    page.goto(f"{ORIGIN}/scheikunde/verdieping/?proef=oplosbaarheid#oefen")
    page.get_by_role("button", name="Start Begrijpen").click()
    for i, tekst in enumerate(["[Pb²⁺][Cl⁻]²", "AgCl slaat neer", "Die neemt toe"] * 2):
        page.get_by_text(tekst, exact=True).click()
        page.get_by_role("button", name="Controleer").click()
        expect(page.locator("#feedback")).to_contain_text("Goed!")
        page.get_by_role("button", name="Bekijk je resultaat" if i == 5 else "Volgende vraag").click()
        if i == 1:
            expect(page.locator(".qhead")).to_contain_text("Minder hulp")
        if i == 4:
            expect(page.locator(".qhead")).to_contain_text("Zelfstandig")
    expect(page.locator("#ronde")).to_contain_text("6 van 6 foutloos")
    page.reload()
    expect(page.locator("#ronde")).to_contain_text("✓ Beheerst")
    context.close()

    context = browser.new_context()
    context.add_init_script("Object.defineProperty(window, 'localStorage', { get() { throw Error('Geblokkeerd') } })")
    page = context.new_page()
    page.goto(f"{ORIGIN}/scheikunde/verdieping/?proef=oplosbaarheid#oefen")
    page.get_by_role("button", name="Start Begrijpen").click()
    expect(page.locator(".vraagtekst")).not_to_be_empty()
    context.close()

    print("Komma-invoer, foutgerichte feedback, adaptieve hulp, opgeslagen voortgang en geblokkeerde lokale opslag geslaagd.")
