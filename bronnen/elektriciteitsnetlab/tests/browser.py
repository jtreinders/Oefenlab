"""Rookproef met Playwright. Start vooraf een HTTP-server met site/ als documentroot."""
import argparse
from urllib.parse import urljoin, urlparse

from playwright.sync_api import expect, sync_playwright

MODULES = {
    "transformator": ("#input-secondary", "Wikkelverhouding"),
    "transport": ("#input-voltage", "Lijnverlies"),
    "driefasen": ("#input-connection", "Totaal vermogen"),
    "laadpalen": ("#input-cars", "Laadtijd per auto"),
    "netbalancering": ("#input-time", "Verschil vóór regeling"),
    "netcongestie": ("#input-smart", "Kabelstroom"),
}


def update(page, selector, value):
    element = page.locator(selector)
    if element.evaluate("(element) => element.tagName") == "SELECT":
        element.select_option(value)
    else:
        element.fill(value)


def smoke(browser, url, width, reduced=False):
    page = browser.new_page(viewport={"width": width, "height": 900},
                            reduced_motion="reduce" if reduced else "no-preference")
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.on("console", lambda msg: errors.append(msg.text) if msg.type == "error" else None)
    page.on("response", lambda response: errors.append(f"{response.status} {response.url}")
            if response.status >= 400 else None)
    page.on("request", lambda request: errors.append(f"Externe aanvraag: {request.url}")
            if urlparse(request.url).netloc != urlparse(url).netloc else None)
    page.goto(url)
    expect(page.get_by_role("tab", name="Vrij proberen")).to_have_attribute("aria-selected", "true")
    expect(page.get_by_role("link", name="Terug naar Natuurkunde")).to_have_attribute(
        "href", urljoin(url, "../../index.html#vak-natuurkunde"))
    selector_values = ["400", "380", "driehoek", "5", "30", "true"]
    for (module, (selector, label)), value in zip(MODULES.items(), selector_values):
        page.select_option("#module", module)
        output = page.locator("#vrij .net-measures")
        expect(output).to_contain_text(label)
        before = output.inner_text()
        update(page, selector, value)
        assert before != output.inner_text(), module
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), (width, module)
        chart = page.locator("#chart-panel")
        if not chart.evaluate("(details) => details.open"):
            chart.locator(":scope > summary").click()
        page.get_by_text("Grafiek als tabel").click()
        expect(page.locator("#table-body tr").first).to_be_visible()
        page.get_by_text("Grafiek als tabel").click()
        page.get_by_role("tab", name="Uitleg").click()
        expect(page.get_by_role("heading", name="Stap voor stap")).to_be_visible()
        page.get_by_role("button", name="Volgende →").click()
        expect(page.get_by_role("button", name="Stap 2")).to_have_attribute("aria-current", "step")
        # Oefenen op het model: het schema blijft staan, één meetwaarde is afgedekt bij de vraag.
        page.get_by_role("tab", name="Oefenen").click()
        expect(page.locator("#model-view")).to_be_visible()
        page.locator(".path [data-start=voorspel]").click()
        expect(page.locator("#scene")).to_be_visible()
        expect(page.locator("#oefen-measures-wrap")).to_be_visible()
        page.get_by_role("tab", name="Vrij proberen").click()
        expect(page.locator(selector)).to_have_value(value)
        page.get_by_role("tab", name="Oefenen").click()
        expect(page.locator(".oef-card .qhead")).to_be_visible()  # de lopende vraag blijft bewaard
        page.locator("#oef-stop").click()
        page.get_by_role("tab", name="Oefenen").press("ArrowRight")
        expect(page.get_by_role("tab", name="Vrij proberen")).to_be_focused()
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), (width, module, "na wisselen")
    page.goto(f"{url}#driefasen/uitleg")
    expect(page.get_by_role("tab", name="Uitleg")).to_have_attribute("aria-selected", "true")
    page.goto(f"{url}#transformator/vrij")
    if reduced:
        expect(page.locator("#play")).to_be_hidden()
        assert page.locator("#scene").evaluate(
            """async canvas => {
              const before = canvas.toDataURL();
              await new Promise(resolve => setTimeout(resolve, 150));
              return before === canvas.toDataURL();
            }""")
    else:
        expect(page.locator("#play")).to_have_attribute("aria-pressed", "true")
        page.locator("#play").click()
        expect(page.locator("#play")).to_have_attribute("aria-pressed", "false")
        page.locator("#play").press("Enter")
        expect(page.locator("#play")).to_have_attribute("aria-pressed", "true")
        page.goto(f"{url}#transformator/oefenen")
        page.locator(".path [data-start=reken]").click()
        for _ in range(6):
            answer_question(page)
            page.locator("#oef-volgende").click()
        expect(page.locator(".sumgrid")).to_be_visible()
        page.reload()
        expect(page.locator(".path")).to_contain_text("beste:")
    assert not errors, errors
    page.close()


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


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--url", default="http://127.0.0.1:3000/natuurkunde/elektriciteitsnetlab/")
    parser.add_argument("--chromium")
    args = parser.parse_args()
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(executable_path=args.chromium)
        for width, reduced in [(1280, False), (390, True), (320, True)]:
            smoke(browser, args.url, width, reduced)
            print(f"Chromium {width}px: zes modules, drie werkvormen, toetsenbord en modelbediening in orde.")
        page = browser.new_page()
        page.add_init_script("Object.defineProperty(window, 'localStorage', { get() { throw Error('geblokkeerd'); } });")
        page.goto(f"{args.url}#transformator/oefenen")
        page.locator(".path [data-start=kijk]").click()
        expect(page.locator(".oef-actief")).to_be_visible()
        browser.close()
        print("Chromium: start oefenronde werkt met geblokkeerde lokale opslag.")


if __name__ == "__main__":
    main()
