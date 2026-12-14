"""Gerichte browsertest. Start eerst python3 -m http.server 3000 --directory site."""
import os
from pathlib import Path
from urllib.parse import urljoin

from playwright.sync_api import expect, sync_playwright

URL = os.environ.get("HIJS_URL", "http://localhost:3000/techniek/hijstechnieklab/")
CHROMIUM = os.environ.get("CHROMIUM_BIN", "/usr/bin/chromium")


def range_value(page, key, value):
    page.locator(f"#field-{key}").evaluate(
        "(input, value) => { input.value = value; input.dispatchEvent(new Event('input')); }",
        value,
    )


def measure(page, label):
    return page.locator("#values > div").filter(has=page.get_by_text(label, exact=True)).locator("dd")


def choose(page, module):
    page.locator("#module").select_option(module)
    expect(page.locator("#stage .grid")).to_have_count(1)


def assert_width(page):
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=CHROMIUM, args=["--no-sandbox"])
    page = browser.new_page(viewport={"width": 1280, "height": 900}, reduced_motion="reduce")
    errors = []
    failures = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.on("response", lambda response: failures.append(response.url) if response.status >= 400 else None)
    page.on("request", lambda request: failures.append(request.url) if not request.url.startswith(
        ("http://localhost:3000/", "http://127.0.0.1:3000/", URL.split("/techniek/")[0] + "/")
    ) else None)
    page.add_init_script("Math.random = () => 0")
    page.goto(URL)
    expect(page.get_by_role("tab", name="Vrij proberen")).to_have_attribute("aria-selected", "true")
    expect(page.get_by_role("link", name="Terug naar Techniek")).to_have_attribute("href", urljoin(URL, "../../index.html#vak-techniek"))
    assert_width(page)

    # Torenkraan: toetsenbord, verandering van de arm, referentiemeting, geanimeerde vracht.
    expect(measure(page, "Lastmoment om de as")).to_have_text("196,2 kN·m")
    page.get_by_role("button", name="Bewaar meting").click()
    reach = page.get_by_label("Positie loopkat")
    reach.focus()
    reach.press("ArrowRight")
    expect(measure(page, "Lastmoment om de as")).to_have_text("206,01 kN·m")
    before = page.locator("#stage .cargo").get_attribute("y")
    page.get_by_role("button", name="Rijd naar de losplek").click()
    assert page.locator("#stage .cargo").get_attribute("y") != before
    expect(page.locator("#baseline")).to_contain_text("196,2 kN·m")
    expect(page.locator("#chart-title")).to_have_text("Virtueel lastdiagram")
    page.get_by_text("Lees de grafiek als tabel").click()
    assert page.locator("#table-body tr").count() > 5

    # Mobiele kraan: stabiele opstelling gaat over de kantellijn als de stempels intrekken.
    choose(page, "mobile")
    for key, value in [("length", 24), ("angle", 30), ("mass", 2.1), ("span", 4.2)]:
        range_value(page, key, value)
    expect(measure(page, "Steunreactie links")).not_to_have_text("Los")
    range_value(page, "span", 3.2)
    expect(measure(page, "Steunreactie links")).to_have_text("Los")
    expect(page.locator("#caption")).to_contain_text("buiten de steunen")
    page.locator("#move").click()
    expect(page.locator("#transport-status")).to_contain_text("De hijsbeweging stopt")

    # Takel: elk van de zes kabelroutes heeft het ingestelde aantal dragende delen.
    choose(page, "hoist")
    for parts in range(1, 7):
        page.get_by_label("Dragende kabeldelen", exact=True).select_option(str(parts))
        expect(page.locator("#stage .strand")).to_have_count(parts)
    range_value(page, "target", 1.2)
    page.locator("#move").click()
    expect(measure(page, "Verplaatste kabel")).to_have_text("7,2 m")
    assert page.locator("#graph .reference-line").count() == 1

    # Lier: buitenlaag en koppel begrenzen hijsen, reductie heft de blokkade op.
    choose(page, "winch")
    for key, value in [("mass", 240), ("layer", 5), ("ratio", 4), ("torque", 35)]:
        range_value(page, key, value)
    before = page.locator("#stage .cargo").get_attribute("y")
    page.locator("#move").click()
    expect(page.locator("#transport-status")).to_contain_text("tekort aan motorkoppel")
    assert before == page.locator("#stage .cargo").get_attribute("y")
    range_value(page, "ratio", 24)
    page.locator("#move").click()
    assert before != page.locator("#stage .cargo").get_attribute("y")

    # Liften: dezelfde rit omlaag geeft met tractie teruglevering en met tandheugel warmte.
    choose(page, "lift")
    page.get_by_label("Doelverdieping").select_option("3")
    page.locator("#move").click()
    expect(measure(page, "Hoogte kooi")).to_have_text("9 m")
    page.get_by_label("Doelverdieping").select_option("0")
    page.locator("#move").click()
    expect(measure(page, "Hoogte kooi")).to_have_text("0 m")
    expect(measure(page, "Elektrisch teruggeleverd")).not_to_have_text("0 kJ")
    page.get_by_label("Aandrijving", exact=True).select_option("rack")
    expect(page.get_by_label("Tegengewicht", exact=True)).to_have_count(0)
    page.get_by_label("Doelverdieping").select_option("3")
    page.locator("#move").click()
    page.get_by_label("Doelverdieping").select_option("0")
    page.locator("#move").click()
    expect(measure(page, "Elektrisch teruggeleverd")).to_have_text("0 kJ")
    expect(measure(page, "Energie als warmte")).not_to_have_text("0 kJ")

    # Uitleg volgt stappen en toetsenbord, vrije parameters blijven bewaard.
    free_tab = page.get_by_role("tab", name="Vrij proberen")
    free_tab.focus()
    free_tab.press("ArrowRight")
    expect(page.get_by_role("tab", name="Uitleg")).to_be_focused()
    page.get_by_role("button", name="Personenlift", exact=True).click()
    expect(page.locator("#stage")).to_contain_text("Tegengewicht")
    page.locator("#next-step").press("Enter")
    expect(page.locator(".progress")).to_have_text("Stap 2 van 3")
    free_tab.click()
    expect(page.get_by_label("Aandrijving", exact=True)).to_have_value("rack")

    # Volledige ronde met correctie, toestandbehoud en lokale beheersing.
    choose(page, "tower")
    page.get_by_role("tab", name="Oefenen").click()
    page.get_by_role("button", name="Start Torenkraan").click()
    expect(page.locator("#metingen")).to_be_hidden()
    # Opdracht 1 is "stel in" (#1423). Eerst fout, dan bewaard bij tabwissel, dan goed.
    expect(page.locator(".qhead")).to_contain_text("stel in")
    range_value(page, "reach", 9)
    page.get_by_role("button", name="Controleer").click()
    expect(page.locator("#feedback")).to_contain_text("Nog niet goed")
    free_tab.click()
    expect(page.get_by_label("Positie loopkat")).to_have_value("22")
    page.get_by_role("tab", name="Oefenen").click()
    expect(page.get_by_label("Positie loopkat")).to_have_value("9")
    range_value(page, "reach", 5)
    page.get_by_role("button", name="Controleer").click()
    expect(page.locator("#feedback")).to_contain_text("Goed!")
    page.locator("#next-task").click()
    # Opdracht 2: voorspellen, met feedback per fout antwoord.
    expect(page.locator(".qhead")).to_contain_text("voorspel")
    page.get_by_label("Nee, hij blijft staan").check()
    page.get_by_role("button", name="Controleer").click()
    expect(page.locator("#feedback")).to_contain_text("zwaartepunt")
    page.get_by_label("Ja, hij kantelt over de rechter steun").check()
    page.get_by_role("button", name="Controleer").click()
    expect(page.locator("#feedback")).to_contain_text("Goed!")
    page.locator("#next-task").click()
    # Opdracht 3: rekenen met een tussenstap (Met hulp) en gerichte feedback op een denkfout.
    page.get_by_label("Stap 1", exact=False).fill("29,43")
    page.get_by_label("Stap 1", exact=False).press("Enter")
    expect(page.locator("#feedback")).to_contain_text("Goed: 29,43")
    page.get_by_label("Je antwoord", exact=False).fill("42")
    page.get_by_label("Je antwoord", exact=False).press("Enter")
    expect(page.locator("#feedback")).to_contain_text("9,81")
    for key, value in [("answer", "412,0"), ("ballast", 5.5), ("choice", "Wordt groter"), ("answer", "294,3")]:
        if key == "answer":
            page.get_by_label("Je antwoord", exact=False).fill(value)
            page.get_by_label("Je antwoord", exact=False).press("Enter")
        elif key == "choice":
            page.get_by_label(value).check()
            page.get_by_role("button", name="Controleer").click()
        else:
            range_value(page, key, value)
            page.get_by_role("button", name="Controleer").click()
        expect(page.locator("#feedback")).to_contain_text("Goed!")
        page.locator("#next-task").click()
    # Drie opdrachten gingen bewust eerst fout: dus 3 van de 6 in één keer goed, nog niet beheerst.
    expect(page.locator("#result-title")).to_have_text("Ronde afgerond")
    expect(page.locator("#werkblad, main").first).to_contain_text("3 van de 6 in één keer goed")
    page.reload()
    expect(page.locator(".path .next")).to_contain_text("Nog te beheersen")
    assert not errors, errors
    assert not failures, failures
    page.close()

    # Aanraakproeven op smal scherm, ook met geblokkeerde opslag.
    for width in [390, 320]:
        phone = browser.new_page(viewport={"width": width, "height": 844}, is_mobile=True, has_touch=True)
        phone.add_init_script("Object.defineProperty(window, 'localStorage', { get: () => { throw Error('blocked'); } })")
        phone.goto(URL + "#hoist/vrij")
        expect(phone.locator("#stage .cargo")).to_have_count(1)
        assert_width(phone)
        start = phone.locator("#stage .cargo").get_attribute("y")
        phone.locator("#demo").tap()
        expect(phone.locator("#pause")).to_be_enabled()
        phone.locator("#pause").tap()
        expect(phone.locator("#pause")).to_have_text("Hervatten")
        paused = phone.locator("#stage .cargo").get_attribute("y")
        phone.wait_for_timeout(160)
        assert paused == phone.locator("#stage .cargo").get_attribute("y")
        phone.locator("#pause").tap()
        expect(phone.locator("#pause")).to_be_disabled()
        assert start != phone.locator("#stage .cargo").get_attribute("y")
        phone.locator("#restart").tap()
        expect(phone.locator("#pause")).to_be_disabled()
        phone.locator("#next-module").tap()
        expect(phone.locator("#module")).to_have_value("winch")
        assert_width(phone)
        phone.close()

    # Een deel van het eigen simulatiebeeld als catalogussuggestie, zonder studentgegevens.
    if path := os.environ.get("HIJS_TEGEL"):
        tile = browser.new_page(viewport={"width": 1280, "height": 900}, reduced_motion="reduce")
        tile.goto(URL)
        tile.get_by_role("button", name="Rijd naar de losplek").click()
        tile.get_by_role("button", name="Krachten").click()
        tile.evaluate("document.fonts.ready")
        tile.locator("#stage").screenshot(path=Path(path))
    browser.close()

print("Chromium: alle vijf modules, rondes, tabtoestand, toetsenbord en 1280/390/320 px geslaagd.")
